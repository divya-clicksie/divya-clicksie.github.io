import { campaignImages, timelineIcons } from './visuals';

export const handoffLogs = [
  { time: '7:10 AM', label: 'Bottle feed', detail: '3 oz', icon: timelineIcons.bottle },
  { time: '6:45 AM', label: 'Wet diaper', icon: timelineIcons.wetDiaper },
] as const;

export const careMoments = [
  {
    id: 'night', tab: '3 a.m. feed', alias: 'night',
    title: 'It’s 3 a.m. Your baby is finally settling.',
    mobileTitle: 'One tap at 3 a.m.',
    mobilePosition: 'center bottom',
    setup: 'The feed’s done. You’d rather leave your phone down.',
    action: 'Tap Nubo Remote to save the feed.',
    image: campaignImages.nightTable,
    alt: 'A parent sits beside the bassinet after a feed. A bottle and Nubo Remote sit on the lamplit table.',
    position: '69% bottom',
    direction: 'Use the nighttime campaign master. Keep the bassinet, bottle, and Remote visible together. For a new shot, put the phone face down beside the Remote and keep the parent’s attention on the baby.',
  },
  {
    id: 'handoff', tab: 'Next shift', alias: 'care',
    title: 'Your partner takes the next shift.',
    mobileTitle: 'A smoother handoff.',
    mobilePosition: '50% 20%',
    setup: 'When was the last bottle? How much?',
    action: 'After sync, your partner can check the shared timeline.',
    image: '/images/nubo-home-comforting-v1-768.webp',
    alt: 'A parent holds and comforts their baby at home.',
    position: '50% 36%',
    direction: 'Use the parent-and-baby photo as a layout reference. For the final image, show the incoming caregiver taking over and use two enlarged entries from the actual shared timeline. Include a recorded bottle amount and timestamp.',
  },
  {
    id: 'grandma', tab: 'Grandma’s turn',
    title: 'Grandma is watching the baby today.',
    mobileTitle: 'Grandma can log it, too.',
    mobilePosition: '42% 20%',
    setup: 'She’s just changed a diaper.',
    action: 'She taps the diaper button and gets back to your baby.',
    image: campaignImages.careHandoff,
    alt: 'A grandmother cradles the baby beside the baby’s mother.',
    position: '42% 43%',
    direction: 'Use the three-generation still as a layout reference. For final artwork, show Grandma tapping the real Remote on a surface within her reach after a change. Keep the baby and the device in separate areas of the frame.',
  },
  {
    id: 'checkup', tab: 'Doctor Visit',
    title: 'The pediatrician asks about feeds and sleep.',
    mobileTitle: 'Trends ready for the visit.',
    mobilePosition: '83% 18%',
    setup: 'The last few days blur together.',
    action: 'The Nubo app gives you a summary and shows trends from your logs.',
    image: '/images/nubo-care-baby-visit-v7-960.webp',
    alt: 'A parent holds their baby while talking with the pediatrician.',
    position: '83% center',
    direction: 'Use the pediatrician and family photo. If adding an app detail, show a feeding or sleep trend from a demo profile. Keep the doctor and parent in conversation.',
  },
] as const;
