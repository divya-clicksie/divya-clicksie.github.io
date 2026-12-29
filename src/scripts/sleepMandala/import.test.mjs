// Run with node --test src/scripts/sleepMandala/import.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL('import.ts', import.meta.url))],
  bundle: true, write: false, format: 'esm',
});
const { parseSleepCSV: parse } = await import(
  'data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64')
);

// Synthetic data shaped like the iOS DataImport fixtures. The importing phone
// deliberately uses a different time zone from the Nara rows.
process.env.TZ = 'America/New_York';
const huckleberry = 'Type,Start,End,Duration,Start Condition,Start Location,End Condition,Notes';
const sleep = 'Sleep,2025-02-03 13:00,2025-02-03 14:05,01:04,,,,';
const nara = 'Type,Profile Name,Start Date/time,Start Date/time (Epoch),Time Zone,[Sleep] Duration (Seconds),[Sleep] End Date/time,[Sleep] End Date/time (Epoch),[Profile] Type,_familyKey,_profileKey,_activityKey';
const profile = 'Profile,Example,,,,,,,CHILD,f1,p1'; // Nara omits the last empty cell.
const start = Date.parse('2025-11-02T08:30:00Z');
const end = Date.parse('2025-11-02T09:45:00Z');
const hour = '2025-11-02 01:30:00';
const naraSleep = ['Sleep', 'Example', hour, start, 'America/Los_Angeles', 4500,
  '2025-11-02 01:45:00', end, '', 'f1', 'p1', 's1'].join(',');

test('Huckleberry reads eight or nine columns, prefers End over rounded Duration and ignores unrelated logs', () => {
  const expected = { source: 'huckleberry', sessions: [
    { start: Date.parse('2025-02-03T18:00:00Z'), end: Date.parse('2025-02-03T19:05:00Z') },
  ], skipped: 0, duplicates: 0 };
  assert.deepEqual(parse(huckleberry + '\n' + sleep), expected);
  const csv = [
    '\uFEFF' + huckleberry + ',Logged By',
    'Feed,2025-02-03 09:00,,,Breast Milk,Bottle,2oz,"Milk, ""finished""\nthen slept",A',
    sleep + '🌙,B',
  ].join('\r\n');
  assert.deepEqual(parse(csv), expected);
});

test('Huckleberry sorts across midnight, uses duration only with blank End and counts unusable sleeps', () => {
  const result = parse([
    huckleberry, sleep, sleep,
    'Sleep,2025-02-02 23:45,,1:30,,,,',
    'Sleep,2025-02-03 09:30,bad,1:00,,,,',
    'Sleep,2025-02-30 09:30,,1:00,,,,',
    'Sleep,2025-02-03 09:30,,0:60,,,,',
    'Sleep,2025-02-03 09:30,,,,,,',
    'Sleep,2025-02-03 09:30,2025-02-03 09:30,,,,,',
    'Sleep,3025-02-03 09:30,,1:30,,,,',
  ].join('\n'));
  assert.equal(result.skipped, 6);
  assert.equal(result.duplicates, 1);
  assert.equal(result.sessions.length, 2);
  assert.equal(result.sessions[0].end - result.sessions[0].start, 90 * 60000);
  assert.equal(result.sessions[0].end, Date.parse('2025-02-03T06:15:00Z'));
});

test('Huckleberry follows Foundation DateFormatter through skipped and repeated hours', () => {
  const result = parse([huckleberry, 'Sleep,2025-03-09 02:30,,00:15,,,,', 'Sleep,2025-11-02 01:30,,00:15,,,,'].join('\n'));
  assert.equal(result.skipped, 1);
  assert.equal(result.sessions[0].start, Date.parse('2025-11-02T06:30:00Z'));
});

test('Nara validates epoch in source zone and preserves both sides of DST rollback', () => {
  assert.deepEqual(parse([nara, naraSleep, profile].join('\n')), {
    source: 'nara', sessions: [{ start, end }], skipped: 0, duplicates: 0,
  });
  const result = parse([
    nara, profile, naraSleep,
    naraSleep.replace(start, ''), // ambiguous
    naraSleep.replace('4500', '4502'),
    naraSleep.replace(hour, '2025-11-02 02:30:00'),
    naraSleep.replace('America/Los_Angeles', 'NoZone'),
    naraSleep.replace(end, end / 1000), // seconds instead of milliseconds
  ].join('\n'));
  assert.equal(result.skipped, 5);
});

test('Nara accepts unambiguous local times without epoch and one second of rounding', () => {
  const result = parse([nara, profile,
    'Sleep,Example,2025-03-09 00:30:00,,America/Los_Angeles,7199,2025-03-09 03:30:00,,,f1,p1,s1',
    'Sleep,Example,2025-03-09 02:30:00,,America/Los_Angeles,,2025-03-09 03:30:00,,,f1,p1,s2',
    'Pump,Parent,,,,,,,,f1,p2,s3',
  ].join('\n'));
  assert.equal(result.skipped, 1);
  assert.equal(result.sessions[0].end - result.sessions[0].start, 2 * 3600000);
});

test('Nara and generic files cannot combine different profiles', () => {
  for (const other of [profile, naraSleep.replace('p1', 'p2'), naraSleep.replace('f1', 'f2')]) {
    assert.throws(() => parse([nara, profile, naraSleep, other].join('\n')), /one child/);
  }
  for (const name of ['Baby', 'Child ID', 'profile_name', 'babyName']) {
    assert.throws(() => parse(name + ',Type,Start,End\nA,Sleep,,\nB,Sleep,,'), /one child/);
  }
  assert.throws(() => parse([nara, profile.replace('CHILD', 'ADULT'), naraSleep].join('\n')), /child’s profile/);
  const conflicting = naraSleep.replace('4500', '4560').replace(end, end + 60000).replace('01:45', '01:46');
  assert.throws(() => parse([nara, profile, naraSleep, conflicting].join('\n')), /original export/);
});

test('Nubo legacy and lossless CSVs use original timestamps and exact stops', () => {
  const header = 'Event Type,Original Timestamp,Duration (seconds)';
  assert.equal(parse([header, ['Sleep', start, 4500]].join('\n')).sessions[0].end, end);
  const event = JSON.stringify({ eventName: 'sleep', startDateTime: start, stopDateTime: end + 73 });
  const result = parse([header + ',Event Data,Attributes', 'profile,,,,"' + 'a'.repeat(3_000_000) + '"',
    ['Sleep', start, 4500, '"' + event.replaceAll('"', '""') + '"', ''],
    ['Sleep', start, 4500, 'invalid', ''],
  ].join('\r'));
  assert.equal(result.source, 'nubo');
  assert.equal(result.sessions[0].end, end + 73);
  assert.equal(result.skipped, 1);
});

test('other trackers require explicit sleep and unambiguous dates', () => {
  const result = parse(['Activity,Start,End', 'Nap,2025-11-02T01:30:00-07:00,2025-11-02T09:45Z',
    'Sleep,2025-02-30 01:00,2025-03-03 01:30',
    'Feed,2025-11-02 13:00,2025-11-02 14:30',
  ].join('\n'));
  assert.deepEqual(result, { source: 'other', sessions: [{ start, end }], skipped: 1, duplicates: 0 });
  assert.equal(parse('Sleep Start,Sleep End\n2025-01-01 01:00,2025-01-01 02:00').sessions.length, 1);
  assert.throws(() => parse('Start,End\n2025-01-01 01:00,2025-01-01 02:00'), /Type, Start and End/);
  assert.throws(() => parse('Type,Start,End\nSleep,01/02/2025 13:00,01/02/2025 14:30'), /sleep times/);
});

test('empty, malformed and oversized files never echo cell values', () => {
  for (const text of ['', 'private', huckleberry, huckleberry + ',TYPE\n' + sleep + ',private',
    huckleberry + '\n' + sleep + '"private', huckleberry + '\n' + sleep + 'private"',
    huckleberry + '\n' + sleep + ',private', huckleberry + '\n' + sleep + '\0private',
    'private,'.repeat(256) + 'x', 'private\n'.repeat(1_000_000) + 'x'.repeat(19_000_000)]) {
    assert.throws(() => parse(text), error => error instanceof Error && !error.message.includes('private'));
  }
});

test('Nara reads the calendar birthday on the profile, even when it follows sleep rows', () => {
  const withBirthday = date => parse([
    nara.replace('[Profile] Type', '[Profile] Birth Date,[Profile] Type'),
    naraSleep.replace(',,f1', ',,,f1'), profile.replace('CHILD', date + ',CHILD'),
  ].join('\n'));
  assert.equal(withBirthday('2024-02-29').birthday, '2024-02-29');
  for (const value of ['2023-02-29', '12/01/2024', '3025-11-03', '']) {
    assert.equal(withBirthday(value).birthday, undefined);
    assert.equal(withBirthday(value).sessions.length, 1);
  }
});

test('Nubo reads MM/dd/yyyy from profile Attributes, never the due date or other profile fields', () => {
  const withProfile = attrs => parse([
    'Event Type,Original Timestamp,Duration (seconds),Attributes',
    'Sleep,' + start + ',4500,',
    'profile,,,"' + JSON.stringify(attrs).replaceAll('"', '""') + '"',
  ].join('\n'));
  const result = withProfile({ name: 'Example', dob: '03/04/2025', dueDate: '03/05/2025' });
  assert.equal(result.birthday, '2025-03-04');
  assert.ok(!JSON.stringify(result).includes('Example'));
  assert.equal(withProfile({ dueDate: '01/01/2025' }).birthday, undefined);
  assert.equal(withProfile({ dob: '02/29/2025' }).birthday, undefined);
  const midnight = parse('Event Type,Original Timestamp,Duration (seconds),Attributes\n' +
    'Sleep,1735689600000,60,\nprofile,,,"{""dob"":""01/01/2025""}"');
  assert.equal(midnight.birthday, '2025-01-01');
});

test('birthdays are optional, never guessed from logs, and conflicting or ambiguous dates stay blank', () => {
  assert.equal(parse(huckleberry + '\n' + sleep).birthday, undefined);
  const base = 'Type,Start,End,Date of birth\nSleep,2025-04-01 10:00,2025-04-01 11:00,';
  assert.equal(parse(base + '2025-01-01').birthday, '2025-01-01');
  assert.equal(parse(base + '01/02/2025').birthday, undefined);
  assert.equal(parse(base + '2025-01-01\nSleep,2025-04-01 12:00,2025-04-01 13:00,2025-02-01').birthday, undefined);
});
