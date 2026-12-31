import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

import { currentLocale, nodeWords } from './src/i18n/node-words';

const say = nodeWords(currentLocale());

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
      label: say('nav.habits'),
      collapsed: false,
      link: {
        type: 'generated-index',
        slug: '/habits',
        title: say('side.habits.title'),
        description: say('side.habits.description'),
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
      label: say('foot.features'),
      link: {
        type: 'generated-index',
        slug: '/features',
        title: say('side.features.title'),
        description: say('side.features.description'),
      },
      items: [
        'features/analytics',
        'features/achievements',
        'features/community',
        'features/ai-and-speak',
        'features/themes',
        'features/reminders-and-notifications',
        'features/tours-and-walkthrough',
      ],
    },
    {
      type: 'category',
      label: say('foot.apps'),
      link: {
        type: 'generated-index',
        slug: '/apps',
        description: say('side.apps.description'),
      },
      items: [
        'apps/install-and-offline',
        'apps/android',
      ],
    },
    {
      type: 'category',
      label: say('side.moving'),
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
        'compare/habit-tracker-daily-routine',
        'compare/habit-tracker-innergrow',
        'compare/habitbull',
        'compare/habitbox',
        'compare/habit-daily-tracker',
      ],
    },
    {
      type: 'category',
      label: say('side.licensing'),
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
      label: say('side.developers'),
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
      label: say('side.reference'),
      link: {
        type: 'generated-index',
        slug: '/reference',
        title: say('side.reference.title'),
        description: say('side.reference.description'),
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
