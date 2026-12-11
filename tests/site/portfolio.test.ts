import { beforeAll, describe, expect, it } from 'vitest';
import { navigation } from '../../src/data/profile';
import { parseCertificationsMarkdown } from '../../src/lib/certifications';
import { isExternalUrl } from '../../src/lib/paths';
import { assertBuilt, page, readSource, readYaml, SITE } from './dist';

beforeAll(assertBuilt);

interface Project {
  name: string;
  url: string;
  demo?: string | string[];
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

  it.each(projects)('lists the project links for $name, opening in a new tab', ({ url, demo, chromeWebStore }) => {
    const item = page('/')(`section[aria-labelledby="projects"] a[href="${url}"]`).closest('li');
    for (const href of [url, demo ?? [], chromeWebStore ?? []].flat()) {
      const link = item.find(`a[href="${href}"]`);
      expect(link, href).toHaveLength(1);
      expect(link.attr('target')).toBe('_blank');
      expect(link.attr('rel')).toContain('noopener');
    }
  });

  it('gives every live demo link a distinct accessible name', () => {
    const $ = page('/');
    const names = $('section[aria-labelledby="projects"] a.demo-link')
      .map((_, link) => $(link).attr('aria-label'))
      .get();
    expect(names).toHaveLength(projects.flatMap(({ demo }) => [demo ?? []].flat()).length);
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

  it('counts certifications from microsoft-certifications.md', () => {
    const $ = page('/');
    const count = parseCertificationsMarkdown(readSource('microsoft-certifications.md')).length;
    const stat = $('.stat').filter((_, item) => $(item).find('span').text() === 'Microsoft certifications');
    expect(stat.find('strong').text()).toBe(String(count));
  });

  it('describes the site owner with valid structured data', () => {
    const $ = page('/');
    const person = JSON.parse($('script[type="application/ld+json"]').text());
    expect(person).toMatchObject({ '@context': 'https://schema.org', '@type': 'Person', url: `${SITE}/` });
    expect(person.sameAs.every((url: string) => url.startsWith('https://'))).toBe(true);
  });
});

describe('navigation', () => {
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

describe('/projects', () => {
  it.each(projects)('has a card for $name with its links', ({ url, demo, source, chromeWebStore }) => {
    const card = page('/projects')(`.card h3 a[href="${url}"]`).closest('li');
    for (const href of [url, demo ?? [], source ?? [], chromeWebStore ?? []].flat()) {
      expect(card.find(`a[href="${href}"]`), href).toHaveLength(1);
    }
  });
});

describe('/publication', () => {
  it('lists every publication once, with an anchor', () => {
    const $ = page('/publication');
    expect($('.pub')).toHaveLength(publications.length);
    for (const { id } of publications) expect($(`[id="${id}"]`), id).toHaveLength(1);
  });
});

describe('/certifications', () => {
  it('shows a card for every row of microsoft-certifications.md', () => {
    const $ = page('/certifications');
    const certifications = parseCertificationsMarkdown(readSource('microsoft-certifications.md'));
    const shown = $('section[aria-labelledby="microsoft"] .card');
    expect(shown).toHaveLength(certifications.length);
    for (const { credential } of certifications) {
      expect($(`a[href="${credential.url}"]`).length, credential.url).toBeGreaterThan(0);
    }
  });
});
