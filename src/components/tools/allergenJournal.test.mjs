import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL('./allergenJournal.ts', import.meta.url))], write: false, format: 'esm',
});
const { allergens, displayDate, reportSections, restoreJournal, summarize, validEntry } =
  await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));

const milk = {
  kind: 'exposure', allergen: 'Milk', when: '2024-02-29T23:57', food: 'Yogurt',
  reaction: 'Unsure', details: 'Red cheeks', notes: 'Ask at next visit',
};
const plan = { kind: 'plan', allergen: 'Sesame', when: '2027-04-30' };
const now = '2026-05-12T10:30';
const report = (summary, details) => JSON.stringify(reportSections(summary, details));

test('counts each group once, including repeat exposures and uncertain observations', () => {
  const later = { ...milk, when: '2024-03-01T00:03', food: 'Cheese', reaction: 'None', details: '' };
  const summary = summarize([milk, later, plan]);
  assert.equal(summary.groups.length, 9);
  assert.equal(summary.introduced.length, 1);
  assert.deepEqual(summary.introduced[0].history, [later, milk]);
  assert.equal(summarize(allergens.map(([allergen]) => ({ ...milk, allergen }))).introduced.length, 9);
});

test('plans are ordered and never become exposures, including on dates in the past', () => {
  const earlier = { ...plan, when: '2025-06-12' };
  const summary = summarize([plan, earlier]);
  assert.deepEqual(summary.plans, [earlier, plan]);
  assert.equal(summary.introduced.length, 0);
  assert.match(report(summary, false), /Planned dates only/);
});

test('preserves entered clock time and day across midnight, noon and leap day', () => {
  assert.equal(displayDate(milk.when), 'Feb 29, 2024 at 11:57 pm');
  assert.equal(displayDate('2024-03-01T00:03'), 'Mar 1, 2024 at 12:03 am');
  assert.equal(displayDate('2024-03-01T12:00'), 'Mar 1, 2024 at 12:00 pm');
});

test('rejects invalid dates, unknown groups, unknown reactions and future exposures', () => {
  assert.equal(validEntry(milk, now), true);
  assert.equal(validEntry(plan, now), true);
  assert.equal(validEntry({ ...milk, when: now }, now), true);
  for (const when of ['2025-02-29T00:00', '2024-12-01T24:00', '2026-05-12T10:31', '2025-10-01', '']) {
    assert.equal(validEntry({ ...milk, when }, now), false);
  }
  for (const row of [null, {}, { ...milk, allergen: 'unknown' }, { ...milk, reaction: 'none' },
    { ...milk, reaction: 'None' }, { ...milk, notes: 5 }, { ...plan, when: '2025-04-31' }]) {
    assert.equal(validEntry(row, now), false);
  }
});

test('requires valid explicit consent and a supported data version to restore any entries', () => {
  const saved = { version: 1, remember: true, entries: [milk, plan] };
  assert.deepEqual(restoreJournal(JSON.stringify(saved)), saved.entries);
  for (const invalid of [{ ...saved, remember: false }, { ...saved, version: 2 }, { ...saved, entries: [milk, null] }]) {
    assert.equal(restoreJournal(JSON.stringify(invalid)), undefined);
  }
  assert.equal(restoreJournal('{bad json'), undefined);
});

test('copies and printouts omit sensitive details unless the parent chooses to include them', () => {
  const summary = summarize([milk, plan]);
  const basic = report(summary, false);
  assert.match(basic, /Milk · 1 exposure/);
  assert.doesNotMatch(basic, /yogurt|unsure|red cheeks|ask at next visit/i);
  for (const detail of ['Yogurt', 'Unsure', 'Red cheeks', 'Ask at next visit']) {
    assert.ok(report(summary, true).includes(detail));
  }
});
