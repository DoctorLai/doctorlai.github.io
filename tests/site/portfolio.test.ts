import { beforeAll, describe, expect, it } from 'vitest';
import { navigation, profile, siteRepository } from '../../src/data/profile';
import { parseCertificationsMarkdown } from '../../src/lib/certifications';
import { isExternalUrl } from '../../src/lib/paths';
import { assertBuilt, page, readSource, readYaml, SITE } from './dist';

beforeAll(assertBuilt);

interface Project {
  name: string;
  url: string;
  demo?: string | string[];
  tutorial?: string;
  docs?: string;
  npm?: string;
  source?: string;
  chromeWebStore?: string;
}

interface Publication {
  id: string;
  selected?: boolean;
}

const projects = readYaml<Project[]>('src/content/projects.yaml');
const publications = readYaml<Publication[]>('src/content/publications.yaml');

describe('home page', () => {
  it('links to every part of the portfolio and the CV', () => {
    const $ = page('/');
    for (const href of ['/hello', '/experiences', '/education', '/publication', '/projects', '/certifications']) {
      expect($(`main a[href="${href}"]`).length, href).toBeGreaterThan(0);
    }
  });

  it.each(projects)(
    'lists the project links for $name, opening in a new tab',
    ({ url, demo, tutorial, docs, npm, chromeWebStore }) => {
      const item = page('/')(`section[aria-labelledby="projects"] a[href="${url}"]`).closest('li');
      if (tutorial) expect(item.find(`a[href="${tutorial}"]`).text()).toBe('Tutorial');
      if (docs) expect(item.find(`a[href="${docs}"]`).text()).toBe('Docs');
      if (npm) expect(item.find(`a[href="${npm}"]`).text()).toBe('npm package');
      for (const href of [url, demo ?? [], tutorial ?? [], docs ?? [], npm ?? [], chromeWebStore ?? []].flat()) {
        const link = item.find(`a[href="${href}"]`);
        expect(link, href).toHaveLength(1);
        expect(link.attr('target')).toBe('_blank');
        expect(link.attr('rel')).toContain('noopener');
      }
    },
  );

  it('gives every demo, tutorial, docs and npm link a distinct accessible name', () => {
    const $ = page('/');
    const names = $('section[aria-labelledby="projects"]')
      .find('a.demo-link, a.docs-link')
      .map((_, link) => $(link).attr('aria-label'))
      .get();
    expect(names).toHaveLength(
      projects.flatMap(({ demo, tutorial, docs, npm }) => [demo ?? [], tutorial ?? [], docs ?? [], npm ?? []].flat())
        .length,
    );
    expect(new Set(names).size).toBe(names.length);
  });

  it('features the selected publications', () => {
    const $ = page('/');
    const featured = $('.pub')
      .map((_, item) => $(item).attr('id'))
      .get();
    expect(featured.sort()).toEqual(
      publications
        .filter((item) => item.selected)
        .map((item) => item.id)
        .sort(),
    );
  });

  it('counts each Microsoft exam code even when two exams share a credential link', () => {
    const exams = parseCertificationsMarkdown(readSource('microsoft-certifications.md'));
    const count = new Set(exams.map((exam) => exam.code)).size;
    for (const path of ['/', '/certifications']) {
      const $ = page(path);
      const stat = $('.stat').filter((_, item) => $(item).find('span').text() === 'Microsoft certifications');
      expect(stat.find('strong').text(), path).toBe(String(count));
    }
    const total = `${count} Microsoft certifications`;
    const experts = exams.filter((exam) => exam.level === 'Expert').length;
    expect(page('/')('section[aria-labelledby="certifications"] p').text()).toContain(
      `${total} by exam code, including ${experts} at Expert level`,
    );
    expect(page('/certifications')('.page-header p').text()).toContain(total);
    expect(page('/hello')('.markdown-body').text()).toContain(total);
  });

  it('describes the site owner with valid structured data', () => {
    const $ = page('/');
    const person = JSON.parse($('script[type="application/ld+json"]').text());
    expect(person).toMatchObject({ '@context': 'https://schema.org', '@type': 'Person', url: `${SITE}/` });
    expect(person.sameAs.every((url: string) => url.startsWith('https://'))).toBe(true);

    const experience = page('/experiences');
    const current = experience('article.role')
      .filter((_, role) => experience(role).find('.when').text().endsWith('Present'))
      .first();
    expect(person.worksFor?.name).toBe(current.find('.role-org strong').text().trim() || undefined);
  });
});

describe('navigation', () => {
  it('places Source immediately before the CV PDF and links to the docs and changelog in the footer', () => {
    const $ = page('/');
    const source = $(`footer a[href="${siteRepository}"]`);
    expect(source).toHaveLength(1);
    expect(source.text()).toBe('Source');
    expect(source.closest('li').next().find('a').attr('href')).toBe('/hello.pdf');
    expect($('footer a[href="/docs"]').text()).toBe('Docs');
    expect(page('/ch')('footer a[href="/docs"]').text()).toBe('文档');
    expect($('footer a[href="/changes"]').text()).toBe('CHANGES');
  });

  // Posts and Images are only listed once something is published, so they are not checked here.
  it.each(navigation.filter((item) => !item.collection))('links to $label', ({ href }) => {
    const link = page('/')(`.site-nav a[href="${href}"]`);
    expect(link).toHaveLength(1);
    if (isExternalUrl(href)) {
      expect(link.attr('target')).toBe('_blank');
      expect(link.text()).toContain('(opens in a new tab)');
    }
  });
});

describe('/ch', () => {
  const $ = page('/ch');

  it('introduces the author and links to the CV, career history and published lessons', () => {
    expect($('main h1:not(.visually-hidden)').text()).toContain(profile.name);
    expect($('.site-nav').text()).toMatch(/\p{Script=Han}/u);
    for (const href of ['/hello', '/hello.pdf', '/experiences', '/education', '/publication', '/projects', '/cpd']) {
      expect($(`main a[href="${href}"]`).length, href).toBeGreaterThan(0);
    }
    const lessons = page('/teaching-kids')('.lessons > li').length;
    expect($('main a[href="/teaching-kids"] strong').text()).toBe(String(lessons));
  });

  it('includes the project catalog, demos, tutorials, docs and selected publications', () => {
    for (const { url, demo, tutorial, docs, npm, chromeWebStore } of projects) {
      const entry = $(`main a[href="${url}"]`).closest('li');
      for (const href of [url, demo ?? [], tutorial ?? [], docs ?? [], npm ?? [], chromeWebStore ?? []].flat()) {
        expect(entry.find(`a[href="${href}"]`), href).toHaveLength(1);
      }
    }
    for (const { id } of publications.filter((publication) => publication.selected)) {
      expect($(`main a[href="/publication#${id}"]`), id).toHaveLength(1);
    }
  });

  it('keeps the original exam codes, names, credential links and dates, including shared credentials', () => {
    const exams = parseCertificationsMarkdown(readSource('microsoft-certifications.md'));
    expect($('main a[href="#微软证书"] strong').text()).toBe(String(exams.length));
    const rows = $('section[aria-labelledby="微软证书"] tbody tr');
    expect(rows).toHaveLength(exams.length);
    for (const [index, exam] of exams.entries()) {
      const row = rows.eq(index);
      expect(row.text()).toContain(exam.code);
      expect(row.text()).toContain(exam.name);
      expect(row.find(`a[href="${exam.credential.url}"]`).text()).toBe(exam.credential.label);
      expect(row.find('time').attr('datetime')).toBe(exam.earned.toISOString().slice(0, 10));
    }
    for (const { name, url } of profile.otherCertifications) {
      expect($(`main a[href="${url}"]`).text()).toContain(name);
    }
  });
});

describe('/education', () => {
  const degrees = readYaml<{ id: string; documents?: string[] }[]>('src/content/education.yaml');

  it.each(degrees)('links the gallery documents for $id in order, using their titles', ({ id, documents = [] }) => {
    const $ = page('/education');
    const links = $(`[id="${id}"] a[href^="/images/"]`);
    const paths = documents.map((document) => `/images/${document}`);
    expect(links.map((_, link) => $(link).attr('href')).get()).toEqual(paths);
    paths.forEach((path, index) => {
      expect(links.eq(index).text()).toBe(page(path)('h1').text().trim());
    });
  });
});

describe('/projects', () => {
  it.each(projects)(
    'has a card for $name with its links',
    ({ url, demo, tutorial, docs, npm, source, chromeWebStore }) => {
      const card = page('/projects')(`.card h3 a[href="${url}"]`).closest('li');
      for (const href of [
        url,
        demo ?? [],
        tutorial ?? [],
        docs ?? [],
        npm ?? [],
        source ?? [],
        chromeWebStore ?? [],
      ].flat()) {
        expect(card.find(`a[href="${href}"]`), href).toHaveLength(1);
      }
    },
  );
});

describe('/publication', () => {
  it('lists every publication once, with an anchor', () => {
    const $ = page('/publication');
    expect($('.pub')).toHaveLength(publications.length);
    for (const { id } of publications) expect($(`[id="${id}"]`), id).toHaveLength(1);
  });
});

describe('/certifications', () => {
  it('labels the exams Microsoft has retired or will retire, with the date', () => {
    const $ = page('/certifications');
    const retirements = new Map(
      readYaml<{ id: string; date: string }[]>('src/content/certification-retirements.yaml').map(({ id, date }) => [
        id,
        date,
      ]),
    );
    const today = new Date().toISOString().slice(0, 10);
    expect(retirements.size).toBeGreaterThan(0);
    for (const code of retirements.keys()) expect($(`#${code.toLowerCase()}`), code).toHaveLength(1);
    $('section[aria-labelledby="microsoft"] .card').each((_, card) => {
      const code = $(card).attr('id')!.toUpperCase();
      const label = $(card)
        .find('.badge')
        .filter((_, badge) => /^Retir/.test($(badge).text().trim()));
      const date = retirements.get(code);
      if (!date) {
        expect(label, code).toHaveLength(0);
        return;
      }
      expect(label.find('time').attr('datetime'), code).toBe(date);
      expect(label.text().trim().split(/\s/)[0], code).toBe(date <= today ? 'Retired' : 'Retiring');
    });
  });

  it('shows other issuers first, under a heading that names each of them, and links them from the home page', () => {
    const $ = page('/certifications');
    const section = $('main section').first();
    const cards = section.find('.card');
    expect(cards).toHaveLength(profile.otherCertifications.length);
    for (const [index, { issuer, name, earned, url, post }] of profile.otherCertifications.entries()) {
      const card = cards.eq(index);
      expect(section.find('h2').text()).toContain(issuer);
      expect(card.text()).toContain(issuer);
      expect(card.find('h3').text()).toBe(name);
      expect(card.find('time').attr('datetime')).toBe(earned);
      expect(card.find('a').attr('href')).toBe(url);
      expect(page('/')(`section[aria-labelledby="certifications"] a[href="${url}"]`), name).toHaveLength(1);
      if (post) {
        expect(card.find(`a[href="${post}"]`), name).toHaveLength(1);
        expect(page(post)(`.prose a[href="${url}"]`), post).toHaveLength(1);
      }
    }
  });

  it('shows a card for every row of microsoft-certifications.md', () => {
    const $ = page('/certifications');
    const certifications = parseCertificationsMarkdown(readSource('microsoft-certifications.md'));
    const shown = $('section[aria-labelledby="microsoft"] .card');
    expect(shown).toHaveLength(certifications.length);
    for (const { code, credential } of certifications) {
      expect($(`#${code.toLowerCase()} a[href="${credential.url}"]`), code).toHaveLength(1);
    }
  });
});

describe('/cpd', () => {
  it.each(['/certifications', '/education'])('is linked from %s', (path) => {
    expect(page(path)('main a[href="/cpd"]')).toHaveLength(1);
  });

  it('groups the timeline into one section per year, newest first', () => {
    const $ = page('/cpd');
    const sections = $('main section');
    const years = sections.map((_, section) => $(section).find('h2').text().trim()).get();
    expect(years.length).toBeGreaterThan(1);
    expect(years).toEqual([...new Set(years)].sort().reverse());
    sections.each((_, section) => {
      const heading = $(section).find('h2');
      expect($(section).attr('aria-labelledby')).toBe(heading.attr('id'));
      const dates = $(section)
        .find('time')
        .map((_, time) => $(time).attr('datetime'))
        .get();
      expect(dates.length).toBeGreaterThan(0);
      for (const date of dates) expect(date.startsWith(`${heading.text().trim()}-`), date).toBe(true);
    });
  });

  it('lists every certification pass, each renewal and other learning events, newest first', () => {
    const records =
      readYaml<({ id: string; renewals: string[] } | { date: string; title: string })[]>('src/content/cpd.yaml');
    const certifications = page('/certifications');
    const $ = page('/cpd');
    const rows = $('.timeline > li');
    const dates = rows
      .find('time')
      .map((_, time) => {
        expect($(time).attr('datetime')).toBe($(time).text());
        return $(time).text();
      })
      .get();
    expect(dates).toEqual([...dates].sort().reverse());

    const examName = (code: string) => `${code} ${certifications(`#${code.toLowerCase()}`).find('h3').text()}`;
    const passes = certifications('section[aria-labelledby="microsoft"] .card')
      .map((_, card) => {
        const code = certifications(card).attr('id')!.toUpperCase();
        expect(rows.find(`a[href="/certifications#${code.toLowerCase()}"]`).length, code).toBeGreaterThan(0);
        return `${certifications(card).find('.card-footer time').attr('datetime')} Passed ${examName(code)}`;
      })
      .get();
    const otherPasses = profile.otherCertifications.map(
      ({ issuer, name, earned }) => `${earned} Passed ${issuer} ${name}`,
    );
    const later = records.flatMap((record) =>
      'title' in record
        ? [`${record.date} ${record.title}`]
        : record.renewals.map((date) => `${date} Renewed ${examName(record.id)}`),
    );
    expect(passes.length).toBeGreaterThan(0);
    expect(otherPasses.length).toBeGreaterThan(0);
    expect(
      rows
        .map((_, row) => $(row).text().trim().replace(/\s+/g, ' '))
        .get()
        .sort(),
    ).toEqual([...passes, ...otherPasses, ...later].sort());
  });
});
