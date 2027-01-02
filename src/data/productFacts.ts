// Server-side Astro data. Render individual facts, never serialize the ledger.
// "listed" refers to store listings. "release" includes features confirmed
// for the published app independently of the store description.
export type Platform = 'ios' | 'android';
type Status = 'listed' | 'release' | 'unconfirmed' | 'unsupported';
type Verification = Record<Platform, Status>;
type Access = 'Free' | 'Plus' | 'Remote' | 'Mixed';

interface Feature {
  name: string;
  benefit: string;
  access: Access;
  caveat: string;
  source: string;
  verification: Verification;
}

const both: Verification = { ios: 'listed', android: 'listed' };
const released: Verification = { ios: 'release', android: 'release' };
const iphone: Verification = { ios: 'listed', android: 'unsupported' };

export const forecastMinimumAge = '3 months and older';
export const forecastOffer = `Free nap and bedtime predictions for babies ${forecastMinimumAge}.`;
export const forecastAgeNote = 'For babies born early, forecasts start three months after the due date.';
export const forecastAccuracy = 'For children whose parents agreed to let us review their sleep logs, 80.4% of sleeps started within 20 minutes of the time Nubo predicted. The more closely your logs match when your baby fell asleep and woke up, the more accurate Nubo’s forecasts can be.';
export const forecastUpdate = 'If your baby falls asleep early or takes an extra nap, log it as usual. Nubo removes the old forecast or uses the new sleep entry to estimate the next nap or bedtime.';
export const productFactsReviewed = '2026-12-23';
export const privateIntelligence = 'Private intelligence';
export const bathNightQuestion = 'Does she sleep better on bath nights?';
export const askNuboAvailability = 'Currently by invitation';
export const askNuboHowItWorks = 'The app interprets your question on your phone. It calculates the answer using only what you and your caregivers logged.';
export const askNuboPrivacy = 'Your question, the records used and the answer stay on your phone whether you’re online or offline.';
export const voiceTranscriptPrivacy = 'After you save an entry, no one can read the transcript in the app. Your backups can include it.';
export const aiTrainingPolicy = 'We do not use your baby’s data or your interactions with Nubo to train AI models. This includes what you say during voice logging, saved transcripts, notes you write, questions you ask Nubo, photos you scan and the details extracted from them.';
// Match the notice shown before "Scan photo" in the app.
export const photoRetention = 'Nubo’s scanning service retains no photos or extracted details. OpenAI may retain data for up to 30 days for safety monitoring.';
export const photoDisclosure = `Nubo and OpenAI process your photo. ${photoRetention} Your data is not used to train AI models.`;
export const photoAliases = 'photo logging scan scanning daycare app daily report sheet handwritten care log camera photo library screenshot copy paste clipboard image recognition AI logging';
export const attributionAliases = 'individual caregiver tracking caregiver activity attribution who logged an event who last added edited deleted a log entry show hide caregiver names who can see who logged an entry';
export const caregiverHistoryAliases = 'log-only caregiver role logging only limited history access sitter babysitter nanny without full prior history';
export const localLogging = 'You can log feeds, sleep and diapers on one phone without a Nubo account.';
export const accountIdentity = 'Nubo uses an ID linked to your Apple or Google sign-in to recognize your account when you reinstall the app.';
export const caregiverName = 'Nubo saves the name Apple or Google shares when you sign in. That name can appear in caregiver invitations.';
export const backupOwnership = 'Nubo uses your account ID to tell which baby profiles you own. Only those profiles go into your automatic backup.';
export const googleProfilePhoto = 'Even if Google provides a link to your profile picture, Nubo leaves it out of the information it sends to our servers when you sign in.';
export const accountEmail = 'Nubo can use the email address it receives to contact you about an incident.';
export const automaticBackups = 'Automatic backups are on by default once you sign in and connect your cloud storage.';
export const backupStatus = 'Open Settings → Backup & Restore and look under Last Backup for the time of your most recent successful backup.';
export const backupLimit = 'If the only copy was on a lost phone, signing in can’t bring those entries back.';
export const caregiverRejoin = 'Invited caregivers can rejoin on the new phone with a fresh invitation. The primary caregiver can deregister the old phone.';
export const caregiverDelivery = 'Your phone encrypts each shared entry before sending it. Your caregiver’s phone can receive it later, when it comes online.';
export const caregiverRecovery = 'Nubo automatically checks for missed updates and brings your shared log back in sync. You don’t need to enter the same feed twice.';

// Keep one independent platform decision for artwork and Plus export options.
const imprints: Verification = { ...released };

function feature(
  name: string,
  benefit: string,
  access: Access,
  caveat: string,
  source: string,
  verification: Verification,
): Feature {
  return { name, benefit, access, caveat, source, verification };
}

export const productFacts = {
  photoLogging: feature('Photo logging', 'Turn a photo or screenshot of a daycare report into draft entries with cloud AI. You can review a whole day of feeds, naps and diaper changes without retyping each one.', 'Plus',
    'Paste a copied screenshot with Clipboard, choose a saved image from Photos or use Camera for a paper report. Nubo explains how it processes the image before you scan. Correct any details and choose which entries to save.', 'Nubo Plus photo logging on iPhone and Android, confirmed for December 27, 2026', released),
  intelligence: feature('Nubo Intelligence', 'When you log a bottle, Nubo suggests an amount based on recent feeds of the same kind. You can change it to match what your baby drank.', 'Mixed',
    'Nubo Noticed needs enough recent and earlier logs. Access to Nubo Noticed depends on the plan and day of the week.', 'Voice logging, feed entry, growth charts and Nubo Noticed on iPhone and Android', released),
  bottleSuggestions: feature('Suggested bottle amounts', 'When you log a bottle, Nubo suggests an amount based on recent feeds of the same kind. Change the suggestion to the amount your baby actually drank.', 'Free',
    'The suggestion helps fill in a recorded feed.', 'Nubo Intelligence feed entry', released),
  observationTags: feature('Automatic observation titles and tags', 'Nubo Intelligence uses the words in a voice or text note to suggest a title and add tags on your phone.', 'Free',
    'Titles and tags help you recognize a note when looking back.', 'Nubo Intelligence observation processing', released),
  growthProjections: feature('Growth projections', 'Nubo estimates today’s weight, length or head circumference by following the growth curve from your baby’s last measurement.', 'Free',
    'The estimate and the latest recorded measurement are shown separately.', 'Nubo Intelligence growth charts', released),
  smartSessions: feature('Smart Sessions', 'Nubo can group related logs of any event type into one session and keep the individual entries visible.', 'Free',
    'If your baby sleeps for 25 minutes, wakes for five and sleeps another 20, you see one 45-minute nap with the five-minute break still visible.', 'Smart Sessions event grouping on iPhone and Android', released),
  logging: feature('Daily tracking', 'Log feeds, sleep, diapers, medicine, growth and notes.', 'Free',
    'Start on one phone without an account. Use a separate profile for each child.', 'US store descriptions and Free plan', both),
  quickLog: feature('Quick Log', 'Add a routine entry with a tap.', 'Free',
    'Set up the shortcuts you use most.', 'Quick Actions', released),
  phoneHand: feature('One-handed logging', 'Move the buttons in Quick Actions to the left or right and put the activities you use most at the top.', 'Free',
    'Choose Phone Hand in App Preferences.', 'Phone Hand setup guide for iPhone and Android', both),
  temperature: feature('Temperature tracking', 'Enter a thermometer reading in °F or °C. Look back at the time and temperature of each reading in your baby’s timeline.', 'Free',
    'Readings are entered manually.', 'iOS and Android temperature entry controls', released),
  symptoms: feature('Symptom tracking', 'Record the symptoms you notice and how severe each one seems. You can add a temperature reading to the same entry.', 'Free',
    'Severity reflects the caregiver’s observations.', 'iOS and Android symptom entry controls', released),
  vaccines: feature('Vaccine log', 'Choose from a comprehensive list of childhood vaccines used worldwide. Record each vaccine’s name and the date your child received it.', 'Free',
    'Nubo keeps a personal log. It doesn’t provide vaccination schedules or update clinic records.', 'iOS and Android vaccine pickers and vaccine tracker guide', both),
  newbornGuidance: feature('What To Expect', 'See what’s typical for your baby’s stage of development. Nubo checks your baby’s recent sleep, feeding and wet diaper logs against the guidance for their current age.', 'Free',
    'Available from birth through day 90 for babies born at 37 weeks or later with a birth date in their profile.', 'What To Expect guide for iPhone and Android', both),
  offline: feature('Offline tracking', 'Keep logging when you lose your connection.', 'Free',
    localLogging, 'Free plan and local event storage', released),
  backup: feature('Personal encrypted backups',
    `${automaticBackups} Nubo saves an encrypted copy to your connected iCloud account on iPhone or Google Drive on Android. ${backupStatus} You can also start a backup manually.`, 'Free',
    'To restore your last successful backup, sign in to the Nubo account that owns the profile and use the same iCloud or Google Drive account that holds the backup. Invited caregivers can rejoin with a fresh invitation.', 'Backup & Restore on iPhone and Android', released),
  sync: feature('Caregiver sync', 'Invite unlimited caregivers on iPhone and Android.', 'Free',
    'Each caregiver signs in separately and joins the same baby profile.', 'US store descriptions and caregiver plan', both),
  caregiverAttribution: feature('Caregiver-specific log attribution',
    'Nubo records who last added, edited or deleted an entry. The primary caregiver decides whether other caregivers can see who logged it.', 'Free',
    '', 'Log attribution and visibility confirmed by the product owner', released),
  caregiverListPrivacy: feature('Caregiver list privacy',
    'Only the primary caregiver (the profile owner) can see the caregiver list. Invited caregivers can log and review the baby’s shared care records without seeing who else has access.', 'Free',
    'Record visibility depends on each caregiver’s sharing access.', 'Caregiver list visibility confirmed by the product owner', released),
  temporaryCaregiverAccess: feature('Temporary Caregiver Access',
    'Invite a babysitter for the evening or grandparents for the weekend. Choose how long they have access, from a couple of hours to two days.', 'Free',
    'When time is up, Nubo automatically ends access and clears the shared log from the caregiver’s app.', 'Temporary caregiver access on iPhone and Android', released),
  caregiverHistory: feature('Caregiver logging with limited history',
    'Both ongoing and temporary caregivers can log care and see new shared entries. Ongoing access includes your baby’s full shared history. With temporary access, you can share the last 24 hours of logs or no earlier entries.', 'Free',
    '', 'Caregiver access confirmed by the product owner and the sharing settings', released),
  handoff: feature('Caregiver handoff', 'When you take over, check Quick Actions for the latest feed, nap and diaper change. Read Caregiver Messages for important updates.', 'Mixed',
    'Live Activities require a compatible iPhone. Sending messages requires Plus for the profile owner.', 'Quick Actions, Live Activities and Caregiver Messages', released),
  pumping: feature('Private pumping', 'Your pumping sessions and the amount of milk you collect stay private. Caregivers see the bottles you log on your baby’s shared timeline.', 'Free',
    '', 'Pumping access policy and iPhone release notes',
    { ios: 'listed', android: 'release' }),
  nursing: feature('Nursing details', 'Choose which caregivers see time on each side for nursing logged by others.', 'Free',
    'The profile owner sets access. Total time stays visible.', 'Sharing Access policy',
    released),
  plusSharing: feature('Shared Nubo Plus', 'One active Nubo Plus subscription covers all approved caregivers on the same baby profile.', 'Plus',
    'Link the subscription to your Nubo account for verification. The purchaser manages billing. Sharing Plus leaves record permissions unchanged.', 'Plus sharing grants and sync',
    released),
  watch: feature('Apple Watch', 'Log feeds, sleep, diapers and activities from your wrist.', 'Free',
    'Requires a compatible Apple Watch paired with an iPhone.', 'US App Store compatibility and release notes', iphone),
  voice: feature('In-app voice logging', 'Say what happened, review the entry and save it.', 'Free',
    `Your phone processes your speech. ${voiceTranscriptPrivacy}`, 'Voice logging access policy and US store descriptions', both),
  askNubo: feature('Ask Nubo', askNuboPrivacy, 'Free',
    'Ask Nubo is free and currently available by invitation.', 'Ask Nubo on iPhone and Android by invitation', released),
  siri: feature('Siri', 'Siri uses a separate access check from the in-app microphone.', 'Plus',
    'An access check alone does not establish a public Siri entry point.', 'Voice logging access policy',
    { ios: 'unconfirmed', android: 'unsupported' }),
  alexa: feature('Alexa', 'Alexa transcribes what you say and sends the text to Nubo. Nubo’s servers interpret your request and log the event or answer your question. Alexa reads Nubo’s reply aloud or displays it on screen.', 'Plus',
    'You need a linked Nubo account and an internet connection.', 'Skill setup and Plus feature checks', released),
  forecasts: feature('Sleep Forecasts', 'Each Sleep Forecast shows a suggested wind-down time alongside the estimated sleep time. Nubo uses your baby’s age and recent sleep patterns to estimate both.', 'Free',
    forecastOffer, 'Sleep Forecasts eligibility',
    released),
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
  'doctor-reports': feature('Doctor reports', 'Save or share detailed summaries, daily totals and timeline charts as easy-to-read reports. Share bottle amounts, nursing duration or sleep patterns with your pediatrician, doula, lactation consultant or other caregivers for appointments and handoffs.', 'Free',
    '', 'Journal share previews and PNG exports on iPhone and Android', both),
  messages: feature('Caregiver Messages', 'Leave an update for the next caregiver.', 'Mixed',
    'Receiving is free. Sending requires Plus for the profile owner. Messages stay visible for seven days.', 'Messages permissions and US App Store', { ios: 'listed', android: 'release' }),
  careVault: feature('Care Vault', 'Keep care notes and reference details together.', 'Mixed',
    'The profile owner can use it locally while signed out. A signed-in owner needs Plus to edit and share. Invited viewers have read-only access when permitted.', 'Care Vault access policy', released),
  reminders: feature('Reminders', 'Choose a date and time for a reminder, like “Pack the daycare bag” at 7 AM tomorrow.', 'Free',
    'Allow notifications on your phone.', 'iOS and Android manual reminder editors', released),
  autoReminders: feature('Auto Reminders', 'Choose how long after a feed you’d like a reminder. Each time you log a bottle, Nubo counts from the new feed time so you don’t have to reset the reminder.', 'Plus',
    'Allow notifications on your phone.', 'Auto Reminders settings and Plus access checks', released),
  charts: feature('Charts and trends', 'Review totals and patterns in your logs.', 'Free',
    'Only recorded events appear.', 'Journal and chart screens', released),
  smartAverages: feature('Smart Averages', 'Nubo shows a typical range when your logged daily totals form a consistent pattern.', 'Free',
    'For formula, Nubo skips days with no formula logged. A day with just one bottle logged can still count, even if you missed other entries.', 'Smart Average chart preference and typical range calculation', released),
  rhythm: feature('Daily Rhythm', 'Chart sleep or another event type across days for free.', 'Mixed',
    'Nubo Plus overlays multiple event types on one timeline.', 'Individual and combined Journal charts', released),
  growth: feature('Growth tracking', 'Follow measurements with WHO and Fenton growth charts.', 'Free',
    'Use the charts for reference and ask your clinician about growth concerns.', 'Growth chart screens and US App Store', { ios: 'listed', android: 'release' }),
  advancedGrowth: feature('Advanced growth metrics', 'See additional growth measures such as Z-scores.', 'Plus',
    'Availability depends on age and measurements.', 'Advanced growth access and US App Store', { ios: 'listed', android: 'release' }),
  sleepSounds: feature('Sleep Sounds', 'Mix sounds to use at bedtime.', 'Plus',
    'Sound controls are separate from sleep logging.', 'Sleep Sounds access', released),
  huckleberryImport: feature('Huckleberry CSV import', 'Review supported Huckleberry records before adding them.', 'Free',
    'Check the child and time zone. Keep the original export.', 'Huckleberry parser and import preview',
    released),
  naraImport: feature('Nara Baby CSV import', 'Review supported Nara Baby records before adding them.', 'Free',
    'Some entries can become notes. Sign in to include private pumping data.', 'Nara Baby parser and import preview', { ios: 'listed', android: 'release' }),
  nuboImport: feature('Nubo CSV import', 'Moving from iPhone to Android? As the primary caregiver, export your baby’s logs to CSV on your iPhone and import the file into Nubo on Android.', 'Free',
    'Check the baby’s profile, dates and duplicates in the preview before importing supported records.', 'Nubo CSV parser and import preview', released),
  csvExport: feature('CSV export', 'Save baby logs as a spreadsheet file.', 'Free',
    'Review the file before sharing it.', 'CSV export access', released),
  liveActivities: feature('Live Activities', 'Check a running timer, the last logged feed, the last diaper change or a sleep forecast without unlocking your iPhone.', 'Plus',
    'Enable Live Activities on a compatible iPhone and choose what to show on your Lock Screen in App Preferences.', 'Live Activities access and iPhone settings',
    { ios: 'release', android: 'unsupported' }),
  liveGlance: feature('Live Glance', 'Grandma logs a bottle at 4:12\u00a0p.m. You can see the feed time on your iPhone Lock Screen without opening Nubo.', 'Plus',
    'Live Glance updates an existing Live Activity with entries from the app, Nubo Remote or Alexa.', 'Live Glance caregiver updates on iPhone',
    { ios: 'release', android: 'unsupported' }),
  activityUpdates: feature('Android activity updates', 'Follow active timers in Android notifications.', 'Free',
    'The Android release switch is off.', 'Android activity updates and notification settings',
    { ios: 'unsupported', android: 'unconfirmed' }),
  widgets: feature('Home Screen widgets', 'Check the last feed from your Home Screen or use a widget shortcut to log feeds, sleep, diapers and activities.', 'Free',
    '', 'Widget setup and release configuration', released),
  milestones: feature('Milestones', 'Keep track of firsts as your baby grows.', 'Free',
    'Add notes to remember the details.', 'Milestone screens', released),
  allergenLog: feature('Allergen journal', 'Record the food, exposure date and time, reaction severity and your notes in one allergen entry. You can also mark that you saw no reaction or that you’re unsure.', 'Free',
    'Ask your child’s clinician for guidance about allergies.', 'Allergen journal', released),
  safeStart: feature('Allergen SafeStart', 'Follow a guided plan for early introduction of nine common allergens as your baby starts solids. Get recommendations for which foods to try first, serving ideas and smart wait windows between new allergens. Re-exposure reminders help you offer foods regularly to support developing food tolerance. Record foods and observations, track progress, and see confidence scores for each allergen based on recorded exposures and reactions.', 'Plus',
    'Discuss food introductions and any reactions with your pediatrician. The allergen journal remains free.', 'Allergen SafeStart introduction guide, progress, confidence scores and re-exposure reminders', released),
  darkMode: feature('Dark mode', 'Use a darker display at night.', 'Free',
    'Extra color themes are optional.', 'Appearance preferences', released),
  midnightEmber: feature('Midnight Ember', 'Schedule a soft red display for night feeds so you can check the last bottle time without a bright white screen. You choose when Nubo switches back to your usual colors.', 'Plus',
    'The schedule applies only to Nubo on this phone.', 'Appearance preferences', released),
  colorfulMode: feature('Colorful mode', 'Feeds, naps and diaper changes each have their own color, so you can spot the last nap without reading every entry.', 'Plus',
    'Standard dark mode remains free.', 'Appearance preferences', released),
  preview: feature('Plus Preview', 'Eligible families can try Plus for 14 days with a one-time Preview, without subscribing.', 'Mixed',
    'The preview can start when you create a profile for a baby who has arrived or confirm their arrival. Existing Plus access or a paired Remote can affect eligibility. Earlier previews may last seven days. Free tracking continues without a charge.', 'Promotional preview activation and expiry', released),
  remote: feature('Nubo Remote', 'Press a button to log a feed, nap or diaper change while your phone stays in your pocket.', 'Remote',
    'Sold separately. Nubo Plus is included for the life of the Remote. Each paired phone keeps Plus with at least one Bluetooth connection every 30 days. The Remote reconnects automatically in the background when nearby.', 'Remote setup and device entitlement window', released),
  billing: feature('Nubo Plus', 'Add optional tools to the free app.', 'Plus',
    'The purchaser manages renewal and cancellation in the store used to subscribe.', 'Store billing and subscription products', released),
} satisfies Record<string, Feature>;

export type Capability = keyof typeof productFacts;
const platforms: Platform[] = ['ios', 'android'];

// Build time only. A local preview must never change the Pages workflow.
const isCandidate = process.env.NUBO_CANDIDATE === '1' && process.env.GITHUB_ACTIONS !== 'true';
const previewImprints = isCandidate ? process.env.NUBO_CANDIDATE_IMPRINTS : undefined;

export function platformsFor(key: Capability): Platform[] {
  const { verification } = productFacts[key];
  return platforms.filter(platform => {
    if (verification === imprints && previewImprints) {
      return previewImprints === platform;
    }
    const status = verification[platform];
    return status === 'listed' || status === 'release';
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
export const signInPurpose = `Sign in with Apple on iPhone or Google on Android to set up encrypted backups, share a log with caregivers you approve or track pumping privately${onDevice(pumpingQualifier)}.`;
export const hasPlusSharing = platformsFor('plusSharing').length === 2;
export const hasMondayNoticed = available('noticedMonday');
export const intelligenceFeatures = [
  {
    name: productFacts.smartSessions.name,
    detail: productFacts.smartSessions.benefit,
  },
  ...(hasForecasts ? [{
    name: `Sleep forecasting${onDevice(forecastsQualifier)}`,
    detail: 'Nubo uses your baby’s age and recent sleep history to estimate the next nap or bedtime and suggest when to wind down.',
  }] : []),
  {
    name: 'On-device voice logging',
    detail: 'Say what happened. Your phone picks out details like the time and amount for you to review, even offline.',
  },
  {
    name: 'Observation titles and tags',
    detail: productFacts.observationTags.benefit,
  },
  {
    name: 'Suggested bottle amounts when logging',
    detail: productFacts.bottleSuggestions.benefit,
  },
  {
    name: 'Growth projections',
    detail: productFacts.growthProjections.benefit,
  },
  {
    name: 'Nubo Noticed',
    detail: 'With enough logs to compare, Nubo can show you how much the daily bottle totals you recorded have changed since last week.',
  },
];
export const hasHuckleberryImport = available('huckleberryImport');
export const huckleberryQualifier = qualifierFor('huckleberryImport');
export const freeImportAnswer = hasHuckleberryImport && !huckleberryQualifier
  ? 'Yes, you can import supported CSV records from Huckleberry, Nara Baby and Nubo for free on iPhone and Android.'
  : `Yes, you can import supported CSV records from Nara Baby and Nubo for free on iPhone and Android.${hasHuckleberryImport ? ` Huckleberry import is free ${huckleberryQualifier}.` : ''}`;
