export const alexaCommand = '“Alexa, tell Newborn Tracker that Ella had a dirty diaper.”';
export const plusSlideFooter = 'Included with Nubo Remote. Powered by Nubo Intelligence';

export const noticedComparison = [
  { period: 'Last 3 days', amount: '10.5' },
  { period: 'Previous 7 days', amount: '8' },
] as const;

// Minutes after 8 PM, on a shared twelve-hour axis.
export const mobileRhythmExample = [
  { day: 'Mon', start: 115, end: 610 },
  { day: 'Tue', start: 125, end: 585 },
  { day: 'Wed', start: 100, end: 565 },
] as const;

export const sleepForecastExample = {
  label: 'Sleep Forecast',
  estimate: 'Sleep likely around 2:15 PM',
  mobileTime: 'Around 2:15 PM',
  preparation: 'Start winding down around 2:05 PM',
  caption: 'Illustrative preview',
} as const;

export const plusPanels = [
  {
    id: 'insights',
    tab: 'Nubo Insights',
    assetKeys: ['plus-carousel-2', 'plus-carousel-3'],
    title: 'Spot changes you might miss.',
    mobileTitle: 'Spot changes you might miss.',
    description: 'Nubo automatically spots changes in your baby’s routine before you do.',
    alt: 'Sample Nubo Noticed finding comparing recorded bottle milk across two periods.',
    art: 'Capture the HTML comparison card for both crops. Use “More milk from bottles” and two daily averages, 10.5 oz over the last 3 days and 8 oz over the previous 7 days. Keep the sample app data label.',
  },
  {
    id: 'rhythm',
    tab: 'Daily Rhythm',
    assetKeys: ['plus-carousel-4', 'plus-carousel-5'],
    title: 'Plan your day around baby’s rhythm.',
    mobileTitle: 'Plan your day around the baby’s rhythm.',
    description: 'See typical feed, sleep, and diaper times based on your logs.',
    alt: 'Sample Rhythm chart showing recorded sleep, feeding, and diaper activity across seven days.',
    art: 'Use a full week from the Rhythm chart on desktop. On mobile, show three nights of sleep with aligned day labels and one 8 PM to 8 AM time axis. The preview uses illustrative data. Use demo-profile logs for the final artwork.',
  },
  {
    id: 'sleep-forecast',
    tab: sleepForecastExample.label,
    assetKeys: ['plus-carousel-sleep-prediction-6', 'plus-carousel-sleep-prediction-7'],
    title: 'Plan the wind-down.',
    mobileTitle: 'Plan the wind-down.',
    description: 'See when your baby may be ready to sleep so you can start winding down.',
    alt: 'An illustrative Sleep Forecast card shows a likely sleep time and when to start winding down.',
    art: 'Show the estimated sleep time on both crops. Include the wind-down suggestion on desktop. Use the actual Sleep Forecast card from the released app for the Amazon artwork.',
  },
  {
    id: 'alexa',
    tab: 'Alexa',
    assetKeys: ['plus-carousel-8', 'plus-carousel-9'],
    title: 'Log care hands-free.',
    mobileTitle: 'Hands-free voice logging.',
    description: 'Log by voice with Alexa while you hold your baby.',
    alt: 'An Echo Show with the Nubo dashboard and an example spoken diaper log.',
    art: 'Use EchoShowClean.png at its full aspect ratio. Place the spoken command below the device on desktop and group both in a single example on mobile.',
  },
] as const;
