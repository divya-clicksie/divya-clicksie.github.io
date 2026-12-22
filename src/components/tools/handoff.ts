// Use calendar dates in UTC so subtracting a day also works across clock changes.
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });

export function handoffDate(day: string, previous = false) {
  const date = new Date(day + 'T00:00:00Z');
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== day) return '';
  if (previous) date.setUTCDate(date.getUTCDate() - 1);
  return date.getUTCFullYear() > 0 ? dateFormat.format(date) : '';
}

export function handoffEntry(day: string, previous: boolean, time: string, details: string) {
  if (!time && !details) return '';
  const date = handoffDate(day, previous);
  if (!date && (time || previous)) return null;
  const [hour, minute] = time.split(':');
  const clock = time ? (Number(hour) % 12 || 12) + ':' + minute + (Number(hour) < 12 ? ' AM' : ' PM') : '';
  return [[date, clock].filter(Boolean).join(', '), details].filter(Boolean).join(' · ');
}
