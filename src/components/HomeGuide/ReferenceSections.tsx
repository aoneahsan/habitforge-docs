import type { ReactNode } from 'react';
import W from '@words/home.json';

import { Rich } from '@site/src/i18n/words';
import styles from './styles.module.css';

interface Entry {
  readonly term: string;
  readonly body: string;
}

const COUNTING = (['checkin', 'streak', 'strength', 'points', 'achievements', 'pause'] as const).map((id): Entry => ({ term: W[`home.counting.${id}.term`], body: W[`home.counting.${id}`] }));
const AI = (['drafts', 'reflections', 'wording', 'speak', 'levels'] as const).map((id): Entry => ({ term: W[`home.ai.${id}.term`], body: W[`home.ai.${id}`] }));
const FIFTEEN = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] as const;
const TROUBLE = FIFTEEN.map((n): Entry => ({ term: W[`home.trouble.${n}.symptom`], body: W[`home.trouble.${n}`] }));
const GLOSSARY = FIFTEEN.map((n): Entry => ({ term: W[`home.glossary.${n}.term`], body: W[`home.glossary.${n}`] }));
const BUILD = ['developers', 'api', 'mcp', 'webhooks', 'calendar-feed', 'two-step-sign-in'] as const;

function Entries({ entries, className }: { readonly entries: readonly Entry[]; readonly className: string }): ReactNode {
  return (
    <dl className={className}>
      {entries.map(({ term, body }) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd><Rich>{body}</Rich></dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * The docs home's long half (owner decision 2026-12-21): setting up in order, how HabitForge counts, what AI does, a
 * map from what looks wrong to why, your data, the product's words, plans and limits, building on it, and who writes
 * these pages. Docusaurus prerenders it into the page's HTML.
 */
export default function ReferenceSections(): ReactNode {
  const terms = `${styles.terms} ${styles.measure}`;
  return (
    <>
      <section className={styles.section}>
        <h2 id="first-ten-minutes">{W['home.setup.heading']}</h2>
        <p className={styles.measure}>{W['home.setup.intro']}</p>
        <ol className={`${styles.steps} ${styles.measure}`}>
          {([1, 2, 3, 4, 5, 6, 7, 8] as const).map((n) => (
            <li key={n}><Rich>{W[`home.setup.${n}`]}</Rich></li>
          ))}
        </ol>
      </section>
      <section className={styles.section}>
        <h2 id="how-it-counts">{W['home.counting.heading']}</h2>
        <p className={styles.measure}>{W['home.counting.intro']}</p>
        <Entries entries={COUNTING} className={terms} />
      </section>
      <section className={styles.section}>
        <h2 id="what-ai-does">{W['home.ai.heading']}</h2>
        <p className={styles.measure}>{W['home.ai.intro']}</p>
        <Entries entries={AI} className={terms} />
      </section>
      <section className={styles.section}>
        <h2 id="when-something-looks-wrong">{W['home.trouble.heading']}</h2>
        <p className={styles.measure}>{W['home.trouble.intro']}</p>
        <Entries entries={TROUBLE} className={terms} />
      </section>
      <section className={styles.section}>
        <h2 id="glossary">{W['home.glossary.heading']}</h2>
        <Entries entries={GLOSSARY} className={styles.glossary} />
      </section>
      <section className={styles.section}>
        <h2 id="your-data">{W['home.data.heading']}</h2>
        <div className={styles.measure}>
          {([1, 2, 3] as const).map((n) => (
            <p key={n}><Rich>{W[`home.data.${n}`]}</Rich></p>
          ))}
        </div>
      </section>
      <section className={styles.section}>
        <h2 id="plans-and-limits">{W['home.plans.heading']}</h2>
        <p className={styles.measure}><Rich>{W['home.plans.intro']}</Rich></p>
      </section>
      <section className={styles.section}>
        <h2 id="building-on-habitforge">{W['home.build.heading']}</h2>
        <ul className={styles.guides}>
          {BUILD.map((page) => (
            <li key={page}><Rich>{W[`home.build.${page}`]}</Rich></li>
          ))}
        </ul>
      </section>
      <section className={styles.section}>
        <h2 id="who-writes-these-pages">{W['home.writer.heading']}</h2>
        <p className={styles.measure}><Rich>{W['home.writer.body']}</Rich></p>
      </section>
    </>
  );
}
