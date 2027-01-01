# Search-console fix log — habitforge-docs

Fixed path in every repo (`aoneahsan-cccs-search-issue-remediation`). Newest first. Not published: excluded in
`docusaurus.config.ts`. The audit session retests with the commands under **Retest**.

## Moving guides: rival facts checked again · 2026-12-20

Status: live since 2026-12-20, commit `c516ec3`, gh-pages `0c70cc4d`. Seen at 1440 and 390; live pages match the build; IndexNow 200.

`src/data/rivals.json` carries the facts read on 2026-12-20 for all 12 rivals, and each guide's date follows. No headline price moved: Habitify's yearly and lifetime rows now cite its App Store listing, Way of Life's and Strides' in-app price lists changed, and HabitKit's free limit reads "up to four habits".

Retest: open `/compare/strides`: the Strides Plus row lists $19.99 and $119.99 and no $99.99, dated 20 December 2026.

Live proof: live 2026-12-20.

## More from Zaions, the owner's order · 2026-12-19

Roster re-vendored at `18807c9`: same order on the docs band; `/ecosystem/` lists 24, with aoneahsan.com and SlackVault added.

## habitforge-docs#2 box 2 and projects-finalization-record#2 (A) and (B) · 2026-12-18 · commit: see `git log -- docs/search-consoles/fix-log.md`

Contract: `yarn seo:contract` (`plugins/seo-contract.mts`, page checks in `plugins/seo-contract-pages.mts`), the last step
of `yarn build`. On the previous build it failed with **223 problems**; the footer check, added later, failed on all 56
pages. It now passes. Planted defects it caught: the home guide inside a `hidden` element plus one page without the band
(17 problems), the project-page link removed plus two private paths in scripts (3).

| Box | SA | Evidence (before) | Root fix | Contract check | Live proof |
|---|---|---|---|---|---|
| 2 · two content pages (achievements, themes) | SA-P33 | short pages with little of their own | `docs/features/achievements.md`: all twelve with points and rarity; `docs/features/themes.md`: what the customiser changes and what it does not; both linked from related guides (`check-ins-and-streaks.md`, `getting-started.md`) | self-canonical, sitemap, no noindex | live 2026-12-19 |
| (A) docs home | thin home | cards only | `src/components/HomeGuide/`, `src/pages/index.tsx:75` | at least 500 words, 3 to 5 start steps, 8 to 12 guides, FAQPage equals the visible questions, a dated line | live 2026-12-19 |
| entity graph with plan offers | entity graph | no Person or Zaions, too few offers | `src/data/publisherGraph.ts`, `docusaurus.config.ts:125`; offers read from `static/pricing.md` | every page; each price must be in `pricing.md` | live 2026-12-19 |
| (B) "More from Zaions" band and `/ecosystem/` | mesh | no sibling linked | `src/components/MoreFromZaions/`, `src/theme/Footer/`, `src/pages/ecosystem.tsx` | band on every page except `/ecosystem/`; at least 20 products listed there | live 2026-12-19 |
| link to the project page on aoneahsan.com | mesh | absent | `docusaurus.config.ts:389` | exact URL, visible, in every footer; no owned link is nofollow | live 2026-12-19 |
| found on the way · the aoneahsan.com footer link opened the docs | mesh | `AUTHOR.url` was the docs address | `docusaurus.config.ts` (`AUTHOR.url`) | covered by the Person check | live 2026-12-19 |

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| Live proof of every row | live 2026-12-20 | — | done |
| Google re-crawl and Validate fix | console | daily audit | Validate fix |

### Retest

```bash
H=https://habitforge-docs.aoneahsan.com
for p in / /ecosystem/ /docs/features/achievements/ /docs/features/themes/; do curl -s -o /dev/null -w "%{http_code} $p\n" "$H$p"; done
curl -s $H/ | grep -o 'More from Zaions' | head -1
curl -s $H/docs/features/themes/ | grep -o 'aoneahsan.com/projects/com.aoneahsan.habitforge' | head -1
```

## habitforge-docs#2 — URL-level indexing + AEO fix list · 2026-11-27 · commit: see `git log -- docs/search-consoles/fix-log.md`

Status: the trailing-slash boxes and box 1 fixed; box 2 Pending. `yarn build` (zero warnings) ends with
`yarn seo:contract` (`plugins/seo-contract.mts`), which failed on a planted noindex on `/docs/` and then passed.
Rendered `/docs/` at 1440. Live-verified, google-pending (commit `153d72d`, gh-pages `48bac95`, IndexNow 200): `/docs` → 301
`/docs/` → 200; `/docs/tags/habits/` → refresh `/sitemap/`; 0 unslashed URLs in `sitemap.xml`.

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract | Live proof |
|---|---|---|---|---|---|
| Trailing-slash 404 (`/docs/` and every `/x/`) | P26 | `trailingSlash: false` wrote `x.html`; GitHub Pages 404s the slashed form | `docusaurus.config.ts` `trailingSlash: true`; the sitemap's ignore patterns gained their slashed forms; `plugins/site-pages.ts` dates routes slashless (`routeKey`) | fails on any `x.html` page, unslashed canonical or sitemap URL | see Retest |
| found by the contract · 32 tag pages had no meta description | P29/P32 | generated `/docs/tags/*` lists of pages the sidebar already groups | `tags:` → `topics:` in 46 docs (the `/sitemap` chips read it, `topicsOf`); every `/docs/tags/*` redirects to its matching page or `/sitemap` (`plugins/seo-redirects.mts`, new dependency `@docusaurus/plugin-client-redirects`). Not noindexed | each redirect and target checked | see Retest |
| 1 · feeds / llms.txt / sitemap | P33 | machine files; no `.md` mirrors on this host | none needed | — | — |

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| Google re-crawl and Validate fix | console | daily audit | Validate fix |

### Retest

```bash
H=https://habitforge-docs.aoneahsan.com
for p in /docs /docs/ /docs/tags/habits/; do printf '%s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$H$p")"; done
curl -s "$H/docs/tags/habits/" | grep -o 'http-equiv="refresh"[^>]*'
curl -s "$H/sitemap.xml" | grep -oE '<loc>[^<]*</loc>' | grep -vc '/</loc>'   # 0
```

### 2026-12-21 · seo-submit · docs

- IndexNow: 57 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 81 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 810 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: 810 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:habitforge-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-31 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-31 · seo-submit · docs

- IndexNow: 220 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-31 · seo-submit · docs

- IndexNow: 90 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-31 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:habitforge-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-31 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:habitforge-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2027-01-01 · seo-submit · docs

- IndexNow: 20 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2027-01-01 · seo-submit · docs

- IndexNow: 40 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:habitforge-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
