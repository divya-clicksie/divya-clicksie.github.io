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
  nuboStore: prices.ios.url,
  nuboRemote: links.remote,
  nuboFree: links.free,
  nuboSharing: '/caregivers/',
  nuboSleep: links.sleep,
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
  nara: { monthly: usd(nara), lifetime: usd(9999) },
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
          ? 'Sign in separately. A verified subscription can cover approved caregivers on that profile after sync.'
          : 'Sign in separately. Connect to sync.'),
      huckleberry: cell('Free', 'Both', 'hshare',
        'Free sharing.', 'Everyone signs in to the same account.'),
      nara: cell('Paid', 'Both', 'nfaq',
        'Family invites.', `US plans cost ${offers.nara.monthly} a month or ${offers.nara.lifetime} once for the whole family.`),
      nighp: cell('Mixed', 'Both', 'bapp',
        'Group Plus.', 'One subscription covers the sync group.',
        'Using iPhone and Android together? Check both phones before paying twice.'),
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
        'Set an interval.', 'Reminders adjust to the last wake.'),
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
          : 'Nursing and separately logged bottles are shared after sync.'),
      huckleberry: cell('Free', 'Both', 'hfree',
        'Shared account.', 'Try a sample entry and see what appears on the other phone.', 'We couldn’t confirm what you can hide.'),
      nara: cell('Paid', 'Both', 'nfaq',
        'Full family access.', 'Pumping sessions are shared with invited caregivers.'),
      nighp: cell('Mixed', 'Both', 'bapp',
        'Group sync.', 'Tracks pumping amounts and nursing time per side.', 'Check which details appear on a second phone.'),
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
        'CSV by email.', 'Imports selected Nara records.'), detailSource: 'himport' },
      nara: cell('Mixed', 'Both', 'nfaq',
        'CSV export.', 'Even after the trial.', 'We couldn’t confirm whether you can import another app’s records.'),
      nighp: cell('Unknown', 'iOS', 'bapp',
        'PDF reports on iOS.', '', 'We couldn’t confirm CSV export or a direct transfer to Nubo.'),
    },
  },
];

// Show the relevant transfer path and billing basis on two-app pages.
function planRows(pair: Rival): { id: string; label: string; values: Partial<Record<App, Cell>> }[] {
  if (pair !== 'nighp') {
    const subscriptions = (['monthly', 'yearly'] as const).map(period => {
      const { plus, premium } = offers.huckleberry[period];
      const unit = period === 'monthly' ? 'month' : 'year';
      return {
        id: period, label: period === 'monthly' ? 'Monthly billing' : 'Annual billing',
        values: {
          nubo: cell('Plus', 'iOS', 'nuboStore', `Plus ${offers.nubo[period]}/${unit}`, ''),
          huckleberry: cell('Plus or Premium', 'iOS', 'happ', `Plus ${plus}/${unit}`, `Premium ${premium}/${unit}`),
          nara: cell('Paid', 'Both', 'nfaq', period === 'monthly'
            ? `Family plan ${offers.nara.monthly}/month` : 'No annual plan.', ''),
        },
      };
    });
    if (pair === 'huckleberry') return subscriptions;
    return [...subscriptions, {
      id: 'lifetime', label: 'Lifetime access',
      values: {
        nubo: cell('Remote', 'Both', 'nuboRemote', `${offers.nubo.remote} (with Remote)`, ''),
        nara: cell('Paid', 'Both', 'nfaq', `${offers.nara.lifetime} once`, 'for the life of the app.'),
      },
    }];
  }
  return [{
    id: 'plans', label: 'US prices',
    values: {
      nubo: cell('Plus', 'iOS', 'nuboStore', 'Optional Plus.',
        `${offers.nubo.monthly}/month or ${offers.nubo.yearly}/year. Listed as Premium on the App Store.`),
      nighp: cell('Plus', 'iOS', 'bapp', 'Baby Tracker Plus.',
        `${offers.nighp.monthly}/month or ${offers.nighp.yearly}/year on the App Store.`),
    },
  }];
}

const transfers = {
  huckleberry: hasHuckleberryImport
    ? cell('Free', hImport ? 'Varies' : 'Both', 'nuboMigration',
      `Free Huckleberry CSV import ${huckleberryQualifier || 'on iPhone and Android'}.`, 'CSV export is also free.')
    : cell('Unknown', 'Varies', 'nuboMigration', 'Check supported imports.', 'CSV export is free.'),
  nara: cell('Free', 'Both', 'nuboMigration', 'Free Nara CSV import.', 'iPhone and Android. CSV export is also free.'),
  nighp: cell('Unknown', 'Varies', 'nuboMigration', 'Keep your Baby Tracker backup.', 'Direct import is unverified. You can export new Nubo logs for free.'),
};

const labels = {
  free: 'Daily tracking', sharing: 'Caregiver access', timing: 'Sleep tools',
  privacy: 'Pumping privacy', watch: 'Apple Watch and voice', moving: 'Data transfer',
};

export function pairRows(pair: Rival) {
  const result = rows.filter(row => row.id !== 'privacy' || pair === 'nara').map(row => {
    const values = { ...row.values };
    if (row.id === 'sharing') {
      values.nubo = cell('Free', 'Both', 'nuboSharing', 'Unlimited free invites.', 'Separate sign-ins.');
      values.nara = cell('Paid', 'Both', 'nfaq', 'Family invites.', 'All invited caregivers share the plan.');
      values.nighp = cell('Mixed', 'Both', 'bfaq', 'Sync group.', 'Join from iPhone or Android.');
    }
    if (row.id === 'privacy') {
      values.nubo = cell('Free', pumpingQualifier ? 'Varies' : 'Both', 'nuboPrivacy',
        'Private when signed in.', `Available ${pump}. Log bottles separately.`);
    }
    if (row.id === 'moving') {
      values.nubo = transfers[pair];
      values.huckleberry = cell('Mixed', 'Both', 'hexport', 'CSV export by email.', '');
    }
    return { ...row, label: labels[row.id], values };
  });
  return [result[0], ...planRows(pair), ...result.slice(1)];
}
