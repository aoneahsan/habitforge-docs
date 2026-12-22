import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

import W from '@words/ecosystem.json';

import { logoOf, productPath, type EcosystemProduct } from '@site/src/data/ecosystem';
import { fill, useLocale } from '@site/src/i18n/words';
import styles from './styles.module.css';

/** A product's own mark. */
export function ProductMark({ product, size }: { readonly product: EcosystemProduct; readonly size: number }): ReactNode {
  return <img src={useBaseUrl(logoOf(product.id))} alt="" width={size} height={size} loading="lazy" className={styles.mark} />;
}

/** The product's site, its docs where it has them, and its page here. */
export function ProductLinks({ product }: { readonly product: EcosystemProduct }): ReactNode {
  const locale = useLocale();
  return (
    <p className={styles.links}>
      <Link href={product.liveUrl}>{fill(W['eco.visit'], { name: product.visitName }, locale)}</Link>
      {product.docsUrl ? <Link href={product.docsUrl}>{fill(W['eco.docs'], { name: product.name }, locale)}</Link> : null}
      <Link to={productPath(product.id)} aria-label={`${product.name}: ${W['eco.details']}`}>
        {W['eco.details']}
      </Link>
    </p>
  );
}
