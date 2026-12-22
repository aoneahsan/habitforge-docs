import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import W from '@words/ecosystem.json';
import PAGES from '@words/ecosystem-pages.json';

import { ProductMark } from '@site/src/components/MoreFromZaions/ProductLinks';
import { ECOSYSTEM, productPath } from '@site/src/data/ecosystem';
import { ECOSYSTEM_PAGES_CHECKED, pageCopy } from '@site/src/data/ecosystemPages';
import { PERSON_ID } from '@site/src/data/publisherIds';
import { fill, useLocale } from '@site/src/i18n/words';
import styles from '@site/src/pages/ecosystem.module.css';

/** The products either side in the roster, the ends joined, so that every page is one step from two others. */
const BESIDE = [['eco.beside.previous', -1], ['eco.beside.next', 1]] as const;

/** `/ecosystem/<id>/`: what to have ready before you start with one product, and its limits (`plugins/site-pages.ts`). */
export default function EcosystemProduct({ entry }: { readonly entry: { readonly id: string } }): ReactNode {
  const product = ECOSYSTEM.find((row) => row.id === entry.id);
  const locale = useLocale();
  const { siteConfig } = useDocusaurusContext();
  if (product === undefined) throw new Error(`ecosystem: no page for "${entry.id}"`);
  const copy = pageCopy(PAGES, product.id);
  const home = `${siteConfig.url}${siteConfig.baseUrl}`;
  const list = `${home}ecosystem/`;
  const url = `${list}${product.id}/`;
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
        inLanguage: locale,
        dateModified: ECOSYSTEM_PAGES_CHECKED,
        about,
        author: { '@id': PERSON_ID },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: siteConfig.title, item: home },
          { '@type': 'ListItem', position: 2, name: W['eco.heading'], item: list },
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
        <Link to="/ecosystem/" className={styles.back}>{W['eco.back']}</Link>
        <div className={styles.product}>
          <article>
            <h1>{copy.title}</h1>
            <p className={styles.lead}>{copy.intro}</p>
            {copy.parts.map(({ ask, answer }) => (
              <section key={ask}>
                <h2>{ask}</h2>
                <p>{answer}</p>
              </section>
            ))}
          </article>
          <aside className={styles.panel} aria-label={product.name}>
            <ProductMark product={product} size={60} />
            <p className={styles.panelName}>{product.name}</p>
            <h2>{W['eco.ready']}</h2>
            <ul>
              {copy.ready.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Link className="button button--primary" href={product.liveUrl}>{fill(W['eco.visit'], { name: product.visitName }, locale)}</Link>
          </aside>
        </div>
        <nav className={styles.beside} aria-label={W['eco.heading']}>
          {BESIDE.map(([word, step]) => {
            const other = ECOSYSTEM[(ECOSYSTEM.indexOf(product) + step + ECOSYSTEM.length) % ECOSYSTEM.length];
            return other === undefined ? null : (
              <p key={word}>
                <span>{W[word]}</span>
                <Link to={productPath(other.id)}>{other.name}</Link>
              </p>
            );
          })}
        </nav>
      </main>
    </Layout>
  );
}
