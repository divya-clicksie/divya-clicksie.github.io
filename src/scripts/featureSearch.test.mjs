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
  id: entry.id,
  match: featureMatcher(entry.title, entry.aliases ?? '', topic.title,
    [entry.tagline, entry.intro, ...entry.benefits.flat(), entry.note,
      ...(entry.details ?? []).flat(), ...(entry.questions ?? [])].join(' ')),
})));

function find(query) {
  const terms = featureQuery(query);
  return entries.map(({ id, match }) => ({ id, score: match(terms) }))
    .filter(result => result.score).sort((a, b) => b.score - a.score).map(result => result.id);
}

test('parent vocabulary reaches the relevant entries', () => {
  for (const [query, id] of Object.entries({
    breastfeeding: 'feeding-tracking',
    'breast milk': 'pumping-tracking',
    '  BREAST-MILK  ': 'private-pumping',
    poop: 'diaper-tracking',
    preemie: 'fenton-growth-charts',
    fever: 'temperature',
    shots: 'vaccines',
    'worldwide vaccine catalog': 'vaccines',
    'pediatric vaccines': 'vaccines',
    nanny: 'temporary-caregiver-access',
    grandma: 'shared-timers',
    doctor: 'doctor-reports',
    summary: 'doctor-reports',
  })) assert.ok(find(query).includes(id), query);
  assert.deepEqual(find('poop'), ['diaper-tracking']);
  assert.deepEqual(find('nappy'), ['diaper-tracking']);
  assert(!find('nap').includes('diaper-tracking'));
});

test('shift questions lead to the record and include free sharing', () => {
  assert.equal(directory[0].id, 'tracking');
  for (const query of ['When was the last feed?', 'last bottle', 'When did my baby last eat?',
    'last 24 hours', 'overnight', 'what time was her last bottle?', 'How much did she drink?',
    'How long since the last feed?']) {
    assert.equal(find(query)[0], 'last-feed', query);
  }
  assert.ok(find('last feed').includes('caregiver-handoff'));
  assert.equal(find('When did she wake up?')[0], 'sleep-tracking');
  assert.equal(find('When was the last diaper change?')[0], 'diaper-tracking');
  assert.deepEqual(featureQuery('Nara Baby'), ['nara', 'baby']);
});

test('Lock Screen searches distinguish the display from caregiver updates', () => {
  assert.equal(find('live activities')[0], 'live-activity-title');
  assert.deepEqual(find('live glance'), ['live-glance']);
  assert.equal(find('lock screen caregiver updates')[0], 'live-glance');
  assert.ok(find('lock screen').includes('live-activity-title'));
  assert.ok(find('lock screen').includes('live-glance'));
});

test('import searches favor migration over incidental matches', () => {
  const imports = ['nara-import', 'huckleberry-import', 'nubo-import'];
  assert.deepEqual(find('import'), imports);
  assert.deepEqual(find('switch').slice(0, 3), imports);
  assert.deepEqual(find('switching huck'), ['huckleberry-import']);
  assert.deepEqual(find('witch'), []);
});

test('common comparison terms lead to distinct capabilities', () => {
  for (const [query, id] of Object.entries({
    'sleep predictions': 'sleep-forecasts',
    'nap prediction': 'sleep-forecasts',
    'bedtime prediction': 'sleep-forecasts',
    'bedtime predictor': 'sleep-forecasts',
    'wind-down prompts': 'sleep-forecasts',
    'early nap': 'sleep-forecasts',
    'bottle amount prediction': 'bottle-suggestions',
    'natural language voice logging': 'voice',
    'voice nursing': 'voice',
    'voice tummy time': 'voice',
    'voice head circumference': 'voice',
    'voice temperature': 'voice',
    'batch voice logging': 'batch-voice-logging',
    'photo scanning': 'photo-logging',
    'daycare sheet': 'photo-logging',
    'daycare app screenshot': 'photo-logging',
    'paste screenshot': 'photo-logging',
    'clipboard': 'photo-logging',
    'handwritten log': 'photo-logging',
    'conversational AI': 'ask-nubo',
    'private AI baby assistant': 'ask-nubo',
    'AI baby tracker': 'ask-nubo',
    'mixed bottles': 'ask-nubo',
    'AI training': 'ai-training',
    'train AI models': 'ai-training',
    'multiple events': 'batch-voice-logging',
    'growth projection': 'growth-projections',
    'WHO growth charts': 'who-growth-charts',
    'private pumping': 'private-pumping',
    'temporary sitter access': 'temporary-caregiver-access',
    'log-only caregiver role': 'caregiver-logging-limited-history',
    'logging only caregiver role': 'caregiver-logging-limited-history',
    'limited-history access': 'caregiver-logging-limited-history',
    'family subscription': 'shared-plus',
    'medication log': 'medicine',
    'first foods': 'allergens',
    'reaction severity': 'allergens',
    'exposure date': 'allergens',
    'allergen confidence': 'food-introduction-planner',
    'wait windows': 'food-introduction-planner',
    're-exposure reminders': 'food-introduction-planner',
    'doctor summary': 'doctor-reports',
    'lactation consultant': 'doctor-reports',
    'png reports': 'doctor-reports',
    'trend charts': 'charts-and-averages',
    'smart averages': 'smart-averages',
    'lock screen live activities': 'live-activity-title',
    'Home Screen widgets': 'home-screen-widgets',
    'Apple Watch': 'watch',
    'CSV export': 'csv-export',
    'personal encrypted backups': 'cloud-backup',
    'restore from iCloud': 'cloud-backup',
    'manual backup': 'cloud-backup',
    'backup health': 'cloud-backup',
    'last backup': 'cloud-backup',
    'last successful backup': 'cloud-backup',
    'lost phone': 'cloud-backup',
    'moving from iOS to Android': 'nubo-import',
  })) assert.ok(find(query).includes(id), query);
  assert.ok(find('personalized insights').includes('noticed-mondays'));
  assert.ok(find('personalized insights').includes('noticed-all-week'));
});

test('feature anchors are unique and plans and platforms stay explicit', () => {
  const features = directory.flatMap(topic => topic.entries);
  const ids = [...directory.map(topic => topic.id), ...features.map(entry => entry.id)];
  assert.equal(new Set(ids).size, ids.length);

  for (const [id, plans, platforms] of [
    ['sleep-forecasts', ['Free'], ['ios', 'android']],
    ['private-pumping', ['Free'], ['ios', 'android']],
    ['voice', ['Free'], ['ios', 'android']],
    ['ask-nubo', ['Free'], ['ios', 'android']],
    ['watch', ['Free'], ['ios']],
    ['live-activity-title', ['Plus'], ['ios']],
    ['live-glance', ['Plus'], ['ios']],
    ['caregiver-handoff', ['Free'], ['ios', 'android']],
    ['noticed-mondays', ['Free'], ['ios', 'android']],
    ['noticed-all-week', ['Plus'], ['ios', 'android']],
    ['daily-rhythm', ['Free'], ['ios', 'android']],
    ['combined-daily-rhythm', ['Plus'], ['ios', 'android']],
    ['smart-averages', ['Free'], ['ios', 'android']],
    ['doctor-reports', ['Free'], ['ios', 'android']],
    ['csv-export', ['Free'], ['ios', 'android']],
    ['siri', [], ['ios']],
    ['wear-os', [], ['android']],
  ]) {
    const entry = features.find(feature => feature.id === id);
    assert.ok(entry, id);
    assert.deepEqual(entry.benefits.map(([plan]) => plan), plans, id);
    assert.deepEqual(entry.platforms, platforms, id);
  }
});

test('Journal features appear in the requested order', () => {
  const journal = directory.find(topic => topic.id === 'journal');
  assert.deepEqual(journal.entries.map(entry => entry.id), [
    'charts-and-averages', 'smart-averages', 'daily-rhythm', 'combined-daily-rhythm',
    'noticed-all-week', 'noticed-mondays', 'doctor-reports', 'imprints', 'imprints-custom',
  ]);
});
