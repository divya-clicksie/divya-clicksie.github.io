// Run with node --test src/scripts/featureMatrix.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const { outputFiles } = await build({
  stdin: {
    contents: "export { apps, groups, statuses, planLabel } from '../data/featureMatrix'; export { directory } from '../data/featureDirectory'; export { freeApps, freeFeatures, guideTables } from '../data/comparisonGuides'; export { showPlanComparison } from './freePlanMatrix';",
    resolveDir: fileURLToPath(new URL('.', import.meta.url)),
  },
  bundle: true, write: false, format: 'esm',
});
const { apps, groups, statuses, planLabel, directory, freeApps, freeFeatures, guideTables, showPlanComparison } = await import(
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

test('Live Glance is exclusive to Nubo Plus, separate from general iPhone Live Activities', () => {
  const glance = rows.find(row => row.label === 'Live Glance');
  assert.equal(glance.plans.nubo, 'paid');
  assert.deepEqual(apps.map(app => planLabel(glance, app)), ['Plus', 'Unavailable', 'Unavailable', 'Unavailable']);
  assert.equal(rows.find(row => row.label === 'iPhone Live Activities').plans.nara, 'paid');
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

test('free guide includes Baby Tracker by NIGHP alongside five alternatives', () => {
  assert.deepEqual(freeApps.map(app => app.name), ['Nubo', 'Huckleberry', 'Miara', 'Baby Tracker by NIGHP', 'Robin Baby', 'Pebbi']);
});

test('the picker filters and restores all three tables together', () => {
  const names = freeApps.map(app => app.name);
  const classes = () => ({
    toggle(key, enabled) { this[key] = enabled; },
  });
  const sections = Array.from({ length: 3 }, () => names.map(app => ({ dataset: { app }, classList: classes() })));
  const tables = { classList: classes(), querySelectorAll: () => sections.flat() };
  for (const choice of ['', ...names.slice(1), '']) {
    showPlanComparison(tables, choice);
    assert.equal(tables.classList.pair, Boolean(choice));
    for (const section of sections) {
      const shown = section.filter(cell => !cell.classList.omitted).map(cell => cell.dataset.app);
      assert.deepEqual(shown, choice ? ['Nubo', choice] : names);
    }
  }
});

test('free guide leads with logging, then sharing, privacy, insights and device support', () => {
  assert.deepEqual(Object.keys(freeFeatures), [
    'daily', 'three', 'four', 'voice', 'milk', 'sharing', 'roles', 'temporary', 'photo', 'naps', 'reminders',
    'ads', 'charts', 'insights', 'chat', 'offlineQuestions', 'assistant', 'storage', 'csv', 'imports', 'widgets', 'watch',
  ]);
});

test('family routines show plan names and distinguish sync groups from separate sign-ins', () => {
  assert.doesNotMatch(JSON.stringify(freeApps), /\$\d/);
  const routines = ['daily', 'three', 'four', 'voice', 'milk'];
  const plans = Object.fromEntries(freeApps.map(({ name, features }) => [name, routines.map(key => features[key])]));
  assert.deepEqual(plans, {
    Nubo: ['Free', 'Free', 'Free', 'Free\nEnglish, offline', 'No inventory'],
    Huckleberry: ['Free', 'Limit unclear', 'Limit unclear', 'Plus', 'Not verified'],
    Miara: ['Free', 'Free', 'Free', 'Free\nBasic commands', 'No inventory'],
    'Baby Tracker by NIGHP': ['Free with ads', 'Free\nSync group', 'Free\nSync group', 'Paid Siri Shortcuts\nQuick Log plan unclear', 'Not verified'],
    'Robin Baby': ['Free', 'Free', 'Premium', 'Premium', 'Free'],
    Pebbi: ['Free', 'Premium', 'Premium', 'Not verified', 'Not verified'],
  });
});

test('widgets and Apple Watch distinguish free, paid and planned access', () => {
  assert.deepEqual(Object.fromEntries(freeApps.map(({ name, features }) => [name, [features.widgets, features.watch]])), {
    Nubo: ['Free', 'Free'], Huckleberry: ['Plus', 'Plus'], Miara: ['Free', 'Free'],
    'Robin Baby': ['Premium', 'Premium'], Pebbi: ['Planned', 'Planned'], 'Baby Tracker by NIGHP': ['iOS\nPlan unclear', 'Paid upgrade'],
  });
});

test('free guide distinguishes shared logins from caregiver headcounts', () => {
  assert.equal(freeFeatures.sharing, 'People sharing for free');
  assert.deepEqual(Object.fromEntries(freeApps.map(({ name, features }) => [name, features.sharing])), {
    Nubo: 'Unlimited', Huckleberry: 'One shared login', Miara: 'Unlimited',
    'Robin Baby': '3 people total', Pebbi: '2 people total', 'Baby Tracker by NIGHP': '4 devices tested',
  });
});

test('role-based access requires different log permissions for caregivers', () => {
  assert.equal(freeFeatures.roles, 'Role-based data access');
  assert.deepEqual(Object.fromEntries(freeApps.map(({ name, features }) => [name, features.roles])), {
    Nubo: 'Free', Huckleberry: 'No', Miara: 'Free', 'Baby Tracker by NIGHP': 'None',
    'Robin Baby': 'No', Pebbi: 'Free for two',
  });
});

test('temporary caregiver access distinguishes invite expiry', () => {
  assert.equal(freeFeatures.temporary, 'Timed sitter access');
  assert.deepEqual(Object.fromEntries(freeApps.map(({ name, features }) => [name, features.temporary])), {
    Nubo: 'Free\nSet end time', Huckleberry: 'None', Miara: 'None listed',
    'Robin Baby': 'Manual removal', Pebbi: 'Free for two\nSet end date', 'Baby Tracker by NIGHP': 'None',
  });
});

test('free guide shows data storage and plan access', () => {
  assert.equal(freeFeatures.storage, 'Data storage');
  const byApp = Object.fromEntries(freeApps.map(({ name, features }) => [name, features]));
  assert.equal(byApp.Nubo.storage, 'Caregivers’ phones');
  for (const app of ['Huckleberry', 'Miara', 'Robin Baby', 'Pebbi', 'Baby Tracker by NIGHP']) {
    assert.equal(byApp[app].storage, 'Servers', app);
  }
  assert.equal(byApp.Huckleberry.voice, 'Plus');
  assert.equal(byApp.Nubo.naps, 'Free');
  assert.equal(byApp.Nubo.csv, 'Free');
  assert.equal(byApp.Huckleberry.csv, 'Free');
  assert.equal(byApp['Baby Tracker by NIGHP'].csv, 'Free');
  assert.equal(byApp['Baby Tracker by NIGHP'].imports, 'Not listed');
  assert.equal(byApp['Robin Baby'].milk, 'Free');
  assert.equal(byApp.Nubo.milk, 'No inventory');
});

test('free guide separates in-app questions, offline answers and assistant connections', () => {
  assert.equal(freeFeatures.chat, 'Ask about logs in the app');
  assert.equal(freeFeatures.offlineQuestions, 'Ask about logs offline');
  assert.equal(freeFeatures.assistant, 'Give AI assistants access to baby logs');
  const access = freeApps.map(({ name, features: { chat, offlineQuestions, assistant } }) =>
    [name, chat, offlineQuestions, assistant]);
  assert.deepEqual(access, [
    ['Nubo', 'Ask Nubo (beta)\nFree on device', 'Free (beta)\nOnly verified option', 'No'],
    ['Huckleberry', 'Recent logs (Plus)\nBerry (Premium)', 'Not verified', 'None listed'],
    ['Miara', 'No', 'No', 'Optional'],
    ['Baby Tracker by NIGHP', 'Not verified', 'Not listed', 'None listed'],
    ['Robin Baby', 'Ask Robin\n(Premium)', 'No', 'Optional, Premium for ChatGPT'],
    ['Pebbi', 'No AI', 'No AI', 'Planned\nChatGPT and Claude'],
  ]);
});

test('free guide distinguishes voice logging and optional insights', () => {
  const app = name => freeApps.find(item => item.name === name);
  for (const { features } of freeApps) {
    assert.deepEqual(Object.keys(features).sort(), Object.keys(freeFeatures).sort());
  }
  assert.equal(app('Miara').features.photo, 'None listed');
  assert.equal(app('Baby Tracker by NIGHP').features.photo, 'None');
  assert.equal(app('Nubo').features.photo, 'Plus');
  assert.equal(app('Nubo').features.reminders, 'Plus');
  assert.equal(app('Robin Baby').features.photo, 'Premium');
  assert.equal(app('Huckleberry').features.photo, 'Plus');
  assert.equal(freeFeatures.voice, 'Two parents log by voice');
  assert.equal(app('Nubo').features.voice, 'Free\nEnglish, offline');
  assert.equal(app('Miara').features.voice, 'Free\nBasic commands');
  assert.equal(app('Miara').features.insights, 'Free\nOptional cloud AI');
  assert.equal(freeFeatures.imports, 'Example CSV imports');
  assert.equal(freeFeatures.insights, 'Personalized insights');
  for (const { features } of freeApps) assert.match(features.charts, /^Free/);
  assert.equal(app('Nubo').features.insights, 'On device\nFree Mondays\nPlus anytime');
  assert.equal(app('Huckleberry').features.insights, 'Plus');
  assert.equal(app('Robin Baby').features.charts, 'Free\nLast 14 days');
  assert.equal(app('Pebbi').features.insights, 'Free\nOn device');
  assert.equal(app('Baby Tracker by NIGHP').features.insights, 'Not verified');
  for (const name of ['Huckleberry', 'Robin Baby']) {
    assert.match(app(name).features.chat, /Premium/);
  }
});

test('comparison hub distinguishes NIGHP widgets from unverified offline logging', () => {
  assert.equal(rows.find(row => row.label === 'Offline logging').plans.nighp, 'unknown');
  assert.equal(rows.find(row => row.label === 'Home Screen widgets').plans.nighp, 'listed');
});

test('voice guide gives the entry plan for in-app logging, Siri and Alexa', () => {
  assert.deepEqual(guideTables.voice.rows.map(row => [row.app, ...row.facts.map(fact => fact.text)]), [
    ['Nubo', 'Free', 'Planned', 'Plus'],
    ['Miara', 'Free', 'Free', 'Not listed'],
    ['Robin Baby', 'Premium', 'Premium', 'Not listed'],
    ['Huckleberry', 'Plus', 'Plus', 'Not listed'],
  ]);
});

test('the free guide compares ads separately from how the apps are funded', () => {
  assert.deepEqual(Object.fromEntries(freeApps.map(({ name, features }) => [name, features.ads])), {
    Nubo: 'None', Huckleberry: 'None', Miara: 'None', 'Baby Tracker by NIGHP': 'Yes on Free',
    'Robin Baby': 'None', Pebbi: 'None',
  });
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
