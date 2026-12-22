/**
 * "More from Zaions" on the docs site (owner decision 2026-12-18, projects-finalization-record#2 (B)): the roster, the
 * main products the band shows, and one line per product.
 *
 * 🔴 THE DOCS SITE'S OWN ANGLE: each line names one limit the product is honest about, built only from the roster's
 * facts. The app (`habitforge/src/locales/en/`) says what each product does instead, so the two hosts
 * never print the same sentence. `src/data/ecosystem.json` is vendored from
 * the central product roster with its `sourceCommit`, HabitForge dropped, and filtered again
 * here so a re-vendor that forgets cannot list this product.
 */
import W from '@words/ecosystem.json';

import roster from './ecosystem.json';

export interface EcosystemProduct {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly liveUrl: string;
  readonly docsUrl: string | null;
  /** The name after "Visit": a person's site is visited by its address. */
  readonly visitName: string;
  /** Its place among the owner's main products, or null. */
  readonly mainOrder: number | null;
  readonly line: string;
}

const LINES: Readonly<Record<string, string>> = W;

/** Every other showcase product, in the roster's order, with this site's line on it. */
export const ECOSYSTEM: readonly EcosystemProduct[] = roster.products
  .filter((product) => product.id !== 'habitforge' && !product.liveUrl.includes('habitforge.aoneahsan.com'))
  .map((product) => {
    const line = LINES[`eco.line.${product.id}`];
    if (line === undefined) throw new Error(`ecosystem: no docs line for "${product.id}"`);
    return { ...product, line };
  });

/** Where a product's own mark is served. */
export const logoOf = (id: string): string => `/img/ecosystem/${id}.svg`;

/** One product's own page here. */
export const productPath = (id: string): string => `/ecosystem/${id}/`;

/** The band: the owner's main products in the order he set (`mainOrder`, 2026-12-19). `/ecosystem` shows the rest too. */
export const FEATURED: readonly EcosystemProduct[] = ECOSYSTEM.filter((product) => product.mainOrder !== null);
