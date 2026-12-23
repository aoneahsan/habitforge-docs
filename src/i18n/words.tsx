/**
 * The words of the page being drawn.
 *
 * `@words/<file>.json` is the folder of the language being built (`src/words/<locale>`), so a page carries its own
 * language and no other. The files are flat: a key and a sentence. A sentence can hold `{name}`, a counted word
 * `{count|one=page|other=pages}`, and links written as in Markdown.
 */
import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import siteConfig from '@generated/docusaurus.config';

import { appUrl, isLocale, LOCALE_META } from './locales';
import type { Locale } from './locales';
import { writeDate, writeNumber } from './plainWriting';

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

type Holes = Readonly<Record<string, string | number>>;

/** The language of the page. */
export function useLocale(): Locale {
  const { i18n } = useDocusaurusContext();
  return isLocale(i18n.currentLocale) ? i18n.currentLocale : 'en';
}

/** Fills a sentence. Numbers are written, and counted words chosen, the way the language does it. */
export function fill(sentence: string, holes: Holes, locale: Locale): string {
  const { intl } = LOCALE_META[locale];
  return sentence.replace(/\{(\w+)(?:\|([^{}]*))?\}/g, (whole, name: string, forms: string | undefined) => {
    const value = holes[name];
    if (value === undefined) return whole;
    if (forms === undefined) return typeof value === 'number' ? writeNumber(value, intl) : value;
    const table = new Map(forms.split('|').map((form) => [form.slice(0, form.indexOf('=')), form.slice(form.indexOf('=') + 1)]));
    return table.get(new Intl.PluralRules(intl).select(Number(value))) ?? table.get('other') ?? whole;
  });
}

/** A day written out: `2026-12-21` is "21 December 2026". */
export function longDate(iso: string): string {
  const patterns = siteConfig.customFields?.datePatterns;
  return Array.isArray(patterns) ? writeDate(iso, patterns.map(String)) : iso;
}

/** A sentence as text alone, its links reduced to their words. */
export const plain = (sentence: string): string => sentence.replace(LINK, '$1');

/** A sentence with its links live. An app link opens the app in the page's language. */
export function Rich({ children }: { readonly children: string }): ReactNode {
  const locale = useLocale();
  const pieces: ReactNode[] = [];
  let at = 0;
  for (const link of children.matchAll(LINK)) {
    const [whole, label = '', href = ''] = link;
    pieces.push(children.slice(at, link.index), <Link key={link.index} to={appUrl(href, locale)}>{label}</Link>);
    at = link.index + whole.length;
  }
  return [...pieces, children.slice(at)];
}
