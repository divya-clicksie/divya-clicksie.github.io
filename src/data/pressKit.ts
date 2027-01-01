import { alexaURL, amazonURL, appStoreURL, links, phoneRequirements, playStoreURL, prices } from './destinations';
import { hasForecasts, hasImprints, imprintsQualifier, privateIntelligence, productFacts, voiceTranscriptPrivacy } from './productFacts';
import { privateStorage } from './nuboStory';
import { freeAppHighlights } from './positioning';

export const mediaContact = 'support@clicksie.io';
export const shortDescription = 'Nubo Baby Tracker is a free iPhone and Android app for sharing feeds, sleep and diaper changes. The optional Nubo Remote lets caregivers log with dedicated buttons and sync entries over Bluetooth.';
export const companyDescription = 'Nubo Baby Tracker, by Clicksie LLC, is designed as a second memory for tired parents, helping families stay in sync with less time spent on their phones. They can check when their baby last ate or slept, log with a tap or their voice, and share a timeline with unlimited caregivers for free. The optional Nubo Remote records care with physical buttons and syncs to a paired phone over Bluetooth. Nubo Plus adds advanced tools and Alexa logging. Everyday tracking works offline. Free personal encrypted backups use the family’s own iCloud or Google Drive account.';

export const facts = [
  { label: 'Press kit updated', value: '2026-12-31', href: '/app/#releases', link: 'Phone requirements' },
  { label: 'Company', value: 'Clicksie LLC', href: '/about/', link: 'Founder story' },
  { label: 'Free app', value: `${freeAppHighlights} are included. Track feeds, sleep and diapers offline without an account. Sign in to share.`, href: '/app/', link: 'App features' },
  { label: 'Free private pumping', value: 'Caregivers see the bottles you log for your baby. Your pumping sessions and milk output stay private.', href: '/exclusive-pumping/', link: 'Pumping privacy' },
  ...(hasForecasts ? [{ label: 'Free Sleep Forecasts', value: `${productFacts.forecasts.benefit} ${productFacts.forecasts.caveat}`, href: '/app/#sleep-forecasts', link: 'Forecast eligibility' }] : []),
  { label: 'Availability', value: `iPhone (${phoneRequirements.ios}) and Android (${phoneRequirements.android}).`, href: '/app/#releases', link: 'Phone requirements' },
  { label: 'Store IDs', value: 'Apple App Store ID 1667461158. Android package com.clicksie.nuboapp.', href: '/app/#app-downloads', link: 'Official downloads' },
  { label: 'Nubo Plus', value: `Optional subscription. The US App Store lists ${prices.ios.monthly}/month or ${prices.ios.yearly}/year. Includes Auto Reminders, advanced views, Alexa and optional photo logging with cloud AI.`, href: '/pricing/', link: 'Plan details' },
  { label: 'Nubo Remote', value: `Physical buttons for feeds, nursing, sleep and diapers. Stores events offline and syncs to a nearby paired phone over Bluetooth. Listed at $${prices.remote.amazon} on Amazon US. Each paired phone keeps Plus by reconnecting at least once every 30 days.`, href: '/device/', link: 'Remote details' },
  { label: 'Privacy', value: privateStorage, href: '/privacy/', link: 'Privacy details' },
  { label: privateIntelligence, value: `Nubo Intelligence processes voice entries and compares routine logs on the phone. ${voiceTranscriptPrivacy}`, href: '/privacy/#private-intelligence', link: 'What stays on your phone' },
  { label: 'Ask Nubo', value: `${productFacts.askNubo.caveat} It interprets questions and calculates answers from the family’s logs on the phone, even offline.`, href: links.intelligence, link: 'Explore Nubo Intelligence' },
  { label: 'Alexa', value: productFacts.alexa.benefit, href: '/alexa/', link: 'Alexa skill' },
  ...(hasImprints ? [{ label: 'Nubo Imprints', value: `Turns eligible baby logs into keepsake artwork${imprintsQualifier ? ` ${imprintsQualifier}` : ''}. Original artwork for the latest eligible period is free. Plus offers personalization and print-ready PDF export.`, href: '/imprints/', link: 'Imprints gallery' }] : []),
];

export const pressLinks = [
  { label: 'Official website', href: '/' },
  { label: 'App Store', href: appStoreURL },
  { label: 'Google Play', href: playStoreURL },
  { label: 'Amazon (Nubo Remote)', href: amazonURL },
  { label: 'Alexa skill', href: alexaURL },
  { label: 'Free baby care tools', href: '/tools/' },
  { label: 'Privacy policy', href: '/privacy-policy/' },
];

interface MediaAsset {
  title: string;
  src: string;
  filename: string;
  caption: string;
  width: number;
  height: number;
  background?: 'dark';
  alternate?: { src: string; filename: string };
  poster?: string;
  duration?: string;
}

interface AssetGroup {
  title: string;
  folder: string;
  assets: MediaAsset[];
}

const logoDesigns = [
  { id: 'heart', title: 'Heart logo', height: 881 },
  { id: 'wordmark', title: 'Wordmark', height: 326 },
  { id: 'horizontal', title: 'Horizontal logo', height: 238 },
  { id: 'vertical', title: 'Vertical logo', height: 963 },
];

const logoColors = [
  { id: 'slate-teal', name: 'Slate teal', hex: '#2E6073', background: undefined },
  { id: 'icon-cream', name: 'Icon cream', hex: '#F6F1E0', background: 'dark' },
] as const;

const logoAssets: MediaAsset[] = logoDesigns.flatMap(design => logoColors.map(color => {
  const name = `nubo-${design.id}-${color.id}`;
  const src = `/images/press/logos/${name}`;
  return {
    title: `${design.title} · ${color.name}`,
    src: src + '.png',
    filename: name + '.png',
    caption: `${color.name} (${color.hex}) artwork on a transparent background.`,
    width: 1024,
    height: design.height,
    background: color.background,
    alternate: { src: src + '.svg', filename: name + '.svg' },
  };
}));

export const brandLogoGuidance = 'Use slate teal (#2E6073) on light backgrounds and icon cream (#F6F1E0) on dark backgrounds. All four designs are available as transparent PNG files and scalable SVG files.';

export const mediaGroups: AssetGroup[] = [
  {
    title: 'Brand logos', folder: 'logos', assets: logoAssets,
  },
  {
    title: 'Nubo Remote', folder: 'remote', assets: [
      { title: 'Front of Nubo Remote', src: '/images/press/nubo-remote-product.jpg', filename: 'nubo-remote-front.jpg', caption: 'Nubo Remote on a white background, showing the dedicated logging buttons.', width: 2000, height: 2000 },
      { title: 'Nubo Remote at an angle', src: '/images/remote/remote-angle.webp', filename: 'nubo-remote-angle.webp', caption: 'Angled view of the white and teal Remote with raised buttons.', width: 1401, height: 922 },
      { title: 'One-handed logging', src: '/images/remote/remote-in-hand-920.webp', filename: 'nubo-remote-in-hand.webp', caption: 'Nubo Remote held in one hand, with a thumb on the buttons.', width: 920, height: 1616 },
      { title: 'Night feed', src: '/images/editorial/night-feed-hero-1880.webp', filename: 'nubo-remote-night-feed.webp', caption: 'Illustrative product scene of a finger pressing the Formula button by a bed at night.', width: 1880, height: 1058 },
    ],
  },
  {
    title: 'App screens', folder: 'app', assets: [
      { title: 'Quick Actions', src: '/images/night-shift/quick-960.webp', filename: 'nubo-quick-actions.webp', caption: 'Example of Quick Actions with routine shortcuts and the most recent care entries.', width: 960, height: 2087 },
    ],
  },
  {
    title: 'Demo videos', folder: 'videos', assets: [
      { title: 'Logging a bottle with Nubo Remote', src: '/images/remote/formula.mp4', filename: 'nubo-remote-bottle-demo.mp4', caption: 'Silent close-up of a thumb pressing the bottle button. The light beside the plus button blinks.', width: 540, height: 720, poster: '/images/remote/formula.jpg', duration: '2 sec' },
      { title: 'Catching up by voice', src: '/images/voice-demo/morning.mp4', filename: 'nubo-voice-demo.mp4', caption: 'Silent app recording showing how one voice log becomes six entries you can edit and save together.', width: 588, height: 1280, poster: '/images/voice-demo/morning.webp', duration: '35 sec' },
    ],
  },
  ...(hasImprints ? [{
    title: 'Nubo Imprints', folder: 'imprints', assets: [
      { title: 'Sleep Mandala', src: '/images/discovery/imprints/sleep-mandala-1280.webp', filename: 'nubo-imprints-sleep-mandala.webp', caption: 'Sample artwork showing sleep as a circular pattern, made with fictional records.', width: 1280, height: 1600 },
      { title: 'We Just Changed You', src: '/images/discovery/imprints/we-just-changed-you-1280.webp', filename: 'nubo-imprints-we-just-changed-you.webp', caption: 'Sample artwork about two closely spaced diaper changes, made with fictional records.', width: 1280, height: 1600 },
    ],
  }] : []),
];

export const mediaGuidance = 'Use these official Nubo assets for editorial coverage. Keep logos in proportion and credit images to Nubo / Clicksie LLC. Illustrative scenes depict example situations, and sample screens and artwork use example records.';
export const priceNote = 'Prices are in US dollars. Store prices, availability and offers may vary.';
export const medicalNote = 'Nubo is not a medical device and is not intended to diagnose, treat, cure or prevent medical conditions.';
