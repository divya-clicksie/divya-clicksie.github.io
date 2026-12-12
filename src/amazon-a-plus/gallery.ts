import { care, remotePlus } from './content';
import { campaignImages, remotePhoto, rhythmScreenshot } from './visuals';

interface ListingImage {
  id: string;
  name: string;
  current?: string;
  title?: string;
  description?: string;
  example?: string;
  image?: string;
  alt?: string;
  timings?: readonly { label: string; seconds: string }[];
  details?: readonly string[];
  direction: string;
}

const bottleExample = `${care.example[0].label} · ${care.example[0].time}`;
export const listingImages: ListingImage[] = [
  {
    id: 'main', name: 'Main product photo',
    current: 'Nubo Remote beside a phone showing an older app screen.',
    image: remotePhoto, alt: 'Nubo Remote viewed straight on, with its buttons visible.',
    direction: 'Photograph the actual Nubo Remote on pure white. Keep the full casing and buttons visible and fill at least 85% of the frame along the long edge. Move the phone to the secondary artwork. Use the highest-resolution product photo or reshoot. Export without text, badges, or props.',
  },
  {
    id: 'night-feed', name: 'Screen-free tracking',
    current: 'A hand holds the Remote beside a baby, with a list of events it tracks.',
    title: 'Track the moment without interrupting it.',
    description: 'At 3 a.m., leave your phone down.',
    image: campaignImages.nightTable, alt: 'Nubo Remote and a bottle sit beside a parent and baby after a nighttime feed.',
    direction: 'Keep the parent and baby as the focus of the lamplit shot. For final artwork, put the phone face down beside the Remote, both within easy reach. Frame the parent’s attention on the baby and keep the real Remote visible.',
  },
  {
    id: 'logging-speed', name: 'Logging speed',
    current: 'A table comparing logging times and estimated screen time.',
    title: 'One tap. That’s it.',
    timings: [
      { label: 'Nubo Remote', seconds: '1' },
      { label: 'Manual app entry', seconds: '18' },
    ],
    example: 'One timed feeding example.',
    direction: 'Show a finger pressing the bottle button beside an illustration of entering the same feed on a phone. The 1- and 18-second figures come from the original Nubo comparison. Verify both times on the same feeding entry before export. Time the Remote through local capture and the manual workflow from phone unlock through saving.',
  },
  {
    id: 'plus-included', name: 'Included Nubo Plus',
    current: 'A family scene with phone insights and Alexa called out together.',
    title: remotePlus.title,
    example: 'Sync with the app to keep access.',
    direction: 'Place the tagline above the real Remote and one current app capture, such as Daily Rhythm. Keep the short sync line readable beneath the artwork.',
  },
  {
    id: 'handoff', name: 'Caregiver handoff',
    current: 'A two-panel image about shared care and taking the Remote on the go.',
    title: 'One timeline for your care team.',
    example: bottleExample,
    image: campaignImages.careHandoff, alt: 'A grandmother holds her grandchild beside the baby’s mother.',
    direction: 'Show the three-generation handoff. Capture the bottle event demonstrated in the comparison on an invited caregiver’s phone after Bluetooth sync. Keep the original timestamp visible.',
  },
  {
    id: 'insights', name: 'Nubo Plus in the app',
    current: 'The Remote packaging presented as a baby shower gift.',
    title: 'See what’s changing.',
    image: rhythmScreenshot, alt: 'A sample Nubo Noticed card shows how recorded bottle feeds changed over time.',
    direction: 'Use one large Nubo Noticed card from the current app and label it as sample data. Carry the gifting scene into the Brand Store or other gift-focused creative.',
  },
  {
    id: 'everyday-care', name: 'Everyday setup and compatibility',
    current: 'A newborn beside the Remote with certification marks.',
    title: 'Made for everyday care.',
    image: campaignImages.flatAngle, alt: 'Nubo Remote at an angle with its white face and teal casing visible.',
    details: ['iPhone & Android', 'Bluetooth sync', 'Logs offline', 'Months of battery life'],
    direction: 'Use a large angled shot of the real Remote above four short facts. Keep offline logging and Bluetooth sync as separate labels so their roles are clear.',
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
  view?: 'buttons' | 'away';
  press?: keyof typeof remoteButtons;
  screen?: { heading?: string; event?: string; detail?: string; action?: string };
}

export const galleryShots: GalleryShot[] = [
  {
    start: 0, end: 7, name: 'Tap to log',
    caption: 'Tap Formula. See the feed in the app.',
    press: 'formula',
    screen: { event: 'Formula bottle', detail: '7:10 AM' },
    direction: 'Start overhead, with the Remote on the left and a paired phone already open to the demo baby’s timeline on the right. Press Formula within the first two seconds. Hold on both devices until the real entry appears. If the wait needs shortening, keep the tap and result from the same take and mark the cut with “Later.”',
  },
  {
    start: 7, end: 16, name: 'Button guide',
    caption: 'Dedicated buttons for feeds, sleep, and diapers.',
    view: 'buttons',
    direction: 'Frame the Remote straight on with all nine controls visible. Add labels by row, top to bottom. Put Pairing beside Assist (+), then place the other labels next to the matching left or right button. Keep the labels clear of the icons and hold the completed guide on screen before cutting.',
  },
  {
    start: 16, end: 23, name: 'Bottle amount',
    caption: 'At 1 oz per press, three taps log 3 oz.',
    press: 'formula',
    screen: { event: 'Formula bottle', detail: '3 oz · 7:25 AM' },
    direction: 'Set the demo Remote’s bottle increment to 1 oz in the app before recording. Show the actual 1 oz setting briefly, then record three Formula presses and the resulting 3 oz feed in a single take. Capture the screen separately too so the amount remains readable. Pumped milk uses the same configured-volume workflow.',
  },
  {
    start: 23, end: 29, name: 'Nursing',
    caption: 'Tap either side to start. Double-tap that side to stop.',
    press: 'nursing',
    screen: { event: 'Left nursing', detail: 'Timer running' },
    direction: 'Press the left nursing button once. Keep the side and running timer visible on the phone, then double-press the same button to stop. Record both actions in the app. If the real timer spans a longer interval, use a clear cut between the two actions.',
  },
  {
    start: 29, end: 35, name: 'Sleep',
    caption: 'Tap Sleep to start. Tap Awake to stop.',
    press: 'sleep',
    screen: { event: 'Sleep', detail: 'Timer running' },
    direction: 'Show the Sleep button and the timer starting in the app. Cut to the Awake press and show the completed sleep entry. If you skip elapsed time between the two clips, make the edit clear.',
  },
  {
    start: 35, end: 41, name: 'Diapers',
    caption: 'Log a wet or dirty diaper with one tap.',
    press: 'wet',
    screen: { event: 'Wet diaper', detail: '7:40 AM' },
    direction: 'Press Wet once with both devices visible. Hold long enough to read the wet diaper entry. Let the wet and dirty icons share the frame before the next cut.',
  },
  {
    start: 41, end: 48, name: 'Phone away',
    caption: 'Phone out of range? The Remote saves the log.',
    press: 'dirty',
    view: 'away',
    direction: 'Take both demo phones out of Bluetooth range before the shot. Leave an empty space on the right where the phone normally sits. Press Dirty once and note the time of that actual press for the next shot.',
  },
  {
    start: 48, end: 55, name: 'Sync later',
    caption: 'Syncs by Bluetooth with the original log time.',
    extraCaption: 'Later',
    screen: { event: 'Dirty diaper', detail: '7:45 AM' },
    direction: 'Bring Phone A back into range and place it in the same position. Show the real pending entry arriving over Bluetooth. Zoom into the diaper entry and its original tap time. Use the “Later” card as the transition if you trim the wait.',
  },
  {
    start: 55, end: 62, name: 'Caregiver view',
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
    caption: 'Nubo Remote. One-tap baby tracking.',
    screen: { event: 'Today’s baby timeline', detail: 'Feeds, sleep, and diapers' },
    direction: 'Return to the clean overhead two-shot with the populated timeline visible and the Remote face up. Add the official Nubo wordmark to the closing frame and hold for three seconds.',
  },
];
