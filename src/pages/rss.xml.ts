import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { profile } from '../data/profile';
import { getPosts } from '../lib/content';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${profile.fullName} · Posts`,
    description: profile.description,
    site: context.site ?? 'https://doctorlai.github.io',
    // Posts are built as `posts/<slug>.html`, which GitHub Pages serves at `/posts/<slug>` only.
    trailingSlash: false,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/posts/${post.id}`,
      categories: post.data.tags,
    })),
    customData: '<language>en-gb</language>',
  });
}
