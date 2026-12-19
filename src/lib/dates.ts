/** Date helpers. All formatting uses UTC so a date written as `2026-12-10` never shifts a day. */

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/** Matches `YYYY-MM`, the format used for experience start/end dates. */
export const YEAR_MONTH_PATTERN = /^(\d{4})-(0[1-9]|1[0-2])$/;

/** Parses `YYYY-MM` into its parts; throws on anything else so bad content fails the build. */
export function parseYearMonth(value: string): { year: number; month: number } {
  const match = YEAR_MONTH_PATTERN.exec(value);
  if (!match) throw new Error(`Expected a YYYY-MM date, got "${value}"`);
  return { year: Number(match[1]), month: Number(match[2]) };
}

/** `2021-07` -> `July 2021` (or `Jul 2021` with `short`). */
export function formatYearMonth(value: string, style: 'long' | 'short' = 'long'): string {
  const { year, month } = parseYearMonth(value);
  const name = MONTHS[month - 1];
  return `${style === 'short' ? name.slice(0, 3) : name} ${year}`;
}

/** `('2021-07', undefined)` -> `July 2021 – Present`. */
export function formatPeriod(start: string, end?: string | null, style: 'long' | 'short' = 'long'): string {
  return `${formatYearMonth(start, style)} – ${end ? formatYearMonth(end, style) : 'Present'}`;
}

/** Whole years elapsed between a `YYYY-MM` month and `now`, e.g. `2010-09` -> 16 in December 2026. */
export function fullYearsSince(start: string, now: Date = new Date()): number {
  const { year, month } = parseYearMonth(start);
  const elapsedMonths = (now.getUTCFullYear() - year) * 12 + (now.getUTCMonth() + 1 - month);
  return Math.max(0, Math.floor(elapsedMonths / 12));
}

const longDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** `2026-12-10` -> `10 December 2026`. */
export function formatDate(date: Date): string {
  return longDate.format(date);
}

/** Video running time in minutes and seconds. */
export function formatDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

/** `2026-12-10T00:00:00Z` -> `2026-12-10`, for `<time datetime>` attributes. */
export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
