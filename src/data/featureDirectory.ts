import { links } from './destinations';
import { hasForecasts, hasMondayNoticed, intelligenceFeatures, platformsFor, productFacts, type Capability, type Platform } from './productFacts';

interface Entry {
  key: Capability;
  id?: string;
  title?: string;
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
    id: 'nubo-intelligence', title: productFacts.intelligence.name, thumbnail: '/images/editorial/why-life-signature-224.webp',
    entries: [
      {
        key: 'intelligence', title: 'What Nubo Intelligence powers',
        intro: productFacts.intelligence.benefit,
        highlights: intelligenceFeatures,
        split: {
          Free: `Voice logging, observation titles and tags, feed volume predictions and growth projections are included.${hasForecasts ? ' Sleep Forecasts are free for eligible babies ages 3 through 18 months.' : ''}${hasMondayNoticed ? ' Check Nubo Noticed for changes in your baby’s routine on Mondays.' : ''}`,
          Plus: 'Check Nubo Noticed for changes in your baby’s routine any day of the week.',
        },
        link: ['How Nubo Intelligence works', links.intelligenceGuide],
      },
    ],
  },
  {
    id: 'tracking', title: 'Everyday tracking', thumbnail: '/images/editorial/bag-224.webp',
    entries: [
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
        key: 'logging', id: 'feeding-tracking', title: 'Feeding tracking',
        description: 'Track nursing by duration on each side. Even if you pause to burp your baby or switch from left to right and back again, Nubo keeps the whole feed together as one nursing session. For bottles, log the volume of formula or pumped milk your baby drank.',
        link: ['Use the nursing timer', '/blog/feeding/how-to-track-breastfeeding-without-phone/'],
      },
      {
        key: 'pumping', id: 'pumping-tracking', title: 'Pumping sessions',
        description: 'Sign in to track pumping duration and milk volume for each side. Your pumping sessions stay private. Log pumped milk feeds separately on your baby’s timeline so caregivers can see how much your baby drank.',
        link: ['See what caregivers can view', '#private-pumping'],
      },
      {
        key: 'sleepHistory', id: 'sleep-tracking', title: 'Sleep tracking',
        description: 'Track naps and nighttime sleep, including the duration of each. Nubo detects wake windows from your logs and shows how long your baby was awake between sleeps. Nubo Intelligence automatically identifies and tracks sleep interruptions. It groups the sleep before and after a brief wake-up into one sleep session.',
        link: ['Explore sleep and naps', '#sleep'],
      },
      {
        key: 'logging', id: 'diaper-tracking', title: 'Diaper tracking',
        description: 'Log dry, wet, dirty or mixed diapers. Choose mixed when a diaper is both wet and dirty. Record diaper rash separately as a symptom.',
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
      { key: 'autoReminders', id: 'auto-reminders' },
    ],
  },
  {
    id: 'health', title: 'Health tracking', thumbnail: '/images/feed/medicine-400.webp',
    entries: [
      { key: 'temperature', id: 'temperature' },
      {
        key: 'logging', id: 'medicine', title: 'Medicine tracking',
        description: 'Log the medicine name, dose and time you gave it. After sync, other caregivers can check the last entry on the shared timeline.',
      },
      { key: 'symptoms', id: 'symptoms' },
      {
        key: 'allergenLog', id: 'allergens', title: 'Allergen tracking',
        description: 'Use the allergen journal to record which foods your baby tried, when they tried them and what you noticed afterward.',
      },
      {
        key: 'safeStart', description: 'Organize food introductions and keep track of the time between them.',
        link: ['Compare the food tracking tools', '/blog/feeding/baby-allergen-introduction-tracker/'],
      },
      {
        key: 'vaccines',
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
        key: 'sync', title: 'Shared timeline and timers',
        description: 'Invite unlimited caregivers. Each person signs in separately. After the phones sync, a grandparent on Android can stop a nap timer you started on iPhone.',
        link: ['Invite a caregiver', '/caregivers/#invite'],
      },
      {
        key: 'temporaryCaregiverAccess', id: 'temporary-caregiver-access',
        description: productFacts.temporaryCaregiverAccess.benefit + ' ' + productFacts.temporaryCaregiverAccess.caveat,
      },
      {
        key: 'handoff', id: 'caregiver-handoff',
        split: {
          Free: productFacts.handoff.benefit,
          Plus: 'On a compatible iPhone, Live Activities show the latest feed, diaper change and active timers right on the Lock Screen.',
        },
      },
      {
        key: 'messages', id: 'handoff',
        intro: 'Share handoff notes and updates that don’t fit in your baby’s regular logs. Let the next caregiver know how your baby’s feeling and what’s helped.',
        split: {
          Free: 'Read group updates from other caregivers. All messages auto-delete after 7 days.',
          Plus: 'Everyone on the profile can send messages when the profile owner has Plus.',
        },
      },
      {
        key: 'careVault', id: 'care-vault',
        split: {
          Free: 'Read care instructions and emergency contacts when invited. A signed-out owner can also use Care Vault locally.',
          Plus: 'A signed-in profile owner can edit details and choose who can read them.',
        },
        link: ['Plan a caregiver handoff', '/blog/caregiver/grandma-baby-handoff-checklist/'],
      },
      {
        key: 'plusSharing',
        description: 'One baby. One subscription. After sync, all approved caregivers on your baby’s profile share Nubo Plus. No one else needs to subscribe, and everyone’s privacy settings stay the same.',
        link: ['Who gets shared Plus access', links.familyPlus],
      },
    ],
  },
  {
    id: 'privacy', title: 'Privacy and sharing', thumbnail: '/images/editorial/pump-sides-224.webp',
    entries: [
      {
        key: 'pumping', id: 'private-pumping',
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
        key: 'growth', title: 'Growth charts',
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
        key: 'journal', title: 'Journal summaries',
        description: 'Choose a week to review, then save or share a picture of your baby’s logs.',
      },
      {
        key: 'charts', title: 'Charts and averages',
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
        key: 'naraImport', description: 'Preview dates, new entries and duplicates before saving. Sign in to include private pumping records.',
        link: ['Import from Nara Baby', links.nara],
      },
      {
        key: 'huckleberryImport', description: 'Review supported records before importing. Nubo uses your phone’s current time zone, so check times around travel.',
        link: ['Import from Huckleberry', links.huckleberry],
      },
      { key: 'nuboImport', description: 'Bring supported Nubo records into a profile you own. Check the child and duplicate count before saving.' },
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
