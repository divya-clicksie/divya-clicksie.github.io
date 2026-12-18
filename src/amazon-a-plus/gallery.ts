import { buttonPanels } from './button-guide';
import { handoffLogs } from './care-moments';
import { care, remotePlus } from './content';
import { campaignImages, timelineIcons } from './visuals';

const careButtons = [
  ['Awake', 'Sleep'],
  ['Left nursing', 'Right nursing'],
  ['Formula', 'Pumped milk'],
  ['Dirty diaper', 'Wet diaper'],
] as const;

export const buttonGroups = [['Assist (+)', 'Pairing'], ...careButtons] as const;
export const listingButtons = [{ tab: 'Pairing', row: 15.7 }, ...buttonPanels].sort((a, b) => a.row - b.row);
const phoneAlerts = [
  { icon: 'heart', label: 'New posts', count: 12 },
  { icon: 'questions', label: 'Messages', count: 5 },
  { icon: 'mail', label: 'Emails', count: 24 },
] as const;
export const diaperComparison = [
  { label: 'Phone App', alerts: phoneAlerts, action: 'Unlock → Open → Log', outcome: 'A quick scroll?' },
  { label: 'Nubo Remote', action: 'Tap once', outcome: 'Back to sleep.' },
] as const;

interface ListingImage {
  id: string;
  name: string;
  title?: string;
  example?: string;
  exampleLabel?: string;
  exampleIcon?: string;
  image?: string;
  alt?: string;
  details?: readonly string[];
  direction: string;
}

const [feed, change] = handoffLogs;
export const travelFeatures = [
  { label: 'Months of battery life', icon: 'M4 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM23 10v4M6.5 10v4M11 10v4M15.5 10v4' },
  { label: 'Handles light splashes', icon: 'M10 2C8 6 3.5 10.5 3.5 15a6.5 6.5 0 0 0 13 0C16.5 10.5 12 6 10 2ZM7 15a3 3 0 0 0 3 3M19 2.5c-.8 1.5-2.5 3.5-2.5 5a2.5 2.5 0 0 0 5 0c0-1.5-1.7-3.5-2.5-5Z' },
  { label: 'Works offline anywhere', icon: 'M2 2l20 20M2 8a15 15 0 0 1 3.1-2M9 4.4A15 15 0 0 1 22 8M5 12a10 10 0 0 1 4.2-2.4M14.4 9.3A10 10 0 0 1 19 12M8.5 16a5 5 0 0 1 6.5-.4M12 20h.01' },
] as const;

export const listingImages: ListingImage[] = [
  {
    id: 'main', name: 'Nubo Remote',
    image: campaignImages.remoteFront, alt: 'Front view of Nubo Remote with all nine buttons visible.',
    direction: 'Use the full-resolution front photograph on pure white. Fill at least 85% of the long edge. Keep the turquoise rim intact and leave out text and props.',
  },
  {
    id: 'night-feed', name: 'One-handed night feed',
    title: 'Log a feed without your phone.',
    example: feed.time,
    image: campaignImages.nightFeedHero, alt: 'A finger presses the bottle button on Nubo Remote in the dim light of a nightstand.',
    direction: 'Use a moon and the time above the headline. Keep the fingertip and bottle button in view. Repeat the same time in the morning handoff.',
  },
  {
    id: 'comparison', name: 'Late-night distractions',
    title: diaperComparison.map(({ label }) => label).join(' vs '),
    details: diaperComparison.map(({ alerts, action, outcome }) => [
      ...(alerts ?? []).map(({ label, count }) => label + ' (' + count + ')'), action, outcome,
    ].join(' · ')),
    direction: 'Stack three unbranded notifications below ' + change.time + ' on the phone. Use illustrative unread counts for social posts, messages and email. Keep the alerts separate from the tracking app. Circle the wet diaper button on Nubo Remote and pair the return to sleep with a crescent moon.',
  },
  {
    id: 'handoff', name: 'The next caregiver',
    title: 'When was the last bottle?',
    image: care.image, alt: 'A father holds his baby at sunrise. The synced bottle entry is visible to the invited caregiver.',
    exampleLabel: 'Partner’s app after sync', exampleIcon: feed.icon, example: feed.time + ' · ' + feed.detail,
    direction: 'Place Nubo’s bottle icon beside the synced time and amount. Keep the sunrise and both faces visible above the entry. Check the example on an invited caregiver’s phone after Bluetooth sync and online sharing.',
  },
  {
    id: 'buttons', name: 'Daily care buttons',
    title: 'Real buttons for feeds, sleep, and diapers.',
    details: listingButtons.map(panel => panel.tab),
    direction: 'Use one label per row, aligned with the corresponding buttons. The A+ button guide covers the individual controls and bottle settings, including how three taps log 3 oz at 1 oz per tap.',
  },
  {
    id: 'plus-included', name: 'Plus access with Nubo Remote',
    title: remotePlus.title,
    details: [remotePlus.listingOffer],
    direction: 'Use the A+ app icon, home screen and Remote. Keep the focus on the included premium app features.',
  },
  {
    id: 'shared-care', name: 'Grandparents and nannies',
    title: 'Same buttons for every caregiver.',
    exampleIcon: timelineIcons.sleep, example: 'Nap. Siesta. Same button.',
    image: campaignImages.careHandoff, alt: 'Grandma cradles a sleeping baby beside the baby’s mother.',
    direction: 'Keep the family and the thumb pressing Sleep visible. Place a single Sleep icon beside “Nap. Siesta. Same button.” below the photo.',
  },
  {
    id: 'everyday-care', name: 'Nubo Remote on the go',
    title: 'One less thing to charge.',
    image: campaignImages.remoteDiaperBag, alt: 'A parent slips Nubo Remote into the front pocket of a teal diaper bag.',
    details: travelFeatures.map(feature => feature.label),
    direction: 'Set the bag and hands directly on warm honey beige. Keep the buttons and the open pocket visible. Use a battery, droplets and a crossed-out Wi-Fi symbol. The replaceable CR2032 battery lasts several months with typical use. Show light splashes only. Nubo Remote saves logs offline and syncs with a nearby paired phone over Bluetooth.',
  },
  {
    id: 'gift', name: 'Baby shower gift',
    title: 'The most useful gift for new parents?',
    example: 'The one they reach for at 3 a.m.',
    image: campaignImages.remoteGift, alt: 'An expectant parent opens a gift box with Nubo Remote inside.',
    direction: 'Frame the gift photo between the question and the 3 a.m. answer. Keep the Nubo Remote package visible. The outer box is a styling prop. Keep the installed battery and magnetic mount details in the listing bullets and A+ hardware section.',
  },
];

export const galleryVideo = {
  id: 'gallery',
  title: 'How Nubo Remote works',
  description: 'See what happens in the app when you tap the Remote, even if your phone is in another room.',
  assets: ['75-second gallery demo', 'Gallery video thumbnail'],
  amazonGuide: 'https://sell.amazon.com/blog/amazon-product-video',
};

export const remoteButtons = {
  formula: [33, 60.5],
  nursing: [33, 45],
  sleep: [64, 32.5],
  wet: [64, 77],
  dirty: [33, 77],
} as const;

export interface GalleryShot {
  start: number;
  end: number;
  name: string;
  caption: string;
  direction: string;
  extraCaption?: string;
  view?: 'buttons' | 'away' | 'handoff';
  press?: keyof typeof remoteButtons;
  screen?: { heading?: string; event?: string; detail?: string; action?: string };
}

export const galleryShots: GalleryShot[] = [
  {
    start: 0, end: 5, name: 'Phone locked',
    caption: 'Log a bottle with your phone locked.',
    view: 'handoff', press: 'formula',
    direction: 'Pair Phone A and leave the app running in the background with the screen locked. Keep both phones online. With one ounce per tap, press Formula three times beside Phone A. Keep Phone B in view.',
  },
  {
    start: 5, end: 11, name: 'Partner’s phone',
    caption: 'After sync, your partner sees the feed.',
    view: 'handoff', screen: { heading: 'Partner’s phone', event: 'Bottle feed', detail: '3 oz · 3:10 AM' },
    direction: 'Hold on the entry appearing on invited Phone B while Phone A stays locked. Film one take and label any cut for sync time. Use the actual capture time consistently.',
  },
  {
    start: 11, end: 18, name: 'Button guide',
    caption: 'Dedicated buttons for feeds, sleep, and diapers.',
    view: 'buttons',
    direction: 'Frame the Remote straight on with all nine controls visible. Add labels by row, top to bottom. Put Pairing beside Assist (+), then place the other labels next to the matching left or right button. Keep the labels clear of the icons and hold the completed guide on screen before cutting.',
  },
  {
    start: 18, end: 25, name: 'Bottle amount',
    caption: 'At 1 oz per press, three taps log 3 oz.',
    press: 'formula',
    screen: { event: 'Formula bottle', detail: '3 oz · 7:25 AM' },
    direction: 'Set the demo Remote’s bottle increment to 1 oz in the app before recording. Show the actual 1 oz setting briefly, then record three Formula presses and the resulting 3 oz feed in a single take. Capture the screen separately too so the amount remains readable. Pumped milk uses the same configured-volume workflow.',
  },
  {
    start: 25, end: 31, name: 'Nursing',
    caption: 'Tap either side to start. Double-tap that side to stop.',
    press: 'nursing',
    screen: { event: 'Left nursing', detail: 'Timer running' },
    direction: 'Press the left nursing button once. Keep the side and running timer visible on the phone, then double-press the same button to stop. Record both actions in the app. If the real timer spans a longer interval, use a clear cut between the two actions.',
  },
  {
    start: 31, end: 37, name: 'Sleep',
    caption: 'Tap Sleep to start. Tap Awake to stop.',
    press: 'sleep',
    screen: { event: 'Sleep', detail: 'Timer running' },
    direction: 'Show the Sleep button and the timer starting in the app. Cut to the Awake press and show the completed sleep entry. If you skip elapsed time between the two clips, make the edit clear.',
  },
  {
    start: 37, end: 43, name: 'Diapers',
    caption: 'Log a wet or dirty diaper with one tap.',
    press: 'wet',
    screen: { event: 'Wet diaper', detail: '7:40 AM' },
    direction: 'Press Wet once with both devices visible. Hold long enough to read the wet diaper entry. Let the wet and dirty icons share the frame before the next cut.',
  },
  {
    start: 43, end: 49, name: 'Phone away',
    caption: 'Phone out of range? The Remote saves the log.',
    press: 'dirty',
    view: 'away',
    direction: 'Take both demo phones out of Bluetooth range before the shot. Leave an empty space on the right where the phone normally sits. Press Dirty once and note the time of that actual press for the next shot.',
  },
  {
    start: 49, end: 56, name: 'Sync later',
    caption: 'Syncs by Bluetooth with the original log time.',
    extraCaption: 'Later',
    screen: { event: 'Dirty diaper', detail: '7:45 AM' },
    direction: 'Bring Phone A back into range and place it in the same position. Show the real pending entry arriving over Bluetooth. Zoom into the diaper entry and its original tap time. Use the “Later” card as the transition if you trim the wait.',
  },
  {
    start: 56, end: 62, name: 'Caregiver view',
    caption: 'Invited caregivers see the same entry.',
    screen: { heading: 'Caregiver’s timeline', event: 'Dirty diaper', detail: '7:45 AM' },
    direction: 'Once Phone A has synced over Bluetooth and is online, show Phone B on the invited caregiver’s view of the same baby. Frame both phones briefly, then punch in on Phone B. Match the type and time to the dirty diaper entry in the preceding shot.',
  },
  {
    start: 62, end: 67, name: 'Voice catch-up',
    caption: 'Catch up by voice in the free Nubo app.',
    extraCaption: '“She had 3 ounces of formula 20 minutes ago.”',
    screen: { heading: 'Nubo Intelligence', event: 'Voice logging', detail: 'Add an earlier event by voice' },
    direction: 'With the Remote still on the table, open in-app voice logging on Phone A. Say the line exactly as captioned. Capture clean speech and a direct screen recording. Use a new time so this reads as a separate, missed feed.',
  },
  {
    start: 67, end: 72, name: 'Review the log',
    caption: 'Review the entry before saving.',
    screen: { heading: 'Review voice entry', event: 'Formula bottle', detail: '3 oz · 20 minutes ago', action: 'Save' },
    direction: 'Punch into the actual review screen. Hold on the feed type, amount, and time. Tap the app’s save control after the review fields have been readable.',
  },
  {
    start: 72, end: 75, name: 'Product close',
    caption: 'Nubo Remote. One less thing to remember.',
    screen: { event: 'Today’s baby timeline', detail: 'Feeds, sleep, and diapers' },
    direction: 'Return to the clean overhead two-shot with the populated timeline visible and the Remote face up. Place the slate teal heart and Nubo wordmark to the left of both devices. Hold for three seconds.',
  },
];
