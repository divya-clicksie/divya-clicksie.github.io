// Run with node --test src/scripts/featureMatrix.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const { outputFiles } = await build({
  stdin: {
    contents: "export { apps, groups, statuses, planLabel } from '../data/featureMatrix'; export { directory } from '../data/featureDirectory';",
    resolveDir: fileURLToPath(new URL('.', import.meta.url)),
  },
  bundle: true, write: false, format: 'esm',
});
const { apps, groups, statuses, planLabel, directory } = await import(
  'data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64')
);

const rows = groups.flatMap(group => group.features);
const features = directory.flatMap(topic => topic.entries);

test('the comparison includes only the four requested apps and valid cell statuses', () => {
  assert.deepEqual(apps, ['nubo', 'huckleberry', 'nara', 'nighp']);
  for (const row of rows) {
    assert.deepEqual(Object.keys(row.plans).sort(), [...apps].sort(), row.label);
    for (const plan of Object.values(row.plans)) assert.ok(plan in statuses, row.label);
  }
  const anchors = groups.map(group => group.id).concat(rows.flatMap(row => row.anchor ? [row.anchor] : []));
  assert.equal(new Set(anchors).size, anchors.length);
});

test('Ask Nubo is a free beta for log questions, separate from parenting advice', () => {
  const answers = rows.find(row => row.anchor === 'ask-nubo');
  const offline = rows.find(row => row.anchor === 'offline-ai');
  assert.equal(planLabel(answers, 'nubo'), 'Free (beta)');
  assert.equal(planLabel(offline, 'nubo'), 'Free (beta)');
  assert.equal(planLabel(answers, 'huckleberry'), 'Paid');
  assert.equal(planLabel(offline, 'huckleberry'), 'Unverified');
  assert.equal(rows.find(row => row.label === 'Freeform AI parenting advice').plans.nubo, 'unavailable');
});

test('new comparison rows show the same Nubo plan as the feature directory', () => {
  for (const id of [
    'shared-timers', 'shared-plus', 'smart-sessions', 'food-introduction-planner',
    'smart-averages', 'noticed-mondays', 'doctor-reports', 'csv-export', 'ask-nubo',
  ]) {
    const row = rows.find(row => row.anchor === id);
    const feature = features.find(feature => feature.id === id);
    assert.ok(row && feature, id);
    assert.equal(row.plans.nubo, feature.benefits[0][0] === 'Free' ? 'free' : 'paid', id);
  }
  assert.equal(rows.find(row => row.label === 'Single activity timeline chart').plans.nubo, 'free');
  assert.equal(rows.find(row => row.label === 'Multi-activity timeline chart').plans.nubo, 'paid');
  assert.equal(rows.find(row => row.label === 'Wear OS smartwatch logging').plans.nubo, 'planned');
});

test('high-intent free features agree in the app directory and comparison matrix', () => {
  const decisions = [
    ['Natural-language voice logging', 'voice'],
    ['Unlimited caregiver invites', 'family-sharing'],
    ['Caregiver-specific log attribution', 'caregiver-log-attribution'],
    ['Temporary Caregiver Access', 'temporary-caregiver-access'],
    ['Caregiver logging with limited history', 'caregiver-logging-limited-history'],
    ['Private pumping', 'private-pumping'],
    ['Personalized nap and bedtime predictions (Sleep Forecasts)', 'sleep-forecasts'],
    ['Apple Watch logging', 'watch'],
    ['CSV export', 'csv-export'],
  ];
  for (const [label, id] of decisions) {
    const row = rows.find(feature => feature.label === label);
    const entry = features.find(feature => feature.id === id);
    assert.ok(row && entry, label);
    assert.ok(entry.benefits.some(([plan]) => plan === 'Free'), label);
    assert.equal(row.plans.nubo, 'free', label);
  }
});
