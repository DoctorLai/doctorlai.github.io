# Developing doctorlai.github.io

The site is a static [Astro](https://astro.build) site, published to GitHub Pages by
[`.github/workflows/pages.yml`](.github/workflows/pages.yml). `README.md` is the CV itself: the
file is published as-is at `/hello`, so the developer notes live here.

## Pages

| URL                                                             | Source                                                   |
| --------------------------------------------------------------- | -------------------------------------------------------- |
| `/`                                                             | `src/pages/index.astro` (portfolio home)                 |
| `/hello`                                                        | `README.md` (the CV, rendered as on the old Jekyll site) |
| `/experiences`                                                  | `src/content/experiences/*.md`                           |
| `/education`                                                    | `src/content/education.yaml`                             |
| `/publication`                                                  | `src/content/publications.yaml`                          |
| `/projects`                                                     | `src/content/projects.yaml`                              |
| `/certifications`                                               | `microsoft-certifications.md` (parsed table)             |
| `/posts/`, `/posts/<slug>`, `/posts/tags/`, `/posts/tags/<tag>` | `src/content/posts/*.md`                                 |
| `/images/`, `/images/<slug>`                                    | `src/content/images/*.md` and the images next to them    |
| `/microsoft-certifications`, `/notes`, `/ch`                    | `microsoft-certifications.md`, `notes.md`, `ch.md`       |
| `/rss.xml`, `/sitemap-index.xml`, `/robots.txt`, `/ads.txt`     | generated, or copied from `public/`                      |

The old URLs keep working with and without `.html` (e.g. `/notes` and `/notes.html`), and
`/experience` and `/publications` redirect to `/experiences` and `/publication`.

## Commands

Requires Node.js 22.12 or newer (`engines` in `package.json`); `.nvmrc` selects Node.js 22 for nvm
and CI.

| Command             | What it does                                                      |
| ------------------- | ----------------------------------------------------------------- |
| `npm install`       | Install dependencies                                              |
| `npm run dev`       | Live-reloading dev server at http://localhost:4321 (shows drafts) |
| `npm run build`     | Type-check and build the static site into `dist/`                 |
| `npm start`         | Serve the built `dist/` at http://localhost:4321                  |
| `npm test`          | Build, then run the unit tests and the checks on the built site   |
| `npm run test:unit` | Unit tests only (no build)                                        |

The site tests check every page in `dist/` the way GitHub Pages serves it: internal links and
`#anchors` resolve (without relying on redirects), the CV keeps every heading and link of
`README.md`, every project, publication, certification, post and image is published, the RSS feed
only links to existing pages, and each page has one `h1`, a title, a description and a canonical
URL listed in the sitemap.

## Editing content

Front matter and YAML are validated when the site builds, so a typo fails `npm run build` with a
message naming the file.

- **CV** – edit `README.md`. Single-line paragraphs containing `|` (the headline and contact
  lines) are shown as table rows, exactly as Jekyll did.
- **Certifications** – add a row to the table in `microsoft-certifications.md`; `/certifications`
  and the counts on the home page update automatically. The certification count and list in
  `README.md` and the table in `ch.md` are separate copies: update them by hand.
- **Experience** – one file per role in `src/content/experiences/`. Front matter: `company`,
  `role`, `location`, `start` (`'YYYY-MM'`) and `summary` (one line, for the home page), plus
  optional `companyUrl`, `team`, `teamUrl`, `tech` (technical areas) and `end` (leave it out for
  the current role). The body holds the highlights.
- **Education** – `src/content/education.yaml`, shown in file order (most recent first).
- **Publications** – `src/content/publications.yaml`, grouped by `type` on the page. Each entry
  needs a unique `id` (its `#anchor` on `/publication`); set `selected: true` to feature it on the
  home page.
- **Projects & links** – `src/content/projects.yaml`, grouped by `category` (`web`, `extensions`,
  `steem`, `tools`; see `projectCategories` in `src/data/profile.ts`) and shown in file order.
- **Profile** (headline, contact links, skills, awards, navigation) – `src/data/profile.ts`.

### Posts

Copy `src/content/posts/_template.md` to `src/content/posts/<slug>.md`; it is published at
`/posts/<slug>` and listed on `/posts/` and in the RSS feed. Posts are sorted by `date`, newest
first, with links to the newer and older post at the bottom of each post. Each tag gets a page at
`/posts/tags/<tag>`; symbols are spelled out in the URL so that `C`, `C++` and `C#` become `c`,
`c-plus-plus` and `c-sharp`. Set `draft: true` to preview a post with `npm run dev` without
publishing it. Images used in a post can sit next to it (`![Alt](./image.png)`) and are optimised
during the build.

### Images

Copy `src/content/images/_template.md` to `src/content/images/<slug>.md`, put the image next to
it and point `image:` at it. The image is published at `/images/<slug>` and in the gallery at
`/images/`, with resized copies generated automatically.

Files whose name starts with `_` are ignored, and the Posts and Images links only appear in the
navigation once there is something published.

## Deployment

Every push to `main` runs `npm ci` and `npm test` (which builds the site) and deploys `dist/` to
GitHub Pages; pull requests are built and tested without deploying. The repository's Pages source
must be set to **GitHub Actions** (Settings → Pages).

## Notes

- `astro` is pinned to `7.3.8`, the newest release that runs on Node.js 22.20; Astro 7.4+ needs
  Node.js 22.23.4 or newer. `@astrojs/markdown-satteri` (used to configure Markdown in
  `astro.config.mjs`) is pinned to `0.4.3`, the version that Astro release depends on. Upgrade
  Node.js first, then upgrade Astro and the `@astrojs/*` packages together, e.g. with
  `npx @astrojs/upgrade`.
- Astro 7 renders Markdown with Sätteri, so Markdown plugins go in
  `satteri({ hastPlugins, mdastPlugins })` in `astro.config.mjs`. The older
  `markdown.remarkPlugins`/`rehypePlugins` options only work with the `unified()` processor from
  `@astrojs/markdown-remark`, which this site does not use.
- Pages are built with `build.format: 'preserve'`: `src/pages/hello.astro` becomes `hello.html`
  (served at `/hello`), while `src/pages/posts/index.astro` becomes `posts/index.html` (served at
  `/posts/`). Link to section indexes with the trailing slash.
