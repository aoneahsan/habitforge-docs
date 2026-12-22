/**
 * The publisher graph every docs page carries (owner decision 2026-11-27; habitforge-docs#2,
 * projects-finalization-record#2): the person who builds HabitForge, the Zaions name he builds it under, and the product
 * with its real plans. The app's prerendered pages carry the same three nodes under the same `@id`s.
 *
 * 🔴 THE OFFERS ARE READ FROM `static/pricing.md`'s plan table, the page this site already publishes for buying agents
 * and keeps equal to the app's registry, so a price is written once on this host. A table that cannot be read fails the
 * build rather than shipping an empty or invented offer.
 */
import { appUrl as localized } from '../i18n/locales';
import { currentLocale, nodeWords } from '../i18n/node-words';
import owner from './owner-profile.json';
import { ORG_ID, PERSON_ID } from './publisherIds';

interface PlanRow {
  readonly name: string;
  readonly month: string;
  readonly year: string;
  readonly perSeat: boolean;
}

/**
 * The plan rows of `pricing.md`'s `## Plans` table.
 *
 * @param markdown - the file's text
 * @returns one row per plan, prices as plain decimals
 * @throws when fewer than three plans are found
 */
export function planRows(markdown: string): PlanRow[] {
  const table = markdown.slice(markdown.indexOf('## Plans'), markdown.indexOf('## Limits'));
  const rows = [...table.matchAll(/^\| (Free|Pro|Family) \| \$([\d.]+)( a seat)? \| \$([\d.]+)(?: a seat)? \|/gm)].map(
    ([, name = '', month = '', seat, year = '']) => ({ name, month, year, perSeat: seat !== undefined }),
  );
  if (rows.length < 3) throw new Error(`publisherGraph: read ${rows.length} plans from static/pricing.md, expected 3`);
  return rows;
}

/**
 * @param markdown - `static/pricing.md`
 * @param appUrl - the web app's origin
 * @param siteUrl - this docs site's origin
 * @returns the JSON-LD `@graph` object
 */
export function publisherGraph(markdown: string, appUrl: string, siteUrl: string): Record<string, unknown> {
  const locale = currentLocale();
  const say = nodeWords(locale);
  const pricing = localized(`${appUrl}/pricing`, locale);
  const offers = planRows(markdown).flatMap((plan) => {
    const base = { '@type': 'Offer', priceCurrency: 'USD', url: pricing, availability: 'https://schema.org/InStock' };
    if (plan.month === '0') return [{ ...base, name: say('schema.free'), price: '0' }];
    return [
      { ...base, name: say('schema.monthly', { plan: plan.name }), price: plan.month, description: say(plan.perSeat ? 'schema.seatMonth' : 'schema.month', { price: `$${plan.month}` }),
        priceSpecification: { '@type': 'UnitPriceSpecification', price: plan.month, priceCurrency: 'USD', billingDuration: 'P1M' } },
      { ...base, name: say('schema.yearly', { plan: plan.name }), price: plan.year, description: say(plan.perSeat ? 'schema.seatYear' : 'schema.year', { price: `$${plan.year}` }),
        priceSpecification: { '@type': 'UnitPriceSpecification', price: plan.year, priceCurrency: 'USD', billingDuration: 'P1Y' } },
    ];
  });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: say('site.title'),
        description: say('site.description'),
        inLanguage: locale,
        publisher: { '@id': ORG_ID },
        author: { '@id': PERSON_ID },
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
        '@type': 'Organization',
        '@id': ORG_ID,
        name: owner.organization.name,
        alternateName: owner.organization.alternateName,
        url: owner.organization.url,
        logo: owner.organization.logo,
        sameAs: owner.organization.sameAs,
        founder: { '@id': PERSON_ID },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${appUrl}/#app`,
        name: 'HabitForge',
        url: appUrl,
        description: say('site.app'),
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Web, Android',
        offers,
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORG_ID },
        isAccessibleForFree: true,
        softwareHelp: siteUrl,
      },
    ],
  };
}
