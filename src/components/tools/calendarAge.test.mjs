import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL('./calendarAge.ts', import.meta.url))], write: false, format: 'esm',
});
const { calendarAge } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));

test('birth date is day zero and weeks count complete groups of seven days', () => {
  assert.equal(calendarAge('2025-01-01', '2025-01-01').days, 0);
  assert.deepEqual(calendarAge('2025-01-01', '2025-01-09'),
    { days: 8, weeks: 1, extraDays: 1, months: 0, years: 0, remainingDays: 8 });
});
test('clamp month end without drifting from the birth day', () => {
  assert.equal(calendarAge('2025-01-31', '2025-02-28').months, 1);
  assert.equal(calendarAge('2025-01-31', '2025-03-30').remainingDays, 30);
  assert.equal(calendarAge('2025-01-31', '2025-03-31').months, 2);
  assert.equal(calendarAge('2024-02-29', '2025-02-28').years, 1);
});
test('daylight saving changes leave calendar days intact', () => {
  assert.equal(calendarAge('2026-03-08', '2026-03-09').days, 1);
  assert.equal(calendarAge('2026-11-01', '2026-11-02').days, 1);
});
test('reject invalid and reversed dates', () => {
  for (const invalid of ['2025-02-29', '2025-01-32', '2026-01-01', '', 'invalid', '0000-01-01']) {
    assert.equal(calendarAge(invalid, '2025-12-31'), undefined);
  }
});
