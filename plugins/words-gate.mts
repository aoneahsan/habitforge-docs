/**
 * What a language owes before the site is built with it: every key of `src/words/en`, with the same holes and links, and
 * every page of `docs/` translated whole, with the same headings, addresses and code.
 */
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {readWords, type Words} from '../src/i18n/read-words.mts';

const PAGES = path.join('docusaurus-plugin-content-docs', 'current');
/** Records that share the folder and are never published (`exclude` in docusaurus.config.ts). */
const INTERNAL = /^(?:MANUAL-TASKS\.md|PACKAGES\.md|search-consoles\/|features\/seo-pending\/)/;

const read = (file: string): string => readFileSync(file, 'utf8');
const markdownIn = (dir: string): string[] =>
  existsSync(dir)
    ? readdirSync(dir, {recursive: true, encoding: 'utf8'}).map((file) => file.split(path.sep).join('/')).filter((file) => /\.mdx?$/.test(file) && !INTERNAL.test(file))
    : [];

/** `{name}` and `{count|…}` holes by name, and link addresses: what a translation must keep. */
const kept = (sentence: string): string =>
  [...[...sentence.matchAll(/\{(\w+)/g)].map((hole) => `{${hole[1]}}`), ...[...sentence.matchAll(/\]\(([^)\s]+)\)/g)].map((link) => link[1])].toSorted().filter((item, at, all) => item !== all[at - 1]).join(' ');

/** A page's bones: heading levels with their ids, link addresses, fences' contents and the front matter that is not words. */
function bones(source: string): Record<string, string> {
  const [, front = '', ...rest] = source.split(/^---$/m);
  const body = rest.join('---');
  const fences = [...body.matchAll(/^```[^\n]*\n[\s\S]*?^```/gm)].map((fence) => fence[0]);
  const prose = body.replace(/^```[^\n]*\n[\s\S]*?^```/gm, '');
  return {
    'front matter': front.split('\n').filter((line) => /^(?:id|slug|sidebar_position|last_update|\s+date|image|hide_)/.test(line)).join('\n'),
    headings: [...prose.matchAll(/^(#{1,6}) .*?(?:\{#([\w-]+)\})?\s*$/gm)].map(([, level = '', id = '']) => `${level}${id}`).join(' '),
    links: [...prose.matchAll(/\]\(([^)\s]+)/g)].map((link) => link[1] ?? '').toSorted().join(' '),
    components: [...prose.matchAll(/<([A-Z]\w*)[^>]*>|^(import .*|:::\w*)/gm)].map((tag) => tag[0]).join(' '),
    'table rows': String(prose.match(/^\|/gm)?.length ?? 0),
    'code blocks': fences.map((fence) => fence.replace(/(?:#|\/\/).*$/gm, '')).join('\n'),
  };
}

/**
 * @param siteDir - the docs site root
 * @param locales - the languages the site is built in, English first
 * @returns what is missing or broken, empty when every language is whole
 */
export function wordProblems(siteDir: string, locales: readonly string[]): string[] {
  const problems: string[] = [];
  const english = path.join(siteDir, 'src', 'words', 'en');
  const pages = markdownIn(path.join(siteDir, 'docs'));
  if (pages.length < 30) return [`only ${pages.length} English pages found under docs/`];
  for (const page of pages) {
    const open = read(path.join(siteDir, 'docs', page)).replace(/^```[^\n]*\n[\s\S]*?^```/gm, '').match(/^#{2,6} (?!.*\{#[\w-]+\}\s*$).*$/m);
    if (open) problems.push(`docs/${page}: "${open[0]}" has no {#id}, so its address would change with the language`);
  }
  for (const locale of locales.filter((code) => code !== 'en')) {
    for (const file of readdirSync(english)) {
      const mine = path.join(siteDir, 'src', 'words', locale, file);
      const en = readWords(path.join(english, file));
      const said: Words = existsSync(mine) ? readWords(mine) : {};
      for (const [key, sentence] of Object.entries(en)) {
        const theirs = said[key];
        if (theirs === undefined || theirs.trim() === '') problems.push(`${locale}/${file}: "${key}" is missing`);
        else if (kept(theirs) !== kept(sentence)) problems.push(`${locale}/${file}: "${key}" has ${kept(theirs) || 'nothing'}, not ${kept(sentence)}`);
      }
      for (const key of Object.keys(said)) if (en[key] === undefined) problems.push(`${locale}/${file}: "${key}" is not an English key`);
    }
    const folder = path.join(siteDir, 'i18n', locale, PAGES);
    for (const page of pages) {
      if (!existsSync(path.join(folder, page))) {
        problems.push(`${locale}: ${page} is not translated`);
        continue;
      }
      const source = read(path.join(siteDir, 'docs', page));
      const theirs = read(path.join(folder, page));
      const mine = bones(theirs);
      for (const [part, value] of Object.entries(bones(source))) if (mine[part] !== value) problems.push(`${locale}: ${page} has different ${part}`);
      if (theirs === source) problems.push(`${locale}: ${page} is still English`);
    }
    for (const page of markdownIn(folder)) if (!pages.includes(page)) problems.push(`${locale}: ${page} is not a page of docs/`);
  }
  return problems;
}
