/**
 * Builds the site: English into `build/`, then every other written language into `build/<locale>/`.
 *
 * Each language is a Docusaurus process of its own, with its own working folder. `docusaurus build` would build them one
 * after another in one process, and `@easyops-cn/docusaurus-search-local` sets its word splitting up once per process
 * (its `buildIndex.js`), so every language after English would get an index that cannot find its words.
 *
 * `node plugins/build-locales.mts [locale…]` builds only the languages named; English empties `build/` first.
 */
import {spawn} from 'node:child_process';
import {existsSync, readdirSync, rmSync} from 'node:fs';
import {availableParallelism, freemem, loadavg} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {wordProblems} from './words-gate.mts';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(siteDir, 'build');
const docusaurus = path.join(siteDir, 'node_modules', '@docusaurus', 'core', 'bin', 'docusaurus.mjs');
/** What one language's build takes at its peak. */
const BYTES_EACH = 3 * 1024 ** 3;

const written = ['en', ...readdirSync(path.join(siteDir, 'src', 'words')).filter((locale) => locale !== 'en')];
const asked = process.argv.slice(2);
const locales = asked.length > 0 ? written.filter((locale) => asked.includes(locale)) : written;

function build(locale: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const lines: string[] = [];
    // the program itself, run by this Node: `.bin/docusaurus` is a shell script that Windows can't start
    const child = spawn(process.execPath, [docusaurus, 'build', '--locale', locale], {
      cwd: siteDir,
      env: {
        ...process.env,
        NODE_OPTIONS: '--no-experimental-webstorage',
        DOCUSAURUS_GENERATED_FILES_DIR_NAME: locale === 'en' ? '.docusaurus' : `.docusaurus-${locale}`,
      },
    });
    const keep = (chunk: Buffer): void => void lines.push(chunk.toString());
    child.stdout.on('data', keep);
    child.stderr.on('data', keep);
    child.on('error', reject);
    child.on('close', (code) => {
      const said = lines.join('');
      const isClean = code === 0 && !/\[WARNING\]/.test(said);
      process.stdout.write(`${isClean ? '' : said}${locale}: ${code === 0 ? 'built' : 'failed'} in ${Math.round((Date.now() - started) / 1000)} s\n`);
      if (isClean) resolve();
      else reject(new Error(`${locale}: ${code === 0 ? 'the build gave a warning' : `docusaurus ended with ${code}`}`));
    });
  });
}

/** How many languages this machine can build at once beside whatever else it is doing. */
function room(): number {
  const cores = Math.floor((availableParallelism() - (loadavg()[0] ?? 0)) / 2);
  return Math.max(1, Math.min(3, cores, Math.floor(freemem() / BYTES_EACH)));
}

const problems = wordProblems(siteDir, written);
if (problems.length > 0) {
  process.stderr.write(`words: ${problems.length} problem(s)\n${problems.slice(0, 80).join('\n')}\n`);
  process.exit(1);
}
process.stdout.write(`words: ${written.length} language(s) complete\n`);

// English is `build/` itself and empties it, so it goes first and alone.
if (locales.includes('en')) await build('en');
const waiting = locales.filter((locale) => locale !== 'en');
await Promise.all(
  Array.from({length: room()}, async () => {
    for (let locale = waiting.shift(); locale !== undefined; locale = waiting.shift()) await build(locale);
  }),
);

// Files that belong to the site and not to a language come along with every language's static folder.
for (const locale of written.slice(1)) {
  const folder = path.join(buildDir, locale);
  if (!existsSync(folder)) continue;
  for (const name of readdirSync(folder)) {
    if (name === 'CNAME' || name === 'pricing.md' || name === '404.html' || (name.endsWith('.txt') && existsSync(path.join(siteDir, 'static', name)))) rmSync(path.join(folder, name));
  }
}
