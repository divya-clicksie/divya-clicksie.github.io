import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { strToU8, zipSync, type Zippable } from 'fflate';
import { brandLogoGuidance, companyDescription, facts, mediaContact, mediaGroups, mediaGuidance, medicalNote, pressLinks, priceNote, shortDescription } from '../data/pressKit';
import { positioning, taglines } from '../data/positioning';
import { designPrinciples, founderCredit, founderQuote, founderStory, philosophyIntro } from '../data/nuboStory';

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const root = 'Nubo-Press-Kit';
  const files: Zippable = {};
  const captions: string[] = [];

  for (const group of mediaGroups) {
    for (const asset of group.assets) {
      const path = `${group.folder}/${asset.filename}`;
      files[`${root}/${path}`] = await readFile(join(process.cwd(), 'public', asset.src));
      captions.push(`${path}\n${asset.caption} (${asset.width} x ${asset.height} px${asset.duration ? `, ${asset.duration}` : ''})\nCredit: Nubo / Clicksie LLC`);
      if (asset.alternate) {
        const alternatePath = `${group.folder}/${asset.alternate.filename}`;
        files[`${root}/${alternatePath}`] = await readFile(join(process.cwd(), 'public', asset.alternate.src));
        captions.push(`${alternatePath}\n${asset.caption} (vector SVG)\nCredit: Nubo / Clicksie LLC`);
      }
    }
  }

  files[`${root}/Nubo-fact-sheet.txt`] = strToU8([
    'Nubo Baby Tracker | Press kit', url('/press/'), '',
    taglines.primary, positioning, '',
    'Short description', shortDescription, '',
    'About Nubo', companyDescription, '',
    'Founder story', founderQuote, founderCredit, founderStory, url('/about/'), '',
    'Our design philosophy', philosophyIntro, '',
    ...designPrinciples.map(principle => `${principle.title}\n${principle.description}\n`),
    'Product facts', ...facts.map(fact => `${fact.label}\n${fact.value}\n${url(fact.href)}\n`),
    priceNote, medicalNote, '',
    'Official links', ...pressLinks.map(link => `${link.label}: ${url(link.href)}`), '',
    'Media contact', `${mediaContact} (press, interviews and product review inquiries)`, '',
  ].join('\n'));
  files[`${root}/Media-captions.txt`] = strToU8([mediaGuidance, brandLogoGuidance, ...captions].join('\n\n'));

  return new Response(zipSync(files, { level: 0 }), {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="Nubo-Press-Kit.zip"',
    },
  });
};
