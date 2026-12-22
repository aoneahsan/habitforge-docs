/**
 * Writes a content policy into every built page, as the last thing that touches the HTML.
 *
 * GitHub Pages sends no headers of ours, so the policy is a `<meta>`, first in the head because it governs only what comes
 * after it. A page may run this site's own files and the inline scripts it was built with, each named by its hash:
 * anything else that finds its way into a page does not run. `frame-ancestors` has no effect in a `<meta>`, so it is not
 * claimed here.
 *
 * `node plugins/content-policy.mts <folder>` fails the build on a page that loads a script from somewhere else.
 */
import {createHash} from 'node:crypto';
import {globSync, readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';

const MARK = '<meta http-equiv="Content-Security-Policy"';
const SCRIPT = /<script([^>]*)>([\s\S]*?)<\/script>/g;
/** A block of data, such as JSON-LD, is not run, so the policy does not ask about it. */
const IS_DATA = /type="application\/(?:ld\+)?json"/;

function policyFor(page: string, html: string): string {
  const inline = new Set<string>();
  for (const [, attributes, body] of html.matchAll(SCRIPT)) {
    if (IS_DATA.test(attributes)) continue;
    const source = /\bsrc="([^"]+)"/.exec(attributes)?.[1];
    if (source === undefined) inline.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`);
    else if (!/^\/(?!\/)/.test(source)) throw new Error(`${page} loads a script from ${source}`);
  }
  const scripts = ["'self'", ...inline].join(' ');
  return `script-src ${scripts}; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'`;
}

const folder = path.resolve(process.argv[2] ?? 'build');
const pages = globSync('**/*.html', {cwd: folder});
if (pages.length === 0) throw new Error(`${folder} holds no pages`);

let written = 0;
for (const page of pages) {
  const file = path.join(folder, page);
  const html = readFileSync(file, 'utf8');
  /* A search-engine token file is one line of text with an .html name. */
  if (html.includes(MARK) || !html.includes('<head')) continue;
  const policy = policyFor(page, html);
  writeFileSync(file, html.replace(/<head[^>]*>/, (head) => `${head}${MARK} content="${policy}">`));
  written += 1;
}
process.stdout.write(`content policy written into ${written} of ${pages.length} pages\n`);
