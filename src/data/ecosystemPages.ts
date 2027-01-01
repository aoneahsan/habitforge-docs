/**
 * `/ecosystem/<id>/`: one page per product on the docs site. The words are `src/words/<locale>/ecosystem-pages.json`.
 *
 * 🔴 THIS SITE'S OWN ANGLE: what to have ready before you start, and what will stop you. The website
 * (`habitforge.aoneahsan.com/ecosystem/<id>`) writes about the habit each product goes with instead, so the two hosts
 * never tell a product the same way. Every requirement was read on the product's own live pages on
 * `ecosystemPageDay`. No prices: a price needs its source and date beside it, and the product's own page has both.
 */

/** The day the requirements were read and the pages last changed: their `lastmod`. */
const ECOSYSTEM_PAGES_CHECKED = '2026-12-22';
/** Pages written after that day, each with its own, so the others keep the day their facts were read. */
const ECOSYSTEM_PAGE_DAYS: Readonly<Record<string, string>> = { learnquest: '2027-01-01' };
/** The day one product's page last changed. */
export const ecosystemPageDay = (id: string): string => ECOSYSTEM_PAGE_DAYS[id] ?? ECOSYSTEM_PAGES_CHECKED;
/** The day the list last changed: its newest page. */
export const ECOSYSTEM_LIST_CHANGED = '2027-01-01';

export interface EcosystemPageCopy {
  readonly title: string;
  /** The search description, 140 to 160 characters (SEO-16). Not shown on the page. */
  readonly description: string;
  readonly intro: string;
  /** What to have in hand first. */
  readonly ready: readonly string[];
  readonly parts: readonly { readonly ask: string; readonly answer: string }[];
}

/** One product's page, read out of the flat words file. */
export function pageCopy(words: Readonly<Record<string, string>>, id: string): EcosystemPageCopy {
  const say = (key: string): string => {
    const said = words[`${id}.${key}`];
    if (said === undefined) throw new Error(`ecosystem: "${id}.${key}" has no words`);
    return said;
  };
  const upTo = (key: string): number[] => {
    const numbers: number[] = [];
    for (let n = 1; words[`${id}.${key}.${n}`] !== undefined; n += 1) numbers.push(n);
    return numbers;
  };
  return {
    title: say('title'),
    description: say('description'),
    intro: say('intro'),
    ready: upTo('ready').map((n) => say(`ready.${n}`)),
    parts: upTo('ask').map((n) => ({ ask: say(`ask.${n}`), answer: say(`answer.${n}`) })),
  };
}
