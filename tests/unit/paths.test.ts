import { describe, expect, it } from 'vitest';
import { canonicalPath, isCurrentSection, isEnabledForPage, isExternalUrl } from '../../src/lib/paths';

describe('canonicalPath', () => {
  it.each([
    ['/', '/'],
    ['/index.html', '/'],
    ['/hello.html', '/hello'],
    ['/posts/', '/posts/'],
    ['/posts/index.html', '/posts/'],
    ['/posts/hello-world.html', '/posts/hello-world'],
  ])('%s -> %s', (pathname, expected) => {
    expect(canonicalPath(pathname)).toBe(expected);
  });
});

describe('isCurrentSection', () => {
  it('matches the page itself and its children', () => {
    expect(isCurrentSection('/posts/', '/posts/')).toBe(true);
    expect(isCurrentSection('/posts/tags/site.html', '/posts/')).toBe(true);
    expect(isCurrentSection('/hello.html', '/hello')).toBe(true);
  });

  it('does not treat a shared prefix as a parent', () => {
    expect(isCurrentSection('/publications.html', '/publication')).toBe(false);
  });

  it('only matches the home page for /', () => {
    expect(isCurrentSection('/', '/')).toBe(true);
    expect(isCurrentSection('/hello.html', '/')).toBe(false);
  });
});

describe('isEnabledForPage', () => {
  it('keeps the global switch authoritative', () => {
    expect(isEnabledForPage('/posts/', { enabled: false, whitelist: ['/posts/'] })).toBe(false);
    expect(isEnabledForPage('/', { enabled: false })).toBe(false);
  });

  it('allows all pages except exclusions when the whitelist is empty or omitted', () => {
    expect(isEnabledForPage('/index.html', { enabled: true })).toBe(true);
    expect(isEnabledForPage('/posts/example.html', { enabled: true, whitelist: [] })).toBe(true);
    expect(isEnabledForPage('/hello.html', { enabled: true, blacklist: ['/hello'] })).toBe(false);
  });

  it('matches exact pages across URL forms without including nested pages', () => {
    const rules = { enabled: true, whitelist: ['/', '/posts/', '/docs'] };
    expect(isEnabledForPage('/index.html', rules)).toBe(true);
    expect(isEnabledForPage('/posts', rules)).toBe(true);
    expect(isEnabledForPage('/posts/index.html', rules)).toBe(true);
    expect(isEnabledForPage('/docs.html', rules)).toBe(true);
    expect(isEnabledForPage('/posts/page/2/index.html', rules)).toBe(false);
    expect(isEnabledForPage('/posts/example', rules)).toBe(false);
  });

  it('lets the blacklist override exact and section matches', () => {
    const rules = {
      enabled: true,
      whitelist: ['/posts/*', '/posts/tags/', '/docs'],
      blacklist: ['/posts/tags/*', '/docs'],
    };
    expect(isEnabledForPage('/posts/', rules)).toBe(true);
    expect(isEnabledForPage('/posts/2026/example.html', rules)).toBe(true);
    expect(isEnabledForPage('/posts-old', rules)).toBe(false);
    expect(isEnabledForPage('/posts/tags/', rules)).toBe(false);
    expect(isEnabledForPage('/posts/tags/astro', rules)).toBe(false);
    expect(isEnabledForPage('/docs', rules)).toBe(false);
    expect(isEnabledForPage('/posts/', { enabled: true, blacklist: ['/*'] })).toBe(false);
  });
});

describe('isExternalUrl', () => {
  it.each([
    ['https://github.com/doctorlai', true],
    ['//cdn.example.com/x.js', true],
    ['mailto:someone@example.com', false],
    ['/hello', false],
    ['#about', false],
  ])('%s -> %s', (href, expected) => {
    expect(isExternalUrl(href)).toBe(expected);
  });
});
