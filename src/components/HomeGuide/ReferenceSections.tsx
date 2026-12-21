import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';

import { AI, AI_INTRO, BUILD, DATA, GLOSSARY, PLANS_INTRO, TROUBLE, TROUBLE_INTRO, WRITER } from './reference';
import { Runs } from './Runs';
import { COUNTING, COUNTING_INTRO, SETUP, SETUP_INTRO } from './setup';
import styles from './styles.module.css';

/**
 * The docs home's long half (owner decision 2026-12-21): setting up in order, how HabitForge counts, what AI does, a
 * map from what looks wrong to why, your data, the product's words, plans and limits, building on it, and who writes
 * these pages. Every word is read from `setup.ts` and `reference.ts`; Docusaurus prerenders it into the page's HTML.
 */
export default function ReferenceSections(): ReactNode {
  return (
    <>
      <section className={styles.section}>
        <h2 id="first-ten-minutes">Your first ten minutes</h2>
        <p className={styles.measure}>{SETUP_INTRO}</p>
        <ol className={`${styles.steps} ${styles.measure}`}>
          {SETUP.map((runs, index) => (
            <li key={String(index)}><Runs runs={runs} /></li>
          ))}
        </ol>
      </section>
      <section className={styles.section}>
        <h2 id="how-it-counts">How HabitForge counts</h2>
        <p className={styles.measure}>{COUNTING_INTRO}</p>
        <dl className={`${styles.terms} ${styles.measure}`}>
          {COUNTING.map(({ term, body }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd><Runs runs={body} /></dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={styles.section}>
        <h2 id="what-ai-does">What AI does here</h2>
        <p className={styles.measure}>{AI_INTRO}</p>
        <dl className={`${styles.terms} ${styles.measure}`}>
          {AI.map(({ term, body }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd><Runs runs={body} /></dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={styles.section}>
        <h2 id="when-something-looks-wrong">When something looks wrong</h2>
        <p className={styles.measure}>{TROUBLE_INTRO}</p>
        <dl className={`${styles.terms} ${styles.measure}`}>
          {TROUBLE.map(({ symptom, answer }) => (
            <div key={symptom}>
              <dt>{symptom}</dt>
              <dd><Runs runs={answer} /></dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={styles.section}>
        <h2 id="glossary">The words these pages use</h2>
        <dl className={styles.glossary}>
          {GLOSSARY.map(({ term, line }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{line}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={styles.section}>
        <h2 id="your-data">Your data</h2>
        <div className={styles.measure}>
          {DATA.map((runs, index) => (
            <p key={String(index)}><Runs runs={runs} /></p>
          ))}
        </div>
      </section>
      <section className={styles.section}>
        <h2 id="plans-and-limits">Plans and limits</h2>
        <p className={styles.measure}><Runs runs={PLANS_INTRO} /></p>
      </section>
      <section className={styles.section}>
        <h2 id="building-on-habitforge">Building on HabitForge</h2>
        <ul className={styles.guides}>
          {BUILD.map((page) => (
            <li key={page.to}><Link to={page.to}>{page.label}</Link>: {page.line}</li>
          ))}
        </ul>
      </section>
      <section className={styles.section}>
        <h2 id="who-writes-these-pages">Who writes these pages</h2>
        <p className={styles.measure}><Runs runs={WRITER} /></p>
      </section>
    </>
  );
}
