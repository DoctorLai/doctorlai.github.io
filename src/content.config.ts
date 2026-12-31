import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectCategories } from './data/profile';
import { formatDate, formatYearMonth, toIsoDate, YEAR_MONTH_PATTERN } from './lib/dates';
import { markdownFiles, markdownLoader } from './lib/markdown-loader';
import { PUBLICATION_TYPES } from './lib/publications';
import { yamlList } from './lib/yaml-list-loader';

// Every collection is validated at build time, so a typo in front matter or YAML fails
// `npm run build` with a message pointing at the offending file instead of shipping a broken page.

const yearMonth = z.string().regex(YEAR_MONTH_PATTERN, 'Use the YYYY-MM format, e.g. 2021-07');
const link = z.strictObject({ label: z.string().min(1), url: z.url() });
const slug = z.string().min(1).optional();

/** Position in the YAML file, filled in by `yamlList`. */
const order = z.number().int();

/** One markdown file per role: front matter for the facts, body for the highlights. */
const experiences = defineCollection({
  loader: glob({ pattern: markdownFiles, base: './src/content/experiences' }),
  schema: z.strictObject({
    slug,
    company: z.string(),
    companyUrl: z.url().optional(),
    role: z.string(),
    team: z.string().optional(),
    teamUrl: z.url().optional(),
    location: z.string(),
    start: z.union([yearMonth, z.iso.date()]),
    /** Without an end date, the role shows "Present" once it starts. */
    end: yearMonth.optional(),
    /** One-line summary used on the home page timeline. */
    summary: z.string(),
    tech: z.array(z.string()).default([]),
  }),
});

const education = defineCollection({
  loader: yamlList('./src/content/education.yaml'),
  schema: z.strictObject({
    order,
    degree: z.string(),
    field: z.string().optional(),
    honours: z.string().optional(),
    institution: z.string(),
    location: z.string(),
    start: z.number().int(),
    end: z.number().int(),
    thesis: z.strictObject({ label: z.string(), title: z.string(), url: z.url().optional() }).optional(),
    documents: z.array(reference('images')).default([]),
  }),
});

const cpd = defineCollection({
  loader: yamlList('./src/content/cpd.yaml'),
  schema: z.union([
    z.strictObject({
      order,
      renewals: z
        .array(z.iso.date())
        .min(1)
        .refine((dates) => new Set(dates).size === dates.length, 'Duplicate renewal date'),
    }),
    z.strictObject({ order, date: z.iso.date(), title: z.string().min(1) }),
  ]),
});

/** Microsoft exam retirement dates, keyed by exam code. */
const retirements = defineCollection({
  loader: yamlList('./src/content/certification-retirements.yaml'),
  schema: z.strictObject({ order, date: z.iso.date() }),
});

const publications = defineCollection({
  loader: yamlList('./src/content/publications.yaml'),
  schema: z.strictObject({
    order,
    type: z.enum(PUBLICATION_TYPES),
    year: z.number().int().min(1990).max(2100),
    title: z.string(),
    authors: z.string(),
    venue: z.string(),
    award: z.string().optional(),
    note: z.string().optional(),
    selected: z.boolean().default(false),
    links: z.array(link).default([]),
  }),
});

const projects = defineCollection({
  loader: yamlList('./src/content/projects.yaml'),
  schema: z.strictObject({
    order,
    name: z.string(),
    url: z.url(),
    description: z.string(),
    category: z.enum(projectCategories.map((category) => category.id)),
    /** Live demo URL, or a list of them. */
    demo: z.union([z.url().transform((url) => [url]), z.array(z.url()).min(1)]).default([]),
    tutorial: z.url().optional(),
    docs: z.url().optional(),
    source: z.url().optional(),
    chromeWebStore: z.url({ protocol: /^https$/, hostname: /^chromewebstore\.google\.com$/ }).optional(),
    npm: z.url({ protocol: /^https$/, hostname: /^www\.npmjs\.com$/ }).optional(),
  }),
});

const lesson = z.strictObject({
  day: z.number().int().positive(),
  titleZh: z.string().min(1),
  seconds: z.number().int().positive(),
  youtube: z.string().regex(/^[\w-]{11}$/),
  bilibili: z.url(),
  xigua: z.url().optional(),
  weibo: z.url().optional(),
  facebook: z.url().optional(),
  helloacm: z.url(),
  justyy: z.url().optional(),
  leetcode: z.url().optional(),
  practice: z.url().optional(),
  /** Days of the most relevant lessons, linked below the notes. */
  related: z.array(z.number().int().positive()).min(1).max(3),
});

/** Blog posts: `src/content/posts/<slug>.md` is published at `/posts/<slug>`. */
const posts = defineCollection({
  loader: markdownLoader('posts'),
  schema: z.strictObject({
    slug,
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).max(6, 'Use at most six tags').default([]),
    lesson: lesson
      .refine(({ day, related }) => new Set([day, ...related]).size === related.length + 1, {
        path: ['related'],
        message: 'Name each related lesson once, and not the lesson itself',
      })
      .optional(),
    /** Drafts are visible in `npm run dev` only. */
    draft: z.boolean().default(false),
  }),
});

/** Image gallery: `src/content/images/<slug>.md` (plus the image next to it) is published at `/images/<slug>`. */
const images = defineCollection({
  loader: markdownLoader('images'),
  schema: ({ image }) =>
    z
      .strictObject({
        slug,
        title: z.string(),
        /** Path to the image, relative to the markdown file, e.g. `./photo.jpg`. */
        image: image(),
        alt: z.string().min(1),
        date: z.union([yearMonth, z.coerce.date()]),
        draft: z.boolean().default(false),
      })
      .transform(({ date, ...entry }) => ({
        ...entry,
        // Sort month-only dates with the other images without displaying an invented day.
        date: typeof date === 'string' ? new Date(`${date}-01T00:00:00Z`) : date,
        datetime: typeof date === 'string' ? date : toIsoDate(date),
        dateLabel: typeof date === 'string' ? formatYearMonth(date) : formatDate(date),
      })),
});

export const collections = { experiences, education, cpd, retirements, publications, projects, posts, images };
