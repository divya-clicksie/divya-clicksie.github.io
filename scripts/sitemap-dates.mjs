import { readdirSync } from 'node:fs';
import matter from 'gray-matter';

// Record substantive edits to static pages here. CI uses a shallow checkout,
// so neither Git history nor file timestamps reliably describe these pages.
const dates = new Map(Object.entries({
  '/': '2026-12-23',
  '/about/': '2026-12-22',
  '/alexa/': '2026-12-20',
  '/app/': '2026-12-24',
  '/caregivers/': '2026-12-23',
  '/compare/': '2026-12-23',
  '/compare/talli/': '2026-12-19',
  '/contact/': '2026-12-22',
  '/device/': '2026-12-20',
  '/exclusive-pumping/': '2026-12-20',
  '/faq/': '2026-12-23',
  '/gift/': '2026-12-20',
  '/imprints/': '2026-12-20',
  '/pricing/': '2026-12-23',
  '/press/': '2026-12-23',
  '/privacy/': '2026-12-24',
  '/privacy-policy/': '2026-12-24',
  '/resources/': '2026-12-22',
  '/terms-of-use/': '2026-12-20',
  '/tools/': '2026-12-22',
  '/tools/baby-age-calculator/': '2026-12-20',
  '/tools/baby-log-totalizer/': '2026-12-22',
  '/tools/caregiver-handoff-builder/': '2026-12-22',
  '/tools/methodology/': '2026-12-22',
}));

// A listing can change when its own copy changes or when a member changes.
const categoryRevision = '2026-12-20';
for (const collection of ['blog', 'guides']) {
  const folder = new URL(`../src/content/${collection}/`, import.meta.url);
  for (const file of readdirSync(folder).filter(name => name.endsWith('.mdx'))) {
    const { data } = matter.read(new URL(file, folder));
    const index = `/${collection}/`;
    const parent = data.category ? `${index}${data.category}/` : index;
    const slug = data.slug ?? file.slice(0, -4);
    dates.set(`${parent}${slug}/`, data.dateModified);
    for (const path of new Set([index, parent])) {
      const prior = dates.get(path) ?? (path === index ? '' : categoryRevision);
      dates.set(path, data.dateModified > prior ? data.dateModified : prior);
    }
  }
}

export function withLastmod(item) {
  const lastmod = dates.get(new URL(item.url).pathname);
  return lastmod ? { ...item, lastmod } : item;
}
