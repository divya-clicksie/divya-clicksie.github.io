import { nuboPlan, type Status } from './featureMatrix';
import type { PrivacyFeature, privacyApps } from './privacyComparison';

type AppName = typeof privacyApps[number]['name'];
interface PrivacyRow {
  label: string;
  plans: Record<AppName, Status>;
  note?: string;
}

// Use the same plan symbols as /compare/. A check refers to the specific
// protection in the row, not to the app's overall privacy.
function plans(
  nubo: Parameters<typeof nuboPlan>[0] | 'unknown' | 'unlisted',
  huckleberry: Status, vaava: Status, pebbi: Status, miara: Status,
) {
  const Nubo = nubo === 'unknown' || nubo === 'unlisted' ? nubo : nuboPlan(nubo);
  return { Nubo, Huckleberry: huckleberry, Vaava: vaava, Pebbi: pebbi, Miara: miara };
}

export const privacyOverview: Record<PrivacyFeature, PrivacyRow> = {
  account: {
    label: 'Track without signing up',
    plans: plans('logging', 'unavailable', 'free', 'free', 'unknown'),
    note: 'Nubo requires a sign-in for sharing. Vaava and Pebbi let you share without an email address or password.',
  },
  offline: {
    label: 'Log feeds and naps without internet',
    plans: plans('offline', 'free', 'free', 'free', 'free'),
  },
  local: {
    label: 'Keep logs off company servers',
    plans: plans('logging', 'unavailable', 'free', 'free', 'unknown'),
    note: 'You can track on your phone without sending entries to the app company. A backup to your own cloud account is a separate copy.',
  },
  history: {
    label: 'Share over Wi‑Fi without internet',
    plans: plans('unavailable', 'unavailable', 'free', 'unlisted', 'unlisted'),
    note: 'Vaava lets two phones on the same Wi-Fi share a log even if the internet is down. Nubo needs internet to send updates.',
  },
  delivery: {
    label: 'Share without a permanent server copy',
    plans: plans('sync', 'unavailable', 'free', 'unavailable', 'unavailable'),
    note: 'Nubo can hold an encrypted update until the other phone reconnects. Vaava keeps free Wi-Fi sharing on your phones. With Plus, Vaava stores encrypted records on its servers.',
  },
  encryption: {
    label: 'Encrypt entries before they leave your phone',
    plans: plans('sync', 'unknown', 'paid', 'unknown', 'unknown'),
    note: 'Nubo and Vaava Plus encrypt entries on your phone before sending them. Huckleberry and Pebbi mention encryption but leave the timing unclear.',
  },
  backup: {
    label: 'Encrypted backup in your own cloud account',
    plans: plans('backup', 'unlisted', 'unlisted', 'unlisted', 'unlisted'),
    note: 'Nubo saves an encrypted copy to your iCloud on iPhone or Google Drive on Android. Vaava Plus saves its backup on Vaava’s servers.',
  },
  sharing: {
    label: 'Share on different Wi‑Fi networks',
    plans: plans('sync', 'free', 'paid', 'free', 'free'),
    note: 'You log a bottle at home. Your partner can check the amount at work once both phones connect to the internet. Vaava requires Plus for this.',
  },
  login: {
    label: 'Invite without sharing your login',
    plans: plans('sync', 'unavailable', 'free', 'free', 'free'),
    note: 'Huckleberry uses one account on both phones. Nubo and Miara use separate sign-ins. Vaava supports local pairing and Pebbi uses a one-use invitation.',
  },
  caregivers: {
    label: 'Unlimited caregivers',
    plans: plans('sync', 'unknown', 'unavailable', 'unavailable', 'free'),
    note: 'Nubo and Miara offer unlimited caregivers for free. Huckleberry supports multiple phones on one free login. We couldn’t confirm the maximum. Vaava pairs two phones on the same Wi-Fi for free. Paid Plus covers you and up to nine invitees. Pebbi allows two caregivers free or up to ten with paid Premium.',
  },
  attribution: {
    label: 'See who logged an entry',
    plans: plans('caregiverAttribution', 'unlisted', 'paid', 'unknown', 'free'),
    note: 'In Nubo, the primary caregiver can show or hide the name on an entry. Huckleberry uses one login for everyone, so the login alone can’t tell you who logged a feed. Miara shows who logged it and what changed. Vaava Plus records who added or edited it.',
  },
  list: {
    label: 'Private caregiver list',
    plans: plans('caregiverListPrivacy', 'unlisted', 'unlisted', 'unlisted', 'unlisted'),
    note: 'In Nubo, only the primary caregiver sees the full list. A sitter can log a feed without knowing everyone who has access. Huckleberry’s sharing guide describes one login for everyone and no private list.',
  },
  role: {
    label: 'Choose what each caregiver can do',
    plans: plans('sync', 'unavailable', 'paid', 'free', 'free'),
  },
  viewer: {
    label: 'Let someone view the log without editing',
    plans: plans('unavailable', 'unlisted', 'unlisted', 'free', 'free'),
    note: 'Miara has a Viewer role and Pebbi has View only. Nubo caregivers can log care. Vaava Plus sitters can add entries and edit their own.',
  },
  sitter: {
    label: 'Limit how far back a sitter can look',
    plans: plans('caregiverHistory', 'unlisted', 'paid', 'free', 'unknown'),
    note: 'In Nubo, a sitter can see the last 24 hours or just new entries. Vaava Plus lets you choose how far back a sitter can see. Pebbi’s Log only role shows recent updates and the sitter’s own entries.',
  },
  expiry: {
    label: 'Set a time for a sitter’s access to end',
    plans: plans('temporaryCaregiverAccess', 'unlisted', 'paid', 'free', 'unknown'),
    note: 'In Nubo or Vaava Plus, you can set access to end at bedtime. Pebbi lets you pick an end date for Log only or View only. Miara’s invite code expires in seven days. We couldn’t confirm when access ends.',
  },
  remove: {
    label: 'Remove one caregiver’s access',
    plans: plans('sync', 'unavailable', 'paid', 'free', 'unknown'),
  },
  copies: {
    label: 'Clear the caregiver’s copy when access ends',
    plans: plans('sync', 'unlisted', 'unavailable', 'free', 'unknown'),
    note: 'Nubo clears the log from the caregiver’s app when access ends, whether you remove them or their time runs out. Huckleberry uses one shared login and lists no way to remove one caregiver and clear their copy. Pebbi clears temporary copies automatically. For ongoing access, you choose. Saved files and screenshots can remain.',
  },
  pumping: {
    label: 'Keep pumping sessions private',
    plans: plans('pumping', 'unlisted', 'unknown', 'free', 'unknown'),
    note: 'Nubo keeps pumping sessions separate from the shared baby log. Huckleberry uses one shared login and lists no private pumping option. Pebbi hides pumping from Log only users and lets you choose for View only. Full access includes pumping.',
  },
  nursing: {
    label: 'Hide nursing time on each side',
    plans: plans('nursing', 'unlisted', 'unknown', 'unknown', 'unknown'),
    note: 'In Nubo, a sitter can see a 15-minute feed without seeing 10 minutes on the left and 5 on the right. This applies to sessions logged by someone else. The full entry can still sync. Huckleberry lists no setting to hide these details from one caregiver.',
  },
  notes: {
    label: 'Hide selected notes from caregivers',
    plans: plans('unlisted', 'unlisted', 'paid', 'unknown', 'free'),
    note: 'Vaava Plus hides private notes from sitters. Miara keeps doctor questions and visit quotes for parents. Nubo shares notes attached to shared entries. Huckleberry lists no way to hide selected notes from someone using the same login.',
  },
  photos: {
    label: 'Choose who can see photos',
    plans: plans('unlisted', 'unlisted', 'paid', 'free', 'free'),
    note: 'Vaava Plus hides existing family photos from sitters. Pebbi’s Log only role shows the baby’s profile photo and the caregiver’s own photos. Miara Viewers can’t see household photos in the app. Huckleberry lists no photo permissions for individual caregivers.',
  },
  voice: {
    label: 'Turn speech into entries on your phone',
    plans: plans('voice', 'unlisted', 'unavailable', 'unlisted', 'unknown'),
    note: 'Nubo turns speech into entries on your phone. The app hides the transcript after you save an entry. Huckleberry offers paid voice logging but doesn’t list on-device processing. Vaava Plus sends audio for transcription. Miara handles spoken notes on your phone and uploads recordings of doctor visits.',
  },
  ai: {
    label: 'Ask AI about your baby’s log offline',
    plans: plans('askNubo', 'unlisted', 'unknown', 'unavailable', 'unavailable'),
    note: 'Ask Nubo (beta) can answer “How much formula did she drink in the last 24 hours?” offline. Huckleberry’s offline guide lists logging and reports but doesn’t mention Berry. Vaava’s cloud AI needs internet. On eligible iPhones, its Apple option can use on-device processing or Private Cloud Compute. Miara’s connected assistants use online services. Pebbi uses no AI.',
  },
  training: {
    label: 'Keep your baby’s log out of AI training',
    plans: plans('free', 'unlisted', 'unlisted', 'free', 'free'),
    note: 'Nubo and Miara say they don’t train AI on your log. Miara’s Insights providers also exclude training. If you connect your own assistant, its provider’s policies apply to the records it receives. Pebbi uses no AI. Huckleberry excludes Berry chats from training public models. Vaava excludes chats, summaries, dictation and growth scans. Neither Huckleberry nor Vaava gives that guarantee for the entire log.',
  },
  assistants: {
    label: 'Connect Siri, Alexa or another assistant',
    plans: plans('alexa', 'paid', 'unlisted', 'unlisted', 'free'),
    note: 'Nubo Plus connects to Alexa. Huckleberry Plus includes Siri. Miara includes Siri and lets you connect a separate AI assistant for free. Each caregiver authorizes access within their role. The assistant’s own plan applies.',
  },
  ads: {
    label: 'Use the app without ads',
    plans: plans('free', 'free', 'free', 'free', 'free'),
  },
  sale: {
    label: 'Your data isn’t sold',
    plans: plans('free', 'free', 'free', 'free', 'free'),
  },
  analytics: {
    label: 'Turn off app usage tracking',
    plans: plans('unlisted', 'unlisted', 'free', 'unlisted', 'free'),
    note: 'Nubo tracks feature use and crashes to improve the app. Reports can include an ID for your installation. Huckleberry tracks use for personalization. Pebbi combines anonymized usage data. Neither lists an in-app switch. Vaava has no usage analytics and crash reports are optional. In Miara, turn off “Share usage with Miara” in Profile.',
  },
  export: {
    label: 'Save your log as a spreadsheet (CSV)',
    plans: plans('csvExport', 'free', 'free', 'free', 'free'),
  },
  deletion: {
    label: 'Delete the shared log',
    plans: plans('free', 'free', 'free', 'free', 'free'),
    note: 'In Huckleberry, delete your account. In Vaava, clear each phone and delete any Plus family. In Pebbi, disband the household. Miara deletes the household when its only parent deletes their account.',
  },
  retention: {
    label: 'Know how long account deletion takes',
    plans: plans('free', 'unlisted', 'unlisted', 'unlisted', 'free'),
    note: 'Nubo’s policy gives a 30-day deadline. Miara removes your account immediately and deletes the household if you’re the only parent. Check saved files and backups separately.',
  },
};
