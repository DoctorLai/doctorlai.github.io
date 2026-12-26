import { describe, expect, it } from 'vitest';
import {
  adjacentEntries,
  assertRoutableEntries,
  collectTags,
  groupByYear,
  isPublished,
  readingTimeMinutes,
  relatedLessons,
  sortNewestFirst,
  tagSlug,
  type DatedEntry,
} from '../../src/lib/posts';

const entry = (id: string, date: string, extra: Partial<DatedEntry['data']> = {}): DatedEntry => ({
  id,
  data: { date: new Date(date), ...extra },
});

describe('isPublished', () => {
  it('hides drafts unless drafts are requested', () => {
    const draft = entry('draft', '2026-01-01', { draft: true });
    expect(isPublished(draft, false)).toBe(false);
    expect(isPublished(draft, true)).toBe(true);
    expect(isPublished(entry('post', '2026-01-01'), false)).toBe(true);
  });
});

describe('sortNewestFirst / groupByYear', () => {
  const posts = sortNewestFirst([
    entry('b', '2025-03-01'),
    entry('c', '2026-01-02'),
    entry('a', '2025-03-01'),
    entry('d', '2024-12-31'),
  ]);

  it('orders by date, then by id for equal dates', () => {
    expect(posts.map((post) => post.id)).toEqual(['c', 'a', 'b', 'd']);
  });

  it('keeps lessons in descending day order when two videos share a date', () => {
    const first = entry('lesson-2', '2020-11-23', { lesson: { day: 2 } });
    const second = entry('lesson-3', '2020-11-23', { lesson: { day: 3 } });
    expect(sortNewestFirst([first, second])).toEqual([second, first]);
  });

  it('groups consecutive entries by year', () => {
    expect(groupByYear(posts).map((group) => [group.year, group.entries.map((post) => post.id)])).toEqual([
      [2026, ['c']],
      [2025, ['a', 'b']],
      [2024, ['d']],
    ]);
  });
});

describe('adjacentEntries', () => {
  const list = [{ id: 'new' }, { id: 'middle' }, { id: 'old' }];

  it('returns newer and older neighbours', () => {
    expect(adjacentEntries(list, 'middle')).toEqual({ newer: { id: 'new' }, older: { id: 'old' } });
  });

  it('has no newer entry at the start and no older entry at the end', () => {
    expect(adjacentEntries(list, 'new')).toEqual({ newer: undefined, older: { id: 'middle' } });
    expect(adjacentEntries(list, 'old')).toEqual({ newer: { id: 'middle' }, older: undefined });
  });

  it('returns nothing for an unknown id', () => {
    expect(adjacentEntries(list, 'missing')).toEqual({});
  });
});

describe('relatedLessons', () => {
  const lesson = (day: number, related?: number[]) => entry(`day-${day}`, '2021-01-01', { lesson: { day, related } });

  it('returns the named lessons in order, and none for other posts', () => {
    const first = lesson(1, [3, 2]);
    const entries = [first, lesson(2), lesson(3)];
    expect(relatedLessons(entries, first).map(({ id }) => id)).toEqual(['day-3', 'day-2']);
    expect(relatedLessons(entries, entry('post', '2021-01-01'))).toEqual([]);
  });

  it('rejects a lesson that is not published', () => {
    expect(() => relatedLessons([lesson(1)], lesson(1, [2]))).toThrow('related lesson 2 is not published');
  });
});

describe('assertRoutableEntries', () => {
  it('accepts entries in nested folders', () => {
    expect(() =>
      assertRoutableEntries(
        'posts',
        [
          { id: 'hello-world' },
          { id: '2027/01/new-year' },
          { id: 'notes/tagsoup' },
          { id: 'notes/tags/astro' },
          { id: 'index/overview' },
          { id: '2' },
          { id: 'page/notes' },
        ],
        ['tags'],
      ),
    ).not.toThrow();
  });

  it.each([['index'], ['2027/index'], ['tags'], ['tags/release-notes'], ['page/2'], ['page/10']])(
    'rejects "%s"',
    (id) => {
      expect(() => assertRoutableEntries('posts', [{ id, filePath: `src/content/posts/${id}.md` }], ['tags'])).toThrow(
        `src/content/posts/${id}.md (/posts/${id})`,
      );
    },
  );
});

describe('tagSlug', () => {
  it.each([
    ['Steem Blockchain', 'steem-blockchain'],
    ['  C/C++ & Rust ', 'c-c-plus-plus-and-rust'],
    ['中文 标签', '中文-标签'],
    ['Indexing', 'indexing'],
  ])('%s -> %s', (tag, slug) => {
    expect(tagSlug(tag)).toBe(slug);
  });

  it.each(['index', 'INDEX', ' Index '])('rejects "%s", whose page would replace the list of all tags', (tag) => {
    expect(() => tagSlug(tag)).toThrow('/posts/tags/index');
  });

  it('keeps tags that only differ by symbols apart', () => {
    expect(['C', 'C++', 'C#'].map(tagSlug)).toEqual(['c', 'c-plus-plus', 'c-sharp']);
  });

  it('rejects tags without letters or digits', () => {
    expect(() => tagSlug('!!!')).toThrow();
  });
});

describe('collectTags', () => {
  it('merges tags that share a slug and counts each entry once', () => {
    const tags = collectTags([
      entry('a', '2026-01-01', { tags: ['Astro', 'astro', 'Web'] }),
      entry('b', '2026-01-02', { tags: ['ASTRO'] }),
    ]);
    expect(tags).toEqual([
      { name: 'Astro', slug: 'astro', count: 2 },
      { name: 'Web', slug: 'web', count: 1 },
    ]);
  });
});

describe('readingTimeMinutes', () => {
  it('is at least one minute', () => {
    expect(readingTimeMinutes('')).toBe(1);
  });

  it('counts English words and CJK characters', () => {
    expect(readingTimeMinutes('word '.repeat(660))).toBe(3);
    expect(readingTimeMinutes('字'.repeat(1200))).toBe(3);
  });

  it('ignores the addresses of links', () => {
    expect(readingTimeMinutes('[word](https://example.com/a/b/c) '.repeat(220))).toBe(1);
  });
});
