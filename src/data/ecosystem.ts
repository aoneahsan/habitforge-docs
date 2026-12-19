/**
 * "More from Zaions" on the docs site (owner decision 2026-12-18, projects-finalization-record#2 (B)): the roster, the
 * main products the band shows, and one line per product.
 *
 * 🔴 THE DOCS SITE'S OWN ANGLE: each line names one limit the product is honest about, built only from the roster's
 * facts. The app (`habitforge/src/i18n/en/content/ecosystem.ts`) says what each product does instead, so the two hosts
 * never print the same sentence. `src/data/ecosystem.json` is vendored from
 * the central product roster with its `sourceCommit`, HabitForge dropped, and filtered again
 * here so a re-vendor that forgets cannot list this product.
 */
import roster from './ecosystem.json';

export interface EcosystemProduct {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly liveUrl: string;
  readonly docsUrl: string | null;
  /** The name after "Visit": a person's site is visited by its address. */
  readonly visitName: string;
  /** Its place among the owner's main products, or null. */
  readonly mainOrder: number | null;
  readonly line: string;
}

export const ECOSYSTEM_TITLE = 'More from Zaions';
export const ECOSYSTEM_LEDE = 'Other products by the person who builds HabitForge, and the one limit worth knowing about each.';
export const ECOSYSTEM_SEE_ALL = 'See all products from Zaions';
export const ECOSYSTEM_LASTMOD: string = roster.vendoredOn;

const LINES: Readonly<Record<string, string>> = {
  "achat": "Anonymous rooms are the one part that works without an account; for everything else you sign in.",
  "aoneahsan-portfolio": "One developer, so each service is scoped on a call before there is a price; only small features have a stated start, $800.",
  "callvault": "Records only what the phone's own audio source exposes, and keeps recordings on the device unless private backup is on.",
  "capacitor-auth-manager": "Google is the only provider switched on in the 4.x line, so any other sign-in needs something else.",
  "clearhire": "Verification is only as good as the employer's reply: nothing is marked confirmed until a named company answers.",
  "eatthis": "It will not answer every question; the medical ones it hands back to you, for a doctor.",
  "empora": "Runs inside WordPress alone, so a shop on another platform cannot use it.",
  "labflow": "One kind of lab only, the diagnostic kind, and a draft result stays a draft until it is validated.",
  "lifewell": "Nothing past people and moments is required; the health, mind and life-stage parts wait until you want them.",
  "linux-cleanup": "Built for x86_64 machines alone; on another architecture neither the AppImage nor the .deb applies.",
  "macleanup": "Mac-only, and not every section can be undone, since some delete for good.",
  "native-update": "Flutter gets the narrowest part of it: images and config, and on Android only.",
  "netcage": "Selected apps lose their connection; the phone as a whole never does.",
  "pregnancypal": "No doctor-visit page or PDF on the free plan: those two start at Plus.",
  "rentparty": "Banking is handled by the game, so no player has to act as banker.",
  "slackvault": "Syncs every 15 minutes while your browser is open, and not while it is closed; the next run picks up what it missed.",
  "smsapp": "Ordinary Pakistani mobile numbers are the only destination it supports.",
  "strata-storage": "Keychain and encrypted preferences are phone features, so its secure storage is for iOS and Android.",
  "tilawah": "Recitation sessions are one-on-one, booked in your timezone; everything else is recorded and self-paced.",
  "trizlink": "Post publishing is not switched on yet: social posts stay drafts, while links and link-in-bio pages work today.",
  "video-controls-plus": "HTML5 video only, so a player built on anything else is outside its reach.",
  "waylock": "Testers alone can install it so far, with no public release yet; the planned control keeps a chosen stop in place while the rest move.",
  "windowsweep": "No network calls from the cleanup itself, and a dry run that removes nothing; personal files are picked row by row.",
  "ztools": "Uploads happen for some tools, and each tool states whether yours does before you use it.",
};

/** Every other showcase product, in the roster's order, with this site's line on it. */
export const ECOSYSTEM: readonly EcosystemProduct[] = roster.products
  .filter((product) => product.id !== 'habitforge' && !product.liveUrl.includes('habitforge.aoneahsan.com'))
  .map((product) => {
    const line = LINES[product.id];
    if (line === undefined) throw new Error(`ecosystem: no docs line for "${product.id}"`);
    return { ...product, line };
  });

/** The band: the owner's main products in the order he set (`mainOrder`, 2026-12-19). `/ecosystem` shows the rest too. */
export const FEATURED: readonly EcosystemProduct[] = ECOSYSTEM.filter((product) => product.mainOrder !== null);
