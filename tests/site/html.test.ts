import { runInNewContext } from 'node:vm';
import { beforeAll, describe, expect, it } from 'vitest';
import { navigation } from '../../src/data/profile';
import { adsense, comments, projectSitemaps } from '../../src/data/site';
import { isEnabledForPage } from '../../src/lib/paths';
import { assertBuilt, builtFiles, isPublicFile, isRedirectPage, page, read, readYaml, resolve, SITE } from './dist';
import { load } from './dom';

beforeAll(assertBuilt);

// HTML files copied unchanged from public/, such as Google's verification file, are not pages.
const htmlFiles = builtFiles().filter((file) => file.endsWith('.html') && !isPublicFile(file));
const contentPages = htmlFiles.filter((file) => !isRedirectPage(page(file)));

// Other repositories publish their own GitHub Pages sites under this origin (e.g. /sokoban-web/),
// so links to those in the projects, sitemaps or navigation are external to this build.
const projectSites = new Set(
  [
    ...readYaml<{ url: string; demo?: string | string[]; tutorial?: string; docs?: string }[]>(
      'src/content/projects.yaml',
    ).flatMap(({ url, demo, tutorial, docs }) => [url, demo, tutorial, docs].flat()),
    ...projectSitemaps,
    ...navigation.map((item) => item.href),
  ]
    .filter((url): url is string => url?.startsWith(`${SITE}/`) ?? false)
    .map((url) => new URL(url).pathname.split('/')[1]),
);

/** URLs referenced by a page: links, stylesheets, scripts and images (including every srcset candidate). */
function references(file: string): string[] {
  const $ = page(file);
  const refs: string[] = [];
  $('a[href], link[href]').each((_, el) => void refs.push($(el).attr('href')!));
  $('img[src], script[src], source[src]').each((_, el) => void refs.push($(el).attr('src')!));
  $('img[srcset], source[srcset]').each((_, el) => {
    for (const candidate of $(el).attr('srcset')!.split(',')) refs.push(candidate.trim().split(/\s+/)[0]);
  });
  return refs;
}

describe.each(htmlFiles)('%s', (file) => {
  it('has no broken internal links (as served by GitHub Pages)', () => {
    const broken: string[] = [];
    for (const ref of references(file)) {
      const url = new URL(ref, `${SITE}${file}`);
      if (url.origin !== SITE || projectSites.has(url.pathname.split('/')[1])) continue;
      const target = resolve(url.pathname);
      if (!target) {
        broken.push(`${ref} (not found)`);
      } else if (target.redirect) {
        broken.push(`${ref} (only works through a redirect; link to ${url.pathname}/)`);
      } else if (url.hash.length > 1 && target.file.endsWith('.html')) {
        const id = decodeURIComponent(url.hash.slice(1));
        if (page(target.file)(`[id="${id}"]`).length === 0) broken.push(`${ref} (no element with id "${id}")`);
      }
    }
    expect(broken).toEqual([]);
  });

  it('opens new tabs safely', () => {
    const $ = page(file);
    const unsafe = $('a[target="_blank"]')
      .filter((_, link) => !($(link).attr('rel') ?? '').includes('noopener'))
      .map((_, link) => $(link).attr('href'))
      .get();
    expect(unsafe).toEqual([]);
  });
});

describe.each(contentPages)('%s', (file) => {
  it('has a title, description, keywords, language and canonical URL that serves this page', () => {
    const $ = page(file);
    expect($('title').text().trim()).not.toBe('');
    for (const name of ['description', 'keywords']) {
      const meta = $(`head meta[name="${name}"]`);
      expect(meta, name).toHaveLength(1);
      expect(meta.attr('content')?.trim(), name).toBeTruthy();
    }
    expect($('html').attr('lang')).toBeTruthy();

    const canonical = new URL($('link[rel="canonical"]').attr('href')!);
    expect(canonical.origin).toBe(SITE);
    expect(resolve(canonical.pathname)).toEqual({ file, redirect: false });
  });

  it('has one h1, unique ids and alt text on every image', () => {
    const $ = page(file);
    expect($('h1')).toHaveLength(1);

    const ids = $('[id]')
      .map((_, el) => $(el).attr('id'))
      .get();
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);

    expect($('img:not([alt])')).toHaveLength(0);
  });

  it('respects AdSense page rules and links to the privacy policy', () => {
    const $ = page(file);
    const scripts = $('script[src*="googlesyndication.com"]');
    expect($('footer a[href="/privacy"]')).toHaveLength(1);
    const optedOut = file === '/404.html' || (file === '/posts/index.html' && !$('.post-list li').length);
    if (optedOut || !isEnabledForPage(file, adsense)) {
      expect(scripts).toHaveLength(0);
      return;
    }
    expect(scripts).toHaveLength(1);
    expect(scripts.is('head > script[async][crossorigin="anonymous"]')).toBe(true);
    expect(scripts.attr('src')).toBe(
      `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense.client}`,
    );
  });

  it('loads Google Analytics once, asynchronously, from /ga.js in <head>', () => {
    const scripts = page(file)('script[src="/ga.js"]');
    expect(scripts).toHaveLength(1);
    expect(scripts.is('head > script[async]')).toBe(true);
  });

  it('loads only the selected comment provider and only on individual posts', () => {
    const $ = page(file);
    const scripts = $('script[src="https://giscus.app/client.js"], script[src$=".disqus.com/embed.js"]');
    const isPost = $('meta[property="article:published_time"]').length > 0;
    if (!isPost || comments.provider === 'none') {
      expect(scripts).toHaveLength(0);
      expect($('section[aria-label="Comments"]')).toHaveLength(0);
      return;
    }

    expect(scripts).toHaveLength(1);
    expect(scripts.is('main section[aria-label="Comments"] script[async]')).toBe(true);
    if (comments.provider === 'giscus') {
      expect(scripts.attr()).toMatchObject({
        src: 'https://giscus.app/client.js',
        crossorigin: 'anonymous',
        ...comments.giscus,
      });
      expect($('#disqus_thread')).toHaveLength(0);
    } else {
      expect(scripts.attr('src')).toBe(`https://${comments.disqusShortname}.disqus.com/embed.js`);
      expect($('#disqus_thread')).toHaveLength(1);
    }
  });
});

describe('profile languages', () => {
  it('links the two profiles for readers and declares both language URLs on each page', () => {
    const english = page('/');
    const chinese = page('/ch');
    expect(english('main a[hreflang="zh-CN"][href="/ch"]').text()).toMatch(/\p{Script=Han}/u);
    expect(chinese('main a[hreflang="en"][href="/"]')).toHaveLength(1);
    for (const $ of [english, chinese]) {
      expect($('link[rel="alternate"][hreflang="en"]').attr('href')).toBe(`${SITE}/`);
      expect($('link[rel="alternate"][hreflang="zh-CN"]').attr('href')).toBe(`${SITE}/ch`);
    }
  });

  it('includes Chinese headings and metadata in the static HTML', () => {
    const $ = page('/ch');
    expect($('html').attr('lang')).toBe('zh-CN');
    expect($('article h2').text()).toMatch(/\p{Script=Han}/u);
    for (const name of ['description', 'keywords']) {
      expect($(`head meta[name="${name}"]`).attr('content')).toMatch(/\p{Script=Han}/u);
    }
  });
});

describe('ga.js', () => {
  /** Runs the published script on a page at `url`; returns the scripts it adds and the gtag queue. */
  function run(url: string) {
    const added: object[] = [];
    const window: Record<string, unknown> = {
      location: new URL(url),
      document: { createElement: () => ({}), head: { appendChild: (script: object) => added.push(script) } },
    };
    window.window = window;
    runInNewContext(read('/ga.js'), window);
    return { added, queue: window.dataLayer as ArrayLike<unknown>[] };
  }

  it('loads the Google tag on the live site, with gtag commands queued as arguments objects', () => {
    const { added, queue } = run('https://doctorlai.github.io/posts/');
    expect(added).toEqual([{ async: true, src: 'https://www.googletagmanager.com/gtm.js?id=GTM-NXB4B4HT' }]);
    expect(queue.map((command) => Object.prototype.toString.call(command))).toEqual(['[object Arguments]']);
    expect(queue[0][0]).toBe('js');
  });

  it('does not count local copies served over HTTP, but still accepts gtag commands', () => {
    const { added, queue } = run('http://localhost:4321/');
    expect(added).toEqual([]);
    expect(queue).toHaveLength(1);
  });
});

describe('ads.txt', () => {
  it.runIf(adsense.enabled)('authorises the AdSense publisher', () => {
    const publisher = adsense.client.replace(/^ca-/, '');
    expect(read('/ads.txt')).toMatch(new RegExp(`^google\\.com,\\s*${publisher},\\s*DIRECT\\b`, 'm'));
  });
});

describe('sitemap', () => {
  const sitemap = read('/sitemap-0.xml');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

  it('advertises both sitemap indexes and the project sitemaps to crawlers', () => {
    const lines = read('/robots.txt').split(/\r?\n/);
    expect(lines).toContain('User-agent: *');
    expect(lines).toContain('Allow: /');
    const expected = [`${SITE}/sitemap-index.xml`, `${SITE}/sitemap.xml`, ...projectSitemaps];
    expect(lines.filter((line) => line.startsWith('Sitemap: ')).sort()).toEqual(
      expected.map((url) => `Sitemap: ${url}`).sort(),
    );
  });

  it.each([
    ['/sitemap.xml', ['/sitemap-0.xml', '/sitemap-posts.xml']],
    ['/sitemap-index.xml', ['/sitemap-0.xml']],
  ])('lists the local and same-origin project sitemaps exactly once in %s', (file, local) => {
    const xml = load(read(file), { xml: true });
    expect(xml('sitemapindex').attr('xmlns')).toBe('http://www.sitemaps.org/schemas/sitemap/0.9');
    const locations = xml('sitemapindex > sitemap > loc')
      .map((_, loc) => xml(loc).text())
      .get();
    expect(locations.sort()).toEqual([...local.map((path) => `${SITE}${path}`), ...projectSitemaps].sort());
    expect(new Set(locations).size).toBe(locations.length);
    for (const url of locations) expect(new URL(url).origin, url).toBe(SITE);
  });

  it('lists the canonical URL of every page except 404', () => {
    const canonical = contentPages
      .filter((file) => file !== '/404.html')
      .map((file) => page(file)('link[rel="canonical"]').attr('href'));
    expect([...urls].sort()).toEqual([...canonical].sort());
  });

  it('only lists URLs that are served without a redirect', () => {
    for (const url of urls) expect(resolve(new URL(url).pathname), url).toMatchObject({ redirect: false });
  });
});
