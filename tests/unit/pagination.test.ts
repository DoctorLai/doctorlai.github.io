import { describe, expect, it } from 'vitest';
import { listingPages } from '../../src/lib/pagination';

describe('listingPages', () => {
  it.each([
    ['/images/', '/images/page/2/', '/images/page/3/'],
    ['/posts/tags/ai', '/posts/tags/ai/page/2', '/posts/tags/ai/page/3'],
  ])('keeps %s as page one and links the slices in order', (base, second, third) => {
    const pages = listingPages(base, 'Archive', ['a', 'b', 'c', 'd', 'e'], 2);
    expect(
      pages.map(({ params, props }) => [params.page, props.items, props.pagination.prev, props.pagination.next]),
    ).toEqual([
      [undefined, ['a', 'b'], undefined, second],
      ['page/2', ['c', 'd'], base, third],
      ['page/3', ['e'], second, undefined],
    ]);
  });

  it.each([{ items: [] }, { items: ['a', 'b'] }])('keeps a single index for $items', ({ items }) => {
    const pages = listingPages('/posts/', 'Posts', items, 2);
    expect(pages).toHaveLength(1);
    expect(pages[0].props).toMatchObject({
      items,
      pagination: { current: 1, total: 1, prev: undefined, next: undefined },
    });
  });

  it.each([0, -1, 1.5, Infinity])('rejects a page size of %s', (size) => {
    expect(() => listingPages('/posts/', 'Posts', [], size)).toThrow('items per page must be a positive integer');
  });
});
