export const storePath = '/amazon-brand-store/';
export const buildNotesPath = `${storePath}production/`;
export const amazonProduct = 'https://www.amazon.com/dp/B0CJLNBG4P';
export const amazonStoreGuide = 'https://advertising.amazon.com/resources/ad-specs/stores';
export const amazonMobileGuide = 'https://advertising.amazon.com/library/guides/six-tips-to-optimize-your-store-for-mobile';

export const hero = {
  name: 'Nubo Remote',
  headline: ['Log baby care', 'in one tap.'],
  body: 'Track feeds, sleep, and diapers without opening your phone.',
  action: 'Shop Nubo Remote',
  alt: 'A parent cradles a sleeping newborn near a wall-mounted Nubo Remote.',
};

export const product = {
  title: 'Nubo Remote',
  body: 'A screen-free baby tracker with dedicated buttons for everyday care.',
  action: 'View on Amazon',
  alt: 'Front of Nubo Remote with its white care buttons and teal trim.',
};

export const workflow = {
  title: 'From one tap to one shared timeline.',
  steps: [
    {
      id: 'tap', title: 'Tap to log care',
      body: 'Press a dedicated button when a feed, sleep, or diaper change happens.',
      alt: 'A finger presses the bottle button on Nubo Remote.',
    },
    {
      id: 'sync', title: 'See it in the app',
      body: 'Your logs sync over Bluetooth when a paired phone is nearby.',
      alt: 'A sample Nubo timeline shows a bottle feed, wet diaper, and sleep entry.',
    },
    {
      id: 'share', title: 'Hand off care',
      body: 'Invite caregivers to see the same timeline and pick up where you left off.',
      alt: 'A grandmother holds a sleeping newborn with the baby’s mother beside her.',
    },
  ],
} as const;

export const insights = {
  name: 'Nubo Intelligence',
  title: 'Spot the little changes.',
  body: 'Nubo Noticed compares recent care logs so you can see what’s changing in your baby’s routine.',
  finding: 'More milk from bottles',
  alt: 'Sample Nubo Noticed card compares 10.5 oz of bottle milk per day with 8 oz per day.',
};

export const story = {
  title: 'Created by parents.',
  body: 'We made Nubo for the moments when you have one hand free and someone asks when the baby last ate. A simple log helps the next caregiver pick up where you left off.',
};
