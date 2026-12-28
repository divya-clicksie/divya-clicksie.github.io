import { addDays, day, parseDate } from './calendarAge';

const termDays = 40 * 7;

export function estimateDueDate(method: 'period' | 'due', date: string, asOf: string, today: string) {
  if (!parseDate(date) || !parseDate(asOf) || !parseDate(today)) return;
  if (method === 'period' && date > today) return;

  // A date supplied by the care team anchors 40 weeks without inferring a period date.
  const due = method === 'period' ? addDays(date, termDays) : date;
  if (!due) return;
  const elapsed = termDays + (Date.parse(asOf) - Date.parse(due)) / day;

  // Keep historical estimates useful without assigning a trimester to an unrelated date.
  if (elapsed < 0 || elapsed > 42 * 7) return { due };
  const weeks = Math.floor(elapsed / 7);
  const trimester = weeks < 14 ? 'first' : weeks < 28 ? 'second' : 'third';
  return { due, stage: { weeks, days: elapsed % 7, trimester } };
}
