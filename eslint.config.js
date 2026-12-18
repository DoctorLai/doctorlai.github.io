import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['dist/', '.astro/', 'coverage/']),
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  { languageOptions: { globals: globals.node } },
  // Files in public/ are served as they are and run in the browser.
  { files: ['public/**/*.js'], languageOptions: { globals: globals.browser } },
  // Formatting is Prettier's job: turn off the rules that would conflict with it.
  prettier,
  // Require braces once a body wraps onto its own line, so a second indented statement cannot
  // look conditional (Apple's "goto fail" bug). If Prettier wraps a long one-line `if`, run
  // `npm run lint:fix` and then `npm run format`; Prettier keeps the braces.
  { rules: { curly: ['error', 'multi-line'] } },
);
