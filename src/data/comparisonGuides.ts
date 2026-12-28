import { privacyApps } from './privacyComparison';
import { comparisons, country, sources, type Source } from './competitorFacts';
import { available, forecastAgeNote, forecastMinimumAge, forecastOffer, forecastsQualifier, hasForecasts, onDevice, productFacts } from './productFacts';

// These task-specific shortlists are independent of the hub's Rival matrix.
// Store identities and unresolved questions are in docs/seo/comparison-guides-2026-12-24.md.
export const guidePaths = {
  free: '/blog/tracking/best-free-baby-tracker-apps/',
  shared: '/blog/caregiver/best-shared-baby-tracker-apps/',
  privacy: '/blog/privacy/best-private-baby-tracker-apps/',
  sleep: '/blog/sleep/best-free-baby-sleep-tracker-apps/',
  voice: '/blog/tracking/baby-tracker-apps-with-voice-logging/',
} as const;
export type GuideTopic = keyof typeof guidePaths;

// A review of these pages does not change the review date of the full matrix.
export const reviewed = '2026-12-27';
type Evidence = 'pricing' | 'support' | 'product';
function finding(source: Source, evidence: Evidence, text: string, unknown = '', checked = reviewed) {
  return { source, evidence, text, checked, country, unknown };
}
type Finding = ReturnType<typeof finding>;
interface GuideRow {
  app: string;
  facts: Finding[];
}

// Link the first finding through the app name and any further claims directly.
const sofi = finding('sofiFree', 'pricing', 'Free for unlimited caregivers. Each person needs a free account to share.');
const miara = finding('miaraSharing', 'product', 'Free, unlimited invitations. Each person signs in separately. Caregivers log. Viewers only read.');
const nubo = finding('nuboSharing', 'product', 'Free for unlimited caregivers with separate sign-ins.');
const huckleberry = finding('hprice', 'pricing', 'Free with one shared login.');
const pebbi = finding('pebbiPlans', 'pricing', 'Two caregivers free for one baby. A third needs Premium, which covers up to ten caregivers.');
function voiceAccess(source: Source, status: typeof productFacts.voice.access | 'Premium' | 'Planned' | 'Not listed', evidence: Evidence = 'product') {
  return finding(source, evidence, status);
}

// Keep rows keyed by feature so reordering an app cannot shift another app’s values.
export const freeFeatures = {
  daily: 'Two parents log by hand',
  three: 'Grandma joins (3 people)',
  four: 'A sitter joins (4 people)',
  voice: 'Two parents log by voice',
  milk: 'Track freezer bags',
  sharing: 'People sharing for free',
  temporary: 'Timed sitter access',
  offline: 'Log by hand offline',
  photo: 'Scan a paper log',
  naps: 'Nap predictions',
  reminders: 'Reminder from last feed',
  ads: 'Ads in the app',
  history: 'Saved history',
  charts: 'Charts and statistics',
  insights: 'Personalized insights',
  chat: 'AI chat about logs',
  storage: 'Shared log storage',
  csv: 'CSV export',
  imports: 'Example CSV imports',
  widgets: 'Home Screen widgets',
  watch: 'Apple Watch',
  funding: 'How the app is funded',
} as const;

interface FreeApp {
  name: string;
  source: Source;
  features: Record<keyof typeof freeFeatures, string>;
  references: Partial<Record<Source, string>>;
}

export const freeApps: FreeApp[] = [
  {
    name: 'Nubo', source: 'nuboFree',
    features: {
      daily: productFacts.logging.access, three: 'Free', four: 'Free', sharing: 'Unlimited', temporary: 'Free\nSet end time',
      offline: productFacts.offline.access, voice: 'Free\nEnglish, offline', photo: productFacts.photoLogging.access,
      naps: hasForecasts ? `Free\n${forecastMinimumAge}${onDevice(forecastsQualifier)}` : 'Not listed',
      reminders: productFacts.autoReminders.access, milk: 'No inventory', ads: 'None',
      history: 'Full log', charts: productFacts.charts.access, insights: 'Free Mondays\nPlus all week', chat: `${productFacts.askNubo.name} (beta)\nFree on device`,
      storage: 'Caregivers’ phones', csv: productFacts.csvExport.access, imports: 'Nara, Huckleberry, Nubo',
      widgets: productFacts.widgets.access, watch: productFacts.watch.access,
      funding: 'Plus and the optional Remote',
    },
    references: {
      nuboSharing: 'Sharing', nuboData: 'Privacy', nuboHistory: 'History', nuboBatch: 'Voice',
      nuboPhoto: 'Photo logging', nuboReminders: 'Reminders', nuboPrivacy: 'Milk tracking',
      nuboMonday: 'Insights', nuboAsk: 'Ask Nubo beta', nuboWatch: 'Apple Watch',
      nuboMigration: 'Imports', nuboExport: 'Export',
    },
  },
  {
    name: 'Huckleberry', source: 'hprice',
    features: {
      daily: 'Free', three: 'Limit unclear', four: 'Limit unclear', sharing: 'One shared login', temporary: 'Shared login',
      offline: 'Free', voice: 'Plus', photo: 'Plus', naps: 'Plus', reminders: 'Free',
      milk: 'Not verified', ads: 'No “Contains ads” label on Play', history: 'Logs retained', charts: 'Free', insights: 'Plus',
      chat: 'Berry\n(Premium)', storage: 'Servers', csv: 'Plan unclear', imports: 'Nara',
      widgets: 'Plus', watch: 'Plus',
      funding: 'Plus and Premium',
    },
    references: {
      hshare: 'Sharing', hoffline: 'Offline', hcancel: 'History', hreminders: 'Reminders', hadj: 'Sleep prediction age',
      hreports: 'Charts', hai: 'Recent entries', hplay: 'Google Play', hphoto: 'Photos', hberry: 'Berry chat', himport: 'Import', hexport: 'Export', happ: 'US App Store',
    },
  },
  {
    name: 'Miara', source: 'miaraFree',
    features: {
      daily: 'Free', three: 'Free', four: 'Free', sharing: 'Unlimited', temporary: 'Not verified', offline: 'Free',
      voice: 'Free\nBasic commands', photo: 'Not verified', naps: 'Free', reminders: 'Free\nUsual gap',
      milk: 'No inventory', ads: 'None', history: 'Full archive', charts: 'Free', insights: 'Free\nCloud AI',
      chat: 'Each caregiver connects their own AI', storage: 'Servers', csv: 'Free', imports: 'Nara, Huckleberry',
      widgets: 'Free', watch: 'Free',
      funding: 'Self-funded',
    },
    references: {
      miaraPumping: 'Pumping', miaraSiri: 'Siri', miaraVoice: 'Voice', miaraSleep: 'Sleep predictions', miaraAssistants: 'AI connections', miaraPrivacy: 'Privacy',
      miaraSharing: 'Sharing', miaraSupport: 'Invite codes', miaraFunding: 'Funding', miaraLog: 'History and files',
    },
  },
  {
    name: comparisons.nighp.name, source: 'bplay',
    features: {
      daily: 'Free with ads', three: 'Free\nSync group', four: 'Free\nSync group', sharing: '4 devices tested',
      temporary: 'Not verified', offline: 'Not verified', voice: 'Paid Siri Shortcuts\nQuick Log plan unclear', photo: 'Not verified',
      naps: 'Plus', reminders: 'Reset unclear', milk: 'Not verified', ads: 'Yes on Free',
      history: 'Daily log', charts: 'Free', insights: 'Not verified', chat: 'Not verified', storage: 'Servers',
      csv: 'Not verified', imports: 'Not verified', widgets: 'iOS\nPlan unclear', watch: 'Paid upgrade',
      funding: 'Ads, Plus and Group Plus',
    },
    references: {
      bapp: 'iPhone and Plus', bfaq: 'iPhone sync and Watch', bafaq: 'Android sync', bprivacy: 'Privacy',
    },
  },
  {
    name: 'Robin Baby', source: 'robinPlans',
    features: {
      daily: 'Free', three: 'Free', four: 'Premium', sharing: '3 people total', temporary: 'Manual removal', offline: 'Plan unclear',
      voice: 'Premium', photo: 'Premium', naps: 'Premium', reminders: 'Free', milk: 'Free',
      ads: 'None', history: 'Full log', charts: 'Free\nLast 14 days', insights: 'Free\nNap changes', chat: 'Ask Robin\n(Premium)',
      storage: 'Servers', csv: 'Free', imports: 'Nara, Huckleberry, Baby Tracker',
      widgets: 'Premium', watch: 'Premium',
      funding: 'Premium',
    },
    references: {
      robinFree: 'Free plan and milk storage', robinPrivacy: 'Privacy', robinSupport: 'Access',
      robinUpdates: 'Offline and reminders', robinHome: 'Earlier accounts',
    },
  },
  {
    name: 'Pebbi', source: 'pebbiPlans',
    features: {
      daily: 'Free', three: 'Premium', four: 'Premium', sharing: '2 people total', temporary: 'Free for two\nSet end date',
      offline: 'Free', voice: 'Not verified', photo: 'Not verified', naps: 'Premium', reminders: 'Free',
      milk: 'Not verified', ads: 'None', history: 'Full log', charts: 'Free', insights: 'Free\nOn device',
      chat: 'Not verified', storage: 'Servers', csv: 'Free', imports: 'Nara, Pebbi',
      widgets: 'Planned', watch: 'Planned',
      funding: 'Premium',
    },
    references: {
      pebbiRoadmap: 'Widgets and watches', pebbiPrivacy: 'Storage', pebbiAccess: 'Access',
      pebbiReminders: 'Reminders', pebbiExport: 'Export',
    },
  },
];

export const guideTables: Record<Exclude<GuideTopic, 'free' | 'privacy'>, { question: string; rows: GuideRow[] }> = {
  shared: {
    question: 'Can two parents and a sitter share one log?',
    rows: [
      { app: 'Nubo', facts: [nubo, finding('nuboSharing', 'product', 'Scan a QR code. Ongoing access includes all shared history. Temporary access can include the last 24 hours or just new entries and ends automatically.')] },
      { app: 'Robin Baby', facts: [
        finding('robinFree', 'pricing', 'Free for three people total, each with a separate login.'),
        finding('robinSupport', 'support', 'A sitter can see and edit entries for every child in the family. The admin can remove them.', 'We couldn’t confirm automatic removal.'),
      ] },
      { app: 'Miara', facts: [miara, finding('miaraSupport', 'support', 'A one-use code expires in seven days.', 'We couldn’t confirm a time limit after joining.')] },
      { app: 'Sofi', facts: [sofi, finding('sofiSharing', 'support', 'Invite by email and code. One person can start a timer and another can stop it. The owner can remove people.')] },
      { app: 'Pebbi', facts: [pebbi, finding('pebbiAccess', 'support', 'Set an end date for Log only or View only access.')] },
      { app: 'Huckleberry', facts: [huckleberry, finding('hshare', 'support', 'Updates sync when both phones are online.', 'We couldn’t verify a device limit or individual sitter controls.')] },
    ],
  },
  sleep: {
    question: 'When can I get a free nap prediction?',
    rows: [
      ...(hasForecasts ? [{ app: `Nubo${onDevice(forecastsQualifier)}`, facts: [finding('nuboForecasts', 'product', `${forecastOffer} ${forecastAgeNote}`)] }] : []),
      { app: 'Sofi', facts: [finding('sofiSleep', 'product', 'Free from two months. Set a usual morning start and bedtime, then record naps.', 'We couldn’t verify a minimum number of naps or an age adjustment for early births.')] },
      { app: 'Miara', facts: [finding('miaraSleep', 'product', 'Free with at least three finished days and four examples of that nap in the last ten days. A bedtime window needs four bedtimes.', 'We couldn’t verify a minimum age or adjustment for early births.')] },
    ],
  },
  voice: {
    question: 'Voice logging by app after free trials',
    rows: [
      // In-app voice, Siri, Alexa. Only Nubo documents an Alexa skill.
      { app: 'Nubo', facts: [
        voiceAccess('nuboVoice', productFacts.voice.access),
        voiceAccess('nuboSiri', !available('siri') ? 'Planned' : productFacts.siri.access),
        voiceAccess('nuboAlexa', productFacts.alexa.access),
      ] },
      { app: 'Miara', facts: [
        voiceAccess('miaraVoice', 'Free'),
        voiceAccess('miaraSiri', 'Free'),
        voiceAccess('miaraVoice', 'Not listed'),
      ] },
      { app: 'Robin Baby', facts: [
        voiceAccess('robinVoice', 'Premium'),
        voiceAccess('robinVoice', 'Premium'),
        voiceAccess('robinVoice', 'Not listed'),
      ] },
      { app: 'Huckleberry', facts: [
        voiceAccess('hai', 'Plus', 'support'),
        voiceAccess('hsiri', 'Plus', 'support'),
        voiceAccess('hprice', 'Not listed', 'pricing'),
      ] },
    ],
  },
};

// Sources used by the article outside its comparison table.
const articleSources: Record<Exclude<GuideTopic, 'free' | 'privacy'>, Source[]> = {
  shared: ['hshareTimer'],
  sleep: ['robinFree', 'robinHome', 'hfree', 'hprice', 'hadj', 'hoffline'],
  voice: ['miaraAssistants', 'robinFree', 'robinPlans', 'robinSupport', 'robinPrivacy', 'hphoto'],
};

export function guideCitations(topic: GuideTopic) {
  if (topic === 'privacy') {
    return privacyApps.flatMap(app => Object.keys(app.references).map(key => sources[key as Source]));
  }
  if (topic === 'free') {
    return freeApps.flatMap(({ source, references }) =>
      [sources[source], ...Object.keys(references).map(key => sources[key as Source])]
    );
  }
  const tableSources = guideTables[topic].rows.flatMap(row => row.facts.map(fact => fact.source));
  return [...new Set([...tableSources, ...articleSources[topic]].map(key => sources[key]))];
}
