import { addDays, day, parseDate } from './calendarAge';

type Inputs = { birth: string; asOf: string } & (
  { due: string } | { weeks: number; days: number }
);

export function correctedAges(input: Inputs, today: string) {
  const birth = parseDate(input.birth);
  if (!birth || input.birth > today) {
    return { field: 'birth', error: 'Choose a birth date no later than today.' };
  }

  const asOf = input.asOf === '' ? today : input.asOf;
  const end = parseDate(asOf);
  if (!end || end < birth) {
    return { field: 'as-of', error: 'For “Age on”, choose the birth date or a later date.' };
  }

  const dueAt = 40 * 7;
  let due: string;
  let gestation: number;
  if ('due' in input) {
    const date = parseDate(input.due);
    if (!date || date <= birth) {
      return { field: 'due', error: 'Enter the original due date, which comes after an early birth.' };
    }
    due = input.due;
    gestation = dueAt - (date.getTime() - birth.getTime()) / day;
    if (gestation < 20 * 7 || gestation >= 37 * 7) {
      return { field: 'due', error: 'Check both dates. This calculator covers births from 20 weeks through 36 weeks and 6 days of pregnancy.' };
    }
  } else {
    const { weeks, days } = input;
    if (!Number.isInteger(weeks) || weeks < 20 || weeks > 36) {
      return { field: 'weeks', error: 'Enter 20 to 36 completed weeks of pregnancy at birth.' };
    }
    if (!Number.isInteger(days) || days < 0 || days > 6) {
      return { field: 'days', error: 'Enter 0 to 6 extra days.' };
    }
    gestation = weeks * 7 + days;
    const estimated = addDays(input.birth, dueAt - gestation);
    if (!estimated) return { field: 'birth', error: 'Check the year of birth.' };
    due = estimated;
  }

  // Keep the sign until display. A negative offset means the selected day precedes the due date.
  const chronological = (end.getTime() - birth.getTime()) / day;
  const pma = gestation + chronological;
  return { asOf, due, gestation, chronological, corrected: pma - dueAt, pma };
}

export function duration(total: number) {
  const weeks = Math.floor(total / 7);
  const days = total % 7;
  const dayText = days + (days === 1 ? ' day' : ' days');
  if (!weeks) return dayText;
  return weeks + (weeks === 1 ? ' week' : ' weeks') + (days ? ' and ' + dayText : '');
}
