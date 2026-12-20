import { appStoreURL, links, playStoreURL, productNames } from './destinations';
import {
  hasForecasts, forecastsQualifier, hasHuckleberryImport, huckleberryQualifier,
  hasImprints, imprintsQualifier, hasNursingControls, nursingQualifier, hasPlusSharing,
  intelligenceFeatures, onDevice, productFacts, pumpingQualifier,
} from './productFacts';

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
  featureList: [
    'Free tracking for feeds, sleep and diapers',
    `${productFacts.intelligence.benefit} It powers ${intelligenceFeatures.map(feature => feature.name).join(', ')}.`,
    'Free English voice logging on your phone, even offline. Review the entry before saving.',
    'Free Apple Watch logging with a paired iPhone',
    'Free sharing with unlimited caregivers. Sign in separately and scan a QR code to join. Start a nap timer on one phone and stop it on another after sync.',
    `Free private pumping with sign-in ${pumpingQualifier || 'on iPhone and Android'}. Shared bottles are separate entries.`,
    ...(hasNursingControls ? [`Free nursing privacy controls${onDevice(nursingQualifier)}. ${productFacts.nursing.benefit} ${productFacts.nursing.caveat}`] : []),
    ...(hasPlusSharing ? [`${productFacts.plusSharing.benefit} ${productFacts.plusSharing.caveat}`] : []),
    'Free CSV import of supported Nara Baby and Nubo records on iPhone and Android',
    ...(hasHuckleberryImport ? [`Free CSV import of supported Huckleberry records ${huckleberryQualifier || 'on iPhone and Android'}`] : []),
    'CSV export requires Nubo Plus',
    ...(hasForecasts ? [`Free Sleep Forecasts${onDevice(forecastsQualifier)}. ${productFacts.forecasts.benefit} ${productFacts.forecasts.caveat}`] : []),
    ...(hasImprints ? [`${productNames.imprints}${onDevice(imprintsQualifier)}. ${productFacts.imprints.benefit} ${productFacts.imprints.caveat}`] : []),
  ],
  offers: { '@type': 'Offer', name: 'Free app', price: '0', priceCurrency: 'USD', url: site + links.free },
  installUrl: stores,
  downloadUrl: stores,
};
