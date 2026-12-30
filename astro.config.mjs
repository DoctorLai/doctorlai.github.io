// @ts-check
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { projectSitemaps, siteOrigin } from './src/data/site';
import { cvPdf } from './src/integrations/cv-pdf';
import { searchIndex } from './src/integrations/search-index';
import { pipeRows } from './src/lib/pipe-rows';

const outDir = new URL('./dist/', import.meta.url);
/** The CV, published at /hello. */
const cvFile = fileURLToPath(new URL('./resume.md', import.meta.url));

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: siteOrigin,
  prerenderConflictBehavior: 'error',
  outDir: fileURLToPath(outDir),
  build: {
    // `src/pages/hello.astro` -> `hello.html` (served at /hello and /hello.html, exactly like the
    // old Jekyll pages), while section indexes such as `posts/index.html` are served at `/posts/`.
    format: 'preserve',
  },
  integrations: [
    sitemap({
      customSitemaps: projectSitemaps,
      // Section indexes such as `posts/index.html` are served at `/posts/`; list them with the
      // trailing slash so crawlers do not go through GitHub Pages' redirect from `/posts`.
      serialize(item) {
        const { pathname } = new URL(item.url);
        if (!pathname.endsWith('/') && existsSync(new URL(`.${pathname}/index.html`, outDir))) {
          item.url += '/';
        }
        return item;
      },
    }),
    cvPdf(),
    searchIndex(),
  ],
  redirects: {
    '/experience': '/experiences',
    '/publications': '/publication',
    // GitHub Pages serves files without an extension as binary downloads, so the PDF needs one.
    '/hello/pdf': '/hello.pdf',
  },
  markdown: {
    processor: satteri({
      // Keep the CV's pipe-separated headline and contact lines as tables, as Jekyll rendered them.
      hastPlugins: [pipeRows({ files: [cvFile] })],
    }),
    shikiConfig: {
      themes: { light: 'github-light-default', dark: 'github-dark-default' },
    },
  },
});
