export const alexaCommand = '“Alexa, tell Newborn Tracker that Ella had a dirty diaper.”';
export const alexaRequirement = 'Compatible Alexa device required, sold separately';
export const exampleCaption = 'Example data';
export const plusSlideFooter = 'Requires Nubo Plus subscription or Nubo Remote';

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

export const sleepForecast = {
  estimate: '2:15 PM',
  windDown: '2:05 PM',
} as const;

export const plusPanels = [
  {
    id: 'sleep-forecast',
    tab: 'Sleep Forecast',
    title: 'Know when to start winding down.',
    mobileTitle: 'Know when to start winding down.',
    description: 'Nubo uses your baby’s sleep patterns to estimate when they may be ready for their next nap.',
    alt: `Sleep Forecast suggests winding down around ${sleepForecast.windDown} for an estimated nap at ${sleepForecast.estimate}.`,
    art: 'Show the suggested wind-down time below the nap estimate.',
  },
  {
    id: 'rhythm',
    tab: 'Daily Rhythm',
    title: 'See the patterns in those long nights.',
    mobileTitle: 'Compare sleep across nights.',
    description: 'Line up several days of sleep and feeds to see when your baby usually settles.',
    alt: 'Sample Rhythm chart showing recorded sleep, feeding, and diaper activity across seven days.',
    art: 'Use a full week from the Rhythm chart on desktop. On mobile, show three nights of sleep with aligned day labels and one 8 PM to 8 AM time axis. The preview uses illustrative data. Use demo-profile logs for the final artwork.',
  },
  {
    id: 'insights',
    tab: 'Nubo Insights',
    title: 'See how feeds are changing.',
    mobileTitle: 'See how feeds are changing.',
    description: 'Nubo Noticed compares daily bottle averages so you can skip the math.',
    alt: 'Sample Nubo Noticed finding comparing recorded bottle milk across two periods.',
    art: 'Capture the HTML comparison card for both crops. Use “More milk from bottles” and two daily averages, 10.5 oz over the last 3 days and 8 oz over the previous 7 days.',
  },
  {
    id: 'alexa',
    tab: 'Alexa',
    title: 'Log care hands-free.',
    mobileTitle: 'Hands-free voice logging.',
    description: 'Use the Nubo skill on a compatible Alexa device to log a change while you hold your baby.',
    alt: 'An Echo Show with the Nubo dashboard and an example spoken diaper log.',
    art: 'Use EchoShowClean.png at its full aspect ratio. Place the spoken command below the device on desktop and group both in a single example on mobile.',
  },
] as const;
