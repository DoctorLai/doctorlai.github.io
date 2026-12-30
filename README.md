# doctorlai.github.io

<!-- badges -->

[![Build, test and deploy](https://github.com/DoctorLai/doctorlai.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/DoctorLai/doctorlai.github.io/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/github/license/DoctorLai/doctorlai.github.io)](https://github.com/DoctorLai/doctorlai.github.io/blob/main/LICENSE)

<details>
<summary>Repository activity and languages</summary>

[![Last commit](https://img.shields.io/github/last-commit/DoctorLai/doctorlai.github.io)](https://github.com/DoctorLai/doctorlai.github.io/commits/main)
[![Commit activity](https://img.shields.io/github/commit-activity/m/DoctorLai/doctorlai.github.io)](https://github.com/DoctorLai/doctorlai.github.io/graphs/commit-activity)
[![Open issues](https://img.shields.io/github/issues/DoctorLai/doctorlai.github.io)](https://github.com/DoctorLai/doctorlai.github.io/issues)
[![Open pull requests](https://img.shields.io/github/issues-pr/DoctorLai/doctorlai.github.io)](https://github.com/DoctorLai/doctorlai.github.io/pulls)
[![Repository size](https://img.shields.io/github/repo-size/DoctorLai/doctorlai.github.io)](https://github.com/DoctorLai/doctorlai.github.io)
[![Top language](https://img.shields.io/github/languages/top/DoctorLai/doctorlai.github.io)](https://github.com/DoctorLai/doctorlai.github.io)

</details>

<!-- /badges -->

This repository builds [Zhihua Lai's website](https://doctorlai.github.io/) with
[Astro](https://astro.build/) and TypeScript. GitHub Pages serves the generated HTML, images,
feeds and PDF. There is no application server or database to run.

The site includes a portfolio, [blog](https://doctorlai.github.io/posts/),
[programming lessons](https://doctorlai.github.io/teaching-kids) and
[image gallery](https://doctorlai.github.io/images/), with a
[search page](https://doctorlai.github.io/search) for all of them. The CV lives in `resume.md`
and is available as [HTML](https://doctorlai.github.io/hello) and
[PDF](https://doctorlai.github.io/hello.pdf).
This README also serves as the [site documentation](https://doctorlai.github.io/docs).

[Ask DeepWiki](https://deepwiki.com/DoctorLai/doctorlai.github.io) about this repository.

## Run locally

Use Node.js 22.23.4 or later in the 22.x line and npm. The `.nvmrc` file selects Node 22.
For other supported versions, see `engines` in `package.json`.

```sh
git clone https://github.com/DoctorLai/doctorlai.github.io.git
cd doctorlai.github.io
nvm install
npm ci
npm run dev
```

Skip `nvm install` if you already have a supported Node.js version. Open `http://localhost:4321`.
The development server reloads on edits and shows draft posts and images. It does not generate the CV PDF
or the search index.

## Build and preview

The build uses Playwright's headless Chromium to print the CV. Install it once after `npm ci`
and again whenever `playwright-core` changes:

```sh
npx playwright-core install --only-shell chromium
```

On a fresh Debian or Ubuntu machine, use `npx playwright-core install --with-deps --only-shell chromium`
instead to install the required system libraries and fonts as well.

Stop the development server before starting the preview on the same port:

```sh
npm run build
npm start
```

`npm run build` runs `astro check` and generates the static site in `dist/`. `npm start` serves
that build at `http://localhost:4321`. Check `/search` and `/hello.pdf` here, or open
`dist/hello.pdf` directly. Rebuild after editing the source. Don't edit `dist/` by hand.

## Tests and checks

Run `npm run check` before opening a pull request. It runs Prettier, ESLint, the type check,
the production build and Vitest with coverage. For a smaller check, use one of these commands:

| Command                             | What it checks                                            |
| ----------------------------------- | --------------------------------------------------------- |
| `npm run test:unit`                 | Unit tests in `tests/unit/`, without a build              |
| `npm run test:watch`                | Unit tests in watch mode                                  |
| `npm test`                          | A fresh build, then all unit and built-site tests         |
| `npm test -- tests/site/cv.test.ts` | A fresh build, then just the CV and PDF tests             |
| `npm run coverage`                  | A fresh build and all tests with coverage thresholds      |
| `npm run typecheck`                 | Astro and TypeScript diagnostics, without building        |
| `npm run lint`                      | ESLint checks; use `npm run lint:fix` for automatic fixes |
| `npm run format:check`              | Prettier checks; use `npm run format` to format files     |

The site tests in `tests/site/` check the output as GitHub Pages serves it, including links,
section anchors, the CV, search, post and image listings, RSS and sitemaps. Coverage must reach 80%
for statements, branches, functions and lines in `src/lib/`, excluding `content.ts`, which
depends on Astro's content collections.

## Where to make changes

| To change                         | Edit                                                                               |
| --------------------------------- | ---------------------------------------------------------------------------------- |
| CV text and PDF layout            | `resume.md` for the text; `cvPdfSettings` in `src/data/site.ts` for print settings |
| Portfolio and navigation          | `src/data/profile.ts`, `src/data/chinese.ts` and the collections in `src/content/` |
| Projects and publications         | `src/content/projects.yaml` and `src/content/publications.yaml`                    |
| Posts and lessons                 | `src/content/posts/` and `src/content/posts/teaching-kids/`                        |
| Gallery images and captions       | `src/content/images/`                                                              |
| Routes and shared UI              | `src/pages/`, `src/layouts/`, `src/components/` and `src/styles/global.css`        |
| Files copied without processing   | `public/`                                                                          |
| This guide and the change history | `README.md` for `/docs` and `CHANGELOG.md` for `/changes`                          |

To write a post, copy `src/content/posts/_template.md` to a file such as
`src/content/posts/2027/my-post.md`. This gives it the URL `/posts/2027/my-post`. Set `draft: true`
to preview it locally without publishing it. Files committed to this public repository are still
public, including drafts.

Google AdSense is on. In `src/data/site.ts`, set `adsense.enabled` to `false` to turn it off everywhere.
The default `whitelist: ['/posts/*', '/docs/*']` covers [posts](https://doctorlai.github.io/posts/),
[documentation](https://doctorlai.github.io/docs) and all pages under both paths. The default
`blacklist: ['/posts/', '/posts/page/*', '/posts/tags/*']` leaves out the lists of posts and tag
pages, and always wins over the whitelist.
An empty or omitted whitelist allows all eligible pages.
If you change these settings, update the [privacy policy](https://doctorlai.github.io/privacy) and check your AdSense consent message.

See the [developer guide](https://github.com/DoctorLai/doctorlai.github.io/blob/main/DEVELOPMENT.md)
for the content schemas, PDF settings, image and lesson links, comments, advertising and sitemaps.

## Deployment

The [Pages workflow](https://github.com/DoctorLai/doctorlai.github.io/blob/main/.github/workflows/pages.yml)
checks pull requests and attaches the generated CV PDF for review. A successful build on `main`
deploys `dist/` to GitHub Pages. A weekly rebuild keeps date-sensitive content up to date.
For a fork, choose **GitHub Actions** as the Pages source. Before publishing, review the site origin
and integrations in `src/data/site.ts`, and replace this site's Google tag in `public/ga.js`.

See [Contributing](https://github.com/DoctorLai/doctorlai.github.io/blob/main/CONTRIBUTING.md)
and the [changelog](https://doctorlai.github.io/changes). The site software is under the
[MIT licence](https://github.com/DoctorLai/doctorlai.github.io/blob/main/LICENSE).
Third-party content retains its original rights.
