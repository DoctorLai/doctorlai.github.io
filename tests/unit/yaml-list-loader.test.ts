import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { LoaderContext } from 'astro/loaders';
import { afterAll, describe, expect, it } from 'vitest';
import { yamlList } from '../../src/lib/yaml-list-loader';

const roots: string[] = [];
afterAll(() => roots.forEach((root) => rmSync(root, { recursive: true, force: true })));

/** Runs the loader on a YAML file with the given contents and returns the stored entries. */
async function loadYaml(contents: string) {
  const root = mkdtempSync(join(tmpdir(), 'yaml-list-'));
  roots.push(root);
  writeFileSync(join(root, 'list.yaml'), contents);

  const entries = new Map<string, { id: string; data: Record<string, unknown>; filePath?: string }>();
  const context = {
    config: { root: pathToFileURL(`${root}/`) },
    store: {
      clear: () => entries.clear(),
      set: (entry: { id: string; data: Record<string, unknown>; filePath?: string }) => {
        entries.set(entry.id, entry);
        return true;
      },
    },
    parseData: async ({ data }: { data: Record<string, unknown> }) => data,
    logger: { info() {}, error() {} },
  } as unknown as LoaderContext;

  await yamlList('./list.yaml').load(context);
  return [...entries.values()];
}

describe('yamlList', () => {
  it('stores every item under its id, with its position in the file as `order`', async () => {
    expect(await loadYaml('- id: b\n  name: B\n- id: a\n  name: A\n')).toEqual([
      { id: 'b', data: { id: 'b', name: 'B', order: 0 }, filePath: 'list.yaml' },
      { id: 'a', data: { id: 'a', name: 'A', order: 1 }, filePath: 'list.yaml' },
    ]);
  });

  it('fails on invalid YAML, naming the file', async () => {
    await expect(loadYaml('- id: a\n  name: [unclosed\n')).rejects.toThrow(/Invalid YAML in list\.yaml/);
  });

  it.each([
    ['a file that is not a list', 'id: a\n', /must contain a YAML list/],
    ['an item without an id', '- name: A\n', /Item 1 in list\.yaml has no id/],
    ['duplicate ids', '- id: a\n- id: a\n', /Duplicate id "a" in list\.yaml/],
  ])('rejects %s', async (_, contents, error) => {
    await expect(loadYaml(contents)).rejects.toThrow(error);
  });
});
