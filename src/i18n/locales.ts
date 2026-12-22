/**
 * The ten languages of this site: the app's list, in the app's order (`src/i18n/locales.ts` there).
 *
 * `intl` is what dates and numbers are written with. `search` is the language the search index splits words by.
 */
export const LOCALES = ['en', 'zh-Hans', 'hi', 'es', 'ar', 'fr', 'pt-BR', 'ru', 'ja', 'ur'] as const;
export type Locale = (typeof LOCALES)[number];

/* `search` is what the search index splits words by. Arabic, Chinese and Russian drop Latin letters on their own, and
   "Zapier" found nothing, or everything: they take English beside them. The others keep Latin words themselves. */
export const LOCALE_META: Readonly<Record<Locale, { readonly label: string; readonly dir: 'ltr' | 'rtl'; readonly intl: string; readonly search: readonly string[] }>> = {
  en: { label: 'English', dir: 'ltr', intl: 'en-GB', search: ['en'] },
  'zh-Hans': { label: '简体中文', dir: 'ltr', intl: 'zh-Hans-CN', search: ['en', 'zh'] },
  hi: { label: 'हिन्दी', dir: 'ltr', intl: 'hi-IN', search: ['hi'] },
  es: { label: 'Español', dir: 'ltr', intl: 'es-419', search: ['es'] },
  ar: { label: 'العربية', dir: 'rtl', intl: 'ar-u-nu-latn', search: ['en', 'ar'] },
  fr: { label: 'Français', dir: 'ltr', intl: 'fr-FR', search: ['fr'] },
  'pt-BR': { label: 'Português (Brasil)', dir: 'ltr', intl: 'pt-BR', search: ['pt'] },
  ru: { label: 'Русский', dir: 'ltr', intl: 'ru-RU', search: ['en', 'ru'] },
  ja: { label: '日本語', dir: 'ltr', intl: 'ja-JP', search: ['ja'] },
  ur: { label: 'اردو', dir: 'rtl', intl: 'ur-PK-u-nu-latn', search: ['fa'] },
};

export const isLocale = (value: string): value is Locale => LOCALES.some((locale) => locale === value);

const APP = 'https://habitforge.aoneahsan.com';

/** An app page in the reader's language: `/pricing` is `/ar/pricing` in Arabic. Anything that is not an app page is left alone. */
export function appUrl(href: string, locale: Locale): string {
  if (locale === 'en' || !(href === APP || href.startsWith(`${APP}/`))) return href;
  const path = href.slice(APP.length).replace(/^\/(?=$|#)/, '');
  return /\.\w+$/.test(path) ? href : `${APP}/${locale}${path}`;
}
