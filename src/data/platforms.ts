/**
 * Every place HabitForge is released — the ONLY place a store or surface URL lives in this docs site
 * (names and lines: `src/words/<locale>/apps.json`). Each surface passed its release proof on `verified`:
 * the web app answered 200, the Play listing is on the owner's developer page.
 */
export type PlatformId = 'web' | 'android' | 'docs';

export interface Platform {
  id: PlatformId;
  href: string;
  primary?: boolean;
  verified: string;
}

export const PLATFORMS: readonly Platform[] = [
  {id: 'web', href: 'https://habitforge.aoneahsan.com', primary: true, verified: '2026-11-20'},
  {id: 'android', href: 'https://play.google.com/store/apps/details?id=com.aoneahsan.habitforge', verified: '2026-11-20'},
  {id: 'docs', href: 'https://habitforge-docs.aoneahsan.com', verified: '2026-11-20'},
];

/** This site is the docs surface. */
export const CURRENT_SURFACE: PlatformId = 'docs';
export const OTHER_PLATFORMS: readonly Platform[] = PLATFORMS.filter((platform) => platform.id !== CURRENT_SURFACE);
export const PRIMARY_PLATFORM: Platform = PLATFORMS.find((platform) => platform.primary) ?? PLATFORMS[0];
export function platformHref(id: PlatformId): string {
  const found = PLATFORMS.find((platform) => platform.id === id);
  if (!found) throw new Error(`Unknown platform: ${id}`);
  return found.href;
}
/** `/apps` changes only when this list does: its sitemap date is the newest proof date. */
export const APPS_LASTMOD: string = PLATFORMS.map((platform) => platform.verified).toSorted().at(-1) ?? '2026-11-20';
