import { appStoreURL, links, playStoreURL, productNames } from './destinations';
import { featureList } from './featureDiscovery';

const site = 'https://www.nubotracker.com';
const stores = [appStoreURL, playStoreURL];

export const appSchema = {
  '@type': 'MobileApplication',
  '@id': site + '/app/#app',
  name: productNames.app,
  publisher: { '@id': site + '/#organization' },
  url: site + '/app/',
  image: site + '/apple-touch-icon.png',
  operatingSystem: 'iOS, Android',
  applicationCategory: 'HealthApplication',
  description: 'Track feeds, sleep and diaper changes for free on iPhone and Android. Invite unlimited caregivers to share one timeline. Nubo Remote is optional.',
  featureList,
  offers: { '@type': 'Offer', name: 'Free app', price: '0', priceCurrency: 'USD', url: site + links.free },
  installUrl: stores,
  downloadUrl: stores,
};
