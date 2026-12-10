/**
 * URL helpers shared by layouts, navigation and tests.
 *
 * The site is built with `build.format: 'preserve'`, so top-level pages are emitted as
 * `hello.html` (served by GitHub Pages at `/hello`) and section indexes as `posts/index.html`
 * (served at `/posts/`). During the build `Astro.url.pathname` reports `/hello.html` and
 * `/posts/`, so these helpers translate between the two forms.
 */

/** Public URL path for a built page: `/hello.html` -> `/hello`, `/posts/index.html` -> `/posts/`. */
export function canonicalPath(pathname: string): string {
  const path = pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  return path === '' ? '/' : path;
}

function trimTrailingSlash(path: string): string {
  return path.replace(/\/+$/, '');
}

/**
 * True when `href` is the current page or one of its ancestors, e.g. `/posts/` is the current
 * section for `/posts/tags/astro.html`. The home page `/` only matches itself.
 */
export function isCurrentSection(pathname: string, href: string): boolean {
  const current = trimTrailingSlash(canonicalPath(pathname));
  const target = trimTrailingSlash(href);
  if (target === '') return current === '';
  return current === target || current.startsWith(`${target}/`);
}

/** True for absolute (`https://…`) and protocol-relative (`//…`) URLs. */
export function isExternalUrl(href: string): boolean {
  return /^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(href);
}

/** Host name without `www.` for compact link labels, e.g. `github.com`. */
export function displayHost(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '');
}
