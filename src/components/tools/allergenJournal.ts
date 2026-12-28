// Keep the same groups, order and reaction labels as Nubo's iOS allergen journal.
export const allergens = [
  ['Milk', '🥛'], ['Eggs', '🥚'], ['Peanuts', '🥜'], ['Tree nuts', '🌰'], ['Wheat', '🌾'],
  ['Soy', '🫘'], ['Fish', '🐟'], ['Shellfish', '🦐'], ['Sesame', '🫙'],
] as const;
export const reactions = ['None', 'Mild', 'Moderate', 'Severe', 'Unsure'] as const;
export type Allergen = typeof allergens[number][0];
export type Reaction = typeof reactions[number];
export type Exposure = {
  kind: 'exposure';
  allergen: Allergen;
  when: string;
  food: string;
  reaction: Reaction;
  details: string;
  notes: string;
};
export type Plan = { kind: 'plan'; allergen: Allergen; when: string };
export type Entry = Exposure | Plan;

// The journal keeps local clock labels. Never move a meal across midnight on a trip.
export function localMinute(now = new Date()) {
  return new Date(now.valueOf() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

export function validEntry(entry: unknown, now?: string): entry is Entry {
  if (!entry || typeof entry !== 'object') return false;
  const row = entry as Entry;
  if (!allergens.some(([name]) => name === row.allergen) || typeof row.when !== 'string') return false;
  const date = row.when.slice(0, 10);
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || date.startsWith('0000')) return false;
  const day = new Date(date + 'T00:00Z');
  if (isNaN(day.valueOf()) || day.toISOString().slice(0, 10) !== date) return false;
  if (row.kind === 'plan') return row.when === date;
  return row.kind === 'exposure' && /^.{10}T([01]\d|2[0-3]):[0-5]\d$/.test(row.when) && (!now || row.when <= now)
    && reactions.includes(row.reaction) && typeof row.food === 'string' && row.food.length <= 120
    && typeof row.details === 'string' && row.details.length <= 500 && (row.reaction !== 'None' || !row.details)
    && typeof row.notes === 'string' && row.notes.length <= 500;
}

export function restoreJournal(raw: string): Entry[] | undefined {
  try {
    const data = JSON.parse(raw);
    if (data?.version === 1 && data.remember === true && Array.isArray(data.entries)
      // Validate against the current local clock at entry time only. A time zone change
      // can make a meal logged elsewhere look like it's still in the future.
      && data.entries.every((row: unknown) => validEntry(row))) return data.entries;
  } catch { /* Keep a damaged record untouched until the parent decides to clear it. */ }
}

export function summarize(entries: Entry[]) {
  const plans = entries.filter((entry): entry is Plan => entry.kind === 'plan')
    .sort((a, b) => a.when.localeCompare(b.when));
  const groups = allergens.map(([name, emoji]) => ({
    name, emoji,
    history: entries.filter((e): e is Exposure => e.kind === 'exposure' && e.allergen === name)
      .sort((a, b) => b.when.localeCompare(a.when)),
  }));
  const introduced = groups.filter(group => group.history.length);
  return { groups, introduced, plans };
}

export function displayDate(when: string) {
  const [date, time] = when.split('T');
  const label = new Date(date + 'T00:00Z').toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
  if (!time) return label;
  const hour = Number(time.slice(0, 2));
  return label + ' at ' + (hour % 12 || 12) + time.slice(2) + (hour < 12 ? ' am' : ' pm');
}

export function exposureText(entry: Exposure, includeDetails: boolean) {
  const when = displayDate(entry.when);
  if (!includeDetails) return when;
  const observation = entry.reaction === 'None' ? 'No reaction noticed' :
    entry.reaction === 'Unsure' ? 'Unsure about reaction' : entry.reaction + ' reaction recorded';
  return [when, entry.food, observation, entry.details, entry.notes]
    .filter(Boolean).join(' · ');
}

export function reportSections(summary: ReturnType<typeof summarize>, includeDetails: boolean) {
  const lines = [summary.introduced.length + ' of 9 groups introduced'];
  if (!includeDetails) lines.push('Food details, reactions and notes omitted.');
  const sections = [{ title: 'Baby allergen introduction record', lines }];
  for (const { name, history } of summary.introduced) {
    sections.push({
      title: name + ' · ' + history.length + (history.length === 1 ? ' exposure' : ' exposures'),
      lines: history.map(entry => exposureText(entry, includeDetails)),
    });
  }
  if (summary.plans.length) {
    sections.push({
      title: 'Planned dates only',
      lines: summary.plans.map(plan => displayDate(plan.when) + ' · ' + plan.allergen),
    });
  }
  sections.push({ title: '', lines: ['Family observations only. These entries cannot establish whether a food is safe.'] });
  return sections;
}
