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
    'Quick Actions shows the last logged bottle and how long ago it happened. Open the card to see the past 24 hours, even across midnight.',
    'Track feeds for free. Log nursing by duration per side and formula or pumped milk by volume. Brief pauses and repeated side switches stay within one nursing session.',
    'Track the duration of naps and nighttime sleep for free. Nubo detects wake windows from your logs. Nubo Intelligence automatically tracks sleep interruptions and groups interrupted sleep into one session.',
    `Free ${productFacts.smartSessions.name}. ${productFacts.smartSessions.benefit} ${productFacts.smartSessions.caveat}`,
    'Free tracking for dry, wet, dirty and mixed diapers. Record diaper rash separately as a symptom.',
    'Free activity tracking for tummy time, walks, playtime, baths and reading, with optional notes.',
    'Save observations as voice or text notes. Nubo Intelligence can generate titles and tags on your phone.',
    `${productFacts.intelligence.benefit} Nubo Intelligence includes ${intelligenceFeatures.map(feature => feature.name).join(', ')}.`,
    'Free English voice logging on your phone, even offline. Review the entry before saving.',
    'Free Apple Watch logging with a paired iPhone',
    'Reminders are free. Auto Reminders based on logged activities require Nubo Plus.',
    'Free sharing with unlimited caregivers. Sign in separately and scan a QR code to join. Start a nap timer on one phone and stop it on another after sync.',
    `Free ${productFacts.temporaryCaregiverAccess.name} on iPhone and Android. ${productFacts.temporaryCaregiverAccess.benefit} ${productFacts.temporaryCaregiverAccess.caveat}`,
    `Free private pumping with sign-in ${pumpingQualifier || 'on iPhone and Android'}. Track pumping duration and milk volume for each side. Log pumped milk feeds separately on your baby’s timeline.`,
    ...(hasNursingControls ? [`Free nursing privacy controls${onDevice(nursingQualifier)}. ${productFacts.nursing.benefit} ${productFacts.nursing.caveat}`] : []),
    ...(hasPlusSharing ? [`${productFacts.plusSharing.benefit} ${productFacts.plusSharing.caveat}`] : []),
    'Free CSV import of supported Nara Baby and Nubo records on iPhone and Android',
    ...(hasHuckleberryImport ? [`Free CSV import of supported Huckleberry records ${huckleberryQualifier || 'on iPhone and Android'}`] : []),
    'Free CSV export of baby logs on iPhone and Android',
    ...(hasForecasts ? [`Free Sleep Forecasts${onDevice(forecastsQualifier)}. ${productFacts.forecasts.benefit} ${productFacts.forecasts.caveat}`] : []),
    ...(hasImprints ? [`${productNames.imprints}${onDevice(imprintsQualifier)}. ${productFacts.imprints.benefit} ${productFacts.imprints.caveat}`] : []),
  ],
  offers: { '@type': 'Offer', name: 'Free app', price: '0', priceCurrency: 'USD', url: site + links.free },
  installUrl: stores,
  downloadUrl: stores,
};
