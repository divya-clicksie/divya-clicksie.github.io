// Run with node --test src/scripts/featureMatrix.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const { outputFiles } = await build({
  stdin: {
    contents: "export { apps, groups, statuses, planLabel } from '../data/featureMatrix'; export { directory } from '../data/featureDirectory'; export { freeApps, freeFeatures } from '../data/comparisonGuides';",
    resolveDir: fileURLToPath(new URL('.', import.meta.url)),
  },
  bundle: true, write: false, format: 'esm',
});
const { apps, groups, statuses, planLabel, directory, freeApps, freeFeatures } = await import(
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

test('photo logging needs Plus on both platforms and is distinct from attaching a photo', () => {
  const photo = features.find(entry => entry.id === 'photo-logging');
  assert.deepEqual(photo.platforms, ['ios', 'android']);
  assert.deepEqual(photo.benefits.map(([plan]) => plan), ['Plus']);
  assert.equal(rows.find(row => row.anchor === photo.id).plans.nubo, 'paid');
  assert.equal(rows.find(row => row.label === 'Photos in activity logs').plans.nubo, 'unavailable');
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

test('free guide keeps the two apps without paid tiers together after Nubo and Huckleberry', () => {
  assert.deepEqual(freeApps.map(app => app.name), ['Nubo', 'Huckleberry', 'Miara', 'Sofi', 'Robin Baby', 'Pebbi']);
});

test('free guide leads with logging, then sharing, privacy, insights and device support', () => {
  assert.deepEqual(Object.keys(freeFeatures), [
    'daily', 'voice', 'sharing', 'temporary', 'storage', 'naps', 'insights', 'chat', 'widgetsWatch',
  ]);
});

test('widgets and Apple Watch distinguish free, paid and planned access', () => {
  assert.deepEqual(Object.fromEntries(freeApps.map(({ name, features }) => [name, features.widgetsWatch])), {
    Nubo: 'Free', Huckleberry: 'Paid', Miara: 'Free',
    'Robin Baby': 'Paid', Pebbi: 'Planned', Sofi: 'Free on iOS',
  });
});

test('free guide distinguishes shared logins from caregiver headcounts', () => {
  assert.equal(freeFeatures.sharing, 'Unlimited caregivers');
  assert.deepEqual(Object.fromEntries(freeApps.map(({ name, features }) => [name, features.sharing])), {
    Nubo: 'Free', Huckleberry: 'One shared login', Miara: 'Free',
    'Robin Baby': '3 people total', Pebbi: '2 people total', Sofi: 'Free',
  });
});

test('temporary caregiver access distinguishes invite expiry', () => {
  assert.equal(freeFeatures.temporary, 'Temporary caregiver access');
  assert.deepEqual(Object.fromEntries(freeApps.map(({ name, features }) => [name, features.temporary])), {
    Nubo: 'Free\nSet end time', Huckleberry: 'No', Miara: 'Auto-expiry\nunverified',
    'Robin Baby': 'No', Pebbi: 'Free for two\nSet end date', Sofi: 'No',
  });
});

test('free guide compares shared records independently of offline logging', () => {
  assert.equal(freeFeatures.storage, 'Data storage');
  const byApp = Object.fromEntries(freeApps.map(({ name, features }) => [name, features]));
  assert.equal(byApp.Nubo.storage, 'Caregivers’ phones');
  for (const app of ['Huckleberry', 'Miara', 'Robin Baby', 'Pebbi', 'Sofi']) {
    assert.equal(byApp[app].storage, 'Servers', app);
  }
  assert.equal('offline' in freeFeatures, false);
});

test('free guide distinguishes AI voice logging and chat from optional insights', () => {
  const app = name => freeApps.find(item => item.name === name);
  for (const { features } of freeApps) {
    assert.deepEqual(Object.keys(features).sort(), Object.keys(freeFeatures).sort());
  }
  assert.equal(app('Nubo').features.chat, 'Ask Nubo (beta)\nFree on device');
  assert.equal(app('Miara').features.chat, 'Bring your own AI');
  assert.equal(freeFeatures.voice, 'AI voice logging');
  assert.equal(app('Nubo').features.voice, 'Free\nOn device');
  assert.equal(app('Miara').features.voice, 'Bring your own AI');
  assert.equal(app('Miara').features.insights, 'Free\nCloud AI');
  assert.equal(app('Nubo').features.insights, 'Free\nOn device');
  assert.equal(app('Robin Baby').features.insights, 'Free\nLast 14 days');
  assert.equal(app('Pebbi').features.insights, 'Free\nBasic');
  assert.equal(app('Sofi').features.insights, 'Free\nSleep trends');
  for (const name of ['Huckleberry', 'Robin Baby']) {
    assert.match(app(name).features.chat, /Premium/);
    assert.ok(app(name).annual.some(({ plan }) => plan === 'Premium'));
  }
});

test('free guide covers subscriptions, hardware and self-funded apps', () => {
  const byApp = Object.fromEntries(freeApps.map(app => [app.name, app]));
  assert.match(byApp.Nubo.fundingNote, /Remote\s+.* once/);
  for (const name of ['Nubo', 'Huckleberry', 'Robin Baby', 'Pebbi']) {
    assert.ok(byApp[name].annual.length, name);
  }
  for (const name of ['Miara', 'Sofi']) {
    assert.equal(byApp[name].annual.length, 0);
    assert.match(byApp[name].fundingNote, /Self-funded/);
  }
  assert.match(byApp.Miara.fundingNote, /No paid plan announced/);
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
    ['Personalized sleep predictions for naps and bedtime (Sleep Forecasts)', 'sleep-forecasts'],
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
