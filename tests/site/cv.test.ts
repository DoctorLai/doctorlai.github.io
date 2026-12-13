import { beforeAll, describe, expect, it } from 'vitest';
import { assertBuilt, page, read, readSource } from './dist';

beforeAll(assertBuilt);

/** The CV used to be the home page and must look the same at /hello. */
describe('/hello (CV from README.md)', () => {
  const readme = readSource('README.md');
  const normalise = (text: string) => text.replace(/\*\*/g, '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
  // Allows one level of parentheses inside URLs, e.g. Wikipedia's `Magik_(programming_language)`.
  const urls = [...readme.matchAll(/\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g)].map((match) => match[1]);

  it('keeps every heading of README.md, in order', () => {
    const $ = page('/hello');
    const expected = [...readme.matchAll(/^#{1,6}\s+(.+)$/gm)].map((match) => normalise(match[1]));
    const rendered = $('.markdown-body')
      .find('h1, h2, h3, h4, h5, h6')
      .map((_, heading) => normalise($(heading).text()))
      .get();
    expect(rendered).toEqual(expected);
  });

  it('keeps every link of README.md', () => {
    const $ = page('/hello');
    const hrefs = new Set(
      $('.markdown-body a')
        .map((_, link) => $(link).attr('href'))
        .get(),
    );
    expect(urls.length).toBeGreaterThan(0);
    expect(urls.filter((url) => !hrefs.has(url))).toEqual([]);
  });

  it('is printed to /hello.pdf with every link of README.md still clickable', () => {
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

  it('shows the name heading that the Jekyll-era `.markdown-body > h1:first-of-type` rule would hide', () => {
    const $ = page('/hello');
    expect($('.markdown-body > h1')).toHaveLength(0);
    expect($('.markdown-body h1').first().text()).toBe('Zhihua Lai, PhD');
  });

  it('renders the pipe-separated headline and contact lines as tables, as Jekyll did', () => {
    const $ = page('/hello');
    const pipeLines = readme.split('\n').filter((line) => line.includes('|') && !line.trimStart().startsWith('|'));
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
