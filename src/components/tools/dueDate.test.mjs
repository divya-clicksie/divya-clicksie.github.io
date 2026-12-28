import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL('./dueDate.ts', import.meta.url))],
  bundle: true, write: false, format: 'esm',
});
const { estimateDueDate } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));

const period = (date, asOf) => estimateDueDate('period', date, asOf, '2026-12-28');

test('the period start is day zero and the due date is 40 weeks later', () => {
  assert.deepEqual(period('2026-01-01', '2026-01-01'),
    { due: '2026-10-08', stage: { weeks: 0, days: 0, trimester: 'first' } });
  assert.deepEqual(period('2026-01-01', '2026-10-08').stage,
    { weeks: 40, days: 0, trimester: 'third' });
});
test('calendar days include leap day and ignore clock changes', () => {
  assert.equal(period('2024-02-29', '2024-03-08').due, '2024-12-05');
  assert.deepEqual(period('2026-03-08', '2026-03-16'),
    { due: '2026-12-13', stage: { weeks: 1, days: 1, trimester: 'first' } });
});
test('the second and third trimesters begin at 14 and 28 completed weeks', () => {
  for (const [asOf, weeks, days, trimester] of [
    ['2026-04-08', 13, 6, 'first'], ['2026-04-09', 14, 0, 'second'],
    ['2026-07-15', 27, 6, 'second'], ['2026-07-16', 28, 0, 'third'],
  ]) {
    assert.deepEqual(period('2026-01-01', asOf).stage, { weeks, days, trimester });
  }
});
test('a care team due date can be used directly, including for future appointments', () => {
  assert.deepEqual(estimateDueDate('due', '2026-10-08', '2026-04-10', '2026-02-01'),
    { due: '2026-10-08', stage: { weeks: 14, days: 1, trimester: 'second' } });
});
test('show the date alone outside the week display range, including on a later visit', () => {
  assert.deepEqual(period('2026-01-01', '2025-12-31'), { due: '2026-10-08' });
  assert.equal(period('2026-01-01', '2026-10-22').stage.weeks, 42);
  assert.deepEqual(period('2026-01-01', '2026-10-23'), { due: '2026-10-08' });
});
test('reject invalid dates, future period starts and calendar overflow', () => {
  for (const invalid of ['', '2026-02-29', '2026-02-30', 'wrong', '2026-12-29']) {
    assert.equal(period(invalid, '2026-12-28'), undefined);
  }
  assert.equal(period('2026-01-01', '2026-02-30'), undefined);
  assert.equal(estimateDueDate('due', '2026-09-31', '2026-02-01', '2026-02-01'), undefined);
  assert.equal(estimateDueDate('period', '9999-12-31', '9999-12-31', '9999-12-31'), undefined);
});
