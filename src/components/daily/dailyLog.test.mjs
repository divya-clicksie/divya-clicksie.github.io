// Run with node --test src/components/daily/dailyLog.test.mjs (Node 20).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL('./dailyLog.ts', import.meta.url))], write: false, format: 'esm',
});
const { dayLog, validEntry } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));
const day = '2026-12-20';
const next = '2026-12-21';
const nap = { day, time: '09:14', kind: 'Sleep', endDay: day, endTime: '09:55' };
const feed = { day, time: '08:30', kind: 'Bottle', amount: 0, unit: 'oz' };

test('zero, missing and empty records are distinct', () => {
  assert.equal(dayLog([], day).rows.length, 0);
  assert.equal(dayLog([feed], day).totals[0].detail, '0 oz');
  assert.equal(dayLog([{ ...feed, amount: null }], day).totals[0].detail, '');
});
test('feeds, pumping and each unit are separate', () => {
  const logs = [feed, { ...feed, amount: 1.1 }, { ...feed, amount: 2.2 },
    { ...feed, amount: 55, unit: 'mL' }, { ...feed, kind: 'Nursing' },
    { ...feed, amount: 5, kind: 'Pump' }, { ...feed, kind: 'Diaper', detail: 'Both' }];
  const { totals } = dayLog(logs, day);
  assert.equal(totals[0].detail, '3.3 oz + 55 mL');
  assert.equal(totals[0].value, '5 feeds');
  assert.equal(totals[2].value, '1 change');
  assert.equal(totals[3].detail, '5 oz');
});
test('sleep clips at each midnight, overlaps count only once', () => {
  const night = { ...nap, time: '23:45', endDay: next, endTime: '00:30' };
  assert.equal(dayLog([nap], day).totals[1].value, '41 min');
  assert.equal(dayLog([nap, { ...nap, time: '09:30' }, night], day).totals[1].value, '56 min');
  assert.equal(dayLog([night], next).totals[1].value, '30 min');
  assert.equal(dayLog([{ ...night, endTime: '00:00' }], next).rows.length, 0);
});
test('reject invalid dates, values and backwards times', () => {
  assert.ok(validEntry(nap) && validEntry(feed));
  for (const item of [{ ...nap, time: '23:00' }, { ...nap, endTime: '24:12' }, { ...feed, day: '2026-02-29' },
    { ...feed, amount: -1 }, { ...feed, amount: 0.001 }, { ...feed, kind: 'Unknown' }]) assert.ok(!validEntry(item));
});
