import { beforeAll, describe, expect, it } from 'vitest';
import { assertBuilt, page, resolve } from './dist';

beforeAll(assertBuilt);

describe('routes', () => {
  it.each([
    '/',
    '/hello',
    '/changes',
    '/experiences',
    '/education',
    '/publication',
    '/projects',
    '/certifications',
    '/posts/',
    '/posts/tags/',
    '/images/',
    '/404.html',
    '/rss.xml',
    '/sitemap-index.xml',
    '/robots.txt',
    '/ads.txt',
    '/favicon.svg',
  ])('publishes %s', (path) => {
    expect(resolve(path)).toMatchObject({ redirect: false });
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
