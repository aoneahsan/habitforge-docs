import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

import { ABOUT_JOURNEY, ABOUT_UPDATED, ABOUT_WORDS } from '@site/src/data/aboutDeveloper';
import type { AboutKey } from '@site/src/data/aboutDeveloper';
import owner from '@site/src/data/owner-profile.json';
import { ORG_ID, PERSON_ID } from '@site/src/data/publisherGraph';
import styles from './about-developer.module.css';

const TITLE = 'About the developer: Ahsan Mahmood';
const DESCRIPTION =
  'Ahsan Mahmood built HabitForge after reading The Power of Habit. Where the rope came from, the dates the app grew by, how it is built and how to reach him.';
const APP = 'https://habitforge.aoneahsan.com';

const say = (key: AboutKey): string => ABOUT_WORDS[key];
const day = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** The links under "More from Ahsan and Zaions", in the app page's order. Docusaurus opens each in a new tab, followed. */
const MORE: readonly { readonly href: string; readonly key: AboutKey }[] = [
  { href: 'https://aoneahsan.com/projects', key: 'about.more.projects' },
  { href: 'https://zaions.com', key: 'about.more.zaions' },
  { href: 'https://github.com/aoneahsan', key: 'about.more.github' },
  { href: 'https://www.linkedin.com/in/aoneahsan', key: 'about.more.linkedin' },
];

function Paragraphs({ keys }: { readonly keys: readonly AboutKey[] }): ReactNode {
  return keys.map((key) => (
    <p key={key} className={styles.measure}>
      {say(key)}
    </p>
  ));
}

/**
 * `/about-developer/`: who builds HabitForge, the vision, the dated journey, how it is built, more from him, and
 * contact; the same page and words as the app's, with AboutPage, Person and BreadcrumbList data.
 */
export default function AboutDeveloper(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const url = `${siteConfig.url}/about-developer/`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${url}#page`,
        name: TITLE,
        url,
        description: DESCRIPTION,
        dateModified: ABOUT_UPDATED,
        mainEntity: { '@id': PERSON_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: owner.person.name,
        alternateName: owner.person.alternateName,
        url: owner.person.url,
        jobTitle: owner.person.jobTitle,
        sameAs: owner.person.sameAs,
        worksFor: { '@id': ORG_ID },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'HabitForge Docs', item: `${siteConfig.url}/` },
          { '@type': 'ListItem', position: 2, name: 'About the developer', item: url },
        ],
      },
    ],
  };
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(graph)}</script>
      </Head>
      <main className="container margin-vert--lg">
        <header className={styles.hero}>
          <p>{say('about.eyebrow')}</p>
          <Heading as="h1" id="about">{say('about.title')}</Heading>
          <p className={`${styles.lead} ${styles.measure}`}>{say('about.handle')}</p>
          <p className={styles.measure}>{say('about.why')}</p>
          <div className={styles.actions}>
            <Link className="button button--primary" href="https://aoneahsan.com">{say('about.portfolio')}</Link>
            <Link className="button button--secondary" href="https://zaions.com">{say('about.zaions')}</Link>
          </div>
        </header>
        <section className={styles.section}>
          <Heading as="h2" id="vision">{say('about.vision.heading')}</Heading>
          <Paragraphs keys={['about.vision.1', 'about.vision.2', 'about.vision.3']} />
        </section>
        <section className={styles.section}>
          <Heading as="h2" id="journey">{say('about.journey.heading')}</Heading>
          <p className={styles.measure}>{say('about.journey.intro')}</p>
          <ol className={styles.journey}>
            {ABOUT_JOURNEY.map((iso) => (
              <li key={iso}>
                <time dateTime={iso}>{day(iso)}</time>
                <p>{say(`about.journey.${iso}`)}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className={styles.section}>
          <Heading as="h2" id="built">{say('about.built.heading')}</Heading>
          <Paragraphs keys={['about.built.1', 'about.built.2', 'about.built.3']} />
        </section>
        <section className={styles.section}>
          <Heading as="h2" id="more">{say('about.more.heading')}</Heading>
          <p className={styles.measure}>{say('about.more.intro')}</p>
          <ul className={styles.links}>
            <li><Link to="/ecosystem/">{say('about.more.ecosystem')}</Link></li>
            {MORE.map(({ href, key }) => (
              <li key={key}><Link href={href}>{say(key)}</Link></li>
            ))}
          </ul>
        </section>
        <section className={styles.section}>
          <Heading as="h2" id="contact">{say('about.contact.heading')}</Heading>
          <p className={styles.measure}>{say('about.contact.body')}</p>
          <ul className={styles.links}>
            <li><Link to="/docs/reference/support/">{say('about.contact.support')}</Link></li>
            <li><Link href={`${APP}/signin`}>{say('about.contact.signin')}</Link></li>
          </ul>
        </section>
      </main>
    </Layout>
  );
}
