import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import HomeGuide from '@site/src/components/HomeGuide';

import { OTHER_PLATFORMS, PRIMARY_PLATFORM } from '@site/src/data/platforms';
import facts from '@site/seo/project.seo.json';
import styles from './index.module.css';

function HomepageHero(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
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
        {/* The one-sentence definition from the facts file, the same words the app's home and every listing open with. */}
        <p className={styles.heroSubtitle}>{facts.definition}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs"
          >
            Read the docs
          </Link>
          <Link className="button button--outline button--lg" href={PRIMARY_PLATFORM.href}>
            Open the app ↗
          </Link>
        </div>
        <p className={styles.also}>
          <span>Also on</span>
          {OTHER_PLATFORMS.filter((platform) => !platform.primary).map((platform) => (
            <Link key={platform.id} href={platform.href}>{platform.name}</Link>
          ))}
          <Link to="/apps">All apps →</Link>
        </p>
        <p className={styles.builtBy}>
          Built and maintained by{' '}
          <Link href="https://aoneahsan.com">the HabitForge team</Link> ·{' '}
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
      title="HabitForge habit tracker: how it works"
      description="How HabitForge works, page by page: the rope and what it measures, check-ins, streaks, points and levels, the optional community, and the web and Android apps."
    >
      <HomepageHero />
      <main>
        <HomepageFeatures />
        <HomeGuide />
      </main>
    </Layout>
  );
}
