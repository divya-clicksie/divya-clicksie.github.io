// The three phones read the same events. Navigation, lock state and chart
// selection belong to each phone separately and never change this history.
export const people = ['Mom', 'Dad', 'Grandma'] as const;
export type Person = typeof people[number];
export const cards = {
  sleep: { name: 'Sleep', actions: ['sleep'] },
  diaper: { name: 'Diaper', actions: ['pee', 'poop'] },
  formula: { name: 'Formula feed', actions: ['formula'] },
  nursing: { name: 'Nursing', actions: ['left', 'right'] },
  bath: { name: 'Bath', actions: ['bath'] },
} as const;
export type Card = keyof typeof cards;
export type Action = typeof cards[Card]['actions'][number];
export const charts = ['Bottles', 'Sleep', 'Diapers'] as const;
export type Chart = typeof charts[number];
export const chartForCard: Partial<Record<Card, Chart>> = {
  formula: 'Bottles', sleep: 'Sleep', diaper: 'Diapers',
};
export const minute = 60_000;
export const hour = 60 * minute;
export type Entry = {
  id: number;
  person: Person;
  action: Action;
  at: number;
  end?: number;
  ml?: number;
};
export const category = (action: Action): Card => {
  if (action === 'left' || action === 'right') return 'nursing';
  if (action === 'pee' || action === 'poop') return 'diaper';
  return action;
};
export const isTimer = (a: Action) => a === 'sleep' || category(a) === 'nursing';
export const running = (e: Entry) => isTimer(e.action) && e.end == null;
export const newest = (a: Entry, b: Entry) => b.at - a.at || b.id - a.id;
export const forCard = (events: Entry[], card: Card) => events.filter(e => category(e.action) === card);
// A Lock Screen shows the most recent feed of either kind. The Bottles
// chart measures formula volume only, independent of nursing sessions.
export const feeds = (events: Entry[]) => events.filter(e => e.action === 'formula' || category(e.action) === 'nursing');

// Use calendar boundaries for charts, elapsed time for timers and Last 24 hours.
export function midnight(time: number, shift = 0) {
  const d = new Date(time);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + shift).getTime();
}

// Fictional history for six full calendar days plus today. Seed the preceding
// day too so a sleep crossing the first midnight has a real start.
export function sampleHistory(now: number): Entry[] {
  const result: Entry[] = [];
  const base = Math.floor(now / minute) * minute;
  for (let d = 0; d <= 7; d++) {
    const anchor = base - d * 24 * hour;
    function add(action: Action, ago: number, person: Person, amount?: number) {
      const at = anchor - ago * minute;
      const event: Entry = { id: result.length + 1, person, action, at };
      if (isTimer(action)) event.end = at + amount! * minute;
      if (action === 'formula') event.ml = amount;
      result.push(event);
    }
    const drift = (d * 17) % 31;
    // Leave room for a new sleep, including a 15 minute backdate, to appear
    // as a distinct entry under the app's 30 minute grouping rule.
    const naps = [[48 + drift, 50], [158, 44], [306, 88], [458, 95], [628, 134],
      [808, 136 + drift], [1024, 138], [1230, 140 - drift]];
    for (const [wake, length] of naps) add('sleep', wake + length, 'Dad', length);
    const changes = [45, 151, 300, 459, 620, 800, 1020, 1228].slice(0, 8 - d % 3);
    changes.forEach((t, i) => add(i % 3 === 1 ? 'poop' : 'pee', t + drift, people[i % 3]));
    const bottles = [120, 440, 790, 1200].slice(0, d % 3 === 1 ? 3 : 4);
    for (const time of bottles) add('formula', time, 'Dad', 75 + 15 * ((d + time + 1) % 3));
    for (const time of [240, 590, 1000, 1410].slice(0, 4 - d % 2)) {
      add('left', time + 14, 'Mom', 8);
      add('right', time + 6, 'Mom', 6);
    }
    if (d % 2 === 0) add('bath', 22 * 60, 'Mom');
  }
  return result.sort(newest);
}

export function log(events: Entry[], person: Person, action: Action, now: number, increment: number, earlier = 0) {
  const card = category(action);
  if (card === 'nursing' && person !== 'Mom') {
    return { error: 'Use Mom’s phone to log nursing.' };
  }
  const previous = events.find(e => category(e.action) === card);
  const entry: Entry = { id: Math.max(0, ...events.map(e => e.id)) + 1, at: now, person, action };
  if (card === 'diaper' && events.some(e => e.action === action && now - e.at < 2 * minute)) {
    return { error: 'Already logged in the last two minutes.' };
  }
  if (action === 'formula') {
    if (previous?.person === person && now - previous.at < 2 * minute) {
      const updated = { ...previous, ml: previous.ml! + increment };
      return { events: events.map(e => e === previous ? updated : e), entry: updated };
    }
    entry.ml = increment;
  }
  if (previous && running(previous)) {
    const stopped = { ...previous, end: now };
    const closed = events.map(e => e === previous ? stopped : e);
    if (action === previous.action) return { events: closed, entry: stopped };
    return { events: [entry, ...closed], entry };
  }
  if (action === 'sleep' && earlier) {
    entry.at = Math.max(previous?.end ?? 0, now - Math.min(earlier, 15) * minute);
  }
  return { events: [entry, ...events].sort(newest), entry };
}

export function expireTimers(events: Entry[], now: number) {
  const expired = events.filter(running).filter(e => now >= limit(e));
  function limit(e: Entry) {
    return e.at + (e.action === 'sleep' ? 8 * hour : 30 * minute);
  }
  return expired.length ? events.map(e => expired.includes(e) ? { ...e, end: limit(e) } : e) : events;
}

export function validateEdit(events: Entry[], changed: Entry, now: number): string | undefined {
  if (!Number.isFinite(changed.at) || changed.at > now) return 'Choose a start time up to now.';
  if (changed.end != null && (!Number.isFinite(changed.end) || changed.end < changed.at || changed.end > now)) {
    return 'The end must be between the start and now.';
  }
  if (changed.action === 'formula' && !(changed.ml! > 0)) return 'Enter an amount above zero.';
  if (isTimer(changed.action) && events.some(e =>
    e.id !== changed.id && category(e.action) === category(changed.action) &&
    e.at < (changed.end ?? Infinity) && changed.at < (e.end ?? Infinity)
  )) return 'These times overlap another timer for the same activity.';
}

// Keep the original editable segments, but count adjacent nursing sides as
// one meal and an unambiguous wet + dirty pair as one change.
export function sessions(events: Entry[]): Entry[][] {
  const groups: Entry[][] = [];
  const last = new Map<Card, Entry[]>();
  const diapers = forCard(events, 'diaper');
  const matches = (e: Entry) => diapers.filter(other =>
    other.action !== e.action && Math.abs(other.at - e.at) <= minute);
  for (const e of events) {
    const card = category(e.action);
    const prev = last.get(card);
    const next = prev?.[prev.length - 1];
    if (prev && next) {
      const gap = next.at - (e.end ?? e.at);
      const pair = card === 'diaper' && prev.length === 1 && matches(e).length === 1 &&
        matches(e)[0] === next && matches(next).length === 1;
      const nursing = card === 'nursing' && next.person === e.person && gap <= 15 * minute;
      if (pair || nursing || (card === 'sleep' && gap < 30 * minute)) {
        prev.push(e);
        continue;
      }
    }
    const group = [e];
    groups.push(group);
    last.set(card, group);
  }
  return groups;
}

export function elapsed(group: Entry[], now: number, from = -Infinity, to = Infinity) {
  return group.reduce((sum, e) => sum + Math.max(0, Math.min(to, e.end ?? now) - Math.max(e.at, from)), 0);
}

export function week(events: Entry[], chart: Chart, now: number) {
  const groups = sessions(events.filter(e => chartForCard[category(e.action)] === chart));
  return Array.from({ length: 7 }, (_, i) => {
    const day = midnight(now, i - 6);
    const next = midnight(day, 1);
    const rows = groups.filter(group => {
      const start = group[group.length - 1].at;
      if (chart === 'Sleep') return group.some(e => e.at < next && (e.end ?? now) >= day && (e.at >= day || (e.end ?? now) > day));
      return start >= day && start < next;
    });
    const value = chart === 'Sleep' ? rows.reduce((sum, group) => sum + elapsed(group, now, day, next), 0)
      : chart === 'Bottles' ? rows.reduce((sum, [bottle]) => sum + bottle.ml!, 0)
      : rows.length;
    return { day, rows, value };
  });
}
