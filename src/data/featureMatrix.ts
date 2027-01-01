import { attributionAliases, available, caregiverHistoryAliases, photoAliases, productFacts, type Capability } from './productFacts';
import { checked, comparisons, offers, rivals, type App, type Rival } from './competitorFacts';

export const apps: App[] = ['nubo', ...rivals];
export const appName = (app: App) => app === 'nubo' ? 'Nubo' : comparisons[app].name;

export const reviewed = checked;
export const comparisonHeading = 'Best baby tracker apps for 2027';
export const recommendation = 'In Nubo, each caregiver can sign in separately and share the log for free. If you want a sleep plan tailored by experts, Huckleberry Premium includes one.';
export const privacyDefinitions = '“Private logs” means you can keep entries on one phone without cloud sync. In Nubo, pumping sessions stay out of the shared baby timeline. Private nursing lets the profile owner hide time per side from selected caregivers for sessions logged by others. Total time stays visible.';

export const paidPlans = {
  nubo: { name: 'Plus', monthly: offers.nubo.monthly, yearly: offers.nubo.yearly, lifetime: `${offers.nubo.remote} (with Remote)` },
  huckleberry: {
    name: ['Plus', 'Premium'],
    monthly: [offers.huckleberry.monthly.plus, offers.huckleberry.monthly.premium],
    yearly: [offers.huckleberry.yearly.plus, offers.huckleberry.yearly.premium],
    lifetime: null,
  },
  nara: { name: 'Family', monthly: offers.nara.monthly, yearly: null, lifetime: offers.nara.lifetime },
  nighp: { name: 'Plus', monthly: offers.nighp.monthly, yearly: offers.nighp.yearly, lifetime: null },
} as const;

export const statuses = {
  free: 'Free',
  paid: 'Paid',
  listed: 'Plan unclear',
  planned: 'Planned',
  unknown: 'Unverified',
  unavailable: 'Unavailable',
  unlisted: 'Not listed',
} as const;
export type Status = keyof typeof statuses;
type NuboStatus = 'free' | 'paid' | 'unavailable' | 'planned';

interface Feature {
  label: string;
  anchor?: string;
  aliases?: string;
  nuboPaidPlan?: 'Plus';
  invitationOnly: boolean;
  plans: Record<Rival, Status> & { nubo: NuboStatus };
}

export function planLabel(feature: Feature, app: App) {
  if (app === 'nubo' && feature.plans.nubo === 'paid' && feature.nuboPaidPlan) return feature.nuboPaidPlan;
  if (app === 'nubo' && feature.invitationOnly) return 'Free (by invitation)';
  return statuses[feature.plans[app]];
}

interface Group {
  id: string;
  title: string;
  features: Feature[];
}

// Use the same release and plan checks as /app/. For split plans, name the
// specific benefit in the row and set its tier explicitly.
export function nuboPlan(key: Capability | NuboStatus): NuboStatus {
  if (key === 'free' || key === 'paid' || key === 'unavailable' || key === 'planned') return key;
  if (!available(key)) return 'unavailable';
  switch (productFacts[key].access) {
    case 'Free': return 'free';
    case 'Plus':
    case 'Remote': return 'paid';
    case 'Mixed': throw new Error(`Specify the benefit and plan for ${key}`);
  }
}

// Order matches the four columns. "listed" confirms the feature only.
// Use "unavailable" for confirmed limits and "unlisted" for a distinct tool
// missing from the reviewed catalogs. Keep "unknown" for ambiguous behavior
// (e.g. whether logging still works offline) or conflicting sources.
function row(
  label: string, nubo: Capability | NuboStatus, huckleberry: Status, nara: Status, nighp: Status,
  options?: Pick<Feature, 'anchor' | 'aliases' | 'nuboPaidPlan'>,
): Feature {
  return { label, ...options, invitationOnly: nubo === 'askNubo' && available(nubo), plans: { nubo: nuboPlan(nubo), huckleberry, nara, nighp } };
}

export const groups: Group[] = [
  {
    id: 'free', title: 'Everyday tools',
    features: [
      row('Shared baby log', 'sync', 'free', 'paid', 'free', { aliases: 'family sharing caregiver sync household' }),
      row('Natural-language voice logging', 'voice', 'paid', 'unavailable', 'listed', { aliases: 'AI voice logging voice to log speech' }),
      row('Apple Watch logging', 'watch', 'paid', 'paid', 'paid', { anchor: 'watch', aliases: 'smartwatch watchOS wrist tracker' }),
      row('Personalized sleep predictions for naps and bedtime (Sleep Forecasts)', 'forecasts', 'paid', 'unlisted', 'paid', { anchor: 'timing', aliases: 'next sleep nap estimates bedtime estimates nap predictor bedtime predictor wind down SweetSpot forecast' }),
      row('Home Screen widgets', 'widgets', 'paid', 'paid', 'listed'),
      row('Ad-free logging', 'logging', 'free', 'paid', 'paid'),
      row('Offline logging', 'offline', 'free', 'unavailable', 'unknown'),
    ],
  },
  {
    id: 'tracking', title: 'Daily logs and timers',
    features: [
      row('Daily care timeline and event history', 'logging', 'free', 'paid', 'free', { aliases: 'daily log chronological activity history' }),
      row('Last logged feed, nap or diaper change', 'quickLog', 'free', 'paid', 'free', { aliases: 'most recent activity time since elapsed time' }),
      row('Manually edit saved entries', 'logging', 'free', 'paid', 'free', { aliases: 'backdate manual logging correct record' }),
      row('Nursing timer by side', 'logging', 'free', 'paid', 'free'),
      row('Bottle amounts', 'logging', 'free', 'paid', 'free'),
      row('Pumping sessions', 'pumping', 'free', 'paid', 'free'),
      row('Milk Collection', 'pumping', 'unavailable', 'unavailable', 'unavailable', { aliases: 'breast milk collection milk output' }),
      row('Wet and dirty diapers', 'logging', 'free', 'paid', 'free'),
      row('Nap and sleep timers', 'sleepHistory', 'free', 'paid', 'free'),
      row('Play and other activities', 'logging', 'free', 'paid', 'free'),
      row('Activity notes', 'logging', 'free', 'paid', 'free'),
      row('Voice observations and notes', 'logging', 'unavailable', 'unavailable', 'unavailable', { aliases: 'voice notes voice memo audio observations' }),
      row('Twins and siblings', 'logging', 'free', 'paid', 'free'),
    ],
  },
  {
    id: 'shortcuts', title: 'Shortcuts and devices',
    features: [
      row('iPhone Live Activities', 'liveActivities', 'paid', 'paid', 'listed', { aliases: 'lock screen recent care active timers' }),
      row('Live Glance', 'liveGlance', 'unavailable', 'unavailable', 'unavailable',
        { anchor: 'live-glance', nuboPaidPlan: 'Plus', aliases: 'iPhone lock screen automatic caregiver updates' }),
      row('Siri commands', available('siri') ? 'siri' : 'planned', 'paid', 'paid', 'paid'),
      row('Wear OS smartwatch logging', 'planned', 'unlisted', 'unlisted', 'unlisted', { aliases: 'Android watch wearable' }),
      row('Official Alexa skill', 'alexa', 'unlisted', 'unlisted', 'unlisted', { aliases: 'voice commands smart speaker' }),
      row('One-tap logging of a preset bottle', 'quickLog', 'unlisted', 'unlisted', 'unlisted', { aliases: 'quick log preset volume tap' }),
      row('Customizable activity shortcuts', 'quickLog', 'free', 'paid', 'unknown', { aliases: 'quick actions home screen reorder' }),
      row('Left- or right-handed layout', 'phoneHand', 'unlisted', 'unlisted', 'unlisted', { aliases: 'phone hand one handed logging' }),
      row('Batch voice logging of multiple events', 'voice', 'paid', 'unlisted', 'unknown', { aliases: 'voice catch up AI logging retrospective multiple events' }),
      row('Offline natural-language voice logging', 'voice', 'unknown', 'unavailable', 'unknown', { aliases: 'on device voice speech processing' }),
      row('Create log entries from a screenshot or photo', 'photoLogging', 'paid', 'unlisted', 'unlisted',
        { anchor: 'photo-logging', aliases: photoAliases }),
      row('Physical tracker with buttons', 'remote', 'unlisted', 'unlisted', 'unlisted'),
    ],
  },
  {
    id: 'sharing', title: 'Sharing with caregivers',
    features: [
      row('Separate caregiver logins', 'sync', 'unavailable', 'paid', 'unavailable'),
      row(productFacts.caregiverAttribution.name, 'caregiverAttribution', 'unlisted', 'unknown', 'unknown',
        { anchor: 'caregiver-log-attribution', aliases: attributionAliases }),
      row('Unlimited caregiver invites', 'sync', 'unavailable', 'paid', 'unavailable'),
      row('Shared timers across caregiver devices', 'sync', 'free', 'paid', 'free', { anchor: 'shared-timers', aliases: 'start stop shared timer cross device' }),
      row('Temporary Caregiver Access', 'temporaryCaregiverAccess', 'unavailable', 'unlisted', 'unavailable', { aliases: 'expiring caregiver invites babysitter time limited sitter' }),
      row(productFacts.caregiverHistory.name, 'caregiverHistory', 'unknown', 'unknown', 'unknown',
        { anchor: 'caregiver-logging-limited-history', aliases: `${caregiverHistoryAliases} last 24 hours` }),
      row('Remove an individual caregiver’s access', 'sync', 'unavailable', 'paid', 'free', { aliases: 'revoke caregiver permissions' }),
      row('Rolling 24-hour caregiver handoff summary', 'quickLog', 'unavailable', 'unavailable', 'unavailable', { aliases: 'last 24 hours recent care catch up last feed' }),
      row('Read in-app caregiver messages', 'free', 'unlisted', 'unlisted', 'unlisted', { aliases: 'in app messaging read caregiver notes' }),
      row('Send in-app caregiver messages', 'paid', 'unlisted', 'unlisted', 'unlisted', { aliases: 'private messaging handoff notes' }),
      row('Local care instructions without signing in', 'free', 'unlisted', 'unlisted', 'unlisted', { aliases: 'Care Vault personal emergency details' }),
      row('Read shared care instructions and emergency contacts', 'free', 'unlisted', 'unlisted', 'unlisted', { aliases: 'Emergency Details Care Vault' }),
      row('Edit and share care instructions and emergency contacts', 'paid', 'unlisted', 'unlisted', 'unlisted', { aliases: 'Emergency Details Care Vault owner' }),
      row('One shared paid subscription for caregivers', 'plusSharing', 'paid', 'paid', 'paid', { anchor: 'shared-plus', aliases: 'family subscription group plus family plan' }),
    ],
  },
  {
    id: 'privacy', title: 'Privacy',
    features: [
      row('Private pumping', 'pumping', 'unlisted', 'unavailable', 'unknown', { aliases: 'separate pumping records' }),
      row('Per-caregiver nursing privacy controls', 'nursing', 'unlisted', 'unknown', 'unknown', { aliases: 'private nursing hide nursing time per side by caregiver' }),
      row('Account-free logging', 'logging', 'unavailable', 'unavailable', 'free', { aliases: 'logging without an account no sign in' }),
      row('Private logs on your phone', 'logging', 'unavailable', 'unlisted', 'free', { aliases: 'local only on device without cloud sync' }),
      row('Encrypt activity entries before caregiver sync', 'sync', 'unavailable', 'unavailable', 'unavailable', { aliases: 'encrypted sharing privacy' }),
    ],
  },
  {
    id: 'sleep', title: 'Sleep and reminders',
    features: [
      row('Wake window history', 'sleepHistory', 'paid', 'paid', 'free'),
      row('Group related log entries into sessions (Smart Sessions)', 'smartSessions', 'unlisted', 'unlisted', 'unlisted', { anchor: 'smart-sessions', aliases: 'group interrupted sleep naps combine merge entries' }),
      row('Nap schedule builder', 'unavailable', 'paid', 'paid', 'unlisted'),
      row('Custom sleep plan from experts', 'unavailable', 'paid', 'unlisted', 'unlisted'),
      row('Bedtime sounds', 'sleepSounds', 'unlisted', 'unlisted', 'unlisted', { aliases: 'sleep sounds shush noise mixer' }),
      row('Scheduled reminders', 'reminders', 'free', 'paid', 'free'),
      row('Reminders based on the last log', 'autoReminders', 'free', 'paid', 'unknown', { aliases: 'auto reminders activity triggered interval reminders' }),
      row('Dark mode', 'darkMode', 'free', 'paid', 'free'),
      row('Color-coded activities', 'colorfulMode', 'free', 'paid', 'free'),
      row('Scheduled red night mode', 'midnightEmber', 'unlisted', 'unlisted', 'unlisted', { aliases: 'Midnight Ember' }),
    ],
  },
  {
    id: 'feeding', title: 'Feeding and first foods',
    features: [
      row('Solid food log', 'allergenLog', 'free', 'paid', 'free'),
      row('Allergen tracking', 'allergenLog', 'free', 'unavailable', 'unavailable'),
      row('Food reaction notes', 'allergenLog', 'free', 'paid', 'free'),
      row('Guided allergen introduction plan', 'safeStart', 'unavailable', 'unlisted', 'unlisted', { anchor: 'food-introduction-planner', aliases: 'food introduction planner Allergen SafeStart' }),
      row('Wait windows between new allergens', 'safeStart', 'unlisted', 'unlisted', 'unlisted', { aliases: 'smart wait periods intervals allergen SafeStart' }),
      row('Allergen re-exposure reminders', 'safeStart', 'unlisted', 'unlisted', 'unlisted', { aliases: 'food reintroduction regular exposure SafeStart' }),
      row('Allergen tolerance confidence scores', 'safeStart', 'unlisted', 'unlisted', 'unlisted', { aliases: 'exposure history tolerance tracking SafeStart' }),
      row('Next-feed or diaper-check timing predictions', 'unavailable', 'unlisted', 'unlisted', 'paid', { aliases: 'What’s Next feed prediction diaper prediction' }),
      row('Tube feeding log', 'unavailable', 'free', 'unlisted', 'unlisted'),
    ],
  },
  {
    id: 'health', title: 'Health, growth and development',
    features: [
      row('Medication log', 'logging', 'free', 'paid', 'free'),
      row('Vaccine record', 'vaccines', 'unlisted', 'paid', 'free'),
      row('Temperature readings', 'temperature', 'free', 'paid', 'free'),
      row('Symptom severity', 'symptoms', 'unlisted', 'unavailable', 'unlisted'),
      row('Weight, length and head size', 'growth', 'free', 'paid', 'free'),
      row('WHO growth charts', 'growth', 'free', 'paid', 'free'),
      row('Fenton charts for preemies', 'growth', 'unavailable', 'unlisted', 'unavailable'),
      row('Growth projections', 'growthProjections', 'unlisted', 'unlisted', 'unlisted'),
      row('Growth Z-scores', 'advancedGrowth', 'unlisted', 'unlisted', 'unlisted'),
      row('Milestones', 'milestones', 'free', 'paid', 'free'),
      row('Age-based baby guides', 'newbornGuidance', 'paid', 'paid', 'unlisted', { aliases: 'What To Expect newborn guidance compare logs with age guide' }),
    ],
  },
  {
    id: 'trends', title: 'Reports and memories',
    features: [
      row('Trend charts and daily activity totals', 'charts', 'free', 'paid', 'free'),
      row('Typical daily ranges (Smart Averages)', 'smartAverages', 'unlisted', 'unlisted', 'unlisted', { anchor: 'smart-averages', aliases: 'robust average daily statistics' }),
      row('Single activity timeline chart', 'free', 'free', 'paid', 'free', { aliases: 'Daily Rhythm sleep rhythm activity patterns' }),
      row('Multi-activity timeline chart', 'paid', 'free', 'paid', 'free', { aliases: 'Daily Rhythm combined overlay timeline multiple events' }),
      row('Personalized Insights', 'noticedMonday', 'paid', 'unlisted', 'unknown', { anchor: 'noticed-mondays', aliases: 'Nubo Noticed personalized routine insights all week' }),
      row('Automatic note titles and tags', 'observationTags', 'unlisted', 'unlisted', 'unlisted'),
      row('Ask AI about your baby’s logs in the app', 'askNubo', 'paid', 'unlisted', 'unlisted',
        { anchor: 'ask-nubo', aliases: 'Conversational AI Ask Nubo AI baby assistant chatbot questions about baby logs Berry ask AI about your baby’s logged history' }),
      row('Offline AI answers about your baby’s logs', 'askNubo', 'unknown', 'unlisted', 'unlisted',
        { anchor: 'offline-ai', aliases: 'Ask Nubo AI baby assistant chatbot questions on device private intelligence Nubo Intelligence' }),
      row('Freeform AI parenting advice', 'unavailable', 'paid', 'unlisted', 'unlisted', { aliases: 'AI parenting chat chatbot guidance Berry' }),
      row('Photos in activity logs', 'unavailable', 'free', 'paid', 'free'),
      row('Shareable doctor reports', 'doctor-reports', 'unavailable', 'unavailable', 'listed', { anchor: 'doctor-reports', aliases: 'Journal summaries doctor summary reports pediatrician doula lactation consultant charts export PNG PDF visual' }),
      row('Keepsake art from baby logs', 'imprints', 'unlisted', 'unlisted', 'unlisted', { aliases: 'Nubo Imprints artwork' }),
      row('Customized keepsake art and print-ready PDF', 'imprintsCustom', 'unlisted', 'unlisted', 'unlisted', { aliases: 'Nubo Imprints artwork customization' }),
    ],
  },
  {
    id: 'moving', title: 'Backups and transfers',
    features: [
      row('Read past entries', 'logging', 'free', 'free', 'free'),
      row('Backups to personal cloud storage', 'backup', 'unlisted', 'unlisted', 'listed', { aliases: `${productFacts.backup.name} iCloud Google Drive restore own cloud account` }),
      row('CSV import from another app', 'naraImport', 'free', 'unlisted', 'unlisted'),
      row('CSV export', 'csvExport', 'listed', 'free', 'unknown', { anchor: 'csv-export' }),
    ],
  },
];

export const featureCount = groups.reduce((total, group) => total + group.features.length, 0);
