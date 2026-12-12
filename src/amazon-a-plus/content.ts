import { careMoments, handoffLogs } from './care-moments';
import { comparisonPanels } from './logging-comparison';
import { campaignImages } from './visuals';
import { plusPanels, sleepForecastExample } from './plus-carousel';

export const mockupPath = '/amazon-a-plus/';
export const productionPath = '/amazon-a-plus/production/';
export const amazonSpecs = 'https://developer-docs.amazon/sp-api/docs/a-plus-premium-modules';
export const videoTime = (seconds: number) => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');

export const palette = [
  { name: 'Linen', color: '#F8F4EC', use: 'Hero' },
  { name: 'Eucalyptus', color: '#EAF2ED', use: 'Shared care' },
  { name: 'Pale teal', color: '#E6F4F2', use: 'Intelligence and app features' },
  { name: 'Lilac', color: '#E9E4F6', use: 'Nubo Plus banner' },
  { name: 'Oat', color: '#F1E8DD', use: 'Hardware' },
  { name: 'Dusk', color: '#182630', use: 'Night logging' },
  { name: 'Ink', color: '#202D29', use: 'Primary type' },
  { name: 'Nubo teal', color: '#066A70', use: 'Accent type' },
];

export const hero = {
  title: ['Track baby care', 'without interrupting it.'],
  description: 'Log feeds, sleeps, and diapers with one tap.',
  mobileTitle: 'Log feeds, sleep, and diapers with one tap.',
  mobileDescription: 'Your phone can stay down.',
};
export const remoteCloseup = {
  title: 'Like a light switch for baby tracking.',
  resultLabel: 'In the app after sync',
  entry: handoffLogs[0],
  footer: 'The Remote saves the time you tapped. The log appears in the shared timeline after Bluetooth sync with a nearby paired phone.',
  alt: 'A finger presses the bottle button on Nubo Remote.',
} as const;
export const care = {
  title: 'When did the baby last eat?',
  example: handoffLogs,
} as const;
export const remotePlus = {
  title: 'Nubo Plus premium subscription included for the life of your remote',
  mobileTitle: 'Nubo Plus',
  mobileDetail: 'Premium app subscription included for the life of the Remote.',
  credit: 'Powered by Nubo Intelligence',
  checklist: [
    sleepForecastExample.label,
    'Personalized insights',
    'Smart reminders',
    'Advanced growth metrics',
    'Doctor visit recaps',
    'and more',
  ],
  access: 'Sync regularly with Nubo Remote in the app to keep Plus active on each phone.',
} as const;
export const hardware = {
  title: 'Made for everyday care.',
  features: [
    { title: 'Months of battery life', detail: 'Replaceable CR2032 battery', icon: 'check' },
    { title: 'Magnetic mount', detail: 'Keep it within grown-up reach', icon: 'leaf' },
    { title: 'Bluetooth sync', detail: 'Logs without Wi-Fi', icon: 'bluetooth' },
    { title: 'Splash-resistant', detail: 'Handles light splashes', icon: 'drop' },
  ],
  footer: 'In the box: Nubo Remote with battery installed, milk volume sticker, magnetic mount sticker, spare CR2032 battery, lanyard, and setup and user guides.',
} as const;
export const scenes = [
  {
    start: 0, end: 3, name: 'Night feed', caption: 'It’s 3 a.m. again.',
    image: campaignImages.nightFeed, direction: 'Open on the bassinet and the bottle on the nightstand after a feed. Show the parent, closed curtains, and one amber lamp. Establish the late hour without showing a phone.',
  },
  {
    start: 3, end: 6, name: 'The tap', caption: 'One tap to log care.',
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
    start: 17, end: 20, name: 'Product close', caption: 'Nubo Remote. One-tap baby tracking.',
    image: '/images/hero-device.webp', direction: 'Finish on the real Remote and the official Nubo wordmark. Give the closing caption a full three seconds on screen.',
  },
];

export const modules = [
  {
    id: 'hero', name: 'Emotional hero', type: 'Premium Full Image',
    goal: 'Introduce Nubo Remote as a physical baby tracker and show how the buttons and the Nubo app work together.',
    assets: ['Hero banner · desktop', 'Hero banner · mobile'],
    desktop: 'Use the 01e-hero-wall-daylight.png master. Keep the parent and baby on the right and the headline on the left. The wall-mounted Remote is already color-matched to the morning light.',
    mobile: 'Center the headline and supporting line in a shallow band above the full-width mobile daylight photo. End the fade above the parent’s head and keep both faces and the wall-mounted Remote visible.',
    mobileImageCopy: [hero.mobileTitle, hero.mobileDescription],
    imageCopy: ['Nubo Remote', ...hero.title, hero.description],
    alt: 'A parent cradles a sleeping newborn beside a wall-mounted Nubo Remote.',
  },
  {
    id: 'care-moments', name: 'Newborn care moments', type: 'Premium Navigation Carousel',
    panelCount: careMoments.length,
    goal: 'Help expecting parents picture the moments that make a physical tracker and a shared log worth having.',
    assets: careMoments.flatMap(({ tab }) => [tab + ' scene · desktop', tab + ' scene · mobile']),
    desktop: 'Open on the nighttime feed. Place the setup and action on the left and a lifestyle scene on the right, below the tab clearance.',
    mobile: 'Center one short headline above each full-width photo. Show a single timestamped entry on Next shift.',
    imageCopy: [],
  },
  {
    id: 'demo', name: 'Nubo Remote close-up', type: 'Premium Full Image',
    goal: 'Show the bottle button press and the entry it adds to the shared timeline after sync.',
    assets: ['Remote close-up · desktop', 'Remote close-up · mobile'],
    desktop: 'Use the 02b-button-macro.png master. Show the full Remote and fingertip on the right. In the open oat area on the left, pair the headline with one bottle entry captured after syncing a real button press.',
    mobile: 'Keep the light-switch headline and one timestamped bottle log. Let the Remote and fingertip carry the demonstration. Use the native footer for the Bluetooth sync explanation.',
    mobileImageCopy: [remoteCloseup.title, `${remoteCloseup.entry.label} · ${remoteCloseup.entry.time}`],
    imageCopy: [remoteCloseup.title, remoteCloseup.resultLabel, `${remoteCloseup.entry.label} · ${remoteCloseup.entry.detail} · ${remoteCloseup.entry.time}`],
    footer: remoteCloseup.footer,
    alt: 'A finger presses the bottle button on Nubo Remote. The matching app entry shows the bottle amount and time.',
  },
  {
    id: 'why-remote', name: 'Why use Nubo Remote?', type: 'Premium Navigation Carousel',
    panelCount: comparisonPanels.length,
    goal: 'Show how logging with Nubo Remote gives parents one less reason to pick up a phone. Then show the totals and trends they can see from synced logs.',
    assets: comparisonPanels.flatMap(({ tab }) => [tab + ' panel · desktop', tab + ' panel · mobile']),
    desktop: 'Open on Nubo vs. App. Below the tab clearance, place the headline and body on the left and the parent-and-baby photo or bottle-feed example on the right.',
    mobile: 'Center one headline per panel. Make the family photo full width on App. On Diary, put the filled-in logbook next to one large daily total from the Nubo app.',
    imageCopy: [],
  },
  {
    id: 'plus-access', name: 'Included Nubo Plus access', type: 'Premium Full Image',
    goal: 'Show the premium app access included with Nubo Remote once shoppers have seen what they can do with it.',
    assets: ['Nubo Plus access banner · desktop', 'Nubo Plus access banner · mobile'],
    desktop: 'Set the tagline and Nubo Intelligence credit on the left and the checklist on the right. Use teal checkmarks and light dividers for every row, including “and more.”',
    mobile: 'Center “Nubo Plus” and the subscription statement together in the artwork. Put the sync details in the native footer.',
    mobileImageCopy: [remotePlus.mobileTitle, remotePlus.mobileDetail],
    imageCopy: [remotePlus.title, remotePlus.credit, ...remotePlus.checklist],
    footer: remotePlus.access,
    alt: 'Nubo Plus includes Sleep Forecast, insights, reminders, growth metrics, and doctor visit recaps.',
  },
  {
    id: 'plus', name: 'Nubo Plus features', type: 'Premium Navigation Carousel',
    panelCount: plusPanels.length,
    goal: 'Show Nubo Plus features for spotting changes, seeing routines, planning the wind-down, and logging with Alexa.',
    assets: plusPanels.flatMap(({ tab }) => [tab + ' panel · desktop', tab + ' panel · mobile']),
    desktop: 'Reserve the top 65 px for Amazon’s navigation overlay. Center the title and description on the left and the example on the right within the visible area beneath the tabs.',
    mobile: 'Center one headline over a large example on each panel. Keep the shared footer and example labels where applicable.',
    imageCopy: [],
  },
  {
    id: 'hardware', name: 'Hardware and box contents', type: 'Premium Full Image',
    goal: 'Set expectations for mounting, maintenance, and what comes in the box.',
    assets: ['Hardware banner · desktop', 'Hardware banner · mobile'],
    desktop: 'Use Nubo-FlatAngle.png as the product source. Mask along the casing and bring the cool white face closer to neutral. Preserve the teal trim and button markings. Use a soft contact shadow close to the Remote. Center it on the oat texture with the headline above and four equal-width callouts below. Use the native footer for the box contents.',
    mobile: 'Make the flat-angle product cutout the focus. Keep the three essential hardware labels legible beneath it. Use the native footer for the box contents.',
    mobileImageCopy: [hardware.title, ...hardware.features.slice(0, 3).map(({ title }) => title)],
    imageCopy: [hardware.title, ...hardware.features.flatMap(({ title, detail }) => [title, detail])],
    footer: hardware.footer,
    alt: 'Nubo Remote features include a replaceable battery, magnetic mounting, Bluetooth sync, and splash resistance.',
  },
];
