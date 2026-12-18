import { campaignImages } from '../amazon-a-plus/visuals';

export const storePath = '/amazon-brand-store/';
export const buildNotesPath = `${storePath}production/`;
export const amazonProduct = 'https://www.amazon.com/dp/B0CJLNBG4P';
export const amazonStoreGuide = 'https://advertising.amazon.com/resources/ad-specs/stores';
export const amazonMobileGuide = 'https://advertising.amazon.com/library/guides/six-tips-to-optimize-your-store-for-mobile';

export const banner = ['Care.', 'Clarity.', 'Confidence.'];

export const hero = {
  name: 'Nubo Remote · Screen-free baby tracker',
  headline: ['One little tap.', 'One less thing to remember.'],
  body: 'Tap a button to log feeds, sleep and diapers without picking up your phone. See it all in one shared timeline in the free Nubo app.',
  action: 'Shop Nubo Remote',
  alt: 'Nubo Remote beside the Nubo app showing a sleep timer, recent feeds and a nursing trend.',
};

export const benefits = [
  { icon: 'phone', text: 'Free iPhone & Android app' },
  { icon: 'users', text: 'Unlimited caregivers' },
  { icon: 'sparkles', text: 'Nubo Plus included' },
] as const;

export const grandma = {
  name: 'Beautifully simple',
  headline: ['Nap. Siesta.', 'Same button.'],
  body: 'Grandma can log a nap without picking up a phone. There are buttons for feeds and diaper changes, too.',
  alt: 'A mother and grandmother cuddle a sleeping baby. A thumb presses Sleep on Nubo Remote.',
};

export const product = {
  title: 'Nubo Remote',
  body: 'Dedicated buttons for bottles, nursing, sleep and diaper changes.',
  action: 'Shop Nubo Remote',
  // Mock shopping controls only. Amazon supplies the actual price on the Store.
  price: '$89',
  listPrice: '$109',
  alt: 'Front of Nubo Remote with its white care buttons and teal trim.',
};

export const nap = {
  steps: [
    {
      button: 'sleep', time: '1:08 PM', title: ['Both eyes', 'closed.'],
      body: 'Grandma presses Sleep and puts the kettle on.',
      alt: 'Sleep is the right button in the top pair.',
    },
    {
      button: 'awake', time: '1:20 PM', title: ['Both eyes', 'open.'],
      body: 'She presses Awake. The tea is still too hot to drink.',
      alt: 'Awake is the left button in the top pair.',
    },
  ],
  label: 'One shared timeline',
  result: 'Nap · 12m',
  caption: 'It counts.',
  body: 'Nubo Remote saves both times. A nearby paired phone syncs over Bluetooth, then shares the nap with invited caregivers when online. Dad can check it when he takes over.',
} as const;

export const timeline = [
  { icon: 'wetDiaper', time: '12:30 PM', event: 'Wet diaper' },
  { icon: 'bottle', time: '12:45 PM', event: 'Bottle · 3 oz' },
  { icon: 'sleep', time: '1:08 PM', event: 'Nap · 12 min' },
] as const;

export const voice = {
  name: 'Remarkably intelligent',
  headline: ['Forgot to log it?', 'Just say it.'],
  body: 'Catching up after a busy afternoon? Tell the Nubo app what happened. It turns your words into entries for you to review.',
  example: '“She had a three-ounce bottle at twelve forty-five and a wet diaper at twelve thirty.”',
  alt: 'Sample voice log with a wet diaper at 12:30 PM and a 3 oz bottle at 12:45 PM.',
};

export const privacy = {
  name: 'Private by design',
  headline: ['Share the care.', 'Choose what stays private.'],
  body: 'Invite as many caregivers as you need. You choose whether each person sees nursing details or just the total time.',
  details: ['Pumping records always stay private.', 'The app processes voice logs on your phone.'],
  alt: 'A father holds his baby in the morning light.',
};

export const chair = {
  name: 'Magnetic mount',
  headline: ['Phone upstairs.', 'Baby asleep on you.'],
  body: 'Mount Nubo Remote by your chair, out of baby’s reach. Press Sleep now and sync when your paired phone is nearby.',
  alt: 'A parent cradles a sleeping baby beside a wall-mounted Nubo Remote.',
};

export const gift = {
  name: 'A baby shower gift',
  headline: ['The tiny socks get the “aww.”', 'This one’s for 3 AM.'],
  body: 'Nubo Remote gives parents real buttons for feeds, sleep and diaper changes in the middle of the night.',
  alt: 'An expectant parent opens a gift with Nubo Remote inside.',
};

export const night = [
  {
    name: 'The first night home',
    headline: ['One hand on baby.', 'One finger free.'],
    body: 'Press the bottle button to log the feed. The phone can stay face down.',
    image: campaignImages.appComparison,
    alt: 'A finger presses Formula beside a phone lying face down.',
  },
  {
    name: 'A few minutes later',
    headline: ['Bottle logged.', 'Back to the lullaby.'],
    body: 'Nubo Remote saves the time, even when the paired phone is out of range.',
    image: campaignImages.nightSettle,
    alt: 'A parent leans toward a baby in a bassinet by lamplight.',
  },
];

export const box = {
  headline: 'What comes with Nubo Remote?',
  items: [
    { name: 'In the box', body: 'Nubo Remote with a battery installed, a spare battery, magnetic mount, lanyard, milk volume sticker and guides.' },
    { name: 'In the free app', body: 'Everyday tracking, voice logging and unlimited caregivers on iPhone and Android. No subscription required.' },
    { name: 'Nubo Plus access', body: 'Every sync with Nubo Remote refreshes 30 days of Plus on that phone. Each caregiver can sync their own phone.' },
  ],
  alt: 'Nubo Remote in front of its retail packaging.',
};

export const insights = {
  name: 'Nubo Intelligence',
  title: 'Spot the little changes.',
  body: 'Is your baby drinking more this week? Nubo Noticed compares daily bottle averages.',
  access: 'Free on Mondays. Available every day with Nubo Plus.',
  finding: 'More milk from bottles',
  alt: 'Sample Nubo Noticed card compares 10.5 oz of bottle milk per day with 8 oz per day.',
};

export const story = {
  title: 'Created by parents.',
  body: 'We built Nubo so the next person on duty could check the last feed and let the one who logged it sleep.',
};
