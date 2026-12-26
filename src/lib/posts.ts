/**
 * Helpers for the markdown-driven collections (`posts` and `images`). They work on the minimal
 * shape they need so they can be unit-tested without Astro.
 */

export interface DatedEntry {
  id: string;
  data: { date: Date; draft?: boolean; tags?: string[]; lesson?: { day: number; related?: number[] } };
}

/** Drafts are only rendered by `npm run dev`; production builds leave them out. */
export function isPublished(entry: DatedEntry, includeDrafts: boolean): boolean {
  return includeDrafts || !entry.data.draft;
}

/** Some teaching days share a date. Keep their order in the post archive and pager. */
export function sortNewestFirst<T extends DatedEntry>(entries: readonly T[]): T[] {
  return [...entries].sort(
    (a, b) =>
      b.data.date.getTime() - a.data.date.getTime() ||
      (b.data.lesson?.day ?? 0) - (a.data.lesson?.day ?? 0) ||
      a.id.localeCompare(b.id),
  );
}

/** Groups entries (already sorted newest first) by UTC year, keeping their order. */
export function groupByYear<T extends DatedEntry>(entries: readonly T[]): { year: number; entries: T[] }[] {
  const groups: { year: number; entries: T[] }[] = [];
  for (const entry of entries) {
    const year = entry.data.date.getUTCFullYear();
    const last = groups.at(-1);
    if (last?.year === year) last.entries.push(entry);
    else groups.push({ year, entries: [entry] });
  }
  return groups;
}

/** Neighbours of `id` in a newest-first list, for "newer / older" navigation. */
export function adjacentEntries<T extends { id: string }>(sorted: readonly T[], id: string): { newer?: T; older?: T } {
  const index = sorted.findIndex((entry) => entry.id === id);
  if (index === -1) return {};
  return { newer: sorted[index - 1], older: sorted[index + 1] };
}

/** The lessons an entry names in `related`, in that order. Fails the build rather than publish a broken link. */
export function relatedLessons<T extends DatedEntry>(entries: readonly T[], { id, data }: T): T[] {
  return (data.lesson?.related ?? []).map((day) => {
    const match = entries.find((entry) => entry.data.lesson?.day === day);
    if (!match) throw new Error(`/posts/${id}: related lesson ${day} is not published`);
    return match;
  });
}

/**
 * Rejects index source files, reserved routes and multiple source files with the same resolved ID.
 * The loader checks these before Astro can replace one entry with another.
 */
export function assertRoutableEntries(
  section: string,
  entries: readonly { id: string; filePath?: string }[],
  reserved: readonly string[] = [],
): void {
  const clashes = entries.filter(
    ({ id, filePath }) =>
      /(?:^|[/\\])index\.md$/i.test(filePath ?? '') ||
      id.split('/').at(-1) === 'index' ||
      /^page\/(?:[2-9]|[1-9]\d+)$/.test(id) ||
      reserved.some((name) => id === name || id.startsWith(`${name}/`)),
  );
  if (clashes.length) {
    const names = clashes.map(({ id, filePath }) => `${filePath ?? id} (/${section}/${id})`).join(', ');
    const rules = [
      'no index.md files or index slugs',
      'page/2 and subsequent page numbers are reserved for pagination',
      ...reserved.map((name) => `"${name}" is reserved at the top level`),
    ];
    throw new Error(`${names}: reserved /${section}/ route (${rules.join('; ')}).`);
  }
  const owners = new Map<string, string>();
  for (const { id, filePath } of entries) {
    if (owners.has(id)) throw new Error(`Duplicate /${section}/${id}: ${owners.get(id)} and ${filePath ?? id}`);
    owners.set(id, filePath ?? id);
  }
}

/** Symbols that carry meaning in tag names, spelled out so `C`, `C++` and `C#` get different slugs. */
const SYMBOL_WORDS: [RegExp, string][] = [
  [/\+/g, ' plus '],
  [/#/g, ' sharp '],
  [/&/g, ' and '],
];

/** URL-safe tag slug that keeps non-Latin letters, e.g. `Steem Blockchain` -> `steem-blockchain`, `C++` -> `c-plus-plus`. */
export function tagSlug(tag: string): string {
  const text = SYMBOL_WORDS.reduce(
    (result, [pattern, word]) => result.replace(pattern, word),
    tag.normalize('NFKC').trim().toLowerCase(),
  );
  const slug = text.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
  if (!slug) throw new Error(`Tag "${tag}" does not contain any letters or digits`);
  if (slug === 'index') {
    throw new Error(`Tag "${tag}" would get the URL /posts/tags/index, which is the list of all tags. Rename the tag.`);
  }
  return slug;
}

export interface TagSummary {
  name: string;
  slug: string;
  count: number;
}

/** Tags across `entries`, most used first. Tags that only differ by case or punctuation are merged. */
export function collectTags(entries: readonly DatedEntry[]): TagSummary[] {
  const tags = new Map<string, TagSummary>();
  for (const entry of entries) {
    const seen = new Set<string>();
    for (const name of entry.data.tags ?? []) {
      const slug = tagSlug(name);
      if (seen.has(slug)) continue;
      seen.add(slug);
      const tag = tags.get(slug);
      if (tag) tag.count += 1;
      else tags.set(slug, { name, slug, count: 1 });
    }
  }
  return [...tags.values()].sort((a, b) => b.count - a.count || a.slug.localeCompare(b.slug));
}

const LATIN_WORD = /[\p{Script=Latin}\p{N}]+(?:['’-][\p{Script=Latin}\p{N}]+)*/gu;
const CJK_CHARACTER = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu;

/** Estimated reading time in whole minutes (at least 1), counting CJK text by character but not link addresses. */
export function readingTimeMinutes(markdown: string): number {
  const text = markdown.replace(/\]\([^)\n]*\)/g, ']');
  const words = text.match(LATIN_WORD)?.length ?? 0;
  const characters = text.match(CJK_CHARACTER)?.length ?? 0;
  return Math.max(1, Math.round(words / 220 + characters / 400));
}
