// Local only. Never expose a Stats API key to Astro or write traffic data into dist/.
const key = process.env.PLAUSIBLE_API_KEY;
const site = process.env.PLAUSIBLE_SITE_ID || 'nubotracker.com';
const goals = ['card-impression', 'card-open', 'card-interact', 'card-cta'];

async function query(dateRange, names, dimensions) {
  const response = await fetch('https://plausible.io/api/v2/query', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      site_id: site, date_range: dateRange, metrics: ['events'],
      dimensions: ['event:goal', ...dimensions],
      filters: [['is', 'event:page', ['/']], ['is', 'event:goal', names]],
    }),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) {
    throw new Error(`Plausible returned HTTP ${response.status}. Check the Stats API key, site ID and goal display names.`);
  }
  return (await response.json()).results;
}

function summarize(results) {
  const rows = new Map();
  for (const { dimensions: [goal, card, position, sampled], metrics: [events] } of results) {
    if (!card || card === '(none)' || !Number.isInteger(Number(position)) || !['yes', 'no'].includes(sampled)) {
      throw new Error('Missing card data. Check the card, position and sampled properties in Plausible.');
    }
    const id = `${position}/${card}`;
    const row = rows.get(id) ?? {
      position: Number(position), card, opens: 0, interactions: 0, clicks: 0,
      sampledViews: 0, sampledOpens: 0,
    };
    if (goal === 'card-impression' && sampled === 'yes') row.sampledViews += events;
    if (goal === 'card-open') {
      row.opens += events;
      if (sampled === 'yes') row.sampledOpens += events;
    }
    if (goal === 'card-interact') row.interactions += events;
    if (goal === 'card-cta') row.clicks += events;
    rows.set(id, row);
  }
  return [...rows.values()].sort((a, b) => a.position - b.position).map(row => ({
    ...row, openRate: row.sampledViews ? (100 * row.sampledOpens / row.sampledViews).toFixed(1) + '%' : 'n/a',
  }));
}

async function main() {
  if (!key) throw new Error('Set PLAUSIBLE_API_KEY locally to a Plausible Stats API key.');
  const dates = process.argv.slice(2);
  if (dates.length && (dates.length !== 2 || dates.some(d => !/^\d{4}-\d{2}-\d{2}$/.test(d)) || dates[0] > dates[1])) {
    throw new Error('Supply a start and end date in YYYY-MM-DD format or omit both for the last 28 days.');
  }
  const range = dates.length ? dates : '28d';
  const events = await query(range, goals, ['event:props:card', 'event:props:position', 'event:props:sampled']);
  console.log(site, dates.length ? dates.join(' to ') : 'Last 28 days', '· Homepage cards');
  if (events.length) console.table(summarize(events));
  for (const name of goals) {
    if (!events.some(row => row.dimensions[0] === name)) console.warn(`No data for ${name}. Check the date range and goal setup.`);
  }
  const stores = ['App Store Click', 'Google Play Click'];
  const clicks = await query(range, stores, []);
  console.log('Homepage store clicks across all placements, independent of card opens');
  for (const store of stores) {
    console.log(store, clicks.find(row => row.dimensions[0] === store)?.metrics[0] ?? 'no data');
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
