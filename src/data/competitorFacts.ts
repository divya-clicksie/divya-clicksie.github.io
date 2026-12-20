import { links, prices } from './destinations';
import {
  forecastsQualifier, hasForecasts, hasHuckleberryImport, hasNursingControls, hasPlusSharing,
  huckleberryQualifier, nursingQualifier, onDevice, productFacts, pumpingQualifier,
} from './productFacts';

// A price review and a Nubo release check can happen on different days.
export const checked = '2026-12-19';
export const country = 'US';
export const comparisons = {
  huckleberry: { name: 'Huckleberry', url: links.huckleberry },
  nara: { name: 'Nara Baby', url: links.nara },
  nighp: { name: 'Baby Tracker by Nighp', url: links.nighp },
} as const;
export type Rival = keyof typeof comparisons;
export type App = 'nubo' | Rival;
export const rivals = Object.keys(comparisons) as Rival[];

export const sources = {
  nuboStore: prices.ios.url,
  nuboFree: links.free,
  nuboSharing: '/caregivers/',
  nuboSleep: links.sleep,
  nuboPrivacy: '/exclusive-pumping/',
  nuboWatch: links.watch,
  nuboMigration: links.migration,
  hprice: 'https://huckleberrycare.com/pricing',
  hfree: 'https://huckleberrycare.com/product/free',
  hadj: 'https://huckleberry.zendesk.com/hc/en-us/articles/46612619365139-My-baby-is-2-months-old-why-don-t-I-have-SweetSpot-yet',
  hshare: 'https://huckleberry.zendesk.com/hc/en-us/articles/360062801213-How-do-I-share-my-account-with-my-husband-wife-partner-or-another-caregiver',
  hexport: 'https://huckleberry.zendesk.com/hc/en-us/articles/4409286804627-Can-I-export-my-data-from-the-app',
  himport: 'https://huckleberrycare.com/import/nara',
  hai: 'https://huckleberry.zendesk.com/hc/en-us/articles/38422287914515-What-is-the-AI-logging-feature',
  hwatch: 'https://huckleberry.zendesk.com/hc/en-us/articles/34163962867859-Do-I-need-a-paid-membership-to-get-the-Apple-Watch-feature-for-Huckleberry',
  happ: 'https://apps.apple.com/us/app/huckleberry-baby-tracker/id1169136078',
  hplay: 'https://play.google.com/store/apps/details?id=com.huckleberry_labs.app',
  nfaq: 'https://nara.com/pages/nara-baby-app-faqs',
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

// Huckleberry displays monthly equivalents for yearly billing. Do not
// derive a yearly charge from those rounded labels. Nubo and Nighp
// subscription prices are from the US App Store only.
const usd = (cents: number) => '$' + (cents / 100).toFixed(2);
const nara = 999;
const nighp = 599;
export const offers = {
  huckleberry: { plus: usd(574), premium: usd(999) },
  nara: { monthly: usd(nara), lifetime: usd(9999), twelvePayments: usd(nara * 12) },
  nighp: { removeAds: usd(499), monthly: usd(nighp), yearly: usd(4999), twelvePayments: usd(nighp * 12) },
  nubo: prices.ios,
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
          ? 'Sign in separately. A verified subscription can cover approved caregivers on that profile after sync.'
          : 'Sign in separately. Connect to sync.'),
      huckleberry: cell('Free', 'Both', 'hshare',
        'Free sync.', 'Use one account across connected phones.'),
      nara: cell('Paid', 'Both', 'nfaq',
        'Family invites.', `US plans cost ${offers.nara.monthly} a month or ${offers.nara.lifetime} once per app family.`),
      nighp: cell('Mixed', 'Both', 'bapp',
        'Group Plus.', 'One subscription covers the sync group.',
        'Billing across stores untested.'),
    },
  },
  {
    id: 'timing', label: 'When is the next nap?',
    values: {
      nubo: hasForecasts
        ? cell(productFacts.forecasts.access, forecast ? 'Varies' : 'Both', 'nuboSleep',
          `Free estimate${forecast}.`, '3 through 18 months with enough history. Later start if born early.')
        : cell(productFacts.sleepHistory.access, 'Both', 'nuboSleep',
          'Free sleep history.', 'Check the last wake and time between naps.'),
      huckleberry: { ...cell('Plus or Premium', 'Both', 'hprice',
        'Paid SweetSpot.', 'Nap and bedtime predictions from 2 months adjusted age.'), detailSource: 'hadj' },
      nara: cell('Paid', 'Both', 'nfaq',
        'Set an interval.', 'Reminders adjust to the last wake.'),
      nighp: cell('Plus', 'Both', 'bapp',
        'Paid What’s Next.', 'Sleep, feed and diaper cues.',
        'Age threshold unverified.'),
    },
  },
  {
    id: 'privacy', label: 'Who sees pumping and nursing?',
    values: {
      nubo: cell(productFacts.pumping.access, pumpingQualifier || nursing ? 'Varies' : 'Both', 'nuboPrivacy',
        `Free private pumping with sign-in ${pump}.`, hasNursingControls
          ? `Owners can hide nursing sides logged by others${nursing}. Total time stays visible. Records can still sync.`
          : 'Nursing and separately logged bottles are shared after sync.'),
      huckleberry: cell('Free', 'Both', 'hfree',
        'Shared account.', 'Free timers.', 'Individual visibility settings unclear.'),
      nara: cell('Paid', 'Both', 'nfaq',
        'Full family access.', 'Invitees can share logs.', 'Specific exceptions unclear.'),
      nighp: cell('Mixed', 'Both', 'bapp',
        'Group sync.', 'Logs output and nursing sides.', 'Individual visibility settings unclear.'),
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
        'Both in the plan.', 'Apple Watch and Siri. Siri needs internet.'),
      nighp: cell('Unknown', 'iOS', 'bapp',
        'Apple Watch and Siri.', 'Spoken Quick Log needs iOS 26 with Apple Intelligence.', 'Check tier.'),
    },
  },
  {
    id: 'moving', label: 'Can we move our logs?',
    values: {
      nubo: cell('Mixed', hImport ? 'Varies' : 'Both', 'nuboMigration',
        'Free CSV import.', (hasHuckleberryImport
          ? (hImport ? `Nara and Nubo on iPhone and Android. Huckleberry${hImport}.` : 'Nara, Nubo and Huckleberry on iPhone and Android.')
          : 'Nara and Nubo on iPhone and Android.') + ` CSV export needs ${productFacts.csvExport.access}.`),
      huckleberry: { ...cell('Mixed', 'Both', 'hexport',
        'CSV by email.', 'Imports selected Nara records.'), detailSource: 'himport' },
      nara: cell('Mixed', 'Both', 'nfaq',
        'CSV export.', 'Even after the trial.', 'Outside imports unverified.'),
      nighp: cell('Unknown', 'iOS', 'bapp',
        'PDF reports on iOS.', '', 'CSV and direct transfer unverified.'),
    },
  },
];
