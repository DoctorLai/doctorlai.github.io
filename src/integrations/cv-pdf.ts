import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { chromium } from 'playwright-core';

/**
 * Prints the built CV (`hello.html`) to `hello.pdf`. Chromium only loads files from the build,
 * so the PDF has no ads and the build does not depend on the network.
 */
export function cvPdf(): AstroIntegration {
  let origin = 'http://localhost';
  return {
    name: 'cv-pdf',
    hooks: {
      'astro:config:done': ({ config }) => {
        if (config.site) origin = new URL(config.site).origin;
      },
      'astro:build:done': async ({ dir, logger }) => {
        const browser = await chromium.launch().catch((error: unknown) => {
          throw new Error(
            `Printing the CV to hello.pdf needs Chromium: run \`npx playwright-core install --only-shell chromium\`.\n${error}`,
          );
        });
        try {
          const page = await browser.newPage();
          await page.route('**/*', (route) => {
            const url = new URL(route.request().url());
            const file = fileURLToPath(new URL(`.${decodeURIComponent(url.pathname)}`, dir));
            const built = url.origin === origin && statSync(file, { throwIfNoEntry: false })?.isFile();
            return built ? route.fulfill({ path: file }) : route.abort();
          });
          await page.goto(`${origin}/hello.html`);
          await page.pdf({
            path: fileURLToPath(new URL('hello.pdf', dir)),
            format: 'A4',
            margin: { top: '12mm', right: '12mm', bottom: '12mm', left: '12mm' },
            printBackground: true,
            tagged: true,
            outline: true,
          });
        } finally {
          await browser.close();
        }
        logger.info('Printed the CV to hello.pdf');
      },
    },
  };
}
