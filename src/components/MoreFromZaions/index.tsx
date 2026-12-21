import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';

import { ECOSYSTEM_LEDE, ECOSYSTEM_SEE_ALL, ECOSYSTEM_TITLE, ECOSYSTEM_WORDS, FEATURED } from '@site/src/data/ecosystem';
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
    <section className={styles.band} aria-labelledby="eco-title">
      <div className="container">
        <div className={styles.head}>
          <div>
            <h2 id="eco-title" className={styles.title}>{ECOSYSTEM_TITLE}</h2>
            <p className={styles.lede}>{ECOSYSTEM_LEDE}</p>
          </div>
          <Link className="button button--outline button--primary" to="/ecosystem/">{ECOSYSTEM_SEE_ALL}</Link>
        </div>
        <div role="group" aria-roledescription="carousel" aria-labelledby="eco-title"
          onPointerEnter={() => setInside(true)} onPointerLeave={() => setInside(false)}
          onFocus={() => setInside(true)} onBlur={() => setInside(false)}>
          <ul ref={track} className={styles.track} tabIndex={0} aria-labelledby="eco-title">
            {FEATURED.map((product, at) => (
              <li key={product.id} role="group" aria-roledescription="slide" aria-label={`${at + 1} of ${FEATURED.length}`} className={styles.slide}>
                <ProductMark product={product} size={44} />
                <h3 className={styles.name}>{product.name}</h3>
                <p className={styles.line}>{product.line}</p>
                <ProductLinks product={product} />
              </li>
            ))}
          </ul>
          <div className={styles.controls}>
            <button type="button" className={styles.step} aria-label={ECOSYSTEM_WORDS.previous} onClick={() => go(now - 1)}>
              <Mark d="M19 12H5M11 6l-6 6 6 6" turns />
            </button>
            <button type="button" className={styles.step} aria-label={ECOSYSTEM_WORDS.next} onClick={() => go(now + 1)}>
              <Mark d="M5 12h14M13 6l6 6-6 6" turns />
            </button>
            <button type="button" className={styles.step} onClick={() => setPlaying((was) => !was)}
              aria-label={isPlaying ? ECOSYSTEM_WORDS.pause : ECOSYSTEM_WORDS.play}>
              <Mark d={isPlaying ? 'M9 5v14M15 5v14' : 'M8 5l11 7-11 7z'} />
            </button>
            <span className={styles.position}>{now + 1} of {FEATURED.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
