import { media, type DiscoveryImage } from './discoveryMedia';
import { forecastsQualifier, hasForecasts, onDevice } from './productFacts';

// Panels appear in order. Captures keep their original alt text.
// Illustrated panels use fictional entries.
type Panel =
  | { kind: 'screen'; label: string; image: DiscoveryImage }
  | { kind: 'entry'; label: string; icon: 'bottle' | 'pee' | 'sleep'; time: string; amount?: string }
  | { kind: 'remote-bottle' }
  | { kind: 'nap'; label: string; phone: 'iphone' | 'android' }
  | { kind: 'nursing' }
  | { kind: 'live-activities' }
  | { kind: 'widget-gallery' }
  | { kind: 'messages' }
  | { kind: 'vault' }
  | { kind: 'watch' }
  | { kind: 'appearance' }
  | { kind: 'sounds' }
  | { kind: 'milestones' }
  | { kind: 'rhythm' }
  | { kind: 'growth' }
  | { kind: 'checklist'; items: string[] }
  | { kind: 'imprints' }
  | { kind: 'pumping'; label: string; sessions: { start: number; minutes: number; left: number; right: number }[] }
  | { kind: 'feeds'; label: string; bottles: { start: number; ounces: number }[] }
  | { kind: 'example'; label: string; rows: Row[] }
  | { kind: 'formula' };

type Row = [name: string, value: string, note?: string];
export interface HomeDemo {
  title: string;
  panels: Panel[];
}

const demo = (title: string, ...panels: Panel[]): HomeDemo => ({ title, panels });
const screen = (image: DiscoveryImage, label = ''): Panel => ({ kind: 'screen', label, image });
const example = (label: string, ...rows: Row[]): Panel => ({ kind: 'example', label, rows });
const nap = screen(media['sleep-history'], 'Last nap');
const bottle = screen(media['handoff-owner']);
const profiles = (second: Row) => demo('Switch profiles',
  example('Mia', ['Sleep', '12 min', 'Timer running']), example('Leo', second));

export const homeDemos = {
  yawn: hasForecasts
    ? demo('From one nap to the next', nap, screen(media['sleep-window'], 'After the 9:55 AM wake-up'))
    : demo('A 41-minute nap', nap),
  'voice-newborn': demo('“Ella had three ounces of formula at 2... 10 minutes later she had a wet diaper.”',
    { kind: 'entry', label: 'Formula', icon: 'bottle', time: '2:00', amount: '3 oz' },
    { kind: 'entry', label: 'Wet diaper', icon: 'pee', time: '2:10' }),
  'why-life-signature': demo('What Nubo can pick up from your logs', { kind: 'checklist', items: [
    ...(hasForecasts ? [`Sleep forecasting${onDevice(forecastsQualifier)} based on past naps and nights.`] : []),
    'On-device voice logging, even offline.',
    'Feed volume predictions as you enter a bottle.',
    'Growth projections from your baby’s last measurement to today.',
    'Nubo Noticed can compare this week’s bottle totals with last week’s.',
  ] }),
  'pump-sides': demo('Two separate records',
    { kind: 'pumping', label: 'Only you', sessions: [
      { start: 15 * 60 + 50, minutes: 15, left: 1.8, right: 2 },
      { start: 11 * 60 + 50, minutes: 30, left: 2.5, right: 3 },
    ] },
    { kind: 'feeds', label: 'Shared with caregivers', bottles: [
      { start: 13 * 60 + 30, ounces: 1 },
      { start: 11 * 60 + 45, ounces: 2.25 },
      { start: 7 * 60 + 30, ounces: 2 },
    ] }),
  handoff: demo('One nap, two phones',
    { kind: 'nap', label: 'You start the timer on iPhone', phone: 'iphone' },
    { kind: 'nap', label: 'Grandma stops it on Android', phone: 'android' }),
  'sleep-mandala': demo('', { kind: 'imprints' }),
  'voice-review': demo('', { kind: 'formula' }),
  'nursing-clock': demo('Finished on the right', { kind: 'nursing' }),
  watch: demo('Log from your wrist.', { kind: 'watch' }),
  'offline-flight': demo('Saved on your phone.',
    { kind: 'entry', label: 'Formula', icon: 'bottle', time: '8:45 AM', amount: '3 oz' },
    { kind: 'entry', label: 'Wet diaper', icon: 'pee', time: '9:02 AM' },
    { kind: 'entry', label: 'Sleep', icon: 'sleep', time: '9:14 AM – 9:55 AM', amount: '41m' }),
  'ember-night': demo('Same logs, different light.', { kind: 'appearance' }),
  diapers: demo('Yesterday’s diaper log', example('Logged by you, Dad and Grandma',
    ['Wet', '7 diapers'], ['Dirty', '3 diapers'])),
  'twins-pair': profiles(['Sleep', 'Awake', 'Last nap ended at 9:55 AM']),
  'food-face': demo('The first spoonful', example('Food journal', ['Sweet potato', 'Dec 6', '12:15 PM'], ['Observation', '', 'Wrinkled her nose, then reached for the spoon.'])),
  rhythm: demo('', { kind: 'rhythm' }),
  milestones: demo('Watch the rings close as your baby grows.', { kind: 'milestones' }),
  'growth-door': demo('', { kind: 'growth' }),
  'notice-look': demo('Daily bottle totals', example('Nubo Noticed', ['Last week', '20 oz', 'Daily average'], ['This week', '24 oz', 'Daily average'])),
  'alexa-hands': demo('“Alexa, tell Newborn Tracker that my child had three ounces of formula.”', bottle),
  'night-feed-hero': demo('', { kind: 'remote-bottle' }),
  'remote-nap': demo('Tap Sleep, then Awake', screen(media['remote-angle']), screen(media['sleep-history'], 'On your shared timeline after sync')),
  'plus-team': demo('One subscription for Mia’s caregivers',
    example('Mia’s profile after sync', ['Alex', 'Plus', 'Subscriber'], ['Sam', 'Plus', 'Approved caregiver'], ['Grandma', 'Plus', 'Approved caregiver'])),
  'privacy-hands': demo('', { kind: 'checklist', items: [
    'Your baby’s logs live on your phones. We don’t keep a copy on our servers.',
    'No Nubo account required to get started, even with Nubo Plus.',
    'No ads, even in the free app.',
    'We never sell or rent your baby’s data. Period.',
    'Optional backups are encrypted and stored in your own iCloud or Google Drive.',
    'When you share with caregivers, our servers may temporarily hold encrypted entries until they’re delivered to the people you approve.',
  ] }),

  nap: demo('Between naps', nap, example('Next nap starts at 11:55 AM', ['Time awake', '2 hr', '9:55 AM to 11:55 AM'])),
  onehand: demo('Move the bottle button', example('Quick Actions · Phone Hand', ['Right hand', 'Formula'], ['Left hand', 'Formula'])),
  'milk-stats': demo('Today’s bottles', example('Journal', ['7:15 AM', '3 oz'], ['10:30 AM', '4 oz'], ['Total', '7 oz'])),
  'widget-home': demo('', { kind: 'widget-gallery' }),
  'share-shift': demo('The same bottle', screen(media['handoff-owner'], 'Your iPhone'), screen(media['handoff-partner'], 'Your partner’s Android after sync')),
  'message-note': demo('', { kind: 'messages' }),
  noaccount: demo('First feed on this phone', screen(media['quick-formula-tapped'], 'Quick Actions'), bottle),
  'average-missing': demo('Six days with logs', example('Formula · This week', ['Wednesday', 'No logs', 'Skipped'], ['Thursday', '150 mL', 'Included'], ['Daily average', '550 mL', '3,300 mL over 6 days'])),
  'nursing-secret': demo('One feed, two views', screen(media['nursing-detail'], 'Full details'), screen(media['nursing-total'], 'Total only')),
  'shot-date': demo('A note from the visit', example('Vaccine log', ['Hepatitis B', 'Dec 6', 'Morning appointment'])),
  tummy: demo('One verse together', example('Tummy time', ['10:30 AM', '1 min', 'Smiled during the first verse of our song.'])),
  sounds: demo('', { kind: 'sounds' }),
  'live-glance': demo('Without unlocking your phone.', { kind: 'live-activities' }),
  backup: demo('Before switching phones', example('iCloud backup', ['Last backup', 'Today', '8:15 AM'])),
  // Day 7 in the apps’ What To Expect dataset: bf_day5_14 and diapers_day4_7.
  'voice-whisper': demo('At 7 days old', example('What To Expect',
    ['Nursing', '8–12 times a day', 'Feeds often come close together in the evening. This is called cluster feeding.'],
    ['Wet diapers', '6 or more a day', 'If you count fewer than six in 24 hours, call your baby’s doctor.'])),
  reminders: demo('Two hours after the feed', example('Formula · 2-hour reminder', ['Bottle logged', '10:10 AM'], ['Reminder', '12:10 PM'])),
  vault: demo('', { kind: 'vault' }),
  reading: demo('Three times before lunch', example('Reading', ['The Yellow Duck', '11:15 AM', 'Asked for the duck book again!'])),
  bath: demo('Last night’s bath', example('Shared timeline', ['Bath', '7:05 PM', 'Yesterday · Logged by Sam'])),
  'safe-wait': demo('First tastes', example('Allergen SafeStart', ['Yogurt', 'Dec 6'], ['Egg', 'Dec 13', '7 days later'])),
  'children-more': profiles(['Bath', '7:05 PM', 'Logged by Sam']),
  medicine: demo('Looking up a dose', example('Medicine log', ['Acetaminophen', '2:14 AM', 'December 6'])),
  'expect-grin': demo('Found those toes', example('Playtime', ['Peekaboo', '3:30 PM', 'Pulled off both socks and giggled.'])),
  colors: demo('Colorful mode', example('Quick Actions', ['Sleep', '41 min'], ['Formula', '3 oz'], ['Diaper', 'Wet'])),
  bag: demo('A little outing', example('Walk', ['4:20 PM', '10 min', 'Smiled at the neighbor’s dog by the mailbox.'])),
  advanced: demo('Growth views', example('Growth', ['Weight', '5 kg'], ['Length', '57 cm'], ['Chart', 'Weight for length'])),
  'voice-mic': demo('A saved voice entry', screen(media['voice-result'], 'Your words and the bottle amount')),
  preferences: demo('Sleep first, then bottles', example('Quick Actions', ['Sleep', '41 min'], ['Formula', '3 oz'], ['Diaper', 'Wet'])),
  journal: demo('For the next checkup', example('Journal · Notes', ['December 6', '2:14 AM', 'What should we write down about night feeds?'])),
  'backup-return': demo('', screen(media['nara-review'])),
  export: demo('A copy of the timeline', example('CSV export', ['Formula', '3 oz', '2:14 AM'], ['Diaper', 'Wet', '2:30 AM'])),
  'preview-days': demo('A 14-day Plus preview', example('Eligible profile', ['Day 1', 'Plus preview'], ['Day 15', 'Free tracking', 'No automatic subscription'])),
};
