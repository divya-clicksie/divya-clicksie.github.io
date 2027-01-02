import { readdirSync } from 'node:fs';
import matter from 'gray-matter';

// Record substantive edits to static pages here. CI uses a shallow checkout,
// so neither Git history nor file timestamps reliably describe these pages.
const dates = new Map(Object.entries({
  '/': '2027-01-01',
  '/about/': '2026-12-31',
  '/alexa/': '2026-12-20',
  '/app/': '2027-01-01',
  '/caregivers/': '2027-01-01',
  '/compare/': '2026-12-31',
  '/compare/talli/': '2027-01-01',
  '/contact/': '2026-12-31',
  '/device/': '2027-01-01',
  '/exclusive-pumping/': '2026-12-28',
  '/faq/': '2027-01-01',
  '/free-baby-tracker/': '2026-12-31',
  '/gift/': '2026-12-20',
  '/imprints/': '2026-12-29',
  '/intelligence/': '2026-12-31',
  '/pricing/': '2026-12-31',
  '/press/': '2026-12-31',
  '/privacy/': '2027-01-01',
  '/privacy-policy/': '2027-01-01',
  '/resources/': '2026-12-30',
  '/terms-of-use/': '2026-12-20',
  '/twins/': '2026-12-30',
  '/tools/': '2026-12-29',
  '/tools/allergen-introduction-record/': '2026-12-28',
  '/tools/baby-age-calculator/': '2026-12-28',
  '/tools/baby-log-totalizer/': '2026-12-28',
  '/tools/caregiver-handoff-builder/': '2026-12-28',
  '/tools/corrected-age-calculator/': '2026-12-28',
  '/tools/due-date-calculator/': '2026-12-28',
  '/tools/methodology/': '2026-12-29',
  '/tools/sleep-mandala/': '2026-12-29',
}));

// A listing can change when its own copy changes or when a member changes.
const categoryRevision = '2026-12-28';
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
