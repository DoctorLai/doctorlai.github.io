import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { close, createIndex } from 'pagefind';
import { glob } from 'tinyglobby';
import { canonicalPath } from '../lib/paths';
import { splitChinese } from '../lib/search';

/** Pagefind reports problems in its responses instead of throwing. */
function checked<T extends { errors: string[] }>(response: T): T {
  if (response.errors.length > 0) throw new Error(`Building the search index failed: ${response.errors.join('; ')}`);
  return response;
}

/** Builds the index that /search loads from the pages `BaseLayout` marks with `data-pagefind-body`. */
export function searchIndex(): AstroIntegration {
  return {
    name: 'search-index',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        try {
          const { index } = checked(
            await createIndex({
              // Keep every page in one index, so that a search finds both English and Chinese.
              forceLanguage: 'en',
              // Tell C++ and C# apart from C.
              includeCharacters: '+#',
              // Keep excerpts to the text itself. Titles and tags are still searched, as metadata.
              excludeSelectors: [
                'h1',
                '.article-header > p:first-child',
                '.article > .figure',
                '.post-meta',
                '.related',
                '.lessons',
              ],
            }),
          );
          let count = 0;
          for (const file of await glob('**/*.html', { cwd: dist })) {
            const html = await readFile(new URL(file, dir), 'utf8');
            if (!html.includes('data-pagefind-body')) continue;
            checked(await index!.addHTMLFile({ url: canonicalPath(`/${file}`), content: splitChinese(html) }));
            count++;
          }
          checked(await index!.writeFiles({ outputPath: fileURLToPath(new URL('pagefind', dir)) }));
          logger.info(`Indexed ${count} pages for /search`);
        } finally {
          await close();
        }
      },
    },
  };
}
