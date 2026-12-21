import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import { useQueryString } from '@docusaurus/theme-common';
import Layout from '@theme/Layout';

import { ProductLinks, ProductMark } from '@site/src/components/MoreFromZaions/ProductLinks';
import { ECOSYSTEM, ECOSYSTEM_WORDS, productPath } from '@site/src/data/ecosystem';
import { PERSON_ID } from '@site/src/data/publisherGraph';
import styles from './ecosystem.module.css';

const TITLE = 'Products from Zaions, with one limit each';
const DESCRIPTION =
  `${ECOSYSTEM.length} other products by Ahsan Mahmood under the Zaions name, from Android apps to developer packages, each with its one plain limit and what to have ready before you start.`;
const SITE = 'https://habitforge-docs.aoneahsan.com';

const VIEWS = ['grid', 'list', 'table'] as const;
type View = (typeof VIEWS)[number];
const isView = (value: string): value is View => VIEWS.some((view) => view === value);

function Shown({ view }: { readonly view: View }): ReactNode {
  if (view === 'table') {
    return (
      <div className={styles.scroller} tabIndex={0} role="region" aria-label={TITLE}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">{ECOSYSTEM_WORDS.product}</th>
              <th scope="col">{ECOSYSTEM_WORDS.limit}</th>
              <th scope="col">{ECOSYSTEM_WORDS.links}</th>
            </tr>
          </thead>
          <tbody>
            {ECOSYSTEM.map((product) => (
              <tr key={product.id}>
                <th scope="row">{product.name}</th>
                <td>{product.line}</td>
                <td><ProductLinks product={product} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return (
    <ul className={view === 'grid' ? styles.grid : styles.rows}>
      {ECOSYSTEM.map((product) => (
        <li key={product.id} className={styles.item}>
          <div className={styles.named}>
            <ProductMark product={product} size={view === 'grid' ? 40 : 28} />
            <h2 className={styles.name}>{product.name}</h2>
          </div>
          {view === 'grid' ? <p className={styles.line}>{product.line}</p> : null}
          <ProductLinks product={product} />
        </li>
      ))}
    </ul>
  );
}

/** `/ecosystem/`: every other showcase product as cards, names or a table (`?view=`). The band is left off this page. */
export default function Ecosystem(): ReactNode {
  /* Empty in the built page, which is the cards. */
  const [asked, setAsked] = useQueryString('view');
  const view: View = isView(asked) ? asked : 'grid';
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITLE,
    description: DESCRIPTION,
    author: { '@id': PERSON_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: ECOSYSTEM.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE}${productPath(product.id)}`,
        name: product.name,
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
        <div role="group" aria-label={ECOSYSTEM_WORDS.views} className={styles.views}>
          {VIEWS.map((name) => (
            <button key={name} type="button" aria-pressed={view === name} className={styles.view} onClick={() => setAsked(name === 'grid' ? '' : name)}>
              {ECOSYSTEM_WORDS[name]}
            </button>
          ))}
        </div>
        <Shown view={view} />
      </main>
    </Layout>
  );
}
