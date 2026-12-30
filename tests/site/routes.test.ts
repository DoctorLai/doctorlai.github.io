import { beforeAll, describe, expect, it } from 'vitest';
import { assertBuilt, page, readSource, resolve } from './dist';

beforeAll(assertBuilt);

describe('routes', () => {
  it.each([
    '/',
    '/hello',
    '/docs',
    '/changes',
    '/experiences',
    '/education',
    '/publication',
    '/projects',
    '/teaching-kids',
    '/certifications',
    '/cpd',
    '/posts/',
    '/posts/tags/',
    '/images/',
    '/search',
    '/404.html',
    '/rss.xml',
    '/sitemap.xml',
    '/sitemap-posts.xml',
    '/sitemap-index.xml',
    '/robots.txt',
    '/ads.txt',
    '/favicon.svg',
    // Verifies the site in Google Search Console.
    '/google45f1879d899dba0e.html',
  ])('publishes %s', (path) => {
    expect(resolve(path)).toMatchObject({ redirect: false });
  });

  it.each([
    ['README.md', '/docs'],
    ['CHANGELOG.md', '/changes'],
  ])('publishes the sections of %s in order at %s', (source, path) => {
    const headings = [...readSource(source).matchAll(/^## (.+)$/gm)].map((match) => match[1].trim());
    const $ = page(path);
    expect(headings.length).toBeGreaterThan(0);
    expect(
      $('main h2')
        .map((_, heading) => $(heading).text())
        .get(),
    ).toEqual(headings);
  });

  it('leaves the README badges, which load from third parties, out of /docs', () => {
    expect(page('/docs')('img[src^="http"]')).toHaveLength(0);
  });

  // The old Jekyll site served these pages both with and without `.html`; links to either keep working.
  it.each(['/hello', '/microsoft-certifications', '/notes', '/ch'])('serves %s with and without .html', (path) => {
    expect(resolve(path)).toEqual({ file: `${path}.html`, redirect: false });
    expect(resolve(`${path}.html`)).toEqual({ file: `${path}.html`, redirect: false });
  });

  it.each([
    ['/experience', '/experiences'],
    ['/publications', '/publication'],
    ['/hello/pdf', '/hello.pdf'],
  ])('redirects %s to %s', (from, to) => {
    expect(page(from)('meta[http-equiv="refresh"]').attr('content')).toBe(`0;url=${to}`);
  });
});
