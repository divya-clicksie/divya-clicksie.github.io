import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL('./handoff.ts', import.meta.url))], write: false, format: 'esm',
});
const { handoffDate, handoffEntry } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));

test('events on either side of midnight use explicit calendar dates', () => {
  assert.equal(handoffEntry('2027-01-01', true, '23:50', '3 oz'), 'Dec 31, 2026, 11:50 PM · 3 oz');
  assert.equal(handoffEntry('2027-01-01', false, '00:00', ''), 'Jan 1, 2027, 12:00 AM');
  assert.equal(handoffEntry('2027-01-01', false, '12:00', ''), 'Jan 1, 2027, 12:00 PM');
  assert.equal(handoffDate('2028-03-01', true), 'Feb 29, 2028');
  assert.equal(handoffDate('2026-03-09', true), 'Mar 8, 2026');
  assert.equal(handoffDate('2026-11-02', true), 'Nov 1, 2026');
});
test('never guess the date of an undated time, or add an entry for a day selection alone', () => {
  assert.equal(handoffEntry('', false, '23:50', '3 oz'), null);
  assert.equal(handoffEntry('2026-02-29', true, '23:50', ''), null);
  assert.equal(handoffEntry('2026-01-01', true, '', ''), '');
  assert.equal(handoffEntry('2026-01-01', true, '', 'Wet'), 'Dec 31, 2025 · Wet');
  assert.equal(handoffEntry('', false, '', 'Wet'), 'Wet');
});
