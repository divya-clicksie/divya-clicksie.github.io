// Run with node --test src/scripts/family-demo/history.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL('./history.ts', import.meta.url))], write: false, format: 'esm',
});
const {
  charts, elapsed, expireTimers, feeds, hour, log, midnight, minute, running, sampleHistory, sessions, validateEdit, week,
} = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));
const now = new Date(2026, 2, 10, 18).getTime();

test('all three charts start with seven local dates and no open timers', () => {
  const events = sampleHistory(now);
  assert.deepEqual(sampleHistory(now), events);
  assert.ok(events.every(e => (e.end ?? e.at) <= now && !running(e)));
  for (const chart of charts) {
    const days = week(events, chart, now);
    assert.equal(days.length, 7);
    days.forEach(({ day, value }, index) => {
      assert.equal(day, new Date(2026, 2, 4 + index).getTime());
      assert.ok(value > 0);
    });
  }
});

test('adding to a bottle preserves the original snapshot, time and feed count', () => {
  const first = log([], 'Mom', 'formula', now, 30);
  const more = log(first.events, 'Mom', 'formula', now + 119000, 15);
  assert.equal(first.entry.ml, 30);
  assert.deepEqual(more.entry, { ...first.entry, ml: 45 });
  const bottles = week(more.events, 'Bottles', now + 119000)[6];
  assert.equal(bottles.value, 45);
  assert.equal(bottles.rows.length, 1);
  assert.equal(log(more.events, 'Mom', 'formula', now + 2 * minute, 30).events.length, 2);
  assert.equal(log(first.events, 'Dad', 'formula', now + 1000, 30).events.length, 2);
});

test('ignore duplicate diaper taps across phones and count a wet and dirty pair once', () => {
  const { events } = log([], 'Mom', 'pee', now, 30);
  assert.ok(log(events, 'Dad', 'pee', now + 119000, 30).error);
  assert.equal(log(events, 'Dad', 'pee', now + 2 * minute, 30).events.length, 2);
  const pair = log(events, 'Mom', 'poop', now + minute, 30);
  assert.equal(pair.events.length, 2);
  assert.equal(week(pair.events, 'Diapers', now + minute)[6].value, 1);
  assert.equal(sessions(log(events, 'Mom', 'poop', now + minute + 1, 30).events).length, 2);
});

test('the first nap can be backdated, stopped from another phone and undone', () => {
  const events = sampleHistory(now);
  const before = week(events, 'Sleep', now)[6];
  const nap = log(events, 'Mom', 'sleep', now, 30, 20);
  assert.equal(nap.entry.at, now - 15 * minute);
  const current = week(nap.events, 'Sleep', now)[6];
  assert.equal(current.rows.length, before.rows.length + 1);
  assert.equal(current.value, before.value + 15 * minute);
  const wake = log(nap.events, 'Grandma', 'sleep', now + minute, 30);
  assert.ok(running(nap.entry));
  assert.equal(wake.entry.end, now + minute);
  assert.equal(log(wake.events, 'Dad', 'sleep', now + 2 * minute, 30, 10).entry.at, wake.entry.end);
  assert.deepEqual(week(events, 'Sleep', now)[6], before);
});

test('overnight sleep is split across midnights and awake gaps do not count', () => {
  const boundary = midnight(now);
  const nap = log([], 'Dad', 'sleep', boundary - 30 * minute, 30);
  const wake = log(nap.events, 'Mom', 'sleep', boundary + 10 * minute, 30);
  const restart = log(wake.events, 'Mom', 'sleep', boundary + 20 * minute, 30);
  const days = week(restart.events, 'Sleep', boundary + 25 * minute);
  assert.equal(days[5].value, 30 * minute);
  assert.equal(days[6].value, 15 * minute);
  assert.equal(days[6].rows.length, 1);
  const exact = log(nap.events, 'Dad', 'sleep', boundary, 30);
  assert.equal(week(exact.events, 'Sleep', boundary)[6].rows.length, 0);
});

test('Dad and Grandma can only read shared nursing totals in the demo', () => {
  for (const name of ['Dad', 'Grandma']) {
    for (const side of ['left', 'right']) assert.ok(log([], name, side, now, 30).error);
  }
});

test('switching nursing sides keeps one meal and only the starter controls it', () => {
  const left = log([], 'Mom', 'left', now, 30);
  assert.ok(log(left.events, 'Dad', 'right', now + minute, 30).error);
  const right = log(left.events, 'Mom', 'right', now + 8 * minute, 30);
  assert.equal(right.events.filter(running).length, 1);
  const end = log(right.events, 'Mom', 'right', now + 14 * minute, 30);
  const meals = sessions(feeds(end.events));
  assert.equal(meals.length, 1);
  assert.equal(meals[0].length, 2);
  assert.equal(elapsed(meals[0], now + hour), 14 * minute);
});

test('the Bottles chart totals only formula while the Lock Screen includes nursing', () => {
  const first = log([], 'Dad', 'formula', now, 30);
  const nursing = log(first.events, 'Mom', 'left', now + 5 * minute, 30);
  const end = log(nursing.events, 'Mom', 'left', now + 15 * minute, 30);
  assert.equal(feeds(end.events)[0].action, 'left');
  const second = log(end.events, 'Grandma', 'formula', now + hour, 60);
  const bottles = week(second.events, 'Bottles', now + hour)[6];
  assert.equal(bottles.value, 90);
  assert.deepEqual(bottles.rows, [[second.entry], [first.entry]]);
});

test('an idle demo closes timers at their limits even when the page was hidden', () => {
  const sleep = log([], 'Dad', 'sleep', now, 30);
  const both = log(sleep.events, 'Mom', 'left', now + minute, 30);
  assert.equal(expireTimers(both.events, now + 10 * minute), both.events);
  const expired = expireTimers(both.events, now + 9 * hour);
  assert.equal(expired[0].end, now + 31 * minute);
  assert.equal(expired[1].end, now + 8 * hour);
});

test('edits reject future, reversed and overlapping timers and zero amounts', () => {
  const sleep = { id: 1, person: 'Mom', action: 'sleep', at: now - hour, end: now - minute };
  const edit = changes => validateEdit([sleep], { ...sleep, ...changes }, now);
  assert.equal(edit({}), undefined);
  assert.ok(edit({ at: now + 1000 }));
  assert.ok(edit({ end: now - 2 * hour }));
  assert.ok(edit({ id: 2 }));
  assert.ok(edit({ action: 'formula', ml: 0 }));
  assert.equal(edit({ id: 2, at: sleep.end, end: now }), undefined);
});
