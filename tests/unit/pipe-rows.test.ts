import type { Element, ElementContent } from 'hast';
import { describe, expect, it } from 'vitest';
import { isPipeRow, pipeRowToTable } from '../../src/lib/pipe-rows';

const text = (value: string): ElementContent => ({ type: 'text', value });
const el = (tagName: string, children: ElementContent[]): Element => ({
  type: 'element',
  tagName,
  properties: {},
  children,
});

/** Flattens the generated table to the text of each cell. */
const cellTexts = (table: Element) => {
  const row = (table.children[0] as Element).children[0] as Element;
  const textOf = (node: ElementContent): string =>
    node.type === 'text' ? node.value : node.type === 'element' ? node.children.map(textOf).join('') : '';
  return row.children.map((cell) => textOf(cell));
};

describe('isPipeRow', () => {
  it('accepts a single-line paragraph with a pipe', () => {
    expect(isPipeRow(el('p', [text('Cambridge, UK | ILR')]))).toBe(true);
  });

  it('ignores multi-line paragraphs, pipes inside other elements, and non-paragraphs', () => {
    expect(isPipeRow(el('p', [text('a | b\nc')]))).toBe(false);
    expect(isPipeRow(el('p', [text('see '), el('code', [text('a | b')])]))).toBe(false);
    expect(isPipeRow(el('p', [text('a | b'), el('br', []), text('c')]))).toBe(false);
    expect(isPipeRow(el('li', [text('a | b')]))).toBe(false);
  });
});

describe('pipeRowToTable', () => {
  it('builds a header-less one-row table, keeping inline markup', () => {
    const table = pipeRowToTable(
      el('p', [
        el('strong', [text('Senior Software Engineer')]),
        text(' | '),
        el('strong', [text('Distributed Systems')]),
      ]),
    );
    expect(table.tagName).toBe('table');
    expect((table.children[0] as Element).tagName).toBe('tbody');
    expect(cellTexts(table)).toEqual(['Senior Software Engineer', 'Distributed Systems']);
    const firstCell = ((table.children[0] as Element).children[0] as Element).children[0] as Element;
    expect((firstCell.children[0] as Element).tagName).toBe('strong');
  });

  it('trims cells and ignores leading and trailing pipes', () => {
    expect(cellTexts(pipeRowToTable(el('p', [text('| a |  b | c |')])))).toEqual(['a', 'b', 'c']);
  });
});
