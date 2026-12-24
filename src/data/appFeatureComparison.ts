import { forecastMinimumAge, available, productFacts, qualifierFor, type Capability } from './productFacts';

interface PlanRow {
  key: Capability;
  feature: string;
  free: string;
  plus: string;
}

function row(
  key: Capability,
  label = productFacts[key].name,
  free = productFacts[key].access === 'Free' ? 'Included' : 'Requires Plus',
  plus = 'Included',
): PlanRow {
  const qualifier = key === 'watch' ? 'with a paired iPhone' : qualifierFor(key);
  return { key, feature: qualifier ? `${label} ${qualifier}` : label, free, plus };
}

// A benefit can have a different scope in each plan. Keep these distinctions
// intact for a table, especially where a simple checkmark would be misleading.
export const comparisonRows = [
  row('logging', 'Feeds, sleep, diapers, medicine, growth and notes'),
  row('quickLog', 'Quick Log and timers'),
  row('voice', 'English in-app voice logging'),
  row('sync', 'Invited caregivers', 'Unlimited', 'Unlimited'),
  row('temporaryCaregiverAccess'),
  row('offline', 'Log offline and sync when connected'),
  row('backup', 'Backup to your own cloud account'),
  row('pumping', 'Private pumping with sign-in'),
  row('nursing', 'Nursing details by caregiver', 'Owner sets access', 'Owner sets access'),
  row('watch', 'Apple Watch logging'),
  row('widgets'),
  row('liveActivities', 'Lock Screen Live Activities'),
  row('sleepHistory', 'Sleep history and past wake windows'),
  row('forecasts', `Sleep Forecasts: nap and bedtime predictions for babies ${forecastMinimumAge}`),
  row('doctor-reports', 'Journal summaries'),
  row('imprints', 'Nubo Imprints', 'Latest original PNG', 'Original, custom and PDF'),
  row('noticed', 'Nubo Noticed', available('noticedMonday') ? 'Mondays' : 'Requires Plus', 'All week'),
  row('messages', 'Caregiver Messages', 'Receive', 'Send when the owner has Plus'),
  row('careVault', 'Care Vault for a signed-in profile owner', 'Read saved details', 'Edit and share'),
  row('reminders'),
  row('autoReminders'),
  row('sleepSounds'),
  row('charts', 'Charts and totals'),
  row('rhythm', 'Daily Rhythm', 'One event type at a time, such as sleep', 'Multiple event types on one timeline'),
  row('growth', 'WHO and Fenton growth charts'),
  row('advancedGrowth', 'Advanced growth metrics including Z-scores'),
  row('milestones'),
  row('allergenLog'),
  row('safeStart'),
  row('darkMode'),
  row('midnightEmber', 'Midnight Ember with a scheduled red display'),
  row('colorfulMode', 'Colorful mode with a color for each activity'),
  row('naraImport'),
  row('huckleberryImport'),
  row('nuboImport'),
  row('csvExport', 'Export baby logs to CSV'),
  row('alexa', 'Alexa skill with a linked account'),
].filter(({ key }) => available(key));

// Retain list-based imports for existing consumers. Benefits with more than
// one level use separate labels for what each plan adds.
export const free = comparisonRows.flatMap(({ feature, free }) =>
  free === 'Requires Plus' ? [] : [free === 'Included' ? feature : `${feature} (${free})`],
);
export const plus = comparisonRows.flatMap(({ feature, free, plus }) =>
  free === plus ? [] : [plus === 'Included' ? feature : `${feature} (${plus})`],
);
