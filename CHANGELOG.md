# Changelog

Notable changes to [doctorlai.github.io](https://doctorlai.github.io). The site is deployed from `main` whenever a pull request is merged, so changes are listed by date instead of by version. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

### Added

- The Picture Cutter post, with a locally hosted screenshot shared with the image gallery and links to the English and Chinese originals.
- Seven redacted degree certificates and transcript scans in the gallery, linked from their degrees on the Education page.
- Dates, research group, and a link to the host university for the 2009 Marie Curie Fellowship.
- Pages of 20 items for the post archive, each tag's posts, the tag list and the image gallery. The first page keeps its URL, and `itemsPerPage` in `src/data/site.ts` sets the page sizes.
- A PDF of the CV at [/hello/pdf](https://doctorlai.github.io/hello/pdf), linked from the footer of every page and printed from `/hello` on every build. Pull request checks attach the printed PDF.
- A post on five and a half years at Microsoft and my first anniversary crystal, with the photo shared with the image gallery and links to the English and Chinese originals.
- LeetCode, LeetCode China and Codeforces profile links on the homepage, with the daily problem-solving streak since 2 March 2019.
- A short account of the Microsoft service awards dinner at Gonville & Caius, with the illustrated selfie, printed menu and all three courses shared with the image gallery.
- A short post on Apple's “goto fail” bug and CI checks for similar mistakes, with a C example and an illustration shared with the gallery.
- The footer links to [the changelog](https://doctorlai.github.io/changes) and places the Source link immediately before CV (PDF).

### Fixed

- Portfolio summaries and the CV now distinguish 34 Microsoft exam records from 33 distinct credentials. Both exams for the shared credential remain listed.
- Production builds omit draft-only media as well as draft pages. Unknown content fields, reserved index filenames, and duplicate post or gallery URLs now fail the build.

## 2026-12-11

### Added

- A post on blogging as AdSense earnings decline, with the earnings chart and links to the English and Chinese articles.
- The UK driving licence on the homepage and a link to the teaching page alongside the YouTube playlist in the CV.
- An ORCID profile link on the homepage, publications page and CV.
- Direct Chrome Web Store links for all seven listed extensions on the home and projects pages.
- An English translation of the NOIP 2002 certificate and the 1999 Zu Chongzhi Cup mathematics award, with both scans in the image gallery.
- A link to the original publication list on SteakOvercooked and an MIT licence for the site software.
- A privacy policy at [/privacy](https://doctorlai.github.io/privacy), linked from the footer of every page. It covers GitHub Pages hosting and Google AdSense.
- `npm run format`, `npm run lint`, `npm run coverage` (with 80% thresholds) and `npm run check`, which runs them all together with the build and the tests. CI runs `npm run check` and posts a coverage report on every pull request.
- Dependabot updates for npm packages and GitHub Actions.
- A security policy, contributing and support guides, a code of conduct, and pull request and issue templates.
- A link from the BSc final project, Chinese Chess, to its download page (#6).

### Changed

- The LeetCode post now includes the longest daily streak screenshot.
- The code is formatted with Prettier. Content files (the CV and the other root pages, posts and data) are left exactly as written.

### Removed

- The Software section and its two entries from the publications page.

## 2026-12-10

### Added

- Live demo links for the Steem Cloudflare proxy and the Steem load balancer (#3).
- The post "2,840 Days of LeetCode: Why Problem-Solving Skills Still Matter in the Age of AI".
- Google AdSense on every page except the 404 page, switchable in `src/data/site.ts`.

### Changed

- Rebuilt the site with Astro (#2): a portfolio home page with experience, education, publications, projects and certifications pages, the CV moved unchanged to [/hello](https://doctorlai.github.io/hello), Markdown posts (in folders of any depth, with tags and an RSS feed) and an image gallery. GitHub Actions builds and tests every pull request and deploys `main` to GitHub Pages.
- Wording fixes in the LeetCode post (#4, #5).

### Fixed

- The certification table on the Chinese page and typos on the notes page.

## Before 2026-12-10

The site was the Jekyll rendering of `README.md` (the CV), with the notes, Chinese and certification pages. Its history is in the commit log.
