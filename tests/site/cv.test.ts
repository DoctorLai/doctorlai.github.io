import { chromium, type Browser } from 'playwright-core';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { cvPdfSettings } from '../../src/data/site';
import { printCv, type CvPdfSettings } from '../../src/integrations/cv-pdf';
import { assertBuilt, page, read, readSource } from './dist';

beforeAll(assertBuilt);

/** The CV used to be the home page and must look the same at /hello. */
describe('/hello (CV from resume.md)', () => {
  const resume = readSource('resume.md');
  const normalise = (text: string) => text.replace(/\*\*/g, '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
  // Allows one level of parentheses inside URLs, e.g. Wikipedia's `Magik_(programming_language)`.
  const urls = [...resume.matchAll(/\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g)].map((match) => match[1]);

  it('keeps every heading of resume.md, in order', () => {
    const $ = page('/hello');
    const expected = [...resume.matchAll(/^#{1,6}\s+(.+)$/gm)].map((match) => normalise(match[1]));
    const rendered = $('.markdown-body')
      .find('h1, h2, h3, h4, h5, h6')
      .map((_, heading) => normalise($(heading).text()))
      .get();
    expect(rendered).toEqual(expected);
  });

  it('keeps every link of resume.md', () => {
    const $ = page('/hello');
    const hrefs = new Set(
      $('.markdown-body a')
        .map((_, link) => $(link).attr('href'))
        .get(),
    );
    expect(urls.length).toBeGreaterThan(0);
    expect(urls.filter((url) => !hrefs.has(url))).toEqual([]);
  });

  it('is printed to /hello.pdf with every link of resume.md still clickable', () => {
    const pdf = read('/hello.pdf');
    // Link targets are PDF strings, which escape `(`, `)` and `\` with a backslash.
    const targets = new Set(
      [...pdf.matchAll(/\/URI\s*\(((?:\\.|[^\\)])*)\)/g)].map(
        (match) => new URL(match[1].replace(/\\(.)/g, '$1')).href,
      ),
    );
    expect(pdf.startsWith('%PDF-')).toBe(true);
    expect(urls.filter((url) => !targets.has(new URL(url).href))).toEqual([]);
  });

  describe('PDF layout', () => {
    let browser: Browser;
    beforeAll(async () => {
      browser = await chromium.launch();
    });
    afterAll(() => browser.close());

    it('changes pagination without resizing the CV on screen', async () => {
      const tab = await browser.newPage();
      // A Letter sheet with one-inch margins has 648pt of usable height.
      await tab.setContent(`<body style="margin:0"><div class="markdown-body">${'Line<br>'.repeat(50)}</div></body>`);
      const cv = tab.locator('.markdown-body');
      const screen = await cv.boundingBox();
      const pages = async (settings: CvPdfSettings) => {
        const pdf = await printCv(tab, settings);
        return pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
      };
      const normal: CvPdfSettings = {
        ...cvPdfSettings,
        format: 'Letter',
        landscape: false,
        marginsMm: { top: 25.4, right: 25.4, bottom: 25.4, left: 25.4 },
        scalePercent: 100,
        fontSizePt: 12,
        lineHeight: 1.5,
      };
      const compact = { ...normal, fontSizePt: 10, lineHeight: 1.2 };
      const largerMargins = { ...compact, marginsMm: { ...compact.marginsMm, top: 38.1, bottom: 38.1 } };
      expect(await pages(normal)).toBe(2);
      expect(await pages(compact)).toBe(1);
      expect(await pages(largerMargins)).toBe(2);
      expect(await pages({ ...largerMargins, scalePercent: 90 })).toBe(1);
      expect(await cv.boundingBox()).toEqual(screen);
    });

    it('wraps the headline cells when the printed row would otherwise be clipped', async () => {
      const tab = await browser.newPage();
      await tab.setContent(`
        <article class="markdown-body" style="width: 240px">
          <table style="display: block; max-width: 100%; overflow: auto">
            <tr><td>Engineering</td><td>Infrastructure</td><td>Development</td><td>Systems</td></tr>
          </table>
        </article>`);
      await printCv(tab, { ...cvPdfSettings, fontSizePt: 14 });
      const overflows = () => tab.locator('table').evaluate((table) => table.scrollWidth > table.clientWidth);
      expect(await overflows()).toBe(true);
      await tab.emulateMedia({ media: 'print' });
      expect(await overflows()).toBe(false);
    });
  });

  it('shows the name heading that the Jekyll-era `.markdown-body > h1:first-of-type` rule would hide', () => {
    const $ = page('/hello');
    expect($('.markdown-body > h1')).toHaveLength(0);
    expect($('.markdown-body h1').first().text()).toBe('Zhihua Lai, PhD');
  });

  it('renders the pipe-separated headline and contact lines as tables, as Jekyll did', () => {
    const $ = page('/hello');
    const pipeLines = resume.split('\n').filter((line) => line.includes('|') && !line.trimStart().startsWith('|'));
    const tables = $('.markdown-body table');

    expect(pipeLines.length).toBeGreaterThan(0);
    expect(tables).toHaveLength(pipeLines.length);
    pipeLines.forEach((line, index) => {
      const cells = tables
        .eq(index)
        .find('td')
        .map((_, cell) => $(cell).text())
        .get();
      expect(cells).toEqual(line.split('|').map(normalise));
    });
  });

  it('leaves other markdown alone', () => {
    expect(page('/posts/hello-world')('.prose table')).toHaveLength(0);
    expect(page('/notes')('.markdown-body table')).toHaveLength(1);
  });
});
