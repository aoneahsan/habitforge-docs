/**
 * The docs home's long half, part one (owner decision 2026-12-21, projects-finalization-record#4): setting up in the
 * order that works, and how HabitForge counts. Written for someone using the app, and every figure checked that day
 * against the app's code (`src/config/plans.ts`, `src/lib/habit-model.ts`, `home/homeContent.ts`).
 *
 * Read by `index.tsx`; a run of text is a string, a link is `{ to, label }` (the `Run` type in `content.ts`).
 */
import type { Run } from './content';

const APP = 'https://habitforge.aoneahsan.com';
const PLAY = 'https://play.google.com/store/apps/details?id=com.aoneahsan.habitforge';

export const SETUP_INTRO =
  'Eight steps, in the order that saves you going back. Only the first three are needed before your first check-in; the rest can wait for the day you want them.';

export const SETUP: readonly (readonly Run[])[] = [
  [
    'Open ',
    { to: `${APP}/`, label: 'habitforge.aoneahsan.com' },
    ' in any modern browser, or install the Android app from ',
    { to: PLAY, label: 'Google Play' },
    '. On an iPhone, open the web app in Safari and add it to your home screen, as ',
    { to: '/docs/apps/install-and-offline/', label: 'Install and offline' },
    ' shows.',
  ],
  [
    'Sign in with Google. It is the only way in, so there is no password to set, reset or forget. Your habits, streaks and settings belong to that Google account and follow it to any device.',
  ],
  [
    'Create one habit: a name and a schedule. The schedule decides which days count, so a weekday habit is never missed on a Saturday. Pick its type (build, break or maintain) and a category. ',
    { to: '/docs/habits/create/', label: 'Create a habit' },
    ' covers every field.',
  ],
  [
    'Write the loop: cue, routine, reward, craving and investment. All five are optional. A concrete cue written as an "after" (after the kettle goes on) gives the habit something to hang on. Draft with AI fills the five from the name, and nothing is saved until you press Save.',
  ],
  [
    'Check in on the first day the habit is due. One check-in already draws a visible thread, because 30 per cent of strength is whether today is done.',
  ],
  [
    'Turn on a reminder if you want one: the daily one in Settings, or one on the habit itself for its due days. Both are off until you switch them on. ',
    { to: '/docs/features/reminders-and-notifications/', label: 'Reminders and notifications' },
    ' explains the one switch that covers them all.',
  ],
  [
    'Set your look. The theme control in the header holds every appearance setting, from dark mode to text size and motion, and it follows your account. See ',
    { to: '/docs/features/themes/', label: 'Themes and customiser' },
    '.',
  ],
  [
    'Decide how visible you want to be before you post anything. A new profile is open to anyone signed in and appears on the leaderboard; Settings → Privacy changes both. The ',
    { to: '/docs/features/community/', label: 'Community' },
    ' page has the detail.',
  ],
];

export const COUNTING_INTRO =
  'Five numbers and one rule do most of the work. When a figure on your dashboard surprises you, it is almost always one of these.';

export const COUNTING: readonly { readonly term: string; readonly body: readonly Run[] }[] = [
  {
    term: 'A check-in',
    body: [
      'Marking a habit done on a day it is due. It earns 10 points, extends the streak and feeds the rope. A check-in made while the connection is down is kept on your device with its time and sent when the connection returns. See ',
      { to: '/docs/habits/check-ins-and-streaks/', label: 'Check-ins and streaks' },
      '.',
    ],
  },
  {
    term: 'The streak',
    body: [
      'Due days in a row with a check-in. Miss a due day and the streak ends. Your longest streak is kept apart from it and only ever goes up, so it still shows what you managed before the miss.',
    ],
  },
  {
    term: 'Strength and the rope',
    body: [
      'A score out of 100: the current streak counts for 40 per cent, the average across your habits for 30 per cent and how much of today is done for 30 per cent. The score sets the stage, from thread through string, rope and cable to chain. It is worked out the same way every time, so the same check-ins always draw the same rope. See ',
      { to: '/docs/habits/rope-strength/', label: 'Rope strength' },
      '.',
    ],
  },
  {
    term: 'Points and levels',
    body: [
      '10 points a check-in, plus each achievement\'s bonus when it unlocks. The ten levels start at Spark on 0 and go through Kindling at 100, Ember at 250, Flame at 500, Forge Hand at 1,000, Apprentice Smith at 2,000, Journeyman at 3,500, Blacksmith at 5,500 and Master Smith at 8,000, to Forge Master at 11,000. Nothing can buy points. See ',
      { to: '/docs/habits/levels-and-points/', label: 'Levels and points' },
      '.',
    ],
  },
  {
    term: 'Achievements',
    body: [
      'Twelve, worth 3,005 points together: four for streak length, three for total check-ins, two that need other people and three for how you keep your habits. None is hidden, and a streak that breaks later never takes one back. The ',
      { to: '/docs/features/achievements/', label: 'Achievements' },
      ' page lists all twelve.',
    ],
  },
  {
    term: 'The pause rule',
    body: [
      'A pause takes a habit off the daily list without counting it as missed. Its history and points stay, and its reminder is silent. Resuming starts the run again from zero: a pause protects what you earned, not the streak you were on. See ',
      { to: '/docs/habits/manage/', label: 'Manage a habit' },
      '.',
    ],
  },
];
