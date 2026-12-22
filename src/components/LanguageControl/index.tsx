import type { KeyboardEvent, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import W from '@words/site.json';

import { isLocale, LOCALE_META } from '@site/src/i18n/locales';
import { useLocale } from '@site/src/i18n/words';
import styles from './styles.module.css';

/**
 * The two doors to the ten languages, as in the app: the globe in the bar at every width, and the button that names the
 * language in use, first on the footer's last line. Both open one list of links to this same page in each language, so
 * a choice is an address: it can be shared, and it works before the page's script has loaded a word.
 */
export default function LanguageControl({ place }: { readonly place: 'bar' | 'foot' }): ReactNode {
  const locale = useLocale();
  const { i18n, siteConfig } = useDocusaurusContext();
  const { pathname, search, hash } = useLocation();
  const [isOpen, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = `languages-${place}`;
  const page = pathname.slice(siteConfig.baseUrl.length);

  useEffect(() => {
    if (!isOpen) return undefined;
    box.current?.querySelector<HTMLAnchorElement>('[aria-current]')?.focus({ preventScroll: true });
    const away = (event: PointerEvent): void => {
      if (event.target instanceof Node && !box.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [isOpen]);

  const onKeyDown = (event: KeyboardEvent): void => {
    if (!isOpen) return;
    if (event.key === 'Escape') {
      setOpen(false);
      button.current?.focus();
      return;
    }
    const links = [...(box.current?.querySelectorAll<HTMLAnchorElement>('ul a') ?? [])];
    const at = links.findIndex((link) => link === document.activeElement);
    const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: links.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    links[(to + links.length) % links.length]?.focus();
  };

  return (
    <div
      ref={box}
      className={place === 'bar' ? styles.bar : styles.foot}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        className={styles.button}
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-label={place === 'bar' ? W['nav.language'] : `${W['nav.language']}: ${LOCALE_META[locale].label}`}
        onClick={() => setOpen(!isOpen)}
      >
        <svg viewBox="0 0 24 24" width={place === 'bar' ? 22 : 18} height={place === 'bar' ? 22 : 18} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9s1.3-6.3 3.9-9z" />
        </svg>
        {place === 'foot' ? (
          <>
            <span>{LOCALE_META[locale].label}</span>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </>
        ) : null}
      </button>
      <ul id={listId} className={styles.list} hidden={!isOpen}>
        {i18n.locales.filter(isLocale).map((code) => (
          <li key={code}>
            <a
              href={`${i18n.localeConfigs[code]?.baseUrl ?? '/'}${page}${search}${hash}`}
              lang={code}
              hrefLang={code}
              dir={LOCALE_META[code].dir}
              aria-current={code === locale ? 'true' : undefined}
            >
              {LOCALE_META[code].label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
