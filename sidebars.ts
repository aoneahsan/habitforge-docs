import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

/**
 * Sidebar layout for the HabitForge docs.
 *
 * Every entry below points to a page that exists in `docs/`. Docusaurus
 * throws on a broken doc id at build time, so the build is the check that
 * this file and the content stay in sync.
 *
 * To add a page: create `docs/<group>/<slug>.md` and append its doc id
 * (e.g. `habits/create`) to the relevant array.
 */
const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    'getting-started',
    {
      type: 'category',
      label: 'Habits',
      collapsed: false,
      link: {
        type: 'generated-index',
        slug: '/habits',
        title: 'Habits: create, check in, read the rope',
        description:
          'Create a habit or start one from a template, check in, and read what the rope says: streaks, strength, points and levels, and how to pause or delete one.',
      },
      items: [
        'habits/create',
        'habits/check-ins-and-streaks',
        'habits/rope-strength',
        'habits/levels-and-points',
        'habits/manage',
        'habits/templates',
      ],
    },
    {
      type: 'category',
      label: 'Features',
      link: {
        type: 'generated-index',
        slug: '/features',
        title: 'HabitForge features beyond the check-in',
        description:
          'What HabitForge does beyond the daily check-in: analytics, achievements, the community, themes, reminders, AI and Speak, and the page tours.',
      },
      items: [
        'features/analytics',
        'features/achievements',
        'features/community',
        'features/themes',
        'features/reminders-and-notifications',
        'features/tours-and-walkthrough',
      ],
    },
    {
      type: 'category',
      label: 'Apps & offline',
      link: {
        type: 'generated-index',
        slug: '/apps',
        description:
          'Run HabitForge as a web app that installs to your home screen and keeps check-ins when the connection drops, or as the Android app on Google Play.',
      },
      items: [
        'apps/install-and-offline',
        'apps/android',
      ],
    },
    {
      type: 'category',
      label: 'Moving to HabitForge',
      link: { type: 'doc', id: 'compare/index' },
      items: [
        'compare/habitica',
        'compare/loop-habit-tracker',
        'compare/streaks',
        'compare/way-of-life',
        'compare/productive',
        'compare/habitnow',
        'compare/do-habits',
        'compare/fabulous',
        'compare/habitify',
        'compare/strides',
        'compare/habitkit',
        'compare/everyday',
      ],
    },
    {
      type: 'category',
      label: 'White-label & licensing',
      link: { type: 'doc', id: 'white-label/index' },
      items: [
        'white-label/delivered',
        'white-label/setup',
        'white-label/updates',
        'white-label/verify',
        'white-label/faq',
      ],
    },
    {
      type: 'category',
      label: 'Developers',
      link: { type: 'doc', id: 'developers/index' },
      items: [
        'developers/authentication',
        'developers/api',
        'developers/mcp',
        'developers/webhooks',
        'developers/calendar-feed',
        'developers/two-step-sign-in',
        'developers/changelog',
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      link: {
        type: 'generated-index',
        slug: '/reference',
        title: 'HabitForge reference: changes, terms, help',
        description:
          'The HabitForge changelog, a plain summary of the privacy policy and the terms of service, and where to get help when a check-in, streak or plan looks wrong.',
      },
      items: [
        'reference/changelog',
        'reference/privacy-and-terms',
        'reference/support',
      ],
    },
  ],
};

export default sidebars;
