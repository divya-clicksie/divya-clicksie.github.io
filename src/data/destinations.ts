// Keep store buttons, metadata and comparisons on the same direct destinations.
export const appStoreURL = 'https://apps.apple.com/us/app/baby-tracker-nubo-newborn-log/id1667461158';
export const playStoreURL = 'https://play.google.com/store/apps/details?id=com.clicksie.nuboapp';
export const amazonURL = 'https://www.amazon.com/nubo-Newborn-Activity-Tracker-Color/dp/B0CJLNBG4P?maas=maas_adg_465D5CB69C73F660B7AD38831E2D680B_afap_abs&ref_=aa_maas&tag=maas';
export const alexaURL = 'https://www.amazon.com/Clicksie-LLC-Nubo-Baby-Tracker/dp/B0FJ2N8XKB';
export const amazonReviewsURL = amazonURL + '#customerReviews';
export const amazonCustomerReviewURL = 'https://www.amazon.com/portal/customer-reviews/srp/-/R2F11GT810G61O';

export const productNames = {
  app: 'Nubo Baby Tracker',
  plus: 'Nubo Plus',
  remote: 'Nubo Remote',
  imprints: 'Nubo Imprints',
} as const;

export const phoneRequirements = {
  ios: 'iOS 18 or later',
  android: 'Android 11 or later',
} as const;

// Apple lists these as Monthly Premium and Yearly Premium. A listing does
// not guarantee an offer at checkout. Never transfer US prices to Play.
export const prices = {
  ios: { monthly: '$8.99', yearly: '$39.99', currency: 'USD', url: appStoreURL },
  android: null,
  remote: { retail: 109, amazon: 89, currency: 'USD' },
} as const;

export const links = {
  downloads: '/app/#app-downloads',
  intelligence: '/intelligence/',
  askNuboBetaContact: '/contact/#ask-nubo-beta',
  intelligenceGuide: '/blog/product/nubo-intelligence/',
  voice: '/app/#voice',
  quickLog: '/app/#quick-log',
  voiceGuide: '/blog/tracking/catch-up-baby-logging-after-the-fact/',
  sleep: '/app/#sleep',
  careTiming: '/faq/#feed-and-diaper-timing',
  sleepGuide: '/blog/product/why-nubo-does-not-predict-your-baby/',
  watch: '/app/#watch',
  sharing: '/app/#share',
  signInGuide: '/blog/privacy/why-nubo-asks-you-to-sign-in/',
  migration: '/app/#switch',
  releases: '/app/#releases',
  free: '/free-baby-tracker/',
  plus: '/pricing/#plus',
  remote: '/pricing/#remote',
  afterPlus: '/faq/#billing',
  nursing: '/caregivers/#nursing',
  familyPlus: '/caregivers/#plus',
  apps: '/compare/#apps',
  huckleberry: '/blog/tracking/free-huckleberry-alternative/',
  nara: '/blog/tracking/free-nara-baby-alternative/',
  nighp: '/blog/tracking/free-nighp-baby-tracker-alternative/',
} as const;
