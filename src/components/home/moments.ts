import { scenarios, type Card } from './scenarios';
import { homePosts } from '../../data/homePosts';
import { forecastOffer, hasForecasts } from '../../data/productFacts';
import type { EditorialArt } from '../../data/editorialMedia';
import type { homeDemos } from '../../data/homeDemos';

export const filters = {
  latest: 'What’s new',
  new: 'New baby',
  feeding: 'Feeding',
  sleep: 'Sleep',
  shifts: 'We take turns',
  care: 'Grandma & sitters',
  work: 'Back at work',
  tech: 'Hands full',
};
export const firstPage = 6;

// Keep the first two rows useful on their own. The last row is optional.
// Refresh the opening selection when new product stories are ready.
// Keep ask-formula out of the homepage until Ask Nubo is available to everyone.
export const order: Record<keyof typeof filters, string[]> = {
  latest: [
    'why-life-signature', 'overnight', 'daycare-sheet',
    'flight', 'yawn', 'pump-sides',
    'watch-nap', 'evening-sitter', 'encore',
  ],
  new: [
    'midnight-bottle', 'onehand', 'nursing-clock',
    'quick-taps', 'voice-newborn', 'ember-night',
    'twins', 'milk-stats', 'encore',
  ],
  feeding: [
    'nursing-clock', 'quick-taps', 'two-milks',
    'widget-feed', 'pump-sides', 'milk-stats',
    'interval', 'midnight-bottle', 'sitter-view',
  ],
  sleep: [
    'yawn', 'why-life-signature', 'handoff',
    'watch-nap', 'overnight', 'twins',
    'widget-grandma', 'grandma-book', 'sleep-mandala',
  ],
  shifts: [
    'midnight-bottle', 'overnight', 'handoff',
    'song', 'pump-sides', 'share-shift',
    'live-glance', 'ember-night', 'share-unlimited',
  ],
  care: [
    'handoff', 'evening-sitter', 'sitter-drawer',
    'quick-taps', 'sitter-view', 'weekend',
    'widget-grandma', 'grandma-book', 'first-laugh',
  ],
  work: [
    'work-return', 'daycare-voice', 'pump-sides',
    'live-glance', 'daycare-sheet', 'widget-feed',
    'song', 'interval', 'milk-stats',
  ],
  tech: [
    'onehand', 'voice-newborn', 'night-feed-hero',
    'watch-nap', 'alexa-hands', 'quick-taps',
    'flight', 'live-glance', 'widget-feed',
  ],
};

type Art = keyof typeof homeDemos;
type Moment = [
  Art, EditorialArt,
  string, string, string, string,
];
const stories: Moment[] = [
  ['share-shift', 'share-shift',
    'Caregiver sync', 'Your partner’s', 'finally asleep.',
    'Let them sleep. Your shared log shows the time and amount of the last bottle.'],
  ['nursing-clock', 'nursing-secret',
    'Nursing timers', 'Was it the left', 'or the right?',
    'The underline marks the last side you used. Tap the side you’re nursing on to start the timer.'],
  ['onehand', 'onehand',
    'One-handed controls', 'Baby’s got', 'one of your arms.',
    'Choose your free hand in Nubo’s settings. The logging buttons move within reach of that thumb.'],
  ['voice-newborn', 'voice-newborn',
    'Voice logging', 'You fed her.', 'The log can wait.',
    'Tap the mic and describe wake-up, a diaper change and a bottle together. Review all three before saving.'],
  ['handoff', 'handoff',
    'Shared nap timer', 'You start the nap.', 'Grandma takes over.',
    'Start the nap timer on your iPhone. Grandma can stop it on her Android when your baby wakes.'],
  ['yawn', 'yawn',
    'Sleep Forecasts', 'One more block', 'before nap time?',
    'See when your baby might be ready to wind down. ' + forecastOffer],
  ['ember-night', 'ember-night',
    'Nighttime logging', 'It’s 3 AM.', 'Let’s keep it dark.',
    'Log the next bottle in dark mode. Nubo Plus adds Midnight Ember, a soft red screen you can schedule for the night shift.'],
  ['night-feed-hero', 'night-feed-hero',
    'Nubo Remote', 'Your phone is', 'across the room.',
    'Press a button on Nubo Remote to log a bottle, nap or diaper change. The Remote is sold separately.'],
  ['milk-stats', 'voice-review',
    'Bottle totals', '“How much by', 'bottle today?”',
    'At her checkup, open the Journal to see today’s logged bottles and the total so far.'],
  ['sleep-mandala', 'why-life-pillars',
    'Nubo Imprints', 'A month of sleep', 'in one picture.',
    'Turn the naps and nights you logged into a keepsake you can save, share or print at home.'],
  ['pump-sides', 'pump-sides',
    'Private pumping', 'The bottle’s shared.', 'Your pump log isn’t.',
    'With separate accounts, your partner sees the bottle you log for your baby. Your pumping sessions stay private.'],
  ['share-unlimited', 'share-unlimited',
    'Temporary access', 'Heading out', 'for a few hours?',
    'Choose how long Grandma or a sitter can see the log and whether to include the last 24 hours.'],
  ['why-life-signature', 'sleep-signal',
    'Smart Sessions', 'One little stir.', 'One nap or two?',
    'If you log two stretches of sleep close together, Nubo can group them automatically and leave the gap out of the total.'],
  ['alexa-hands', 'alexa-hands',
    'Alexa', 'Two hands full.', 'A bottle to log.',
    'With Nubo Plus, tell Alexa how much your baby drank while you hold them.'],
  ['live-glance', 'live-shift',
    'Live Activities', 'When was her', 'last feed?',
    'With Nubo Plus, glance at your iPhone Lock Screen to see how long it’s been since her last feed.'],
];
const originals: Card[] = stories.flatMap(([art, photo, topic, title, emphasis, copy]) => {
  const post = homePosts.find(item => item.art === art);
  if (!post || (art === 'yawn' && !hasForecasts)) return [];
  return [{ post, photo, topic, title, emphasis, copy }];
});

// Render each demo once, in default order for the static homepage.
const options = new Map([...originals, ...scenarios].map(card => [card.post.art, card]));
export const moments = [...new Set(Object.values(order).flat())].flatMap(id => options.get(id) ?? []);
