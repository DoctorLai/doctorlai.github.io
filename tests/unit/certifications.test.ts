import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  certificationLevel,
  distinctCredentials,
  parseCertificationsMarkdown,
  parseEarnedDate,
  retirementLabel,
} from '../../src/lib/certifications';

const table = (...rows: string[]) =>
  [
    '| Code   | Domain   | Name | Certification Number | Earned-on Date |',
    '|--------|----------|------|----------------------|----------------|',
    ...rows,
  ].join('\n');

describe('parseCertificationsMarkdown', () => {
  it('parses a row, stripping emphasis and splitting domains', () => {
    const [certification] = parseCertificationsMarkdown(
      table(
        '| AZ-305 | Cloud, Azure | **Azure Solutions Architect Expert** | [E45B62-19NE7E](https://learn.microsoft.com/x) | March 27, 2026 |',
      ),
    );
    expect(certification).toEqual({
      code: 'AZ-305',
      domains: ['Cloud', 'Azure'],
      name: 'Azure Solutions Architect Expert',
      level: 'Expert',
      highlighted: true,
      credential: { label: 'E45B62-19NE7E', url: 'https://learn.microsoft.com/x' },
      earned: new Date(Date.UTC(2026, 2, 27)),
    });
  });

  it('keeps the wording around a credential link as a note', () => {
    const [certification] = parseCertificationsMarkdown(
      table(
        '| AI-901 | AI | Azure AI Fundamentals | Same Certificate as [AI-900](https://learn.microsoft.com/y) | May 1, 2026 |',
      ),
    );
    expect(certification.note).toBe('Same Certificate as AI-900');
    expect(certification.highlighted).toBe(false);
  });

  it('sorts newest first', () => {
    const codes = parseCertificationsMarkdown(
      table(
        '| AZ-900 | Cloud | Azure Fundamentals | [A](https://a.example) | January 16, 2026 |',
        '| SC-200 | Security | **Security Operations Analyst Associate** | [B](https://b.example) | Dec 9, 2026 |',
      ),
    ).map((certification) => certification.code);
    expect(codes).toEqual(['SC-200', 'AZ-900']);
  });

  it.each([
    ['an unexpected code', '| AZ305 | Cloud | Name | [A](https://a.example) | May 1, 2026 |'],
    ['a missing credential link', '| AZ-305 | Cloud | Name | E45B62 | May 1, 2026 |'],
    ['a missing column', '| AZ-305 | Cloud | Name | [A](https://a.example) |'],
    ['an impossible date', '| AZ-305 | Cloud | Name | [A](https://a.example) | February 30, 2026 |'],
  ])('fails loudly on %s', (_, row) => {
    expect(() => parseCertificationsMarkdown(table(row))).toThrow();
  });

  it('reads every row of microsoft-certifications.md', () => {
    const markdown = readFileSync(new URL('../../microsoft-certifications.md', import.meta.url), 'utf8');
    const rows = markdown.split('\n').filter((line) => /^\|\s*[A-Z]{2,3}-\d{3}\s*\|/.test(line));
    const certifications = parseCertificationsMarkdown(markdown);

    expect(rows.length).toBeGreaterThan(0);
    expect(certifications).toHaveLength(rows.length);
    expect(new Set(certifications.map((certification) => certification.code)).size).toBe(certifications.length);
  });
});

describe('parseEarnedDate', () => {
  it('accepts full and abbreviated month names', () => {
    expect(parseEarnedDate('Aug 12, 2026')).toEqual(new Date(Date.UTC(2026, 7, 12)));
    expect(parseEarnedDate('September 24, 2026')).toEqual(new Date(Date.UTC(2026, 8, 24)));
  });
});

describe('certificationLevel', () => {
  it('derives the level from the name', () => {
    expect(certificationLevel('M365 Administrator Expert')).toBe('Expert');
    expect(certificationLevel('Azure AI Engineer Associate')).toBe('Associate');
    expect(certificationLevel('Power Platform Fundamentals')).toBe('Fundamentals');
    expect(certificationLevel('GitHub Advanced Security')).toBeNull();
  });

  it('retains the newest exam for a shared credential without merging different credentials by name', () => {
    const exams = parseCertificationsMarkdown(
      table(
        '| AI-900 | AI | Fundamentals | [Original](https://a.example/one) | January 1, 2025 |',
        '| AI-901 | AI | Fundamentals | [Renewed](https://a.example/one) | March 1, 2026 |',
        '| AZ-900 | Cloud | Fundamentals | [Separate](https://a.example/two) | February 1, 2026 |',
      ),
    );
    expect(distinctCredentials(exams).map(({ code }) => code)).toEqual(['AI-901', 'AZ-900']);
  });
});

describe('retirementLabel', () => {
  it('is Retiring before the retirement date and Retired from that day on', () => {
    expect(retirementLabel('2027-02-01', '2027-01-31')).toBe('Retiring');
    expect(retirementLabel('2027-02-01', '2027-02-01')).toBe('Retired');
    expect(retirementLabel('2026-06-30', '2026-12-15')).toBe('Retired');
  });
});
