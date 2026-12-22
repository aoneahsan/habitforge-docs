import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import { useQueryString } from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import W from '@words/ecosystem.json';

import { ProductLinks, ProductMark } from '@site/src/components/MoreFromZaions/ProductLinks';
import { ECOSYSTEM } from '@site/src/data/ecosystem';
import { PERSON_ID } from '@site/src/data/publisherIds';
import { fill, useLocale } from '@site/src/i18n/words';
import styles from './ecosystem.module.css';

const VIEWS = ['grid', 'list', 'table'] as const;
type View = (typeof VIEWS)[number];
const isView = (value: string): value is View => VIEWS.some((view) => view === value);

function Shown({ view }: { readonly view: View }): ReactNode {
  if (view === 'table') {
    return (
      <div className={styles.scroller} tabIndex={0} role="region" aria-label={W['eco.head.title']}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">{W['eco.product']}</th>
              <th scope="col">{W['eco.limit']}</th>
              <th scope="col">{W['eco.links']}</th>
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
  const locale = useLocale();
  const { siteConfig } = useDocusaurusContext();
  const title = W['eco.head.title'];
  const description = fill(W['eco.head.description'], { count: ECOSYSTEM.length }, locale);
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    inLanguage: locale,
    author: { '@id': PERSON_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: ECOSYSTEM.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${siteConfig.url}${siteConfig.baseUrl}ecosystem/${product.id}/`,
        name: product.name,
      })),
    },
  };
  return (
    <Layout title={title} description={description}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(itemList)}</script>
      </Head>
      <main className="container margin-vert--xl">
        <h1>{W['eco.heading']}</h1>
        <p className={styles.lead}>{fill(W['eco.lead'], { count: ECOSYSTEM.length }, locale)}</p>
        <div role="group" aria-label={W['eco.views']} className={styles.views}>
          {VIEWS.map((name) => (
            <button key={name} type="button" aria-pressed={view === name} className={styles.view} onClick={() => setAsked(name === 'grid' ? '' : name)}>
              {W[`eco.${name}`]}
            </button>
          ))}
        </div>
        <Shown view={view} />
      </main>
    </Layout>
  );
}
