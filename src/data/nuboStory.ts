import { forecastMinimumAge, hasForecasts } from './productFacts';

export const founderQuote = '“My husband and I were already exhausted. Every baby tracker we tried felt like another job. We just wanted an easier way to take care of our baby together.”';
export const founderCredit = 'Divya, mom, engineer and founder of Nubo';
export const founderStory = 'The trackers Divya and her husband tried gave them one more reason to pick up their phones when they wanted to focus on their baby. They saw how useful a smartphone could be for keeping each other informed, and wanted those benefits with as little screen time as possible. They couldn’t find a tracker that combined simplicity, intelligence and privacy in this way, so they created Nubo.';

export const philosophyIntro = 'We built Nubo to be a second memory for tired parents. We want families to get the benefits of a shared baby timeline while spending as little time on their phones as possible. Find the answer you need, put the phone down and get back to your baby.';

export const privateStorage = 'Nubo keeps no permanent copy of your baby’s routine care logs on its servers. Records live on caregivers’ phones. Nubo saves encrypted backups to your connected iCloud or Google Drive account. Check Last Backup in Settings → Backup & Restore. Shared updates are encrypted on your phone and held temporarily by Nubo for delivery to approved caregivers.';

export const designPrinciples = [
  {
    title: 'Beautifully simple',
    description: 'Every interaction is designed to take as little time as possible. Log with a tap, catch up by voice or use the optional Remote while your phone stays dark. After sync, either parent can see at a glance when the last feed happened, how much the baby drank and how long ago it was, even across midnight.',
    href: '/blog/product/designing-a-second-memory-for-tired-parents/',
    link: 'How we design for tired parents',
  },
  {
    title: 'Remarkably intelligent',
    description: `Bring useful information to the surface when parents need it. Nubo Noticed highlights changes in recorded routines${hasForecasts ? `, and Sleep Forecasts estimates the next nap or bedtime for babies ${forecastMinimumAge}` : ''}. Parents can plan their day without having to compare logs and charts themselves.`,
    href: '/blog/product/nubo-intelligence/',
    link: 'Explore Nubo Intelligence',
  },
  {
    title: 'Private by design',
    description: `${privateStorage} English voice processing happens on your phone, and private pumping records stay separate from the shared timeline.`,
    href: '/blog/privacy/nubo-privacy-architecture/',
    link: 'Why we keep your baby’s history on your phones',
  },
];
