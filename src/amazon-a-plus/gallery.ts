import { bottleEntry } from './button-guide';
import { hardware, remotePlus } from './content';
import { campaignImages, remotePhoto } from './visuals';

interface ListingImage {
  id: string;
  name: string;
  title?: string;
  description?: string;
  example?: string;
  image?: string;
  alt?: string;
  details?: readonly string[];
  direction: string;
}

export const listingImages: ListingImage[] = [
  {
    id: 'main', name: 'Main product photo',
    image: remotePhoto, alt: 'Nubo Remote viewed straight on, with its buttons visible.',
    direction: 'Use the full product on pure white, filling at least 85% of the long edge. Use a high-resolution photograph of the production unit for upload.',
  },
  {
    id: 'bottle', name: 'Bottle button demonstration',
    title: 'Three taps. Three ounces.',
    description: 'Choose one ounce per tap in the app.',
    image: campaignImages.buttonMacro, alt: 'A finger pressing the formula button.',
    example: bottleEntry,
    direction: 'Show the formula button and the synced result from the same demo profile used in the handoff.',
  },
  {
    id: 'night-feed', name: 'Screen-free tracking',
    title: 'It’s 3 a.m. Your baby is finally settling.',
    description: 'Log the feed without unlocking your phone.',
    image: campaignImages.nightTable, alt: 'Nubo Remote and a bottle beside a parent and baby after a nighttime feed.',
    direction: 'Show the Remote and bottle within reach on the nightstand.',
  },
  {
    id: 'handoff', name: 'Caregiver handoff',
    title: 'Your partner can check while you sleep.',
    description: 'After sync, the same feed appears on both phones.',
    direction: 'Repeat the bottle time and amount from image two on both phones. Use the invited caregiver view on the right.',
  },
  {
    id: 'plus-included', name: 'Nubo Plus included with Nubo Remote',
    title: remotePlus.title, description: remotePlus.offer,
    direction: 'Pair the subscription offer with the Nubo app icon, home screen, and Remote.',
  },
  {
    id: 'buttons', name: 'Button guide',
    title: 'What the buttons do',
    direction: 'Place each label on the same side as its button. Label the plus button for pairing and syncing.',
  },
  {
    id: 'everyday-care', name: 'Easier from day one',
    title: hardware.title,
    image: remotePhoto, alt: 'Front view of Nubo Remote.',
    direction: 'Show only the closing question above a large, angled Nubo Remote.',
  },
];

export const galleryVideo = {
  id: 'gallery',
  title: 'How Nubo Remote works',
  description: 'See what happens in the app when you tap the Remote, even if your phone is in another room.',
  assets: ['75-second gallery demo', 'Gallery video thumbnail'],
  amazonGuide: 'https://sell.amazon.com/blog/amazon-product-video',
};

export const buttonGroups = [
  ['Assist (+)', 'Pairing'],
  ['Awake', 'Sleep'],
  ['Left nursing', 'Right nursing'],
  ['Formula', 'Pumped milk'],
  ['Dirty diaper', 'Wet diaper'],
] as const;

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
    direction: 'Return to the clean overhead two-shot with the populated timeline visible and the Remote face up. Add the official Nubo wordmark to the closing frame and hold for three seconds.',
  },
];
