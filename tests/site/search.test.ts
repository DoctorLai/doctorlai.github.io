import { fileURLToPath } from 'node:url';
import { chromium, type Browser, type Page } from 'playwright-core';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { assertBuilt, markdownEntries, page, resolve, SITE } from './dist';

beforeAll(assertBuilt);

describe('/search', () => {
  let browser: Browser;
  let tab: Page;

  beforeAll(async () => {
    browser = await chromium.launch();
    tab = await browser.newPage();
    await tab.route('**/*', (route) => {
      const { origin, pathname } = new URL(route.request().url());
      // Without analytics the page loads at once, as it does from the browser's cache on a second visit.
      const built = origin === SITE && pathname !== '/ga.js' && resolve(pathname);
      if (!built) return route.abort();
      return route.fulfill({ path: fileURLToPath(new URL(`../../dist${built.file}`, import.meta.url)) });
    });
    await tab.goto(`${SITE}/search`);
  });
  afterAll(() => browser.close());

  const status = () => tab.locator('main output').textContent();
  const more = () => tab.getByRole('button', { name: 'Show more results' });
  const links = () =>
    tab.locator('.post-list a').evaluateAll((results) => results.map((link) => link.getAttribute('href')!));

  async function search(query: string) {
    await tab.getByLabel('Search this site').fill('');
    await tab.getByLabel('Search this site').fill(query);
    await tab.getByText(/^(\d+ results?|No results.*)$/).waitFor();
  }

  it('finds a lesson once, not in the lists and other lessons that link to it', async () => {
    await search('“The Linked List Data Structure”');
    expect(await links()).toEqual(['/posts/teaching-kids-day-39-the-linked-list-data-structure']);
    expect(await status()).toBe('1 result');
    expect(await more().isVisible()).toBe(false);
  });

  it('finds every lesson with a Chinese phrase in its title', async () => {
    const phrase = '二叉树';
    const lessons = markdownEntries<{ slug: string; draft?: boolean; lesson?: { titleZh: string } }>(
      'src/content/posts',
    ).filter(({ draft, lesson }) => !draft && lesson?.titleZh.includes(phrase));

    await search(phrase);
    while (await more().isVisible()) {
      const shown = (await links()).length;
      await more().click();
      await tab.locator('.post-list li').nth(shown).waitFor();
    }

    const found = await links();
    expect(found).toEqual(expect.arrayContaining(lessons.map(({ slug }) => `/posts/${slug}`)));
    expect(found.filter((path) => !page(path)('main').text().includes(phrase))).toEqual([]);
    expect(found.filter((path) => resolve(path)?.redirect !== false)).toEqual([]);
    expect(await status()).toBe(`${found.length} results`);
  });

  it('keeps the search when a visitor comes back from a result', async () => {
    await search('"The Linked List Data Structure"');
    await tab.locator('.post-list a').click();
    await tab.waitForURL('**/posts/*');
    await tab.goBack();
    await tab.getByText('1 result', { exact: true }).waitFor();
  });

  it('keeps the first page and reports a failed download when loading more results', async () => {
    await search('recursion');
    const first = await links();
    await tab.route('**/pagefind/fragment/*', (route) => route.abort(), { times: 1 });
    await more().click();
    await tab.getByText(/Reload the page/).waitFor();
    expect(await links()).toEqual(first);
    expect(await more().isVisible()).toBe(false);
  });

  it('clears the previous results on edit and wraps a long unmatched query', async () => {
    await search('recursion');
    expect(await more().isVisible()).toBe(true);
    await tab.getByLabel('Search this site').fill(`"${'qwertyuiop'.repeat(20)} zxcvbnm"`);
    expect(await more().isVisible()).toBe(false);
    expect(await links()).toEqual([]);
    await tab.getByText(/^No results/).waitFor();
    expect(await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
});
