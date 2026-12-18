import { handoffLogs } from './care-moments';

const bottle = handoffLogs[0];
export const bottleEntry = `${bottle.label} · ${bottle.detail} · ${bottle.time}`;

// Each row is the vertical center of the highlighted controls as a percentage of the photo height.
export const buttonPanels = [
  {
    id: 'bottle', tab: 'Bottles', row: 61,
    title: 'Three ounces. Three presses.',
    action: 'At 1 oz per press in the app, three quick presses on Formula log 3 oz. For a pumped milk feed, use the other bottle button.',
    result: bottleEntry,
    alt: 'Formula and pumped milk buttons on Nubo Remote.',
  },
  {
    id: 'nursing', tab: 'Nursing', row: 48,
    title: 'Which side did you start on?',
    action: 'Press the side you start on. Press the other side to switch. Double-press the current side to finish.',
    result: 'Left 8m · Right 6m',
    alt: 'Left and right nursing buttons on Nubo Remote.',
  },
  {
    id: 'sleep', tab: 'Sleep', row: 33,
    title: 'How long was that nap?',
    action: 'Press Sleep when your baby drifts off. Press Awake when those eyes open.',
    result: 'Nap · 12m · 1:08 PM',
    alt: 'Awake and Sleep buttons on Nubo Remote.',
  },
  {
    id: 'diaper', tab: 'Diapers', row: 78,
    title: 'Another diaper change?',
    action: 'Press the wet or dirty diaper button. Press both for a mixed diaper.',
    result: `${handoffLogs[1].label} · ${handoffLogs[1].time}`,
    alt: 'Dirty and wet diaper buttons on Nubo Remote.',
  },
] as const;
