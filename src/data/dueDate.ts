import type { Tool } from './tools';

export const dueDate: Tool = {
  title: 'Due date calculator',
  art: 'privacy-yours',
  href: '/tools/due-date-calculator/',
  detail: 'Use your last period or a known due date to check your pregnancy week and trimester.',
  method: 'due-date',
  helpTitle: 'How to count pregnancy weeks',
  questions: [
    {
      id: 'appointment',
      question: 'How far along will I be at my next appointment?',
      answer: 'Enter your appointment date under “Check weeks on” or leave it blank for today. The estimated due date stays the same. Only the week and trimester change.',
    },
    {
      id: 'estimate-by-hand',
      question: 'How do I calculate my due date from my last period?',
      answer: 'Count forward 40 weeks (280 days) from the first day of your last period. For example, a period starting January 1, 2026 gives an estimated due date of October 8, 2026. Your baby may arrive earlier or later.',
    },
    {
      id: 'different-date',
      question: 'What if my ultrasound gives a different due date?',
      answer: 'The period calculation assumes a regular 28-day cycle. If your cycles vary or you’re unsure of the date, ask your doctor or midwife which date to use. Choose “Due date” to enter the estimate from your care team directly.',
    },
    {
      id: 'pregnancy-trimesters',
      question: 'When does each trimester start?',
      answer: 'This calculator counts the first day of your last period as 0 weeks and 0 days. The second trimester starts at 14 weeks and the third at 28 weeks. If you enter a due date instead, that date counts as 40 weeks exactly.',
    },
  ],
};
