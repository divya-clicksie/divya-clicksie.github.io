import { links } from './destinations';
import { hasForecasts, hasMondayNoticed, intelligenceFeatures, platformsFor, productFacts, type Capability, type Platform } from './productFacts';

interface Entry {
  key: Capability;
  id?: string;
  title?: string;
  aliases?: string;
  description?: string;
  intro?: string;
  highlights?: typeof intelligenceFeatures;
  // For features with different benefits on each plan.
  split?: { Free: string; Plus: string };
  link?: [string, string];
}

interface Topic {
  id: string;
  title: string;
  thumbnail: string;
  entries: Entry[];
}

const topics: Topic[] = [
  {
    id: 'tracking', title: 'Everyday tracking', thumbnail: '/images/editorial/bag-224.webp',
    entries: [
      {
        key: 'quickLog', id: 'last-feed', title: 'When was the last feed?',
        aliases: 'bottle overnight recent history midnight eat ate drink drank feeding since',
        description: 'Check Quick Actions to see how long ago the last logged feed was. For a bottle, you can see the time and how much your baby drank. Tap the card details for the last 24 hours, even across midnight. Other caregivers’ entries appear after sync.',
        link: ['Compare days in Journal', '#journal'],
      },
      {
        key: 'quickLog', id: 'quick-log', title: 'Quick Log',
        description: 'Set your usual amount per tap in Quick Actions. At 1 oz per tap, three taps on Formula log a 3 oz bottle.',
      },
      {
        key: 'voice', id: 'voice',
        description: 'Tap the mic and say “She had three ounces of formula at 2:14 AM.” Review the details before saving. Nubo processes English speech on your phone, even offline. A saved transcript can sync with caregivers.',
        link: ['Log a missed feed or nap', links.voiceGuide],
      },
      {
        key: 'logging', id: 'feeding-tracking', title: 'Nursing and bottles',
        aliases: 'breastfeeding breastfeed breastfed breast milk breastmilk formula feeding',
        description: 'Time each side as you nurse. You can pause to burp your baby or switch sides and still count it as one feed. For bottles, enter how much your baby drank.',
        link: ['Use the nursing timer', '/blog/feeding/how-to-track-breastfeeding-without-phone/'],
      },
      {
        key: 'pumping', id: 'pumping-tracking', title: 'Pumping sessions', aliases: 'breast milk breastmilk pump',
        description: 'Sign in to track pumping duration and milk volume for each side. Your pumping sessions stay private. Log pumped milk feeds separately on your baby’s timeline so caregivers can see how much your baby drank.',
        link: ['See what caregivers can view', '#private-pumping'],
      },
      {
        key: 'sleepHistory', id: 'sleep-tracking', title: 'Sleep tracking', aliases: 'interrupted nap interruptions last wake woke up asleep',
        description: 'Check when your baby last woke up, how long they slept and how much time they spent awake between naps. If they wake briefly and settle again, Nubo can keep both stretches of sleep together and show the break.',
        link: ['Explore sleep and naps', '#sleep'],
      },
      {
        key: 'logging', id: 'diaper-tracking', title: 'Diaper tracking', aliases: 'poop pee stool nappy nappies last change',
        description: 'Check the time of the last diaper change in Quick Actions. Log dry, wet, dirty or mixed diapers. Choose mixed when a diaper is both wet and dirty. Record diaper rash separately as a symptom.',
        link: ['See symptom tracking', '#symptoms'],
      },
      {
        key: 'logging', id: 'daily-activities', title: 'Activity tracking',
        description: 'Log everyday activities like tummy time, a walk in the park, playtime, a bath or reading together. Add notes about a favorite book or game.',
      },
      {
        key: 'logging', id: 'observations', title: 'Observations',
        description: 'Use voice notes or text notes for details that don’t fit a regular log, like “She wouldn’t drink her milk this morning and seemed to have less energy than usual.” Nubo Intelligence can process each note on your phone to create a title and add tags.',
      },
      {
        key: 'phoneHand',
        link: ['Arrange shortcuts for one hand', '/blog/product/phone-hand-mode-one-handed/'],
      },
      {
        key: 'offline',
        description: 'Quick Log, voice logging and the nursing and sleep timers work offline without an account. Shared entries sync when the phones reconnect.',
      },
      {
        key: 'logging', id: 'profiles', title: 'Twins and siblings',
        description: 'Give each child a separate timeline. Switch profiles to start a second nap timer while the first one keeps running.',
      },
      { key: 'reminders', id: 'reminders' },
      {
        key: 'autoReminders', id: 'auto-reminders', aliases: 'next feed time',
        intro: 'Nubo shows the last logged feed and leaves the next feed time open.',
      },
    ],
  },
  {
    id: 'nubo-intelligence', title: productFacts.intelligence.name, thumbnail: '/images/editorial/why-life-signature-224.webp',
    entries: [
      {
        key: 'intelligence', title: 'What can Nubo help you remember?',
        intro: 'Nubo Intelligence uses your logs to help you fill in an entry or spot a change in your baby’s routine. You can review and change a suggested entry before saving it.',
        highlights: intelligenceFeatures,
        split: {
          Free: `Smart Sessions, voice logging, observation titles and tags, bottle entry suggestions and growth projections are included.${hasForecasts ? ' Sleep Forecasts are free for eligible babies ages 3 through 18 months.' : ''}${hasMondayNoticed ? ' Check Nubo Noticed for changes in your baby’s routine on Mondays.' : ''}`,
          Plus: 'Check Nubo Noticed for changes in your baby’s routine any day of the week.',
        },
        link: ['How Nubo Intelligence works', links.intelligenceGuide],
      },
      {
        key: 'smartSessions', id: 'smart-sessions',
        aliases: 'session grouping group events merge logs combine entries interrupted nap sleep breaks pauses',
        description: productFacts.smartSessions.benefit + ' ' + productFacts.smartSessions.caveat,
      },
    ],
  },
  {
    id: 'health', title: 'Health tracking', thumbnail: '/images/feed/medicine-400.webp',
    entries: [
      { key: 'temperature', id: 'temperature', aliases: 'fever thermometer' },
      {
        key: 'logging', id: 'medicine', title: 'Medicine tracking',
        description: 'Log the medicine name, dose and time you gave it. After sync, other caregivers can check the last entry on the shared timeline.',
      },
      { key: 'symptoms', id: 'symptoms', aliases: 'fever' },
      {
        key: 'allergenLog', id: 'allergens', title: 'Allergen tracking',
        description: 'Use the allergen journal to record which foods your baby tried, when they tried them and what you noticed afterward.',
      },
      {
        key: 'safeStart', description: 'Organize food introductions and keep track of the time between them.',
        link: ['Compare the food tracking tools', '/blog/feeding/baby-allergen-introduction-tracker/'],
      },
      {
        key: 'vaccines', aliases: 'shots immunizations vaccinations doctor pediatrician',
        link: ['Keep a vaccine log', '/blog/product/vaccine-tracker-immunization-record/'],
      },
    ],
  },
  {
    id: 'sleep', title: 'Sleep and naps', thumbnail: '/images/editorial/shushing-moon-224.webp',
    entries: [
      {
        key: 'sleepHistory', title: 'Sleep timers and wake windows',
        description: 'Time naps and nighttime sleep from birth. Look back at when your baby woke up and how long they were awake between sleeps.',
      },
      {
        key: 'forecasts',
        description: 'Stop the Sleep timer on your phone to get a wind-down estimate for the next nap. Estimates need enough similar sleep history and cover ages 3 through 18 months. For babies born early, they start three months after the due date and end before 19 months from birth.',
        link: ['How Sleep Forecasts work', links.sleepGuide],
      },
      { key: 'sleepSounds', id: 'sleep-sounds', description: 'Play Gentle Shush on its own or mix it with another bedtime sound, like Pink Noise.' },
    ],
  },
  {
    id: 'share', title: 'Caregivers', thumbnail: '/images/editorial/handoff-224.webp',
    entries: [
      {
        key: 'sync', title: 'Shared timeline and timers', aliases: 'grandma grandpa nanny sitter',
        description: 'Invite unlimited caregivers. Each person signs in separately. After the phones sync, a grandparent on Android can stop a nap timer you started on iPhone.',
        link: ['Invite a caregiver', '/caregivers/#invite'],
      },
      {
        key: 'temporaryCaregiverAccess', id: 'temporary-caregiver-access', aliases: 'grandma grandpa nanny sitter babysitter',
        description: productFacts.temporaryCaregiverAccess.benefit + ' ' + productFacts.temporaryCaregiverAccess.caveat,
      },
      {
        key: 'handoff', id: 'caregiver-handoff', aliases: 'grandma grandpa nanny sitter last feed bottle overnight shift',
        split: {
          Free: productFacts.handoff.benefit,
          Plus: 'On a compatible iPhone, Live Activities show the latest feed, diaper change and active timers right on the Lock Screen.',
        },
      },
      {
        key: 'messages', id: 'handoff',
        intro: 'Leave a note for the next person, like “She’s been falling asleep more easily if we read first.”',
        split: {
          Free: 'You can read messages from other caregivers for seven days. Then Nubo deletes them.',
          Plus: 'Everyone on the profile can send messages when the profile owner has Plus.',
        },
      },
      {
        key: 'careVault', id: 'care-vault',
        split: {
          Free: 'Read care instructions and emergency contacts when invited. If you created the profile and haven’t signed in, you can use Care Vault on this phone.',
          Plus: 'A signed-in profile owner can edit details and choose who can read them.',
        },
        link: ['Plan a caregiver handoff', '/blog/caregiver/grandma-baby-handoff-checklist/'],
      },
      {
        key: 'plusSharing',
        description: 'One verified Plus subscription covers everyone approved for the same baby once their phones sync. Your privacy settings stay the same.',
        link: ['Who can use your subscription', links.familyPlus],
      },
    ],
  },
  {
    id: 'privacy', title: 'Privacy and sharing', thumbnail: '/images/editorial/pump-sides-224.webp',
    entries: [
      {
        key: 'pumping', id: 'private-pumping', aliases: 'breast milk breastmilk pump',
        description: 'Say you pump 4 oz and your baby drinks 3 oz. The 4 oz pumping session stays private in your account. After sync, caregivers on your baby’s shared timeline see only the 3 oz bottle you logged separately.',
        link: ['How private pumping works', '/exclusive-pumping/'],
      },
      {
        key: 'nursing',
        description: 'The profile owner can hide time per side from individual caregivers for feeds logged by others. They still see the total. The full record can still sync to their phone.',
        link: ['Choose each caregiver’s view', links.nursing],
      },
      {
        key: 'logging', id: 'baby-data', title: 'Your baby’s data',
        description: 'Keep logs on one phone without an account. If you share a timeline, Nubo encrypts entries before sending them to approved caregivers. Nubo has no ads and never sells or rents your baby’s data.',
        link: ['Read the privacy policy', '/privacy-policy/'],
      },
    ],
  },
  {
    id: 'growth', title: 'Growth and milestones', thumbnail: '/images/feed/advanced-400.webp',
    entries: [
      {
        key: 'growth', title: 'Growth charts', aliases: 'preemie premature preterm doctor pediatrician',
        description: 'Save weight and length from each checkup. Follow measurements on WHO charts or Fenton charts for babies born early.',
        link: ['Read about Fenton charts', '/blog/product/fenton-preemie-growth-charts/'],
      },
      { key: 'advancedGrowth', id: 'advanced-growth', description: 'View weight for length and Z-scores when available for your child’s age and measurements.' },
      {
        key: 'milestones', id: 'milestones',
        description: 'Save firsts with dates and notes. Checklists for ages 2 months to 5 years draw on the CDC’s milestone guides. Four rings show your entries across physical, cognitive, language and social skills. Checklists don’t replace developmental screening.',
        link: ['Explore the CDC milestone checklists', 'https://www.cdc.gov/act-early/index.html'],
      },
      {
        key: 'newbornGuidance', description: productFacts.newbornGuidance.benefit + ' ' + productFacts.newbornGuidance.caveat,
        link: ['Find newborn guidance', '/blog/product/what-to-expect-age-specific-guidance/'],
      },
    ],
  },
  {
    id: 'journal', title: 'Journal and trends', thumbnail: '/images/feed/journal-400.webp',
    entries: [
      {
        key: 'journal', title: 'Journal summaries', aliases: 'summary doctor pediatrician checkup',
        description: 'Choose a week to review, then save or share a picture of your baby’s logs.',
      },
      {
        key: 'charts', title: 'Charts and averages', aliases: 'summary summaries',
        description: 'Review daily totals and averages. If you skip a day of bottle logging, Nubo leaves that day out of the average.',
        link: ['How Nubo counts missing days', '/blog/product/smart-averages-baby-tracking/'],
      },
      {
        key: 'rhythm',
        split: {
          Free: 'Chart one activity across days. Choose sleep to compare nap times and wake windows.',
          Plus: 'See sleep, feeds, diaper changes and other activities together on one timeline.',
        },
      },
      { key: 'noticedMonday', description: 'On Mondays, see changes in recent totals, like ounces of milk per day. Nubo needs enough logs to make a comparison.' },
      { key: 'noticed', description: 'Check for changes in your baby’s routines any day of the week. Nubo Noticed highlights trends once you have enough recent logs.' },
      { key: 'imprints', id: 'imprints', link: ['See the Imprints gallery', '/imprints/'] },
      { key: 'imprintsCustom', description: 'Choose custom dates, personalize supported artwork and export print-ready PDFs.' },
    ],
  },
  {
    id: 'devices', title: 'Devices and display', thumbnail: '/images/editorial/watch-grip-224.webp',
    entries: [
      {
        key: 'watch', id: 'watch',
        description: 'Check the last feed or log bottles, naps and diapers from your wrist. Requires watchOS 11 or later and a paired iPhone running iOS 18 or later.',
      },
      { key: 'widgets', description: 'Check recent care without opening the app. Widget options depend on your phone.' },
      {
        key: 'liveActivities', id: 'live-activity-title',
        description: 'Follow timers, recent feeds and diaper changes on the Lock Screen. Enable Live Activities on a compatible iPhone.',
        link: ['Set up Live Activities', '/blog/caregiver/baby-care-at-a-glance-shared-live-activity/'],
      },
      { key: 'darkMode', description: 'Switch to a darker display for nighttime feeds and diaper changes.' },
      {
        key: 'midnightEmber', id: 'midnight-ember',
        link: ['Explore Midnight Ember', '/blog/product/midnight-ember-night-mode/'],
      },
      { key: 'colorfulMode', id: 'colorful-mode' },
      {
        key: 'alexa', title: 'Alexa skill',
        description: 'Link your account to log a feed from a connected Alexa device. Alexa uses Amazon’s voice service and needs internet access.',
        link: ['Set up Alexa', '/alexa/'],
      },
      {
        key: 'remote', description: 'Press a dedicated button to log a nap, bottle or diaper. The optional Remote syncs over Bluetooth with a nearby paired phone.',
        link: ['How Nubo Remote works', '/device/'],
      },
    ],
  },
  {
    id: 'switch', title: 'Imports and backups', thumbnail: '/images/feed/backup-return-400.webp',
    entries: [
      {
        key: 'naraImport', aliases: 'switch switching migrate', description: 'Preview dates, new entries and duplicates before saving. Sign in to include private pumping records.',
        link: ['How to import from Nara Baby', `${links.nara}#import-from-nara-baby`],
      },
      {
        key: 'huckleberryImport', aliases: 'switch switching migrate', description: 'Review supported records before importing. Nubo uses your phone’s current time zone, so check times around travel.',
        link: ['How to import from Huckleberry', `${links.huckleberry}#import-from-huckleberry`],
      },
      { key: 'nuboImport', aliases: 'switch switching migrate', description: 'Bring supported Nubo records into a profile you own. Check the child and duplicate count before saving.' },
      { key: 'backup', description: 'Save an optional encrypted backup in your own iCloud on iPhone or Google Drive on Android. Backups are separate from caregiver sync.' },
      { key: 'csvExport', id: 'csv-export', description: 'Export baby logs as a CSV file you can open in a spreadsheet. Review the entries before sharing a copy.' },
    ],
  },
];

const phoneNames: Record<Platform, string> = { ios: 'iPhone', android: 'Android' };

const currentTopics = topics.map(topic => ({
  ...topic,
  entries: topic.entries.flatMap(entry => {
    const platforms = platformsFor(entry.key);
    if (!platforms.length) return [];
    const fact = productFacts[entry.key];
    const benefits = entry.split ?? { [fact.access]: entry.description ?? fact.benefit };
    return [{
      ...entry,
      title: entry.title ?? fact.name,
      benefits: Object.entries(benefits),
      platforms,
      availability: platforms.map(phone => phoneNames[phone]).join(' and ') + (platforms.length === 1 ? ' only' : ''),
    }];
  }),
})).filter(topic => topic.entries.length);

// Planned integrations participate in search and phone filters without a plan or release claim.
type CurrentEntry = (typeof currentTopics)[number]['entries'][number];
type UpcomingEntry = Omit<CurrentEntry, 'key'> & { key: 'siri' | 'wearOs' };
function upcoming(key: UpcomingEntry['key'], title: string, phone: Platform, intro: string): UpcomingEntry {
  return { key, title, intro, platforms: [phone], availability: `Planned for ${phoneNames[phone]}`, benefits: [] };
}

export const directory = [
  ...currentTopics,
  {
    id: 'upcoming', title: 'Upcoming', thumbnail: '/images/editorial/voice-mic-224.webp',
    entries: [
      upcoming('siri', 'Siri integration', 'ios',
        'Ask Siri to log a feed in Nubo while your hands are full.'),
      upcoming('wearOs', 'Wear OS', 'android',
        'Start a nap timer from your watch while your baby settles in your arms.'),
    ],
  },
];
