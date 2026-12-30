/**
 * Site-wide profile data for the portfolio pages. Everything here comes from the CV (resume.md,
 * published unchanged at /hello). Longer, frequently edited content lives in `src/content/`.
 */
import { toIsoDate } from '../lib/dates';

export interface ProfileLink {
  label: string;
  href: string;
}

export const orcidUrl = 'https://orcid.org/0009-0005-6429-7194';

export interface Award {
  year: number;
  title: string;
  detail: string;
  host?: ProfileLink;
  /** Site path, or an absolute URL for another site (opened in a new tab). */
  url?: string;
  /** Academic honours are also listed on /education. */
  academic: boolean;
}

const awards: Award[] = [
  { year: 2026, title: 'Spirit of Hackathon Award', detail: 'Microsoft Hackathon', academic: false },
  { year: 2025, title: 'Societal Impact Award', detail: 'Microsoft Hackathon', academic: false },
  {
    year: 2023,
    title: 'Best Demo Award Runner-Up',
    detail: 'ACM MobiCom ’23',
    url: 'https://sigmobile.org/mobicom/2023/posters.html',
    academic: false,
  },
  {
    year: 2009,
    title: 'Marie Curie Fellowship for Transfer of Knowledge',
    detail: 'EU/Switzerland · Feb/2009~Dec/2009 · EIA-FR Grid Group',
    host: { label: 'University of Applied Sciences of Western Switzerland, Fribourg', href: 'https://www.heia-fr.ch/' },
    academic: true,
  },
  {
    year: 2002,
    title: 'ACM National Olympiad in Informatics',
    detail: 'Third Prize, Advanced Group, 8th NOIP Competition',
    url: '/images/noip-2002',
    academic: true,
  },
  {
    year: 1999,
    title: 'Zu Chongzhi Cup Mathematics Invitational',
    detail: 'Second Prize, Xiamen division',
    url: '/images/zu-chongzhi-cup-1999',
    academic: true,
  },
];

export const profile = {
  name: 'Zhihua Lai',
  fullName: 'Zhihua Lai, PhD',
  role: 'Senior Software Engineer',
  employer: {
    name: 'Microsoft Research Cambridge',
    url: 'https://www.microsoft.com/en-us/research/lab/microsoft-research-cambridge/',
  },
  headline: [
    'Distributed Systems',
    'Platform & DevOps Engineering',
    'C/C++/C#',
    'Linux & Kubernetes',
    'Cloud & AI Infrastructure',
  ],
  location: 'Cambridge, UK',
  /** Written the same way as in the CV to keep it away from naive scrapers. */
  email: 'dr.zhihua.lai [AT] gmail.com',
  description:
    'Zhihua Lai, PhD — Senior Software Engineer at Microsoft Research Cambridge working across AI/ML infrastructure, high-performance systems, robotics, cloud infrastructure and 5G/6G networking.',
  intro: [
    'I enable researchers to move rapidly from idea to working prototype by solving the engineering, infrastructure, and tooling problems around their research. My work spans eBPF in C, performance-critical C++, C#, Android, ROS2 robotics, and Embedded Rust on ESP32.',
    'More recently, I have focused on AI/ML tooling at Microsoft Research, building systems that simplify experiment submission, execution, and infrastructure management across Microsoft compute platforms.',
  ],
  summary: [
    'Senior Software Engineer at Microsoft Research Cambridge, working across AI/ML infrastructure, high-performance systems, robotics, cloud infrastructure, and 5G/6G networking',
    'Former AWS engineer and Day-1 contributor to Amazon S3 Object Lambda',
    'Former General Electric Staff Software Engineer, contributing to the Smallworld GIS platform and Magik programming language',
    'PhD in Computer Science, with research and publications in wireless systems and algorithms',
    'Top-3 Witness (Block Producer) on the Steem blockchain',
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/doctorlai' },
    { label: 'GitHub', href: 'https://github.com/doctorlai' },
    { label: 'GitHub (Microsoft)', href: 'https://github.com/doctorlai-msrc' },
    {
      label: 'Microsoft Research (archived)',
      href: 'https://web.archive.org/web/20261212065000/https://www.microsoft.com/en-us/research/people/zhihualai/',
    },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=4eFmN7AAAAAJ' },
    { label: 'ORCID', href: orcidUrl },
    { label: 'zhihua-lai.com', href: 'https://zhihua-lai.com' },
  ] satisfies ProfileLink[],
  skills: [
    { area: 'Systems & Networking', items: ['C', 'C++', 'Python', 'Linux', 'eBPF', 'Low-latency systems'] },
    { area: 'Cloud & Distributed Systems', items: ['AWS', 'Azure', 'Kubernetes', 'Cloud infrastructure'] },
    { area: 'AI/ML Infrastructure', items: ['GPU inference', 'ML tooling', 'Compute platforms', 'Robotics'] },
    {
      area: 'Research & Engineering',
      items: ['Algorithms', 'Performance optimisation', 'Rapid prototyping (0→1)'],
    },
    { area: 'Blockchain', items: ['Infrastructure', 'APIs', 'dApps', 'Block production'] },
  ],
  awards,
  blockchain: [
    'Top-3 Witness (Block Producer) on the Steem blockchain',
    'Architect and operator of Steem infrastructure, APIs, explorers, and services',
    'Maintainer of open-source blockchain tooling and load-balancing infrastructure',
  ],
  drivingLicenceDuration: '14+ years',
  teaching: {
    topics: 'Python, data structures, and algorithms',
    sessions: '700+ documented sessions since November 2020',
    chestertonPost: '/posts/2026/teaching-microbit-at-chesterton',
    links: [
      { label: 'Teaching page', href: 'https://zhihua-lai.com/teaching/' },
      { label: 'YouTube playlist', href: 'https://www.youtube.com/playlist?list=PL0tRUxz8YTPSnMC2Rc17zE8DcQcyOlc4A' },
    ] satisfies ProfileLink[],
  },
  problemSolving: {
    /** First day of the daily streak; the post tells the story. */
    since: '2 March 2019',
    post: '/posts/2026/2840-days-of-leetcode',
    links: [
      { label: 'LeetCode', href: 'https://leetcode.com/u/justyy/' },
      { label: 'LeetCode China', href: 'https://leetcode.cn/u/justyyuk/' },
      { label: 'Codeforces', href: 'https://codeforces.com/submissions/DoctorLai' },
    ] satisfies ProfileLink[],
  },
  /** Certifications from issuers other than Microsoft, newest first. */
  otherCertifications: [
    {
      issuer: 'AMD',
      /** Without the issuer, which the site shows first: the full name is AMD ROCm Certified Associate. */
      name: 'ROCm Certified Associate',
      domains: ['AI', 'HPC', 'GPU'],
      /** Issue date on the credential, as `YYYY-MM-DD`. */
      earned: '2026-12-26',
      url: 'https://www.credly.com/badges/3ceda343-f48b-483e-8230-fcf346e06b82',
      /** Optional related post, linked from the card. */
      post: '/posts/2026/introduction-to-amd-rocm',
    },
    {
      issuer: 'Google Cloud',
      code: 'PR000309',
      name: 'Generative AI Leader',
      domains: ['AI'],
      earned: '2026-03-27',
      url: 'https://www.credly.com/badges/501acfa5-9745-4f0f-bdbb-b0021a9322c0',
    },
  ],
};

/** Each issuer in `otherCertifications` once, for headings. */
export const otherIssuers = [...new Set(profile.otherCertifications.map(({ issuer }) => issuer))];

for (const { name, earned } of profile.otherCertifications) {
  const date = new Date(earned);
  if (Number.isNaN(date.getTime()) || toIsoDate(date) !== earned) {
    throw new Error(`src/data/profile.ts: the earned date of ${name} must be a YYYY-MM-DD date, not "${earned}".`);
  }
}

export interface NavItem {
  label: string;
  /** Site path, or an absolute URL for another site (opened in a new tab). */
  href: string;
  /** Hidden from the navigation while the backing collection has no published entries. */
  collection?: 'posts' | 'images';
}

/** Project categories (see `src/content/projects.yaml`), in display order. */
export const projectCategories = [
  { id: 'web', label: 'Web apps' },
  { id: 'extensions', label: 'Chrome extensions' },
  { id: 'steem', label: 'Steem blockchain' },
  { id: 'tools', label: 'Tools & code' },
] as const;

export const navigation: NavItem[] = [
  { label: 'Experience', href: '/experiences' },
  { label: 'Education', href: '/education' },
  { label: 'Publications', href: '/publication' },
  { label: 'Projects', href: '/projects' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'Teaching Kids', href: '/teaching-kids' },
  { label: 'Posts', href: '/posts/', collection: 'posts' },
  { label: 'Images', href: '/images/', collection: 'images' },
  { label: 'CV', href: '/hello' },
  { label: 'Search', href: '/search' },
];

/** Monogram used for the logo and the home page avatar, e.g. `ZL`. */
export const initials = profile.name
  .split(/\s+/)
  .map((word) => word[0])
  .join('');

export const siteRepository = 'https://github.com/doctorlai/doctorlai.github.io';
