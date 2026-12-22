import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import { ProductMark } from '@site/src/components/MoreFromZaions/ProductLinks';
import { ECOSYSTEM, productPath } from '@site/src/data/ecosystem';
import { BACK_TO_LIST, ECOSYSTEM_PAGES, ECOSYSTEM_PAGES_CHECKED, READY_HEADING } from '@site/src/data/ecosystemPages';
import { PERSON_ID } from '@site/src/data/publisherGraph';
import styles from '@site/src/pages/ecosystem.module.css';

const SITE = 'https://habitforge-docs.aoneahsan.com';

/** The products either side in the roster, the ends joined, so that every page is one step from two others. */
const BESIDE = [['Previous product', -1], ['Next product', 1]] as const;

/** `/ecosystem/<id>/`: what to have ready before you start with one product, and its limits (`plugins/site-pages.ts`). */
export default function EcosystemProduct({ entry }: { readonly entry: { readonly id: string } }): ReactNode {
  const product = ECOSYSTEM.find((row) => row.id === entry.id);
  const copy = ECOSYSTEM_PAGES[entry.id];
  if (product === undefined || copy === undefined) throw new Error(`ecosystem: no page for "${entry.id}"`);
  const url = `${SITE}${productPath(product.id)}`;
  /* The portfolio is about a person, not a piece of software. */
  const about =
    product.id === 'aoneahsan-portfolio'
      ? { '@id': PERSON_ID }
      : { '@type': 'SoftwareApplication', name: product.name, url: product.liveUrl, description: product.line, creator: { '@id': PERSON_ID } };
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        name: copy.title,
        url,
        description: copy.description,
        dateModified: ECOSYSTEM_PAGES_CHECKED,
        about,
        author: { '@id': PERSON_ID },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'HabitForge Docs', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Products from Zaions', item: `${SITE}/ecosystem/` },
          { '@type': 'ListItem', position: 3, name: product.name, item: url },
        ],
      },
    ],
  };
  return (
    <Layout title={copy.title} description={copy.description}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(data)}</script>
      </Head>
      <main className="container margin-vert--lg">
        <Link to="/ecosystem/" className={styles.back}>{BACK_TO_LIST}</Link>
        <div className={styles.product}>
          <article>
            <h1>{copy.title}</h1>
            <p className={styles.lead}>{copy.intro}</p>
            {copy.parts.map(([ask, answer]) => (
              <section key={ask}>
                <h2>{ask}</h2>
                <p>{answer}</p>
              </section>
            ))}
          </article>
          <aside className={styles.panel} aria-label={product.name}>
            <ProductMark product={product} size={60} />
            <p className={styles.panelName}>{product.name}</p>
            <h2>{READY_HEADING}</h2>
            <ul>
              {copy.ready.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Link className="button button--primary" href={product.liveUrl}>Visit {product.visitName}</Link>
          </aside>
        </div>
        <nav className={styles.beside} aria-label="Products from Zaions">
          {BESIDE.map(([word, step]) => {
            const other = ECOSYSTEM[(ECOSYSTEM.indexOf(product) + step + ECOSYSTEM.length) % ECOSYSTEM.length];
            return other === undefined ? null : (
              <p key={word}>
                <span>{word}</span>
                <Link to={productPath(other.id)}>{other.name}</Link>
              </p>
            );
          })}
        </nav>
      </main>
    </Layout>
  );
}
