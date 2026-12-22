import type { EditorialArt } from './editorialMedia';

export const tools = [
  {
    title: 'Caregiver handoff sheet', art: 'laugh-grandma',
    href: '/tools/caregiver-handoff-builder/',
    detail: 'Copy or print the last feed, wake and diaper change with their dates and times, even when your shift crosses midnight.',
  },
  {
    title: 'Daily baby log', art: 'night-smile',
    href: '/tools/baby-log-totalizer/',
    detail: 'Print a blank log or add up feeds, naps and diapers. Copies and printouts leave out pumping sessions unless you include them.',
  },
  {
    title: 'Baby age calculator', art: 'expect-month',
    href: '/tools/baby-age-calculator/',
    detail: 'Check your baby’s age in weeks and days today or on the date of a favorite photo.',
  },
] satisfies { title: string; art: EditorialArt; href: string; detail: string }[];
