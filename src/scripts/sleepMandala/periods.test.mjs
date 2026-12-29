import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL('periods.ts', import.meta.url))],
  bundle: true, write: false, format: 'esm',
});
const { agePeriods, logRange } = await import(
  'data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64')
);

process.env.TZ = 'America/Los_Angeles';
const sleep = (start, end) => ({ start: Date.parse(start), end: Date.parse(end) });
const nap = date => sleep(date + 'T12:30', date + 'T13:30');
const range = (periods, label) => {
  const period = periods.find(p => p.label === label);
  return period && [period.first, period.last, period.partial];
};

test('month-end birthdays stay anchored, even through DST and a short February', () => {
  const periods = agePeriods('2025-01-31', [nap('2025-01-31'), nap('2025-02-28'), nap('2025-03-31'), nap('2025-04-29')]);
  assert.deepEqual(range(periods, 'Month 1'), ['2025-01-31', '2025-02-27', false]);
  assert.deepEqual(range(periods, 'Month 2'), ['2025-02-28', '2025-03-30', false]);
  assert.deepEqual(range(periods, 'Month 3'), ['2025-03-31', '2025-04-29', false]);
  assert.deepEqual(range(periods, 'First 3 months'), ['2025-01-31', '2025-04-29', false]);
});

test('group months from birth, include later years and mark partial periods', () => {
  const periods = agePeriods('2024-02-29', [
    nap('2024-02-29'), nap('2024-06-01'), nap('2024-09-15'), nap('2025-02-27'), nap('2025-02-28'),
  ]);
  assert.deepEqual(range(periods, 'Months 4–6'), ['2024-05-29', '2024-08-28', false]);
  assert.deepEqual(range(periods, 'First 6 months'), ['2024-02-29', '2024-08-28', false]);
  assert.deepEqual(range(periods, 'Months 7–12'), ['2024-08-29', '2025-02-27', false]);
  assert.deepEqual(range(periods, 'First year'), ['2024-02-29', '2025-02-27', false]);
  assert.deepEqual(range(periods, 'Year 2'), ['2025-02-28', '2025-02-28', true]);
  assert.deepEqual(range(periods, 'Month 13'), ['2025-02-28', '2025-02-28', true]);
});

test('offer only periods with sleep and include a boundary day only if sleep continues into it', () => {
  const sessions = [sleep('2025-03-09T23:30', '2025-03-10T00:30'), sleep('2025-06-09T23:30', '2025-06-10T00:00')];
  assert.deepEqual(logRange(sessions), { first: '2025-03-09', last: '2025-06-09' });
  const periods = agePeriods('2025-01-10', sessions);
  assert.deepEqual(range(periods, 'Month 2'), ['2025-03-09', '2025-03-09', true]);
  assert.deepEqual(range(periods, 'Month 3'), ['2025-03-10', '2025-04-09', false]);
  assert.equal(range(periods, 'Month 4'), undefined);
  assert.equal(range(periods, 'Month 6'), undefined);
  assert.deepEqual(agePeriods('', sessions), []);
  assert.deepEqual(agePeriods('2025-06-10', sessions), []);
  assert.deepEqual(agePeriods('2025-02-29', sessions), []);
});

test('the dial shows the selected month, month range or year even for partial logs', () => {
  const sessions = ['2024-01-02', '2024-02-15', '2024-04-04', '2024-12-25', '2025-02-01'].map(nap);
  const periods = agePeriods('2024-01-01', sessions);
  for (const [label, unit, value] of [
    ['Month 1', 'Month', '1'], ['Month 2', 'Month', '2'],
    ['First 3 months', 'Months', '1–3'], ['Months 4–6', 'Months', '4–6'],
    ['First 6 months', 'Months', '1–6'], ['Months 10–12', 'Months', '10–12'],
    ['First year', 'Year', '1'], ['Year 2', 'Year', '2'],
  ]) {
    assert.deepEqual(periods.find(p => p.label === label)?.center, { unit, value });
  }
});
