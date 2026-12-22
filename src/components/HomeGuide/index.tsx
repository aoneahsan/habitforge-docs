import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import W from '@words/home.json';

import { longDate, plain, Rich, useLocale } from '@site/src/i18n/words';
import ReferenceSections from './ReferenceSections';
import styles from './styles.module.css';

/** The day this page's words last changed. */
const GUIDE_UPDATED = '2026-12-21';

const FAQ = ([1, 2, 3, 4, 5] as const).map((n) => ({ question: W[`home.faq.${n}.question`], answer: W[`home.faq.${n}`] }));
const START = ['getting-started', 'create', 'check-ins-and-streaks', 'rope-strength'] as const;
const POPULAR = ['levels-and-points', 'achievements', 'manage', 'templates', 'analytics', 'community', 'reminders-and-notifications', 'ai-and-speak', 'themes', 'install-and-offline', 'android', 'developers'] as const;

/** "Last updated 21 December 2026 · Written by …", its date in a `<time>`. */
function Updated(): ReactNode {
  const locale = useLocale();
  const [before = '', after = ''] = W['home.updated'].split('{date}');
  return (
    <p className={styles.updated}>
      <Rich>{before}</Rich>
      <time dateTime={GUIDE_UPDATED}>{longDate(GUIDE_UPDATED, locale)}</time>
      <Rich>{after}</Rich>
    </p>
  );
}

/**
 * The docs home below the feature cards: what these pages explain, where to start, the guides people open most, the
 * long reference half (`ReferenceSections.tsx`), and the questions about the docs themselves, with FAQPage data built
 * from the same answers. Every word is in `src/words/<locale>/home.json`.
 */
export default function HomeGuide(): ReactNode {
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: plain(answer) },
    })),
  };
  return (
    <div className="container">
      <Head>
        <script type="application/ld+json">{JSON.stringify(faqPage)}</script>
      </Head>
      <section className={`${styles.section} ${styles.intro}`}>
        <h2 id="what-these-pages-explain">{W['home.explain.heading']}</h2>
        <div className={styles.measure}>
          {([1, 2, 3] as const).map((n) => (
            <p key={n}><Rich>{W[`home.explain.${n}`]}</Rich></p>
          ))}
        </div>
      </section>
      <section className={`${styles.section} farPart`}>
        <h2 id="start-here">{W['home.start.heading']}</h2>
        <ol className={`${styles.steps} ${styles.measure}`}>
          {START.map((page) => (
            <li key={page}><Rich>{W[`home.start.${page}`]}</Rich></li>
          ))}
        </ol>
      </section>
      <section className={`${styles.section} farPart`}>
        <h2 id="popular-guides">{W['home.popular.heading']}</h2>
        <ul className={styles.guides}>
          {POPULAR.map((page) => (
            <li key={page}><Rich>{W[`home.popular.${page}`]}</Rich></li>
          ))}
        </ul>
      </section>
      <ReferenceSections />
      <section className={`${styles.section} farPart`}>
        <h2 id="faq">{W['home.faq.heading']}</h2>
        <div className={styles.faq}>
          {FAQ.map(({ question, answer }) => (
            <div key={question}>
              <h3>{question}</h3>
              <p><Rich>{answer}</Rich></p>
            </div>
          ))}
        </div>
        <Updated />
      </section>
    </div>
  );
}
