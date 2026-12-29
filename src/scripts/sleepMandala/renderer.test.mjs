// Run with node --test src/scripts/sleepMandala/renderer.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL('renderer.ts', import.meta.url))],
  bundle: true, write: false, format: 'esm', loader: { '.svg': 'text' },
});
const { prepareMandala, formatDuration, palettes } = await import(
  'data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64')
);

process.env.TZ = 'America/Los_Angeles';
const minute = 60_000;
const date = (day, minutes = 0) => new Date(2025, 0, 1 + day, 0, minutes).getTime();
const sleep = (day, minutes, length) => ({ start: date(day, minutes), end: date(day, minutes + length) });

// Adapted from the iOS ImprintHistoryTests overlap and midnight fixtures.
test('clip the first and last days, union duplicates and overlaps, keep empty days', () => {
  const sessions = [
    sleep(7, 30, 90), sleep(6, 1380, 120), sleep(-1, 1425, 40),
    sleep(6, 1380, 120), sleep(5, 1435, 5), sleep(8, 0, 30),
  ];
  const data = prepareMandala(sessions, date(0, 30), date(7, 30));
  assert.equal(data.days.length, 8);
  assert.equal(data.loggedDays, 4);
  assert.equal(data.duration, 210 * minute);
  assert.deepEqual(data.days[0].marks, [sleep(0, 0, 25)]);
  assert.deepEqual(data.days[1].marks, []);
  assert.deepEqual(data.days[5].marks, [sleep(5, 1435, 5)]);
  assert.deepEqual(data.days[6].marks, [sleep(6, 1380, 60)]);
  assert.deepEqual(data.days[7].marks, [sleep(7, 0, 120)]);
  assert.deepEqual(prepareMandala(sessions, date(6), date(6)).days, [data.days[6]]);
  assert.deepEqual(sessions[1], sleep(6, 1380, 120));
});

test('merge touching intervals without bridging a pause or rounding up narrow bands', () => {
  const data = prepareMandala([
    sleep(0, 1, 5), sleep(0, 6, 5), sleep(0, 12, 5), sleep(0, 80, 0), sleep(0, 90, -1),
  ], date(0), date(0));
  assert.deepEqual(data.days[0].marks, [sleep(0, 1, 10), sleep(0, 12, 5)]);
  assert.equal(data.duration, 15 * minute);
  assert.ok(data.hasShortSleep);
  assert.equal(prepareMandala([sleep(0, 1, 15)], date(0), date(0)).hasShortSleep, false);
  assert.ok(prepareMandala([sleep(0, 1430, 100)], date(0), date(1)).hasShortSleep);
});

test('use elapsed time on 23 and 25 hour local days, including the repeated hour', () => {
  for (const [month, day, hours] of [[3, 10, 23], [11, 3, 25]]) {
    const start = new Date(2024, month - 1, day).getTime();
    const end = new Date(2024, month - 1, day + 1).getTime();
    const data = prepareMandala([{ start, end }], start, end);
    assert.equal(data.days.length, 2);
    assert.equal(data.loggedDays, 1);
    assert.equal(data.days[0].next, end);
    assert.equal(data.duration, hours * 60 * minute);
  }
  const start = Date.parse('2024-11-03T01:15:00-07:00');
  const end = Date.parse('2024-11-03T01:15:00-08:00');
  assert.equal(prepareMandala([{ start, end }], start, end).duration, 60 * minute);
});

test('preserve all dates for long periods, including leap day, and reject reversed dates', () => {
  const start = new Date(2024, 0, 1).getTime();
  const end = new Date(2025, 11, 31).getTime();
  const data = prepareMandala([sleep(0, 0, 30)], start, end);
  assert.equal(data.days.length, 731);
  assert.equal(data.days[366].date, date(0));
  assert.equal(data.loggedDays, 1);
  assert.throws(() => prepareMandala([], end, start), RangeError);
});

test('the original Midnight colors match Core Graphics Generic RGB to sRGB output', () => {
  const [midnight] = palettes;
  assert.equal(midnight.id, 'midnight');
  assert.equal(midnight.paper, '#133d54');
  assert.equal(midnight.ink, '#fff5df');
  assert.equal(midnight.gold, '#edc582');
  assert.deepEqual([0, 0.25, 0.5, 0.75, 1].map(midnight.band),
    ['#f4d59c', '#f8ba8c', '#fd9d7c', '#cab8a7', '#92d2d0']);
  for (const palette of palettes) {
    assert.equal(palette.band(0), palette.primary);
    assert.equal(palette.band(0.5), palette.secondary);
    assert.equal(palette.band(1), palette.accent);
  }
});

test('sleep totals use the app’s duration style', () => {
  assert.equal(formatDuration(59_900), '59s');
  assert.equal(formatDuration(119_900), '1m');
  assert.equal(formatDuration(60 * minute), '1h');
  assert.equal(formatDuration(61 * minute), '1h 1m');
});
