/**
 * The build-output SEO contract (SA-P24, P26, P29, P30, P31): the build fails instead of a search console
 * finding it a month later. `yarn build` runs it last (`yarn seo:contract`, `.mts` so Node runs it as a module with no package.json in plugins/), on the files GitHub Pages will
 * serve: a separate step, because Docusaurus runs plugins' `postBuild` hooks concurrently and the redirect pages
 * would not exist yet inside one.
 *
 * - `trailingSlash: true`: every page is `<route>/index.html`, so GitHub Pages 301s `/x` to `/x/` and never
 *   404s the slashed form (SA-P26).
 * - Every page: one `<title>`, one description, one self-canonical in the slashed form, no `noindex` except
 *   the 404 page and `/search`; every JSON-LD block parses (SA-P24, P29, P30).
 * - Every `sitemap.xml` URL is slashed and exists in the output.
 * - Every redirect the site promises exists, and lands on a page that exists (SA-P31).
 * - Every page carries the publisher graph (Person, Zaions, the app with every plan) and the visible "More from Zaions"
 *   band, `/ecosystem/` lists the roster without it, and the home page meets its floor (`seo-contract-pages.mts`).
 * - Arabic and Urdu ship mirrored theme styles: the back-to-top button stands on the left (`mirrorProblem`).
 * - No client bundle names a local absolute path or a path inside a private repository (`build/assets/js/*.js`).
 */
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {readFolder} from '../src/i18n/read-words.mts';
import {type Redirect, seoRedirects} from './seo-redirects.mts';
import {bodyProblems, type PageWords} from './seo-contract-pages.mts';

const PAGE_EXCEPTIONS = new Set(['404.html', 'search/index.html']);

function htmlFiles(dir: string, base = dir): string[] {
  return readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full, base);
    return entry.name.endsWith('.html') ? [path.relative(base, full)] : [];
  });
}

const count = (html: string, pattern: RegExp): number => html.match(pattern)?.length ?? 0;
const isRedirectPage = (html: string): boolean => /http-equiv=["']?refresh/i.test(html);

/**
 * Checks one built page against the contract.
 *
 * @param html - the page's HTML
 * @param file - its path relative to the locale's output folder
 * @param siteUrl - the site origin; a canonical on another origin (a page sharing a sister site's words) keeps
 *   that site's URL form, so only same-origin canonicals must be slashed
 * @returns the problems found, empty when the page passes
 */
export function pageProblems(html: string, file: string, siteUrl: string): string[] {
  if (PAGE_EXCEPTIONS.has(file) || isRedirectPage(html)) return [];
  const problems: string[] = [];
  const titles = count(html, /<title[\s>]/g);
  const descriptions = count(html, /<meta[^>]+name=["']?description["']?[\s>/]/g);
  const canonicals = [...html.matchAll(/<link[^>]+rel=["']?canonical["']?[^>]*>/g)];
  if (titles !== 1) problems.push(`${titles} <title> tags`);
  if (descriptions !== 1) problems.push(`${descriptions} meta descriptions`);
  if (canonicals.length !== 1) problems.push(`${canonicals.length} canonicals`);
  const href = /href=["']?([^"'\s>]+)/.exec(canonicals[0]?.[0] ?? '')?.[1] ?? '';
  if (canonicals.length === 1 && href.startsWith(siteUrl) && !href.endsWith('/')) problems.push(`canonical ${href} is not in the slashed form`);
  if (/<meta[^>]+name=["']?robots["']?[^>]+noindex/i.test(html)) problems.push('noindex on a public page');
  for (const [, json] of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json ?? '');
    } catch {
      problems.push('a JSON-LD block does not parse');
    }
  }
  return problems.map((problem) => `${file}: ${problem}`);
}

/**
 * Turns a route into the file GitHub Pages serves for it under `trailingSlash: true`.
 *
 * @param outDir - the locale's output folder
 * @param route - a route such as `/domains/health` or `/`
 * @returns the absolute path of `<route>/index.html`
 */
const servedFile = (outDir: string, route: string): string => path.join(outDir, route.replace(/^\/|\/$/g, ''), 'index.html');

/**
 * Checks one locale's output folder.
 *
 * @param params.outDir - the locale's output folder (`build` for English, `build/<locale>` otherwise)
 * @param params.prefix - the locale's path prefix (`''` or `/fr`)
 * @param params.siteUrl - the site origin
 * @param params.redirects - every redirect the site must serve
 * @param params.skip - top-level folders that belong to other locales
 * @param params.words - the locale's words
 * @param params.alternates - how many `hreflang` links a page carries: every language and `x-default`
 * @returns the problems found
 */
export function checkLocale({outDir, prefix, siteUrl, redirects, skip, pricingMd = '', words, alternates}: {
  outDir: string; prefix: string; siteUrl: string; redirects: readonly Redirect[]; skip: ReadonlySet<string>; pricingMd?: string; words: PageWords; alternates: number;
}): string[] {
  const problems: string[] = [];
  const files = readdirSync(outDir, {withFileTypes: true}).flatMap((entry) => {
    if (entry.isDirectory()) return skip.has(entry.name) ? [] : htmlFiles(path.join(outDir, entry.name), outDir);
    return entry.name.endsWith('.html') ? [entry.name] : [];
  });
  for (const file of files) {
    const relative = file.split(path.sep).join('/');
    if (!relative.endsWith('index.html') && !PAGE_EXCEPTIONS.has(relative)) {
      problems.push(`${relative}: a page outside <route>/index.html is a 404 for its slashed address`);
    }
    const html = readFileSync(path.join(outDir, file), 'utf8');
    problems.push(...pageProblems(html, relative, siteUrl));
    if (!PAGE_EXCEPTIONS.has(relative) && !isRedirectPage(html)) {
      if (!new RegExp(`<html[^>]+lang="?${words.locale}["\\s>]`).test(html)) problems.push(`${relative}: <html lang> is not ${words.locale}`);
      const languages = count(html, /<link[^>]+hreflang=/gi);
      if (languages !== alternates) problems.push(`${relative}: names ${languages} languages with hreflang, not ${alternates}`);
    }
    if (!PAGE_EXCEPTIONS.has(relative) && !isRedirectPage(html)) problems.push(...bodyProblems(html, relative, pricingMd, words));
  }
  const sitemap = path.join(outDir, 'sitemap.xml');
  if (existsSync(sitemap)) {
    for (const [, loc = ''] of readFileSync(sitemap, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
      if (!loc.startsWith(siteUrl)) continue;
      if (!loc.endsWith('/') && !/\.[a-z]+$/.test(loc)) problems.push(`sitemap: ${loc} is not in the slashed form`);
      const route = loc.slice(siteUrl.length);
      const own = route === prefix || route.startsWith(`${prefix}/`) ? route.slice(prefix.length) : null;
      if (own !== null && !/\.[a-z]+$/.test(own) && !existsSync(servedFile(outDir, own))) problems.push(`sitemap: ${loc} has no page in the output`);
    }
  }
  for (const {to, from} of redirects) {
    if (!existsSync(servedFile(outDir, to))) problems.push(`redirect target ${to} has no page`);
    for (const source of from) {
      const file = servedFile(outDir, source);
      if (!existsSync(file) || !isRedirectPage(readFileSync(file, 'utf8'))) problems.push(`redirect ${source} → ${to} was not written`);
    }
  }
  return problems.map((problem) => `${prefix || '/'} ${problem}`);
}

/**
 * Checks that a right-to-left language got the mirrored theme styles. `rtlcss` 4.6.0 left the theme's own modules as they
 * were, without an error (31 December 2026); the back-to-top button is one of them.
 *
 * @param outDir - the locale's output folder
 * @returns the problem, or null when the styles are mirrored
 */
export function mirrorProblem(outDir: string): string | null {
  const cssDir = path.join(outDir, 'assets', 'css');
  const css = existsSync(cssDir) ? readdirSync(cssDir).filter((name) => name.endsWith('.css')).map((name) => readFileSync(path.join(cssDir, name), 'utf8')).join('') : '';
  const button = /\.backToTopButton_\w+\{([^}]*)\}/.exec(css)?.[1] ?? '';
  return /(?:^|;)left:/.test(button) && !/(?:^|;)right:/.test(button) ? null : 'the theme styles are not mirrored for a right-to-left language (docs/PACKAGES.md, rtlcss)';
}

/** One language's words, over all its files. */
function wordsOf(siteDir: string, locale: string): PageWords {
  const said = readFolder(path.join(siteDir, 'src', 'words', locale));
  return Object.assign((key: string): string => said[key] ?? '', {locale});
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const config = readFileSync(path.join(siteDir, 'docusaurus.config.ts'), 'utf8');
  const siteUrl = /const SITE_URL\s*=[^\n]*?'(https?:\/\/[^']+)'/.exec(config)?.[1] ?? '';
  const problems: string[] = [];
  if (!/^\s*trailingSlash: true,/m.test(config)) problems.push('trailingSlash must be true: GitHub Pages 404s the slashed form otherwise');
  const buildDir = path.join(siteDir, 'build');
  const locales = readdirSync(path.join(siteDir, 'src', 'words')).filter((locale) => locale !== 'en');
  const builtLocales = locales.filter((locale) => existsSync(path.join(buildDir, locale, 'index.html')));
  for (const locale of locales) if (!builtLocales.includes(locale)) problems.push(`${locale} is written and was not built`);
  const alternates = locales.length + 2;
  const redirects = seoRedirects(siteDir);
  const skip = new Set(locales);
  const pricingMd = readFileSync(path.join(siteDir, 'static', 'pricing.md'), 'utf8');
  problems.push(...checkLocale({outDir: buildDir, prefix: '', siteUrl, redirects, skip, pricingMd, words: wordsOf(siteDir, 'en'), alternates}));
  const jsDir = path.join(buildDir, 'assets', 'js');
  for (const name of existsSync(jsDir) ? readdirSync(jsDir).filter((entry) => entry.endsWith('.js')) : []) {
    const local = /(?:\/home\/|\/Users\/|[A-Z]:\\\\Users)[^"'\s]*/.exec(readFileSync(path.join(jsDir, name), 'utf8'));
    if (local) problems.push(`assets/js/${name}: names the local path ${local[0].slice(0, 80)}`);
    const leak = /production-projects\/|all-projects-brand-kits|projects-finalization-record/.exec(readFileSync(path.join(jsDir, name), 'utf8'));
    if (leak) problems.push(`assets/js/${name}: names the private path "${leak[0]}"`);
  }
  for (const locale of builtLocales) {
    const unmirrored = ['ar', 'ur'].includes(locale) ? mirrorProblem(path.join(buildDir, locale)) : null;
    if (unmirrored) problems.push(`/${locale} ${unmirrored}`);
    problems.push(...checkLocale({outDir: path.join(buildDir, locale), prefix: `/${locale}`, siteUrl, redirects: [], skip: new Set(), pricingMd, words: wordsOf(siteDir, locale), alternates}));
  }
  if (problems.length > 0) {
    process.stderr.write(`seo-contract: ${problems.length} problem(s)\n${problems.slice(0, 60).join('\n')}\n`);
    process.exit(1);
  }
  process.stdout.write(`seo-contract: ${1 + builtLocales.length} locale(s) pass\n`);
}
