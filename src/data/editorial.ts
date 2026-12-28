import type { CollectionEntry } from 'astro:content';
import type { EditorialArt } from './editorialMedia';
import { forecastAgeNote, forecastMinimumAge, forecastsQualifier, hasForecasts, onDevice, pumpingQualifier } from './productFacts';

export type Post = CollectionEntry<'blog'>;
export type Guide = CollectionEntry<'guides'>;
export type Category = Post['data']['category'];

interface Topic {
  label: string;
  heading: string;
  intro: string;
  question: string;
  example: string;
  shortcuts: [label: string, href: string][];
  lead: string;
  link: string;
  action: string;
}

// One set of category names, summaries and onward links for the reading pages.
export const topics: Record<Category, Topic> = {
  sleep: {
    label: 'Sleep',
    heading: 'Baby sleep, naps and time awake',
    intro: 'Count sleep across midnight, look back at wake times and plan a handoff after a short nap.',
    question: 'How long was that stretch of sleep?',
    example: 'If your baby slept from 11:40 p.m. to 1:10 a.m., that’s 20 minutes before midnight and 70 after. When you trade shifts, “slept an hour and a half, up at 1:10” gives your partner both pieces of the story.',
    shortcuts: [
      ['Add up a day’s naps', '/tools/baby-log-totalizer/'],
      ['Make sense of a sudden change at bedtime', '/blog/sleep/baby-sleep-regressions-every-age/'],
    ],
    lead: 'newborn-wake-windows-by-age',
    link: '/app/#sleep',
    action: 'See sleep tracking in Nubo',
  },
  feeding: {
    label: 'Feeding',
    heading: 'Baby feeding, from milk to first foods',
    intro: 'Keep track of nursing, bottles and first foods. See how a shared bottle log fits alongside your own pumping record.',
    question: 'What goes in the bottle log?',
    example: 'Say you made a 4 oz bottle at 6 and there’s an ounce left. A note that says “drank 3 oz at 6” saves the next person from guessing what the number on the bottle meant. If you’re unsure how much was left, mark the amount as an estimate.',
    shortcuts: [
      ['Check what to ask about milk intake', '/blog/feeding/is-my-newborn-eating-enough/'],
      ['Bring a day of notes to the first checkup', '/blog/tracking/what-to-bring-newborn-pediatrician-visit/'],
    ],
    lead: 'cluster-feeding-what-it-is',
    link: '/exclusive-pumping/',
    action: 'See how private pumping works',
  },
  caregiver: {
    label: 'Caregivers',
    heading: 'Baby care handoffs for parents and caregivers',
    intro: 'Plan a shift with a partner, grandparent or nanny. Find checklists for the first day and simple ways to keep each other up to date.',
    question: 'What would help at the door?',
    example: 'Try a handoff you can say while finding your keys. “She finished a bottle at 8, woke up at 9:15 and had a wet diaper just now. The spare pajamas are in the blue bag.” Ask what else your caregiver wants to know before you go.',
    shortcuts: [
      ['Set up a shared log with your nanny', '/blog/caregiver/how-to-share-baby-tracking-with-nanny/'],
      ['Write or print today’s handoff', '/tools/caregiver-handoff-builder/'],
    ],
    lead: 'baby-tracking-for-grandparents',
    link: '/caregivers/',
    action: 'Invite a caregiver and check access',
  },
  tracking: {
    label: 'Tracking',
    heading: 'Baby tracking apps and daily logs',
    intro: 'Choose what to log, catch up on a missed entry, compare baby trackers or gather notes for a checkup.',
    question: 'What’s worth writing down?',
    example: 'Start with a question you asked twice yesterday. If it was “Which side did we finish on?”, try keeping just the time and side for a few feeds. When two people take turns, see whether each of you can find the last entry without asking the other.',
    shortcuts: [
      ['Try a printable baby log', '/tools/baby-log-totalizer/'],
      ['Compare Huckleberry and Nubo for a shared log', '/blog/tracking/free-huckleberry-alternative/'],
    ],
    lead: 'catch-up-baby-logging-after-the-fact',
    link: '/compare/',
    action: 'Compare baby tracking apps',
  },
  privacy: {
    label: 'Privacy',
    heading: 'Who can see your baby’s log?',
    intro: 'Follow an entry from your phone to a caregiver’s screen. Check what changes when you back up your logs, share a profile or save a file.',
    question: 'What can a photo of a log reveal?',
    example: 'Before texting a screenshot of the last bottle, check the name at the top and any notes below it. If your sitter only needs the time and amount, a short message may be enough. A copy saved on another phone can stay there after sharing ends.',
    shortcuts: [
      ['Why Nubo keeps your history on your phones', '/blog/privacy/nubo-privacy-architecture/'],
      ['Set an end time for a sitter’s access', '/caregivers/#temporary-caregiver-access'],
    ],
    lead: 'pumping-tracker-private-data',
    link: '/privacy/',
    action: 'Check how Nubo handles your data',
  },
  product: {
    label: 'Using Nubo',
    heading: 'Using Nubo Baby Tracker and the Remote',
    intro: 'Try a shortcut, read a chart or see how the optional Nubo Remote gets a button press onto your phone.',
    question: 'Where did the feed get logged?',
    example: 'If Grandma taps the Remote while you’re at work, a paired phone nearby picks up the entry over Bluetooth. Your phones then need an internet connection to share it. Before entering the same bottle again, ask which phone was at home.',
    shortcuts: [
      ['Check how the Remote syncs', '/blog/product/nubo-bluetooth-sync/'],
      ['Check your iPhone Lock Screen with Nubo Plus', '/blog/caregiver/baby-care-at-a-glance-shared-live-activity/'],
    ],
    lead: 'phone-hand-mode-one-handed',
    link: '/app/',
    action: 'Explore Nubo Baby Tracker',
  },
  gifts: {
    label: 'Gifts',
    heading: 'Baby shower gifts for the newborn weeks',
    intro: 'Choose a gift that fits the family’s routine, from a freezer meal to a button for recording a late-night feed.',
    question: 'What if the parents already have the gear?',
    example: 'Offer something they can accept with a one-word reply. “I can leave dinner at the door on Tuesday or Thursday. Which is better?” Ask about food preferences first and use a container they can keep. If they’d like company, offer to fold laundry while they feed the baby.',
    shortcuts: [
      ['Plan a morning helping with the baby', '/blog/caregiver/grandma-baby-handoff-checklist/'],
      ['Compare a paper log, an app and a physical button', '/blog/tracking/physical-baby-tracker-vs-app/'],
    ],
    lead: 'best-baby-shower-gifts-for-new-parents',
    link: '/gift/',
    action: 'Consider Nubo Remote as a gift',
  },
};

// The article keeps its original address. Its public preview, lists and schema
// should describe the same app capabilities as the rendered article.
export function postData(post: Post): Post['data'] {
  if (post.slug === 'pumping-tracker-private-data') {
    const platform = pumpingQualifier || 'on iPhone and Android';
    const access = `Sign in to Nubo ${platform} for free private pumping.`;
    return {
      ...post.data,
      description: `${access} ${post.data.description}`,
      excerpt: `${post.data.excerpt || post.data.description} ${access}`,
    };
  }
  if (hasForecasts && post.slug === 'free-huckleberry-alternative') {
    return {
      ...post.data,
      excerpt: `For a six-month-old, Nubo includes nap predictions${onDevice(forecastsQualifier)} and English voice logging for $0 a year. Keep Huckleberry Plus if you use its full-day schedule.`,
    };
  }
  if (hasForecasts && post.slug === 'best-free-baby-sleep-tracker-apps') {
    return {
      ...post.data,
      description: 'Compare free nap predictions in Nubo, Sofi and Miara. See when forecasts start and when Robin Baby and Huckleberry charge for sleep planning.',
      excerpt: `Nubo offers free nap and wind-down estimates ${forecastsQualifier || 'on iPhone and Android'} for babies ${forecastMinimumAge}. ${forecastAgeNote}`,
    };
  }
  if (!hasForecasts || post.slug !== 'why-nubo-does-not-predict-your-baby') return post.data;
  return {
    ...post.data,
    title: 'How Nubo predicts naps and bedtime with Sleep Forecasts',
    description: `Learn how free personalized nap and bedtime predictions work ${forecastsQualifier || 'in Nubo'} for babies ${forecastMinimumAge} using your baby’s age and recent sleep patterns.`,
    excerpt: `A personalized Sleep Forecast ${forecastsQualifier || 'in Nubo'} gives you time to get ready for the next nap or bedtime.`,
    tags: ['Nubo Sleep Forecasts', 'nap predictions', 'bedtime predictions', 'sleep history', 'baby sleep tracker'],
  };
}

// Keep opening photographs separate from social cards, which can contain headlines.
const portraits: Partial<Record<string, EditorialArt>> = {
  'baby-care-at-a-glance-shared-live-activity': 'live-shift',
  'baby-sleep-regressions-every-age': 'night-smile',
  'baby-tracking-for-grandparents': 'handoff',
  'care-recap-caregiver-handoff': 'morning-handoff',
  'best-baby-shower-gifts-for-new-parents': 'laugh-socks',
  'best-baby-tracker-for-nanny-grandparents': 'share-unlimited',
  'baby-tracker-apps-with-voice-logging': 'voice-mic',
  'best-free-baby-sleep-tracker-apps': 'sleep-signal',
  'best-free-baby-tracker-apps': 'bag',
  'best-private-baby-tracker-apps': 'privacy-hands',
  'best-shared-baby-tracker-apps': 'why-life-pillars',
  'catch-up-baby-logging-after-the-fact': 'tap-thumb',
  'cluster-feeding-what-it-is': 'nursing-secret',
  'co-parenting-newborn-tracking': 'caregivers-newborn',
  'contact-napping-newborn': 'voice-whisper',
  'designing-a-second-memory-for-tired-parents': 'morning-handoff',
  'eat-play-sleep-routine-newborns': 'tummy',
  'exclusive-pumping-return-to-work': 'bag',
  'exclusive-pumping-tracker': 'pump-sides',
  'free-baby-tracker-no-paywalls': 'voice-review',
  'grandma-baby-handoff-checklist': 'laugh-grandma',
  'how-to-share-baby-tracking-with-nanny': 'sleep-signal',
  'how-to-track-breastfeeding-without-phone': 'watch',
  'midnight-ember-night-mode': 'ember-night',
  'newborn-wake-windows-by-age': 'yawn',
  'nubo-ecosystem-how-it-works': 'share-shift',
  'nubo-intelligence': 'why-life-signature',
  'nubo-privacy-architecture': 'voice-newborn',
  'phone-hand-mode-one-handed': 'onehand',
  'pumping-tracker-private-data': 'privacy-yours',
  'responsive-caregiving': 'growth-door',
  'screen-free-baby-tracking-clinical-guidance': 'why-life-copilot',
  'staying-connected-with-your-baby-in-the-nicu': 'privacy-yours',
  'track-feeding-sleep-diapers-first-12-weeks': 'growth-door',
  'what-to-expect-age-specific-guidance': 'expect-month',
  'why-nubo-doesnt-have-an-ai-chatbot': 'using-nubo',
  'why-track-baby-sleep-feeds-diapers': 'laugh-washer',
};

export type ArticleCover = { art: EditorialArt } | { src: string; position?: string };

export function articleCover(slug: string, heroImage?: string): ArticleCover | undefined {
  if (heroImage) return { src: heroImage };
  const art = portraits[slug];
  return art ? { art } : undefined;
}

// The home feed leaves space below the subject for a headline. Crop from the top.
function feedThumbnail(name: string): ArticleCover {
  return { src: `/images/feed/${name}-400.webp`, position: 'top' };
}

const thumbnails: Partial<Record<string, ArticleCover>> = {
  'baby-allergen-introduction-tracker': feedThumbnail('food-face'),
  'fenton-preemie-growth-charts': feedThumbnail('advanced'),
  'free-huckleberry-alternative': feedThumbnail('nap'),
  'free-nara-baby-alternative': feedThumbnail('plus-team'),
  'free-nighp-baby-tracker-alternative': feedThumbnail('preferences'),
  'how-many-hours-should-newborn-sleep': { src: '/images/feed/live-wallpaper-400.webp' },
  'home-screen-widgets': feedThumbnail('widget-home'),
  'is-my-newborn-eating-enough': feedThumbnail('milk-stats'),
  'newborn-diaper-output-normal': feedThumbnail('diapers'),
  'newborn-feeding-schedule': feedThumbnail('reminders'),
  'nubo-bluetooth-sync': { src: '/images/remote/remote-in-hand-400.webp', position: 'top' },
  'physical-baby-tracker-vs-app': { art: 'night-feed-hero' },
  'returning-to-work-baby-caregiver-handoff': { art: 'why-life-pillars' },
  'smart-averages-baby-tracking': feedThumbnail('average-missing'),
  'vaccine-tracker-immunization-record': feedThumbnail('shot-date'),
  'what-data-does-baby-tracking-app-collect': { art: 'privacy-hands' },
  'what-to-bring-newborn-pediatrician-visit': { src: '/images/editorial/first-checkup-400.webp' },
  'why-nubo-does-not-predict-your-baby': feedThumbnail('rhythm'),
};

function blogThumbnail(post: Post): ArticleCover {
  const lead = topics[post.data.category].lead;
  return thumbnails[post.slug] ?? { art: portraits[lead] ?? 'expect-grin' };
}

export function articleLink(entry: Post | Guide) {
  return entry.collection === 'blog'
    ? `/blog/${entry.data.category}/${entry.slug}/`
    : `/guides/${entry.slug}/`;
}

// The same item can lead a section, appear in a reading list or link from Resources.
export function readingItem(entry: Post | Guide) {
  const data = entry.collection === 'blog' ? postData(entry) : entry.data;
  const cover = articleCover(entry.slug, data.heroImage);
  return {
    slug: entry.slug,
    title: data.title,
    href: articleLink(entry),
    summary: data.excerpt || data.description,
    cover,
    thumbnail: cover ?? (entry.collection === 'blog' ? blogThumbnail(entry) : undefined),
  };
}

export type ReadingItem = ReturnType<typeof readingItem>;

export function selectArticles(posts: Post[], slugs: string[]): ReadingItem[] {
  return slugs.map(slug => {
    const post = posts.find(item => item.slug === slug);
    if (!post) throw new Error(`Missing article ${slug} in the reading list`);
    return readingItem(post);
  });
}

export function latestFirst(a: Post | Guide, b: Post | Guide) {
  return b.data.datePublished.localeCompare(a.data.datePublished) || a.slug.localeCompare(b.slug);
}

const site = 'https://www.nubotracker.com';
export function collectionSchema(path: string, name: string, description: string, items: { href: string; title: string }[]) {
  return {
    '@type': 'CollectionPage',
    name,
    description,
    url: site + path,
    publisher: { '@id': site + '/#organization' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map(({ title, href }, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: title,
        url: site + href,
      })),
    },
  };
}

// A single preview is shared by Open Graph, Twitter and Article markup.
// Most filenames follow the article slug. Sleep has separate release previews.
const articleCards: Record<string, string | undefined> = {
  'baby-allergen-introduction-tracker': 'Introducing food allergens to your baby. Yogurt and banana appear in an example food journal.',
  'baby-care-at-a-glance-shared-live-activity': 'The last feed, on your iPhone Lock Screen. An iPhone Lock Screen shows the time since a feed and diaper change.',
  'baby-sleep-regressions-every-age': 'Is this a baby sleep regression? A Daily Rhythm chart shows one fictional week of sleep.',
  'baby-tracking-for-grandparents': 'Baby tracking for grandparents. A grandmother holds a smiling baby cheek to cheek.',
  'best-baby-shower-gifts-for-new-parents': 'Baby shower gifts parents can use. A parent opens a baby shower gift.',
  'best-baby-tracker-for-nanny-grandparents': 'Choosing a log for a nanny or grandparent. A sample nap appears on a family’s shared timeline.',
  'best-free-baby-tracker-apps': 'Best free baby tracker apps. Six apps for iPhone and Android. A phone shows a bottle, moon and diaper beside a teddy bear.',
  'catch-up-baby-logging-after-the-fact': 'How to log a bottle or nap by voice. A spoken example becomes a 3 oz formula feed at 2:14 AM for review.',
  'cluster-feeding-what-it-is': 'When does cluster feeding end? An example nursing log shows a 14-minute session.',
  'co-parenting-newborn-tracking': 'One baby log for both parents. The same example bottle appears on iPhone and Android.',
  'contact-napping-newborn': 'When your newborn only naps on you. A parent cradles a newborn by the window.',
  'eat-play-sleep-routine-newborns': 'Eat, play, sleep at your baby’s pace. An example nap lasts 41 minutes.',
  'exclusive-pumping-return-to-work': 'Pumping on your first day back at work. Workday checklist for pump parts, storage labels and the bottle log.',
  'exclusive-pumping-tracker': 'What to log when you’re exclusively pumping. A fictional pump log shows 4 oz over 20 minutes.',
  'fenton-preemie-growth-charts': 'Reading a Fenton chart for a baby born early. An example adds 14 weeks since birth to 28 weeks at birth.',
  'free-baby-tracker-no-paywalls': 'What stays free in Nubo? A sample 3 oz bottle appears in Quick Actions and the timeline.',
  'free-huckleberry-alternative': 'Huckleberry vs Nubo. Nubo on iPhone detects a Huckleberry export before importing.',
  'free-nara-baby-alternative': 'Nara Baby vs Nubo. A Nara Baby import preview in Nubo shows four new example logs.',
  'free-nighp-baby-tracker-alternative': 'Baby Tracker by Nighp vs Nubo. A sample bottle logged in Nubo on Android shows 3 oz at 2:14 AM.',
  'grandma-baby-handoff-checklist': 'A checklist for Grandma’s first day. Notes to leave for Grandma include the last feed, last wake and latest diaper.',
  'how-many-hours-should-newborn-sleep': 'How long should your newborn sleep? A sample sleep chart shows recorded hours across seven days.',
  'how-to-share-baby-tracking-with-nanny': 'Sharing the baby log with your nanny. A parent holding a baby above a sample nap log ending at 9:55 AM.',
  'how-to-track-breastfeeding-without-phone': 'Track nursing without picking up your phone. The Nubo Remote has separate nursing buttons for the left and right sides.',
  'is-my-newborn-eating-enough': 'Is my newborn eating enough? A parent and clinician look at a baby during an appointment.',
  'midnight-ember-night-mode': 'Midnight Ember for the 3 am feed. An example of the warm red Midnight Ember appearance in Nubo.',
  'newborn-diaper-output-normal': 'Wet, dirty or both? A fictional log shows a wet diaper at 2:30 AM.',
  'newborn-feeding-schedule': 'How to count the time between feeds. The example runs two hours from one feed start to the next.',
  'newborn-wake-windows-by-age': 'Newborn wake windows by age. A sample sleep log records a nap ending at 9:55 AM.',
  'nubo-bluetooth-sync': 'How the Remote syncs over Bluetooth. A close view of the Bluetooth Remote and its dedicated buttons.',
  'nubo-ecosystem-how-it-works': 'One bottle. Two phones. The same 2:14 AM feed appears on both phones.',
  'nubo-privacy-architecture': 'Where do your baby logs go? A baby’s feet are cupped in adult hands.',
  'phone-hand-mode-one-handed': 'Logging a feed with one hand. Quick Actions shows a 3 oz formula feed logged just now.',
  'physical-baby-tracker-vs-app': 'Paper, app or button? Nubo Remote and its packaging show the dedicated activity buttons.',
  'pumping-tracker-private-data': 'Who can see your pumping log? A private 4 oz pump session and a shared 3 oz bottle appear separately.',
  'returning-to-work-baby-caregiver-handoff': 'A handoff sheet for your first day back. An example handoff sheet lists a feed, diaper change and nap.',
  'screen-free-baby-tracking-clinical-guidance': 'Watching for your baby’s cues. A parent holds a baby close.',
  'sleep-forecasts': 'How Nubo uses your baby’s age and recent sleep history to estimate when to wind down for the next nap or bedtime.',
  'smart-averages-baby-tracking': 'A missed day in your baby’s feeding average. A sample log has no entries on Wednesday and just one bottle on Thursday.',
  'track-feeding-sleep-diapers-first-12-weeks': 'Feeds, sleep and diapers in the first 12 weeks. The sample log shows a bottle at 2:14 AM and a diaper change at 2:30 AM.',
  'vaccine-tracker-immunization-record': 'A vaccine log alongside the official record. A checklist for comparing a personal entry with the visit record.',
  'what-data-does-baby-tracking-app-collect': 'What does a baby tracker collect? A parent cradles a baby on their shoulder.',
  'what-to-bring-newborn-pediatrician-visit': 'What to bring to your baby’s first checkup. A checklist of discharge papers, feeding notes and questions.',
  'what-to-expect-age-specific-guidance': 'What to expect in the first 90 days. A sample Journal chart shows a week of sleep logs.',
  'why-nubo-does-not-predict-your-baby': 'Reading your baby’s sleep log. A sample nap lasts 41 minutes and ends at 9:55 AM.',
  'why-track-baby-sleep-feeds-diapers': 'Should I track sleep, feeds and diapers? A fictional log includes a bottle and a diaper change.',
};

export function articlePreview(slug: string) {
  const name = hasForecasts && slug === 'why-nubo-does-not-predict-your-baby' ? 'sleep-forecasts' : slug;
  const alt = articleCards[name];
  if (!alt) return undefined;
  const src = name === 'baby-tracking-for-grandparents'
    ? '/images/caregiver-story-social.jpg'
    : `/images/article-social/${name}.jpg`;
  return { src, alt };
}
