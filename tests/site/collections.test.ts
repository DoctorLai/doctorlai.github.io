import { load } from 'cheerio';
import { beforeAll, describe, expect, it } from 'vitest';
import { formatYearMonth, YEAR_MONTH_PATTERN } from '../../src/lib/dates';
import { tagSlug } from '../../src/lib/posts';
import { assertBuilt, markdownEntries, page, read, resolve, SITE } from './dist';

beforeAll(assertBuilt);

interface Post {
  title: string;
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

/** Titles of the posts listed on a page, exactly as shown. */
function listedPosts(path: string): string[] {
  const $ = page(path);
  return $(POST_LINKS)
    .map((_, link) => $(link).text().trim())
    .get();
}

/**
 * Follows the link on a list page whose title is exactly `title`, so entries with similar titles
 * cannot be mixed up. `titleSelector` locates the title inside the link (default: the link text).
 */
function linkedPage(listPath: string, linkSelector: string, title: string, titleSelector?: string) {
  const $ = page(listPath);
  const links = $(linkSelector).filter((_, link) => {
    const titleElement = titleSelector ? $(link).find(titleSelector) : $(link);
    return titleElement.text().trim() === title;
  });
  expect(links, `link to "${title}" on ${listPath}`).toHaveLength(1);
  return page(links.attr('href')!);
}

/** The RSS feed, parsed as XML so titles with `&` or `<` compare correctly. */
const feed = () => load(read('/rss.xml'), { xml: true });

describe('posts', () => {
  const published = posts.filter((post) => !post.draft);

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

  it('shows every published image in the gallery', () => {
    expect(page('/images/')('.gallery li')).toHaveLength(published.length);
  });
});
