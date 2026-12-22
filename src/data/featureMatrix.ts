import { available, productFacts, type Capability } from './productFacts';
import { comparisons, offers, rivals, type App, type Rival } from './competitorFacts';

export const apps: App[] = ['nubo', ...rivals];
export const appName = (app: App) => app === 'nubo' ? 'Nubo' : comparisons[app].name;

export const reviewed = '2026-12-22';
export const comparisonHeading = 'Best baby tracker apps for 2027';
export const recommendation = 'Nubo is our pick for families who want to share a baby log for free.';
export const privacyDefinitions = '“Private logs” means you can keep entries on one phone without cloud sync. In Nubo, private pumping requires sign-in. Private nursing lets the profile owner hide time per side from selected caregivers for sessions logged by others. Total time stays visible and records can still sync.';

export const paidPlans = {
  nubo: { name: 'Plus', monthly: offers.nubo.monthly, yearly: offers.nubo.yearly, lifetime: `${offers.nubo.remote} (with Remote)` },
  huckleberry: { name: 'Premium', monthly: offers.huckleberry.monthly.premium, yearly: offers.huckleberry.yearly.premium, lifetime: null },
  nara: { name: 'Family', monthly: offers.nara.monthly, yearly: null, lifetime: offers.nara.lifetime },
  nighp: { name: 'Plus', monthly: offers.nighp.monthly, yearly: offers.nighp.yearly, lifetime: null },
} as const;

export const statuses = {
  free: 'Free',
  paid: 'Paid',
  listed: 'Plan unclear',
  unknown: 'Unverified',
  unavailable: 'Unavailable',
  unlisted: 'Not listed',
} as const;
type Status = keyof typeof statuses;
type NuboStatus = 'free' | 'paid' | 'unavailable';

interface Feature {
  label: string;
  anchor?: string;
  plans: Record<Rival, Status> & { nubo: NuboStatus };
}

interface Group {
  id: string;
  title: string;
  features: Feature[];
}

// Use the same release and plan checks as /app/. For split plans, name the
// specific benefit in the row and set its tier explicitly.
function nuboPlan(key: Capability | NuboStatus): NuboStatus {
  if (key === 'free' || key === 'paid' || key === 'unavailable') return key;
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
  label: string, nubo: Capability | NuboStatus, huckleberry: Status, nara: Status, nighp: Status, anchor?: string,
): Feature {
  return { label, anchor, plans: { nubo: nuboPlan(nubo), huckleberry, nara, nighp } };
}

export const groups: Group[] = [
  {
    id: 'free', title: 'Everyday tools',
    features: [
      row('Shared baby log', 'sync', 'free', 'paid', 'free'),
      row('Voice logging', 'voice', 'paid', 'paid', 'paid'),
      row('Apple Watch logging', 'watch', 'paid', 'paid', 'paid', 'watch'),
      row('Nap estimates from sleep logs', 'forecasts', 'paid', 'unlisted', 'paid', 'timing'),
      row('Home Screen widgets', 'widgets', 'paid', 'paid', 'free'),
      row('Ad-free logging', 'logging', 'free', 'paid', 'paid'),
      row('Offline logging', 'offline', 'free', 'unavailable', 'free'),
    ],
  },
  {
    id: 'tracking', title: 'Daily logs and timers',
    features: [
      row('Nursing timer by side', 'logging', 'free', 'paid', 'free'),
      row('Bottle amounts', 'logging', 'free', 'paid', 'free'),
      row('Pumping sessions', 'pumping', 'free', 'paid', 'free'),
      row('Wet and dirty diapers', 'logging', 'free', 'paid', 'free'),
      row('Nap and sleep timers', 'sleepHistory', 'free', 'paid', 'free'),
      row('Play and other activities', 'logging', 'free', 'paid', 'free'),
      row('Activity notes', 'logging', 'free', 'paid', 'free'),
      row('Twins and siblings', 'logging', 'free', 'paid', 'free'),
    ],
  },
  {
    id: 'shortcuts', title: 'Shortcuts and devices',
    features: [
      row('iPhone Live Activities', 'liveActivities', 'paid', 'paid', 'listed'),
      row('Siri commands', 'siri', 'paid', 'paid', 'paid'),
      row('Official Alexa skill', 'alexa', 'unlisted', 'unlisted', 'unlisted'),
      row('One-tap logging of a preset bottle', 'quickLog', 'unlisted', 'unlisted', 'unlisted'),
      row('Left- or right-handed layout', 'phoneHand', 'unlisted', 'unlisted', 'unlisted'),
      row('Create log entries from a photo', 'unavailable', 'paid', 'unlisted', 'unlisted'),
      row('Physical tracker with buttons', 'remote', 'unlisted', 'unlisted', 'unlisted'),
    ],
  },
  {
    id: 'sharing', title: 'Sharing with caregivers',
    features: [
      row('Separate caregiver logins', 'sync', 'unavailable', 'paid', 'unavailable'),
      row('Unlimited caregiver invites', 'sync', 'unavailable', 'paid', 'unavailable'),
      row('Temporary Caregiver Access', 'temporaryCaregiverAccess', 'unavailable', 'unlisted', 'unavailable'),
      row('In-app Private Messaging', 'paid', 'unlisted', 'unlisted', 'unlisted'),
      row('Emergency Details', 'paid', 'unlisted', 'unlisted', 'unlisted'),
    ],
  },
  {
    id: 'privacy', title: 'Privacy',
    features: [
      row('Private pumping', 'pumping', 'unavailable', 'unavailable', 'unavailable'),
      row('Private nursing', 'nursing', 'unavailable', 'unavailable', 'unavailable'),
      row('Account-free Logging', 'logging', 'unavailable', 'unavailable', 'free'),
      row('Private logs', 'logging', 'unavailable', 'unlisted', 'free'),
    ],
  },
  {
    id: 'sleep', title: 'Sleep and reminders',
    features: [
      row('Wake window history', 'sleepHistory', 'paid', 'paid', 'free'),
      row('Nap schedule builder', 'unavailable', 'paid', 'paid', 'unlisted'),
      row('Custom sleep plan from experts', 'unavailable', 'paid', 'unlisted', 'unlisted'),
      row('Bedtime sounds', 'sleepSounds', 'unlisted', 'unlisted', 'unlisted'),
      row('Scheduled reminders', 'reminders', 'free', 'paid', 'free'),
      row('Reminders based on the last log', 'autoReminders', 'free', 'paid', 'unknown'),
      row('Dark mode', 'darkMode', 'free', 'paid', 'free'),
      row('Color-coded activities', 'colorfulMode', 'free', 'paid', 'free'),
      row('Scheduled red night mode', 'midnightEmber', 'unlisted', 'unlisted', 'unlisted'),
    ],
  },
  {
    id: 'feeding', title: 'Feeding and first foods',
    features: [
      row('Solid food log', 'allergenLog', 'free', 'paid', 'free'),
      row('Allergen tracking', 'allergenLog', 'free', 'unknown', 'unknown'),
      row('Food reaction notes', 'allergenLog', 'free', 'paid', 'free'),
      row('Food introduction planner', 'safeStart', 'unknown', 'unlisted', 'unlisted'),
      row('Bottle amount prediction', 'free', 'unavailable', 'unavailable', 'unavailable'),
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
      row('Growth projections', 'free', 'unlisted', 'unlisted', 'unlisted'),
      row('Growth Z-scores', 'advancedGrowth', 'unlisted', 'unlisted', 'unlisted'),
      row('Milestones', 'milestones', 'free', 'paid', 'free'),
      row('Age-based baby guides', 'newbornGuidance', 'paid', 'paid', 'unlisted'),
    ],
  },
  {
    id: 'trends', title: 'Reports and memories',
    features: [
      row('Daily activity charts', 'charts', 'free', 'paid', 'free'),
      row('Personalized Insights', 'noticed', 'paid', 'unlisted', 'unknown'),
      row('Automatic note titles and tags', 'free', 'unlisted', 'unlisted', 'unlisted'),
      row('AI Chatbot', 'unavailable', 'paid', 'unlisted', 'unlisted'),
      row('Photos in activity logs', 'unavailable', 'free', 'paid', 'free'),
      row('Artwork from baby logs', 'imprints', 'unlisted', 'unlisted', 'unlisted'),
    ],
  },
  {
    id: 'moving', title: 'Backups and transfers',
    features: [
      row('Read past entries', 'logging', 'free', 'free', 'free'),
      row('Backup to your own cloud storage', 'backup', 'unlisted', 'unlisted', 'listed'),
      row('CSV import from another app', 'naraImport', 'free', 'unlisted', 'unlisted'),
      row('CSV export', 'csvExport', 'listed', 'free', 'unknown'),
    ],
  },
];

export const featureCount = groups.reduce((total, group) => total + group.features.length, 0);
