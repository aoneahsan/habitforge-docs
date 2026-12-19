import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';

import { ECOSYSTEM_LEDE, ECOSYSTEM_SEE_ALL, ECOSYSTEM_TITLE, FEATURED } from '@site/src/data/ecosystem';
import styles from './styles.module.css';

/**
 * The main products from the same developer, above the footer of every page but `/ecosystem/` (swizzled in
 * `src/theme/Footer`). Every product link is followed: Docusaurus gives an external `Link` `noopener noreferrer` and
 * never `nofollow`, which is the link law for our own products.
 */
export default function MoreFromZaions(): ReactNode {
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
        <ul className={styles.list}>
          {FEATURED.map((product) => (
            <li key={product.id} className={styles.item}>
              <Link className={styles.name} href={product.liveUrl}>{product.name}</Link>
              <p className={styles.line}>{product.line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
