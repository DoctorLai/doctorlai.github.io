# Contributing

Thanks for helping! This is the personal website of Zhihua Lai, so the most useful contributions are fixes: a typo, a broken link, a page that looks wrong, or an improvement to the code or the tests. For anything bigger, please [open an issue](https://github.com/doctorlai/doctorlai.github.io/issues) first.

## Set up

1. Install Node.js 22.23.4 or later in the 22.x line (`nvm install` uses [`.nvmrc`](.nvmrc)) and run `npm ci`.
2. Run `npm run dev` and open http://localhost:4321.

The [README](README.md) is also published at [/docs](https://doctorlai.github.io/docs).
Edit [resume.md](resume.md) for the CV. [DEVELOPMENT.md](DEVELOPMENT.md) explains how to edit the rest of the site.

## Before opening a pull request

After `npm ci` on a fresh checkout, run `npx playwright-core install --only-shell chromium`. The build uses it to print the CV. Repeat this step after updating `playwright-core`; see [Commands](DEVELOPMENT.md#commands) for Linux dependencies and PDF preview instructions.

Then run `npm run check`. It runs the same checks as CI:

| Command                | Checks                                                            |
| ---------------------- | ----------------------------------------------------------------- |
| `npm run format:check` | Code formatting (Prettier); `npm run format` fixes it             |
| `npm run lint`         | Code quality (ESLint); `npm run lint:fix` fixes what it can       |
| `npm run build`        | Types (`astro check`) and the build into `dist/`                  |
| `npm run coverage`     | The unit and site tests, with at least 80% coverage of `src/lib/` |

Prettier skips the CV, the other legacy Markdown pages, and `src/content/`. The build still checks front matter fields and routes, and the site tests check internal links. Redact private information before adding a scan: the gallery links to the full-size source file.

## Pull requests

- Keep each pull request to one change, and fill in the template.
- Write commit messages in the [Conventional Commits](https://www.conventionalcommits.org/) style, for example `feat(posts): add a post about X` or `fix: broken link on /projects`.
- Add user-visible changes to [CHANGELOG.md](CHANGELOG.md) under **Latest changes**. When adding a new update, move entries that are already live under the UTC date of their successful `main` Pages deployment.
- CI builds and tests every pull request. It comments with a coverage report when permissions allow. A successful build on `main` deploys the site.

Please follow the [code of conduct](CODE_OF_CONDUCT.md). Security problems go to the [security policy](SECURITY.md), not to issues.
