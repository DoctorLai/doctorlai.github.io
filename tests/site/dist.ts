/**
 * Helpers for tests that inspect the built site in `dist/`. URL paths are resolved the way
 * GitHub Pages serves them, so a passing test means the link works on the live site.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load, type CheerioAPI } from 'cheerio';
import { parse } from 'yaml';

export const SITE = 'https://doctorlai.github.io';
const DIST = fileURLToPath(new URL('../../dist/', import.meta.url));
const ROOT = new URL('../../', import.meta.url);

export function assertBuilt(): void {
  if (!existsSync(join(DIST, 'index.html'))) {
    throw new Error('dist/ is missing. Run `npm run build` first (`npm test` builds automatically).');
  }
}

function isFile(path: string): boolean {
  return existsSync(path) && statSync(path).isFile();
}

export interface Resolved {
  /** Built file as a URL path, e.g. `/posts/index.html`. */
  file: string;
  /** True when GitHub Pages would first redirect, e.g. `/posts` -> `/posts/`. */
  redirect: boolean;
}

/** Resolves a URL path like GitHub Pages: `/a/` -> `a/index.html`; `/a` -> `a`, `a.html`, or (redirect) `a/index.html`. */
export function resolve(urlPath: string): Resolved | null {
  const path = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  const candidates: [string, boolean][] = path.endsWith('/')
    ? [[`${path}index.html`, false]]
    : [
        [path, false],
        [`${path}.html`, false],
        [`${path}/index.html`, true],
      ];
  const match = candidates.find(([candidate]) => isFile(join(DIST, candidate)));
  return match ? { file: match[0], redirect: match[1] } : null;
}

/** Every built file as a URL path, e.g. `/posts/hello-world.html`. */
export function builtFiles(): string[] {
  assertBuilt();
  return (readdirSync(DIST, { recursive: true }) as string[])
    .filter((path) => isFile(join(DIST, path)))
    .map((path) => `/${path.split('\\').join('/')}`)
    .sort();
}

export function read(file: string): string {
  return readFileSync(join(DIST, file), 'utf8');
}

/** True for a built file copied unchanged from `public/`, such as a search engine's verification file. */
export function isPublicFile(file: string): boolean {
  return isFile(fileURLToPath(new URL(`public${file}`, ROOT)));
}

const pages = new Map<string, CheerioAPI>();

/** Parsed HTML of the page served at `urlPath` (or of a built file such as `/404.html`). */
export function page(urlPath: string): CheerioAPI {
  const resolved = resolve(urlPath);
  if (!resolved) throw new Error(`Nothing is built for ${urlPath}`);
  let $ = pages.get(resolved.file);
  if (!$) {
    $ = load(read(resolved.file));
    pages.set(resolved.file, $);
  }
  return $;
}

/** Astro's meta-refresh pages generated for `redirects` in astro.config.mjs. */
export function isRedirectPage($: CheerioAPI): boolean {
  return $('meta[http-equiv="refresh"]').length > 0;
}

export function readSource(path: string): string {
  return readFileSync(new URL(path, ROOT), 'utf8');
}

export function readYaml<T>(path: string): T {
  return parse(readSource(path)) as T;
}

/**
 * Markdown files of a content collection with their front matter, skipping files or folders whose
 * name starts with `_`, like the site does.
 */
export function markdownEntries<T>(dir: string): T[] {
  const base = new URL(`${dir}/`, ROOT);
  return (readdirSync(base, { recursive: true }) as string[])
    .filter((path) => path.endsWith('.md') && !path.split(/[\\/]/).some((segment) => segment.startsWith('_')))
    .map((path) => {
      const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(new URL(path, base), 'utf8'));
      if (!match) throw new Error(`${dir}/${path} has no front matter`);
      return parse(match[1]) as T;
    });
}
