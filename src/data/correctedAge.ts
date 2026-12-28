import type { Tool } from './tools';

export const correctedAge: Tool = {
  title: 'Preemie corrected age calculator',
  art: 'growth-door',
  href: '/tools/corrected-age-calculator/',
  detail: 'See your baby’s corrected age, time since birth and postmenstrual age on the same day.',
  method: 'corrected-age',
  helpTitle: 'Which age is the care team using?',
  questions: [
    {
      id: 'calculate-corrected-age',
      question: 'How do I calculate corrected age for a premature baby?',
      answer: 'Count the weeks and days since birth, then subtract how early your baby arrived. For a baby born at 28 weeks, the original due date was 12 weeks away. At 14 weeks old, that baby is 2 weeks past the due date. That’s their corrected age, also called adjusted age.',
    },
    {
      id: 'before-due-date',
      question: 'What if we haven’t reached the due date yet?',
      answer: 'You’ll see how far the selected day falls before the due date. On the due date, corrected age is zero. Chronological age keeps counting from the day your baby was born.',
    },
    {
      id: 'postmenstrual-age',
      question: 'Why does the chart say 42 weeks when my baby is 14 weeks old?',
      answer: 'The chart may show postmenstrual age (PMA). Add the length of the pregnancy at birth to the time since birth. For the baby born at 28 weeks, another 14 weeks brings the total to 42 weeks.',
    },
    {
      id: 'gestation-at-birth',
      question: 'My discharge notes say “32+4”. What do I enter?',
      answer: 'Choose “Weeks at birth” and enter 32 completed weeks and 4 extra days. The calculator uses 40 weeks as the due date. If that date differs from the one in your records, ask your baby’s team which date to use.',
    },
  ],
};
