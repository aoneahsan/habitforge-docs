# HabitForge Docs — Project Guide

**Last Updated**: 2026-12-17

<!-- fleet:node-26-14-0 v1 --> Node 26.14.0 (.nvmrc), packages latest — 2026-12-02

**Guide mirror:** `AGENTS.md` and `CLAUDE.md` are byte-identical. Update both together.

Public documentation / knowledge-base site for **HabitForge** (a habit tracker that shows your consistency as a rope — web app + Android; no iOS, no browser extension). This repo is **public**; the HabitForge app source is **private**. The docs exist so users, contributors, and search/AI engines (Google, Bing, ChatGPT, Perplexity, Claude, Gemini) can discover and learn about HabitForge.

- **Live docs**: https://habitforge-docs.aoneahsan.com
- **Parent app**: https://habitforge.aoneahsan.com
- **Repo (declared)**: https://github.com/aoneahsan/habitforge-docs (public, MIT)

| Context budget | Value |
|---|---|
| Last optimized | 2026-10-14 |
| Next routine optimization eligible | 2026-11-13 |
| Guide bytes | 8271 B |
| Covered subtree | Public docs repository root. |
| Method | Rechecked Pages-only, claim-gate and feed routing; kept product claims tied to app evidence. |

---

## What this is

- **Framework**: Docusaurus 3 (`@docusaurus/core` ^3.10.2), React 19, TypeScript ~7.0.2, Yarn 4.
- **Search**: `@easyops-cn/docusaurus-search-local` (offline local search — no Algolia signup).
- **Content**: Markdown doc pages describing the REAL app (rewritten 2026-07-23): `intro` + `getting-started`, `habits/` ×6 (create, check-ins-and-streaks, rope-strength, levels-and-points, manage, templates), `features/` ×7 (analytics, achievements, community, themes, reminders-and-notifications, ai-and-speak, tours-and-walkthrough), `apps/` ×2 (install-and-offline, android), `reference/` ×3 (changelog, privacy-and-terms, support), and the `compare/`, `developers/` and `white-label/` folders, plus generated-index category pages. **HabitForge has NO trackers/timers/journals/browser-extension/iOS** — the old generic-template content (extension, timers, trackers, journals, productivity, mobile-iOS, etc.) was deleted 2026-07-23.
- **AEO/SEO**: `robots.txt` (AI-bot allowlist + sitemap directive), `llms.txt` (llmstxt.org format), `pricing.md` (machine-readable — 🔴 rewritten 2026-09-03: it had said the paid plans were *not yet available for purchase*, false since W2; it now mirrors the app's generated `/pricing.md` and names it as the source), site-wide JSON-LD (`WebSite` + `Organization` + `Person` + `SoftwareApplication`), Docusaurus sitemap plugin. Every page carries distinct `title`/`description` + `last_update` front-matter.
- **Deploy target**: **GitHub Pages** (public repo) on the custom domain `habitforge-docs.aoneahsan.com` via `static/CNAME`, served from the `gh-pages` branch: build locally, then publish `build/` there by hand as a commit named `Deploy <main hash>: <what changed>`. The last one is at the top of `git log o/gh-pages`, once that branch is fetched by name (`git fetch o +refs/heads/gh-pages:refs/remotes/o/gh-pages`; a plain fetch brings `main` only). No GitHub Actions workflow since 2026-10-31 (`09c6c4c`). There is no Firebase config in this repo.
- **Brand**: **ember on iron** — the app's own tokens, not a second palette. Light primary `#d03b23` (ember-600), dark `#ff7b63` (ember-400), dark ground `#120c0a` (iron-950); the `--hf-gradient-fire` is now one hue darkening (ember-500→700). Changed 2026-09-01: the old orange→red gradient came from a Radix theme the app no longer uses, the OG share card built the same day is ember/iron, and the old light primary `#ea580c` scored **3.56** against white — below AA. `src/css/custom.css` carries the measurements.

---

## 🔴 Two build-time gates run here, and neither is in the app's test suite

1. **The claim gate** (`docusaurus.config.ts`, a `postBuild` plugin) reads the **BUILT** output against the
   retired-claim register vendored at `src/lib/publicClaims.ts`, and **fails the build** on a claim this
   product has retired. It exists because a docs-only deploy publishes this site **without ever running the
   app's tests**, and the same false sentence shipped three separate times before it. Last run: 59 files
   scanned, 0 retired claims, **16 truthful "not listed" files** — truthful only while the Play URL answers
   404. 🔴 When the owner promotes the app, flip `PLAY_LISTING_LIVE` and let the red output drive the sweep
   (RW-06); rehearsed with a plant, it named all 16.
2. **The discovery feed** (`src/plugins/discoveryFeed.ts`, 2026-09-12) emits `feed.xml` in `postBuild` from
   the docs' own `last_update.date`, newest first. It **refuses to render rather than invent**: a page with no
   valid date, or without a title and description, throws and fails the build, and an empty feed is an error.
   The head advertises it site-wide. `ignorePatterns` keeps `/search` and `/docs/tags` out of the sitemap —
   the old `/tags/**` never matched, because `routeBasePath` is `/docs`, so 32 tag and search pages had been
   submitted for months (sitemap 54 → 22).

## Build & verify (one-shot only — NEVER run dev/preview servers)

```bash
yarn install --immutable  # Yarn 4.19.0, lockfile unchanged
yarn typecheck:clean      # strict TypeScript 7, no incremental cache
yarn lint                 # type-aware Oxlint; warnings fail
yarn build                # Docusaurus, claim gate and SEO contract
```

- `yarn build` is **clean** (`[SUCCESS]`, zero warnings, zero broken links). `onBrokenLinks` is `'throw'` and `onBrokenMarkdownLinks` is `'throw'` (via `markdown.hooks`) so any broken internal link fails the build. `onBrokenAnchors` stays `'warn'` (cross-page heading anchors are fragile). `yarn gates` runs the three checks in order.
- Per workspace policy the dev server (`yarn start`) is **not** auto-run by tooling — run it yourself to preview.

Fleet Pass 2 package maintenance completed 2026-10-21 on Node 24. Typecheck, production build, the claim gate,
and controlled desktop/mobile browser checks passed; the build that passed was then published to `gh-pages`.
Do not repeat routine maintenance before 2026-11-13.

---

## Global rules — pointer, never a copy

Fleet law auto-loads into every session from `~/.claude/rules/`. It used to be pasted into this file;
a copy drifts and then contradicts the source, so only the pointer stays. (It had already drifted:
the local "Task Speed Over Docs" copy said ≤20% of effort where the rule says ~10%, and the
sub-agent copy still granted a default `Explore`/`Plan` agent for read-only exploration — a
carve-out that was **REVOKED**. No default sub-agent may be used for any work, exploration included.)

| Concern | Rule |
|---|---|
| Task speed over docs · no summary/status files | `~/.claude/rules/00-house-rules.md` |
| `nvm` → `npm` (global only) → `yarn` (all local) · `ncu -u` upgrades | `~/.claude/rules/package-management.md` |
| No default sub-agents · skills RULE #0 · model split | `~/.claude/rules/subagent-orchestration.md` + `skill-bindings.md` |
| Never start a dev server · one-shot gates only | `~/.claude/rules/dev-workflow.md` |
| Docs-site domain derivation · GitHub Pages only · never ship `docs/MANUAL-TASKS.md` | `~/.claude/rules/docs-sites.md` |
| Share = `WebShareModal` on web, `@capacitor/share` on native | `~/.claude/rules/share-feature.md` |
| Gitignore · secrets · 🔴 **PUBLIC repo — `.env`/keystores NEVER tracked** | `~/.claude/rules/project-config.md` |
| SEO/AEO · sitemap · feed | `~/.claude/rules/seo-aeo-ranking.md` |
| Portfolio + social content lives in the notebook, never here | `~/.claude/rules/portfolio-and-social.md` |

**Gitignore Last Verified: 2026-06-24.** Package upgrades last applied 2026-12-02 (direct deps current; compatible transitive resolutions refreshed, remaining advisories in `docs/PACKAGES.md`).

---

## Portfolio info file — weekly update rule

- Canonical file: `/home/ahsan/Documents/ahsan-notebook/static/assets/personal/projects-info-as-portfolio-item/apps/HABITFORGE-DOCS_portfolio-info_<YYYY-MM-DD>.md`
- Update at least once per week, and on any material change. The last-updated date lives in the filename.
- Keep a max-10-entry update history inside the file. On each refresh: prepend today's row, delete the previous dated file, write the new one.
- Tracker: `/home/ahsan/Documents/01-code/docs/tracking/portfolio-info-files-update-tracker.json`
- Last applied: 2026-05-29

---

## Notes

- **Blog:** `blog/` holds the team's posts, one `.md` each (front matter: `slug`, `title`, `description`, `authors: [team]`, `image`, `date`; `{/* truncate */}` after the opening line), each image in `static/img/social/`. Empty, the blog stays off; the first post turns on the blog, its RSS and Atom feeds, its search index, its dated sitemap entries (a post is dated by its own `date`, never git), its place on `/sitemap`, `/feed` and `/feed.xml`, and the Blog links. The words live in `src/data/blog.ts` (2026-11-22).
- Identifiers for app stores / Capacitor app id / npm: **N/A** for this docs site (those belong to the parent HabitForge app, not the docs).
- Sitemap is regenerated on every `yarn build` (46 URLs as of 2026-07-23).
- Editing docs: every page needs `title`, `description`, and `last_update.date` front-matter. 🔴 **The Arabic course's day list never enters this repository** (it is public; the list belongs to its author): name the template, link its page, quote no days. Keep pages **brief and honest** (definition-first opening sentence, a few internal links) — the docs-are-a-footnote rule applies; do not pad to a fixed word count.

<!-- RULE:main-context-model-workflow v2026-07-16 -->
<!-- Marker kept so the fleet write stays a no-op; the prose it guarded is now the pointer table above. -->
<!-- Global records live in ahsan-notebook/static/assets/claude-code/; ~/.claude/… symlinks into it. -->
<!-- Owner directives 2026-07-11 / 2026-07-14; fleet-rolled 2026-07-16. -->

## Stop-work Git gate

<!-- RULE:stop-work-git-gate v2026-10-20 -->

Before stopping, commit every legitimate change and work-progress checkpoint in this repository and each independent nested repository, fetch and merge the designated upstream, push the documented working branch, then verify an empty worktree and `0 0` ahead/behind. Never stash, discard, reset, rebase, or force-push. If synchronization is blocked, report the exact repository, branch, blocker, and next action instead of calling the work complete. The full workflow remains authoritative in `~/.claude/rules/git-workflow.md`.

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
| 2026-12-21 | "DEPLOY THE ABOUT-DEVELOPER PAGES AS EACH FINISHES, I APPROVE" | The `/about-developer` pages (website and docs) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, #5), from `docs/OWNER-VISION.md` and the dated project history | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
