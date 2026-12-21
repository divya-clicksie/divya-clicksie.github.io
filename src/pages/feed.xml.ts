import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { latestFirst, readingItem } from '../data/editorial';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getCollection('blog');
  return rss({
    title: 'Nubo blog',
    description: 'Practical help with baby sleep, feeding and sharing care.',
    site: new URL('/blog/', site),
    items: posts.sort(latestFirst).map(post => {
      const { title, href, summary } = readingItem(post);
      return { title, link: new URL(href, site).href, description: summary, pubDate: new Date(post.data.datePublished) };
    }),
  });
};
