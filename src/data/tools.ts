import type { EditorialArt } from './editorialMedia';

export const tools = [
  {
    title: 'Caregiver handoff sheet', art: 'laugh-grandma',
    href: '/tools/caregiver-handoff-builder/',
    detail: 'Tell your sitter when your baby last ate, woke up and had a diaper change. Text the note or print it.',
  },
  {
    title: 'Daily baby log', art: 'night-smile',
    href: '/tools/baby-log-totalizer/',
    detail: 'Print a blank log for the fridge or enter a day’s feeds, naps and diapers to see the totals.',
  },
  {
    title: 'Baby age calculator', art: 'expect-month',
    href: '/tools/baby-age-calculator/',
    detail: 'Check your baby’s age in weeks and days today or on the date of a favorite photo.',
  },
] satisfies { title: string; art: EditorialArt; href: string; detail: string }[];
