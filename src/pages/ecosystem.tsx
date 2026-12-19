import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import { ECOSYSTEM } from '@site/src/data/ecosystem';
import styles from './ecosystem.module.css';

const TITLE = 'Products from Zaions — and the limit worth knowing about each';
const DESCRIPTION =
  'Twenty-two other products by Ahsan Mahmood under the Zaions name, from Android apps to developer packages, each with the one limit its own documentation states plainly.';

/** `/ecosystem/`: every other showcase product, with its site and its docs. The band is left off this page. */
export default function Ecosystem(): ReactNode {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITLE,
    description: DESCRIPTION,
    author: { '@id': 'https://aoneahsan.com/#person' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: ECOSYSTEM.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: { '@type': 'SoftwareApplication', name: product.name, url: product.liveUrl, description: product.line },
      })),
    },
  };
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(itemList)}</script>
      </Head>
      <main className="container margin-vert--xl">
        <h1>Products from Zaions</h1>
        <p className={styles.lead}>
          Everything else Ahsan Mahmood builds and runs under the Zaions name: {ECOSYSTEM.length} products, from phone
          apps to developer packages. Under each name is the one limit its own docs are plain about, so you know it
          before you open the product.
        </p>
        <ul className={styles.list}>
          {ECOSYSTEM.map((product) => (
            <li key={product.id} className={styles.item}>
              <h2 className={styles.name}>{product.name}</h2>
              <p className={styles.line}>{product.line}</p>
              <p className={styles.links}>
                <Link href={product.liveUrl}>Visit {product.name}</Link>
                {product.docsUrl ? <Link href={product.docsUrl}>{product.name} docs</Link> : null}
              </p>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
