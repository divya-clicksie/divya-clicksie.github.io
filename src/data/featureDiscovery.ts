import { directory } from './featureDirectory';

type Feature = (typeof directory)[number]['entries'][number];

function details(entry: Feature): string {
  return [entry.tagline && `${entry.tagline}.`, entry.intro, ...entry.benefits.map(([plan, detail]) =>
    `${plan === 'Remote' ? 'Sold separately' : plan}. ${detail}`,
  ), entry.note].filter(Boolean).join(' ');
}

// Include available betas, but leave out planned integrations.
export const featureList = directory.flatMap(topic => topic.entries
  .filter(entry => entry.benefits.length > 0)
  .map(entry => `${entry.title} (${entry.availability}). ${details(entry)}`),
);

export function featureDirectoryText(site: URL | undefined, full: boolean): string[] {
  const app = new URL('/app/', site);
  const link = (label: string, path: string) => `[${label}](${new URL(path, app).href})`;

  return directory.flatMap(topic => [
    `### ${topic.title}`,
    '',
    ...topic.entries.map(entry => {
      const more = full && entry.links.length
        ? ` ${entry.links.map(([label, path]) => link(label, path)).join(' ')}`
        : '';
      return `- ${link(entry.title, `#${entry.id}`)} (${entry.availability}). ${details(entry)}${more}`;
    }),
    '',
  ]);
}
