import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { tools } from './tools';
import { apps, appName, comparisonHeading, groups, paidPlans, privacyDefinitions, recommendation, reviewed, statuses } from './featureMatrix';
import { comparisonRows } from './appFeatureComparison';
import { checked, comparisons, rivals } from './competitorFacts';
import { alexaURL, amazonURL, appStoreURL, links, playStoreURL, prices, productNames, phoneRequirements } from './destinations';
import { articleLink, latestFirst, postData, topics } from './editorial';
import {
  hasForecasts, forecastsQualifier, hasHuckleberryImport, huckleberryQualifier,
  hasImprints, imprintsQualifier, hasMondayNoticed, hasNursingControls, nursingQualifier,
  hasPlusSharing, onDevice, productFacts, pumpingQualifier,
} from './productFacts';

// Both text files use the same build-time availability and canonical links as the pages.
export function discoveryText(format: 'summary' | 'full'): APIRoute {
  return async ({ site }) => {
    const full = format === 'full';
    const link = (label: string, path: string) => `[${label}](${new URL(path, site).href})`;
    const entry = (label: string, path: string, body = '') => `- ${link(label, path)}${body ? ' ' + body : ''}`;
    const qualified = (label: string, qualifier: string) => label + onDevice(qualifier);
    const pumpingOn = pumpingQualifier || 'on iPhone and Android';
    const posts = await getCollection('blog');
    const switching = {
      huckleberry: hasHuckleberryImport ? `Free import of supported Huckleberry CSV records ${huckleberryQualifier || 'on iPhone and Android'}.` : '',
      nara: `Free Nara Baby CSV import on iPhone and Android. Sign in ${pumpingOn} to include private pumping records.`,
      nighp: 'A direct NIGHP import has not been verified.',
    };
    const lines = [
      `# ${productNames.app}`,
      '',
      `> ${link(productNames.app, '/')} is a free iPhone and Android app from Clicksie LLC. Track feeds, sleep and diaper changes on one timeline with unlimited caregivers. Nubo Plus is an optional app upgrade. Nubo Remote is a separate Bluetooth device with dedicated buttons for logging care.`,
      '',
      '## Nubo’s design philosophy',
      '',
      entry('Designing a second memory for tired parents', '/blog/product/designing-a-second-memory-for-tired-parents/', 'Nubo remembers logged feeds, naps and diaper changes, calculates elapsed time and helps parents share details with the next caregiver. The goal is to reduce the mental load of tracking so parents can focus on their baby.'),
      entry('When was the last feed?', '/app/#last-feed', 'In Quick Actions, parents can see the last logged feed and review the past 24 hours across midnight. A missing entry does not mean a feed was missed.'),
      '',
      '## App and downloads',
      '',
      entry('Download on the App Store', appStoreURL),
      entry('Get it on Google Play', playStoreURL),
      entry('App features', '/app/', full ? '' : 'Each child gets a timeline and nap timer. Track growth, medicine, first foods and milestones for free.'),
      ...(full ? [
        entry('How Nubo works', '/blog/product/nubo-ecosystem-how-it-works/', 'Quick Log, in-app voice, Apple Watch, Nubo Remote and the Alexa skill all add entries to the same baby timeline. Daily tracking and sharing work without a subscription or extra hardware.'),
      ] : []),
      entry('Phone requirements', links.releases, `iPhone requires ${phoneRequirements.ios}. Android phones require ${phoneRequirements.android}.`),
      '',
      '## Daily tracking and sharing',
      '',
      entry('Quick Log', links.quickLog, full
        ? 'Set the bottle amount per tap in Quick Actions. With 1 oz per tap, three taps on Formula log a 3 oz feed. You can also enter an earlier feed manually.'
        : 'Tap to log bottles. Quick Log, nursing timers and sleep timers work offline without an account.'),
      ...(full ? [
        entry('Offline tracking', links.quickLog, 'Quick Log, English voice logging and the sleep and nursing timers work on one phone without an account or internet access. Nubo saves entries on the phone.'),
        entry('Twins and siblings', '/app/#profiles', 'Create a free profile for each child. Each has a separate timeline and nap timer.'),
        entry('One-handed logging', '/blog/product/phone-hand-mode-one-handed/', 'The free Phone Hand setting moves Quick Actions buttons to the left or right. You can put frequent activities first.'),
        entry('Night mode', '/blog/product/midnight-ember-night-mode/', 'Dark mode is free. Plus adds a schedule for the red Midnight Ember theme.'),
        entry('Daily activities', '/app/#daily-activities', 'Track tummy time, baths, reading, play and walks. Add notes and record milestones with dates.'),
        entry('What To Expect', '/blog/product/what-to-expect-age-specific-guidance/', 'Free articles about feeding, sleep and diapers cover birth through day 90. They require a birth date and are unavailable for profiles showing birth before 37 weeks.'),
        entry('Vaccine log', '/blog/product/vaccine-tracker-immunization-record/', 'Keep a free personal record of vaccine names and dates. Entries do not update a clinic or immunization registry.'),
        entry('First foods', '/blog/feeding/baby-allergen-introduction-tracker/', 'Record foods and observations in the free allergen journal. Allergen SafeStart with Plus helps organize introductions and the time between them.'),
      ] : []),
      entry('Free in-app voice logging', links.voice, 'Nubo processes English speech on your phone, even offline. Review the entry before saving. Saved transcripts can sync with caregivers.'),
      ...(full ? [
        entry('Catch up by voice', links.voiceGuide, 'Say “She had three ounces of formula at 2:14 AM.” Check the time, amount and feed type before saving. You can also describe a bottle and a diaper change together and review both entries.'),
        entry('Apple Watch', links.watch, 'Check the last feed or log a bottle, nap or diaper for free with watchOS 11 or later and a paired iPhone running iOS 18 or later.'),
        entry('Live Activities', '/blog/caregiver/baby-care-at-a-glance-shared-live-activity/', 'With Plus, compatible iPhones can show active timers, recent feeds and diaper changes on the Lock Screen. Updates from other caregivers appear after sync. Home Screen widgets are free on iPhone and Android.'),
        '',
        '## Caregiver access and private records',
        '',
      ] : [
        entry('Apple Watch', links.watch, 'Logging is free with watchOS 11 or later and a paired iPhone.'),
      ]),
      entry('Caregiver sync', '/caregivers/', full
        ? 'Each caregiver signs in separately. The profile owner approves the request to join. Both phones need internet access to sync.'
        : 'Each caregiver signs in separately. After syncing online, an approved caregiver on Android can stop a nap timer started on iPhone.'),
      entry(productFacts.temporaryCaregiverAccess.name, '/caregivers/#temporary-caregiver-access', full
        ? `${productFacts.temporaryCaregiverAccess.benefit} ${productFacts.temporaryCaregiverAccess.caveat}`
        : 'Give a sitter free access for a set time. When time is up, reopen Nubo on the phone you used to invite them and sync to remove access.'),
      ...(full ? [
        entry('Shared timers', links.sharing, 'A caregiver can scan the owner’s QR code to join. After sync, a grandparent on Android can stop a nap timer started by a parent on iPhone.'),
        entry('Shared history', '/privacy/#sharing', 'Approved caregivers can add, edit and delete shared entries. Nubo encrypts shared entries before sending them through its service. Removing a caregiver stops future updates after sync. Copies saved separately can remain.'),
        entry('Caregiver Messages', '/app/#handoff', `Messages go to everyone on the profile. ${productFacts.messages.caveat}`),
        entry('Care Vault', '/blog/caregiver/grandma-baby-handoff-checklist/', `Store care instructions and emergency contacts. ${productFacts.careVault.caveat}`),
      ] : []),
      entry(qualified('Free private pumping', pumpingOn), '/exclusive-pumping/', full
        ? 'Sign in to record pumping time and output by side. If you pump 4 oz and your baby drinks 3 oz, caregivers on their own accounts see only the separately logged 3 oz bottle after sync. Nubo does not calculate a running freezer stash.'
        : 'Sign in to keep pump sessions private. Log bottles separately on the shared timeline.'),
      ...(hasNursingControls ? [
        entry(qualified('Free nursing controls', nursingQualifier), links.nursing, full
          ? 'The owner can hide the time on each side from individual caregivers for sessions logged by others. Total time stays visible. The record can still sync.'
          : 'The owner can hide time per side for nursing logged by others. Total time stays visible.'),
      ] : []),
      '',
      '## Sleep, daily patterns and Nubo Intelligence',
      '',
      entry(productFacts.intelligence.name, links.intelligenceGuide, productFacts.intelligence.benefit),
      entry('Why Nubo doesn’t have an AI chatbot', '/blog/product/why-nubo-doesnt-have-an-ai-chatbot/', 'Nubo avoids freeform chat because medical answers can be incorrect or miss a child’s circumstances. Nubo Noticed uses calculated values and prewritten text. A small language model interprets voice commands on your phone, and you can check entries before saving.'),
      entry('Feed timing', '/app/#auto-reminders', 'Nubo shows the last recorded feed and does not predict the next feed time. With Auto Reminders in Nubo Plus, parents choose the interval.'),
      ...(full ? [
        entry('Free sleep history', links.sleep, 'Track sleep from birth. Journal shows when a nap ended, how long it lasted and time awake between logged sleeps.'),
        entry('Journal', '/app/#journal', `Save or share a visual summary for free. ${productFacts.rhythm.benefit} ${productFacts.rhythm.caveat}`),
        entry('Nubo Noticed', '/app/#journal', hasMondayNoticed ? 'Read available observations for free on Mondays or with Plus all week.' : 'Viewing observations requires Plus.'),
      ] : [
        entry('Free sleep history', links.sleep, 'Track naps and past wake windows from birth.'),
        entry('Journal', '/app/#journal', `Share visual summaries for free. Read Nubo Noticed observations ${hasMondayNoticed ? 'free on Mondays or ' : ''}with Plus all week.`),
      ]),
      ...(hasForecasts ? [
        entry(qualified('Free Sleep Forecasts', forecastsQualifier), links.sleep, full
          ? `${productFacts.forecasts.benefit} ${productFacts.forecasts.caveat}`
          : `Personalized nap and bedtime predictions from 3 months of age, based on your baby’s age and recent sleep patterns. ${productFacts.forecasts.caveat}`),
        ...(full ? [
          entry('When a forecast appears', links.sleepGuide, 'Stop the Sleep timer in Quick Actions on the phone where you want the estimate. A late edit or stopping the timer on another phone can leave the sleep in history without a forecast. You can pause estimates for the day or hide them for that baby on this phone.'),
        ] : []),
      ] : []),
      ...(hasImprints ? [
        entry(qualified(productNames.imprints, imprintsQualifier), '/imprints/', full
          ? `${productFacts.imprints.benefit} ${productFacts.imprints.caveat} Plus adds custom dates, personalization on supported designs and print-ready PDFs.`
          : `${productFacts.imprints.benefit} Plus adds custom dates and print-ready PDFs.`),
        ...(full ? [
          entry(qualified('Sample Imprints', imprintsQualifier), '/imprints/#sleep-mandala', 'Sleep Mandala and We Just Changed You are examples made with fictional records.'),
          entry(qualified('Sharing artwork', imprintsQualifier), '/privacy/#imprints', 'Check names, dates and totals before sending. A Milk Bar print can include your private pumping time.'),
        ] : []),
      ] : []),
      '',
      ...(full ? [
        '## Free and Nubo Plus features',
        '',
        `${link('Compare plans', '/pricing/#compare-plans')} for iPhone and Android. Platform-specific features are labeled below.`,
        '',
        '| Feature | Free | Nubo Plus |',
        '| --- | --- | --- |',
        ...comparisonRows.map(({ feature, free, plus }) => `| ${feature} | ${free} | ${plus} |`),
        '',
        '## Pricing, sharing and renewal',
        '',
        entry('Free and Nubo Plus', '/pricing/', 'Check your store for current prices and renewal terms.'),
        entry('US App Store prices', '/pricing/#store-price', `The US App Store lists Monthly Premium at ${prices.ios.monthly} ${prices.ios.currency} per month and Yearly Premium at ${prices.ios.yearly} ${prices.ios.currency} per year for Nubo Plus. Google Play and regional offers can differ.`),
        entry('Family cost', '/pricing/#family', 'Two parents and a sitter can share the same baby’s timeline across iPhone and Android for $0 per year.'),
      ] : [
        '## Plans and optional extras',
        '',
        entry('Free and Nubo Plus', '/pricing/', 'Reminders, Home Screen widgets, CSV export and single-event rhythm charts are free. Plus adds Auto Reminders, combined Daily Rhythm charts, advanced growth metrics and iPhone Live Activities.'),
        entry('US App Store prices', '/pricing/#store-price', `Nubo Plus is listed as Premium at ${prices.ios.monthly}/month or ${prices.ios.yearly}/year. Google Play and regional prices can differ.`),
        entry('Plus Preview', links.afterPlus, productFacts.preview.benefit),
      ]),
      ...(hasPlusSharing ? [
        entry('Sharing Nubo Plus', links.familyPlus, full
          ? 'A verified active subscription automatically covers approved caregivers on the same baby profile across iPhone and Android after sync. Each buyer manages their own bill. Sharing leaves permissions unchanged and does not cancel existing subscriptions.'
          : 'After sync, one verified active subscription covers approved caregivers on the same profile across iPhone and Android.'),
        ...(full ? [
          entry('When shared access ends', links.afterPlus, 'Removal or expiration ends that shared access after sync. Other valid access continues. A Preview, Remote or shared access cannot extend Plus to another caregiver.'),
        ] : []),
      ] : []),
      ...(full ? [
        entry('Plus Preview', links.afterPlus, `${productFacts.preview.benefit} ${productFacts.preview.caveat}`),
        entry('After Plus', links.afterPlus, 'Keep your logs and continue tracking, syncing and exporting CSV files for free. The Preview ends automatically. A separate store subscription renews until canceled. The purchaser manages it in the store that billed them.'),
        '',
        '## Alexa and Nubo Remote',
        '',
      ] : []),
      entry('Alexa skill with Plus', '/alexa/', 'The skill requires a linked Nubo account and internet access. Amazon processes Alexa requests.'),
      ...(full ? [
        entry('Nubo skill on Amazon', alexaURL, 'Enable Nubo Baby Tracker and say “Alexa, open Newborn Tracker.” Ask about the last feed or log one event at a time. Linking shares your child’s name and recent activities with Alexa.'),
      ] : []),
      entry(productNames.remote, '/device/', full
        ? `${productFacts.remote.benefit} ${productFacts.remote.caveat}`
        : `$${prices.remote.amazon} on Amazon US. Buttons log offline and sync over Bluetooth. Plus is included for the life of the Remote. Each phone must connect at least once every 30 days to keep Plus active.`),
      ...(full ? [
        entry('Remote buttons', '/device/#device-logs', 'After setup, anyone can log sleep and wake times, nursing by side, formula or pumped milk bottles, and wet, dirty or mixed diapers without opening the app. The customizable button can log an activity such as tummy time.'),
        entry('Remote sync', '/faq/#remote', 'The Remote stores each event and its time without Wi-Fi. A nearby paired phone receives it over Bluetooth, then needs internet access to share it with caregivers. After more than 30 days away, Plus from the Remote pauses on that phone until it reconnects.'),
      ] : []),
      entry('Talli Baby alternative', '/compare/talli/', full ? 'Compare Nubo Remote with the Talli Baby One-Touch Tracker. Nubo stores button presses offline and syncs with a paired phone over Bluetooth. Talli sends events over Wi-Fi.' : 'Compare Bluetooth and Wi-Fi tracking.'),
      ...(full ? [entry('Buy on Amazon', amazonURL, `One-time purchase. US Amazon price $${prices.remote.amazon}. Retail price $${prices.remote.retail}.`)] : []),
      '',
      '## Comparing and switching baby tracker apps',
      '',
      entry('Free CSV import', links.migration, full
        ? 'Import supported Nara Baby and Nubo records on iPhone and Android. Check the child, dates and duplicates before confirming.'
        : 'Preview supported Nara Baby and Nubo records on iPhone and Android before importing.'),
      entry('Free CSV export', '/app/#csv-export', 'Export baby logs as a CSV file on iPhone and Android. Review the file before sharing.'),
      entry(comparisonHeading, '/compare/', full
        ? `${recommendation} See ${link('which app fits your family', '/compare/#recommendations')} for the trade-offs.`
        : 'Compare free and paid features in Nubo, Huckleberry, Nara Baby and Baby Tracker by NIGHP.'),
      ...rivals.map(id => {
        const { url } = comparisons[id];
        const post = posts.find(post => articleLink(post) === url);
        if (!post) throw new Error(`Missing comparison article at ${url}`);
        const { title, excerpt, description } = postData(post);
        return entry(title, url, [excerpt || description, switching[id]].filter(Boolean).join(' '));
      }),
      ...(full ? [
        entry('Import privacy', '/privacy/#support', 'Nubo previews the CSV on your phone. Sending an in-app import support request uploads the file, including personal notes. You can email support without attaching the file.'),
        '',
        '### US paid plans',
        '',
        `US App Store prices and Nara Baby family plans checked ${checked}. The Remote price is for Amazon US. See ${link('plan prices', '/compare/#prices')}. Prices may vary by store.`,
        '',
        '| App | Plan | Monthly | Yearly | Lifetime |',
        '| --- | --- | --- | --- | --- |',
        ...apps.map(app => {
          const { name, monthly, yearly, lifetime } = paidPlans[app];
          return `| ${appName(app)} | ${name} | ${monthly} | ${yearly ?? 'No annual plan'} | ${lifetime ?? 'No lifetime plan listed'} |`;
        }),
        '',
        '### Baby tracker features after trials',
        '',
        `US comparison reviewed by Nubo on ${reviewed}. See ${link('sources and plan details', '/compare/#sources')}. A feature may be limited to one platform. Paid includes separate purchases. Plan unclear means the feature is listed but pricing is unconfirmed. Planned means an upcoming feature. Unavailable indicates a confirmed limitation. Not listed means the publisher’s guides and store listings did not document the feature. Unverified means details are ambiguous or conflicting.`,
        'One-tap bottle logging means saving a preset amount in one tap. Huckleberry documents a paid One Tap Tracking widget. Photo logging means creating entries from an image. Device rows cover official integrations.',
        'For Nubo, free personalized routine insights are available on Mondays; Plus adds access any day. Nubo’s free visual care reports are PNG images, and its combined Daily Rhythm report requires Plus. Baby Tracker by NIGHP lists PDF reports, with the current tier unverified.',
        privacyDefinitions,
        '',
        `| Feature | ${apps.map(appName).join(' | ')} |`,
        '| --- | --- | --- | --- | --- |',
        ...groups.flatMap(group => group.features.map(({ label, plans }) =>
          `| ${label} | ${apps.map(app => statuses[plans[app]]).join(' | ')} |`,
        )),
      ] : []),
      '',
      '## Privacy and help',
      '',
      entry('Data and sharing', '/privacy/', full
        ? 'Nubo does not sell or rent personal information. The app uses Firebase Analytics and Crashlytics. The website uses cookieless Plausible analytics.'
        : 'Free automatic backups require sign-in and internet access. Encrypted backups to your own iCloud or Google Drive are separate from caregiver sync.'),
      ...(full ? [
        entry('Free automatic backups', '/privacy/#deletion', 'The profile owner signs in to set up encrypted backups to their own iCloud on iPhone or Google Drive on Android. Backups require internet access and are separate from caregiver sync and CSV export.'),
        entry('Changing phones', '/faq/#account', 'Check the latest successful backup in Settings under Backup & Restore. The owner restores using the same Nubo and cloud accounts. Signing in alone cannot recover local-only entries.'),
      ] : []),
      entry('Privacy policy', '/privacy-policy/'),
      entry('FAQ', '/faq/', full ? 'Nubo records daily routines. It is not a medical device or a source of medical advice.' : 'Nubo is not a medical device.'),
      entry('Contact support', '/contact/'),
      entry('Terms of use', '/terms-of-use/'),
      entry('About Nubo', '/about/', full ? 'Divya, a mom and engineer, built Nubo to help tired parents remember and share their baby’s care.' : ''),
      '',
      '## Parenting resources',
      '',
      entry('Resources for parents and caregivers', '/resources/'),
      entry('Who writes our guides?', '/resources/#editorial', 'The Nubo Team at Clicksie LLC writes the guides and articles. See how the team uses sources and how to send a correction.'),
      entry('Free baby tools', '/tools/', 'No account needed. Entries stay separate from the app.'),
      ...tools.map(tool => entry(tool.title, tool.href, full ? tool.detail : '')),
      entry('How the tools work and save entries', '/tools/methodology/'),
      entry('Gift ideas', '/gift/'),
      entry('Nubo blog', '/blog/'),
      entry('Newborn guides', '/guides/'),
    ];
    if (full) {
      // Use the same published entries, release-specific titles and paths as the HTML.
      const guides = await getCollection('guides');
      for (const guide of guides.sort(latestFirst)) {
        lines.push(entry(guide.data.title, articleLink(guide), guide.data.description));
      }
      posts.sort(latestFirst);
      for (const [category, topic] of Object.entries(topics)) {
        const articles = posts.filter(post => post.data.category === category);
        if (!articles.length) continue;
        lines.push('', `## ${topic.label}`, '', entry(topic.heading, `/blog/${category}/`, topic.intro));
        for (const post of articles) {
          const { title, description } = postData(post);
          lines.push(entry(title, articleLink(post), description));
        }
      }
    }
    lines.push('', '## Site index', '',
      full ? entry('Nubo summary', '/llms.txt') : entry('Full product details, plan comparison and article directory', '/llms-full.txt'),
      entry('XML sitemap', '/sitemap-index.xml'),
    );
    return new Response(lines.join('\n') + '\n', {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  };
}
