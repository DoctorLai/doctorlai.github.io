import { projectSitemaps, siteOrigin } from '../data/site';

/** The same entries as the generated /sitemap-index.xml, plus the posts with their last change dates. */
export function GET() {
  const sitemaps = [`${siteOrigin}/sitemap-0.xml`, `${siteOrigin}/sitemap-posts.xml`, ...projectSitemaps];
  const entries = sitemaps.map((url) => `  <sitemap><loc>${url}</loc></sitemap>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</sitemapindex>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
