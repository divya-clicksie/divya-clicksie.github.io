import { handoffLogs } from './care-moments';

const bottle = handoffLogs[0];
export const bottleEntry = `${bottle.label} · ${bottle.detail} · ${bottle.time}`;

// Each row is the vertical center of the highlighted controls as a percentage of the photo height.
export const buttonPanels = [
  {
    id: 'bottle', tab: 'Bottles', row: 61,
    title: 'How much was in that bottle?',
    action: 'Choose the amount per tap in the app. At one ounce per tap, three taps log three ounces.',
    result: bottleEntry,
    alt: 'Formula and pumped milk buttons on Nubo Remote.',
  },
  {
    id: 'nursing', tab: 'Nursing', row: 48,
    title: 'Which side did you start on?',
    action: 'Tap the side you start on. Tap the other side to switch. Double-tap to finish.',
    result: 'Left 8 min · Right 6 min',
    alt: 'Left and right nursing buttons on Nubo Remote.',
  },
  {
    id: 'sleep', tab: 'Sleep', row: 33,
    title: 'How long was that nap?',
    action: 'Tap Sleep when your baby drifts off. Tap Awake when they wake up.',
    result: 'Nap · 45 min · 9:15 AM',
    alt: 'Awake and Sleep buttons on Nubo Remote.',
  },
  {
    id: 'diaper', tab: 'Diapers', row: 78,
    title: 'Another diaper change?',
    action: 'Tap the wet or dirty diaper button. Tap both for a mixed diaper.',
    result: `${handoffLogs[1].label} · ${handoffLogs[1].time}`,
    alt: 'Dirty and wet diaper buttons on Nubo Remote.',
  },
  {
    id: 'custom', tab: 'Custom', row: 15.7,
    title: 'What else do you track?',
    action: 'In the app, set the + button to log tummy time, dry diapers, playtime, or walks.',
    result: 'Tummy time · 10:15 AM',
    alt: 'The customizable plus button at the top right of Nubo Remote is highlighted.',
  },
] as const;
