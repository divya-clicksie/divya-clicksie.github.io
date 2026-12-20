import type { APIRoute } from 'astro';
import { alexaURL, amazonURL, appStoreURL, links, playStoreURL, prices, productNames, releases, reviewedOn } from './destinations';
import {
  hasForecasts, forecastsQualifier, hasHuckleberryImport, huckleberryQualifier,
  hasImprints, imprintsQualifier, hasMondayNoticed, hasNursingControls, nursingQualifier,
  hasPlusSharing, onDevice, productFacts, pumpingQualifier,
} from './productFacts';

// Both text files use the same build-time availability and canonical links as the pages.
export function discoveryText(format: 'summary' | 'full'): APIRoute {
  return ({ site }) => {
    const full = format === 'full';
    const link = (label: string, path: string) => `[${label}](${new URL(path, site).href})`;
    const entry = (label: string, path: string, body = '') => `- ${link(label, path)}${body ? ' ' + body : ''}`;
    const qualified = (label: string, qualifier: string) => label + onDevice(qualifier);
    const pumpingOn = pumpingQualifier || 'on iPhone and Android';
    const lines = [
      `# ${productNames.app}`,
      '',
      `> ${link(productNames.app, '/')} is a free iPhone and Android app from Clicksie LLC. Log feeds, sleep and diaper changes. Invite unlimited caregivers to share one timeline for free. Nubo Remote is optional.`,
      '',
      entry('Download on the App Store', appStoreURL),
      entry('Get it on Google Play', playStoreURL),
      entry('App features', '/app/'),
      entry(`US store releases checked ${reviewedOn}`, links.releases, full
        ? `iPhone ${releases.ios.version} (${releases.ios.date}) requires iOS 18 or later. Android ${releases.android.version} (${releases.android.date}) requires Android 11 or later.`
        : ''),
      '',
      '## Daily tracking and sharing',
      '',
      entry('Quick Log', links.quickLog, 'Each tap adds the amount you set. Track on one phone without an account, even offline.'),
      entry('Free in-app voice logging', links.voice, 'Nubo processes English speech on your phone, even offline. Review the entry before saving. Saved transcripts can sync with caregivers.'),
      ...(full ? [entry('Log a bottle or nap by voice', links.voiceGuide, 'For example, say “She had three ounces of formula at 2:14 AM.” Check the time, amount and feed type before saving.')] : []),
      entry('Caregiver sync', '/caregivers/#invite', 'Each caregiver signs in separately. The profile owner approves the request to join. Caregivers can see earlier shared entries and notes. Both phones need internet access to sync.'),
      entry(qualified('Free private pumping', pumpingOn), '/exclusive-pumping/', 'Sign in to track pumping privately. Caregivers using their own accounts can see a separately logged bottle after sync. They cannot see the pump session.'),
      ...(full && hasNursingControls ? [
        entry(qualified('Free nursing controls', nursingQualifier), links.nursing, 'The owner can hide the time on each side from individual caregivers for sessions logged by others. Total time stays visible. The record can still sync.'),
      ] : []),
      entry('Apple Watch', links.watch, 'Logging is free with a paired iPhone. Requires watchOS 11 or later and iOS 18 or later. Live Activities on iPhone require Plus.'),
      entry('Free sleep history', links.sleep, 'Check when a nap ended and how long it lasted. The example nap runs from 9:14 to 9:55 AM, a total of 41 minutes.'),
      ...(full ? [entry('Journal', '/app/#journal', 'Save or share a visual summary for free. Daily Rhythm with Plus shows logged sleep side by side across days.')] : []),
      ...(hasForecasts ? [
        entry(qualified('Free Sleep Forecasts', forecastsQualifier), links.sleep, `${productFacts.forecasts.benefit} ${productFacts.forecasts.caveat}`),
        ...(full ? [entry('Sleep Forecasts with and without enough history', links.sleepGuide)] : []),
      ] : []),
      ...(hasImprints ? [
        entry(qualified(productNames.imprints, imprintsQualifier), '/imprints/', `${productFacts.imprints.benefit} ${productFacts.imprints.caveat} Plus adds custom dates, personalization on supported designs and print-ready PDFs.`),
        ...(full ? [
          entry(qualified('Sample Imprints', imprintsQualifier), '/imprints/#sleep-mandala', 'Sleep Mandala and We Just Changed You are examples made with fictional records.'),
          entry(qualified('Sharing artwork', imprintsQualifier), '/privacy/#imprints', 'Check names, dates and totals before sending. A Milk Bar print can include your private pumping time.'),
        ] : []),
      ] : []),
      '',
      '## Plans and optional extras',
      '',
      entry('Free and Nubo Plus', '/pricing/', 'The optional upgrade adds reminders, Daily Rhythm and CSV export. Check your store for current prices and renewal terms.'),
      ...(full ? [
        entry('US App Store prices', '/pricing/#store-price', `On ${prices.ios.checked}, the US App Store listed Monthly Premium at ${prices.ios.monthly} ${prices.ios.currency} per month and Yearly Premium at ${prices.ios.yearly} ${prices.ios.currency} per year for Nubo Plus. Google Play and regional offers can differ.`),
      ] : []),
      ...(hasPlusSharing ? [
        entry('Sharing Nubo Plus', links.familyPlus, 'A verified active subscription automatically covers approved caregivers on the same baby profile across iPhone and Android after sync. Each buyer manages their own bill. Sharing leaves permissions unchanged and does not cancel existing subscriptions.'),
        ...(full ? [
          entry('When shared access ends', links.afterPlus, 'Removal or expiration ends that shared access after sync. Other valid access continues. A Preview, Remote or shared access cannot extend Plus to another caregiver.'),
        ] : []),
      ] : []),
      ...(full ? [
        entry('Plus Preview', links.afterPlus, `${productFacts.preview.benefit} ${productFacts.preview.caveat}`),
        entry('After Plus', links.afterPlus, 'Keep your logs and continue tracking and syncing for free. The Preview ends automatically. A separate store subscription renews until canceled. The purchaser manages it in the store that billed them.'),
        ...(hasMondayNoticed ? [
          entry('Nubo Noticed', '/app/#journal', 'Read available observations for free on Mondays or with Plus all week. Comparisons need enough history.'),
        ] : []),
        entry('Caregiver Messages', links.afterPlus, productFacts.messages.caveat),
      ] : []),
      entry('Alexa skill with Plus', '/alexa/', 'The skill requires a linked Nubo account and internet access. Amazon processes Alexa requests.'),
      ...(full ? [entry('Nubo skill on Amazon', alexaURL, 'To open the linked skill, say “Alexa, open Newborn Tracker.”')] : []),
      entry(productNames.remote, '/device/', `${productFacts.remote.benefit} ${productFacts.remote.caveat}`),
      entry('Talli Baby alternative', '/compare/talli/', 'Compare Nubo Remote with the Talli Baby One-Touch Tracker. Nubo stores button presses offline and syncs with a paired phone over Bluetooth. Talli sends events over Wi-Fi.'),
      ...(full ? [entry('Buy on Amazon', amazonURL, `US Amazon price $${prices.remote.amazon}. Retail price $${prices.remote.retail}.`)] : []),
      '',
      '## Switching apps',
      '',
      entry('Free CSV import', links.migration, 'Import supported Nara Baby and Nubo records on iPhone and Android. Check the child, dates and duplicates before confirming. CSV export requires Plus.'),
      ...(hasHuckleberryImport ? [
        entry(qualified('Free Huckleberry CSV import', huckleberryQualifier || 'on iPhone and Android'), links.huckleberry, 'Review supported records and check dates and times in your phone’s time zone.'),
      ] : []),
      entry('Baby Tracker by Nighp', links.nighp, 'A direct import has not been verified.'),
      entry('Nara Baby', links.nara, `Sign in ${pumpingQualifier || 'on iPhone or Android'} to include private pumping records. Some entries may import as notes.`),
      entry('Compare baby trackers', '/compare/'),
      '',
      '## Privacy and help',
      '',
      entry('Data and sharing', '/privacy/', full ? 'An iCloud or Google Drive backup is separate from caregiver sync. The website uses cookieless Plausible analytics.' : ''),
      entry('Privacy policy', '/privacy-policy/'),
      entry('FAQ', '/faq/', full ? 'Nubo records daily routines. It is not a medical device or a source of medical advice.' : ''),
      entry('Contact support', '/contact/'),
      ...(full ? [
        entry('Terms of use', '/terms-of-use/'),
        entry('About Nubo', '/about/', 'Divya, a mom and engineer, founded Nubo. The Nubo Team at Clicksie LLC makes the app and writes the guides.'),
        entry('Resources', '/resources/'),
        entry('Blog', '/blog/'),
        entry('Guides', '/guides/'),
        entry('Gift ideas', '/gift/'),
      ] : [entry('Full summary', '/llms-full.txt')]),
    ];
    return new Response(lines.join('\n') + '\n', {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  };
}
