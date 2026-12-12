# Contributing

Thanks for helping! This is the personal website of Zhihua Lai, so the most useful contributions are fixes: a typo, a broken link, a page that looks wrong, or an improvement to the code or the tests. For anything bigger, please [open an issue](https://github.com/doctorlai/doctorlai.github.io/issues) first.

## Set up

1. Install Node.js 22.19 or later in the 22.x line (`nvm install` uses [`.nvmrc`](.nvmrc)) and run `npm ci`.
2. Run `npm run dev` and open http://localhost:4321.

[DEVELOPMENT.md](DEVELOPMENT.md) explains how the site is organised and how to edit each kind of content.

## Before opening a pull request

Run `npm run check`. It runs everything CI checks:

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
- Add user-visible changes to [CHANGELOG.md](CHANGELOG.md), under the date they go live.
- CI builds and tests every pull request and comments with a coverage report. Merging into `main` deploys the site.

Please follow the [code of conduct](CODE_OF_CONDUCT.md). Security problems go to the [security policy](SECURITY.md), not to issues.
