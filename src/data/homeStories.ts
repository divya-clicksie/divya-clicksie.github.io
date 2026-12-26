import { homePosts } from './homePosts';
import type { homeDemos } from './homeDemos';
import { forecastMinimumAge, forecastsQualifier, hasForecasts, onDevice } from './productFacts';

type Art = keyof typeof homeDemos;

// The first three available cards form a row. Later choices cover release-specific gaps.
const available = new Set(homePosts.map(post => post.art));
function chapter(title: string, ...choices: Art[]) {
  return { title, cards: choices.filter(art => available.has(art)).slice(0, 3) };
}

export const homeStories = [
  {
    label: 'I’m a new mom',
    icon: 'heart',
    title: 'One feed at a time',
    intro: 'When the days blur together, it helps to have a place to put the little details.',
    chapters: [
      chapter('Logging those first feeds', 'nursing-clock', 'voice-review', 'voice-newborn'),
      chapter('When sleep comes in short stretches', 'nap', 'why-life-signature', 'ember-night', 'rhythm'),
      chapter('What stays private when I share?', 'pump-sides', 'nursing-secret', 'privacy-hands'),
      chapter('Questions for the first checkup', 'voice-whisper', 'diapers', 'journal'),
    ],
    closing: 'Start with one little detail',
    next: 'Log feeds, diapers and naps for free. No account needed.',
  },
  {
    label: 'We take turns',
    icon: 'moon',
    title: 'Your turn with the baby',
    intro: 'It’s 2 AM. Your partner finally fell asleep. You can check the last feed without waking them.',
    chapters: [
      chapter('What happened while I slept?', 'share-shift', 'nap', 'diapers'),
      chapter('Getting through the night feed', 'ember-night', 'nursing-clock', 'night-feed-hero', 'onehand'),
      chapter('Catching up in the morning', 'voice-newborn', 'milk-stats', 'message-note'),
    ],
    closing: 'Share the next night shift',
    next: 'Sign in and invite your partner. You can both log and share feeds, naps and diapers for free.',
  },
  {
    label: 'Grandma’s helping',
    icon: 'glasses',
    title: 'An afternoon with Grandma',
    intro: 'The baby is halfway through a nap when Grandma arrives. She can take it from here.',
    chapters: [
      chapter('Sharing the log with Grandma', 'handoff', 'share-unlimited', 'privacy-hands', 'share-shift'),
      chapter('A bottle, a game and a walk', 'voice-review', 'expect-grin', 'bag'),
      chapter('Little things to tell you about', 'tummy', 'reading', 'message-note'),
    ],
    closing: 'Invite Grandma for the weekend',
    next: 'Sign in and invite Grandma for free. You can give her access for just the weekend.',
  },
  {
    label: 'I’m a caregiver',
    icon: 'people',
    title: 'An evening with the baby',
    intro: 'When the family heads out, you’ll want the last feed, the bedtime routine and a number to call.',
    chapters: [
      chapter('What do I need before they leave?', 'vault', 'milk-stats', 'message-note'),
      chapter('Logging a bottle and a diaper change', 'onehand', 'voice-review', 'voice-newborn'),
      chapter('From bath time to bedtime', 'bath', 'reading', 'sounds', 'nap'),
    ],
    closing: 'Join the family’s baby log',
    next: 'Sign in and accept the family’s invitation. You can log feeds, naps and diaper changes for free.',
  },
  {
    label: 'I love smart tech',
    icon: 'watch',
    title: 'When your hands are full',
    intro: 'Tap Nubo Remote when your baby falls asleep, log a bottle by voice or check the last feed on your iPhone Lock Screen.',
    chapters: [
      chapter('Leave your phone in your pocket', 'watch', 'remote-nap', 'alexa-hands', 'night-feed-hero'),
      chapter('Check the last feed or set a reminder', 'widget-home', 'live-glance', 'reminders', 'milk-stats'),
      chapter('When you have one hand free', 'preferences', 'onehand', 'voice-newborn'),
    ],
    closing: 'Start with the phone you have',
    next: 'Quick Log, in-app voice logging and Home Screen widgets are free.',
  },
  {
    label: 'Nubo Intelligence',
    icon: 'sparkles',
    title: 'What can a few logs tell you?',
    intro: 'Catch up by voice after a busy morning. Your phone turns your words into entries and looks for changes in your baby’s routine.',
    chapters: [
      chapter('How Nubo makes sense of your entries', 'voice-newborn', 'voice-mic', 'why-life-signature'),
      chapter('What Nubo can estimate or compare', hasForecasts ? 'yawn' : 'rhythm', 'growth-door', 'notice-look', 'advanced'),
    ],
    closing: 'Try your first voice entry',
    next: hasForecasts
      ? `Voice logging in English is free. Personalized nap and bedtime predictions${onDevice(forecastsQualifier)} are free for babies ${forecastMinimumAge}.`
      : 'Log a feed by voice in English for free, even when you’re offline.',
  },
].map(story => ({
  ...story,
  chapters: story.chapters.filter(row => row.cards.length === 3),
})).filter(story => story.chapters.length);
