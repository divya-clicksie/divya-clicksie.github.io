import { country, offers, sources, type Source } from './competitorFacts';
import { forecastAgeNote, forecastMinimumAge, forecastsQualifier, hasForecasts, onDevice, productFacts } from './productFacts';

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

export const guideOffers = {
  pebbi: { monthly: '$2.79', yearly: '$22.99' },
  robin: { monthly: '$9.99', yearly: '$59.99' },
} as const;

// A review of these pages does not change the review date of the full matrix.
export const reviewed = '2026-12-24';
type Evidence = 'pricing' | 'support' | 'product' | 'privacy';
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
const pebbi = finding('pebbiPlans', 'pricing', `Two caregivers free for one baby. A third needs Premium, covering up to ten for ${guideOffers.pebbi.yearly} a year in the US.`);
const robinVoice = finding('robinPlans', 'pricing', 'Voice needs Premium after the seven-day trial.');

// Keep rows keyed by feature so reordering an app cannot shift another app’s values.
export const freeFeatures = {
  daily: 'Everyday tracking',
  voice: 'AI voice logging',
  sharing: 'Unlimited caregivers',
  temporary: 'Temporary caregiver access',
  storage: 'Data storage',
  naps: 'Nap predictions',
  insights: 'Routine insights',
  chat: 'Conversational AI',
  widgetsWatch: 'Widgets and Apple Watch',
} as const;

interface FreeApp {
  name: string;
  source: Source;
  features: Record<keyof typeof freeFeatures, string>;
  annual: { plan: 'Plus' | 'Premium'; price: string }[];
  fundingNote?: string;
  references: Partial<Record<Source, string>>;
}

export const freeApps: FreeApp[] = [
  {
    name: 'Nubo', source: 'nuboFree',
    features: {
      daily: 'Free', widgetsWatch: 'Free', sharing: 'Free', temporary: 'Free\nSet end time',
      storage: 'Caregivers’ phones', voice: 'Free\nOn device',
      naps: hasForecasts ? `Free${onDevice(forecastsQualifier)}` : 'Not listed',
      insights: 'Free\nOn device', chat: `${productFacts.askNubo.name} (beta)\nFree on device`,
    },
    annual: [{ plan: 'Plus', price: offers.nubo.yearly }],
    fundingNote: `Remote\n${offers.nubo.remote} once`,
    references: { nuboWatch: 'Apple Watch and widgets', nuboAsk: 'Ask Nubo beta', nuboData: 'Privacy', nuboBatch: 'Voice', nuboMonday: 'Insights', nuboSharing: 'Sharing' },
  },
  {
    name: 'Huckleberry', source: 'hprice',
    features: {
      daily: 'Free', widgetsWatch: 'Paid', sharing: 'One shared login', temporary: 'No',
      storage: 'Servers', voice: 'Paid',
      naps: 'Paid', insights: 'Paid', chat: 'Berry\n(Premium)',
    },
    annual: [
      { plan: 'Plus', price: offers.huckleberry.yearly.plus },
      { plan: 'Premium', price: offers.huckleberry.yearly.premium },
    ],
    references: { hberry: 'Berry chat', hshare: 'Sharing', hoffline: 'Storage', hexport: 'Export', happ: 'US App Store' },
  },
  {
    name: 'Miara', source: 'miaraFree',
    features: {
      daily: 'Free', widgetsWatch: 'Free', sharing: 'Free', temporary: 'Auto-expiry\nunverified',
      storage: 'Servers', voice: 'Bring your own AI',
      naps: 'Free', insights: 'Free\nCloud AI', chat: 'Bring your own AI',
    },
    annual: [],
    fundingNote: 'Self-funded.\nNo paid plan announced.',
    references: { miaraVoice: 'Voice and insights', miaraAssistants: 'AI connections', miaraPrivacy: 'Privacy', miaraSharing: 'Sharing', miaraSupport: 'Invite codes', miaraFunding: 'Funding and export' },
  },
  {
    name: 'Sofi', source: 'sofiFree',
    features: {
      daily: 'Free', widgetsWatch: 'Free on iOS', sharing: 'Free', temporary: 'No',
      storage: 'Servers', voice: 'Not listed',
      naps: 'Free', insights: 'Free\nSleep trends', chat: 'Not listed',
    },
    annual: [],
    fundingNote: 'Self-funded.\nNo paid tier planned.',
    references: { sofiPrivacy: 'Storage', sofiFeatures: 'Charts', sofiSharing: 'Sharing', sofiSleep: 'Sleep trends and nap estimates' },
  },
  {
    name: 'Robin Baby', source: 'robinPlans',
    features: {
      daily: 'Free', widgetsWatch: 'Paid', sharing: '3 people total', temporary: 'No',
      storage: 'Servers', voice: 'Paid',
      naps: 'Paid', insights: 'Free\nLast 14 days', chat: 'Ask Robin\n(Premium)',
    },
    annual: [{ plan: 'Premium', price: guideOffers.robin.yearly }],
    references: { robinPrivacy: 'Privacy', robinSupport: 'Access' },
  },
  {
    name: 'Pebbi', source: 'pebbiPlans',
    features: {
      daily: 'Free', widgetsWatch: 'Planned', sharing: '2 people total', temporary: 'Free for two\nSet end date',
      storage: 'Servers', voice: 'Not listed',
      naps: 'Paid', insights: 'Free\nBasic', chat: 'No AI',
    },
    annual: [{ plan: 'Premium', price: guideOffers.pebbi.yearly }],
    references: { pebbiRoadmap: 'Widgets and watches', pebbiPrivacy: 'Storage', pebbiAccess: 'Access' },
  },
];

export const guideTables: Record<Exclude<GuideTopic, 'free'>, { question: string; rows: GuideRow[] }> = {
  privacy: {
    question: 'Where is the shared history kept and how can two people share for free?',
    rows: [
      { app: 'Nubo', facts: [
        finding('nuboData', 'privacy', 'Your phones'),
        finding('nuboSharing', 'product', 'Home & away'),
      ] },
      { app: 'Vaava', facts: [
        finding('vaavaPrivacy', 'privacy', 'Your phones'),
        finding('vaavaSharing', 'product', 'Same Wi-Fi'),
      ] },
      { app: 'Pebbi', facts: [
        finding('pebbiPrivacy', 'privacy', 'Company servers'),
        finding('pebbiPlans', 'pricing', 'Home & away'),
      ] },
      { app: 'Miara', facts: [
        finding('miaraPrivacy', 'privacy', 'Company servers'),
        finding('miaraSharing', 'product', 'Home & away'),
      ] },
    ],
  },
  shared: {
    question: 'Can two parents and a sitter share one log?',
    rows: [
      { app: 'Nubo', facts: [nubo, finding('nuboSharing', 'product', 'Scan a QR code. Ongoing access includes all shared history. Temporary access can include the last 24 hours or just new entries and ends automatically.')] },
      { app: 'Miara', facts: [miara, finding('miaraSupport', 'support', 'A one-use code expires in seven days.', 'We couldn’t confirm a time limit after joining.')] },
      { app: 'Sofi', facts: [sofi, finding('sofiSharing', 'support', 'Invite by email and code. One person can start a timer and another can stop it. The owner can remove people.')] },
      { app: 'Pebbi', facts: [pebbi, finding('pebbiAccess', 'support', 'Set an end date for Log only or View only access.')] },
      { app: 'Huckleberry', facts: [huckleberry, finding('hshare', 'support', 'Updates sync when both phones are online.', 'We couldn’t verify a device limit or individual sitter controls.')] },
    ],
  },
  sleep: {
    question: 'When can I get a free nap prediction?',
    rows: [
      ...(hasForecasts ? [{ app: 'Nubo', facts: [finding('nuboForecasts', 'product', `Free${onDevice(forecastsQualifier)} for babies ${forecastMinimumAge}. ${forecastAgeNote}`)] }] : []),
      { app: 'Sofi', facts: [finding('sofiSleep', 'product', 'Free from two months. Set a usual morning start and bedtime, then record naps.', 'We couldn’t verify a minimum number of naps or an age adjustment for early births.')] },
      { app: 'Miara', facts: [finding('miaraSleep', 'product', 'Free with at least three finished days and four examples of that nap in the last ten days. A bedtime window needs four bedtimes.', 'We couldn’t verify a minimum age or adjustment for early births.')] },
    ],
  },
  voice: {
    question: 'What happens when I say a bottle amount?',
    rows: [
      { app: 'Nubo', facts: [finding('nuboVoice', 'product', 'Free in English on iPhone and Android, even offline. Correct entries before saving.'), finding('nuboBatch', 'product', 'You can say several events together.')] },
      { app: 'Miara', facts: [finding('miaraVoice', 'product', 'Free in-app microphone on iPhone and Android.'), finding('miaraSiri', 'product', 'On iOS 18 or later, Siri can save a bottle directly and offer Undo.', 'Offline speech and batch entry are unverified.')] },
      { app: 'Robin Baby', facts: [robinVoice, finding('robin', 'product', 'Review several spoken entries together before saving.'), finding('robinPrivacy', 'privacy', 'Audio goes to a server for transcription.')] },
      { app: 'Huckleberry', facts: [finding('hai', 'support', 'Plus or Premium for voice, text or photos.'), finding('hbatch', 'product', 'You can say several events at once.', 'Offline speech and review before saving are unverified.')] },
    ],
  },
};

export function guideCitations(topic: GuideTopic) {
  if (topic === 'free') {
    return freeApps.flatMap(({ source, references }) =>
      [sources[source], ...Object.keys(references).map(key => sources[key as Source])]
    );
  }
  return [...new Set(guideTables[topic].rows.flatMap(row => row.facts.map(fact => sources[fact.source])))];
}
