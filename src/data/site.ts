/** Site-wide settings. The CV content lives in resume.md. */
import type { PageRules } from '../lib/paths';

export const siteOrigin = 'https://doctorlai.github.io';

/** Print settings for /hello.pdf only. See DEVELOPMENT.md for a more compact layout. */
export const cvPdfSettings = {
  format: 'A4',
  landscape: false,
  printBackground: true,
  scalePercent: 100,
  marginsMm: { top: 12, right: 12, bottom: 12, left: 12 },
  fontSizePt: 12,
  lineHeight: 1,
  blockGapPt: 12,
  listItemGapPt: 3,
  sectionGapPt: 18,
} as const;

/** Other GitHub Pages repositories on this host. Add a sitemap file, not a homepage or sitemap index. */
export const projectSitemaps = [
  '/awesome-steem/sitemap.xml',
  '/base64-converter/sitemap.xml',
  '/chinese_pinyin/sitemap.xml',
  '/cpp-coding-exercise/sitemap.xml',
  '/cut-picture/sitemap.xml',
  '/health-checks/sitemap.xml',
  '/hex-viewer/sitemap.xml',
  '/llm-telegram-bot/sitemap.xml',
  '/LogoTurtle/sitemap.xml',
  '/markdown-html-converter/sitemap.xml',
  '/PHPLogoInterpreter/sitemap.xml',
  '/pricefeed/sitemap.xml',
  '/prime-factorization/sitemap.xml',
  '/prompts/sitemap.xml',
  '/rot47-converter/sitemap.xml',
  '/SimilarString/sitemap.xml',
  '/simple-qr-code/sitemap.xml',
  '/simple-steem-docker/sitemap.xml',
  '/Simplified-and-Traditional-Chinese/sitemap.xml',
  '/simulated_annealling/sitemap.xml',
  '/SnakeGame/sitemap.xml',
  '/sokoban-web/sitemap.xml',
  '/steem-load-balancer/sitemap.xml',
  '/steem-posts/sitemap.xml',
  '/steem-proxy-cloudflare/sitemap.xml',
  '/SteemRebloggerService/sitemap.xml',
  '/SteemTools/sitemap.xml',
  '/steemvbs/sitemap.xml',
  '/SteemWitnessAutoSwitch/sitemap.xml',
  '/VBScript_Obfuscator/sitemap.xml',
  '/VideoDownloadHelper/sitemap.xml',
  '/what-is-my-ip/sitemap.xml',
  '/yaml-json-converter/sitemap.xml',
  '/zh_cn_zh_tw/sitemap.xml',
].map((path) => {
  const url = new URL(path, siteOrigin);
  if (url.origin !== siteOrigin || url.pathname !== path || !/^\/[^/]+\/.+\.xml(?:\.gz)?$/.test(path)) {
    throw new Error(
      `src/data/site.ts: expected a project sitemap path like /awesome-steem/sitemap.xml, got "${path}".`,
    );
  }
  return url.href;
});

/** Pages that /search leaves out. The changelog and the lists only repeat what other pages say. */
export const searchBlacklist = [
  '/404',
  '/search',
  '/changes',
  '/posts/',
  '/posts/page/*',
  '/posts/tags/*',
  '/images/',
  '/images/page/*',
];

/** Items per page of each listing. Page one keeps the listing's original URL. */
export const itemsPerPage = {
  posts: 20, // /posts/ and each /posts/tags/<tag>
  images: 20, // /images/
  tags: 20, // /posts/tags/
};

export const comments: {
  provider: 'giscus' | 'disqus' | 'none';
  giscus: Record<`data-${string}`, string>;
  disqusShortname: string;
} = {
  provider: 'giscus',
  giscus: {
    'data-repo': 'doctorlai/doctorlai.github.io',
    'data-repo-id': 'R_kgDONuqpXg',
    'data-category': 'General',
    'data-category-id': 'DIC_kwDONuqpXs4DNK0x',
    'data-mapping': 'pathname',
    'data-strict': '0',
    'data-reactions-enabled': '1',
    'data-emit-metadata': '1',
    'data-input-position': 'top',
    'data-theme': 'preferred_color_scheme',
    'data-lang': 'en',
    'data-loading': 'lazy',
  },
  disqusShortname: '',
};

if (comments.provider === 'disqus' && !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(comments.disqusShortname)) {
  throw new Error('src/data/site.ts: set comments.disqusShortname to your Disqus shortname, not a URL.');
}

export const adsense: PageRules & { client: string } = {
  /** Global switch. PRIVACY.md says which pages show ads, so update it with any change here. */
  enabled: true,
  /** Publisher ID (`ca-pub-` and digits). `public/ads.txt` must list the same ID, as `pub-…`. */
  client: 'ca-pub-5311181282559050',
  /** Empty or omitted allows all eligible pages. Use '/posts/*' to include the whole section. */
  whitelist: ['/posts/*', '/docs/*'],
  /** Exclusions always win, even when the same path is whitelisted. */
  blacklist: ['/posts/', '/posts/page/*', '/posts/tags/*'],
};

for (const list of ['whitelist', 'blacklist'] as const) {
  for (const rule of adsense[list] ?? []) {
    if (!/^\/(?:[^/*?#\s]+\/)*(?:[^/*?#\s]+|\*)?$/.test(rule)) {
      throw new Error(`src/data/site.ts: adsense.${list} expects paths like /posts/ or /posts/*, got "${rule}".`);
    }
  }
}

if (adsense.enabled && !/^ca-pub-\d+$/.test(adsense.client)) {
  throw new Error(
    `src/data/site.ts: adsense.client must look like "ca-pub-1234567890123456", not "${adsense.client}".`,
  );
}
