import { homePosts } from './homePosts';
import order from './homeLineup.json';

export const lineupSize = order.length;
const byArt = new Map(homePosts.map(post => [post.art, post]));
if (byArt.size !== homePosts.length || !lineupSize || new Set(order).size !== lineupSize) {
  throw new Error('The homepage lineup needs at least one post. Artwork and selected post IDs must be unique.');
}

// A platform-specific build can omit a feature. Fill its place from the remaining library.
export const lineup = [...new Set([...order, ...byArt.keys()])]
  .filter(id => byArt.has(id))
  .slice(0, lineupSize)
  .map(id => byArt.get(id)!);
