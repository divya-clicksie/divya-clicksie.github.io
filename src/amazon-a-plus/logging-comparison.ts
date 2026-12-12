export const comparisonPanels = [
  {
    id: 'app',
    tab: 'Nubo vs. App',
    title: 'One less reason to pick up your phone.',
    mobileTitle: 'Log care. Skip the extra screen time.',
    description: 'A quick log can turn into checking notifications or scrolling. With Nubo Remote, your phone can stay down.',
    alt: 'A parent looks at their baby while bottle-feeding them.',
    art: 'Use the daytime feeding photo and keep both faces visible. For a new shot, a face-down phone and Nubo Remote can sit within reach at the edge of the frame.',
  },
  {
    id: 'diary',
    tab: 'Nubo vs. Diary',
    title: 'Your second brain for baby care.',
    mobileTitle: 'Let Nubo do the math.',
    description: 'Tap Nubo Remote as you go. The app turns your logs into daily totals and trends, saving you the mental math.',
    alt: 'A filled-in day and night logbook beside Nubo’s sample bottle total and intake trend.',
    art: 'Show both pages of a clean, modern day and night logbook. Keep the feed, sleep, and diaper marks visible. Pair the three bottle entries and blank total with Nubo’s calculated daily total and a trend from completed days. Label the example as sample data.',
  },
] as const;

export const diaryEntries = [
  { time: '7:00 AM', ounces: 3 },
  { time: '10:30 AM', ounces: 2.5 },
  { time: '1:30 PM', ounces: 3 },
] as const;
