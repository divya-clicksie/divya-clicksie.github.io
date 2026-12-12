import { careMoments, handoffLogs } from './care-moments';
import { buttonPanels, bottleEntry } from './button-guide';
import { campaignImages } from './visuals';
import { plusPanels } from './plus-carousel';

export const mockupPath = '/amazon-a-plus/';
export const productionPath = '/amazon-a-plus/production/';
export const amazonSpecs = 'https://developer-docs.amazon/sp-api/docs/a-plus-premium-modules';
export const videoTime = (seconds: number) => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');

export const palette = [
  { name: 'Midnight', color: '#0D151F', use: 'Night feed hero' },
  { name: 'Eucalyptus', color: '#EAF2ED', use: 'Shared care' },
  { name: 'Pale teal', color: '#E6F4F2', use: 'Intelligence and app features' },
  { name: 'Ivory', color: '#FCF8EF', use: 'Nubo Plus banner' },
  { name: 'Oat', color: '#F1E8DD', use: 'Hardware' },
  { name: 'Dusk', color: '#182630', use: 'Night logging' },
  { name: 'Ink', color: '#202D29', use: 'Primary type' },
  { name: 'Nubo teal', color: '#066A70', use: 'Accent type' },
];

export const hero = {
  title: 'Log the night feed with one hand.',
  description: 'No bright phone screens.',
  detail: 'No late-night scrolling.',
  footer: 'Tap Nubo Remote to log feeds, sleep, and diapers. It saves the time so you don’t have to remember it in the morning.',
  alt: 'A parent presses the bottle button on Nubo Remote with one finger on a dimly lit nightstand.',
};

export const care = {
  title: 'When was the last bottle?',
  description: 'Your partner can check while you sleep.',
  example: handoffLogs,
  footer: 'A nearby paired phone syncs with Nubo Remote over Bluetooth. When online, it shares the log with invited caregivers in the Nubo app.',
  image: campaignImages.morningHandoff,
  alt: 'A father holds his baby by a window at sunrise. The shared timeline shows a bottle at 3:10 AM.',
} as const;

export const remotePlus = {
  title: 'Nubo Plus',
  offer: 'Premium subscription benefits included for the life of your remote.',
  footer: 'Each caregiver can unlock Nubo Plus in the app by syncing their phone with Nubo Remote. Every sync renews Plus for 30 days on that phone.',
  alt: 'Nubo Remote beside the app showing a sleep timer, recent feeds, and a nursing trend.',
} as const;

export const hardware = {
  lead: 'You’ll log feeds, sleep, and diaper changes several times a day.',
  mobileLead: 'You’ll log feeds, sleep, and diapers around the clock.',
  title: 'Why not make it easier from day one?',
  features: [
    { title: 'Months of battery life', detail: 'Replaceable CR2032 battery', icon: 'check' },
    { title: 'iPhone and Android', detail: 'Shared Nubo app timeline', icon: 'phone' },
    { title: 'Bluetooth sync', detail: 'Logs without Wi-Fi', icon: 'bluetooth' },
    { title: 'Magnetic mount', detail: 'Place it within your reach', icon: 'leaf' },
  ],
  desktopFooter: 'Start logging with the battery already installed. The box includes Nubo Remote, a milk volume sticker, a magnetic mount sticker, a spare CR2032 battery, a lanyard, and setup and user guides.',
} as const;
export const scenes = [
  {
    start: 0, end: 3, name: 'Night feed', caption: 'It’s 3 a.m. again.',
    image: campaignImages.nightFeed, direction: 'Open on the bassinet and the bottle on the nightstand after a feed. Show the parent, closed curtains, and one amber lamp. Establish the late hour without showing a phone.',
  },
  {
    start: 3, end: 6, name: 'The tap', caption: 'Log the feed with one hand.',
    image: campaignImages.nightTap, direction: 'Cut to a real press of the Formula button on the nightstand by second four. Stay in the same lamplight and keep the actual bottle symbol readable.',
  },
  {
    start: 6, end: 9, name: 'Back to baby', caption: 'Back to your baby.',
    image: campaignImages.nightSettle, direction: 'Return immediately to the parent looking into the bassinet. Use the same lamp, closed curtains, adult, and wardrobe as the opening shot.',
  },
  {
    start: 9, end: 13, name: 'Bluetooth sync', caption: 'Syncs with a nearby paired phone.',
    image: '/images/appscreens/quick-actions-current.webp', direction: 'Record a real Bluetooth sync. Show the same bottle event and timestamp entering the current app on a paired phone.',
  },
  {
    start: 13, end: 17, name: 'Care handoff', caption: 'One shared timeline.',
    image: campaignImages.careHandoff, direction: 'Cut to the morning handoff in the same room. Show Grandma checking the same entry. Use a demo baby profile and keep the event readable.',
  },
  {
    start: 17, end: 20, name: 'Product close', caption: 'Nubo Remote. One less thing to remember.',
    image: '/images/hero-device.webp', direction: 'Finish on the real Remote and the official Nubo wordmark. Give the closing caption a full three seconds on screen.',
  },
];

const heroImageCopy = ['Nubo Remote', hero.title, hero.description, hero.detail];
const plusImageCopy = [remotePlus.title, remotePlus.offer];

const panelAssets = (panels: readonly { tab: string }[]) =>
  panels.flatMap(({ tab }) => [tab + ' · desktop', tab + ' · mobile']);

export const modules = [
  {
    id: 'hero', name: 'One-handed night feed', type: 'Premium Full Image',
    goal: 'Show the physical button press before asking shoppers to imagine a night feed.',
    assets: ['Hero · desktop', 'Hero · mobile'],
    desktop: 'Place light type over the shadowed wood. Keep the cloth to the left of Nubo Remote. Crop the upright bottle into the upper right corner with bare walnut between the bottle and Remote.',
    mobile: 'Crop the bottle out of the right edge. Keep the Remote and fingertip on the right. Set the headline on two lines and put each supporting sentence on its own line.',
    imageCopy: heroImageCopy,
    mobileImageCopy: heroImageCopy,
    footer: hero.footer, alt: hero.alt,
  },
  {
    id: 'care-moments', name: 'The next shift', type: 'Premium Full Image',
    goal: 'Give the next caregiver the answer without requiring a swipe.',
    assets: ['Handoff · desktop', 'Handoff · mobile'],
    desktop: 'Keep the sunrise above the treetops visible to the left of Dad and the baby. Show the feed in the shared timeline beside the photo.',
    mobile: 'Keep the sunrise in frame and the feed time below both faces. Place the question and answer above the photo.',
    imageCopy: [care.title, care.description, 'Shared timeline', bottleEntry],
    mobileImageCopy: [care.title, care.description, handoffLogs[0].label + ' · ' + handoffLogs[0].time],
    footer: care.footer, alt: care.alt,
  },
  {
    id: 'demo', name: 'Button guide', type: 'Premium Navigation Carousel',
    panelCount: buttonPanels.length, assets: panelAssets(buttonPanels), imageCopy: [],
    goal: 'Show how each tap appears in the app, including a log parents can choose for the + button.',
    desktop: 'Place the front view of the Remote on the right. Highlight the relevant pair on the first four slides and circle just the + button on the fifth.',
    mobile: 'Keep the instructions and a readable log example beside the Remote on every panel.',
  },
  {
    id: 'why-remote', name: 'Everyday care', type: 'Premium Navigation Carousel',
    panelCount: careMoments.length, assets: panelAssets(careMoments), imageCopy: [],
    goal: 'Show how the Remote helps when the phone is out of reach, a grandparent takes over, or a clinician asks about feeding.',
    desktop: 'Pair each situation with a single action and a family photo.',
    mobile: 'Keep the action above the photograph, below the tab strip.',
  },
  {
    id: 'plus-access', name: 'Nubo Plus included with Nubo Remote', type: 'Premium Full Image',
    goal: 'Explain what Nubo Plus is and how long the Remote includes access. The next carousel shows the features.',
    assets: ['Plus access · desktop', 'Plus access · mobile'],
    desktop: 'Place the subscription offer beside the Nubo home screen and Remote. Explain renewal in the native caption.',
    mobile: 'Keep the app icon and subscription offer legible alongside the phone and Remote.',
    imageCopy: plusImageCopy,
    mobileImageCopy: plusImageCopy,
    footer: remotePlus.footer, alt: remotePlus.alt,
  },
  {
    id: 'plus', name: 'Nubo Plus features', type: 'Premium Navigation Carousel',
    panelCount: plusPanels.length, assets: panelAssets(plusPanels), imageCopy: [],
    goal: 'Lead with the next nap estimate. Then show how to spot sleep patterns, compare bottle amounts, and log by voice.',
    desktop: 'Place a single example to the right of each benefit.',
    mobile: 'Use one short headline and one large example per panel.',
  },
  {
    id: 'hardware', name: 'Easier from day one', type: 'Premium Full Image',
    goal: 'Connect the daily routine of logging feeds, sleep, and diaper changes to the value of having Nubo Remote from day one.',
    assets: ['Hardware · desktop', 'Hardware · mobile'],
    desktop: 'Lead with how often parents log care. Emphasize the question above the angled Remote and four setup facts. Leave the footer blank if it would also appear on mobile.',
    mobile: 'Place the short reminder about logging feeds, sleep, and diapers above the closing question. Keep the Remote large and leave the footer blank.',
    mobileImageCopy: [hardware.mobileLead, hardware.title],
    imageCopy: [hardware.lead, hardware.title, ...hardware.features.flatMap(({ title, detail }) => [title, detail])],
    desktopFooter: hardware.desktopFooter,
    alt: 'Nubo Remote with white care buttons and a turquoise edge, lying flat on a warm ivory surface.',
  },
];
