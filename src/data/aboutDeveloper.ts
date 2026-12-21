/**
 * `/about-developer/` on the docs site (owner decision 2026-12-21, the about-developer standard): the same page the app
 * serves at habitforge.aoneahsan.com/about-developer, in the same words.
 *
 * 🔴 A COPY OF THE APP'S `src/i18n/en/content/aboutDeveloper.ts`, whose words the click dummy holds and the app's
 * `aboutDeveloper.parity.test.tsx` checks. The two repositories build apart and neither reads the other's tree, so a
 * change there is made here in the same task.
 */
export const ABOUT_WORDS = {
  'about.eyebrow': 'About the developer',
  'about.title': 'Built by Ahsan Mahmood',
  'about.handle': 'Ahsan Mahmood, aoneahsan on GitHub, builds and runs HabitForge under the Zaions name.',
  'about.why':
    'He built it after reading The Power of Habit, because he wanted to watch a habit getting stronger instead of reading a number about it.',
  'about.portfolio': "Visit Ahsan's portfolio",
  'about.zaions': 'Zaions',

  'about.vision.heading': 'Where the idea came from',
  'about.vision.1':
    "The book came first. Charles Duhigg's The Power of Habit describes a habit as a loop of cue, routine and reward, and several of its ideas clicked for Ahsan. He wanted them as a working system rather than a chapter read once, so that building a good habit, dropping an old one and understanding why you do what you do all get easier.",
  'about.vision.2':
    'The rope did not come from the book. Drawing a habit as threads that thicken, so you watch it getting stronger rather than read a count, was his own idea, and it is why every habit in HabitForge looks the way it does. The cue, the routine and the reward became fields on every habit.',
  'about.vision.3':
    'His aim is for HabitForge to cover everything to do with habits, and it does not yet. There is no guided way to keep an old habit\'s cue and reward while swapping its routine, nothing yet on keystone habits, and no iPhone app, widgets or health sync.',

  'about.journey.heading': 'How HabitForge got here',
  'about.journey.intro':
    'Each date below is a commit in one of HabitForge\'s repositories or a decision recorded on the day it was made.',
  'about.journey.2025-09-13': 'The first commit of HabitForge.',
  'about.journey.2026-05-10': 'The documentation site starts, as its own public repository.',
  'about.journey.2026-07-27': 'The rebuild begins. HabitForge is planned again from nothing, with the old app kept only as a reference.',
  'about.journey.2026-08-16': 'Every page of the new design, drawn first as a clickable mock-up, is approved.',
  'about.journey.2026-08-21': 'The rebuilt app replaces the old one.',
  'about.journey.2026-08-31': 'Version numbers start again at 1.0.0 for the rebuilt app.',
  'about.journey.2026-10-02': 'The Pro and Family plans go on sale.',
  'about.journey.2026-10-13': 'AI arrives: habit drafts, weekly reflections, post wording and Speak.',
  'about.journey.2026-10-25': 'The rebuilt Android app, version 1.5.0, is confirmed live on Google Play.',
  'about.journey.2026-11-05': 'The web app moves to Cloudflare Pages.',
  'about.journey.2026-11-20': 'The open platform goes live: an API, an MCP server for AI assistants, signed webhooks and two-step sign-in.',
  'about.journey.2026-12-17': 'Templates arrive, starting with a 180-day Arabic course.',

  'about.built.heading': 'How it is built',
  'about.built.1':
    'HabitForge is a React and TypeScript web app. The Android app is the same code inside a Capacitor shell, which is why one Google account opens the same habits on both. The data lives in Supabase, on Postgres, where row-level security decides who may read each row, and the web app is served from Cloudflare Pages.',
  'about.built.2':
    "Every screen was drawn first as a static design, approved, and only then built; tests compare the app's words with that design, so the two cannot drift apart. The rope and the charts are drawn with D3. The controls are built on React Aria, and motion can be calmed or switched off in the appearance settings.",
  'about.built.3':
    'There are no third-party ads, and nothing is paid for by selling what you record. The only promotions are for his own other products. The Android app updates itself in the background, so a fix does not wait for a store release.',

  'about.more.heading': 'More from Ahsan and Zaions',
  'about.more.intro': 'HabitForge is one of a set of products he builds and runs himself.',
  'about.more.ecosystem': 'Every other product, with a line on each',
  'about.more.projects': 'His projects on aoneahsan.com',
  'about.more.zaions': 'Zaions',
  'about.more.github': 'GitHub',
  'about.more.linkedin': 'LinkedIn',

  'about.contact.heading': 'Getting in touch',
  'about.contact.body':
    'For anything about HabitForge, the Help page inside the app has a contact form once you are signed in. The support page in the documentation lists the other ways to reach him, and a mistake in the documentation can be reported on GitHub.',
  'about.contact.support': 'The support page',
  'about.contact.signin': 'Sign in and open Help',
} as const;

export type AboutKey = keyof typeof ABOUT_WORDS;

/** The day this page's words last changed: its sitemap date. */
export const ABOUT_UPDATED = '2026-12-21';

/**
 * The journey, oldest first, with where each date comes from.
 *
 * - 2025-09-13 · `habitforge` repo, first commit `fd9db84`
 * - 2026-05-10 · `habitforge-docs` repo, first commit `a62e020`
 * - 2026-07-27 · the rebuild root, first commit `1c10f68` ("Phase 0 complete")
 * - 2026-08-16 · OD-49, recorded in `DECISIONS-LOG.md` by `a29c1e2`
 * - 2026-08-21 · `habitforge` `69211be`, "main becomes the rebuild"
 * - 2026-08-31 · `habitforge` `bd3ab06`, the version reset to 1.0.0 (OD-132)
 * - 2026-10-02 · `habitforge` `d704568`, card payments live on the web
 * - 2026-10-13 · `habitforge` `a66ad8a`, AI and Speak live (OD-165, OD-166)
 * - 2026-10-25 · OD-170, the owner confirming 1.5.0 on the Play production track
 * - 2026-11-05 · `habitforge` `98149d9` and `80678ff`, the move to Cloudflare Pages
 * - 2026-11-20 · `habitforge` `ebee98e`, open platform live (OD-190)
 * - 2026-12-17 · `habitforge` `b79a4b2`, habit templates (OD-191)
 */
export const ABOUT_JOURNEY = [
  '2025-09-13',
  '2026-05-10',
  '2026-07-27',
  '2026-08-16',
  '2026-08-21',
  '2026-08-31',
  '2026-10-02',
  '2026-10-13',
  '2026-10-25',
  '2026-11-05',
  '2026-11-20',
  '2026-12-17',
] as const;
