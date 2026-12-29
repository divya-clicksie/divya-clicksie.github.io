// Represent local calendar labels at UTC midnight so daylight saving never changes a day's length.
export const day = 86_400_000;

export function parseDate(label: string) {
  if (!/^\d{4}-\d\d-\d\d$/.test(label) || label.startsWith('0000')) return;
  const date = new Date(label + 'T00:00:00Z');
  if (Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === label) return date;
}

export function today() {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}

export function addDays(label: string, days: number) {
  const date = parseDate(label);
  if (!date || !Number.isInteger(days)) return;
  date.setUTCDate(date.getUTCDate() + days);
  if (date.getUTCFullYear() >= 1 && date.getUTCFullYear() <= 9999) return date.toISOString().slice(0, 10);
}

export function formatDate(label: string) {
  return new Date(label).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
}

// Anchor every anniversary to the original day, even after a shorter month.
export function monthAnniversary(start: Date, months: number) {
  const anchor = new Date(start);
  anchor.setUTCMonth(start.getUTCMonth() + months + 1, 0);
  anchor.setUTCDate(Math.min(anchor.getUTCDate(), start.getUTCDate()));
  return anchor;
}

export function calendarAge(birth: string, asOf: string) {
  const start = parseDate(birth);
  const end = parseDate(asOf);
  if (!start || !end || end < start) return;

  const days = (end.getTime() - start.getTime()) / day;
  let months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + end.getUTCMonth() - start.getUTCMonth();
  if (monthAnniversary(start, months) > end) months--;
  return {
    days, weeks: Math.floor(days / 7), extraDays: days % 7,
    years: Math.floor(months / 12), months: months % 12,
    remainingDays: (end.getTime() - monthAnniversary(start, months).getTime()) / day,
  };
}
