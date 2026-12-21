import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

import { ECOSYSTEM_WORDS, logoOf, productPath, type EcosystemProduct } from '@site/src/data/ecosystem';
import styles from './styles.module.css';

/** A product's own mark. */
export function ProductMark({ product, size }: { readonly product: EcosystemProduct; readonly size: number }): ReactNode {
  return <img src={useBaseUrl(logoOf(product.id))} alt="" width={size} height={size} loading="lazy" className={styles.mark} />;
}

/** The product's site, its docs where it has them, and its page here. */
export function ProductLinks({ product }: { readonly product: EcosystemProduct }): ReactNode {
  return (
    <p className={styles.links}>
      <Link href={product.liveUrl}>Visit {product.visitName}</Link>
      {product.docsUrl ? <Link href={product.docsUrl}>{product.name} docs</Link> : null}
      <Link to={productPath(product.id)} aria-label={`${ECOSYSTEM_WORDS.details}: ${product.name}`}>
        {ECOSYSTEM_WORDS.details}
      </Link>
    </p>
  );
}
