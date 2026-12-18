import { campaignImages, timelineIcons } from './visuals';

export const handoffLogs = [
  { time: '3:10 AM', label: 'Bottle feed', detail: '3 oz', icon: timelineIcons.bottle },
  { time: '2:55 AM', label: 'Wet diaper', icon: timelineIcons.wetDiaper },
] as const;

export const careMoments = [
  {
    id: 'away', tab: 'Phone upstairs', alias: 'night moment-night',
    title: 'Made for messy changes and midnight feeds.',
    mobileTitle: 'Hands full at midnight?',
    setup: 'Your hands are full and your phone is upstairs.',
    action: 'Tap the button you need. Nubo Remote saves the time, even out of Bluetooth range.',
    mobileAction: 'Log a feed without reaching for your phone.',
    image: campaignImages.nightTable,
    alt: 'Nubo Remote and a bottle sit within reach of a parent beside a bassinet.',
    position: '69% bottom', mobilePosition: 'center bottom',
    direction: 'Keep the bottle, Remote, and parent together in the warm lamplight.',
  },
  {
    id: 'grandma', tab: 'Grandma’s turn',
    title: 'No app to learn just to help out.',
    mobileTitle: 'No app to learn.',
    setup: 'Grandma just changed a diaper. She taps the same wet diaper button you do.',
    action: 'After sync, you’ll see the change on your family’s shared timeline.',
    mobileAction: 'Grandma can log a wet diaper in one tap.',
    image: campaignImages.careHandoff,
    alt: 'Grandma holds the baby beside the baby’s mother.',
    position: '42% 43%', mobilePosition: '42% 20%',
    direction: 'Keep both generations and the baby in the crop.',
  },
  {
    id: 'checkup', tab: 'At the checkup',
    title: 'How much did your baby drink yesterday?',
    mobileTitle: 'At the checkup',
    setup: 'It’s hard to remember every bottle.',
    action: 'Check amounts and daily totals in the Nubo app.',
    mobileAction: 'See bottle amounts and daily totals.',
    image: '/images/nubo-care-baby-visit-v7-960.webp',
    alt: 'A parent holding a baby speaks with the pediatrician.',
    position: '83% center', mobilePosition: '83% 18%',
    direction: 'Show the parent and pediatrician in conversation.',
  },
] as const;
