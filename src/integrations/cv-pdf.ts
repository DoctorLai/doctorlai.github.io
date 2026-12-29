import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { z } from 'astro/zod';
import { chromium, type Page } from 'playwright-core';
import { cvPdfSettings } from '../data/site';

const gap = z.number().nonnegative();
const margin = gap.transform((mm) => `${mm}mm`);
const layout = z.strictObject({
  format: z.enum(['A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal', 'Tabloid', 'Ledger']),
  landscape: z.boolean(),
  printBackground: z.boolean(),
  scalePercent: z.number().min(10).max(200),
  marginsMm: z.strictObject({ top: margin, right: margin, bottom: margin, left: margin }),
  fontSizePt: z.number().positive(),
  lineHeight: z.number().min(1),
  blockGapPt: gap,
  listItemGapPt: gap,
  sectionGapPt: gap,
});

export type CvPdfSettings = z.input<typeof layout>;

/** Apply the layout in the printing tab, without changing the published HTML or other Markdown pages. */
export async function printCv(page: Page, settings: CvPdfSettings, path?: string) {
  const options = layout.parse(settings);
  const { fontSizePt, lineHeight, blockGapPt, listItemGapPt, sectionGapPt } = options;
  await page.addStyleTag({
    content: `@media print {
      .markdown-body { container-type: inline-size; font-size: ${fontSizePt}pt; line-height: ${lineHeight}; }
      .markdown-body :is(p, ul, ol, table) { margin-bottom: ${blockGapPt}pt; }
      .markdown-body li { break-inside: avoid; }
      .markdown-body li > p { margin-top: ${blockGapPt}pt; }
      .markdown-body li + li { margin-top: ${listItemGapPt}pt; }
      .markdown-body :is(h1, h2, h3, h4, h5, h6) {
        margin-block: ${sectionGapPt}pt ${blockGapPt}pt;
        break-after: avoid;
      }
      .markdown-body hr { margin-block: ${sectionGapPt}pt; }

      /* The headline and contact rows can scroll on screen, but on paper they need to wrap. */
      .markdown-body table { overflow: visible; }
      @container (width < 43em) {
        .markdown-body tbody:only-child { display: block; }
        .markdown-body tbody:only-child > tr:only-child { display: flex; flex-wrap: wrap; }
        .markdown-body td { flex: auto; overflow-wrap: anywhere; }
      }
    }`,
  });
  return page.pdf({
    path,
    format: options.format,
    landscape: options.landscape,
    printBackground: options.printBackground,
    scale: options.scalePercent / 100,
    margin: options.marginsMm,
    tagged: true,
    outline: true,
  });
}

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
          await printCv(page, cvPdfSettings, fileURLToPath(new URL('hello.pdf', dir)));
        } finally {
          await browser.close();
        }
        logger.info('Printed the CV to hello.pdf');
      },
    },
  };
}
