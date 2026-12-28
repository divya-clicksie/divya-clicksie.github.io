import { links, prices } from './destinations';
import {
  forecastMinimumAge, forecastsQualifier, hasForecasts, hasHuckleberryImport, hasNursingControls, hasPlusSharing,
  huckleberryQualifier, nursingQualifier, onDevice, productFacts, pumpingQualifier,
} from './productFacts';

// A price review and a Nubo release check can happen on different days.
export const checked = '2026-12-22';
export const country = 'US';
export const comparisons = {
  huckleberry: { name: 'Huckleberry', url: links.huckleberry },
  nara: { name: 'Nara Baby', url: links.nara },
  nighp: { name: 'Baby Tracker by NIGHP', url: links.nighp },
} as const;
export type Rival = keyof typeof comparisons;
export type App = 'nubo' | Rival;
export const rivals = Object.keys(comparisons) as Rival[];

export const sources = {
  // Focused guide sources. These apps aren't part of the four-app matrix.
  vaavaSharing: 'https://vaava.app/',
  vaavaFamily: 'https://vaava.app/guides/plus-family-data-sharing/',
  vaavaPrivacy: 'https://vaava.app/privacy/',
  vaavaSitter: 'https://vaava.app/answers/share-baby-log-with-babysitter/',
  vaavaFeatures: 'https://vaava.app/features/',
  miaraFunding: 'https://getmiara.com/',
  miaraAssistants: 'https://getmiara.com/assistants',
  miaraPrivacy: 'https://getmiara.com/privacy',
  miaraLog: 'https://getmiara.com/baby-log',
  miaraPumping: 'https://getmiara.com/pumping-log',
  claudeFree: 'https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp',
  claudePro: 'https://support.claude.com/en/articles/8325606-what-is-the-pro-plan',
  miaraFree: 'https://getmiara.com/free-baby-tracker',
  miaraComparison: 'https://getmiara.com/compare/robin-baby',
  miaraSharing: 'https://getmiara.com/shared-baby-tracker',
  miaraSupport: 'https://getmiara.com/support',
  miaraVoice: 'https://getmiara.com/voice-baby-tracker',
  miaraSiri: 'https://getmiara.com/siri',
  miaraSleep: 'https://getmiara.com/baby-sleep-predictions',
  sofiFeatures: 'https://www.sofibabytracker.com/',
  sofiFree: 'https://www.sofibabytracker.com/pricing',
  sofiPrivacy: 'https://www.sofibabytracker.com/privacy',
  sofiSharing: 'https://www.sofibabytracker.com/baby-tracker-for-two-parents',
  sofiSleep: 'https://www.sofibabytracker.com/baby-sleep-predictions',
  pebbiPrivacy: 'https://pebbi.co/privacy',
  pebbiSync: 'https://pebbi.co/blog/baby-tracking-app-privacy-concerns-2026',
  pebbiPlans: 'https://pebbi.co/pricing',
  pebbiRoadmap: 'https://pebbi.co/roadmap',
  pebbiAccess: 'https://pebbi.co/baby-tracker-access-controls',
  pebbiReminders: 'https://pebbi.co/guides/set-a-reminder-after-the-last-feed',
  pebbiExport: 'https://pebbi.co/guides/export-baby-records',
  robinUpdates: 'https://www.robinbaby.com/whats-new/',
  robinHome: 'https://www.robinbaby.com/',
  robinFree: 'https://www.robinbaby.com/free-baby-tracker/',
  robinVoice: 'https://www.robinbaby.com/blog/baby-tracker-voice-logging/',
  robinPlans: 'https://www.robinbaby.com/press/',
  robinAssistants: 'https://www.robinbaby.com/connectors/',
  robinChatGPT: 'https://www.robinbaby.com/chatgpt/',
  robinTerms: 'https://www.robinbaby.com/terms/',
  robinSupport: 'https://www.robinbaby.com/support/',
  robinPrivacy: 'https://www.robinbaby.com/privacy/',
  nuboStore: prices.ios.url,
  nuboRemote: links.remote,
  nuboFree: links.free,
  nuboData: '/privacy/',
  nuboPolicy: '/privacy-policy/',
  nuboNursing: '/caregivers/#nursing',
  nuboHistory: '/app/#timeline',
  nuboPhoto: '/app/#photo-logging',
  nuboReminders: '/app/#auto-reminders',
  nuboExport: '/app/#csv-export',
  nuboAsk: '/app/#ask-nubo',
  nuboMonday: '/app/#noticed-mondays',
  nuboSharing: '/caregivers/',
  nuboTemporary: '/caregivers/#temporary-caregiver-access',
  nuboSleep: links.sleep,
  nuboForecasts: links.sleepGuide,
  nuboVoice: links.voice,
  nuboSiri: '/app/#siri',
  nuboAlexa: '/alexa/',
  nuboBatch: '/app/#batch-voice-logging',
  nuboPrivacy: '/exclusive-pumping/',
  nuboWatch: links.watch,
  nuboMigration: links.migration,
  htracking: 'https://huckleberry.zendesk.com/hc/en-us/articles/4533227079315-What-other-events-can-I-track-in-the-app-besides-sleep',
  hbasic: 'https://huckleberry.zendesk.com/hc/en-us/articles/1500007701041-Is-the-app-free',
  hwidgets: 'https://huckleberry.zendesk.com/hc/en-us/articles/15265962112787-iOS-Widgets-Frequently-Asked-Questions-FAQ',
  hphoto: 'https://huckleberry.zendesk.com/hc/en-us/articles/43377273904787-How-do-I-upload-an-image-in-AI-logging',
  hsolids: 'https://huckleberrycare.com/product/solids',
  hcharts: 'https://huckleberry.zendesk.com/hc/en-us/articles/4409238549907-How-can-I-update-my-reports-to-show-only-the-categories-I-track',
  hdark: 'https://huckleberry.zendesk.com/hc/en-us/articles/8157787748243-Can-I-make-the-app-darker-so-it-s-not-so-bright-at-night',
  playAds: 'https://support.google.com/googleplay/android-developer/answer/9859455?hl=en',
  hreports: 'https://huckleberry.zendesk.com/hc/en-us/articles/46453238820115-What-s-the-difference-between-basic-reports-free-and-Enhanced-Reports',
  hsiri: 'https://huckleberry.zendesk.com/hc/en-us/articles/27296217547155-How-to-use-Siri-with-Huckleberry',
  hoffline: 'https://huckleberry.zendesk.com/hc/en-us/articles/4499354970643-Can-I-use-the-app-offline',
  hcancel: 'https://huckleberry.zendesk.com/hc/en-us/articles/4414413611027-What-happens-to-my-data-if-I-cancel-my-subscription',
  hdelete: 'https://huckleberry.zendesk.com/hc/en-us/articles/4409224053395-How-can-I-delete-or-close-my-account',
  hprivacy: 'https://huckleberrycare.com/privacy-policy',
  hBerryPrivacy: 'https://huckleberry.zendesk.com/hc/en-us/articles/48855776512787-Berry-Safety-Accuracy-and-Data-Privacy',
  hBerryMemory: 'https://huckleberry.zendesk.com/hc/en-us/articles/46601880952211-Berry-Memory-and-chat-history',
  hreminders: 'https://huckleberry.zendesk.com/hc/en-us/articles/360051424173-How-do-I-set-up-Reminders',
  hgrowth: 'https://huckleberry.zendesk.com/hc/en-us/articles/4416129629971-What-growth-charts-do-you-use-to-determine-percentiles',
  bprivacy: 'https://www.nighp.com/babytracker/babytracker_pp.html',
  hprice: 'https://huckleberrycare.com/pricing',
  hberry: 'https://huckleberrycare.com/blog/berry',
  hfree: 'https://huckleberrycare.com/product/free',
  hadj: 'https://huckleberry.zendesk.com/hc/en-us/articles/46612619365139-My-baby-is-2-months-old-why-don-t-I-have-SweetSpot-yet',
  hshare: 'https://huckleberry.zendesk.com/hc/en-us/articles/360062801213-How-do-I-share-my-account-with-my-husband-wife-partner-or-another-caregiver',
  hshareTimer: 'https://huckleberry.zendesk.com/hc/en-us/articles/360025562694-Can-another-caregiver-track-sleep-for-the-same-child',
  hedit: 'https://huckleberry.zendesk.com/hc/en-us/articles/360025561494-How-do-I-edit-or-delete-a-sleep-session',
  htrackingPage: 'https://huckleberrycare.com/product/tracking',
  hexport: 'https://huckleberry.zendesk.com/hc/en-us/articles/4409286804627-Can-I-export-my-data-from-the-app',
  himport: 'https://huckleberrycare.com/import/nara',
  hai: 'https://huckleberry.zendesk.com/hc/en-us/articles/38422287914515-What-is-the-AI-logging-feature',
  hwatch: 'https://huckleberry.zendesk.com/hc/en-us/articles/34163962867859-Do-I-need-a-paid-membership-to-get-the-Apple-Watch-feature-for-Huckleberry',
  happ: 'https://apps.apple.com/us/app/huckleberry-baby-tracker/id1169136078',
  hplay: 'https://play.google.com/store/apps/details?id=com.huckleberry_labs.app',
  nfaq: 'https://nara.com/pages/nara-baby-app-faqs',
  nfamily: 'https://nara.com/pages/nara-baby-tracker-family',
  nscreens: 'https://screensdesign.com/apps/nara-baby-pregnancy-tracker/',
  napp: 'https://apps.apple.com/us/app/nara-baby-pregnancy-tracker/id1444639029',
  nplay: 'https://play.google.com/store/apps/details?id=com.naraorganics.nara',
  bapp: 'https://apps.apple.com/us/app/baby-tracker-newborn-log/id779656557',
  bplay: 'https://play.google.com/store/apps/details?id=com.nighp.babytracker_android',
  bfaq: 'https://www.nighp.com/babytracker/babytracker_faq.html',
  bafaq: 'https://nighp.com/babytracker/babytracker_faq_android.html',
} as const;

export type Source = keyof typeof sources;
type Plan = typeof productFacts.logging.access | 'Trial' | 'Paid' | 'Plus or Premium' | 'Unknown';
type Platform = 'iOS' | 'Android' | 'Both' | 'Varies';

interface Cell {
  country: typeof country;
  checked: string;
  plan: Plan;
  platform: Platform;
  source: Source;
  detailSource?: Source;
  answer: string;
  detail: string;
  // What the sources did not settle. Never render an unknown as a missing feature.
  unknown?: string;
}

function cell(
  plan: Plan, platform: Platform, source: Source, answer: string, detail: string, unknown?: string,
): Cell {
  return { country, checked, plan, platform, source, answer, detail, unknown };
}

// Use US App Store charges for Nubo, Huckleberry and NIGHP. Huckleberry’s
// website displays rounded monthly equivalents for annual subscriptions.
const usd = (cents: number) => '$' + (cents / 100).toFixed(2);
const nara = 999;
const nighp = 599;
export const offers = {
  huckleberry: {
    monthly: { plus: usd(1199), premium: usd(1499) },
    yearly: { plus: usd(6899), premium: usd(11999) },
  },
  nara: { monthly: usd(nara), twelvePayments: usd(nara * 12), lifetime: usd(9999) },
  nighp: { removeAds: usd(499), monthly: usd(nighp), yearly: usd(4999), twelvePayments: usd(nighp * 12) },
  nubo: { ...prices.ios, remote: `$${prices.remote.amazon}` },
} as const;

const pump = pumpingQualifier || 'on iPhone and Android';
const nursing = onDevice(nursingQualifier);
const forecast = onDevice(forecastsQualifier);
const hImport = onDevice(huckleberryQualifier);

type Decision = 'free' | 'sharing' | 'timing' | 'privacy' | 'watch' | 'moving';
interface Row {
  id: Decision;
  label: string;
  values: Record<App, Cell>;
}

export const rows: Row[] = [
  {
    id: 'free', label: 'Can we keep logging free?',
    values: {
      nubo: cell(productFacts.logging.access, 'Both', 'nuboFree',
        'Yes, ad-free.', 'Even after a Plus preview.'),
      huckleberry: cell('Free', 'Both', 'hfree',
        'Yes, including timers.', 'Reports and reminders too.'),
      nara: cell('Trial', 'Both', 'nfaq',
        'Seven-day trial.', 'Then pay for new entries. View and export free.'),
      nighp: cell('Free', 'Both', 'bplay',
        'Yes, with ads.', 'Group Plus removes ads for the sync group.'),
    },
  },
  {
    id: 'sharing', label: 'Who can join?',
    values: {
      nubo: cell(productFacts.sync.access, 'Both', 'nuboSharing',
        'Unlimited free invites.', hasPlusSharing
          ? 'Sign in separately. A verified subscription can cover approved caregivers on that profile.'
          : 'Sign in separately. Connect to sync.'),
      huckleberry: cell('Free', 'Both', 'hshare',
        'Free sharing.', 'Everyone signs in to the same account.'),
      nara: cell('Paid', 'Both', 'nfaq',
        'Family invites.', `US plans cost ${offers.nara.monthly} a month or ${offers.nara.lifetime} once for the whole family.`),
      nighp: cell('Mixed', 'Both', 'bapp',
        'Free group sync.', 'Group Plus covers the sync group.',
        'We couldn’t confirm whether one purchase covers both iPhone and Android.'),
    },
  },
  {
    id: 'timing', label: 'When is the next nap or bedtime?',
    values: {
      nubo: hasForecasts
        ? cell(productFacts.forecasts.access, forecast ? 'Varies' : 'Both', 'nuboSleep',
          `Free nap and bedtime predictions${forecast}.`, `For babies ${forecastMinimumAge}, based on your baby’s recent sleep patterns.`)
        : cell(productFacts.sleepHistory.access, 'Both', 'nuboSleep',
          'Free sleep history.', 'Check the last wake and time between naps.'),
      huckleberry: { ...cell('Plus or Premium', 'Both', 'hprice',
        'Paid SweetSpot.', 'Nap and bedtime predictions from 2 months adjusted age.'), detailSource: 'hadj' },
      nara: cell('Paid', 'Both', 'nfaq',
        'Paid reminders.', 'You choose the interval from the last wake.'),
      nighp: cell('Plus', 'Both', 'bapp',
        'Paid What’s Next.', 'Sleep, feed and diaper cues.',
        'We couldn’t confirm a minimum age.'),
    },
  },
  {
    id: 'privacy', label: 'Who sees pumping and nursing?',
    values: {
      nubo: cell(productFacts.pumping.access, pumpingQualifier || nursing ? 'Varies' : 'Both', 'nuboPrivacy',
        `Free private pumping with sign-in ${pump}.`, hasNursingControls
          ? `Profile owners can hide time per side for sessions others log${nursing}. Total time stays visible.`
          : 'Caregivers can see nursing sessions and separately logged bottles.'),
      huckleberry: cell('Free', 'Both', 'hshare',
        'Free shared account.', 'No per-caregiver controls listed for pumping or nursing.'),
      nara: cell('Paid', 'Both', 'nfaq',
        'Paid family plan.', 'Invited caregivers can see pumping sessions.'),
      nighp: cell('Mixed', 'Both', 'bapp',
        'Free group sync.', 'Logs pumping amounts and nursing time per side.', 'We couldn’t confirm what you can hide.'),
    },
  },
  {
    id: 'watch', label: 'Watch or voice?',
    values: {
      nubo: cell(productFacts.watch.access, 'Varies', 'nuboWatch',
        'Both free.', 'Apple Watch with paired iPhone. English voice on iPhone and Android.'),
      huckleberry: cell('Plus or Premium', 'Varies', 'hprice',
        'Both paid.', 'Apple Watch and AI logging in Plus and Premium.'),
      nara: cell('Paid', 'iOS', 'nfaq',
        'Both paid.', 'Apple Watch and Siri. Siri needs internet.'),
      nighp: { ...cell('Paid', 'iOS', 'bfaq',
        'Paid Apple Watch and Siri Shortcuts.', 'Spoken Quick Log needs iOS 26 with Apple Intelligence.', 'Check which plan includes Quick Log on your iPhone.'), detailSource: 'bapp' },
    },
  },
  {
    id: 'moving', label: 'Can we move our logs?',
    values: {
      nubo: cell('Free', hImport ? 'Varies' : 'Both', 'nuboMigration',
        'Free CSV import and export.', hasHuckleberryImport
          ? (hImport ? `Nara and Nubo on iPhone and Android. Huckleberry${hImport}.` : 'Nara, Nubo and Huckleberry on iPhone and Android.')
          : 'Nara and Nubo on iPhone and Android.'),
      huckleberry: { ...cell('Mixed', 'Both', 'hexport',
        'CSV by email.', 'Free import of selected Nara records.', 'Export plan unclear.'), detailSource: 'himport' },
      nara: cell('Mixed', 'Both', 'nfaq',
        'Free CSV export.', 'Even after the trial.', 'Imports from other apps are unverified.'),
      nighp: cell('Unknown', 'iOS', 'bapp',
        'PDF reports on iOS.', 'PDF plan unclear.', 'CSV export and direct transfer to Nubo are unverified.'),
    },
  },
];

// Switching guides cover only the tasks reviewed for each pair. The wider
// comparison has its own review date and includes optional upgrade prices.
export const pairChecked = '2026-12-24';

interface PairRow {
  id: string;
  label: string;
  values: Partial<Record<App, Cell>>;
}

export function pairRows(pair: Rival): PairRow[] {
  function question(id: string, label: string, nubo: Cell, other: Cell): PairRow {
    return {
      id, label, values: {
        nubo: { ...nubo, checked: pairChecked },
        [pair]: { ...other, checked: pairChecked },
      },
    };
  }
  const sharing = cell(productFacts.sync.access, 'Both', 'nuboSharing', 'Free', 'Separate logins');
  const voice = cell(productFacts.voice.access, 'Both', 'nuboVoice', 'Free', 'English, even offline');
  const naps = cell(productFacts.forecasts.access, forecast ? 'Varies' : 'Both', 'nuboForecasts',
    `Free${forecast}`, `For babies ${forecastMinimumAge}`);
  const watch = cell(productFacts.watch.access, 'iOS', 'nuboWatch', 'Free', 'With iPhone');

  if (pair === 'huckleberry') return [
    ...(hasForecasts ? [question('timing', 'Nap estimate', naps,
      { ...cell('Plus or Premium', 'Both', 'hprice', 'Paid', 'From 2 months adjusted age'), detailSource: 'hadj' })] : []),
    question('voice', 'In-app voice logging', voice,
      cell('Plus or Premium', 'Both', 'hai', 'Paid', 'Plus or Premium')),
    question('watch', 'Apple Watch', watch,
      cell('Plus or Premium', 'iOS', 'hwatch', 'Paid', 'Plus or Premium')),
    question('questions', 'Ask about logs',
      cell(productFacts.askNubo.access, 'Both', 'nuboAsk', 'Free', 'Ask Nubo (beta)'),
      cell('Paid', 'Both', 'hprice', 'Paid', 'Berry with Premium')),
    question('sharing', 'Share a log', sharing,
      cell('Free', 'Both', 'hshare', 'Free', 'Shared login')),
  ];

  if (pair === 'nara') return [
    question('free', 'Add a feed', cell(productFacts.logging.access, 'Both', 'nuboFree', 'Free', 'No subscription'),
      cell('Paid', 'Both', 'nfaq', 'Paid', `${offers.nara.monthly}/mo or ${offers.nara.lifetime} once`)),
    question('sharing', 'Add a sitter',
      cell(productFacts.temporaryCaregiverAccess.access, 'Both', 'nuboTemporary', 'Free', 'Set an end time'),
      cell('Paid', 'Both', 'nfaq', 'Paid', 'One family plan')),
    question('privacy', 'Log pumping',
      cell(productFacts.pumping.access, pumpingQualifier ? 'Varies' : 'Both', 'nuboPrivacy',
        'Free', `Private with sign-in${onDevice(pumpingQualifier)}`),
      cell('Paid', 'Both', 'nfaq', 'Paid', 'Caregivers can see it')),
    question('voice', 'Voice logging', voice,
      cell('Paid', 'iOS', 'nfaq', 'Paid', 'Siri on iPhone, online')),
    question('moving', 'CSV export',
      cell('Free', 'Both', 'nuboMigration', 'Free', ''),
      cell('Free', 'Both', 'nfaq', 'Free', 'After trial too')),
  ];

  return [
    question('free', 'Daily tracking',
      cell(productFacts.logging.access, 'Both', 'nuboFree', 'Free', 'No ads'),
      cell('Free', 'Both', 'bplay', 'Free', 'With ads')),
    ...(hasForecasts ? [question('timing', 'Nap estimate', naps,
      cell('Plus', 'Both', 'bapp', 'Paid', 'What’s Next with Plus'))] : []),
    question('voice', 'Voice logging', voice,
      cell('Unknown', 'iOS', 'bapp', 'Plan unclear', 'Siri Quick Log')),
    question('watch', 'Apple Watch', watch,
      cell('Paid', 'iOS', 'bfaq', 'Paid', 'In-app purchase')),
    question('sharing', 'Share a log', sharing,
      cell('Free', 'Both', 'bapp', 'Free', 'Sync group')),
  ];
}
