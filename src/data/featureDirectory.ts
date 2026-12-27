import { links } from './destinations';
import { aiTrainingPolicy, attributionAliases, caregiverHistoryAliases, forecastOffer, forecastUpdate, hasForecasts, hasMondayNoticed, photoAliases, platformsFor, privateIntelligence, productFacts, type Capability, type Platform } from './productFacts';

interface Entry {
  key: Capability;
  id: string;
  title?: string;
  aliases?: string;
  description?: string;
  intro?: string;
  tagline?: string;
  questions?: { question: string; answer?: string }[];
  // A feature can have different benefits in Free and Plus, or its benefits can have separate entries.
  split?: Partial<Record<'Free' | 'Plus', string>>;
  link?: [string, string];
  relatedLink?: [string, string];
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
        aliases: 'bottle overnight recent history midnight eat ate drink drank feeding since elapsed last event next feed prediction timing',
        description: 'Check Quick Actions to see how long ago the last logged feed was. For a bottle, you can see the time and how much your baby drank. Tap the card details for the last 24 hours, even across midnight. You can also see feeds other caregivers logged.',
        link: ['Compare days in Journal', '#journal'],
        intro: 'Nubo leaves the next feed and diaper change times open so you can follow your baby’s hunger cues and check the diaper itself.',
        relatedLink: ['How forecasts and reminders differ', links.careTiming],
      },
      {
        key: 'logging', id: 'timeline', title: 'Full logging history on your phone',
        aliases: 'unlimited logging history no time limit old entries past logs baby care timeline daily log event history activity history chronological newborn log baby journal records',
        description: 'Nubo saves your logs on your phone. You can read them for free all the way back to your first entry, even offline. To check how much your baby drank a month ago, open Journal, choose All logs and pick the date on the calendar.',
      },
      {
        key: 'quickLog', id: 'quick-log', title: 'Quick Log: One-tap logging and presets',
        aliases: 'quick add single tap shortcut customizable one touch quick actions default volume',
        description: 'Set your usual bottle amount per tap and arrange the activities you use most in Quick Actions. At 1 oz per tap, three taps on Formula log a 3 oz bottle.',
      },
      {
        key: 'logging', id: 'manual-logging', title: 'Manual logging and editing past entries',
        aliases: 'backdate retrospective missed record edit correct time add manually',
        description: 'Add a missed feed or nap using the original date and time, or correct an entry you’ve already saved. The record stays in the timeline for the day it happened.',
      },
      {
        key: 'voice', id: 'voice', title: 'Natural-language AI voice logging',
        aliases: 'in app speech recognition speech to log voice to text voice catch up dictate hands free offline AI logging',
        description: 'Say “She had three ounces of formula at 2:14 AM.” Nubo shows the feed type, time and amount almost instantly. Your phone processes your words without waiting for a server, even offline. Speak in English, review or correct the entry, then save it. A saved transcript can sync with caregivers or go into a backup.',
        link: ['Log a missed feed or nap', links.voiceGuide],
      },
      {
        key: 'voice', id: 'batch-voice-logging', title: 'Voice catch-up: Batch voice logging',
        aliases: 'multiple events single recording speech natural language AI logging missed retrospective',
        description: 'Catch up on several missed events in one spoken request. For example, describe a bottle and a diaper change together, then check each proposed entry before saving.',
      },
      {
        key: 'logging', id: 'feeding-tracking', title: 'Breastfeeding tracker and nursing timer',
        aliases: 'breastfeed breastfed nursing duration breast milk breastmilk left right latch per side',
        description: 'Time each side as you nurse. Pause to burp your baby or switch sides and still count it as one nursing session.',
        link: ['Use the nursing timer', '/blog/feeding/how-to-track-breastfeeding-without-phone/'],
      },
      {
        key: 'logging', id: 'bottle-tracking', title: 'Bottle feeding and formula tracker',
        aliases: 'bottles feeds expressed milk breast milk breastmilk volume intake ounces milliliters',
        description: 'Log how much formula or expressed breast milk your baby drank and when. The bottle amount goes into your baby’s feeding history and daily totals.',
      },
      {
        key: 'pumping', id: 'pumping-tracking', title: 'Breast pumping tracker and timer',
        aliases: 'breast milk breastmilk pump expression milk output left right side duration volume',
        description: 'Sign in to track pumping duration and milk volume for each side. Your pumping sessions stay private in your account. Log pumped milk bottles separately on your baby’s timeline so caregivers can see how much your baby drank.',
        link: ['See what caregivers can view', '#private-pumping'],
      },
      {
        key: 'sleepHistory', id: 'sleep-tracking', title: 'Sleep tracking and nap timers',
        aliases: 'interrupted nap interruptions last wake woke up asleep newborn overnight',
        description: 'Start and stop a sleep timer for naps and nighttime sleep from birth. Check when your baby last woke up and how long they slept. If they wake briefly and settle again, Nubo can keep both stretches together and show the break.',
        link: ['Explore sleep and naps', '#sleep'],
      },
      {
        key: 'logging', id: 'diaper-tracking', title: 'Diaper tracking', aliases: 'poop pee stool nappy nappies last change',
        description: 'Check the time of the last diaper change in Quick Actions. Log dry, wet, dirty or mixed diapers. Choose mixed when a diaper is both wet and dirty. Record diaper rash separately as a symptom.',
        link: ['See symptom tracking', '#symptoms'],
      },
      {
        key: 'logging', id: 'daily-activities', title: 'Daily routines and activity tracking',
        aliases: 'tummy time playtime bath reading walk activity log',
        description: 'Log everyday activities like tummy time, a walk in the park, playtime, a bath or reading together. Add notes about a favorite book or game.',
      },
      {
        key: 'logging', id: 'observations', title: 'Text notes and voice observations',
        aliases: 'notes journal diary voice note free text memo observations',
        description: 'Save a voice or text note for details that don’t fit a routine log, like “She wouldn’t drink her milk this morning and seemed to have less energy than usual.”',
        link: ['See automatic note titles and tags', '#observation-tags'],
      },
      {
        key: 'phoneHand', id: 'one-handed-logging', title: 'Phone Hand: One-handed logging and customizable shortcuts',
        aliases: 'phone hand left handed right handed quick actions layout',
        link: ['Arrange shortcuts for one hand', '/blog/product/phone-hand-mode-one-handed/'],
      },
      {
        key: 'offline', id: 'offline-logging', title: 'Offline logging without an account',
        aliases: 'no wifi internet connection airplane local account free no login sign in anonymous',
        description: 'Quick Log, English voice logging and the nursing and sleep timers work offline without an account. Sign in for caregiver sharing or private pumping. Shared entries sync when the phones reconnect.',
        link: ['Check your backup after reconnecting', '/faq/#backup-status'],
      },
      {
        key: 'logging', id: 'profiles', title: 'Multiple children, twins and siblings',
        aliases: 'multiple babies child profiles concurrent timers independent timelines',
        description: 'Give each child a separate timeline. Switch profiles to start a second nap timer while the first one keeps running.',
      },
      {
        key: 'reminders', id: 'reminders', title: 'Scheduled reminders and notifications',
        aliases: 'manual reminder alarm fixed time task schedule alert',
        description: productFacts.reminders.benefit + ' ' + productFacts.reminders.caveat,
      },
      {
        key: 'autoReminders', id: 'auto-reminders', title: 'Auto Reminders: Activity-triggered reminders',
        aliases: 'next feed time feed reminder relative interval last event automatic smart reminder',
        intro: 'Nubo shows when your baby last ate. You choose the timing of the next feed.',
        description: productFacts.autoReminders.benefit + ' ' + productFacts.autoReminders.caveat,
      },
    ],
  },
  {
    id: 'nubo-intelligence', title: productFacts.intelligence.name, thumbnail: '/images/editorial/why-life-signature-224.webp',
    entries: [
      {
        key: 'intelligence', id: 'ai-assisted-tracking', title: privateIntelligence,
        aliases: 'Nubo Intelligence AI logging smart tracking artificial intelligence on device smart insights pattern recognition',
        intro: 'How much formula did your baby drink in the last 24 hours? Ask Nubo adds up the formula you logged, even in mixed bottles, right on your phone. Your question and the answer stay there too.',
        split: {
          Free: `Ask Nubo (beta) and English voice logging work offline. You can edit suggested bottle amounts before saving. The app also includes Smart Sessions, automatic titles and tags for observations, and growth projections.${hasForecasts ? ` ${forecastOffer}` : ''}${hasMondayNoticed ? ' Nubo Noticed highlights changes in your baby’s routine on Mondays.' : ''}`,
          Plus: 'See available Nubo Noticed observations any day of the week.',
        },
        link: ['What stays on your phone?', '/privacy/#private-intelligence'],
      },
      {
        key: 'photoLogging', id: 'photo-logging', tagline: 'Nubo Plus · Cloud-connected intelligence',
        aliases: photoAliases,
        intro: 'Came home with a daycare sheet? Read it aloud or scan it. You decide. Free voice logging lets you read several entries aloud in English. Your phone processes your words, even offline.',
        description: `${productFacts.photoLogging.benefit} ${productFacts.photoLogging.caveat}`,
        link: ['How photo logging protects your privacy', '/privacy/#photo-logging'],
        relatedLink: ['Try voice logging', '#voice'],
      },
      {
        key: 'smartSessions', id: 'smart-sessions', title: 'Smart Sessions: Grouping related logs',
        aliases: 'session grouping group events merge logs combine entries interrupted nap sleep breaks pauses fragmented sleep',
        description: productFacts.smartSessions.benefit + ' ' + productFacts.smartSessions.caveat,
      },
      {
        key: 'bottleSuggestions', id: 'bottle-suggestions', title: 'Smart bottle amount suggestions',
        aliases: 'bottle amount prediction feed volume prediction smart defaults editable AI predictive input',
        description: productFacts.bottleSuggestions.benefit + ' ' + productFacts.bottleSuggestions.caveat,
      },
      {
        key: 'observationTags', id: 'observation-tags',
        aliases: 'automatic note title tags AI journal notes on device organization categorization',
        description: productFacts.observationTags.benefit + ' ' + productFacts.observationTags.caveat,
      },
    ],
  },
  {
    id: 'health', title: 'Health and first foods', thumbnail: '/images/feed/medicine-400.webp',
    entries: [
      { key: 'temperature', id: 'temperature', title: 'Temperature and fever log', aliases: 'thermometer readings celsius fahrenheit', description: productFacts.temperature.benefit + ' ' + productFacts.temperature.caveat },
      {
        key: 'logging', id: 'medicine', title: 'Medicine and medication tracking',
        aliases: 'medication medicine dose dosage last dose medicines administration',
        description: 'Log the medicine name, dose and time you gave it. Other caregivers can check the last dose on the shared timeline.',
      },
      { key: 'symptoms', id: 'symptoms', title: 'Symptom tracking and severity', aliases: 'symptom diary illness fever rash health', description: productFacts.symptoms.benefit + ' ' + productFacts.symptoms.caveat },
      {
        key: 'allergenLog', id: 'allergens', title: 'Solid food and allergen tracker',
        aliases: 'solids first foods food diary allergy exposure weaning reactions food reaction allergen journal',
        link: ['See a sample food journal entry', '/blog/feeding/baby-allergen-introduction-tracker/#a-food-journal-that-helps-at-the-next-visit'],
      },
      {
        key: 'safeStart', id: 'food-introduction-planner', title: 'Allergen SafeStart: Guided allergen introduction and tolerance tracking',
        aliases: 'first foods food introduction schedule intervals allergens allergy planner early exposure tolerance confidence scores smart wait windows re exposure reminders serving ideas',
        description: productFacts.safeStart.benefit + ' ' + productFacts.safeStart.caveat,
        link: ['Explore the allergen introduction guide', '/blog/feeding/baby-allergen-introduction-tracker/'],
      },
      {
        key: 'vaccines', id: 'vaccines', title: 'Vaccine and immunization record', aliases: 'shots immunizations vaccinations doctor pediatrician vaccine log pediatric international catalog',
        description: productFacts.vaccines.benefit + ' ' + productFacts.vaccines.caveat,
        link: ['Keep a vaccine log', '/blog/product/vaccine-tracker-immunization-record/'],
      },
    ],
  },
  {
    id: 'sleep', title: 'Sleep and naps', thumbnail: '/images/editorial/shushing-moon-224.webp',
    entries: [
      {
        key: 'sleepHistory', id: 'wake-windows', title: 'Wake window tracking and sleep history',
        aliases: 'wake windows time awake last wake nap duration sleep tracker history',
        description: 'See the latest recorded wake-up time and look back at how long your baby was awake between logged sleeps. The wake windows come from your baby’s sleep history.',
      },
      {
        key: 'forecasts', id: 'sleep-forecasts', title: 'Sleep Forecasts: Personalized nap and bedtime predictions',
        aliases: 'sleep prediction nap prediction bedtime prediction nap predictor bedtime predictor forecast predictive sleep timing next sleep wind down prompts wake window estimate smart sleep',
        intro: productFacts.forecasts.caveat,
        description: `${productFacts.forecasts.benefit} ${forecastUpdate} You can pause or hide forecasts whenever you like.`,
        link: ['How Sleep Forecasts work', links.sleepGuide],
      },
      {
        key: 'rhythm', id: 'sleep-rhythm', title: 'Sleep rhythm and patterns chart',
        aliases: 'sleep visualization sleep graph nap chart sleep schedule history 24 hour rhythm',
        split: { Free: 'Choose sleep in Journal to compare the timing of naps and nighttime sleep across days.' },
        link: ['Compare other activities in Daily Rhythm', '#daily-rhythm'],
      },
      {
        key: 'sleepSounds', id: 'sleep-sounds', title: 'Sleep Sounds: Bedtime sounds and noise mixer',
        aliases: 'soothing sound shush shushing pink noise sleep audio',
        description: 'Play Gentle Shush on its own or mix it with another bedtime sound, like Pink Noise.',
      },
    ],
  },
  {
    id: 'share', title: 'Caregivers', thumbnail: '/images/editorial/handoff-224.webp',
    entries: [
      {
        key: 'sync', id: 'family-sharing', title: 'Family sharing with unlimited caregivers',
        aliases: 'partner sync shared baby log family sync household multiple caregiver grandma grandpa nanny sitter cross platform',
        description: 'Invite unlimited caregivers on iPhone and Android. Everyone you’ve approved can see and add entries on the same baby’s timeline.',
        link: ['Invite a caregiver', '/caregivers/#invite'],
      },
      {
        key: 'sync', id: 'caregiver-accounts', title: 'Separate caregiver accounts and invitations',
        aliases: 'independent logins shared password invite QR code caregiver management partner account grandma grandpa nanny',
        description: 'Each caregiver signs in separately, scans the invitation QR code and joins after the profile owner approves the request.',
        link: ['How caregivers join', '/caregivers/#invite'],
      },
      {
        key: 'caregiverAttribution', id: 'caregiver-log-attribution', aliases: attributionAliases,
        link: ['Who last updated the bottle entry?', '/caregivers/#caregiver-log-attribution'],
      },
      {
        key: 'sync', id: 'shared-timers', title: 'Shared cross-device timers',
        aliases: 'shared timeline and timers timer sync synchronization Android iPhone start stop nap nursing grandma grandpa nanny sitter',
        description: 'Start a nap timer on your iPhone and let a grandparent stop it on their Android phone. The timer and resulting sleep entry are part of your shared log.',
      },
      {
        key: 'temporaryCaregiverAccess', id: 'temporary-caregiver-access', title: 'Temporary Caregiver Access: Time-limited access for babysitters',
        aliases: 'grandma grandpa nanny sitter babysitter timed invite expiring access guest time limited access handoff',
        description: productFacts.temporaryCaregiverAccess.benefit + ' ' + productFacts.temporaryCaregiverAccess.caveat,
      },
      {
        key: 'caregiverHistory', id: 'caregiver-logging-limited-history', aliases: caregiverHistoryAliases,
        link: ['Choose what your sitter can see', '/caregivers/#temporary-caregiver-access'],
      },
      {
        key: 'sync', id: 'caregiver-permissions', title: 'Caregiver access management',
        aliases: 'permission roles remove revoke caregiver edit delete shared record privacy',
        description: 'The profile owner can remove a caregiver. Once the change syncs, Nubo clears the shared log from that caregiver’s app and stops sending updates. They can keep screenshots and files saved elsewhere.',
        link: ['See what caregivers can view', '/privacy/#sharing'],
      },
      {
        key: 'handoff', id: 'caregiver-handoff', title: 'Care Recap: Caregiver handoff and recent care summary',
        aliases: 'grandma grandpa nanny sitter last feed bottle overnight shift catch up latest activity automatic recap what’s new longest sleep stretch wet dirty diapers caregiver messages',
        split: {
          Free: 'Taking over? See when your baby last ate, how many diapers were changed and how long your baby slept, including their longest stretch. Nubo picks a view based on your last visit. Switch between Overnight, Today and What’s new. Care Recap can open automatically when you return. Read handoff notes in Caregiver Messages.',
        },
        link: ['See how Care Recap works', '/blog/caregiver/care-recap-caregiver-handoff/'],
      },
      {
        key: 'messages', id: 'handoff', title: 'Caregiver Messages: In-app caregiver messaging',
        aliases: 'messages handoff shift notes family communication caregiver updates',
        intro: 'Leave a hand-off note for the next person, like “She’s been falling asleep more easily if we read first.” Messages go to everyone on the baby’s profile.',
        split: {
          Free: 'Every caregiver can read messages from other caregivers. The messages are auto-deleted after seven days.',
          Plus: 'Approved caregivers can send messages when the profile owner has Plus.',
        },
      },
      {
        key: 'careVault', id: 'care-vault', title: 'Care Vault: Care instructions and emergency contacts',
        aliases: 'care details medical reference sitter instructions care plan information vault shared contacts',
        intro: 'Save emergency contacts, doctor details, pharmacy details, insurance information and other care instructions for your baby in a secure vault.',
        split: {
          Free: 'Have access to view the care instructions and emergency contacts shared with you.',
          Plus: 'Only the profile owner can add or edit details and choose who can view them.',
        },
        link: ['Plan a caregiver handoff', '/blog/caregiver/grandma-baby-handoff-checklist/'],
      },
      {
        key: 'plusSharing', id: 'shared-plus', title: 'Nubo Plus: One shared family subscription',
        aliases: 'family plan family billing group subscription caregiver premium sharing',
        description: 'One verified active Plus subscription covers everyone approved for the same baby across iPhone and Android. The purchaser manages billing.',
        link: ['Who can use your subscription', links.familyPlus],
      },
    ],
  },
  {
    id: 'privacy', title: 'Privacy and sharing', thumbnail: '/images/editorial/pump-sides-224.webp',
    entries: [
      {
        key: 'pumping', id: 'private-pumping', title: 'Private pumping records', aliases: 'breast milk breastmilk pump pumping privacy separate personal record',
        description: `${productFacts.pumping.benefit} ${productFacts.pumping.caveat} `,
        link: ['How private pumping works', '/exclusive-pumping/'],
      },
      {
        key: 'nursing', id: 'nursing-privacy', title: 'Nursing privacy',
        aliases: 'private nursing breastfeeding privacy side split nursing details hide per side access control',
        description: 'The profile owner decides whether a caregiver can see the full details of a nursing session or only the summary with total time. For example, you can only show a sitter the total time, but share the full details to a lactation consultant.',
        link: ['Choose each caregiver’s view', links.nursing],
      },
      {
        key: 'caregiverListPrivacy', id: 'caregiver-list-privacy',
        aliases: 'caregiver roster family team membership visibility who has access primary caregiver secondary caregiver private invitation list babysitter grandparent',
        link: ['What caregivers can see', '/privacy/#caregiver-list-privacy'],
      },
      {
        key: 'logging', id: 'baby-data', title: 'Local data storage',
        aliases: 'private logs privacy local first on device storage account free',
        description: 'Your phone saves your baby’s logs, even offline. Caregiver sync shares updates. Free personal encrypted backups save a separate copy to your connected iCloud or Google Drive account. Check Last Backup in Settings → Backup & Restore.',
        link: ['What can I recover if I lose my phone?', '/faq/#lost-phone'],
      },
      {
        key: 'sync', id: 'encrypted-caregiver-sharing', title: 'Encrypted caregiver sharing',
        aliases: 'privacy data encryption encrypted sync secure shared records family caregivers',
        description: 'Your phone encrypts shared entries before sending them to approved caregivers. Nubo automatically checks for missed updates to keep your shared log in sync.',
        link: ['Read the privacy policy', '/privacy-policy/'],
      },
      {
        key: 'logging', id: 'ad-free', title: 'No ads',
        aliases: 'ad-free tracking no advertising data sales privacy',
        description: 'Use the free app without ads. Nubo never sells or rents your baby’s data.',
        link: ['See how Nubo handles data', '/privacy/'],
      },
      {
        key: 'logging', id: 'ai-training', title: 'No AI training on your data',
        aliases: 'artificial intelligence machine learning model training baby data privacy voice notes',
        description: aiTrainingPolicy,
        link: ['Read the AI training policy', '/privacy-policy/#ai-training'],
      },
    ],
  },
  {
    id: 'growth', title: 'Growth and milestones', thumbnail: '/images/feed/advanced-400.webp',
    entries: [
      {
        key: 'growth', id: 'growth-measurements', title: 'Growth tracker for weight, length and head circumference',
        aliases: 'height weight length head size measurement checkup doctor pediatrician',
        description: 'Record your baby’s weight, length and head circumference from each checkup, with the date of the measurement.',
      },
      {
        key: 'growth', id: 'who-growth-charts', title: 'WHO growth percentile charts',
        aliases: 'growth percentiles growth curves weight length head charts World Health Organization',
        description: 'Plot your child’s growth measurements against the age-based percentile reference standards provided by WHO. See your child’s growth trajectory over time.',
      },
      {
        key: 'growth', id: 'fenton-growth-charts', title: 'Fenton growth charts for premature babies', aliases: 'preemie premature preterm doctor pediatrician growth charts percentiles',
        description: 'Use Fenton preterm growth charts to follow growth measurements for a baby born early.',
        link: ['Read about Fenton charts', '/blog/product/fenton-preemie-growth-charts/'],
      },
      {
        key: 'growthProjections', id: 'growth-projections', title: 'Growth projections: Estimated growth between checkups',
        aliases: 'growth forecast projected weight length height head circumference percentile prediction estimate',
        description: productFacts.growthProjections.benefit + ' ' + productFacts.growthProjections.caveat,
        link: ['See how growth estimates work', links.intelligenceGuide],
      },
      {
        key: 'advancedGrowth', id: 'advanced-growth', title: 'Advanced growth metrics and Z-scores',
        aliases: 'weight for length z scores anthropometric growth statistics',
        description: 'View Z-scores for your child’s age and measurements to clearly visualize their growth relative to standard reference populations.',
      },
      {
        key: 'milestones', id: 'milestones', title: 'Developmental milestones and age-based checklists',
        aliases: 'development tracker firsts CDC milestone milestones physical cognitive language social',
        description: 'Track the developmental milestones for ages 2 months to 5 years recommended by CDC. Four rings show your child’s progress across physical, cognitive, language and social skills. Talk to your pediatrician according to the Act Early guidelines.',
        link: ['Explore the CDC milestone checklists', 'https://www.cdc.gov/act-early/index.html'],
      },
      {
        key: 'newbornGuidance', id: 'newborn-guidance', title: 'What To Expect: Newborn guidance by age',
        aliases: 'newborn development guidance age specific baby guides educational feeding sleep diapers daily totals comparison',
        description: productFacts.newbornGuidance.benefit + ' ' + productFacts.newbornGuidance.caveat,
        link: ['See a sample comparison', '/blog/product/what-to-expect-age-specific-guidance/'],
      },
    ],
  },
  {
    id: 'journal', title: 'Journal and trends', thumbnail: '/images/feed/journal-400.webp',
    entries: [
      {
        key: 'charts', id: 'charts-and-averages', title: 'Trend Charts: Daily totals and activity trends', aliases: 'activity charts statistics analytics trends graphs daily totals history quantity',
        description: 'Review daily totals for feeds, sleep, diaper changes and other logged activities. See how recorded amounts, durations and counts change over time. Choose sleep to compare nap times and wake windows.',
      },
      {
        key: 'smartAverages', id: 'smart-averages', title: 'Smart Averages: Typical ranges for daily recorded amounts',
        aliases: 'smart average typical range average daily intake missing days robust average statistics',
        description: productFacts.smartAverages.benefit + ' ' + productFacts.smartAverages.caveat,
        link: ['How Nubo counts missing days', '/blog/product/smart-averages-baby-tracking/'],
      },
      {
        key: 'rhythm', id: 'daily-rhythm', title: 'Daily Rhythm: Single activity timeline',
        aliases: 'activity rhythm 24 hour time of day chart daily pattern graph sleep feeds',
        split: { Free: 'Chart any activity on its own timelineto quickly spot any variation.  Save or share the report.' },
      },
      {
        key: 'rhythm', id: 'combined-daily-rhythm', title: 'Daily Rhythm: Multi-activity timeline',
        aliases: 'overlay multiple activities combined timeline cross category patterns sleep feeds diapers',
        split: { Plus: 'See sleep, feeds, diaper changes and other activities together on shared timeline to plan your day better. Save or share the combined report.' },
      },
      {
        key: 'noticed', id: 'noticed-all-week', title: 'Nubo Noticed: Personalized routine insights',
        aliases: 'Nubo Noticed automated insights trends pattern change analytics personalized insights',
        description: 'Whenever Nubo notices changes in your baby’s routines it alerts you with detailed charts and insights.',
      },
      {
        key: 'noticedMonday', id: 'noticed-mondays', title: 'Nubo Noticed: Personalized routine insights on Mondays',
        aliases: 'Nubo Noticed automated insights trends weekly comparison pattern change analytics personalized insights',
        description: 'On Mondays, Nubo Noticed is available for free to all users. Everyone can review recent changes in their baby’s routines.',
      },
      {
        key: 'doctor-reports', id: 'doctor-reports', title: 'Doctor reports: Share Journal summaries and timeline charts',
        aliases: 'summary summaries reports doctor pediatrician checkup medical appointment doula lactation consultant clinician visual report image PNG chart export',
        description: productFacts['doctor-reports'].benefit,
      },
      {
        key: 'imprints', id: 'imprints', title: 'Nubo Imprints: Keepsake art from baby logs',
        aliases: 'Nubo Imprints keepsake memories artwork printable baby memorabilia PNG image gift',
        description: productFacts.imprints.benefit + ' ' + productFacts.imprints.caveat,
        link: ['See the Imprints gallery', '/imprints/'],
      },
      {
        key: 'imprintsCustom', id: 'imprints-custom', title: 'Nubo Imprints: Customized keepsake art and print-ready PDF',
        aliases: 'Nubo Imprints custom artwork print export pdf dates personalization keepsakes memories',
        description: 'Choose custom dates, personalize supported artwork and export print-ready PDFs.',
      },
    ],
  },
  {
    id: 'devices', title: 'Devices and display', thumbnail: '/images/editorial/watch-grip-224.webp',
    entries: [
      {
        key: 'watch', id: 'watch', title: 'Apple Watch baby tracking and logging',
        aliases: 'smartwatch watchOS wrist tracker wearable watch app',
        description: 'Check the last feed or log feeds, sleep, diapers and activities from your wrist. Requires watchOS 11 or later and a paired iPhone running iOS 18 or later.',
      },
      {
        key: 'widgets', id: 'home-screen-widgets', title: 'Home Screen widgets',
        aliases: 'widget glance recent care home screen shortcut',
        description: productFacts.widgets.benefit,
      },
      {
        key: 'liveActivities', id: 'live-activity-title', title: 'iPhone Lock Screen Live Activities',
        aliases: 'live activity lock screen lockscreen running timers last feed diaper caregiver updates',
        description: 'Follow active timers, recent feeds, diaper changes and sleep forecasts on the Lock Screen, including caregiver updates. Enable Live Activities on a compatible iPhone.',
        link: ['Set up Live Activities', '/blog/caregiver/baby-care-at-a-glance-shared-live-activity/'],
      },
      { key: 'darkMode', id: 'dark-mode', title: 'Dark mode for nighttime logging', aliases: 'night mode dark appearance display night feeds', description: 'The app uses a darker theme for nighttime logging. Explicitly turn on the dark mode or let it follow your system settings.' },
      {
        key: 'midnightEmber', id: 'midnight-ember', title: 'Midnight Ember: Scheduled red night mode',
        aliases: 'red screen red display night theme schedule nighttime dark mode',
        link: ['Explore Midnight Ember', '/blog/product/midnight-ember-night-mode/'],
      },
      { key: 'colorfulMode', id: 'colorful-mode', title: 'Colorful mode: Color-coded activities', aliases: 'color colour themes custom appearance event colors visual', description: productFacts.colorfulMode.benefit + ' ' + productFacts.colorfulMode.caveat },
      {
        key: 'alexa', id: 'alexa-skill', title: 'Alexa voice commands and logging',
        aliases: 'Amazon Alexa skill smart speaker hands free voice assistant voice control',
        description: `Log a feed or ask when your baby last ate. ${productFacts.alexa.benefit} ${productFacts.alexa.caveat}`,
        link: ['Set up Alexa', '/alexa/'],
      },
      {
        key: 'remote', id: 'nubo-remote', title: 'Nubo Remote: Physical Bluetooth button tracker',
        aliases: 'device hardware screen free physical buttons wearable one tap tracker bluetooth baby tracker',
        description: 'Press a dedicated button to log a nap, bottle or diaper. The optional Remote records events offline and syncs over Bluetooth with a nearby paired phone. Plus is included for the life of the Remote when each phone connects at least once every 30 days.',
        link: ['How Nubo Remote works', '/device/'],
      },
    ],
  },
  {
    id: 'switch', title: 'Imports, exports and backups', thumbnail: '/images/feed/backup-return-400.webp',
    entries: [
      {
        key: 'naraImport', id: 'nara-import', aliases: 'switch switching migrate migration transfer history data import', description: 'Preview dates, new entries and duplicates before saving. Sign in to include private pumping records.',
        link: ['How to import from Nara Baby', `${links.nara}#import-from-nara-baby`],
      },
      {
        key: 'huckleberryImport', id: 'huckleberry-import', aliases: 'switch switching migrate migration transfer history data import', description: 'Review supported records before importing. Nubo uses your phone’s current time zone, so check times around travel.',
        link: ['How to import from Huckleberry', `${links.huckleberry}#import-from-huckleberry`],
      },
      {
        key: 'nuboImport', id: 'nubo-import',
        aliases: 'switch switching migrate migration transfer history data import move moving from iOS to Android new phone',
        description: `${productFacts.nuboImport.benefit} ${productFacts.nuboImport.caveat}`,
        link: ['How to move logs or rejoin as a caregiver', '/faq/#iphone-to-android'],
      },
      {
        key: 'backup', id: 'cloud-backup',
        aliases: 'restore from iCloud Google Drive data storage own cloud backup file recover change phone automatic manual status health lost lose my phone backed up',
        description: `${productFacts.backup.benefit} ${productFacts.backup.caveat}`,
        link: ['Check your backup or restore your logs', '/faq/#backup-status'],
      },
      { key: 'csvExport', id: 'csv-export', title: 'CSV data export', aliases: 'spreadsheet download data logs records Excel portability', description: 'Export baby logs as a CSV file you can open in a spreadsheet. Review the entries before sharing a copy.' },
    ],
  },
];

const phoneNames: Record<Platform, string> = { ios: 'iPhone', android: 'Android' };

function currentEntries(entries: Entry[]) {
  return entries.flatMap(entry => {
    const platforms = platformsFor(entry.key);
    if (!platforms.length) return [];
    const fact = productFacts[entry.key];
    const benefits = entry.split ?? { [fact.access]: entry.description ?? fact.benefit };
    return [{
      ...entry,
      links: [entry.link, entry.relatedLink].filter((link): link is [string, string] => link !== undefined),
      title: entry.title ?? fact.name,
      benefits: Object.entries(benefits),
      platforms,
      availability: platforms.map(phone => phoneNames[phone]).join(' and ') + (platforms.length === 1 ? ' only' : ''),
    }];
  });
}

const currentTopics = topics.map(topic => ({
  ...topic,
  entries: currentEntries(topic.entries),
})).filter(topic => topic.entries.length);

// Planned integrations participate in search and phone filters without a plan or release claim.
type CurrentEntry = (typeof currentTopics)[number]['entries'][number];
type UpcomingEntry = Omit<CurrentEntry, 'key'> & { key: 'siri' | 'wearOs' };
function upcoming(key: UpcomingEntry['key'], id: string, title: string, phone: Platform, intro: string, aliases: string): UpcomingEntry {
  return { key, id, title, intro, aliases, platforms: [phone], availability: `Planned for ${phoneNames[phone]}`, benefits: [], links: [] };
}

export const directory = [
  ...currentTopics,
  {
    id: 'upcoming', title: 'Beta & upcoming', thumbnail: '/images/editorial/voice-mic-224.webp',
    entries: [
      ...currentEntries([{
        key: 'askNubo', id: 'ask-nubo',
        tagline: `Your private AI baby assistant · ${productFacts.askNubo.caveat}`,
        aliases: 'conversational AI baby tracker ask questions chat baby history on-device offline comparisons averages totals',
        intro: 'Ask about your baby’s sleep, feeds, growth or daily routines in your own words. Nubo compares the entries you’ve logged and does the math for you.',
        questions: [
          {
            question: 'Has she slept more so far today than she had by this time yesterday?',
            answer: 'Yes, 1 hr 12 min more. You logged 6 hr 35 min of sleep so far today and 5 hr 23 min by this time yesterday.',
          },
          { question: 'How much formula has she had in the last 24 hours? Count the mixed bottles too.' },
          { question: 'When she wakes up, how long does it take her to fall back asleep on average?' },
          { question: 'How long have I nursed on the left side over the past week?' },
          { question: 'How much has her weight changed since a week ago?' },
          { question: 'How much time has she spent outside in the last seven days?' },
        ],
        link: ['How Nubo protects your privacy', '/privacy/#ask-nubo'],
      }]),
      upcoming('siri', 'siri', 'Siri voice commands', 'ios',
        'Ask Siri to log a feed in Nubo while your hands are full.', 'Siri integration voice assistant Apple Shortcuts'),
      upcoming('wearOs', 'wear-os', 'Wear OS smartwatch logging', 'android',
        'Start a nap timer from your watch while your baby settles in your arms.', 'Android watch wearable smartwatch'),
    ],
  },
];
