/** The words for code that runs in Node: the site's configuration, its sidebar and its plugins. */
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { LOCALES } from './locales';
import type { Locale } from './locales';
import { readFolder } from './read-words.mts';

const WORDS = fileURLToPath(new URL('../words', import.meta.url));

/** The languages written so far. A language joins the site when its folder is there. */
export const WRITTEN: readonly Locale[] = LOCALES.filter((locale) => existsSync(`${WORDS}/${locale}`));

/** The language being built: Docusaurus builds the site once per language and names it here. */
export function currentLocale(): Locale {
  const asked = process.env.DOCUSAURUS_CURRENT_LOCALE;
  return LOCALES.find((locale) => locale === asked) ?? 'en';
}

export const wordsDir = (locale: Locale): string => `${WORDS}/${locale}`;

/** A reader for one language's words, over all its files. A missing word stops the build. */
export function nodeWords(locale: Locale): (key: string, holes?: Readonly<Record<string, string | number>>) => string {
  const words = readFolder(wordsDir(locale));
  return (key, holes = {}) => {
    const said = words[key];
    if (said === undefined) throw new Error(`words: "${key}" is not in src/words/${locale}`);
    return said.replace(/\{(\w+)\}/g, (hole, name: string) => String(holes[name] ?? hole));
  };
}
