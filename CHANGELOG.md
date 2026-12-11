# Changelog

Notable changes to [doctorlai.github.io](https://doctorlai.github.io). The site is deployed from `main` whenever a pull request is merged, so changes are listed by date instead of by version. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## 2026-12-11

### Added

- A privacy policy at [/privacy](https://doctorlai.github.io/privacy), linked from the footer of every page. It covers GitHub Pages hosting and Google AdSense.
- `npm run format`, `npm run lint`, `npm run coverage` (with 80% thresholds) and `npm run check`, which runs them all together with the build and the tests. CI runs `npm run check` and posts a coverage report on every pull request.
- Dependabot updates for npm packages and GitHub Actions.
- A security policy, contributing and support guides, a code of conduct, and pull request and issue templates.
- A link from the BSc final project, Chinese Chess, to its download page (#6).

### Changed

- The code is formatted with Prettier. Content files (the CV and the other root pages, posts and data) are left exactly as written.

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
