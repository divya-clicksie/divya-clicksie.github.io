// The mockup routes only run under Astro dev. Serve their image files directly
// so draft photography stays out of the public production bundle.
const imageRoot = '/src/amazon-a-plus/images/';

export const remotePhoto = '/images/hero-device.webp';
export const rhythmScreenshot = '/images/appscreens/nubo-noticed.webp';

export const timelineIcons = {
  bottle: imageRoot + 'events/Icon_Bottle.svg',
  wetDiaper: imageRoot + 'events/Icon_Pee.svg',
  sleep: imageRoot + 'events/Icon_Sleep.svg',
};

export const campaignImages = {
  appIcon: imageRoot + 'nubo-app-icon.png',
  appHome: imageRoot + 'nubo-home-screen.png',
  hero: imageRoot + 'campaign-hero.webp',
  heroSmall: imageRoot + 'campaign-hero-840.webp',
  heroMobile: imageRoot + 'campaign-hero-mobile.webp',
  heroMobileSmall: imageRoot + 'campaign-hero-mobile-840.webp',
  buttonMacro: imageRoot + 'button-macro.webp',
  nightTap: imageRoot + 'night-tap.webp',
  nightFeedHero: imageRoot + 'night-feed-hero.webp',
  morningHandoff: imageRoot + 'morning-handoff.webp',
  nightFeed: imageRoot + 'night-feed.webp',
  nightTable: imageRoot + 'night-table.webp',
  nightTableSmall: imageRoot + 'night-table-840.webp',
  nightSettle: imageRoot + 'night-settle.webp',
  careHandoff: imageRoot + 'three-generation-handoff.webp',
  careClose: imageRoot + 'three-generation-portrait.webp',
  tabletop: imageRoot + 'gallery-tabletop.webp',
  diaryLogbook: imageRoot + 'diary-logbook-modern.webp',
  echoShow: imageRoot + 'echo-show-clean.png',
  flatAngle: imageRoot + 'nubo-flat-angle.webp',
};
