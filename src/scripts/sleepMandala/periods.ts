import { addDays, calendarAge, monthAnniversary, parseDate } from '../../components/tools/calendarAge';
import type { SleepSession } from './import';

// Convert to a civil date in the same local zone as the dial.
export function localDate(ms: number) {
  const date = new Date(ms);
  return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())).toISOString().slice(0, 10);
}

export function logRange(sessions: readonly SleepSession[]) {
  // Sleep ending exactly at midnight belongs to the preceding day.
  const latest = sessions.reduce((end, entry) => Math.max(end, entry.end), 0);
  return { first: localDate(sessions[0].start), last: localDate(latest - 1) };
}

export interface AgePeriod {
  id: string;
  group: string;
  label: string;
  center: { unit: 'Month' | 'Months' | 'Year'; value: string };
  first: string;
  last: string;
  partial: boolean;
}

const spans = [
  { months: 1, group: 'Months of life' },
  { months: 3, group: 'Three months' },
  { months: 6, group: 'Six months' },
  { months: 12, group: 'Years of life' },
];

function periodLabels(offset: number, span: number): Pick<AgePeriod, 'label' | 'center'> {
  const center: AgePeriod['center'] = span === 12
    ? { unit: 'Year', value: String(offset / 12 + 1) }
    : span === 1
      ? { unit: 'Month', value: String(offset + 1) }
      : { unit: 'Months', value: (offset + 1) + '–' + (offset + span) };
  let label = center.unit + ' ' + center.value;
  if (offset === 0 && span > 1) label = span === 12 ? 'First year' : 'First ' + span + ' months';
  return { label, center };
}

// Like ImprintCalendar, measure each boundary from birth. Clip presets to
// the file's sleep history, preserving blank days inside the selected range.
export function agePeriods(birthday: string, sessions: readonly SleepSession[]): AgePeriod[] {
  const birth = parseDate(birthday);
  if (!birth || !sessions.length) return [];
  const { first, last } = logRange(sessions);
  if (birthday > last) return [];
  const age = calendarAge(birthday, first);
  const firstMonth = age ? age.years * 12 + age.months : 0;
  const anniversary = (offset: number) => monthAnniversary(birth, offset).toISOString().slice(0, 10);
  const periods: AgePeriod[] = [];
  for (const { months, group } of spans) {
    let cursor = 0;
    for (let offset = firstMonth - firstMonth % months; ; offset += months) {
      const start = anniversary(offset);
      if (start > last) break;
      const next = anniversary(offset + months);
      const end = addDays(next, -1)!;
      // Sorted starts let each group skip empty periods without scanning all
      // sessions repeatedly. A sleep across an anniversary counts on both sides.
      const lower = Date.parse(start + 'T00:00');
      while (cursor < sessions.length && sessions[cursor].end <= lower) cursor++;
      if (cursor === sessions.length) break;
      if (sessions[cursor].start >= Date.parse(next + 'T00:00')) continue;
      periods.push({
        id: 'age-' + months + '-' + offset, group, ...periodLabels(offset, months),
        first: start < first ? first : start,
        last: end > last ? last : end,
        partial: start < first || end > last,
      });
    }
  }
  return periods;
}
