import { describe, expect, it } from 'vitest';
import { formatDate, formatPeriod, formatYearMonth, fullYearsSince, parseYearMonth } from '../../src/lib/dates';

describe('parseYearMonth', () => {
  it('parses YYYY-MM', () => {
    expect(parseYearMonth('2021-07')).toEqual({ year: 2021, month: 7 });
  });

  it.each(['2021-7', '2021-13', '2021-00', 'July 2021', '2021-07-01'])('rejects %s', (value) => {
    expect(() => parseYearMonth(value)).toThrow(/YYYY-MM/);
  });
});

describe('formatPeriod', () => {
  it('formats a finished role', () => {
    expect(formatPeriod('2020-01', '2021-07')).toBe('January 2020 – July 2021');
  });

  it('treats a missing end as the current role', () => {
    expect(formatPeriod('2021-07', undefined, 'short')).toBe('Jul 2021 – Present');
  });

  it('does not show Present before the exact start day in UTC', () => {
    const before = new Date('2027-01-03T23:59:59Z');
    const start = new Date('2027-01-04T00:00:00Z');
    expect(formatPeriod('2027-01-04', undefined, 'long', before)).toBe('From 4 January 2027');
    expect(formatPeriod('2027-01-04', undefined, 'short', start)).toBe('4 Jan 2027 – Present');
    expect(formatPeriod('2027-01', undefined, 'short', before)).toBe('Jan 2027 – Present');
  });

  it('formats short month names', () => {
    expect(formatYearMonth('2018-12', 'short')).toBe('Dec 2018');
  });
});

describe('fullYearsSince', () => {
  it('counts whole years only', () => {
    expect(fullYearsSince('2010-09', new Date(Date.UTC(2026, 11, 10)))).toBe(16);
    expect(fullYearsSince('2010-09', new Date(Date.UTC(2027, 7, 31)))).toBe(16);
    expect(fullYearsSince('2010-09', new Date(Date.UTC(2027, 8, 1)))).toBe(17);
  });

  it('never returns a negative number', () => {
    expect(fullYearsSince('2030-01', new Date(Date.UTC(2026, 0, 1)))).toBe(0);
  });

  it('waits for the anniversary when the exact day is known', () => {
    expect(fullYearsSince('2027-01-04', new Date('2028-01-03'))).toBe(0);
    expect(fullYearsSince('2027-01-04', new Date('2028-01-04'))).toBe(1);
  });
});

describe('formatDate', () => {
  it('uses UTC so front-matter dates do not shift by a day', () => {
    expect(formatDate(new Date('2026-12-10'))).toBe('10 December 2026');
  });
});
