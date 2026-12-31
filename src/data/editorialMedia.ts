import type { DiscoveryImage } from './discoveryMedia';

interface Artwork extends DiscoveryImage {
  focus: string;
  wideFocus: string;
}

// Local crops of unlettered Nubo Growth artwork. The width descriptors match the WebP files.
const standardWidths = [224, 400, 600, 800, 940];
const insetWidths = [224, 400, 600, 720, 800, 940];
const wideWidths = [...standardWidths, 1280, 1600, 1880];

function picture(name: string, alt: string, focus: string, wideFocus = focus, height = 940, widths = standardWidths): Artwork {
  const url = (width: number) => `/images/editorial/${name}-${width}.webp`;
  const width = Math.min(940, Math.max(...widths));
  return {
    src: url(width),
    srcset: widths.map(width => `${url(width)} ${width}w`).join(', '),
    width,
    height,
    focus,
    wideFocus,
    alt,
  };
}

export const editorialMedia = {
  'export-plane': {
    src: '/images/feed/export-940.webp',
    srcset: [400, 720, 940].map(width => `/images/feed/export-${width}.webp ${width}w`).join(', '),
    width: 940, height: 1671, focus: '50% 10%', wideFocus: '50% 10%',
    alt: 'A paper airplane folded from a baby log leaves a heart-shaped trail.',
  },
  'food-face': {
    src: '/images/feed/food-face-940.webp',
    srcset: [400, 720, 940].map(width => `/images/feed/food-face-${width}.webp ${width}w`).join(', '),
    width: 940, height: 1671, focus: '50% 12%', wideFocus: '50% 12%',
    alt: 'A baby in a high chair looks surprised at a first taste.',
  },
  'expect-grin': picture('expect-grin', 'A wide-awake baby with dark curls grins against a bright orange backdrop.', '50% 0%'),
  'handoff': picture('handoff', 'A grandmother holds a smiling baby cheek to cheek.', '50% 51%', '50% 8%'),
  'tap-thumb': picture('tap-thumb', 'A baby in a yellow sweater holds on to a parent’s thumb.', '50% 40%', '50% 44%', 940, insetWidths),
  'privacy-yours': picture('privacy-yours', 'A baby’s hand wraps around an adult’s finger under a tiny gold heart.', '50% 36%', '50% 39%'),
  'privacy-hands': picture('privacy-hands', 'Adult hands gently cup a newborn’s feet.', 'center', 'center', 600, [400, 600]),
  'voice-mic': picture('voice-mic', 'A bottle with a microphone in place of the nipple.', '50% 36%', '50% 36%', 1034),
  'onehand': picture('onehand', 'A baby holds a parent’s left thumb. The phone in the parent’s right hand shows Nubo Quick Actions.', '50% 34%', '50% 34%', 940, insetWidths),
  'using-nubo': picture('using-nubo', 'A baby holds a parent’s thumb beside a phone showing Nubo Quick Actions on an orange blanket.', '60% 44%'),
  'share-shift': picture('share-shift', 'Two parents lean close to their baby in the warm light of a window.', '50% 53%'),
  'why-life-signature': picture('why-life-signature', 'A newborn sleeps against her mother’s chest while her mother holds her close.', '50% 80%', '50% 76%'),
  'why-life-pillars': picture('why-life-pillars', 'Two generations of caregivers cuddle a sleeping newborn together.', '50% 65%', '54% 58%'),
  'family-park': picture('family-park', 'Two parents laugh as the father lifts their smiling baby in a sunny park.', '50% 35%', '62% 35%', 627),
  'laugh-socks': picture('laugh-socks', 'A laughing baby kicks off a yellow sock.', '50% 33%', '50% 33%', 627),
  'live-shift': picture('live-shift', 'A parent glances at a phone with a baby tucked against one shoulder.', '50% 56%'),
  'night-smile': picture('night-smile', 'A baby smiles, wide awake beside a softly lit lamp.', '50% 100%', '50% 20%'),
  'share-unlimited': picture('share-unlimited', 'Three caregivers gather around a sleeping baby.', '50% 53%'),
  'nursing-secret': picture('nursing-secret', 'A mother holds her baby close as she nurses beside a sunlit window.', '50% 47%'),
  'caregivers-newborn': picture('caregivers-newborn', 'Two parents kiss their sleeping newborn’s cheeks.', '50% 31%', '50% 36%'),
  'voice-whisper': picture('voice-whisper', 'A parent looks down at a newborn napping on their shoulder.', '50% 70%', '50% 57%'),
  'tummy': picture('tummy', 'A baby in yellow looks up at a parent during tummy time.', '50% 25%', '50% 36%'),
  'bag': picture('bag', 'A mustard-colored bag holds a bottle, a diaper and a stuffed rabbit.', '50% 33%'),
  'pump-sides': picture('pump-sides', 'Two bottles hold different amounts of milk with a small lock between them.', '50% 59%'),
  'voice-review': picture('voice-review', 'A baby looks at a nearly empty bottle held by a caregiver.', '50% 40%'),
  'free-surprise': picture('free-surprise', 'A curly-haired baby looks up with wide eyes and an open-mouthed grin.', '50% 43%'),
  'laugh-grandma': picture('laugh-grandma', 'A laughing grandmother cuddles a baby in a red sweater.', '50% 32%', '50% 32%', 627),
  'sleep-signal': picture('sleep-signal', 'A baby in a blue sweater rubs one eye.', '50% 50%'),
  'sounds': picture('shushing-moon', 'A golden felt moon gently shushes a sleepy star.', '50% 50%'),
  'watch': picture('watch-grip', 'A baby holds the finger of a caregiver wearing an Apple Watch.', '50% 50%'),
  'ember-night': picture('ember-night', 'In deep red light, a parent leans close to a wide-awake baby.', '50% 52%'),
  'yawn': picture('yawn', 'A baby in yellow lets out a big yawn.', '50% 68%', '50% 90%'),
  'voice-newborn': picture('voice-newborn', 'A newborn makes an O with their lips next to a drawn sound wave.', '50% 56%'),
  'why-life-copilot': picture('why-life-copilot', 'A baby and parent smile at each other beneath a blue sky.', '50% 27%'),
  'growth-door': picture('growth-door', 'A smiling parent cradles a baby in the morning light.', '50% 32%'),
  'expect-month': picture('expect-month', 'A baby smiles at their reflection in a bright yellow mirror.', '50% 48%', '50% 8%'),
  'laugh-washer': picture('laugh-washer', 'An illustration of a parent and baby watching laundry tumble in a washer.', '40% 46%', '40% 46%', 627),
  'night-feed-hero': picture('night-feed-hero', 'A finger presses the Formula button on Nubo Remote beside a bed at night.', '64% 50%', '64% 50%', 529, wideWidths),
  'morning-handoff': picture('morning-handoff', 'A parent holds a newborn by a window at sunrise.', '58% 35%', '58% 35%', 653, wideWidths),
  'alexa-hands': picture('alexa-hands', 'A parent holds a sleeping baby beside a stack of towels, with a tiny yellow sock on his head.', '50% 0%'),
};

export type EditorialArt = keyof typeof editorialMedia;

// These square portraits have a lighter 3:2 crop for wide frames on phones.
const landscapes = new Set<EditorialArt>(['handoff', 'tap-thumb', 'why-life-pillars']);

export function landscapeSrcset(art: EditorialArt) {
  if (!landscapes.has(art)) return undefined;
  const widths = art === 'tap-thumb' ? insetWidths : standardWidths;
  return widths.filter(width => width >= 400)
    .map(width => `/images/editorial/${art}-landscape-${width}.webp ${width}w`).join(', ');
}
