// The sheet uses wall-clock minutes, even when the local UTC offset changes.
export const activities = ['Bottle', 'Nursing', 'Sleep', 'Diaper', 'Pump'] as const;
export type Entry = { day: string; time: string } & (
  | { kind: 'Bottle' | 'Pump'; amount: number | null; unit: 'oz' | 'mL' }
  | { kind: 'Sleep'; endDay: string; endTime: string }
  | { kind: 'Diaper'; detail: 'Wet' | 'Dirty' | 'Both' | '' }
  | { kind: 'Nursing' }
);

export function validDay(day: string) {
  return /^\d{4}-\d\d-\d\d$/.test(day) && !day.startsWith('0000') &&
    Number.isFinite(Date.parse(day)) && new Date(day).toISOString().startsWith(day);
}

const validTime = (time: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
const minute = (day: string, time = '00:00') => Date.parse(`${day}T${time}:00Z`) / 60000;

export function validEntry(row: Entry): boolean {
  if (!row || !validDay(row.day) || !validTime(row.time)) return false;
  switch (row.kind) {
    case 'Bottle':
    case 'Pump':
      return ['oz', 'mL'].includes(row.unit) && (row.amount === null ||
        (Number.isFinite(row.amount) && row.amount >= 0 && row.amount <= 999999 &&
          Math.round(row.amount * 100) / 100 === row.amount));
    case 'Diaper': return ['', 'Wet', 'Dirty', 'Both'].includes(row.detail);
    case 'Sleep': return validDay(row.endDay) && validTime(row.endTime) &&
      minute(row.endDay, row.endTime) > minute(row.day, row.time);
    case 'Nursing': return true;
    default: return false;
  }
}

export function duration(minutes: number) {
  return [minutes >= 60 && `${Math.floor(minutes / 60)} hr`, (minutes % 60 || !minutes) && `${minutes % 60} min`]
    .filter(Boolean).join(' ');
}

const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`;

function volumes(rows: Entry[], kind: 'Bottle' | 'Pump') {
  // Accumulate integer hundredths and keep units independent.
  const totals = new Map<string, number>();
  for (const row of rows) {
    if (row.kind !== kind || row.amount === null) continue;
    totals.set(row.unit, (totals.get(row.unit) ?? 0) + Math.round(row.amount * 100));
  }
  return Array.from(totals, ([unit, value]) => `${value / 100} ${unit}`).join(' + ');
}

export function dayLog(entries: Entry[], day: string) {
  const midnight = minute(day);
  const rows = entries.filter(row => row.kind === 'Sleep'
    ? minute(row.day, row.time) < midnight + 1440 && minute(row.endDay, row.endTime) > midnight
    : row.day === day
  ).sort((a, b) => minute(a.day, a.time) - minute(b.day, b.time));
  let asleep = 0;
  let through = midnight;
  for (const row of rows) {
    if (row.kind !== 'Sleep') continue;
    const start = Math.max(through, minute(row.day, row.time));
    const end = Math.min(midnight + 1440, minute(row.endDay, row.endTime));
    asleep += Math.max(0, end - start);
    through = Math.max(through, end);
  }
  const feeds = rows.filter(r => r.kind === 'Nursing' || r.kind === 'Bottle').length;
  const diapers = rows.filter(r => r.kind === 'Diaper').length;
  const pumps = rows.filter(r => r.kind === 'Pump').length;
  const totals = [
    { label: 'Feeds', missing: !feeds, value: feeds ? count(feeds, 'feed') : 'No feeds logged', detail: volumes(rows, 'Bottle') },
    { label: 'Sleep', missing: !asleep, value: asleep ? duration(asleep) : 'No sleep logged' },
    { label: 'Diapers', missing: !diapers, value: diapers ? count(diapers, 'change') : 'No diaper changes logged' },
    { label: 'Pumping', missing: !pumps, value: pumps ? count(pumps, 'session') : 'No pumping sessions logged', detail: volumes(rows, 'Pump'), pumping: true },
  ];
  return { rows, totals };
}

// Clipboard, manual copy and print all use this view. Keep the personal log intact.
export function dayForSharing(log: ReturnType<typeof dayLog>, includePumping = false) {
  if (includePumping) return log;
  return {
    rows: log.rows.filter(row => row.kind !== 'Pump'),
    totals: log.totals.filter(total => !total.pumping),
  };
}
