/** Publication categories, in the order they are shown on `/publication`. */
export const PUBLICATION_TYPES = [
  'conference',
  'journal',
  'book-chapter',
  'report',
  'patent',
  'thesis',
  'presentation',
  'software',
] as const;

export type PublicationType = (typeof PUBLICATION_TYPES)[number];

export const PUBLICATION_TYPE_LABELS: Record<PublicationType, string> = {
  conference: 'Conference Papers',
  journal: 'Journal Articles',
  'book-chapter': 'Book Chapters',
  report: 'Technical Reports',
  patent: 'Patents',
  thesis: 'Theses',
  presentation: 'Talks & Presentations',
  software: 'Software',
};

/** Types counted as papers in summaries (patents, talks and software are counted separately). */
export const PAPER_TYPES: readonly PublicationType[] = ['conference', 'journal', 'book-chapter', 'report'];

export interface PublicationLike {
  data: { type: PublicationType; year: number };
}

export interface PublicationGroup<T> {
  type: PublicationType;
  label: string;
  items: T[];
}

/**
 * Groups publications by type in display order, newest first within each group. Equal years keep
 * the order of the input (Array.prototype.sort is stable). Empty groups are dropped.
 */
export function groupPublications<T extends PublicationLike>(items: readonly T[]): PublicationGroup<T>[] {
  return PUBLICATION_TYPES.map((type) => ({
    type,
    label: PUBLICATION_TYPE_LABELS[type],
    items: items.filter((item) => item.data.type === type).sort((a, b) => b.data.year - a.data.year),
  })).filter((group) => group.items.length > 0);
}

/**
 * Splits an author list into segments so the site owner's name can be emphasised without
 * building HTML strings, e.g. `('A, Zhihua Lai', 'Zhihua Lai')` -> `[{A, }, {Zhihua Lai, highlight}]`.
 */
export function splitAuthors(authors: string, name: string): { text: string; highlight: boolean }[] {
  return authors
    .split(name)
    .flatMap((text, index) => (index === 0 ? [text] : [name, text]))
    .filter((text) => text !== '')
    .map((text) => ({ text, highlight: text === name }));
}
