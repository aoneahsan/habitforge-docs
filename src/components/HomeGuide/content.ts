/**
 * The docs home page's words below the feature cards (owner decision 2026-12-18, projects-finalization-record#2 (A)):
 * what these pages explain, where to start, the guides people open most, and the questions about the docs themselves.
 *
 * One table, read twice: `index.tsx` renders it, and the same answers become the page's FAQPage data, so the structured
 * data can never say something the page does not. A run of text is a string; a link is `{ to, label }`.
 */
export type Run = string | { readonly to: string; readonly label: string };

const APP = 'https://habitforge.aoneahsan.com';
const PLAY = 'https://play.google.com/store/apps/details?id=com.aoneahsan.habitforge';

export const GUIDE_UPDATED = '2026-12-21';

export const INTRO: readonly (readonly Run[])[] = [
  [
    'This site explains how HabitForge works, one page at a time, for people who already use it and for anyone still deciding. HabitForge draws each habit as a rope: it thickens on the days you check in and frays where you stopped, and every page here says exactly how that picture is worked out.',
  ],
  [
    'You will find the cue, routine and reward written on each habit, the strength score and its three parts, how a streak starts, breaks and starts again, and the points behind each of the ten levels. Then come the parts you can leave alone until you want them: friends and challenges, templates you follow by the day, reminders, and the nine appearance settings. If you build on HabitForge, the developer pages cover the API, the MCP connection for AI assistants, webhooks and calendar feeds.',
  ],
  [
    'Every guide describes what the app does today. Where a feature has a limit, needs a paid plan or does not reach a platform, the page says so beside the feature itself. The app is at ',
    { to: `${APP}/`, label: 'habitforge.aoneahsan.com' },
    ', the plans are on its ',
    { to: `${APP}/pricing`, label: 'pricing page' },
    ', and the Android app is on ',
    { to: PLAY, label: 'Google Play' },
    '.',
  ],
];

export const START_HERE: readonly { readonly to: string; readonly label: string; readonly line: string }[] = [
  { to: '/docs/getting-started/', label: 'Getting started', line: 'open the app, sign in with Google and land on your first screen.' },
  { to: '/docs/habits/create/', label: 'Create a habit', line: 'name it, give it a schedule, and write its cue, routine and reward.' },
  { to: '/docs/habits/check-ins-and-streaks/', label: 'Check-ins and streaks', line: 'what one check-in counts for, and what a missed day changes.' },
  { to: '/docs/habits/rope-strength/', label: 'Rope strength', line: 'the three parts behind the rope, for the day a number surprises you.' },
];

export const POPULAR: readonly { readonly to: string; readonly label: string; readonly line: string }[] = [
  { to: '/docs/habits/levels-and-points/', label: 'Levels and points', line: 'ten levels from Spark to Forge Master, and where every point comes from.' },
  { to: '/docs/features/achievements/', label: 'Achievements', line: 'all twelve, what unlocks each one and the points it adds.' },
  { to: '/docs/habits/manage/', label: 'Manage a habit', line: 'edit it, pause it while you are away, or delete it for good.' },
  { to: '/docs/habits/templates/', label: 'Templates', line: 'follow a course by its numbered days, starting with a complete Arabic course.' },
  { to: '/docs/features/analytics/', label: 'Analytics', line: 'weekly charts that show which habits are holding and which are slipping.' },
  { to: '/docs/features/community/', label: 'Community', line: 'friends, challenges and a leaderboard, and how to make your profile private.' },
  { to: '/docs/features/reminders-and-notifications/', label: 'Reminders and notifications', line: 'one daily reminder, one per habit on its due days, and the in-app bell.' },
  { to: '/docs/features/ai-and-speak/', label: 'AI and Speak', line: 'what AI drafts for you, and why nothing is saved until you say so.' },
  { to: '/docs/features/themes/', label: 'Themes and customiser', line: 'nine settings, from dark mode to text size and motion.' },
  { to: '/docs/apps/install-and-offline/', label: 'Install and offline', line: 'add the web app to your home screen; check-ins wait on your device when the connection drops.' },
  { to: '/docs/apps/android/', label: 'Android', line: 'the Google Play app, and how it updates without a store release.' },
  { to: '/docs/developers/', label: 'Developers', line: 'the API, MCP for AI assistants, webhooks and calendar feeds.' },
];

export const FAQ: readonly { readonly question: string; readonly answer: readonly Run[] }[] = [
  {
    question: 'Do these pages cover the Android app too?',
    answer: [
      'Yes. The web app and the Android app work the same way, and one Google account shows the same habits on both. The ',
      { to: '/docs/apps/android/', label: 'Android page' },
      ' covers what differs: installing from Google Play and updates that arrive without a store release. There is no iOS app; on an iPhone you use the web app in Safari.',
    ],
  },
  {
    question: 'Which features need a paid plan?',
    answer: [
      'None. Every feature is on the free plan, limited by scale: 30 active habits and 90 days of analytics history, for example. Pro is $9.99 a month and Family is $8.99 a seat a month, and both lift those limits. The ',
      { to: `${APP}/pricing`, label: 'pricing page' },
      ' lists every limit.',
    ],
  },
  {
    question: 'Is there an API?',
    answer: [
      'Yes. You can reach your own habits through a REST API, connect an AI assistant through MCP, receive signed webhooks and subscribe a calendar to your habit days. The ',
      { to: '/docs/developers/', label: 'developer pages' },
      ' start with making an access key.',
    ],
  },
  {
    question: 'How do I know a page is current?',
    answer: [
      'Each guide shows the date it last changed at its foot, and the ',
      { to: '/docs/reference/changelog/', label: 'changelog' },
      ' lists what changed in the app, newest first. If a page and the app disagree, the app is right and the page is the bug.',
    ],
  },
  {
    question: 'Where do I report something a page gets wrong?',
    answer: [
      'Use the in-app contact form or one of the other routes on the ',
      { to: '/docs/reference/support/', label: 'support page' },
      '. The source of these docs is public on GitHub, so you can also open an issue there.',
    ],
  },
];

/** A run list as the plain sentence a reader sees: the FAQPage answers. */
export const plain = (runs: readonly Run[]): string => runs.map((run) => (typeof run === 'string' ? run : run.label)).join('');
