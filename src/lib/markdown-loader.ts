import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from '@astrojs/internal-helpers/frontmatter';
import { glob as astroGlob, type Loader } from 'astro/loaders';
import { slug } from 'github-slugger';
import { escapePath, glob } from 'tinyglobby';
import { assertRoutableEntries } from './posts';

type Section = 'posts' | 'images';
/** Ignore underscored files and folders, including the collection templates. */
export const markdownFiles = ['**/[^_]*.md', '!**/_*/**'];

function entryId(entry: string, data: Record<string, unknown>): string {
  if (data.slug !== undefined) {
    if (typeof data.slug !== 'string' || !data.slug.trim()) {
      throw new Error(`${entry}: slug must be a non-empty string`);
    }
    return data.slug;
  }
  return entry
    .slice(0, -3)
    .split('/')
    .map((part) => slug(part))
    .join('/');
}

/** Check the source files before the glob loader can merge entries with the same ID. */
export async function markdownSources(section: Section, directory: string) {
  const files = await glob(markdownFiles, { cwd: directory });
  const sources = await Promise.all(
    files.sort().map(async (entry) => {
      const filePath = join(directory, entry);
      const contents = await readFile(filePath, 'utf8');
      let data: Record<string, unknown>;
      try {
        data = parseFrontmatter(contents).frontmatter;
      } catch (error) {
        throw new Error(`Invalid front matter in ${filePath}: ${error instanceof Error ? error.message : error}`, {
          cause: error,
        });
      }
      return { entry, filePath, data, id: entryId(entry, data) };
    }),
  );
  assertRoutableEntries(section, sources, section === 'posts' ? ['tags'] : []);
  return sources;
}

export function markdownLoader(section: Section): Loader {
  const base = `./src/content/${section}/`;
  return {
    name: `markdown-${section}`,
    async load(context) {
      const sources = await markdownSources(section, fileURLToPath(new URL(base, context.config.root)));
      const pattern = [...markdownFiles];
      if (!context.watcher) {
        for (const { entry, filePath, data, id } of sources) {
          if (data.draft !== true) continue;
          // Validate the metadata, but never render or register a draft's assets for deployment.
          await context.parseData({ id, data, filePath });
          pattern.push(`!${escapePath(entry)}`);
        }
      }
      await astroGlob({ base, pattern, generateId: ({ entry, data }) => entryId(entry, data) }).load(context);
    },
  };
}
