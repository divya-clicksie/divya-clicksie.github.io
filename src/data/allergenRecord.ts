import type { Tool } from './tools';

export const allergenRecord: Tool = {
  title: 'Baby allergen introduction tracker',
  art: 'food-face',
  href: '/tools/allergen-introduction-record/',
  detail: 'Keep track of foods your baby has tried, record what you noticed and print a journal for the pediatrician.',
  method: 'allergen-record',
  helpTitle: 'Which foods has my baby tried?',
  questions: [
    {
      id: 'milk-and-yogurt',
      question: 'Where do I record a food like yogurt?',
      answer: 'For cow’s milk yogurt, choose Milk and write the type of yogurt under Food. Add how much your baby tried and what else was in the meal. If you’re unsure which ingredient mattered, keep the label to show your clinician.',
    },
    {
      id: 'introduced',
      question: 'What counts as an introduction?',
      answer: 'The first entry for a group counts once. Two entries for almond and one for cashew show three exposures under Tree nuts. That doesn’t mean your baby has tried every tree nut or that another serving is safe. A blank row just means there’s no entry here.',
    },
    {
      id: 'planned-dates',
      question: 'Can I put a date on the calendar?',
      answer: 'Yes. Choose a date you’ve discussed with your baby’s clinician. It stays on your list of plans until you remove it. You’ll need to log the food separately if your baby tries it. The page doesn’t send reminders or recommend dates.',
    },
    {
      id: 'sharing',
      question: 'Will another caregiver see my notes?',
      answer: 'Anyone using this browser profile can see a saved journal. A copy or printout includes dates, times and allergen groups. You choose whether to include foods, reactions and notes. The copy won’t update if you change the journal later.',
    },
  ],
};
