import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';

import W from '@words/ecosystem.json';

import { FEATURED } from '@site/src/data/ecosystem';
import { fill, useLocale } from '@site/src/i18n/words';
import { ProductLinks, ProductMark } from './ProductLinks';
import styles from './styles.module.css';

const SLIDE_MS = 10_000;

const wantsStill = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Brings one slide to the start of the track, along the track only: the page never scrolls. */
function slideTo(track: HTMLElement, at: number): void {
  const slide = track.children[at]?.getBoundingClientRect();
  if (slide === undefined) return;
  const box = track.getBoundingClientRect();
  const isRtl = getComputedStyle(track).direction === 'rtl';
  track.scrollBy({ left: isRtl ? slide.right - box.right : slide.left - box.left, behavior: wantsStill() ? 'auto' : 'smooth' });
}

function Mark({ d, turns = false }: { readonly d: string; readonly turns?: boolean }): ReactNode {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={turns ? styles.turns : undefined}
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

/**
 * The main products from the same developer as a carousel, above the footer of every page but `/ecosystem/` (swizzled in
 * `src/theme/Footer`). Every slide is in the built HTML, and every product link is followed: Docusaurus gives an external
 * `Link` `noopener noreferrer` and never `nofollow`, which is the link law for our own products.
 *
 * Ten seconds a slide. It waits while the pointer or the keyboard is inside or the tab is hidden, starts stopped for
 * anyone who asked for less motion, and the button stops it for good.
 */
export default function MoreFromZaions(): ReactNode {
  const locale = useLocale();
  const place = (at: number): string => fill(W['eco.position'], { n: at + 1, total: FEATURED.length }, locale);
  const track = useRef<HTMLUListElement>(null);
  const [now, setNow] = useState(0);
  const [isPlaying, setPlaying] = useState(false);
  const [isInside, setInside] = useState(false);
  const [isHidden, setHidden] = useState(false);

  const go = (to: number): void => {
    const next = (to + FEATURED.length) % FEATURED.length;
    setNow(next);
    if (track.current) slideTo(track.current, next);
  };

  useEffect(() => {
    setPlaying(!wantsStill());
    const read = (): void => setHidden(document.hidden);
    document.addEventListener('visibilitychange', read);
    return () => document.removeEventListener('visibilitychange', read);
  }, []);

  useEffect(() => {
    if (!isPlaying || isInside || isHidden) return undefined;
    // polling-exception: local-timer — it turns a slide and asks for no data
    const timer = window.setTimeout(() => {
      const next = (now + 1) % FEATURED.length;
      setNow(next);
      if (track.current) slideTo(track.current, next);
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [isPlaying, isInside, isHidden, now]);

  return (
    <section className={`${styles.band} farPart`} aria-labelledby="eco-title">
      <div className="container">
        <div className={styles.head}>
          <div>
            <h2 id="eco-title" className={styles.title}>{W['eco.title']}</h2>
            <p className={styles.lede}>{W['eco.lede']}</p>
          </div>
          <Link className="button button--outline button--primary" to="/ecosystem/">{W['eco.seeAll']}</Link>
        </div>
        <div role="group" aria-roledescription={W['eco.carousel']} aria-labelledby="eco-title"
          onPointerEnter={() => setInside(true)} onPointerLeave={() => setInside(false)}
          onFocus={() => setInside(true)} onBlur={() => setInside(false)}>
          <ul ref={track} className={styles.track} tabIndex={0} aria-labelledby="eco-title">
            {FEATURED.map((product, at) => (
              <li key={product.id} aria-roledescription={W['eco.slide']} aria-label={place(at)} className={styles.slide}>
                <ProductMark product={product} size={44} />
                <h3 className={styles.name}>{product.name}</h3>
                <p className={styles.line}>{product.line}</p>
                <ProductLinks product={product} />
              </li>
            ))}
          </ul>
          <div className={styles.controls}>
            <button type="button" className={styles.step} aria-label={W['eco.previous']} onClick={() => go(now - 1)}>
              <Mark d="M19 12H5M11 6l-6 6 6 6" turns />
            </button>
            <button type="button" className={styles.step} aria-label={W['eco.next']} onClick={() => go(now + 1)}>
              <Mark d="M5 12h14M13 6l6 6-6 6" turns />
            </button>
            <button type="button" className={styles.step} onClick={() => setPlaying((was) => !was)}
              aria-label={isPlaying ? W['eco.pause'] : W['eco.play']}>
              <Mark d={isPlaying ? 'M9 5v14M15 5v14' : 'M8 5l11 7-11 7z'} />
            </button>
            <span className={styles.position}>{place(now)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
