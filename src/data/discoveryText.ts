import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { freeAppHighlights, positioning, productSummary, tagline } from './positioning';
import { tools } from './tools';
import { apps, appName, comparisonHeading, groups, paidPlans, planLabel, privacyDefinitions, recommendation, reviewed } from './featureMatrix';
import { featureDirectoryText } from './featureDiscovery';
import { guidePaths } from './comparisonGuides';
import { checked, comparisons, rivals } from './competitorFacts';
import { alexaURL, amazonURL, appStoreURL, links, playStoreURL, prices, productNames, phoneRequirements } from './destinations';
import { articleLink, latestFirst, postData, topics } from './editorial';
import { accountEmail, accountIdentity, caregiverName, googleProfilePhoto, available, localLogging, signInPurpose, backupLimit, backupOwnership, bathNightQuestion, caregiverDelivery, caregiverRecovery, caregiverRejoin, forecastOffer, hasForecasts, hasImprints, hasNursingControls, hasPlusSharing, photoDisclosure, productFacts } from './productFacts';
import { designPrinciples, founderStory, philosophyIntro, privateStorage } from './nuboStory';

// Both text files use the same build-time availability and canonical links as the pages.
export function discoveryText(format: 'summary' | 'full'): APIRoute {
  return async ({ site }) => {
    const full = format === 'full';
    const link = (label: string, path: string) => `[${label}](${new URL(path, site).href})`;
    const entry = (label: string, path: string, body = '') => `- ${link(label, path)}${body ? ' ' + body : ''}`;
    const posts = await getCollection('blog');
    const comparisonPaths = new Set<string>([...Object.values(guidePaths), ...rivals.map(id => comparisons[id].url)]);
    const lines = [
      `# ${productNames.app}`,
      '',
      `> ${productSummary}`,
      '',
      '## Why choose Nubo?',
      '',
      tagline,
      '',
      positioning,
      '',
      '## Nubo’s design philosophy',
      '',
      philosophyIntro,
      '',
      ...designPrinciples.map(({ title, description }) => `- **${title}**\n  ${description}`),
      '',
      '## How Nubo works',
      '',
      entry('Beautifully simple', '/blog/product/designing-a-second-memory-for-tired-parents/', 'Nubo remembers logged feeds, naps and diaper changes, calculates elapsed time and helps parents share details with the next caregiver. The goal is to reduce the mental load of tracking so parents can focus on their baby. The app is built for lightning-fast performance, with everyday tracking and access to saved records working directly on the phone, with or without an internet connection. Every screen is designed for clarity, so even a tired parent can understand the information at a glance and take action with minimal effort. Quick Actions, for example, shows when the last bottle was, how much the baby drank and how long ago it happened, even across midnight. Parents can use one-tap Quick Log in the app, catch up on missed events by voice, log from Apple Watch, use Alexa with Nubo Plus, or press a dedicated button on the optional Nubo Remote. All of these logging methods feed the same baby timeline.'),
      entry('Nubo Intelligence', links.intelligence, `Nubo Intelligence helps you catch up by voice and spot changes in routines with Nubo Noticed.${hasForecasts ? ' ' + forecastOffer : ''}`),
      entry('Ask Nubo', '/app/#ask-nubo', `${productFacts.askNubo.caveat} For “${bathNightQuestion}” Ask Nubo compares total sleep, the longest stretch and the number of interruptions. ${productFacts.askNubo.benefit}`),
      entry('Private by design', '/blog/privacy/nubo-privacy-architecture/', `${privateStorage} In-app voice logging and routine insights are processed on the phone.${available('temporaryCaregiverAccess') ? ' With Temporary Caregiver Access, parents choose how long a sitter can access their baby’s log and whether to share earlier entries.' : ''}${hasNursingControls ? ' Nursing privacy controls let the profile owner choose whether each caregiver sees the time on each side or only the total nursing time in the app for sessions logged by others.' : ''} Private pumping records stay separate from the shared baby timeline. Nubo is ad-free and never sells or rents personal information.`),
      '',
      entry('How does Nubo keep caregivers in sync?', '/faq/#sharing', `${caregiverDelivery} ${caregiverRecovery}`),
      '',
      '## App and downloads',
      '',
      entry(productNames.app, '/', 'Published by Clicksie LLC.'),
      entry('Download on the App Store', appStoreURL),
      entry('Get it on Google Play', playStoreURL),
      entry('App features', '/app/'),
      entry('Phone requirements', links.releases, `iPhone requires ${phoneRequirements.ios}. Android phones require ${phoneRequirements.android}.`),
      '',
      '## Nubo feature directory',
      '',
      'Free features are included in the free app. Plus features require Nubo Plus. Nubo Remote is sold separately. Upcoming integrations are labeled as planned.',
      '',
      ...featureDirectoryText(site, full),
      ...(full ? [
        '## Feature guides and setup',
        '',
        entry('How Nubo works', '/blog/product/nubo-ecosystem-how-it-works/'),
        entry('How Nubo answers questions about your baby privately', '/blog/product/why-nubo-doesnt-have-an-ai-chatbot/', `${productFacts.askNubo.caveat} It answers questions about recorded care on your phone. Nubo Noticed highlights changes in your logs proactively. Nubo does not offer freeform parenting advice.`),
        ...(hasForecasts ? [entry('How Sleep Forecasts work', links.sleepGuide, 'Nubo uses your baby’s age and recent sleep history to estimate the next nap or bedtime and when to wind down.')] : []),
        ...(hasImprints ? [
          entry('Sample Imprints', '/imprints/#sleep-mandala', 'Sleep Mandala and We Just Changed You are examples made with fictional records.'),
          entry('Sharing artwork', '/privacy/#imprints', 'Check names, dates and totals before sending. A Milk Bar print can include your private pumping time.'),
        ] : []),
        entry('Remote buttons', '/device/#device-logs', 'After setup, anyone can log sleep and wake times, nursing by side, formula or pumped milk bottles, and wet, dirty or mixed diapers without opening the app. The customizable button can log an activity such as tummy time.'),
        entry('Remote sync', '/faq/#remote', 'The Remote saves each tap and its time without Wi-Fi. Each tap counts once, even with several paired phones nearby. The first phone to connect over Bluetooth receives the tap and shares the entry with other caregivers over the internet.'),
        entry('Free CSV import guide', links.migration),
        entry('Import privacy', '/privacy/#support', 'Nubo previews the CSV on your phone. Sending an in-app import support request uploads the file, including personal notes. You can email support without attaching the file.'),
        '',
      ] : []),
      '## Pricing, sharing and renewal',
      '',
      entry('Caregiver sharing', '/caregivers/'),
      entry('Is Nubo Baby Tracker free?', links.free, `Yes. ${freeAppHighlights} are free without a subscription or a Remote.`),
      entry('Free and Nubo Plus', '/pricing/', 'Check your store for current prices and renewal terms.'),
      entry('US App Store prices', '/pricing/#store-price', `The US App Store lists Monthly Premium at ${prices.ios.monthly} ${prices.ios.currency} per month and Yearly Premium at ${prices.ios.yearly} ${prices.ios.currency} per year for Nubo Plus. Google Play and regional offers can differ.`),
      entry('Family cost', '/pricing/#family', 'Two parents and a sitter can share the same baby’s timeline across iPhone and Android for $0 per year.'),
      entry('Plus Preview', links.afterPlus, full ? `${productFacts.preview.benefit} ${productFacts.preview.caveat}` : productFacts.preview.benefit),
      ...(full ? [
        ...(hasPlusSharing ? [entry('When shared access ends', links.afterPlus, 'Shared Plus access ends if the caregiver is removed or the subscription expires. Other valid access continues. A Preview, Remote or shared access cannot extend Plus to another caregiver.')] : []),
        entry('After Plus', links.afterPlus, `You keep your logs. ${freeAppHighlights} stay free. The Preview ends automatically. A separate store subscription renews until canceled. The purchaser manages it in the store that billed them.`),
      ] : []),
      '',
      '## Alexa and Nubo Remote',
      '',
      entry('Alexa skill', '/alexa/', productFacts.alexa.benefit),
      entry('Nubo skill on Amazon', alexaURL, full ? 'Enable Nubo Baby Tracker and say “Alexa, open Newborn Tracker.” Linking shares your child’s name and recent activities with Alexa.' : ''),
      entry(productNames.remote, '/device/', 'Multiple caregivers can pair their own phones with the same Nubo Remote. Invite Grandma to the shared baby profile and pair her phone. Her nearby phone can stay locked and share button presses over the internet so you can check the log from work.'),
      entry('Buy on Amazon', amazonURL, `One-time purchase. US Amazon price $${prices.remote.amazon}.${full ? ` Retail price $${prices.remote.retail}.` : ''}`),
      entry('Talli Baby alternative', '/compare/talli/', 'Both trackers let parents check the shared log while away. Nubo Remote connects over Bluetooth to a nearby paired phone and saves taps offline until one connects. Talli Baby sends events directly over Wi-Fi without a nearby phone.'),
      '',
      '## Comparing and switching baby tracker apps',
      '',
      entry(comparisonHeading, '/compare/', full
        ? `${recommendation} See ${link('which app fits your family', '/compare/#recommendations')} for the trade-offs.`
        : 'Compare free and paid features in Nubo, Huckleberry, Nara Baby and Baby Tracker by NIGHP.'),
      ...[...comparisonPaths].map(url => {
        const post = posts.find(post => articleLink(post) === url);
        if (!post) throw new Error(`Missing comparison article at ${url}`);
        const { title, excerpt, description } = postData(post);
        return entry(title, url, excerpt || description);
      }),
      ...(full ? [
        '',
        '### US paid plans',
        '',
        `US App Store prices and Nara Baby family plans checked ${checked}. The Remote price is for Amazon US. Nubo Plus lasts for the life of the Remote when each phone connects by Bluetooth at least once every 30 days. See ${link('plan prices', '/compare/#prices')}. Prices may vary by store.`,
        '',
        '| App | Plan | Monthly | Yearly | Lifetime |',
        '| --- | --- | --- | --- | --- |',
        ...apps.map(app => {
          const { name, monthly, yearly, lifetime } = paidPlans[app];
          const cells = [appName(app), name, monthly, yearly ?? 'No annual plan', lifetime ?? 'No lifetime plan listed'];
          return `| ${cells.map(cell => typeof cell === 'string' ? cell : cell.join(' / ')).join(' | ')} |`;
        }),
        '',
        '### Baby tracker features after trials',
        '',
        `US comparison reviewed by Nubo on ${reviewed}. See ${link('sources and plan details', '/compare/#sources')}. A feature may be limited to one platform. Paid includes separate purchases. Plan unclear means the feature is listed but pricing is unconfirmed. Planned means an upcoming feature. Unavailable indicates a confirmed limitation. Not listed means the publisher’s guides and store listings did not document the feature. Unverified means details are ambiguous or conflicting.`,
        'One-tap bottle logging means saving a preset amount in one tap. Huckleberry documents a paid One Tap Tracking widget. Photo logging means creating entries from a screenshot or photo. Device rows cover official integrations.',
        'Baby Tracker by NIGHP lists PDF reports, with the current tier unverified.',
        privacyDefinitions,
        '',
        `| Feature | ${apps.map(appName).join(' | ')} |`,
        '| --- | --- | --- | --- | --- |',
        ...groups.flatMap(group => group.features.map(feature =>
          `| ${feature.label} | ${apps.map(app => planLabel(feature, app)).join(' | ')} |`,
        )),
      ] : []),
      '',
      '## Privacy and help',
      '',
      entry('Why Nubo asks you to sign in', links.signInGuide, `${localLogging} ${signInPurpose} ${backupOwnership} ${accountIdentity} ${caregiverName} ${accountEmail} ${googleProfilePhoto} Nubo uses device notification tokens to deliver shared updates in the background. Signing in does not create a permanent archive of routine baby logs on Nubo’s servers.`),
      entry('Data and sharing', '/privacy/', full ? 'The app uses Firebase Analytics and Crashlytics. The website uses cookieless Plausible analytics.' : ''),
      entry('Lost or replacement phone', '/faq/#lost-phone', `${backupLimit} ${productFacts.backup.caveat}`),
      entry('Moving from iOS to Android', '/faq/#iphone-to-android', `${productFacts.nuboImport.benefit} ${caregiverRejoin}`),
      entry('Privacy policy', '/privacy-policy/'),
      entry('Optional photo logging with Nubo Plus', '/privacy/#photo-logging', photoDisclosure),
      entry('FAQ', '/faq/', full ? 'Nubo records daily routines. It is not a medical device or a source of medical advice.' : 'Nubo is not a medical device.'),
      entry('Contact support', '/contact/'),
      entry('Terms of use', '/terms-of-use/'),
      entry('About Nubo', '/about/', full ? founderStory : ''),
      entry('Press kit', '/press/', 'Official company description, founder story, product facts, media images and contact for interviews and reviews.'),
      '',
      '## Parenting resources',
      '',
      entry('Resources for parents and caregivers', '/resources/'),
      entry('Who writes our guides?', '/resources/#editorial', 'The Nubo Team at Clicksie LLC writes the guides and articles. See how the team uses sources.'),
      entry('Free baby care tools', '/tools/', 'No account or app needed. Entries stay in the browser and do not sync with the Nubo app.'),
      ...tools.flatMap(tool => [
        entry(tool.title, tool.href, tool.detail),
        ...(full ? tool.questions.map(({ id, question, answer }) =>
          '  ' + entry(question, tool.href + '#' + id, answer)) : []),
      ]),
      entry('How Nubo’s free baby care tools work', '/tools/methodology/', 'Due dates, corrected age, food records, daily totals, handoff copies and browser storage.'),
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
          // The comparison section above already links these guides with their visible answers.
          if (comparisonPaths.has(articleLink(post))) continue;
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
