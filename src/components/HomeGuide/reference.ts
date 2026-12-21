/**
 * The docs home's long half, part two (owner decision 2026-12-21, projects-finalization-record#4): a map from what
 * looks wrong to why, the product's own words, plans and limits, building on HabitForge, and who writes these pages.
 * Every answer is the behaviour the guide it links to describes, checked that day against the app's code.
 *
 * Read by `index.tsx`; a run of text is a string, a link is `{ to, label }` (the `Run` type in `content.ts`).
 */
import type { Run } from './content';

const APP = 'https://habitforge.aoneahsan.com';

export const TROUBLE_INTRO =
  'What people run into, why it happens and where the full answer is. Most of these are the app working as designed, which is worth knowing before you go looking for a bug.';

export const TROUBLE: readonly { readonly symptom: string; readonly answer: readonly Run[] }[] = [
  {
    symptom: 'My streak went back to zero, but I did the habit.',
    answer: [
      'A streak counts due days. If the schedule said the habit was due on a day with no check-in, the streak ended there. Check the habit\'s schedule; an edit changes the days from then on and never rewrites the past. See ',
      { to: '/docs/habits/check-ins-and-streaks/', label: 'Check-ins and streaks' },
      '.',
    ],
  },
  {
    symptom: 'The rope got thinner on a day I checked in.',
    answer: [
      'Strength also weighs how much of today is done and how your other habits are running. One habit done and three still waiting thins it a little until the rest are in.',
    ],
  },
  {
    symptom: 'I resumed a paused habit and its streak is zero.',
    answer: [
      'That is the pause rule. The history and points are kept; the run is not. Your next check-in starts a new one on the same habit.',
    ],
  },
  {
    symptom: 'A reminder never arrived.',
    answer: [
      'Reminders are off until you switch them on, and your device raises them, so it needs notification permission for HabitForge. If permission was refused, the switch turns itself back off. A habit\'s own reminder comes only on its due days, and never while it is paused. See ',
      { to: '/docs/features/reminders-and-notifications/', label: 'Reminders and notifications' },
      '.',
    ],
  },
  {
    symptom: 'Early Bird has not unlocked.',
    answer: [
      'It needs five check-ins made before 7 AM, read from your own device\'s clock at the moment you checked in. Check-ins from before HabitForge recorded that time do not count towards it. See ',
      { to: '/docs/features/achievements/', label: 'Achievements' },
      '.',
    ],
  },
  {
    symptom: 'A message about the connection covered the page.',
    answer: [
      'The connection dropped. Press Carry on offline: check-ins still work and are sent when it returns, while friends, the community, the leaderboard, your export and your account wait for it. See ',
      { to: '/docs/apps/install-and-offline/', label: 'Install and offline' },
      '.',
    ],
  },
  {
    symptom: 'I cannot find a password reset.',
    answer: [
      'There is no password. Sign in with the same Google account you used before; a different Google account opens a different HabitForge account.',
    ],
  },
  {
    symptom: 'It says I have reached the habit limit.',
    answer: [
      'Free counts 30 active habits, and paused or archived ones do not count. Pause what you are not doing now, or look at Pro and Family on the ',
      { to: `${APP}/pricing`, label: 'pricing page' },
      '.',
    ],
  },
  {
    symptom: 'Speak is asking for the microphone.',
    answer: [
      'It asks only when you press Start recording. A recording runs up to two minutes, and nothing it suggests is saved until you press Save. See ',
      { to: '/docs/features/ai-and-speak/', label: 'AI and Speak' },
      '.',
    ],
  },
  {
    symptom: 'I am on the leaderboard and did not ask to be.',
    answer: [
      'A new profile starts open to anyone signed in and ranked on the leaderboard. Settings → Privacy holds both switches: who can see you, and whether you are ranked. Turn either off whenever you like. See ',
      { to: '/docs/features/community/', label: 'Community' },
      '.',
    ],
  },
  {
    symptom: 'Someone on the board keeps bothering me.',
    answer: [
      'Block them from a post, a comment or their profile. They leave your board, comments, search, leaderboard, requests and notifications, and they are not told. Settings → Blocked is the one place to undo it.',
    ],
  },
  {
    symptom: 'My habits are different on my phone and my laptop.',
    answer: [
      'Check which Google account each one is signed in with. Habits belong to the account, not the device, so the same account shows the same habits everywhere once each device is back online.',
    ],
  },
  {
    symptom: 'An AI draft replaced what I had typed.',
    answer: [
      'Press Put back what I had, and what you wrote comes back. Nothing the draft filled in is saved until you press Save.',
    ],
  },
  {
    symptom: 'AI says I have used this month\'s allowance.',
    answer: [
      'Each AI feature has its own monthly allowance, and it comes back on the 1st. Settings → AI shows what you have used; the ',
      { to: `${APP}/pricing`, label: 'pricing page' },
      ' lists the allowance on each plan.',
    ],
  },
  {
    symptom: 'There is no HabitForge in the App Store.',
    answer: [
      'There is no iPhone app. Open the web app in Safari, then use Share and Add to Home Screen, and it opens in its own window.',
    ],
  },
];

export const AI_INTRO =
  'Four features use AI, and every one of them hands you a suggestion rather than a change. An AI draft can be wrong, so nothing reaches your habits, check-ins or the community until you press Save or Post.';

export const AI: readonly { readonly term: string; readonly body: readonly Run[] }[] = [
  {
    term: 'Habit drafts',
    body: [
      'On a new habit, Draft with AI fills the cue, routine, reward, craving and investment from the habit\'s name. Put back what I had restores what you wrote before.',
    ],
  },
  {
    term: 'Weekly reflections',
    body: ['The dashboard reads your last seven finished days back, habit by habit, with one suggestion.'],
  },
  {
    term: 'Post wording',
    body: [
      'On the community board, Help me word this rewords a post you wrote. It never writes a post from nothing.',
    ],
  },
  {
    term: 'Speak',
    body: [
      'Press Speak, then Start recording, and talk for up to two minutes about what you did and what you want to start. One recording can suggest check-ins for today or yesterday, a new habit and a community post; change or skip any of them before you save. The audio is deleted after 30 days, and the words stay until you delete the recording or your account.',
    ],
  },
  {
    term: 'The AI levels',
    body: [
      'Spark on Free, Pulse on Pro, Surge on Family, and on Pro after three unbroken paid months. Settings → AI shows your level and this month\'s use, which comes back on the 1st. Who processes what is in the ',
      { to: `${APP}/privacy#ai`, label: 'privacy policy' },
      '; the guide is ',
      { to: '/docs/features/ai-and-speak/', label: 'AI and Speak' },
      '.',
    ],
  },
];

export const DATA: readonly (readonly Run[])[] = [
  [
    'What HabitForge keeps is what it shows you back: your habits, check-ins, streaks, achievements, your place in any template you follow, and what you post in the community. Push is off until you turn it on, and reminder times never leave your device.',
  ],
  [
    'Export your data from Settings whenever you like. Delete your account from Settings or the ',
    { to: `${APP}/delete-account`, label: 'delete-account page' },
    ', and your habits, check-ins, posts and profile go with it. A template of yours that is on the list stays, without your name. Deletion cannot be undone, so export first if you might want the record.',
  ],
  [
    'The ',
    { to: `${APP}/privacy`, label: 'privacy policy' },
    ' and the ',
    { to: `${APP}/terms`, label: 'terms' },
    ' in the app are the documents that count; ',
    { to: '/docs/reference/privacy-and-terms/', label: 'Privacy and terms' },
    ' summarises them.',
  ],
];

export const GLOSSARY: readonly { readonly term: string; readonly line: string }[] = [
  { term: 'Habit loop', line: 'The cue, the routine and the reward written on a habit, plus its craving and its investment.' },
  { term: 'Build, break, maintain', line: 'The three kinds of habit: one you are starting, one you are stopping, one you are keeping.' },
  { term: 'Thread, string, rope, cable, chain', line: 'The five stages of the rope, weakest first.' },
  { term: 'Longest streak', line: 'Your best run of due days on a habit. A miss never lowers it.' },
  { term: 'Board', line: 'The community feed of posts, likes and comments.' },
  { term: 'Challenge', line: 'A shared goal over a set window. When several people tie, they all win.' },
  { term: 'Leaderboard', line: 'Everyone who chose to be ranked, by points. You can take yourself off it.' },
  { term: 'Template', line: 'A course with numbered days, followed as one habit: Day 46 of 180.' },
  { term: 'Household', line: 'The Family plan\'s group of three to six seats.' },
  { term: 'Speak', line: 'The feature that turns a recording into suggested records.' },
  { term: 'The AI levels', line: 'Spark on Free, Pulse on Pro, Surge on Family, and on Pro after three unbroken paid months.' },
  { term: 'Page tour', line: 'The short tour of one page, from Take a tour of this page in the header.' },
  { term: 'How HabitForge works', line: 'The six-step product page in the app, at /how-habitforge-works.' },
  { term: 'Access key', line: 'A key your own scripts use to call the API as you.' },
  { term: 'MCP', line: 'The connection an AI assistant such as Claude or ChatGPT uses to read and change your habits, once you approve it.' },
];

export const PLANS_INTRO: readonly Run[] = [
  'Every feature is on the free plan; the plans differ by scale. Free is $0 and keeps 30 active habits and 90 days of analytics history. Pro is $9.99 a month or $99.90 a year, with 100 habits and the full history. Family is $8.99 a seat a month or $89.90 a seat a year, for a household of three to six people, with no limit on active habits. The ',
  { to: `${APP}/pricing`, label: 'pricing page' },
  ' lists every limit, side by side.',
];

export const BUILD: readonly { readonly to: string; readonly label: string; readonly line: string }[] = [
  { to: '/docs/developers/', label: 'Developers', line: 'where to start: making an access key and what each plan allows.' },
  { to: '/docs/developers/api/', label: 'The API', line: 'read and change your own habits and check-ins over REST.' },
  { to: '/docs/developers/mcp/', label: 'MCP', line: 'connect Claude, ChatGPT or another assistant, and approve what it may do.' },
  { to: '/docs/developers/webhooks/', label: 'Webhooks', line: 'signed messages to your own address when something changes.' },
  { to: '/docs/developers/calendar-feed/', label: 'Calendar feed', line: 'your habit days in any calendar app that subscribes to a feed.' },
  { to: '/docs/developers/two-step-sign-in/', label: 'Two-step sign-in', line: 'a code from an authenticator app on top of Google sign-in.' },
];

export const WRITER: readonly Run[] = [
  'Ahsan Mahmood builds HabitForge and writes these pages, under the Zaions name. The source of this site is public on GitHub, so a correction can come from anyone. ',
  { to: '/about-developer/', label: 'About the developer' },
  ' tells where the idea came from and gives the dates the app grew by.',
];
