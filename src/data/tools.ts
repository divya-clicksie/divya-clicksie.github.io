import { hasImprints } from './productFacts';
import type { EditorialArt } from './editorialMedia';
import { allergenRecord } from './allergenRecord';
import { correctedAge } from './correctedAge';
import { dueDate } from './dueDate';

export interface Tool {
  title: string;
  art: EditorialArt;
  href: string;
  detail: string;
  method: string;
  helpTitle: string;
  questions: { id: string; question: string; answer: string }[];
}

export const handoff: Tool = {
  title: 'Caregiver handoff sheet',
  art: 'laugh-grandma',
  href: '/tools/caregiver-handoff-builder/',
  detail: 'Print or copy a note for your babysitter with the last feed, wake time and diaper change.',
  method: 'handoff',
  helpTitle: 'How to leave a note for a caregiver',
  questions: [
    {
      id: 'babysitter-instructions',
      question: 'What should I write down for the babysitter?',
      answer: 'Start with when your baby last ate, woke up and had a diaper change. Add what helps them settle, where to find supplies and who to call. If your baby is halfway through a bottle, write “2 oz so far” and ask the sitter to add the final amount.',
    },
    {
      id: 'night-shift',
      question: 'How do I write a night shift handoff after midnight?',
      answer: 'Use the date the next caregiver takes over. For a handoff at 12:10 am on January 1, choose “Previous day” for an 11:50 pm bottle. The note will show December 31 for the bottle and January 1 for the handoff.',
    },
    {
      id: 'sharing-a-note',
      question: 'Does the handoff sheet update after I send it?',
      answer: 'A text or printout is a separate copy. If your baby finishes the bottle after you send the note, send the final amount or write it on the sheet. The web tool doesn’t send updates to the sitter or the Nubo app.',
    },
    {
      id: 'saved-contacts',
      question: 'Will the browser remember phone numbers?',
      answer: 'By default, the handoff sheet saves only dates and times in this browser. Written details and contacts are saved only if you check the box. Anyone using the same browser profile may see saved information.',
    },
  ],
};

export const dailyLog: Tool = {
  title: 'Printable daily baby log',
  art: 'night-smile',
  href: '/tools/baby-log-totalizer/',
  detail: 'Print a blank sheet or add up feeds, sleep, diaper changes and pumping sessions online.',
  method: 'daily-totals',
  helpTitle: 'How to read your baby’s daily totals',
  questions: [
    {
      id: 'feeding-log',
      question: 'How do I count bottle feeds and breastfeeding sessions?',
      answer: 'Each bottle or nursing entry counts as one feed. Two bottles of 3 oz and one nursing session add up to 3 feeds and 6 oz of recorded bottle milk. A bottle with no amount still counts as a feed. The log keeps ounces and milliliters separate.',
    },
    {
      id: 'overnight-sleep',
      question: 'How do I log baby sleep across midnight?',
      answer: 'Enter the start time and choose the next day for the wake date. Sleep from 11:45 pm to 12:30 am adds 15 minutes to the first day and 30 minutes to the next. Overlapping minutes count once, using the clock times you enter.',
    },
    {
      id: 'diaper-count',
      question: 'Does a wet and dirty diaper count twice?',
      answer: 'No. Choose “Both” to record one change. Choose “Just count the change” if you only remember the time. An empty log can’t tell you whether someone changed a diaper.',
    },
    {
      id: 'printing-a-log',
      question: 'Can I print a baby log without my pumping sessions?',
      answer: 'Yes. Copies and printouts of your daily log leave out pumping sessions and totals by default. If you pumped 4 oz and your baby drank 3 oz, the caregiver sees the 3 oz bottle. Choose “Print blank sheet” for an empty log to fill in by hand.',
    },
  ],
};

export const babyAge: Tool = {
  title: 'Baby age calculator',
  art: 'expect-month',
  href: '/tools/baby-age-calculator/',
  detail: 'Enter a birth date to see your baby’s age in weeks, days and calendar months on any date.',
  method: 'calendar-age',
  helpTitle: 'How to count your baby’s age',
  questions: [
    {
      id: 'age-in-weeks',
      question: 'How do I calculate my baby’s age in weeks and days?',
      answer: 'Count the days since birth, starting with zero on the birth date. Divide by 7 to get completed weeks. The remainder is the extra days. For example, 45 days is 6 weeks and 3 days.',
    },
    {
      id: 'four-weeks',
      question: 'Is four weeks the same as one month?',
      answer: 'Four weeks is always 28 days. A calendar month lasts 28 to 31 days. A baby born on May 1 is four weeks old on May 29 and one month old on June 1.',
    },
    {
      id: 'month-end',
      question: 'When is a baby born on January 31 one month old?',
      answer: 'This calculator uses the last day of February, either February 28 or February 29 in a leap year. It counts two months on March 31, using the original day of birth again.',
    },
    {
      id: 'chronological-age',
      question: 'Does the calculator show corrected age for a premature baby?',
      answer: 'No. The calculator shows chronological age, the time since birth. It doesn’t use a due date or adjust for an early birth. Ask your baby’s care team which age to use for a particular appointment.',
    },
  ],
};

export const sleepMandala: Tool = {
  title: 'Turn baby sleep logs into art',
  art: 'sounds',
  href: '/tools/sleep-mandala/',
  detail: 'A Sleep Mandala is a circular chart of your baby’s naps and nights. Choose a Huckleberry, Nara Baby or Nubo CSV and save your chart as a free PNG.',
  method: 'sleep-mandala',
  helpTitle: 'Making a sleep chart from your baby tracker',
  questions: [
    {
      id: 'huckleberry-sleep-chart',
      question: 'How can I graph my baby’s first year of sleep from Huckleberry?',
      answer: 'Open your child’s Huckleberry profile and tap Export tracking data as CSV. Download the file from the email within 24 hours. Choose that CSV here, enter your baby’s birthday and select First year under Print period. You can leave feeds and diaper changes in the file. The chart uses only sleep entries.',
    },
    {
      id: 'nara-baby-sleep-chart',
      question: 'How do I export Nara Baby data to chart more than 14 days of sleep?',
      answer: 'On the Activity screen in Nara Baby, tap your child’s photo and choose Export Data. Open the CSV here and select All logs under Print period to see every recorded nap and night on one chart. You can do this without a birthday or a spreadsheet.',
    },
    {
      id: 'months-of-life',
      question: 'How do I make a keepsake for my baby’s first month?',
      answer: 'Check or enter your baby’s birthday, then choose Month 1 under Print period. For a baby born May 12, that covers May 12 through June 11. You can add a name and choose colors before downloading. Only periods with sleep entries appear. A partial period covers just the dates in your file.',
    },
    {
      id: 'read-mandala',
      question: 'How do I read a Sleep Mandala?',
      answer: 'Each ray is one day, starting at the arrow and going clockwise. Follow a ray from midnight at the center to noon halfway out and the next midnight at the rim. Each colored band is recorded sleep. A dot marks a day with a log. A diamond helps you spot a stretch under 15 minutes. A blank space only means there’s no sleep recorded there.',
    },
    {
      id: 'private',
      question: 'Where does my CSV go?',
      answer: 'Your browser reads the file here. It never uploads the CSV or sends your logs to the Nubo app. Start fresh clears the preview and imported data from this page. Your original file and any pictures you downloaded stay with you. Check the picture for names and dates before sharing a copy.',
    },
    {
      id: 'formats',
      question: 'Can I use another baby tracker?',
      answer: 'You can try a CSV for one child with Type, Start and End columns, or Sleep Start and Sleep End for a sleep-only file. Use Sleep, Nap or Night Sleep as the type and dates like 2025-06-12 19:30. The web tool can read these columns even if the app doesn’t support that tracker.',
    },
    {
      id: 'free',
      question: 'What can I save for free?',
      answer: 'Download your Sleep Mandala here as a free PNG. In the Nubo app, you can save the original PNG for the latest eligible period of each design for free. In the app, custom dates, personalization and print-ready PDFs are part of Nubo Plus.',
    },
  ],
};

export const tools = [handoff, dailyLog, ...(hasImprints ? [sleepMandala] : []), allergenRecord, dueDate, babyAge, correctedAge];
