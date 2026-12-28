import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL('./correctedAge.ts', import.meta.url))],
  write: false, bundle: true, format: 'esm',
});
const { correctedAges, duration } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));

const today = '2026-12-28';
const dates = { birth: '2026-01-06', due: '2026-03-31', asOf: '2026-04-14' };

test('Fenton article example works with a due date or gestation at birth', () => {
  const ages = correctedAges(dates, today);
  assert.deepEqual(ages, {
    asOf: dates.asOf, due: dates.due, gestation: 28 * 7, chronological: 14 * 7, corrected: 2 * 7, pma: 42 * 7,
  });
  assert.deepEqual(correctedAges({ birth: dates.birth, asOf: dates.asOf, weeks: 28, days: 0 }, today), ages);
});

test('before the due date, on the due date and after it', () => {
  for (const [asOf, days] of [['2026-01-06', -84], ['2026-03-30', -1], [dates.due, 0], ['2026-04-01', 1]]) {
    const ages = correctedAges({ ...dates, asOf }, today);
    assert.equal(ages.corrected, days);
    assert.equal(ages.pma, 280 + days);
    assert.equal(ages.chronological, 84 + days);
  }
});

test('a blank date uses today on each visit and future appointments work', () => {
  const saved = { ...dates, asOf: '' };
  assert.equal(correctedAges(saved, dates.due).corrected, 0);
  assert.equal(correctedAges(saved, '2026-04-01').corrected, 1);
  assert.equal(correctedAges(dates, dates.birth).corrected, 14);
});

test('extra days and leap day count through a daylight saving change', () => {
  const ages = correctedAges({ birth: '2024-02-28', weeks: 36, days: 6, asOf: '2024-03-22' }, today);
  assert.equal(ages.due, '2024-03-21');
  assert.equal(ages.corrected, 1);
  assert.equal(ages.pma, 281);
  assert.equal(ages.chronological, 23);
});

test('both input methods check the gestation range without rounding', () => {
  const atBirth = { birth: dates.birth, asOf: dates.birth };
  for (const [weeks, days, due] of [[20, 0, '2026-05-26'], [36, 6, '2026-01-28']]) {
    const ages = correctedAges({ ...atBirth, weeks, days }, today);
    assert.equal(ages.due, due);
    assert.deepEqual(ages, correctedAges({ ...atBirth, due }, today));
  }
  for (const due of ['2026-05-27', '2026-01-27', '2026-01-05', '2026-02-29', dates.birth]) {
    assert.equal(correctedAges({ ...atBirth, due }, today).field, 'due');
  }
  for (const weeks of [37, 19, 33.5, '29']) {
    assert.equal(correctedAges({ ...atBirth, weeks, days: 0 }, today).field, 'weeks');
  }
  for (const days of [7, -1, 0.5, null]) {
    assert.equal(correctedAges({ ...atBirth, weeks: 32, days }, today).field, 'days');
  }
});

test('reject future births, invalid dates and ages before birth', () => {
  for (const birth of ['2026-12-29', '2026-02-29', '', '2026-01-06T00:00Z']) {
    assert.equal(correctedAges({ ...dates, birth }, today).field, 'birth');
  }
  for (const asOf of ['2026-01-05', '2026-02-29', null, 123]) {
    assert.equal(correctedAges({ ...dates, asOf }, today).field, 'as-of');
  }
});

test('weeks and days use familiar wording', () => {
  assert.deepEqual([0, 1, 6, 7, 8, 17].map(duration),
    ['0 days', '1 day', '6 days', '1 week', '1 week and 1 day', '2 weeks and 3 days']);
});
