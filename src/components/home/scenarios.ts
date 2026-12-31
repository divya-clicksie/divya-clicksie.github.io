import type { EditorialArt } from '../../data/editorialMedia';
import type { HomePost } from '../../data/homePosts';
import { directory } from '../../data/featureDirectory';

// A situation has its own identity. Several different stories can point at
// the same feature, without sharing a title, picture or example.
export type Photo = EditorialArt | 'feed:diapers' | 'feed:twins-pair' | 'feed:reading' | 'feed:widget-home' | 'feed:offline-flight' | 'feed:reminders';
export interface Card {
  post: Pick<HomePost, 'art' | 'color' | 'label' | 'href' | 'action'>;
  photo: Photo;
  topic: string;
  title: string;
  emphasis: string;
  copy: string;
}

type Pitch = [
  id: string, feature: string, photo: Photo, color: HomePost['color'],
  topic: string, title: string, emphasis: string, copy: string, action: string,
];
const pitches: Pitch[] = [
  ['midnight-bottle','last-feed','night-smile','midnight','Last 24 hours',
    'It’s 12:15 AM.', 'Last formula bottle?',
    'Your partner logged 3 oz at 11:50 PM. Tap Formula in Quick Actions to see it without waking them.', 'Find the last feed'],
  ['evening-sitter','temporary-caregiver-access','share-unlimited','teal','Sitter access',
    'The sitter’s here', '5:15 to 9:15 PM.',
    'In Invite caregiver, choose Temporary for four hours. Choose whether to include the previous 24 hours of logs.', 'How temporary access works'],
  ['daycare-sheet','photo-logging','bag','forest','Photo logging',
    'Daycare sent', 'a whole page.',
    'With Nubo Plus, scan your child’s report and check all eight entries before saving. Nubo and OpenAI process the photo in the cloud.', 'See how photo logging works'],
  ['encore','imprints','feed:diapers','ocean','Nubo Imprints',
    'Didn’t we just', 'change you?',
    'Two changes just three minutes apart. After the week ends, open Imprints for a cartoon of that double change.', 'Explore Nubo Imprints'],
  ['overnight','caregiver-handoff','morning-handoff','violet','Care Recap',
    'Your turn.', 'How was the night?',
    'Open Overnight in Care Recap between 5 AM and noon. You’ll see the night’s logged feeds, diaper changes and sleep together.', 'Explore Care Recap'],
  ['work-return','caregiver-handoff','growth-door','teal','Care Recap',
    'Home from work.', 'How was the day?',
    'In Care Recap, open What’s new to see what caregivers logged since your last visit.', 'How Care Recap works'],
  ['weekend','caregiver-logging-limited-history','handoff','plum','Weekend access',
    'Grandma’s here', 'for the weekend.',
    'Share the last 24 hours and up to two days of new entries with Grandma. She can log care during her visit.', 'Compare sharing options'],
  ['sitter-view','nursing-privacy','privacy-hands','mauve','Nursing privacy',
    'Can the sitter see', 'just the total?',
    'Yes. The profile owner can share total nursing time with the sitter and keep the time on each side private.', 'Choose who sees each side'],
  ['sitter-drawer','care-vault','laugh-socks','rust','Care Vault',
    'Which drawer has', 'the spare socks?',
    'With Plus, the profile owner can leave instructions in Care Vault and choose which caregivers can read them.', 'Explore Care Vault'],
  ['grandma-book','care-vault','feed:reading','forest','Care Vault',
    'Which page does', 'she like best?',
    'With Plus, the profile owner can share the little details of bedtime with Grandma in Care Vault.', 'See what you can share'],
  ['song','handoff','sounds','ocean','Caregiver Messages',
    'What finally', 'made her smile?',
    'If the profile owner has Plus, you can leave your partner a note. Everyone on the baby’s profile can read it for seven days.', 'How shared messages work'],
  ['first-laugh','milestones','laugh-grandma','berry','Milestone notes',
    'Her first laugh.', 'Grandma knows why.',
    'Save the story with the milestone. Years from now you’ll remember what Grandpa did to get that giggle.', 'Explore milestones'],
  ['twins','profiles','feed:twins-pair','teal','Separate profiles',
    'Two babies.', 'Two nap timers.',
    'Start Mia’s nap, switch to Leo’s profile and start his. Mia’s timer keeps running.', 'See how profiles work'],
  ['two-milks','smart-sessions','voice-review','plum','Smart Sessions',
    'Two kinds of milk.', 'One feed?',
    'Log pumped milk and formula a few minutes apart. Nubo can group them as one feed and keep each amount in its own total.', 'How entries group together'],
  ['widget-feed','home-screen-widgets','feed:widget-home','ocean','Home Screen widgets',
    'Was that formula', 'or pumped milk?',
    'The feeding widget shows the last feed and today’s totals for formula, pumped milk your baby drank and nursing time.', 'Explore free widgets'],
  ['widget-grandma','home-screen-widgets','why-life-pillars','forest','Home Screen widgets',
    'Grandma wants', 'just two times.',
    'Add a Sleep widget and a Diaper widget to her Home Screen. She can see when he woke and when he was last changed.', 'Explore free widgets'],
  ['ask-formula','ask-nubo','pump-sides','violet','Ask Nubo (beta)',
    'How much was', 'just formula?',
    'Ask Nubo how much formula you logged in the past 24 hours. It counts the formula in mixed bottles, too.', 'Try questions about your logs'],
  ['flight','offline-logging','feed:offline-flight','teal','Offline voice logging',
    'Airplane mode.', 'A bottle at last.',
    'Tap the mic in Nubo and say the time and amount in English. Your phone makes a draft even offline.', 'See what works offline'],
  ['daycare-voice','batch-voice-logging','bag','plum','Voice catch-up',
    'Still holding', 'the daycare sheet?',
    'Read the bottle, diaper change and nap into Nubo in English. Review all three entries and save them together for free.', 'Explore voice catch-up'],
  ['interval','auto-reminders','feed:reminders','rust','Auto Reminders',
    'Another bottle.', 'Reset the alarm?',
    'With Plus, choose your own reminder interval. Each new bottle you log starts the countdown from that feed time.', 'How Auto Reminders work'],
  ['watch-nap','watch','watch','midnight','Apple Watch',
    'Phone buried in', 'the diaper bag?',
    'Check the nap timer on your Apple Watch and end the nap from your wrist when your baby wakes.', 'Check watch requirements'],
  ['quick-taps','quick-log','using-nubo','forest','Quick Log',
    'Three ounces.', 'Three taps.',
    'Set Formula to 1 oz per tap in Quick Actions. Tap three times to log one 3 oz bottle.', 'Set up Quick Log'],
];

const entries = directory.flatMap(topic => topic.entries);
export const scenarios: Card[] = pitches.flatMap(([art,feature,photo,color,topic,title,emphasis,copy,action]) => {
  const entry = entries.find(item => item.id === feature);
  if (!entry?.benefits.length) return [];
  const plan = feature === 'handoff' ? 'Plus to send' : feature === 'care-vault' ? 'Plus to share' : entry.benefits[0][0];
  const label = topic + ' · ' + plan;
  return [{ post:{art,color,label,href:'/app/#'+feature,action}, photo,topic,title,emphasis,copy }];
});
