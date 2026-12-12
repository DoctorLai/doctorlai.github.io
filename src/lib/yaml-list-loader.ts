import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type { Loader, LoaderContext } from 'astro/loaders';
import { parse } from 'yaml';

/**
 * Loads a YAML list of objects with unique `id`s into a content collection and records each item's
 * position as `order`, so pages can keep the order of the file.
 *
 * Unlike Astro's `file()` loader, which logs and skips a file it cannot parse, a malformed file
 * fails the build, so a typo never ships as an empty page.
 */
export function yamlList(path: string): Loader {
  const relativePath = path.replace(/^\.\//, '');

  return {
    name: 'yaml-list',
    async load({ config, store, parseData, watcher, logger }: LoaderContext) {
      const url = new URL(relativePath, config.root);
      const filePath = fileURLToPath(url);

      async function sync() {
        let items: unknown;
        try {
          items = parse(await readFile(url, 'utf8'));
        } catch (error) {
          throw new Error(`Invalid YAML in ${relativePath}: ${error instanceof Error ? error.message : error}`, {
            cause: error,
          });
        }
        if (!Array.isArray(items)) throw new Error(`${relativePath} must contain a YAML list`);

        const ids = new Set<string>();
        const entries = [];
        for (const [order, item] of items.entries()) {
          const { id: sourceId, ...fields } = item ?? {};
          const id = sourceId == null ? '' : String(sourceId);
          if (!id) throw new Error(`Item ${order + 1} in ${relativePath} has no id`);
          if (ids.has(id)) throw new Error(`Duplicate id "${id}" in ${relativePath}`);
          ids.add(id);
          entries.push({ id, data: await parseData({ id, data: { ...fields, order }, filePath }) });
        }

        // Only replace the entries once the whole file is valid.
        store.clear();
        for (const entry of entries) store.set({ ...entry, filePath: relativePath });
      }

      await sync();
      watcher?.add(filePath);
      watcher?.on('change', (changed) => {
        if (changed !== filePath) return;
        logger.info(`Reloading ${relativePath}`);
        sync().catch((error: unknown) => logger.error(error instanceof Error ? error.message : String(error)));
      });
    },
  };
}
