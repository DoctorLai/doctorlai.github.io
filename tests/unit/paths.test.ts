import { describe, expect, it } from 'vitest';
import { canonicalPath, isCurrentSection, isExternalUrl } from '../../src/lib/paths';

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
