import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import APPS from '@words/apps.json';
import W from '@words/home.json';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import HomeGuide from '@site/src/components/HomeGuide';

import { OTHER_PLATFORMS, PRIMARY_PLATFORM } from '@site/src/data/platforms';
import { appUrl } from '@site/src/i18n/locales';
import { Rich, useLocale } from '@site/src/i18n/words';
import styles from './index.module.css';

function HomepageHero(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const locale = useLocale();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <svg
        className={styles.heroDecor}
        aria-hidden="true"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
      >
        <path
          d="M0 220 Q 360 120 720 220 T 1440 220 L 1440 360 L 0 360 Z"
          fill="#fff"
          opacity="0.18"
        />
        <path
          d="M0 280 Q 360 200 720 280 T 1440 280 L 1440 360 L 0 360 Z"
          fill="#fff"
          opacity="0.12"
        />
      </svg>
      <div className="container">
        <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
        {/* The one-sentence definition: in English, the facts file's words, which the app's home opens with. */}
        <p className={styles.heroSubtitle}>{W['home.hero.definition']}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs"
          >
            {W['home.hero.read']}
          </Link>
          <Link className="button button--outline button--lg" href={appUrl(PRIMARY_PLATFORM.href, locale)}>
            {W['home.hero.open']} ↗
          </Link>
        </div>
        <p className={styles.also}>
          <span>{W['home.hero.also']}</span>
          {OTHER_PLATFORMS.filter((platform) => !platform.primary).map((platform) => (
            <Link key={platform.id} href={platform.href}>{APPS[`apps.${platform.id}.name`]}</Link>
          ))}
          <Link to="/apps">{W['home.hero.all']} <span className={styles.on} aria-hidden="true">→</span></Link>
        </p>
        <p className={styles.builtBy}>
          <Rich>{W['home.hero.built']}</Rich> ·{' '}
          <Link href="https://linkedin.com/in/aoneahsan">LinkedIn</Link> ·{' '}
          <Link href="https://github.com/aoneahsan">GitHub</Link>
        </p>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title={W['home.head.title']}
      description={W['home.head.description']}
    >
      <HomepageHero />
      <main>
        <HomepageFeatures />
        <HomeGuide />
      </main>
    </Layout>
  );
}
