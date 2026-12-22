/**
 * What `seo-contract.mts` checks inside each built page beyond its head (owner decisions 2026-11-27 and 2026-12-18,
 * habitforge-docs#2 and projects-finalization-record#2): the publisher graph, the "More from Zaions" band, and the home
 * page's floor, all read from what a crawler that runs no script sees.
 *
 * 🔴 "VISIBLE" MEANS OUTSIDE EVERY HIDING WRAPPER: words and links inside `<noscript>`, `<template>`, `hidden`, `inert`,
 * `aria-hidden="true"`, `display:none`, `visibility:hidden` or the `sr-only` class count for nothing.
 */
const PERSON_ID = 'https://aoneahsan.com/#person';
const ORG_ID = 'https://zaions.com/#organization';
const PROJECT_PAGE = 'https://aoneahsan.com/projects/com.aoneahsan.habitforge';
/** Inline elements: their edges add no space between words, so `<a>page</a>.` reads `page.`. */
const INLINE = new Set(['a', 'span', 'strong', 'em', 'b', 'i', 'code', 'time', 'small', 'abbr']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const ALWAYS_HIDDEN = new Set(['noscript', 'template', 'script', 'style', 'svg']);

export interface Visible {
  text: string;
  links: {href: string; text: string}[];
  headings: {level: number; text: string}[];
  items: {section: string; text: string}[];
  times: string[];
}

const decode = (value: string): string =>
  value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const squash = (value: string): string => value.replace(/\s+/g, ' ').trim();

function attr(tag: string, name: string): string | null {
  const match = new RegExp(`\\s${name}(?:\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+)))?(?=[\\s/>])`, 'i').exec(tag);
  return match ? decode(match[2] ?? match[3] ?? match[4] ?? '') : null;
}

function hides(name: string, tag: string): boolean {
  if (ALWAYS_HIDDEN.has(name) || attr(tag, 'hidden') !== null || attr(tag, 'inert') !== null) return true;
  if (attr(tag, 'aria-hidden') === 'true') return true;
  const style = (attr(tag, 'style') ?? '').replace(/\s/g, '').toLowerCase();
  if (style.includes('display:none') || style.includes('visibility:hidden')) return true;
  return (attr(tag, 'class') ?? '').split(/\s+/).some((token) => token === 'sr-only' || token === 'hidden');
}

/**
 * Walks `html`, keeping only what sits outside every hiding wrapper.
 *
 * @param html - a page or a slice of one
 * @returns its visible text, links, headings, list items (with the last `<h2>` before them) and `<time datetime>`s
 */
export function visibleParts(html: string): Visible {
  const out: Visible = {text: '', links: [], headings: [], items: [], times: []};
  const stack: {name: string; hidden: boolean}[] = [];
  const open: {kind: string; level: number; href: string; start: number}[] = [];
  let text = '';
  let section = '';
  for (const match of html.matchAll(/<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)([^>]*)>|([^<]+)/g)) {
    const [whole, closing, rawName, , chunk] = match;
    const hidden = stack.at(-1)?.hidden ?? false;
    if (chunk !== undefined) {
      if (!hidden) text += decode(chunk);
      continue;
    }
    if (rawName === undefined) continue;
    const name = rawName.toLowerCase();
    if (closing) {
      const index = stack.map((entry) => entry.name).lastIndexOf(name);
      if (index >= 0) stack.length = index;
      const last = open.at(-1);
      if (last && last.kind === name) {
        open.pop();
        const inner = squash(text.slice(last.start));
        if (name === 'a') out.links.push({href: last.href, text: inner});
        else if (name === 'li') out.items.push({section, text: inner});
        else {
          out.headings.push({level: last.level, text: inner});
          if (last.level === 2) section = inner;
        }
      }
      if (!INLINE.has(name)) text += ' ';
      continue;
    }
    const selfHidden = hidden || hides(name, whole);
    if (!VOID.has(name) && !whole.endsWith('/>')) stack.push({name, hidden: selfHidden});
    if (selfHidden) continue;
    if (!INLINE.has(name)) text += ' ';
    const heading = /^h([1-6])$/.exec(name);
    if (name === 'a' || name === 'li' || heading) open.push({kind: name, level: heading ? Number(heading[1]) : 0, href: attr(whole, 'href') ?? '', start: text.length});
    if (name === 'time') out.times.push(attr(whole, 'datetime') ?? '');
  }
  out.text = squash(text);
  return out;
}

/** One language's words by key, with the language's code. */
export type PageWords = ((key: string) => string) & {readonly locale: string};

type Node = Record<string, unknown>;
const isNode = (value: unknown): value is Node => typeof value === 'object' && value !== null && !Array.isArray(value);
const nodeList = (value: unknown): Node[] => (Array.isArray(value) ? value.filter(isNode) : []);
const nodesOf = (blocks: unknown[]): Node[] =>
  blocks.flatMap((block) => {
    if (!isNode(block)) return [];
    return Array.isArray(block['@graph']) ? nodeList(block['@graph']) : [block];
  });
const textOf = (value: unknown): string => (typeof value === 'string' ? value : '');

/**
 * The checks inside one built page.
 *
 * @param html - the page
 * @param file - its path relative to the output folder (`index.html`, `ecosystem/index.html` …)
 * @param pricingMd - `static/pricing.md`, whose plan prices every offer must carry
 * @param words - the page's language, from `src/words/<locale>`
 * @returns the problems found
 */
export function bodyProblems(html: string, file: string, pricingMd: string, words: PageWords): string[] {
  const problems: string[] = [];
  const blocks: unknown[] = [];
  for (const [, json] of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      blocks.push(JSON.parse(json ?? ''));
    } catch {
      /* `pageProblems` already reports an unparseable block. */
    }
  }
  const nodes = nodesOf(blocks);
  const person = nodes.find((node) => node['@id'] === PERSON_ID && node['@type'] === 'Person');
  if (!person || !Array.isArray(person.sameAs) || person.sameAs.length === 0) problems.push(`no Person ${PERSON_ID} with sameAs`);
  if (!nodes.some((node) => node['@id'] === ORG_ID && node.name === 'Zaions')) problems.push(`no Organization ${ORG_ID} named Zaions`);
  const app = nodes.find((node) => node['@type'] === 'SoftwareApplication' && Array.isArray(node.offers));
  const offers = nodeList(app?.offers);
  if (offers.length < 5) problems.push(`the SoftwareApplication carries ${offers.length} offers, not every plan`);
  for (const offer of offers) {
    if (offer.price !== '0' && !pricingMd.includes(`$${textOf(offer.price)}`)) problems.push(`offer ${textOf(offer.name)} at ${textOf(offer.price)} is not a price in pricing.md`);
  }
  if (JSON.stringify(blocks).includes('SearchAction')) problems.push('declares a SearchAction');

  const visible = visibleParts(html);
  const [before = '', after = ''] = words('eco.visit').split('{name}');
  const isVisit = (text: string): boolean => text.startsWith(before) && text.endsWith(after);
  const band = visible.headings.some((heading) => heading.level === 2 && heading.text === words('eco.title'));
  if (file === 'ecosystem/index.html') {
    if (band) problems.push('the band repeats on its own list page');
    if (visible.links.filter((link) => isVisit(link.text)).length < 20) problems.push('lists fewer than every showcase product');
    if (visible.links.some((link) => link.href.includes('habitforge.aoneahsan.com') && isVisit(link.text))) problems.push('lists HabitForge itself');
  } else if (!band) problems.push('no visible "More from Zaions" band above the footer');
  const at = html.lastIndexOf('<footer');
  const footer = visibleParts(at < 0 ? '' : html.slice(at, html.lastIndexOf('</footer>') + 9));
  if (!footer.links.some((link) => link.href === PROJECT_PAGE && link.text !== '')) problems.push(`footer has no visible link to ${PROJECT_PAGE}`);
  if (/<a[^>]+href="https:\/\/(?:[\w-]+\.)*(?:aoneahsan|zaions)\.com[^>]+nofollow/.test(html)) problems.push('one of our own links is nofollow');
  if (file === 'index.html') problems.push(...homeProblems(html, visible, nodes, words));
  return problems.map((problem) => `${file}: ${problem}`);
}

function homeProblems(html: string, visible: Visible, nodes: Node[], words: PageWords): string[] {
  const problems: string[] = [];
  const main = visibleParts(html.slice(html.indexOf('<main'), html.lastIndexOf('</main>')));
  /* Chinese and Japanese put no spaces between words, so words are counted the way each language splits them. */
  const total = [...new Intl.Segmenter(words.locale, {granularity: 'word'}).segment(main.text)].filter((part) => part.isWordLike).length;
  if (total < 500) problems.push(`home has ${total} visible words in <main>, under 500`);
  const [start, popular] = [words('home.start.heading'), words('home.popular.heading')];
  const count = (heading: string): number => main.items.filter((item) => item.section === heading).length;
  if (count(start) < 3 || count(start) > 5) problems.push(`home "Start here" has ${count(start)} steps, not 3 to 5`);
  if (count(popular) < 8 || count(popular) > 12) problems.push(`home "Popular guides" has ${count(popular)} entries, not 8 to 12`);
  if (!main.times.some((value) => /^\d{4}-\d{2}-\d{2}$/.test(value))) problems.push('home has no visible <time datetime>');
  if (!visible.links.some((link) => link.href === `https://habitforge.aoneahsan.com${words.locale === 'en' ? '' : `/${words.locale}`}/pricing`)) problems.push('home has no visible link to the app\'s /pricing');
  if (!visible.links.some((link) => link.href.startsWith('https://play.google.com/store/apps/details?id=com.aoneahsan.habitforge'))) problems.push('home has no visible download link');
  if (!visible.links.some((link) => /^https:\/\/aoneahsan\.com\/?$/.test(link.href) && link.text === 'Ahsan Mahmood')) problems.push('home has no visible "Ahsan Mahmood" link to aoneahsan.com');
  const faq = nodes.find((node) => node['@type'] === 'FAQPage');
  const questions = nodeList(faq?.mainEntity);
  if (questions.length < 4 || questions.length > 6) problems.push(`home FAQPage has ${questions.length} questions, not 4 to 6`);
  for (const question of questions) {
    const name = squash(textOf(question.name));
    const accepted = question.acceptedAnswer;
    const answer = squash(isNode(accepted) ? textOf(accepted.text) : '');
    if (!main.headings.some((heading) => heading.text === name)) problems.push(`FAQ question "${name}" is not a visible heading`);
    if (!main.text.includes(answer)) problems.push(`FAQ answer to "${name}" is not visible word for word`);
  }
  return problems;
}
