/**
 * Reproduces a quirk of the old Jekyll (kramdown) renderer for selected markdown files.
 *
 * kramdown turns a single-line paragraph that contains `|` into a one-row, header-less table,
 * whereas GitHub-flavoured markdown keeps it as text. The CV's headline and contact lines were
 * written for (and look like) the kramdown version, so `/hello` keeps rendering them as tables.
 */
import { fileURLToPath } from 'node:url';
import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';
import type { Element, ElementContent, Text } from 'hast';

type HastPluginEntry = NonNullable<SatteriProcessorOptions['hastPlugins']>[number];

const isText = (node: ElementContent): node is Text => node.type === 'text';

function element(tagName: string, children: ElementContent[]): Element {
  return { type: 'element', tagName, properties: {}, children };
}

/** A `<p>` on a single line with a `|` in its own text (not inside code, links, emphasis, etc.). */
export function isPipeRow(node: Element): boolean {
  if (node.tagName !== 'p') return false;
  const texts = node.children.filter(isText);
  return (
    texts.some((text) => text.value.includes('|')) &&
    !texts.some((text) => text.value.includes('\n')) &&
    !node.children.some((child) => child.type === 'element' && child.tagName === 'br')
  );
}

function trimCell(cell: ElementContent[]): ElementContent[] {
  const nodes = [...cell];
  const first = nodes[0];
  if (first && isText(first)) nodes[0] = { ...first, value: first.value.trimStart() };
  const last = nodes.at(-1);
  if (last && isText(last)) nodes[nodes.length - 1] = { ...last, value: last.value.trimEnd() };
  return nodes.filter((node) => !isText(node) || node.value !== '');
}

/** Converts a pipe-separated paragraph into `<table><tbody><tr><td>…</td>…</tr></tbody></table>`. */
export function pipeRowToTable(paragraph: Element): Element {
  const cells: ElementContent[][] = [[]];
  for (const child of paragraph.children) {
    if (isText(child) && child.value.includes('|')) {
      child.value.split('|').forEach((part, index) => {
        if (index > 0) cells.push([]);
        if (part) cells.at(-1)!.push({ type: 'text', value: part });
      });
    } else {
      cells.at(-1)!.push(child);
    }
  }
  const trimmed = cells.map(trimCell);
  // A leading or trailing pipe (`| a | b |`) does not create an extra empty cell.
  if (trimmed.length > 1 && trimmed[0].length === 0) trimmed.shift();
  if (trimmed.length > 1 && trimmed.at(-1)!.length === 0) trimmed.pop();
  return element('table', [
    element('tbody', [
      element(
        'tr',
        trimmed.map((cell) => element('td', cell)),
      ),
    ]),
  ]);
}

/**
 * Sätteri hast plugin that converts top-level pipe rows, but only in the listed markdown files
 * (absolute paths); every other document is left untouched.
 */
export function pipeRows(options: { files: string[] }): HastPluginEntry {
  const files = new Set(options.files);
  return (context) =>
    context.fileURL && files.has(fileURLToPath(context.fileURL))
      ? {
          name: 'pipe-rows',
          element: {
            filter: ['p'],
            visit(node, ctx) {
              if (ctx.parent(node)?.type === 'root' && isPipeRow(node)) ctx.replaceNode(node, pipeRowToTable(node));
            },
          },
        }
      : null;
}
