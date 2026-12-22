import React, { type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import data from '@site/src/data/rivals.json';
import W from '@words/compare.json';
import { fill, longDate, useLocale } from '@site/src/i18n/words';
import type { Locale } from '@site/src/i18n/locales';

/**
 * The dated facts each "Moving to HabitForge" guide prints, read from one copy of the app's
 * `docs/comparison-hub/competitors.json`. The app's contract test fails when the two differ.
 *
 * A raw anchor with its `rel` written out, because this is the only place the docs link to a third
 * party: new tab, `noopener noreferrer nofollow`. Docusaurus prerenders it, so it is in the built HTML.
 */
type Fact = { status: string; source?: string; checkedOn?: string };
type Price = {
  plan: string;
  amount: number | null;
  period: string;
  note?: string;
  source: string;
  checkedOn: string;
};
type Rival = {
  slug: string;
  name: string;
  officialUrl: string;
  lastChecked: string;
  prices: Price[];
  features: Record<string, Fact>;
};

const RIVALS: readonly Rival[] = data.competitors;
const OURS: Record<string, string> = data.ours;

const SAID: Readonly<Record<string, string>> = W;

/** A word whose key is put together from the data. */
function say(key: string): string {
  const said = SAID[`compare.${key}`];
  if (said === undefined) throw new Error(`RivalFacts: "compare.${key}" has no words`);
  return said;
}

const host = (url: string): string => new URL(url).hostname.replace(/^www\./, '');

function priceText(price: Price, locale: Locale): string {
  if (price.amount === null) return W['compare.notStated'];
  if (price.amount === 0) return W['compare.free'];
  const money = Number.isInteger(price.amount) ? `$${price.amount}` : `$${price.amount.toFixed(2)}`;
  const period = SAID[`compare.period.${price.period}`];
  return period === undefined ? money : fill(period, { amount: money }, locale);
}

const statusText = (status: string): string => say(`status.${status}`);

/** A link to a third party: a new tab, no ranking credit, no referrer. */
export function Out({ href, children }: { href: string; children: ReactNode }): ReactNode {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow">
      {children}
    </a>
  );
}

function rivalOf(slug: string): Rival {
  const rival = RIVALS.find((candidate) => candidate.slug === slug);
  if (!rival) throw new Error(`RivalFacts: no rival "${slug}" in src/data/rivals.json`);
  return rival;
}

/**
 * The guide's dated fact table: prices with plan names, then the feature rows. `hideNotStated` drops
 * the rows the rival's pages did not state; the guide then says once which those were.
 */
export function Facts({ slug, hideNotStated = false }: { slug: string; hideNotStated?: boolean }): ReactNode {
  const rival = rivalOf(slug);
  const locale = useLocale();
  const named = (sentence: string): string => fill(sentence, { name: rival.name }, locale);
  return (
    <>
      <p>
        <strong>
          {fill(W['compare.lastChecked'], { date: longDate(rival.lastChecked, locale) }, locale)}
        </strong>{' '}
        {W['compare.note']} <Out href={rival.officialUrl}>{named(W['compare.check'])}</Out>
      </p>
      <table>
        <caption>{named(W['compare.prices'])}</caption>
        <thead>
          <tr>
            <th scope="col">{W['compare.plan']}</th>
            <th scope="col">{W['compare.price']}</th>
            <th scope="col">{W['compare.terms']}</th>
            <th scope="col">{W['compare.source']}</th>
          </tr>
        </thead>
        <tbody>
          {rival.prices.map((price, at) => (
            <tr key={`${price.plan}-${price.period}`}>
              <th scope="row">{say(`${slug}.plan.${at + 1}`)}</th>
              <td>{priceText(price, locale)}</td>
              <td>{price.note === undefined ? null : say(`${slug}.note.${at + 1}`)}</td>
              <td>
                <Out href={price.source}>{host(price.source)}</Out>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <table>
        <caption>{named(W['compare.features'])}</caption>
        <thead>
          <tr>
            <th scope="col">{W['compare.feature']}</th>
            <th scope="col">{rival.name}</th>
            <th scope="col">HabitForge</th>
          </tr>
        </thead>
        <tbody>
          {data.features.map(({ key }) => {
            const fact = rival.features[key];
            if (hideNotStated && fact.status === 'not-stated') return null;
            return (
              <tr key={key}>
                <th scope="row">{say(`has.${key}`)}</th>
                <td>
                  {statusText(fact.status)}
                  {fact.source ? (
                    <>
                      {' '}
                      (<Out href={fact.source}>{host(fact.source)}</Out>)
                    </>
                  ) : null}
                </td>
                <td>{statusText(OURS[key])}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

/** The index page's list: one guide per rival, with the date its facts were read. */
export function RivalList(): ReactNode {
  const locale = useLocale();
  return (
    <ul>
      {RIVALS.map((rival) => (
        <li key={rival.slug}>
          <Link to={`/docs/compare/${rival.slug}`}>{fill(W['compare.guide'], { name: rival.name }, locale)}</Link>
          {' · '}
          {fill(W['compare.listChecked'], { date: longDate(rival.lastChecked, locale) }, locale)}
        </li>
      ))}
    </ul>
  );
}
