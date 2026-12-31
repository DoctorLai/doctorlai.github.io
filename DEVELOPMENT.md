# Developing doctorlai.github.io

The site is a static [Astro](https://astro.build) site, published to GitHub Pages by
[`.github/workflows/pages.yml`](.github/workflows/pages.yml). [README.md](README.md) is the
project guide on GitHub and at `/docs`. [resume.md](resume.md) is the CV at `/hello`.
Use absolute links to the site or GitHub in the README so they work in both places. Keep its badges
between the `badges` comments: `/docs` leaves them out, so browsers don't request them from shields.io.

The site software is released under the [MIT License](LICENSE). Third-party material, including
the certificates shown in the gallery, retains its original rights.

## Pages

| URL                                                             | Source                                                   |
| --------------------------------------------------------------- | -------------------------------------------------------- |
| `/`                                                             | `src/pages/index.astro` (portfolio home)                 |
| `/docs`                                                         | `README.md` (the repository guide)                       |
| `/hello`                                                        | `resume.md` (the CV, rendered as on the old Jekyll site) |
| `/hello.pdf`, `/hello/pdf`                                      | `src/integrations/cv-pdf.ts` (see [CV PDF](#cv-pdf))     |
| `/experiences`                                                  | `src/content/experiences/**/*.md`                        |
| `/education`                                                    | `src/content/education.yaml`                             |
| `/publication`                                                  | `src/content/publications.yaml`                          |
| `/projects`                                                     | `src/content/projects.yaml`                              |
| `/certifications`                                               | `microsoft-certifications.md` and `src/data/profile.ts`  |
| `/cpd`                                                          | `src/content/cpd.yaml` and the certification sources     |
| `/teaching-kids`                                                | `src/content/posts/teaching-kids/*.md`                   |
| `/posts/`, `/posts/<slug>`, `/posts/tags/`, `/posts/tags/<tag>` | `src/content/posts/**/*.md`                              |
| `/images/`, `/images/<slug>`                                    | `src/content/images/**/*.md` and the images next to them |
| `/microsoft-certifications`, `/notes`                           | `microsoft-certifications.md`, `notes.md`                |
| `/ch`                                                           | `src/pages/ch.astro`, `ch.md` and shared portfolio data  |
| `/search`                                                       | `src/pages/search.astro` (see [Search](#search))         |
| `/changes`                                                      | `CHANGELOG.md`                                           |
| `/privacy`                                                      | `PRIVACY.md` (linked from the footer of every page)      |
| `/ga.js`                                                        | `public/ga.js` (Google Analytics, see below)             |
| `/google45f1879d899dba0e.html`                                  | `public/` (verifies the site in Google Search Console)   |
| `/sitemap.xml`                                                  | `src/pages/sitemap.xml.ts` (index of all sitemaps)       |
| `/sitemap-posts.xml`                                            | `src/pages/sitemap-posts.xml.ts` (published posts only)  |
| `/robots.txt`                                                   | `src/pages/robots.txt.ts`                                |
| `/rss.xml`, `/sitemap-index.xml`, `/ads.txt`                    | generated, or copied from `public/`                      |

The old URLs keep working with and without `.html` (e.g. `/notes` and `/notes.html`), and
`/experience` and `/publications` redirect to `/experiences` and `/publication`.
`/hello/pdf` is an HTML redirect to `/hello.pdf`, which the build prints from `/hello`. The
footer links directly to the PDF. GitHub Pages serves files without an extension as downloads,
so the PDF itself needs the `.pdf` name.

The post, image and tag listings are split into pages. `itemsPerPage` in
[`src/data/site.ts`](src/data/site.ts) sets each page size (a positive integer, `20` by default):
`posts` for `/posts/` and `/posts/tags/<tag>`, `images` for `/images/`, and `tags` for
`/posts/tags/`. The post archive previews the first page of tags, most used first, and links to
the full tag index. Page one keeps its URL; later pages add `page/2`, `page/3` and so on (e.g.
`/posts/page/2/` and `/posts/tags/trees/page/2`).

## Commands

Use Node.js 22.23.4 or later in the 22.x line (`.nvmrc` selects 22 for nvm and CI).
The tools also support 24.16 or later in the 24.x line, and 26.3 or newer; see `engines` in `package.json`.

The build prints the CV with Playwright's headless Chromium. Install it once, and again after
`playwright-core` is updated, with `npx playwright-core install --only-shell chromium`. On Debian
or Ubuntu, add `--with-deps` to install the system libraries and an emoji font. `npm run dev`
serves the HTML CV but not the generated PDF or the search index. To check `/hello/pdf` or `/search`
locally, run `npm run build` and then `npm start`. Pull request checks upload the printed PDF as the
`hello.pdf` artifact.

| Command             | What it does                                                                          |
| ------------------- | ------------------------------------------------------------------------------------- |
| `npm ci`            | Install the exact dependencies from `package-lock.json`                               |
| `npm run dev`       | Live-reloading dev server at http://localhost:4321 (shows drafts)                     |
| `npm run build`     | Type-check (`astro check`) and build the static site into `dist/`                     |
| `npm start`         | Serve the built `dist/` at http://localhost:4321                                      |
| `npm test`          | Build, then run the unit tests and the checks on the built site                       |
| `npm run test:unit` | Unit tests only (no build); `npm run test:watch` re-runs them on every change         |
| `npm run coverage`  | Build, run all the tests and check that coverage of `src/lib/` is at least 80%        |
| `npm run lint`      | Run ESLint on `.ts`, `.js`, `.mjs` and `.astro`; `npm run lint:fix` fixes what it can |
| `npm run format`    | Format the code with Prettier; `npm run format:check` only reports                    |
| `npm run typecheck` | Type-check without building                                                           |
| `npm run check`     | CI checks: `format:check`, `lint` and `coverage` (includes build and tests)           |

Prettier skips the four legacy Markdown pages, including `resume.md`, and `src/content/`
(see [`.prettierignore`](.prettierignore)). It checks `README.md`, `CHANGELOG.md` and
`PRIVACY.md`. Coverage is measured on `src/lib/`, except `content.ts`,
which needs Astro's `astro:content` module. The site tests check the built pages. CI posts the
coverage report as a pull request comment when permissions allow.

The site tests check every page in `dist/` the way GitHub Pages serves it: internal links and
`#anchors` resolve (without relying on redirects), the CV keeps every heading and link of
`resume.md`, every project, publication, certification, CPD event, post and image is published, the RSS feed
only links to existing pages, and each content page has one `h1`, a title, a description, keywords and a
canonical URL. The site-wide sitemap omits redirects and the 404 page.

## Languages and page metadata

The English profile (`/`) and Chinese profile (`/ch`) link to each other and declare both URLs
with `hreflang`. Open `/ch` to see the Chinese text in View Source. Translating `/` in the browser
changes the displayed text, not the HTML that GitHub Pages serves.

Edit [ch.md](ch.md) for the Chinese account of education, teaching, awards and community work.
The [Chinese profile](src/pages/ch.astro) reads work dates, publications, project links, credentials
and the lesson count from the same sources as the English site. Add Chinese labels and summaries in
[`src/data/chinese.ts`](src/data/chinese.ts) by navigation path, role ID, project ID or exam code.
New entries still appear in English until translated.

`BaseLayout` writes the description and keywords into the HTML at build time. Keywords combine
the author's name with the page's `keywords` list, or its title if the list is empty or omitted.
Posts use their `tags`. Bilingual lessons also include `lesson.titleZh` in the description and
keywords on the post page.

For browsers without Chinese fonts, the site's sans-serif stack falls back to
`public/fonts/teaching-zh.woff2`, a regular-weight subset of
[Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) under the
[SIL Open Font License](public/fonts/OFL.txt). When adding Chinese characters, include the
characters and punctuation from the built pages, including navigation, post credits,
lesson titles and the Chinese profile. Use FontTools (`pyftsubset` and
`fonttools varLib.instancer` with `wght=400`). This is not a build dependency.

## Editing content

Unknown front matter and YAML fields fail the build, including a misspelling of an optional field
such as `draf`. The build also checks the source filenames and resolved URLs of posts and images
before Astro adds them to its collections.

- **CV** – edit `resume.md`. Single-line paragraphs containing `|` (the headline and contact
  lines) are shown as table rows, exactly as Jekyll did. Adjust the [PDF layout](#cv-pdf) separately.
- **Certifications** – add one row per exam code in `microsoft-certifications.md`, using the name shown
  on Microsoft Learn. The homepage and `/certifications` count each exam code once, so AI-900 and
  AI-901 count separately even though they share a credential URL. Update the total and selected credentials in
  `resume.md` by hand. The exam table on `/ch` uses the same records as `/certifications`;
  add the Chinese name to `certificationNamesZh`. Certifications from other issuers, such as AMD, are
  `otherCertifications` in `src/data/profile.ts`, newest first, with `earned` as the `YYYY-MM-DD`
  issue date and an optional `post` to link from the card. The site lists them and their issuers
  from there; add them to `resume.md` and `notes.md` by hand. When Microsoft announces that an exam
  will retire (see its
  [exam retirement page](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams)),
  add the exam code and date to `src/content/certification-retirements.yaml`. `/certifications`
  labels the exam Retiring until that date and Retired from then on.
- **Continuous Professional Development** – `/cpd` lists every certification pass automatically,
  from both of those sources. To record renewals, add the exam code as an `id` in
  `src/content/cpd.yaml` (once per exam) with all its `renewals` as `YYYY-MM-DD` dates. For other
  learning events, use a unique `id`, `date` and `title`. Events are grouped by year, newest
  first.
- **Experience** – one file per role in `src/content/experiences/`. Front matter: `company`,
  `role`, `location`, `start` (`'YYYY-MM'` or `'YYYY-MM-DD'`) and `summary` (one line for the home
  page), plus optional `companyUrl`, `team`, `teamUrl`, `tech` (technical areas) and `end`
  (`'YYYY-MM'`). Without `end`, the first build on or after the start date (UTC) shows “Present”
  and lists the employer in the homepage's structured data. The body holds the highlights.
  Keep `resume.md` and `notes.md` in sync by hand.
- **Education** – `src/content/education.yaml`, shown in file order (most recent first). A degree's
  optional `documents` list links to published gallery entries by ID (e.g. `education/phd-certificate`).
  `/education` uses their gallery titles and keeps the documents in the order listed.
- **Publications** – `src/content/publications.yaml`, grouped by `type` on the page. Each entry
  needs a unique `id` (its `#anchor` on `/publication`); set `selected: true` to feature it on the
  home page.
- **Projects & links** – `src/content/projects.yaml`, grouped by `category` (`web`, `extensions`,
  `steem`, `tools`; see `projectCategories` in `src/data/profile.ts`) and shown in file order.
  `url` is the main link (usually the repository); `demo` adds a "Live demo" link, and can also
  be a list of URLs, which are then labelled by host name. `tutorial` and `docs` add a "Tutorial" or
  "Docs" link: use the one that fits the page, and keep `demo` for something visitors can try. For a
  published Chrome extension, set `chromeWebStore` to its listing URL to show a separate link on the
  home, projects and Chinese pages. For an npm package, set `npm` to its page on `www.npmjs.com`.
- **Profile** (headline, contact links, skills, awards, teaching and problem-solving links,
  navigation) – `src/data/profile.ts`.
- **Post comments** – set `comments.provider` in [`src/data/site.ts`](src/data/site.ts) and rebuild.
  Only individual published posts (including lessons) load the widget, after the newer/older links.
  The default, `giscus`, uses `comments.giscus` to match the post's URL path to a GitHub
  Discussion in General. Keep the post's `slug` stable to preserve its discussion.
  Set the provider to `none` to omit the widget, or `disqus` and set `comments.disqusShortname`
  to the registered shortname, not the full domain. Switching providers does not migrate comments.
  Review [the privacy policy](PRIVACY.md) before changing providers.
- **Ads** – configure [AdSense](#adsense) in `src/data/site.ts`. Ads are on for posts and `/docs`.
- **Analytics** – every page loads [`public/ga.js`](public/ga.js), which loads the Google tag
  `GTM-NXB4B4HT` (Google Analytics). It skips pages served over plain HTTP, so `npm run dev` and
  `npm start` are not counted. Other sites can load the same tag with
  `<script async src="https://doctorlai.github.io/ga.js"></script>`. UK law allows analytics
  cookies without consent only if they are used solely for statistics that help improve the site
  and visitors can opt out, so keep Google signals, links to Google Ads and Google's data sharing
  settings off in Google Analytics, and keep [the privacy policy](PRIVACY.md) up to date. In the
  EEA, analytics cookies generally need consent first; a consent banner can be added in Google Tag
  Manager without changing this repository.

### AdSense

Edit `adsense` in [`src/data/site.ts`](src/data/site.ts) and rebuild. With `enabled: false`,
no page loads AdSense. With `enabled: true`, an empty or omitted `whitelist` allows all eligible
pages. A non-empty whitelist restricts ads to matching pages. A `blacklist` match always wins.
Omitting `blacklist` is the same as setting it to `[]`.

Use case-sensitive site paths, not full URLs, queries or fragments. `/posts`, `/posts/` and
`/posts/index.html` match the same page. End a path with `/*` to match that page and everything
below it. The first row shows the current settings.

| `whitelist`               | `blacklist`                                     | Eligible pages when enabled                                                    |
| ------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------ |
| `['/posts/*', '/docs/*']` | `['/posts/', '/posts/page/*', '/posts/tags/*']` | Every post, including lessons, and `/docs`, but no lists of posts or tag pages |
| `['/posts/']`             | `[]`                                            | Only the first posts archive page                                              |
| `[]`                      | `['/hello', '/privacy']`                        | All eligible pages except the CV and privacy policy                            |

The 404 page, redirects and an empty posts archive never load AdSense. The tests check the
generated pages and verify that `public/ads.txt` lists the configured publisher ID when enabled.

[The privacy policy](PRIVACY.md) says which pages show ads, so update it with any change here.
Before serving ads in the EEA, UK or Switzerland, publish a European regulations message under
**Privacy & messaging** in AdSense.
Check on the live site that visitors can decline and withdraw consent using Google's
[Privacy and cookie settings link](https://support.google.com/adsense/answer/10959060).
The static build cannot check the AdSense account settings.

### CV PDF

Edit `cvPdfSettings` in [`src/data/site.ts`](src/data/site.ts), run `npm run build` and open
`dist/hello.pdf`. The settings apply only to the generated PDF. They don't change `/hello` or
the browser's print dialogue. GitHub Pages serves a static file, so URL parameters won't change it.

| Setting               | Default           | Effect                                                                   |
| --------------------- | ----------------- | ------------------------------------------------------------------------ |
| `format`, `landscape` | `'A4'`, `false`   | Paper size (A0 to A6, Letter, Legal, Tabloid or Ledger) and orientation. |
| `marginsMm`           | `12` on each side | Set `top`, `right`, `bottom` and `left` separately in millimetres.       |
| `scalePercent`        | `100`             | Scale all content from 10% to 200%, leaving the paper margins unchanged. |
| `fontSizePt`          | `12`              | Body text size in points before scaling. Headings scale with it.         |
| `lineHeight`          | `1`               | Body line spacing as a multiple of the font size. `1` is single spacing. |
| `blockGapPt`          | `12`              | Space after headings, paragraphs, lists and tables.                      |
| `listItemGapPt`       | `3`               | Space between consecutive list items.                                    |
| `sectionGapPt`        | `18`              | Space before headings and on either side of horizontal rules.            |
| `printBackground`     | `true`            | Include background colours and images.                                   |

Use a positive font size, a line height of at least `1` and non-negative margins and gaps.
With the December 2026 CV, the single-spaced layout above produced six A4 pages locally.
Changing only `lineHeight` to `1.4` gave seven pages and `1.5` gave eight. For five pages
at 100% scale, replace the settings block with:

```ts
export const cvPdfSettings = {
  format: 'A4',
  landscape: false,
  printBackground: true,
  scalePercent: 100,
  marginsMm: { top: 10, right: 10, bottom: 10, left: 10 },
  fontSizePt: 10.5,
  lineHeight: 1.25,
  blockGapPt: 6,
  listItemGapPt: 1,
  sectionGapPt: 9,
} as const;
```

Page breaks depend on the text and installed fonts. Check the PDF after each change.

### Search

After each build, [`src/integrations/search-index.ts`](src/integrations/search-index.ts) uses
[Pagefind](https://pagefind.app/) to write an index of the pages to `dist/pagefind/`. On `/search`,
the browser downloads the parts of the index it needs from this site and searches them locally.
New posts, lessons and images are included automatically.

To leave a page out, add it to `searchBlacklist` in [`src/data/site.ts`](src/data/site.ts), using the
same path rules as [AdSense](#adsense). The changelog and the lists of posts, tags and images are left
out because they repeat what other pages say. To exclude repeated text from the index and excerpts,
add its CSS selector to `excludeSelectors` in the integration. Pagefind still searches metadata
such as page titles and post tags.

Pagefind can match word prefixes. To find a phrase anywhere in a Chinese title,
[`src/lib/search.ts`](src/lib/search.ts) separates Chinese characters in the index and in queries,
then removes the added spaces in the results.

### Posts

Copy `src/content/posts/_template.md` to a new `.md` file under `src/content/posts/`. Posts can
be organised in folders of any depth, and the path becomes the URL: `hello-world.md` is published
at `/posts/hello-world` and `2027/01/new-year.md` at `/posts/2027/01/new-year` (folder and file
names are lower-cased, and spaces become hyphens). Moving a file changes its URL, so to reorganise
without breaking links, set `slug:` in the front matter (e.g. `slug: 2027/new-year`). That value
is then used as the URL instead of the path.

Every published post is listed under `/posts/` (grouped by year, with links to jump between years)
and in the RSS feed, and gets links to the newer and older post at its bottom. Posts are sorted by
`date`, not by folder. A post can have up to six tags. Each tag gets a page at `/posts/tags/<tag>`;
symbols are spelled out in the URL so that `C`, `C++` and `C#` become `c`, `c-plus-plus` and
`c-sharp`. Set `draft: true` to preview a post with `npm run dev` without publishing it. Add each
post image to the [gallery](#images) before publishing. Link one to three relevant posts in the text.

No post or gallery source file may be named `index.md`, even with a `slug:` override. The resolved
entry ID must not end in an `index` segment or be a page path such as `page/2`, post IDs must not
be `tags` or start with `tags/`, and no tag may resolve to `index`. Within a collection, two files
must not resolve to the same ID, whether it comes from their names or explicit `slug:` fields.

### Teaching Kids Programming

Each lesson is a regular post in `src/content/posts/teaching-kids/`. Copy
[Day 1](src/content/posts/teaching-kids/day-001-recursion-in-five-minutes.md) and set
`slug: teaching-kids-day-<number>-<title>` so the public URL stays directly under `/posts/`.
Use the English video title and recording date. Put `Teaching Kids Programming` first in `tags`,
then the main topic and up to four more specific tags. The main topics populate the topic menu.
Write the lesson notes in the body and use `updated` for later revisions.

The public index links to the [English table](https://zhihua-lai.com/teaching/). For both titles,
use the [bilingual table](https://zhihua-lai.com/teaching/ch/) and select only rows labelled
**教娃编程**. The `lesson` fields are the day number, `titleZh`, duration in `seconds`,
the 11-character `youtube` video ID, and the `bilibili` and `helloacm` URLs. Include `xigua`,
`weibo`, `facebook`, `justyy` and `leetcode` URLs when listed. If the archive has no LeetCode
problem or links only to an article, use `practice` for a related LeetCode problem.

Set `related` to the days of the one to three most relevant lessons, such as the same problem solved
another way or an idea this one builds on. The post lists them below the notes. The build fails if a
day is repeated, not published or the lesson's own. Add a new lesson to the `related` list of an
older one too, so that readers can find it from there. In the notes, link one or two words or
phrases to lessons or other posts that explain them and are not already in `related`.

The post player, links and `/teaching-kids` index all use this front matter. The build does
not fetch the external archive. The index lists all days on one page and works without
JavaScript; JavaScript adds search by day, title or topic tag and a topic filter.
The latest day taught, which is ahead of the videos, is written by hand in
`src/pages/teaching-kids.astro`.

### Images

Copy `src/content/images/_template.md` to a new `.md` file under `src/content/images/` (folders
work as for posts, and `index.md` is reserved), put the image next to it and point `image:` at it.
It is published at `/images/<path>` and in the gallery at `/images/`, with resized copies
generated automatically. If only the month is known, write `date: 'YYYY-MM'`; the gallery shows
the month and year without adding a day.

Keep one copy of the image beside its gallery entry. Embed that file in the post using a
relative path and link it to its gallery page. For example, from a post in `2026/`:

```md
[![Cut Picture previews six tiles.](../../images/cut-picture-open-source-tools.png)](/images/cut-picture-open-source-tools)
```

In the gallery caption, link back to each post that uses the image. The site tests check
both directions and that the post and gallery page display the same image. The first picture in a
post is also its preview when someone shares the link. Lessons use their video thumbnail instead.

Production builds exclude `draft: true` posts and gallery entries before collecting their images.
Media used by a **published** entry still ships, as does anything in `public/`. Drafts are not
private storage: files committed to a public repository remain public. Redact personal details
in the source image before adding it; the gallery's **Full size** link serves that file.

Files and folders whose name starts with `_` (e.g. `_template.md` or `_drafts/`) are ignored, and
the Posts and Images links only appear in the navigation once there is something published.

### Publishing a post

Add the Markdown file and a [changelog entry](CHANGELOG.md) on a branch and open a pull request.
CI builds the site and runs the tests, so an invalid front matter field, a clashing URL or a broken
internal link shows up as a failed check. After a successful build on `main`, the workflow deploys
the site to GitHub Pages. The post archive, tag listings, search, RSS feed and sitemaps update
automatically.

## Sitemaps

`/sitemap.xml` is an index of this site's sitemaps and those of other GitHub Pages projects on
this domain. `/sitemap-0.xml` lists every page. `/sitemap-posts.xml` lists
each published post's canonical URL and a UTC `<lastmod>` timestamp from
`updated`, falling back to `date`. Set `updated` in the front matter after a substantive edit.
Rebuilding the site alone does not change these timestamps.

`@astrojs/sitemap` also generates `/sitemap-index.xml`, which lists the same files except
`/sitemap-posts.xml`. `/robots.txt` advertises both indexes and each project sitemap.

To add another project's sitemap, check that its URL returns an XML `<urlset>`, not a
homepage, a 404 or a nested `<sitemapindex>`. Add its case-sensitive path (for example,
`'/awesome-steem/sitemap.xml',`) to `projectSitemaps` in [`src/data/site.ts`](src/data/site.ts).
The build adds the URL to both indexes and `/robots.txt` without fetching the
other repository's files. Adding a project link alone does not advertise a sitemap.

## Deployment

On pull requests and pushes to `main`, CI runs `npm ci --engine-strict`, installs Chromium and
runs `npm run check`. Only a successful build of `main` deploys `dist/` to GitHub Pages. A
scheduled run rebuilds `main` every Monday, so date-based content such as the Retiring and
Retired labels on `/certifications` stays current between merges.
Dependabot proposes dependency updates every week (`.github/dependabot.yml`). The repository's Pages source
must be set to **GitHub Actions** (Settings → Pages).

## Notes

- Upgrade `astro` and the `@astrojs/*` packages together, e.g. with `npx @astrojs/upgrade`;
  Dependabot groups them. Two are pinned to the versions that Astro itself uses:
  `@astrojs/markdown-satteri`, which configures Markdown in `astro.config.mjs`, and
  `@astrojs/internal-helpers`, so that the Markdown loader reads front matter the way Astro does
  when deciding whether a file is a draft. If any update needs a newer Node.js, raise `engines` in
  `package.json` and the version in this guide and [CONTRIBUTING.md](CONTRIBUTING.md) too.
- `overrides` in `package.json` gives `svgo`, which Astro installs, newer versions of `css-select`
  and `css-what`, because the ones it asks for have known vulnerabilities. Remove it once `svgo`
  asks for fixed versions.
- Astro 7 renders Markdown with Sätteri, so Markdown plugins go in
  `satteri({ hastPlugins, mdastPlugins })` in `astro.config.mjs`. The older
  `markdown.remarkPlugins`/`rehypePlugins` options only work with the `unified()` processor from
  `@astrojs/markdown-remark`, which this site does not use.
- Pages are built with `build.format: 'preserve'`: `src/pages/hello.astro` becomes `hello.html`
  (served at `/hello`), while the posts index becomes `posts/index.html` (served at `/posts/`).
  Link to section indexes with the trailing slash.
