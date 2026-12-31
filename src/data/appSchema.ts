import { appStoreURL, links, playStoreURL, productNames } from './destinations';
import { positioning, productSummary } from './positioning';
import { featureList } from './featureDiscovery';

const site = 'https://www.nubotracker.com';
const stores = [appStoreURL, playStoreURL];

export const appIdentity = {
  '@type': 'MobileApplication',
  '@id': site + '/app/#app',
  name: productNames.app,
  description: productSummary,
  abstract: positioning,
};

export const appSchema = {
  ...appIdentity,
  publisher: { '@id': site + '/#organization' },
  url: site + '/app/',
  image: site + '/apple-touch-icon.png',
  operatingSystem: 'iOS, Android',
  applicationCategory: 'HealthApplication',
  featureList,
  offers: { '@type': 'Offer', name: 'Free app', price: '0', priceCurrency: 'USD', url: site + links.free },
  installUrl: stores,
  downloadUrl: stores,
};
