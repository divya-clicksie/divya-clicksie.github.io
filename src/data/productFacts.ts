import { reviewedOn } from './destinations';

// Server-side Astro data. Render individual facts, never serialize the ledger.
// "release" means corroborated by source matching the storefront version.
// "launch" is approved for the site that ships after the incoming app update.
// "pending" stays limited to local candidate builds.
export type Platform = 'ios' | 'android';
type Status = 'listed' | 'release' | 'launch' | 'pending' | 'unconfirmed' | 'unsupported';
type Verification = Record<Platform, Status>;
type Access = 'Free' | 'Plus' | 'Remote' | 'Mixed';

interface Feature {
  name: string;
  benefit: string;
  access: Access;
  caveat: string;
  source: string;
  verification: Verification;
  reviewedOn: string;
}

const both: Verification = { ios: 'listed', android: 'listed' };
const released: Verification = { ios: 'release', android: 'release' };
const launch: Verification = { ios: 'launch', android: 'launch' };
const iphone: Verification = { ios: 'listed', android: 'unsupported' };

// Keep one independent platform decision for artwork and Plus export options.
const imprints: Verification = { ...launch };

function feature(
  name: string,
  benefit: string,
  access: Access,
  caveat: string,
  source: string,
  verification: Verification,
): Feature {
  return { name, benefit, access, caveat, source, verification, reviewedOn };
}

export const productFacts = {
  logging: feature('Daily tracking', 'Log feeds, sleep, diapers, medicine, growth and notes.', 'Free',
    'Start on one phone without an account. Use a separate profile for each child.', 'US store descriptions and Free plan', both),
  quickLog: feature('Quick Log', 'Add a routine entry with a tap.', 'Free',
    'Set up the shortcuts you use most.', 'Quick Actions', released),
  offline: feature('Offline tracking', 'Keep logging when you lose your connection.', 'Free',
    'Caregiver updates need a connection to sync.', 'Free plan and local event storage', released),
  backup: feature('Cloud backup', 'Back up your records to your own iCloud or Google Drive account.', 'Free',
    'Backup is separate from caregiver sync.', 'Backup settings and Free plan', released),
  sync: feature('Caregiver sync', 'Invite unlimited caregivers on iPhone and Android.', 'Free',
    'Sign in, accept the invitation and connect to sync the shared timeline.', 'US store descriptions and caregiver plan', both),
  pumping: feature('Private pumping', 'Track pumping sessions and milk output in your own account.', 'Free',
    'Sign in first. A bottle your baby drinks is a separate shared entry.', 'Pumping access policy and iPhone 3.5.2 release notes',
    { ios: 'listed', android: 'launch' }),
  nursing: feature('Nursing details', 'Choose which caregivers see time on each side for nursing logged by others.', 'Free',
    'The profile owner sets access. Total time stays visible.', 'Sharing Access policy',
    launch),
  plusSharing: feature('Shared Nubo Plus', 'One active Nubo Plus subscription covers all approved caregivers on the same baby profile.', 'Plus',
    'Access follows a verified subscriber after sync. The purchaser manages billing. Record visibility stays separate.', 'Plus sharing grants and sync',
    launch),
  watch: feature('Apple Watch', 'Log feeds, sleep, diapers and activities from your wrist.', 'Free',
    'Requires a compatible Apple Watch paired with an iPhone.', 'US App Store compatibility and release notes', iphone),
  voice: feature('In-app voice logging', 'Say what happened in English, review the entry and save it.', 'Free',
    'Voice processing runs on your phone. Saved records can sync when connected.', 'Voice logging access policy and US store descriptions', both),
  siri: feature('Siri', 'Siri uses a separate access check from the in-app microphone.', 'Plus',
    'An access check alone does not establish a public Siri entry point.', 'Voice logging access policy',
    { ios: 'unconfirmed', android: 'unsupported' }),
  alexa: feature('Alexa', 'Log through the Nubo skill on an Alexa device.', 'Plus',
    'Link your account and stay connected. Alexa uses Amazon’s service.', 'Skill setup and Plus feature checks', released),
  forecasts: feature('Sleep Forecasts', 'From ages 3 through 18 months, Nubo learns your baby’s sleep patterns and uses their last wake-up to estimate when to wind down for the next nap.', 'Free',
    'For babies born early, start three months after the due date. Estimates end before 19 months from birth and need a recent wake on this phone and enough similar sleep.', 'Sleep Forecasts eligibility and wake rules',
    launch),
  sleepHistory: feature('Sleep history', 'Look back at naps and time awake between logged sleeps.', 'Free',
    'Gaps reflect logged sleep sessions.', 'US store release notes', both),
  noticedMonday: feature('Nubo Noticed on Mondays', 'Read available observations free on Mondays.', 'Free',
    'A comparison needs enough recent records.', 'Nubo Noticed weekday access policy', released),
  noticed: feature('Nubo Noticed all week', 'See available observations about changes in recent routines any day.', 'Plus',
    'There may be no new pattern to show.', 'Nubo Noticed access policy', released),
  imprints: feature('Nubo Imprints', 'Turn everyday baby logs into art. Save the original PNG for your latest eligible period for free.', 'Free',
    'Samples are for viewing. Personal artwork needs qualifying logs and a completed period.', 'Imprints gallery and original export', imprints),
  imprintsCustom: feature('Imprints personalization and PDF', 'Personalize supported designs and export print-ready PDFs.', 'Plus',
    'Custom dates and parent-written designs require Plus. Check names, dates and personal totals before sharing.', 'Imprints export access', imprints),
  journal: feature('Journal', 'Look back at your logs and share a visual summary.', 'Free',
    'Review the picture before sending it.', 'US store release notes', both),
  messages: feature('Caregiver Messages', 'Leave an update for the next caregiver.', 'Mixed',
    'Receiving is free. Sending requires Plus for the profile owner. Messages stay visible for seven days.', 'Messages permissions and US App Store', { ios: 'listed', android: 'release' }),
  careVault: feature('Care Vault', 'Keep care notes and reference details together.', 'Mixed',
    'The profile owner can use it locally while signed out. A signed-in owner needs Plus to edit and share. Invited viewers have read-only access when permitted.', 'Care Vault access policy', released),
  reminders: feature('Reminders', 'Set reminders for everyday care.', 'Plus',
    'Allow notifications on your phone.', 'Reminder preferences and Plus feature checks', released),
  charts: feature('Charts and trends', 'Review totals and patterns in your logs.', 'Free',
    'Only recorded events appear.', 'Journal and chart screens', released),
  rhythm: feature('Daily Rhythm', 'Compare daily routines on one timeline.', 'Plus',
    'Coverage depends on the events you log.', 'Rhythm chart access', released),
  growth: feature('Growth tracking', 'Follow measurements with WHO and Fenton growth charts.', 'Free',
    'Use the charts for reference and ask your clinician about growth concerns.', 'Growth chart screens and US App Store', { ios: 'listed', android: 'release' }),
  advancedGrowth: feature('Advanced growth metrics', 'See additional growth measures such as Z-scores.', 'Plus',
    'Availability depends on age and measurements.', 'Advanced growth access and US App Store', { ios: 'listed', android: 'release' }),
  sleepSounds: feature('Sleep Sounds', 'Mix sounds to use at bedtime.', 'Plus',
    'Sound controls are separate from sleep logging.', 'Sleep Sounds access', released),
  huckleberryImport: feature('Huckleberry CSV import', 'Review supported Huckleberry records before adding them.', 'Free',
    'Check the child and time zone. Keep the original export.', 'Huckleberry parser and import preview',
    { ios: 'release', android: 'pending' }),
  naraImport: feature('Nara Baby CSV import', 'Review supported Nara Baby records before adding them.', 'Free',
    'Some entries can become notes. Sign in to include private pumping data.', 'Nara Baby parser and import preview', { ios: 'listed', android: 'release' }),
  nuboImport: feature('Nubo CSV import', 'Bring supported Nubo records into the app.', 'Free',
    'Review the destination profile and duplicate count before confirming.', 'Nubo CSV parser and import preview', released),
  csvExport: feature('CSV export', 'Save baby logs as a spreadsheet file.', 'Plus',
    'Review the file before sharing it.', 'CSV export access', released),
  liveActivities: feature('Live Activities', 'See timers and recent care updates on the iPhone Lock Screen.', 'Plus',
    'Requires a compatible iPhone with Live Activities enabled.', 'Live Activities access and iPhone settings',
    { ios: 'release', android: 'unsupported' }),
  activityUpdates: feature('Android activity updates', 'Follow active timers in Android notifications.', 'Free',
    'The Android release switch is off.', 'Android activity updates and notification settings',
    { ios: 'unsupported', android: 'unconfirmed' }),
  widgets: feature('Home Screen widgets', 'Check recent care from your Home Screen.', 'Free',
    'Available widgets depend on your phone.', 'Widget setup and release configuration', released),
  milestones: feature('Milestones', 'Keep track of firsts as your baby grows.', 'Free',
    'Add notes to remember the details.', 'Milestone screens', released),
  allergenLog: feature('Allergen journal', 'Log foods and add observations.', 'Free',
    'Ask your child’s clinician for guidance about allergies.', 'Allergen journal', released),
  safeStart: feature('Allergen SafeStart', 'Organize food introductions in the app.', 'Plus',
    'The allergen journal remains free.', 'Allergen SafeStart access', released),
  darkMode: feature('Dark mode', 'Use a darker display at night.', 'Free',
    'Extra color themes are optional.', 'Appearance preferences', released),
  themes: feature('Midnight Ember and Colorful mode', 'Choose a red night theme or different colors for each activity.', 'Plus',
    'Standard dark mode remains free.', 'Appearance preferences', released),
  preview: feature('Plus Preview', 'Eligible families can explore Plus for 14 days without subscribing.', 'Mixed',
    'The preview can start when you create a profile for a baby who has arrived or confirm their arrival. Existing Plus access or a paired Remote can affect eligibility. Earlier previews may last seven days. Free tracking continues without a charge.', 'Promotional preview activation and expiry', released),
  remote: feature('Nubo Remote', 'Log with dedicated buttons and sync by Bluetooth near a paired phone.', 'Remote',
    'Sold separately. Nubo Plus is included for the life of the Remote. Each paired phone keeps Plus with at least one Bluetooth connection every 30 days. The Remote reconnects automatically in the background when nearby.', 'Remote setup and device entitlement window', released),
  billing: feature('Nubo Plus', 'Add optional tools to the free app.', 'Plus',
    'The purchaser manages renewal and cancellation in the store used to subscribe.', 'Store billing and subscription products', released),
} satisfies Record<string, Feature>;

export type Capability = keyof typeof productFacts;
const platforms: Platform[] = ['ios', 'android'];

// Build time only. A local preview must never change the Pages workflow.
export const isCandidate = process.env.NUBO_CANDIDATE === '1' && process.env.GITHUB_ACTIONS !== 'true';
const previewImprints = isCandidate ? process.env.NUBO_CANDIDATE_IMPRINTS : undefined;

export function platformsFor(key: Capability): Platform[] {
  const { verification } = productFacts[key];
  return platforms.filter(platform => {
    if (verification === imprints && previewImprints) {
      return previewImprints === platform;
    }
    const status = verification[platform];
    return status === 'listed' || status === 'release' || status === 'launch' || (isCandidate && status === 'pending');
  });
}

export function available(key: Capability): boolean {
  return platformsFor(key).length > 0;
}

export function qualifierFor(key: Capability): string {
  const supported = platformsFor(key);
  if (supported.length !== 1) return '';
  return supported[0] === 'ios' ? 'on iPhone' : 'on Android';
}

// Include the space only when a platform is named in a sentence.
export const onDevice = (qualifier: string) => qualifier ? ' ' + qualifier : '';

export const imprintsPlatforms = platformsFor('imprints');
export const hasImprints = available('imprints');
export const imprintsQualifier = qualifierFor('imprints');
export const forecastsPlatforms = platformsFor('forecasts');
export const hasForecasts = available('forecasts');
export const forecastsQualifier = qualifierFor('forecasts');
export const nursingPlatforms = platformsFor('nursing');
export const hasNursingControls = available('nursing');
export const nursingQualifier = qualifierFor('nursing');
export const pumpingPlatforms = platformsFor('pumping');
export const pumpingQualifier = qualifierFor('pumping');
export const hasPlusSharing = platformsFor('plusSharing').length === 2;
export const hasMondayNoticed = available('noticedMonday');
export const hasHuckleberryImport = available('huckleberryImport');
export const huckleberryQualifier = qualifierFor('huckleberryImport');
