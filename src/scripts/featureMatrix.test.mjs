// Run with node --test src/scripts/featureMatrix.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const { outputFiles } = await build({
  stdin: {
    contents: "export { apps, groups, statuses } from '../data/featureMatrix'; export { directory } from '../data/featureDirectory';",
    resolveDir: fileURLToPath(new URL('.', import.meta.url)),
  },
  bundle: true, write: false, format: 'esm',
});
const { apps, groups, statuses, directory } = await import(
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

test('new comparison rows show the same Nubo plan as the feature directory', () => {
  for (const id of [
    'shared-timers', 'shared-plus', 'smart-sessions', 'food-introduction-planner',
    'smart-averages', 'noticed-mondays', 'doctor-reports', 'csv-export',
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
