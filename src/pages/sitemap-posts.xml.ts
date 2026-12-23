import type { APIContext } from 'astro';
import { getPosts } from '../lib/content';

export async function GET({ site }: APIContext) {
  if (!site) throw new Error('Set site in astro.config.mjs to generate absolute post sitemap URLs.');

  const posts = await getPosts();
  const entries = posts
    .filter(({ data }) => !data.draft)
    .map(({ id, data }) => {
      // URL encoding handles angle brackets and double quotes, but not & or ' in a path.
      const loc = new URL(`/posts/${id}`, site).href.replaceAll('&', '&amp;').replaceAll("'", '&apos;');
      const lastmod = (data.updated ?? data.date).toISOString();
      return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`;
    });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
