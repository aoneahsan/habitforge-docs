import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import W from '@words/apps.json';

import {CURRENT_SURFACE, PLATFORMS} from '@site/src/data/platforms';
import {appUrl} from '@site/src/i18n/locales';
import {useLocale} from '@site/src/i18n/words';
import styles from './apps.module.css';

/** `/apps` — "Get {Product}": every released surface, from `src/data/platforms.ts`. */
export default function Apps(): ReactNode {
  const locale = useLocale();
  return (
    <Layout title={W['apps.head.title']} description={W['apps.head.description']}>
      <main className="container margin-vert--xl">
        <Heading as="h1">{W['apps.title']}</Heading>
        <p className={styles.lead}>{W['apps.lead']}</p>
        <div className={styles.grid}>
          {PLATFORMS.map((platform) => {
            const current = platform.id === CURRENT_SURFACE;
            return (
              <article key={platform.id} className={styles.card}>
                <span className={styles.kicker}>{W[`apps.${platform.id}.name`]}</span>
                <Heading as="h2" className={styles.title}>{W[`apps.${platform.id}.title`]}</Heading>
                <p>{W[`apps.${platform.id}.text`]}</p>
                {current
                  ? <span className={styles.here}>{W['apps.here']}</span>
                  : <Link className={platform.primary ? 'button button--primary' : 'button button--secondary'} href={appUrl(platform.href, locale)}>{W[`apps.${platform.id}.cta`]}</Link>}
              </article>
            );
          })}
        </div>
      </main>
    </Layout>
  );
}
