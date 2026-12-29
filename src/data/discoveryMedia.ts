export interface DiscoveryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcset?: string;
}

function imprint(design: string, alt: string, widths = [160, 320, 480, 720, 960, 1280]): DiscoveryImage {
  const url = (width: number) => `/images/discovery/imprints/${design}-${width}.webp`;
  return {
    src: url(1280),
    srcset: widths.map(width => `${url(width)} ${width}w`).join(', '),
    width: 1280,
    height: 1600,
    alt,
  };
}

function screen(name: string, width: number, height: number, alt: string): DiscoveryImage {
  return { src: `/images/discovery/app/${name}.webp`, width, height, alt };
}

function card(name: string, height: number, alt: string, width = 1080): DiscoveryImage {
  const url = (width: number) => `/images/discovery/app/${name}-${width}.webp`;
  return {
    src: url(width),
    srcset: [width / 3, width * 2 / 3, width].map(size => `${url(size)} ${size}w`).join(', '),
    width,
    height,
    alt,
  };
}

// All examples are fictional. Only publish a screen when its source and labels are verified.
export const media = {
  'remote-angle': {
    src: '/images/remote/remote-angle.webp',
    srcset: '/images/remote/remote-angle-480.webp 480w, /images/remote/remote-angle-720.webp 720w, /images/remote/remote-angle-960.webp 960w, /images/remote/remote-angle.webp 1401w',
    width: 1401,
    height: 922,
    alt: 'Nubo Remote with a plus button and four pairs of activity buttons for sleep, nursing, bottles and diapers.',
  },
  'sleep-mandala': imprint('sleep-mandala', 'Sleep Mandala. Thirty days of fictional sleep logs form a circle of teal, gold and coral on deep blue.'),
  'mandala-maker': imprint('mandala-maker', 'Sophia’s first month of sleep in a circular chart with Month 1 in the center. Fictional logs.', [480, 960, 1280]),
  'baby-sleep-first-year': imprint('baby-sleep-first-year', 'Sophia’s first year of sleep. Bands of color show naps and nights across 365 fictional days.', [480, 960, 1280]),
  'ella-sleep-mandala': imprint('ella-sleep-mandala', 'Sleep Mandala. Teal, gold and coral bands trace 31 days of sleep in Ella’s third month.'),
  'fresh-again': imprint('fresh-again', 'Fresh Again with Ella. Seven diapers on a clothesline show 76 changes in her second week.'),
  'arm-day': imprint('arm-day', 'Every Day Was Arm Day. Four smiling and sleepy kettlebells show how Ella’s weight changed over her first three months.'),
  'we-just-changed-you': imprint('we-just-changed-you', 'Luna, we just changed you. Two smiling diapers say “All done!” and “Encore!” after changes three minutes apart in a fictional week.'),
  'watch-home': screen('watch-home', 416, 496, 'Sam’s Watch dashboard shows a 42-minute nap in progress, a 4 oz bottle and a diaper change.'),
  'watch-sleep': screen('watch-sleep', 416, 496, 'The sleep timer reads 42m 53s. Woke up ends the nap.'),
  'watch-log': screen('watch-log', 416, 496, 'Nubo on Apple Watch shows the last formula feed, a Log formula button and Saved on iPhone.'),
  'watch-diaper': screen('watch-diaper', 416, 496, 'The last diaper change was 56 minutes ago. Pee and Poop are the two logging options.'),
  'sleep-window': card('sleep-window', 436, 'Example Sleep Forecast. Sleep likely around 11:55 AM. Wind down around 11:45 AM.'),
  'voice-examples': screen('voice-examples', 640, 954, 'Voice review cards for a one-hour nap, a two-ounce bottle of pumped milk, a diaper change and an observation.'),
  'handoff-owner': card('handoff-owner', 319, 'On your iPhone, a 3 oz bottle logged at 2:14 AM.'),
  'handoff-partner': card('handoff-partner', 319, 'On your partner’s Android phone, the same 3 oz bottle at 2:14 AM.'),
  'voice-review': card('voice-review', 337, 'A voice entry ready to review in Nubo on iPhone. Formula, 3.0 oz at 2:14 AM.'),
  'quick-formula-empty': card('quick-formula-empty', 356, 'The Formula feed button in Quick Actions before the first log.'),
  'quick-formula-one': card('quick-formula-one', 356, 'One tap adds 1 oz of formula.'),
  'quick-formula-two': card('quick-formula-two', 356, 'Two taps bring the same bottle to 2 oz.'),
  'voice-result': card('voice-result', 337, 'Nubo’s voice review shows the spoken example and one 3 oz formula feed at 2:14 AM.'),
  'quick-formula-tapped': card('quick-formula-tapped', 356, 'The Formula feed button shows 3 oz logged just now.'),
  'quick-formula': card('quick-formula', 356, 'Quick Actions shows a 3 oz formula feed 14 minutes ago and today’s total of one feed.'),
  'nursing-total': card('nursing-total', 311, 'A caregiver sees 14 minutes of nursing, from 3:14 to 3:28 AM.'),
  'nursing-detail': card('nursing-detail', 440, 'Full nursing details show 8 minutes on the left and 6 on the right, 14 minutes total.'),
  'private-pump': card('private-pump', 262, 'A private 20-minute pump session from 1:14 to 1:34 AM, with 2 oz from each side.'),
  'shared-milk': card('shared-milk', 319, 'A separate 3 oz bottle of pumped milk logged at 2:14 AM.'),
  'sleep-history': card('sleep-history', 311, 'A logged 41-minute nap from 9:14 to 9:55 AM.'),
  'journal-rhythm': card('journal-rhythm', 1761, 'A sample week in the free sleep rhythm chart. Each column shows one day, with purple blocks for logged naps and nighttime sleep.', 1200),
  'journal-quantity': card('journal-quantity', 1763, 'Journal shows 81 hours and 37 minutes of sleep logged over seven fictional days. The highest daily total was 13 hours and 27 minutes.', 1200),
  'remote-nap': null,
  'nara-review': card('nara-review', 2348, 'Nubo on iPhone previews four new logs from a fictional Nara Baby export before creating a profile.'),
  'huckleberry-review': card('huckleberry-review', 2250, 'Nubo on Android previews four new logs from a fictional Huckleberry export and explains which time zone it uses.'),
  'huckleberry-iphone': card('huckleberry-iphone', 2348, 'Nubo on iPhone recognizes a Huckleberry export and offers to create a new child profile.'),
  'import-logs': card('import-logs', 637, 'Imported logs in Nubo on iPhone show a 3 oz bottle at 2:14 AM and a wet diaper at 2:30 AM.'),
} as const satisfies Record<string, DiscoveryImage | null>;

export const featuredImprints = [
  { title: 'Sleep Mandala', caption: 'A month of sleep', image: media['ella-sleep-mandala'] },
  { title: 'Fresh Again with Ella', caption: 'A week of diaper changes', image: media['fresh-again'] },
  { title: 'Every Day Was Arm Day', caption: 'Three months of growth', image: media['arm-day'] },
];
