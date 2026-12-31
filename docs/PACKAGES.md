# Packages — HabitForge docs

**Last Updated:** 2026-12-31

Node 26.15.1 (`.nvmrc`, `engines.node >=26.15.1`), Yarn 4.19.0 (`packageManager`), `npmMinimalAgeGate: 0`.
Direct packages match the latest stable registry releases. Compatible transitive resolutions were refreshed with
`yarn up -R '*'`. This file is excluded from the published site
(`docusaurus.config.ts` → docs `exclude`).

**2026-12-31, held: `rtlcss` `~4.5.0`** (in `resolutions`). 4.6.0 leaves the theme's own styles unmirrored in Arabic and Urdu, without an error: the
back-to-top button, tags and icon gaps. It was live for a few minutes that evening and was taken back. The build now fails on it (`mirrorProblem` in
`plugins/seo-contract.mts`). **Lift it** when a build with the newest `rtlcss` passes that check.

**2026-12-31:** five more `resolutions` close advisories in the build tools (`tinypool`, `serialize-javascript` twice, `uuid`, `websocket-driver`). Drop each one when Docusaurus asks for that version itself.

**2026-12-22:** five typefaces joined for the languages our own faces do not draw (`@fontsource-variable/noto-sans-sc`,
`-jp`, `-devanagari`, `-arabic`, `noto-nastaliq-urdu`), each fetched only by its language's pages. TypeScript moved to 7.1,
oxlint to 1.99 and `oxlint-tsgolint` to 7.1.2000 together, because the linter's type engine follows the compiler's version.

| Package | Range | Kind | Purpose |
|---|---|---|---|
| `@docusaurus/core`, `plugin-content-docs`, `plugin-sitemap`, `preset-classic`, `theme-common` | ^3.10.2 | runtime | The site generator, docs, sitemap and theme |
| `@easyops-cn/docusaurus-search-local` | ^0.55.3 | runtime | Offline search, no third-party service |
| `@docusaurus/plugin-client-redirects` | ^3.10.2 | runtime | Retired `/docs/tags/*` addresses redirect to real pages (habitforge-docs#2, 2026-11-27) |
| `@mdx-js/react` | ^3.1.1 | runtime | MDX rendering |
| `clsx` | ^2.1.1 | runtime | Class names in the custom components |
| `prism-react-renderer` | ^2.4.1 | runtime | Code highlighting |
| `react` / `react-dom` | ^19.3.1 | runtime | The UI runtime |
| `@docusaurus/module-type-aliases`, `types` | ^3.10.2 | dev | Types for `yarn typecheck` |
| `@types/node` | ^26.6.11 | dev | Node types for the config and the site-pages plugin |
| `@types/react` / `@types/react-dom` | ^19.3.3 / ^19.3.0 | dev | React types |
| `oxlint` / `oxlint-tsgolint` | 1.96.0 / 7.0.2009 | dev | Type-aware lint, denying warnings, unsafe `any`, deprecated APIs, console calls and suspicious patterns |
| `typescript` | ~7.0.2 | dev | Strict `yarn typecheck:clean`. The site runs no `typescript-eslint` and no Capacitor CLI, the two tools that hold the rest of the fleet on 6.0 |

`yarn gates` runs the clean TypeScript check, type-aware lint and the existing build (claim, feed and SEO contract
checks included). `yarn install --immutable` succeeds with `YN0086` warnings from Docusaurus and Algolia transitive
peer declarations; the site's direct peers are satisfied. The warnings are recorded, not suppressed.

## Remaining upstream advisories

The recursive moderate-or-higher Yarn audit found 28 entries on 2026-12-02 (3 critical, 21 high, 4 moderate),
down from 142 before the compatible refresh. These packages are used by the site generator and its development
toolchain; the deployed output is static. Parent constraints rule out a safe forced transitive major:

| Affected package | Locked version | Parent constraint | Latest registry release | Recheck trigger |
|---|---:|---|---:|---|
| `tinypool` | 1.1.1 | `@docusaurus/core@3.10.2` requires `^1.0.2` | 2.2.0 | Docusaurus adopts 2.x |
| `websocket-driver` | 0.7.5 | `sockjs@0.3.24` requires `^0.7.4` | 0.8.3 | `sockjs` adopts 0.8.x or Docusaurus replaces its dev-server chain |
| `tar` | 7.5.24 | `node-gyp@13.1.0` requires `^7.5.7` | 8.0.5 | `node-gyp` adopts 8.x |
| `serialize-javascript` | 6.0.2 | `copy-webpack-plugin@11.0.0` and `css-minimizer-webpack-plugin@5.0.1` require 6.x | 7.1.4 | Docusaurus adopts newer webpack plugins |
| `uuid` | 8.3.2 | `sockjs@0.3.24` requires 8.x | 14.0.3 | `sockjs` adopts a safe major |
| `whatwg-encoding` | 3.1.1 | `encoding-sniffer@0.2.1` requires 3.x | 3.1.1 | Parent adopts `encoding-sniffer@1.x` |

Recheck after the next Docusaurus, Node toolchain or parent package release. No advisory is marked fixed by a
successful build alone.

## Workarounds

- `build` runs with `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG touches Node 26's disabled
  `localStorage` and prints an ExperimentalWarning. Upstream has no option; re-check on each Docusaurus minor and
  remove the flag when a build without it prints nothing.

## History

- 2026-11-16 — Node 26.13.1 LTS pass: `.nvmrc` 24 → 26.13.1, `engines.node` `>=24 <25` → `>=26.13.1`. Every package
  was already on its latest stable (`npm-check-updates` reported nothing to move).

## Guide lines replaced on 2026-12-24

Word for word, history only: `CLAUDE.md` holds what is true now.

**Last Updated**: 2026-12-17

| Last optimized | 2026-10-14 |

| Next routine optimization eligible | 2026-11-13 |

| Method | Rechecked Pages-only, claim-gate and feed routing; kept product claims tied to app evidence. |

Fleet Pass 2 package maintenance completed 2026-10-21 on Node 24. Typecheck, production build, the claim gate,
and controlled desktop/mobile browser checks passed; the build that passed was then published to `gh-pages`.
Do not repeat routine maintenance before 2026-11-13.

- Sitemap is regenerated on every `yarn build` (46 URLs as of 2026-07-23).

   app's tests**, and the same false sentence shipped three separate times before it. Last run: 59 files
   scanned, 0 retired claims, **16 truthful "not listed" files** — truthful only while the Play URL answers
   404. 🔴 When the owner promotes the app, flip `PLAY_LISTING_LIVE` and let the red output drive the sweep
   (RW-06); rehearsed with a plant, it named all 16.
