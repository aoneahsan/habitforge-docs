/**
 * The publisher graph every docs page carries (owner decision 2026-11-27; habitforge-docs#2,
 * projects-finalization-record#2): the person who builds HabitForge, the Zaions name he builds it under, and the product
 * with its real plans. The app's prerendered pages carry the same three nodes under the same `@id`s.
 *
 * 🔴 THE OFFERS ARE READ FROM `static/pricing.md`'s plan table, the page this site already publishes for buying agents
 * and keeps equal to the app's registry, so a price is written once on this host. A table that cannot be read fails the
 * build rather than shipping an empty or invented offer.
 */
import owner from './owner-profile.json';

export const PERSON_ID = 'https://aoneahsan.com/#person';
export const ORG_ID = 'https://zaions.com/#organization';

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
  const pricing = `${appUrl}/pricing`;
  const offers = planRows(markdown).flatMap((plan) => {
    const base = { '@type': 'Offer', priceCurrency: 'USD', url: pricing, availability: 'https://schema.org/InStock' };
    if (plan.month === '0') return [{ ...base, name: plan.name, price: '0' }];
    const unit = plan.perSeat ? ' a seat' : '';
    return [
      { ...base, name: `${plan.name}, monthly`, price: plan.month, description: `$${plan.month}${unit} a month`,
        priceSpecification: { '@type': 'UnitPriceSpecification', price: plan.month, priceCurrency: 'USD', billingDuration: 'P1M' } },
      { ...base, name: `${plan.name}, yearly`, price: plan.year, description: `$${plan.year}${unit} a year`,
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
        name: 'HabitForge Docs',
        description:
          'Official documentation for HabitForge, a habit tracker that shows your consistency as a rope, with check-in streaks, points and levels, analytics, achievements, an optional community, and themes. Web and Android.',
        inLanguage: 'en',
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
        description:
          'HabitForge is a habit tracker that turns your consistency into a visual rope. It uses the cue-routine-reward habit loop, daily check-ins that build streaks, points and a ten-tier level, weekly analytics, achievements, an optional community, and light/dark themes. It runs on the web and on Android. There is a free plan plus Pro and Family plans; on the web a plan is paid for by card through Polar, the payment provider, and starts when the payment is confirmed.',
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
