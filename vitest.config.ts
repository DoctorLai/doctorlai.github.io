import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      // The site's logic. content.ts needs Astro's `astro:content` module, so the build and the
      // site tests exercise it instead; the pages themselves are checked by the site tests.
      include: ['src/lib/**/*.ts'],
      exclude: ['src/lib/content.ts'],
      // json-summary and json feed the coverage comment on pull requests.
      reporter: ['text', 'html', 'json-summary', 'json'],
      reportOnFailure: true,
      // Keep these literal: the coverage report action reads them from this file.
      thresholds: {
        lines: 80,
        statements: 80,
        functions: 80,
        branches: 80,
      },
    },
    projects: [
      {
        test: {
          name: 'unit',
          include: ['tests/unit/**/*.test.ts'],
          environment: 'node',
        },
      },
      {
        test: {
          // Checks the built site in dist/; `npm test` runs `npm run build` first.
          name: 'site',
          include: ['tests/site/**/*.test.ts'],
          environment: 'node',
        },
      },
    ],
  },
});
