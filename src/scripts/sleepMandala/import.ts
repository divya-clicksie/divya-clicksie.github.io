import { parseDate, today } from '../../components/tools/calendarAge';

// Retain only sleep intervals and an optional calendar date for age-based prints.
// Match the sleep paths in Nubo iOS DataImport, with a separate generic CSV fallback.
export type SleepSource = 'huckleberry' | 'nara' | 'nubo' | 'other';
export interface SleepSession { start: number; end: number } // Unix milliseconds
export interface SleepImport {
  source: SleepSource;
  birthday?: string;
  sessions: SleepSession[];
  skipped: number;
  duplicates: number;
}

const DAY = 86_400_000;
const malformed = 'We couldn’t read the CSV. Try the original export without editing it in a spreadsheet.';
const tooLarge = 'This file is too large. Try exporting a shorter date range.';
const multiple = 'This file includes more than one profile. Export one child’s logs at a time.';

// Read one record at a time. A quoted cell may span lines or contain doubled quotes.
function* records(text: string) {
  if (text.length > 25 * 1024 * 1024) throw new Error(tooLarge);
  if (/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(text)) throw new Error(malformed);
  let index = text.startsWith('\uFEFF') ? 1 : 0;
  let count = 0;
  while (index < text.length) {
    const row: string[] = [];
    while (true) {
      const quoted = text[index] === '"';
      if (quoted) index++;
      const begin = index;
      if (quoted) {
        // Scan without recursion, including large embedded Nubo profile photos.
        while (true) {
          index = text.indexOf('"', index);
          if (index === -1) throw new Error(malformed);
          if (text[index + 1] !== '"') break;
          index += 2;
        }
      } else {
        while (index < text.length && !',\r\n"'.includes(text[index])) index++;
      }
      if (index - begin > 8 * 1024 * 1024 || row.length >= 256) throw new Error(tooLarge);
      const value = text.slice(begin, index).trim();
      row.push(quoted ? value.replace(/""/g, '"') : value);
      if (quoted) index++;
      if (text[index] !== ',') break;
      index++;
    }
    if (index < text.length && text[index] !== '\r' && text[index] !== '\n') throw new Error(malformed);
    index += text[index] === '\r' && text[index + 1] === '\n' ? 2 : 1;
    if (row.length === 1 && !row[0]) continue;
    if (++count > 100_000) throw new Error(tooLarge);
    yield row;
  }
}

// A wall clock represented as if UTC, solely to compare calendar components.
// Reject rollover (e.g. February 30) before applying any time zone.
function wallTime(value: string) {
  if (value.length !== 19) return NaN;
  const ms = Date.parse(value.replace(' ', 'T') + 'Z');
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 19).replace('T', ' ') === value ? ms : NaN;
}

function localTime(value: string) {
  const wall = wallTime(value);
  if (!Number.isFinite(wall)) return NaN;
  // Foundation's DateFormatter chooses the later instant of a repeated local hour.
  for (const sample of [wall + DAY, wall, wall - DAY]) {
    const offset = new Date(sample).getTimezoneOffset();
    const instant = wall + offset * 60_000;
    if (new Date(instant).getTimezoneOffset() === offset) return instant;
  }
  return NaN;
}

type Field = (name: string) => string;

// NuboCSVParser.profileDate reads MM/dd/yyyy from the profile's Attributes JSON.
// A missing or malformed profile must not prevent a sleep-only print.
function nuboBirthday(attributes: string): string {
  try {
    const profile = JSON.parse(attributes);
    if (typeof profile?.dob !== 'string' || profile.lifecycleState === 'expecting') return '';
    return profile.dob.trim().replace(/^(\d\d)\/(\d\d)\/(\d{4})$/, '$3-$1-$2');
  } catch {
    return '';
  }
}

function huckleberry(row: Field): SleepSession {
  const start = localTime(row('start') + ':00');
  if (row('end')) return { start, end: localTime(row('end') + ':00') };
  const duration = /^(\d+):(\d+)$/.exec(row('duration'));
  const minutes = duration && +duration[1] <= 168 && +duration[2] < 60
    ? +duration[1] * 60 + +duration[2] : NaN;
  return { start, end: start + minutes * 60_000 };
}

// Nara's epoch is in milliseconds. Its displayed second must match in the row's
// time zone. Without an epoch, neither a skipped nor a repeated hour is safe.
function naraTime(format: Intl.DateTimeFormat, display: string, epoch: string) {
  const wall = wallTime(display);
  if (!Number.isFinite(wall)) return NaN;
  function displayedAt(instant: number) {
    const parts = Object.fromEntries(format.formatToParts(instant).map(p => [p.type, p.value]));
    return Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
  }
  if (epoch) {
    const instant = Math.trunc(Number(epoch));
    return instant > 0 && instant < 8.64e15 && displayedAt(instant) === wall ? instant : NaN;
  }
  const offsets = new Set([wall - DAY, wall, wall + DAY].map(t => displayedAt(t) - t));
  const matches = [...offsets].map(offset => wall - offset).filter(t => displayedAt(t) === wall);
  return matches.length === 1 ? matches[0] : NaN;
}

function nara(row: Field, zones: Map<string, Intl.DateTimeFormat | null>): SleepSession | null {
  const zone = row('time zone');
  if (!zone || zone.length > 128) return null;
  if (!zones.has(zone)) {
    if (zones.size >= 256) throw new Error(malformed);
    try {
      zones.set(zone, new Intl.DateTimeFormat('en-US', {
        timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric',
        hour: 'numeric', minute: 'numeric', second: 'numeric',
      }));
    } catch { zones.set(zone, null); }
  }
  const format = zones.get(zone);
  if (!format) return null;
  const start = naraTime(format, row('start date/time'), row('start date/time (epoch)'));
  const end = naraTime(format, row('[sleep] end date/time'), row('[sleep] end date/time (epoch)'));
  const raw = row('[sleep] duration (seconds)');
  if (raw) {
    const duration = Number(raw);
    if (!(duration >= 0 && duration <= 604800) || Math.abs((end - start) / 1000 - Math.round(duration)) > 1) return null;
  }
  return { start, end };
}

function nubo(row: Field): SleepSession | null {
  const start = Number(row('original timestamp'));
  if (!Number.isSafeInteger(start)) return null;
  if (row('event data')) {
    // Lossless exports preserve subsecond times in Event Data.
    try {
      const event = JSON.parse(row('event data'));
      if (event?.eventName !== 'sleep' || event.startDateTime !== start || !Number.isSafeInteger(event.stopDateTime)) return null;
      return { start, end: event.stopDateTime };
    } catch { return null; }
  }
  const seconds = Number(row('duration (seconds)'));
  return Number.isInteger(seconds) && seconds <= 604800 ? { start, end: start + seconds * 1000 } : null;
}

function genericTime(value: string) {
  const match = /^(\d{4}-\d\d-\d\d)[ T](\d\d:\d\d)(:\d\d)?(\.\d+)?(Z|[+-]\d\d:\d\d)?$/.exec(value);
  if (!match) return NaN;
  const clock = match[1] + ' ' + match[2] + (match[3] || ':00');
  if (match[5]) return Number.isFinite(wallTime(clock)) ? Date.parse(value.replace(' ', 'T')) : NaN;
  return localTime(clock) + Math.floor(Number(match[4] || 0) * 1000);
}

export function parseSleepCSV(text: string): SleepImport {
  const rows = records(text);
  const headers = rows.next().value?.map(name => name.toLowerCase()) ?? [];
  const columns = new Map(headers.map((name, i) => [name, i]));
  if (columns.size !== headers.length) throw new Error(malformed);
  const has = (...names: string[]) => names.every(name => columns.has(name));
  let source: SleepSource;
  let type = 'type';
  let start = 'start', end = 'end';
  if (has('type', 'start date/time', '[sleep] end date/time', 'time zone')) {
    source = 'nara';
  } else if (has('type', 'start', 'end', 'duration', 'start condition', 'start location', 'end condition', 'notes')) {
    source = 'huckleberry';
  } else if (has('event type', 'original timestamp', 'duration (seconds)')) {
    source = 'nubo';
    type = 'event type';
  } else {
    source = 'other';
    type = ['type', 'activity', 'event type', 'event'].find(name => columns.has(name)) ?? '';
    if (has('sleep start', 'sleep end')) {
      start = 'sleep start';
      end = 'sleep end';
    } else if (!type || !has('start', 'end')) {
      throw new Error('Try a Huckleberry, Nara Baby or Nubo CSV, or a file with Type, Start and End columns.');
    }
  }

  const sessions: SleepSession[] = [];
  const seen = new Set<string>();
  const zones = new Map<string, Intl.DateTimeFormat | null>();
  const identities = new Map<string, string>();
  const idColumns = headers.filter(name => /^_?(baby|child|profile|family)([ _-]?(name|id|key))?$/.test(name));
  const naraActivities = new Map<string, string>();
  const birthColumns = headers.filter(name =>
    /^(baby|child|profile)?(birthday|birthdate|dateofbirth|dob)$/.test(name.replace(/[ _-]/g, '')));
  const birthdays = new Set<string>();
  const latest = Date.now() + DAY;
  let skipped = 0, duplicates = 0, profiles = 0;
  for (const cells of rows) {
    const row: Field = name => cells[columns.get(name) ?? -1] ?? '';
    const activity = type ? row(type).toLowerCase() : 'sleep';
    const shortProfile = source === 'nara' && activity === 'profile' && headers.at(-1) === '_activitykey'
      && cells.length === headers.length - 1;
    if (!shortProfile && cells.length !== headers.length) throw new Error(malformed);
    const isSleep = activity === 'sleep' || (source === 'other' && ['nap', 'night sleep'].includes(activity));
    if (!isSleep && activity !== 'profile') continue;
    if (activity === 'profile') {
      if (++profiles > 1) throw new Error(multiple);
      if (source === 'nara' && row('[profile] type') && row('[profile] type') !== 'CHILD') {
        throw new Error('Choose a CSV from your child’s profile.');
      }
      if (source === 'nara') birthdays.add(row('[profile] birth date'));
      if (source === 'nubo') birthdays.add(nuboBirthday(row('attributes')));
    }
    if (source === 'other' || source === 'huckleberry') {
      for (const column of birthColumns) {
        if (row(column) && birthdays.size < 2) birthdays.add(row(column));
      }
    }
    for (const name of idColumns) {
      if (source === 'nara' && name === 'profile name' && row('_profilekey')) continue;
      if (identities.has(name) && identities.get(name) !== row(name)) throw new Error(multiple);
      identities.set(name, row(name));
    }
    if (!isSleep) continue;

    const session = source === 'nara' ? nara(row, zones)
      : source === 'huckleberry' ? huckleberry(row)
      : source === 'nubo' ? nubo(row)
      : { start: genericTime(row(start)), end: genericTime(row(end)) };
    if (!session || !(session.start > 0 && session.end > session.start && session.end <= latest)) {
      skipped++;
      continue;
    }
    const key = session.start + '/' + session.end;
    if (source === 'nara' && row('_activitykey')) {
      const id = row('_activitykey');
      if (naraActivities.has(id) && naraActivities.get(id) !== key) throw new Error(malformed);
      naraActivities.set(id, key);
    }
    if (seen.has(key)) duplicates++;
    else {
      seen.add(key);
      sessions.push(session);
    }
  }
  if (!sessions.length) throw new Error(skipped
    ? 'We couldn’t match the sleep times. Try the original CSV with complete start and end dates and times.'
    : 'No sleep entries found. Export a date range that includes sleep and try again.');
  sessions.sort((a, b) => a.start - b.start || a.end - b.end);
  const result: SleepImport = { source, sessions, skipped, duplicates };
  const [birthday] = birthdays;
  // Birthdays are calendar labels. A sleep near midnight may fall on the
  // previous date in the viewer's time zone. Let the editor flag that case.
  if (birthdays.size === 1 && parseDate(birthday) && birthday <= today()) {
    result.birthday = birthday;
  }
  return result;
}
