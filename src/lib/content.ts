/**
 * Sorted data for pages and navigation. The Markdown loader excludes production drafts before
 * asset processing; these helpers keep page visibility consistent during preview.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import certificationsMarkdown from '../../microsoft-certifications.md?raw';
import { profile } from '../data/profile';
import { parseCertificationsMarkdown, type Certification } from './certifications';
import { parseYearMonth, toIsoDate } from './dates';
import { assertRoutableEntries, isPublished, sortNewestFirst } from './posts';

/** Drafts show up while running `npm run dev`, never in `npm run build`. */
const includeDrafts = import.meta.env.DEV;

export async function getPosts(): Promise<CollectionEntry<'posts'>[]> {
  const posts = await getCollection('posts');
  assertRoutableEntries('posts', posts, ['tags']);
  return sortNewestFirst(posts.filter((post) => isPublished(post, includeDrafts)));
}

export async function getImages(): Promise<CollectionEntry<'images'>[]> {
  const images = await getCollection('images');
  assertRoutableEntries('images', images);
  return sortNewestFirst(images.filter((image) => isPublished(image, includeDrafts)));
}

function monthIndex(value: string): number {
  const { year, month } = parseYearMonth(value);
  return year * 12 + month;
}

/** Roles, most recent first. */
export async function getExperiences(): Promise<CollectionEntry<'experiences'>[]> {
  const roles = await getCollection('experiences');
  return roles.sort((a, b) => monthIndex(b.data.start) - monthIndex(a.data.start));
}

/** Degrees in the order of `education.yaml`. */
export async function getEducation(): Promise<CollectionEntry<'education'>[]> {
  return byFileOrder(await getCollection('education'));
}

/** Publications in the order of `publications.yaml`. */
export async function getPublications(): Promise<CollectionEntry<'publications'>[]> {
  return byFileOrder(await getCollection('publications'));
}

/** Projects in the order of `projects.yaml`. */
export async function getProjects(): Promise<CollectionEntry<'projects'>[]> {
  return byFileOrder(await getCollection('projects'));
}

function byFileOrder<T extends { data: { order: number } }>(entries: T[]): T[] {
  return entries.sort((a, b) => a.data.order - b.data.order);
}

let certifications: ReturnType<typeof parseCertificationsMarkdown> | undefined;

/** Certifications parsed from `microsoft-certifications.md`, newest first. */
export function getCertifications() {
  try {
    certifications ??= parseCertificationsMarkdown(certificationsMarkdown);
  } catch (error) {
    throw new Error(`microsoft-certifications.md: ${error instanceof Error ? error.message : error}`, { cause: error });
  }
  return certifications;
}

/** Exam retirement dates (`YYYY-MM-DD`) from `certification-retirements.yaml`, keyed by exam code. */
export async function getRetirements(): Promise<Map<string, string>> {
  const codes = new Set(getCertifications().map((exam) => exam.code));
  const retirements = new Map<string, string>();
  for (const { id, data } of await getCollection('retirements')) {
    if (!codes.has(id)) throw new Error(`src/content/certification-retirements.yaml: unknown exam code "${id}"`);
    retirements.set(id, data.date);
  }
  return retirements;
}

/** Every certification pass, plus the renewals and other learning events in `cpd.yaml`, newest first. */
export async function getCpdEvents() {
  const exams = getCertifications();
  const byCode = new Map(exams.map((exam) => [exam.code, exam]));
  const examEvent = (action: 'Passed' | 'Renewed', exam: Certification, date: string) => ({
    date,
    title: `${action} ${exam.code} ${exam.name}`,
    href: `/certifications#${exam.code.toLowerCase()}`,
  });
  const events: { date: string; title: string; href?: string }[] = [
    ...exams.map((exam) => examEvent('Passed', exam, toIsoDate(exam.earned))),
    ...profile.otherCertifications.map(({ issuer, name, earned }) => ({
      date: earned,
      title: `Passed ${issuer} ${name}`,
      href: '/certifications#other',
    })),
  ];
  for (const { id, data } of await getCollection('cpd')) {
    if ('title' in data) {
      events.push({ date: data.date, title: data.title });
      continue;
    }

    const exam = byCode.get(id);
    if (!exam) throw new Error(`src/content/cpd.yaml: unknown exam code "${id}"`);
    const passed = toIsoDate(exam.earned);
    for (const date of data.renewals) {
      if (date < passed) {
        throw new Error(`src/content/cpd.yaml: ${id} renewal ${date} predates its first pass ${passed}`);
      }
      events.push(examEvent('Renewed', exam, date));
    }
  }
  return events.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}
