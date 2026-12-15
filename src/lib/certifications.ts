/**
 * Parses the certification table in `microsoft-certifications.md`.
 *
 * That markdown file stays the single source of truth: it is still published unchanged at
 * `/microsoft-certifications`, and the portfolio pages derive their counts and cards from it, so
 * each exam stays visible even when two exams share a credential. The CV and Chinese table are
 * maintained separately.
 */

export type CertificationLevel = 'Expert' | 'Associate' | 'Fundamentals';

export interface Certification {
  /** Exam code, e.g. `AZ-305`. */
  code: string;
  /** Domains from the second column, e.g. `['Security', 'Azure']`. */
  domains: string[];
  /** Certification name with markdown emphasis removed. */
  name: string;
  /** Role-based level derived from the name, when it has one. */
  level: CertificationLevel | null;
  /** Whether the name is bold in the source table. */
  highlighted: boolean;
  credential: { label: string; url: string };
  /** Extra wording around the credential link, e.g. `Same Certificate as AI-900`. */
  note?: string;
  earned: Date;
}

/** Keep the newest exam record for each credential in the already date-sorted table. */
export function distinctCredentials(exams: readonly Certification[]): Certification[] {
  const seen = new Set<string>();
  return exams.filter(({ credential }) => {
    if (seen.has(credential.url)) return false;
    seen.add(credential.url);
    return true;
  });
}

/** `Retiring` before an exam's retirement date and `Retired` from that day on (both `YYYY-MM-DD`). */
export function retirementLabel(retires: string, today: string): 'Retiring' | 'Retired' {
  return retires <= today ? 'Retired' : 'Retiring';
}

const CODE_PATTERN = /^[A-Z]{2,3}-\d{3}$/;
const LINK_PATTERN = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/;
const DATE_PATTERN = /^([A-Za-z]+)\.?\s+(\d{1,2}),\s*(\d{4})$/;
const MONTH_PREFIXES = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** Parses `December 9, 2026` or `Aug 12, 2026` as a UTC date. */
export function parseEarnedDate(value: string): Date {
  const match = DATE_PATTERN.exec(value.trim());
  if (!match) throw new Error(`Unrecognised certification date "${value}"`);
  const [, monthName, dayText, yearText] = match;
  const month = MONTH_PREFIXES.indexOf(monthName.slice(0, 3).toLowerCase());
  const day = Number(dayText);
  const year = Number(yearText);
  const date = new Date(Date.UTC(year, month, day));
  if (month < 0 || date.getUTCMonth() !== month || date.getUTCDate() !== day) {
    throw new Error(`Invalid certification date "${value}"`);
  }
  return date;
}

export function certificationLevel(name: string): CertificationLevel | null {
  if (/\bExpert\b/i.test(name)) return 'Expert';
  if (/\bAssociate\b/i.test(name)) return 'Associate';
  if (/\bFundamentals\b/i.test(name)) return 'Fundamentals';
  return null;
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isHeaderOrSeparator(cells: string[]): boolean {
  return cells[0].toLowerCase() === 'code' || cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

/**
 * Returns every certification in the markdown table, newest first. Throws on malformed rows so a
 * typo in the table fails the build instead of silently dropping a certification.
 */
export function parseCertificationsMarkdown(markdown: string): Certification[] {
  const certifications: Certification[] = [];

  for (const line of markdown.split(/\r?\n/)) {
    if (!line.trim().startsWith('|')) continue;
    const cells = splitRow(line);
    if (isHeaderOrSeparator(cells)) continue;
    if (cells.length !== 5) throw new Error(`Expected 5 columns in certification row: ${line}`);

    const [code, domainCell, nameCell, credentialCell, dateCell] = cells;
    if (!CODE_PATTERN.test(code)) throw new Error(`Unexpected certification code "${code}" in: ${line}`);

    const link = LINK_PATTERN.exec(credentialCell);
    if (!link) throw new Error(`Missing credential link for ${code}: ${line}`);
    const surrounding = credentialCell.replace(link[0], link[1]).trim();

    const name = nameCell.replace(/\*\*/g, '').trim();
    certifications.push({
      code,
      domains: domainCell
        .split(',')
        .map((domain) => domain.trim())
        .filter(Boolean),
      name,
      level: certificationLevel(name),
      highlighted: /\*\*.+\*\*/.test(nameCell),
      credential: { label: link[1], url: link[2] },
      ...(surrounding !== link[1] ? { note: surrounding } : {}),
      earned: parseEarnedDate(dateCell),
    });
  }

  return certifications.sort((a, b) => b.earned.getTime() - a.earned.getTime() || a.code.localeCompare(b.code));
}
