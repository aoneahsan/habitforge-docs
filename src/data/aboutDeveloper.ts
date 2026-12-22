/**
 * `/about-developer/` on the docs site (owner decision 2026-12-21): the same page the app serves at
 * habitforge.aoneahsan.com/about-developer. Its words are `src/words/<locale>/about.json`, a copy of the app's
 * catalogue; the two repositories build apart, so a change to the words there is made here in the same task.
 */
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
