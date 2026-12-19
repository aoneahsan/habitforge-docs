import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';

import { FAQ, GUIDE_UPDATED, INTRO, POPULAR, START_HERE, plain } from './content';
import type { Run } from './content';
import styles from './styles.module.css';

const UPDATED_TEXT = new Date(`${GUIDE_UPDATED}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

function Runs({ runs }: { readonly runs: readonly Run[] }): ReactNode {
  return runs.map((run, index) =>
    typeof run === 'string' ? run : <Link key={`${run.to}-${String(index)}`} to={run.to}>{run.label}</Link>,
  );
}

/**
 * The docs home below the feature cards: what these pages explain, where to start, the guides people open most, and
 * the questions about the docs themselves, with FAQPage data built from the same answers.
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
        <Heading as="h2">What these pages explain</Heading>
        <div className={styles.measure}>
          {INTRO.map((runs, index) => (
            <p key={String(index)}><Runs runs={runs} /></p>
          ))}
        </div>
      </section>
      <section className={styles.section}>
        <Heading as="h2">Start here</Heading>
        <ol className={`${styles.steps} ${styles.measure}`}>
          {START_HERE.map((step) => (
            <li key={step.to}><Link to={step.to}>{step.label}</Link>: {step.line}</li>
          ))}
        </ol>
      </section>
      <section className={styles.section}>
        <Heading as="h2">Popular guides</Heading>
        <ul className={styles.guides}>
          {POPULAR.map((guide) => (
            <li key={guide.to}><Link to={guide.to}>{guide.label}</Link>: {guide.line}</li>
          ))}
        </ul>
      </section>
      <section className={styles.section}>
        <Heading as="h2">Questions about these docs</Heading>
        <div className={styles.faq}>
          {FAQ.map(({ question, answer }) => (
            <div key={question}>
              <h3>{question}</h3>
              <p><Runs runs={answer} /></p>
            </div>
          ))}
        </div>
        <p className={styles.updated}>
          Last updated <time dateTime={GUIDE_UPDATED}>{UPDATED_TEXT}</time> · Written by{' '}
          <Link href="https://aoneahsan.com/">Ahsan Mahmood</Link> under the Zaions name
        </p>
      </section>
    </div>
  );
}
