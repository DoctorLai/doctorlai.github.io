import type { CollectionEntry } from 'astro:content';
import { beforeAll, describe, expect, it } from 'vitest';
import { itemsPerPage } from '../../src/data/site';
import { formatYearMonth, YEAR_MONTH_PATTERN } from '../../src/lib/dates';
import { tagSlug } from '../../src/lib/posts';
import { assertBuilt, markdownEntries, page, read, resolve, SITE } from './dist';
import { load } from './dom';

beforeAll(assertBuilt);

interface Post {
  slug?: string;
  title: string;
  description: string;
  date: string;
  tags?: string[];
  draft?: boolean;
  lesson?: CollectionEntry<'posts'>['data']['lesson'];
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
const PREVIEW = 'meta[property="og:image"]';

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

// Parse a paginated listing once, not once per lesson linking back to it.
const listings = new Map<string, { title: string; href: string }[]>();

function listingLinks(first: string, selector: string, titleSelector?: string) {
  const key = JSON.stringify([first, selector, titleSelector]);
  const cached = listings.get(key);
  if (cached) return cached;
  const links = listingPaths(first).flatMap((path) => {
    const $ = page(path);
    return $(selector)
      .map((_, link) => ({
        title: (titleSelector ? $(link).find(titleSelector) : $(link)).text().trim(),
        href: $(link).attr('href')!,
      }))
      .get();
  });
  listings.set(key, links);
  return links;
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
const feed = load(read('/rss.xml'), { xml: true });
const feedTitles = new Set(
  feed('item > title')
    .map((_, item) => feed(item).text())
    .get(),
);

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

  it('previews the first page of popular tags and links to the full tag index', () => {
    const $ = page('/posts/');
    const index = page('/posts/tags/');
    const popular = index('main .chips a')
      .map((_, link) => index(link).attr('href'))
      .get();
    const links = $('.page-header [aria-label="Tags"] a')
      .map((_, link) => $(link).attr('href'))
      .get();
    expect(links).toEqual([...popular, '/posts/tags/']);
  });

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

  it.each(published)('publishes "$title" with its own page', ({ title, description, tags = [] }) => {
    const $ = linkedPage('/posts/', POST_LINKS, title);
    expect($('h1').text()).toContain(title);
    expect($('meta[name="description"]').attr('content')).toContain(description);
    expect($('meta[name="keywords"]').attr('content')?.split(/,\s*/)).toEqual(expect.arrayContaining(tags));
  });

  it.each(published)('includes "$title" in the RSS feed', ({ title }) => {
    expect(feedTitles).toContain(title);
  });

  it('lists every published post once in the post sitemap with its canonical URL and latest date', () => {
    const xml = load(read('/sitemap-posts.xml'), { xml: true });
    expect(xml('urlset').attr('xmlns')).toBe('http://www.sitemaps.org/schemas/sitemap/0.9');
    const urls = xml('urlset > url')
      .toArray()
      .map((entry) => ({
        loc: xml(entry).find('loc').text(),
        lastmod: xml(entry).find('lastmod').text(),
      }));
    const expected = listingLinks('/posts/', POST_LINKS).map(({ href }) => {
      const $ = page(href);
      return {
        loc: $('link[rel="canonical"]').attr('href'),
        lastmod:
          $('meta[property="article:modified_time"]').attr('content') ??
          $('meta[property="article:published_time"]').attr('content'),
      };
    });
    expect(urls).toHaveLength(published.length);
    expect(urls).toEqual(expected);
  });

  it('only links the RSS feed to pages GitHub Pages serves directly', () => {
    const urls = feed('channel > link, item > link, item > guid')
      .map((_, element) => feed(element).text().trim())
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

describe('/teaching-kids', () => {
  const $ = page('/teaching-kids');
  const rows = $('.lessons > li');
  const lessons = posts
    .flatMap(({ lesson, slug, title, draft, tags = [] }) =>
      lesson && !draft ? [{ ...lesson, slug, title, tags }] : [],
    )
    .sort((a, b) => b.day - a.day);
  const paths = new Map(lessons.map(({ day, slug }) => [day, `/posts/${slug}`]));

  it('lists each published lesson once, newest day first, without loading any players', () => {
    expect($('iframe')).toHaveLength(0);
    expect(rows.map((_, row) => $(row).attr('id')).get()).toEqual(lessons.map(({ day }) => `day-${day}`));
    expect(new Set(lessons.map(({ youtube }) => youtube)).size).toBe(lessons.length);
  });

  it('offers the main lesson topics without adding every specialist tag to the menu', () => {
    const topics = new Set(lessons.map(({ tags }) => tags[1]));
    const options = $('.filters option')
      .slice(1)
      .map((_, option) => $(option).text())
      .get();
    expect(options).toEqual([...topics].sort());
  });

  it.each(lessons.map((lesson, index) => ({ ...lesson, index })))(
    'links day $day to its bilingual post, embedded video, mirrors, resources and related lessons',
    ({ index, day, title, titleZh, slug, seconds, youtube, tags, related, ...urls }) => {
      const row = rows.eq(index);
      const href = row.find('h2 a').attr('href')!;
      expect(href).toBe(`/posts/${slug}`);
      expect(href).toMatch(new RegExp(`^/posts/teaching-kids-day-${day}-[a-z0-9-]+$`));
      expect(row.find('h2').text()).toContain(title);
      expect(row.find('[lang="zh-CN"]').text()).toBe(titleZh);
      const [minutes, remainder] = row.find('time[datetime^="PT"]').text().split(':').map(Number);
      expect(minutes * 60 + remainder).toBe(seconds);

      const post = page(href);
      expect(tags[0]).toBe('Teaching Kids Programming');
      expect(new Set(tags.map(tagSlug)).size).toBe(tags.length);
      expect(
        row
          .find('.meta .chip')
          .map((_, chip) => $(chip).text().trim())
          .get(),
      ).toEqual(tags.slice(1));
      expect(
        post('article .chips a')
          .map((_, chip) => post(chip).text().trim())
          .get(),
      ).toEqual(tags);
      expect(urls.practice ?? urls.leetcode).toMatch(/^https:\/\/leetcode\.(?:com|cn)\/problems\//);
      expect(post('article [lang="zh-CN"]').text().trim()).toBe(titleZh);
      expect(post('meta[name="description"]').attr('content')).toContain(titleZh);
      expect(post('meta[name="keywords"]').attr('content')).toContain(titleZh);
      expect(post('article iframe').attr('src')).toBe(`https://www.youtube-nocookie.com/embed/${youtube}`);
      expect(post(PREVIEW).attr('content')).toBe(`https://i.ytimg.com/vi/${youtube}/hqdefault.jpg`);
      expect(post(`article a[href="/teaching-kids#day-${day}"]`)).toHaveLength(1);
      expect(
        post('.related a')
          .map((_, link) => post(link).attr('href'))
          .get(),
      ).toEqual(related.map((other) => paths.get(other)));
      for (const url of [`https://www.youtube.com/watch?v=${youtube}`, ...Object.values(urls)]) {
        expect(row.find(`a[href="${url}"]`)).toHaveLength(1);
        expect(post(`article footer a[href="${url}"]`)).toHaveLength(1);
      }
    },
  );
});

describe('images', () => {
  const published = images.filter((image) => !image.draft);

  it('links every published post image to the same image in the gallery and back', () => {
    const gallery = new Set(listingLinks('/images/', '.gallery a', '.caption strong').map(({ href }) => href));
    for (const { href: post } of listingLinks('/posts/', POST_LINKS)) {
      const $ = page(post);
      for (const image of $('article .prose img')) {
        const href = $(image).closest('a').attr('href')!;
        expect(gallery, `${post}: ${$(image).attr('src')}`).toContain(href);
        const entry = page(href);
        expect(entry('figure img').attr('src'), href).toBe($(image).attr('src'));
        const backlinks = entry(`.prose a[href="${post}"], .prose a[href^="${post}#"]`);
        expect(backlinks.length, `Link from ${href} to ${post}`).toBeGreaterThan(0);
      }
    }
  });

  it('previews a shared article with its first picture', () => {
    const articles = listingLinks('/posts/', POST_LINKS).filter(({ href }) => page(href)('article .prose img').length);
    expect(articles.length).toBeGreaterThan(0);
    for (const { href } of articles) {
      const $ = page(href);
      const first = $('article .prose img').first().closest('a').attr('href')!;
      expect($(PREVIEW).attr('content'), href).toBe(page(first)(PREVIEW).attr('content'));
    }
  });

  it('dates neighbouring images in the pager as on their own pages', () => {
    for (const { href } of listingLinks('/images/', '.gallery a', '.caption strong')) {
      const $ = page(href);
      for (const link of $('.pager a')) {
        const shown = $(link).find('time');
        const own = page($(link).attr('href')!)('.article-header time');
        expect([shown.attr('datetime'), shown.text()], href).toEqual([own.attr('datetime'), own.text()]);
      }
    }
  });

  it.each(published)('publishes "$title" with an optimised, described image', ({ title, alt, date }) => {
    const $ = linkedPage('/images/', '.gallery a', title, '.caption strong');
    const image = $('figure img');
    expect(image.attr('alt')).toBe(alt);
    expect(image.attr('srcset')).toBeTruthy();
    expect(image.attr('width')).toBeTruthy();
    expect(image.attr('height')).toBeTruthy();
    const preview = new URL($(PREVIEW).attr('content')!);
    expect(preview.origin).toBe(SITE);
    expect(resolve(preview.pathname)?.file).toMatch(/\.jpg$/);
    if (YEAR_MONTH_PATTERN.test(date)) {
      const time = $('.article-header time');
      expect(time.attr('datetime')).toBe(date);
      expect(time.text()).toBe(formatYearMonth(date));
    }
  });
});
