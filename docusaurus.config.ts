import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { darkCode, lightCode } from './src/codeColours';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import discoveryFeed from './src/plugins/discoveryFeed';
import { seoRedirects } from './plugins/seo-redirects.mts';
import sitePagesPlugin, { inEveryLanguage, withLastmod } from './plugins/site-pages';
import { appUrl, LOCALE_META } from './src/i18n/locales';
import { datePatterns } from './src/i18n/plainWriting';
import { currentLocale, nodeWords, WRITTEN } from './src/i18n/node-words';
import appLinks from './src/remark/app-links';
import { searchResultLimits } from './src/lib/searchLimits';
import { OTHER_PLATFORMS, platformHref } from './src/data/platforms';
import { publisherGraph } from './src/data/publisherGraph';

const SITE_URL = process.env.DOCS_SITE_URL ?? 'https://habitforge-docs.aoneahsan.com';
const BASE_URL = process.env.DOCS_BASE_URL ?? '/';
/**
 * The language this process builds. Every language has a process of its own (`plugins/build-locales.mts`): the search
 * plugin sets its word splitting up once per process, so a second language in the same one would be indexed as English.
 */
const LOCALE = currentLocale();
const say = nodeWords(LOCALE);
const IN_ENGLISH = LOCALE === 'en';
const FEED_URL = new URL(`${IN_ENGLISH ? '' : `${LOCALE}/`}feed.xml`, new URL(BASE_URL, SITE_URL)).toString();
const BLOG_PATH = '/blog';

/**
 * Whether blog/ holds a post yet. Until it does, the blog stays off: an empty blog page would sit in sitemap.xml with
 * nothing on it, and a Blog link would point at it. The first post added to blog/ turns on the blog, its RSS and Atom
 * feeds, its search index, its dated sitemap entries, its place on /sitemap, /feed and /feed.xml, and the Blog links.
 */
const BLOG_DIR = fileURLToPath(new URL('./blog', import.meta.url));
const HAS_POSTS = existsSync(BLOG_DIR) && readdirSync(BLOG_DIR).some((name) => /\.mdx?$/.test(name));

const AUTHOR = {
  name: 'Ahsan Mahmood',
  email: 'aoneahsan@gmail.com',
  /* His own site. This was SITE_URL, so the footer's "The team — aoneahsan.com" link pointed back at the docs. */
  url: 'https://aoneahsan.com',
  linkedin: 'https://linkedin.com/in/aoneahsan',
  github: 'https://github.com/aoneahsan',
  npm: 'https://npmjs.com/~aoneahsan',
} as const;

/* Every released surface comes from src/data/platforms.ts. The Play listing went live after the rebuild's OD-02
   (on the owner's developer page, checked 2026-11-20), so the navbar and footer link it again. */
const APP_URL = platformHref('web');

/** The released surfaces, named in this language. */
const GET = [
  ...OTHER_PLATFORMS.map((platform) => ({ label: say(`apps.${platform.id}.name`), href: appUrl(platform.href, LOCALE) })),
  { label: say('nav.allApps'), to: '/apps' },
];
const SUPPORT_URL =
  'https://aoneahsan.com/payment?project-id=habitforge&project-identifier=com.aoneahsan.habitforge';
const DOCS_GITHUB = 'https://github.com/aoneahsan/habitforge-docs';

const config: Config = {
  title: say('site.title'),
  tagline: say('site.tagline'),
  favicon: 'img/favicon.svg',

  url: SITE_URL,
  baseUrl: BASE_URL,
  // Every page is `<route>/index.html`: GitHub Pages then 301s `/x` to `/x/`. With `false` it served `x.html` and
  // 404ed every slashed link (`/docs/`, habitforge-docs#2, SA-P26).
  trailingSlash: true,

  organizationName: 'aoneahsan',
  projectName: 'habitforge-docs',
  deploymentBranch: 'gh-pages',

  // The build IS the link checker: broken doc links fail the build so a
  // regression can't ship. Cross-page heading anchors stay `warn` (fragile,
  // not worth failing CI over).
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',
  onDuplicateRoutes: 'warn',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: [...WRITTEN],
    localeConfigs: Object.fromEntries(
      WRITTEN.map((locale) => [
        locale,
        {
          label: LOCALE_META[locale].label,
          direction: LOCALE_META[locale].dir,
          htmlLang: locale,
          // Stated, because a build of one language alone otherwise writes to the root and over English.
          baseUrl: locale === 'en' ? BASE_URL : `${BASE_URL}${locale}/`,
        },
      ]),
    ),
  },

  customFields: {
    author: AUTHOR,
    appUrl: APP_URL,
    docsGitHub: DOCS_GITHUB,
    datePatterns: datePatterns(LOCALE_META[LOCALE].intl),
  },

  // Site-wide JSON-LD: WebSite + Organization + Person (author) + the
  // HabitForge SoftwareApplication.
  headTags: [
    { tagName: 'meta', attributes: { name: 'yandex-verification', content: 'bfb02722189028cf' } },
    {
      tagName: 'link',
      attributes: {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: say('site.feed'),
        href: FEED_URL,
      },
    },
    {
      tagName: 'meta',
      attributes: { name: 'author', content: AUTHOR.name },
    },
    {
      tagName: 'meta',
      attributes: { name: 'application-name', content: 'HabitForge' },
    },
    {
      tagName: 'meta',
      /* ember-600, matching --ifm-color-primary in src/css/custom.css. This was
         #F97316 (orange-500) until 2026-09-01 and would have painted the mobile
         browser chrome a different colour from the page under it. */
      attributes: { name: 'theme-color', content: '#d03b23' },
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      /* Person https://aoneahsan.com/#person, Organization https://zaions.com/#organization (Zaions) and the
         SoftwareApplication with every plan as an offer, read from static/pricing.md (src/data/publisherGraph.ts). The
         app's prerendered pages carry the same @ids, so both hosts describe one person, one organization, one product. */
      innerHTML: JSON.stringify(
        publisherGraph(readFileSync(fileURLToPath(new URL('./static/pricing.md', import.meta.url)), 'utf8'), APP_URL, SITE_URL),
      ),
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/docs',
          sidebarPath: './sidebars.ts',
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal file docs/MANUAL-TASKS.md. Keep the path (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          remarkPlugins: [appLinks],
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            // docs/search-consoles/ is the fleet's fixed-path record of search-console work, never a page.
            'search-consoles/**',
            // docs/PACKAGES.md is the fleet's fixed-path dependency record, never a published page.
            'PACKAGES.md',
          ],
          editUrl: `${DOCS_GITHUB}/tree/main/`,
          showLastUpdateAuthor: false,
          showLastUpdateTime: true,
          breadcrumbs: true,
        },
        blog: HAS_POSTS && {
          path: 'blog',
          routeBasePath: BLOG_PATH.slice(1),
          blogTitle: say('blog.title'),
          blogDescription: say('blog.description'),
          blogSidebarTitle: say('blog.recent'),
          blogSidebarCount: 10,
          postsPerPage: 10,
          showReadingTime: false,
          // A post is dated by its own front matter (date), like a doc by its last_update.date: never git, never the build.
          showLastUpdateTime: false,
          showLastUpdateAuthor: false,
          // Every author and tag is defined once, in blog/authors.yml (and blog/tags.yml when a post uses one).
          onInlineAuthors: 'throw',
          onInlineTags: 'throw',
          onUntruncatedBlogPosts: 'throw',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: say('blog.title'),
            description: say('blog.description'),
            copyright: say('blog.copyright'),
            language: LOCALE,
          },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        // One sitemap.xml for the site: the English build lists every page in every language (`inEveryLanguage`).
        sitemap: IN_ENGLISH && {
          // Google ignores changefreq and priority, so neither is emitted.
          changefreq: null,
          priority: null,
          // 'date' writes YYYY-MM-DD. Whatever date Docusaurus finds (git, for the home page) is replaced below:
          // every <lastmod> comes from the docs' own last_update.date.
          lastmod: 'date',
          // The blog's tag, author, archive and later list pages only repeat its posts; each post is listed once.
          // Slashed forms too: under `trailingSlash: true` routes end in `/`.
          ignorePatterns: ['/search', '/search/', '/docs/tags', '/docs/tags/', '/docs/tags/**', '/blog/tags/**', '/blog/authors/**', '/blog/archive', '/blog/archive/', '/blog/page/**'],
          filename: 'sitemap.xml',
          // One date source for every URL (plugins/site-pages.ts): a doc its own date, a page that lists others the
          // newest of what it lists. An undated URL fails the build.
          createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) =>
            inEveryLanguage(withLastmod(await defaultCreateSitemapItems(params))),
        },
        gtag: undefined,
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    discoveryFeed,
    // The retired /docs/tags/* pages lead to real pages; plugins/seo-contract.mts re-checks every one after the build.
    // Only English ever had them.
    IN_ENGLISH && ['@docusaurus/plugin-client-redirects', { redirects: seoRedirects(fileURLToPath(new URL('.', import.meta.url))) }],
    // /sitemap and /feed as readable pages, and the dates sitemap.xml carries (plugins/site-pages.ts).
    sitePagesPlugin,
    /**
     * 🔴 THE CLAIM GATE — it reads the BUILT output, never the source.
     *
     * A docs-only deploy publishes this site without ever running the app
     * repo's test suite, so the app-side parity test cannot protect this host
     * on its own. This runs inside `docusaurus build`, which every deploy runs
     * first (build locally, then publish build/ to gh-pages; no Actions since
     * 2026-10-31), so a retired claim fails the build before it can reach a reader.
     *
     * It asserts on `outDir` rather than on `static/` because a claim can also
     * arrive through front matter, a React page or the site-wide JSON-LD — which
     * is exactly where the 2026-09-03 duplicate of this claim was found, in
     * `SoftwareApplication.description`, by a sweep rather than by reading.
     */
    function habitforgeClaimGate() {
      return {
        name: 'habitforge-claim-gate',
        async postBuild({ outDir }: { outDir: string }) {
          const { join } = await import('node:path');
          const { RETIRED_CLAIMS, PLAY_LISTING_LIVE, NOT_LISTED_PATTERN } = await import('./src/lib/publicClaims');

          const files: string[] = [];
          const walk = (dir: string): void => {
            for (const entry of readdirSync(dir)) {
              const full = join(dir, entry);
              if (statSync(full).isDirectory()) {
                if (entry !== 'assets' && entry !== 'img') walk(full);
              } else if (/\.(html|txt|md|json)$/.test(entry)) {
                files.push(full);
              }
            }
          };
          walk(outDir);

          // Anti-vacuity: a walk that found nothing must fail loudly rather than
          // report a clean build. A gate silently checking zero files is worse
          // than an absent one, because its presence is cited as coverage.
          if (files.length < 20) {
            throw new Error(
              `habitforge-claim-gate: only ${files.length} built files found under ${outDir} — refusing to report a pass.`,
            );
          }

          const found: string[] = [];
          let notListedLines = 0;
          for (const file of files) {
            const text = readFileSync(file, 'utf8');
            for (const claim of RETIRED_CLAIMS) {
              const hit = claim.pattern.exec(text);
              if (hit) {
                found.push(
                  `  ${file.slice(outDir.length + 1)}: "${hit[0]}" — ${claim.truth} (${claim.record})`,
                );
              }
            }
            if (NOT_LISTED_PATTERN.test(text)) {
              notListedLines += 1;
            }
          }

          if (found.length > 0) {
            throw new Error(
              `habitforge-claim-gate: ${found.length} retired claim(s) in the built site:\n${found.join('\n')}`,
            );
          }
          if (PLAY_LISTING_LIVE && notListedLines > 0) {
            throw new Error(
              `habitforge-claim-gate: the Play listing is live, but ${notListedLines} built file(s) still say it is not.`,
            );
          }
          if (!PLAY_LISTING_LIVE && notListedLines === 0) {
            throw new Error(
              'habitforge-claim-gate: no built file says the Android app is unlisted, but PLAY_LISTING_LIVE is false — either the flips ran early or this gate is reading nothing.',
            );
          }
          process.stdout.write(
            `habitforge-claim-gate: ${files.length} built files scanned, 0 retired claims, ${notListedLines} truthful "not listed" file(s).\n`,
          );
        },
      };
    },
    [
      // The package name, never require.resolve(): Docusaurus ships the site config to the browser, and a resolved
      // path would publish this machine's folders in main.js (the site-pages gate fails the build if it does).
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: [...LOCALE_META[LOCALE].search],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchResultLimits,
        indexBlog: HAS_POSTS,
        blogRouteBasePath: BLOG_PATH,
        docsRouteBasePath: '/',
      },
    ],
  ],

  themeConfig: {
    /* 🔴 A PNG, NOT THE SVG THIS NAMED UNTIL 2026-09-01. Facebook, X, LinkedIn
       and WhatsApp do not rasterise SVG, so every share of every docs page
       rendered with no card at all — while the tag was present and correct
       looking, which is why nothing caught it. The master beside it is
       `img/og-master.svg`; the PNG is its export. */
    image: 'img/og-default.png',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    metadata: [
      { name: 'keywords', content: say('site.keywords') },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: '@aoneahsan' },
      { name: 'twitter:creator', content: '@aoneahsan' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: say('site.title') },
    ],
    navbar: {
      title: 'HabitForge',
      logo: {
        alt: say('site.logo'),
        src: 'img/logo.svg',
        // The mark is square and the navbar draws it 32px tall; stated so the page does not shift when it loads.
        width: 32,
        height: 32,
      },
      items: [
        { to: '/docs', label: say('nav.docs'), position: 'left' },
        { to: '/docs/getting-started', label: say('nav.start'), position: 'left' },
        { to: '/docs/habits', label: say('nav.habits'), position: 'left' },
        { to: '/docs/features/community', label: say('nav.community'), position: 'left' },
        ...(HAS_POSTS ? [{ to: BLOG_PATH, label: say('nav.blog'), position: 'left' as const }] : []),
        {
          type: 'dropdown',
          label: say('nav.get'),
          position: 'right',
          items: GET,
        },
        { href: DOCS_GITHUB, label: 'GitHub', position: 'right' },
        // The globe, in the bar at every width (src/theme/NavbarItem/ComponentTypes.tsx).
        { type: 'custom-language', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: say('nav.get'),
          items: GET,
        },
        {
          title: say('foot.documentation'),
          items: [
            { label: say('nav.start'), to: '/docs/getting-started' },
            { label: say('nav.habits'), to: '/docs/habits' },
            { label: say('foot.features'), to: '/docs/features' },
            { label: say('foot.apps'), to: '/docs/apps' },
            { label: say('foot.changelog'), to: '/docs/reference/changelog' },
            ...(HAS_POSTS ? [{ label: say('nav.blog'), to: BLOG_PATH }] : []),
            { label: say('foot.sitemap'), to: '/sitemap' },
            { label: say('foot.feed'), to: '/feed' },
            { label: say('foot.more'), to: '/ecosystem/' },
          ],
        },
        {
          title: 'HabitForge',
          items: [
            { label: say('foot.privacy'), to: '/docs/reference/privacy-and-terms' },
            { label: say('foot.support'), to: '/docs/reference/support' },
            { label: say('foot.source'), href: DOCS_GITHUB },
          ],
        },
        {
          title: say('foot.builtBy'),
          items: [
            { label: say('foot.about'), to: '/about-developer/' },
            { label: say('foot.team'), href: AUTHOR.url },
            { label: say('foot.project'), href: 'https://aoneahsan.com/projects/com.aoneahsan.habitforge' },
            { label: 'LinkedIn', href: AUTHOR.linkedin },
            { label: 'GitHub', href: AUTHOR.github },
            { label: say('foot.npm'), href: AUTHOR.npm },
            { label: say('foot.email'), href: `mailto:${AUTHOR.email}` },
            { label: say('foot.supportProject'), href: SUPPORT_URL },
          ],
        },
      ],
      copyright: say('foot.credit', { year: new Date().getFullYear() }),
    },
    prism: {
      theme: lightCode,
      darkTheme: darkCode,
      additionalLanguages: ['bash', 'json', 'tsx', 'typescript'],
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
