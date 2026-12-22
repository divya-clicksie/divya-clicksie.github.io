// Run with node --test src/scripts/featureSearch.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const { outputFiles } = await build({
  stdin: {
    contents: "export * from './featureSearch'; export { directory } from '../data/featureDirectory';",
    resolveDir: fileURLToPath(new URL('.', import.meta.url)),
  },
  bundle: true, write: false, format: 'esm',
});
const { directory, featureMatcher, featureQuery } = await import(
  'data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64')
);

const entries = directory.flatMap(topic => topic.entries.map(entry => ({
  title: entry.title,
  match: featureMatcher(entry.title, entry.aliases ?? '', topic.title,
    [entry.intro, ...entry.benefits.flat()].join(' ')),
})));

function find(query) {
  const terms = featureQuery(query);
  return entries.map(({ title, match }) => ({ title, score: match(terms) }))
    .filter(result => result.score).sort((a, b) => b.score - a.score).map(result => result.title);
}

test('parent vocabulary reaches the relevant entries', () => {
  for (const [query, title] of Object.entries({
    breastfeeding: 'Nursing and bottles',
    'breast milk': 'Pumping sessions',
    '  BREAST-MILK  ': 'Private pumping',
    poop: 'Diaper tracking',
    preemie: 'Growth charts',
    fever: 'Temperature tracking',
    shots: 'Vaccine log',
    nanny: 'Temporary Caregiver Access',
    grandma: 'Shared timeline and timers',
    doctor: 'Journal summaries',
    summary: 'Journal summaries',
  })) assert.ok(find(query).includes(title), query);
  assert.deepEqual(find('poop'), ['Diaper tracking']);
  assert.deepEqual(find('nappy'), ['Diaper tracking']);
  assert(!find('nap').includes('Diaper tracking'));
});

test('shift questions lead to the record and include free sharing', () => {
  assert.equal(directory[0].id, 'tracking');
  for (const query of ['When was the last feed?', 'last bottle', 'When did my baby last eat?',
    'last 24 hours', 'overnight', 'what time was her last bottle?', 'How much did she drink?',
    'How long since the last feed?']) {
    assert.equal(find(query)[0], 'When was the last feed?', query);
  }
  assert.ok(find('last feed').includes('Caregiver handoff'));
  assert.equal(find('When did she wake up?')[0], 'Sleep tracking');
  assert.equal(find('When was the last diaper change?')[0], 'Diaper tracking');
  assert.deepEqual(featureQuery('Nara Baby'), ['nara', 'baby']);
});

test('import searches favor migration over incidental matches', () => {
  const imports = ['Nara Baby CSV import', 'Huckleberry CSV import', 'Nubo CSV import'];
  assert.deepEqual(find('import'), imports);
  assert.deepEqual(find('switch').slice(0, 3), imports);
  assert.deepEqual(find('switching huck'), ['Huckleberry CSV import']);
  assert.deepEqual(find('witch'), []);
});
