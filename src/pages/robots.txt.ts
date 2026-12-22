import { projectSitemaps, siteOrigin } from '../data/site';

export function GET() {
  const sitemaps = [`${siteOrigin}/sitemap-index.xml`, `${siteOrigin}/sitemap.xml`, ...projectSitemaps];
  const directives = sitemaps.map((url) => `Sitemap: ${url}`).join('\n');
  return new Response(`User-agent: *\nAllow: /\n\n${directives}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
