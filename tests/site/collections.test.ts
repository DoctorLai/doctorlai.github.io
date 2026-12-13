import { load } from 'cheerio';
import { beforeAll, describe, expect, it } from 'vitest';
import { itemsPerPage } from '../../src/data/site';
import { formatYearMonth, YEAR_MONTH_PATTERN } from '../../src/lib/dates';
import { tagSlug } from '../../src/lib/posts';
import { assertBuilt, markdownEntries, page, read, resolve, SITE } from './dist';

beforeAll(assertBuilt);

interface Post {
  title: string;
  date: string;
  tags?: string[];
  draft?: boolean;
}

interface Image {
  title: string;
  alt: string;
  date: string;
  draft?: boolean;
}

const posts = markdownEntries<Post>('src/content/posts');
const images = markdownEntries<Image>('src/content/images');

const POST_LINKS = '.post-list :is(h2, h3) > a';

function listingPaths(first: string): string[] {
  const paths = new Set<string>();
  let path: string | undefined = first;
  while (path) {
    if (paths.has(path)) throw new Error(`Pagination cycle at ${path}`);
    paths.add(path);
    path = page(path)('nav[aria-label="Pagination"] a[rel="next"]').attr('href');
  }
  return [...paths];
}

function listingLinks(first: string, selector: string, titleSelector?: string) {
  return listingPaths(first).flatMap((path) => {
    const $ = page(path);
    return $(selector)
      .map((_, link) => ({
        title: (titleSelector ? $(link).find(titleSelector) : $(link)).text().trim(),
        href: $(link).attr('href')!,
      }))
      .get();
  });
}

function listedPosts(path: string): string[] {
  return listingLinks(path, POST_LINKS).map((link) => link.title);
}

/**
 * Follows the link on a list page whose title is exactly `title`, so entries with similar titles
 * cannot be mixed up. `titleSelector` locates the title inside the link (default: the link text).
 */
function linkedPage(listPath: string, linkSelector: string, title: string, titleSelector?: string) {
  const links = listingLinks(listPath, linkSelector, titleSelector).filter((link) => link.title === title);
  expect(links, `link to "${title}" on ${listPath}`).toHaveLength(1);
  return page(links[0].href);
}

/** The RSS feed, parsed as XML so titles with `&` or `<` compare correctly. */
const feed = () => load(read('/rss.xml'), { xml: true });

describe('listing pagination', () => {
  const published = posts.filter((post) => !post.draft);
  const tagCounts = new Map<string, number>();
  for (const post of published) {
    for (const slug of new Set(post.tags?.map(tagSlug))) tagCounts.set(slug, (tagCounts.get(slug) ?? 0) + 1);
  }

  it.each([
    { first: '/posts/', selector: POST_LINKS, count: published.length, size: itemsPerPage.posts },
    {
      first: '/images/',
      selector: '.gallery li',
      count: images.filter((i) => !i.draft).length,
      size: itemsPerPage.images,
    },
    { first: '/posts/tags/', selector: 'main .chips a', count: tagCounts.size, size: itemsPerPage.tags },
    ...Array.from(tagCounts, ([tag, count]) => ({
      first: `/posts/tags/${tag}`,
      selector: POST_LINKS,
      count,
      size: itemsPerPage.posts,
    })),
  ])('serves $first in pages of up to $size items', ({ first, selector, count, size }) => {
    const paths = listingPaths(first);
    expect(paths).toHaveLength(Math.max(1, Math.ceil(count / size)));
    paths.forEach((path, i) => {
      const $ = page(path);
      expect($(selector)).toHaveLength(Math.min(size, count - i * size));
      const nav = $('nav[aria-label="Pagination"]');
      expect(nav).toHaveLength(paths.length > 1 ? 1 : 0);
      expect(nav.find('[rel="prev"]').attr('href')).toBe(paths[i - 1]);
    });
  });
});

describe('posts', () => {
  const published = posts.filter((post) => !post.draft);

  it('keeps year bookmarks on the original index when a heading moves to a later page', () => {
    const $ = page('/posts/');
    for (const year of new Set(published.map((post) => new Date(post.date).getUTCFullYear()))) {
      const hash = `#year-${year}`;
      const target = $(hash);
      expect(target, hash).toHaveLength(1);
      if (target.is('h2')) continue;
      const url = new URL(target.attr('href')!, SITE);
      expect(url.hash).toBe(hash);
      expect(page(url.pathname)(`h2${hash}`)).toHaveLength(1);
    }
  });

  it.each(published)('publishes "$title" with its own page', ({ title }) => {
    const $ = linkedPage('/posts/', POST_LINKS, title);
    expect($('h1').text()).toContain(title);
  });

  it.each(published)('includes "$title" in the RSS feed', ({ title }) => {
    const $ = feed();
    expect(
      $('item > title')
        .map((_, item) => $(item).text())
        .get(),
    ).toContain(title);
  });

  it('only links the RSS feed to pages GitHub Pages serves directly', () => {
    const $ = feed();
    const urls = $('channel > link, item > link, item > guid')
      .map((_, element) => $(element).text().trim())
      .get();
    expect(urls.length).toBeGreaterThan(published.length);
    for (const url of urls) {
      const { origin, pathname } = new URL(url);
      expect(origin, url).toBe(SITE);
      expect(resolve(pathname), url).toMatchObject({ redirect: false });
    }
  });

  it.each(published.flatMap((post) => (post.tags ?? []).map((tag) => ({ tag, title: post.title }))))(
    'lists "$title" on the page for tag "$tag"',
    ({ tag, title }) => {
      expect(listedPosts(`/posts/tags/${tagSlug(tag)}`)).toContain(title);
    },
  );

  it('leaves drafts out of the build', () => {
    const listed = listedPosts('/posts/');
    for (const draft of posts.filter((post) => post.draft)) expect(listed).not.toContain(draft.title);
  });
});

describe('images', () => {
  const published = images.filter((image) => !image.draft);

  it.each(published)('publishes "$title" with an optimised, described image', ({ title, alt, date }) => {
    const $ = linkedPage('/images/', '.gallery a', title, '.caption strong');
    const image = $('figure img');
    expect(image.attr('alt')).toBe(alt);
    expect(image.attr('srcset')).toBeTruthy();
    expect(image.attr('width')).toBeTruthy();
    expect(image.attr('height')).toBeTruthy();
    if (YEAR_MONTH_PATTERN.test(date)) {
      const time = $('.article-header time');
      expect(time.attr('datetime')).toBe(date);
      expect(time.text()).toBe(formatYearMonth(date));
    }
  });
});
