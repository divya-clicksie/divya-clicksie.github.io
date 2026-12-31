type Beat = {
  id: string;
  caption: string;
  label: string;
  line: string;
  duration: number;
  still: number;
  rate?: number; // Recording speed. Duration and still are in real playback milliseconds.
  photo?: number;
  title?: string;
};

// Keep one short caption across related scenes. Labels describe individual playback buttons.
const handoff = 'Dad logs it. Mom checks later.';
const voice = 'Catch up by voice.';
const nap = 'Plan around the next nap.';

// All four entries are visible by 14.6s. Hold for two seconds before Save.
export const voiceSaveAt = 14600 + 2000;

export const recapCards = [
  'Let your partner sleep',
  'Know when baby ate',
  'Catch up by voice',
  'Plan around naps',
  'Unlimited caregivers',
  'No ads. No data sales.',
];

// The product shows what happened. Photo interludes tell the family's story.
// Every beat has a stable still for paused navigation and reduced motion.
export const story: Beat[] = [
  { id:'shift', caption:handoff, label:'Dad logs it. Mom checks when she wakes.', photo:0,
    line:'At 4:00 AM, Dad gives Ella 3 oz of formula, changes a wet diaper and puts her back to bed.', duration:5000, still:4000 },
  { id:'dad', caption:handoff, label:'4:00 AM · Dad logs in Midnight Ember', line:'Dad taps once per ounce, logs a wet diaper and starts the sleep timer.', duration:7400, still:6800 },
  { id:'pickup', caption:handoff, label:'6:45 AM · Ella wakes up', photo:4,
    line:'Mom lifts Ella from the crib and glances at her phone.', duration:3200, still:2200 },
  { id:'mom', caption:handoff, label:'6:45 AM · Mom sees what Dad logged', line:'Her Lock Screen shows the bottle, wet diaper and sleep timer Dad started 2h 45m ago.', duration:4500, still:3200 },
  { id:'play', caption:voice, label:'7:25 AM · Playtime', photo:1, title:'Logging can wait.',
    line:'Ella woke at 6:45. A diaper change, a bottle, then playtime.', duration:5000, still:2400 },
  { id:'voice', caption:voice, label:'7:35 AM · Mom catches up by voice', line:'Ella woke up around 6:45 AM. Mom reviews the wet diaper at 6:50 AM and the bottle at 6:55 AM, with 2 oz of breast milk and 2 oz of formula. She saves all four entries.', duration:voiceSaveAt + 170, still:16100 },
  { id:'wake', caption:voice, label:'Awake for 50 minutes, since 6:45 AM', line:'At 7:35 AM, the timer has stopped. Nubo shows that Ella woke 50 minutes ago and slept for 2h 45m.', duration:4000, still:2400 },
  { id:'outside', caption:nap, label:'8:45 AM · On their walk', photo:2, title:'One more block?',
    line:'Mom checks when Ella might be ready for a nap.', duration:3300, still:2000 },
  { id:'forecast', caption:nap, label:'8:45 AM · Wind down around 8:55', line:'Ella might nap around 9:05 AM. Mom heads home to wind down.', duration:4800, still:3100 },
  { id:'nap', caption:nap, label:'9:10 AM · Back home', photo:3, title:'Down for a nap.',
    line:'They headed home to wind down. Now Ella’s asleep.', duration:3500, still:2000 },
  { id:'recap', caption:'', label:'What Nubo helps you do',
    line:recapCards.join('. '), duration:7000, still:3500 },
];
export const storyLength = story.reduce((sum, beat) => sum + beat.duration, 0);
export const starts = story.map((_, i) => story.slice(0,i).reduce((sum, beat) => sum + beat.duration, 0));
