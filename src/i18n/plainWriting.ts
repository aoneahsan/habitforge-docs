/**
 * Dates and small numbers, written without the browser's `Intl`.
 *
 * The first thing a page formats with `Intl` costs the browser about 20 ms of loading, right after the page appears. The docs
 * home paid that for one date and a "1 of 45". The build does the work instead, and stops when the result is not what `Intl` gives.
 */

/**
 * How a day is written out in one language, as twelve sentences with room for the day and the year ("{d} December {y}").
 *
 * @param intl - the language tag dates are written with
 * @returns the twelve patterns, January first
 * @throws when a day of a leap year, or a whole number below 1,000, would read differently from `Intl`
 */
export function datePatterns(intl: string): string[] {
  const written = new Intl.DateTimeFormat(intl, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const patterns = Array.from({ length: 12 }, (_, month) =>
    written
      .formatToParts(Date.UTC(2028, month, 2))
      .map(({ type, value }) => (type === 'day' ? '{d}' : type === 'year' ? '{y}' : value))
      .join(''),
  );
  for (let day = Date.UTC(2028, 0, 1); day < Date.UTC(2029, 0, 1); day += 86_400_000) {
    const [ours, theirs] = [writeDate(new Date(day).toISOString().slice(0, 10), patterns), written.format(day)];
    if (ours !== theirs) throw new Error(`${intl}: "${ours}" should read "${theirs}"`);
  }
  const counted = new Intl.NumberFormat(intl);
  for (let n = 0; n < 1000; n++) if (writeNumber(n, intl) !== counted.format(n)) throw new Error(`${intl}: ${n} should read "${counted.format(n)}"`);
  return patterns;
}

/** A number the way the language writes it. Below 1,000 that is its plain digits in all ten. */
export const writeNumber = (value: number, intl: string): string =>
  Number.isInteger(value) && value >= 0 && value < 1000 ? String(value) : new Intl.NumberFormat(intl).format(value);

/** Fills the pattern of the day's month: `2026-12-21` is "21 December 2026". */
export function writeDate(iso: string, patterns: readonly string[]): string {
  const [year = '', month = '', day = ''] = iso.split('-');
  return (patterns[Number(month) - 1] ?? iso).replace('{d}', String(Number(day))).replace('{y}', year);
}
