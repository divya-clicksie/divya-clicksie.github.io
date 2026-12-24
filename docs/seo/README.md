# How parents find Nubo

US English search and content plan · December 19, 2026 · Planning only

**December 23 update:** Use the [SEO and GEO strategy](../../seo-geo-strategy-2026-12-23.md) and [P0 baseline](p0-baseline-2026-12-23.md) for the latest execution order and search measurements. The keyword research below remains useful context for subsequent decisions.

**Protect the device and free app titles before the next release. Expand the existing night-shift article for dads, keep one pumping product page, and make twins the first new page.** Twins need a demonstration that the current app directory cannot give in a sentence. A second, conditional page about feeding can wait until we have evidence that the app directory leaves that task unfinished.

[Open the keyword inventory](keywords.csv). Filter to **Wave 1 + Lead** for the first 20 decisions, then group by **Target path** to work on one page at a time. Filter **Evidence** to GSC or Suggest to see only phrases observed in research. Use related phrases to discover unanswered questions. Do not paste lists into a page.

| Parent’s search | Best destination | What someone should be able to do before installing |
| --- | --- | --- |
| baby tracker device | [Device](https://www.nubotracker.com/device/) | Decide whether a button will work when the only paired phone leaves the house. |
| baby tracker for dads | [Sharing a newborn log](https://www.nubotracker.com/blog/caregiver/co-parenting-newborn-tracking/) | Take a shift, check the last bottle and leave a useful update without waking a partner. |
| baby tracker for twins | Proposed `/twins/` | Work out which twin last ate and how to stop one nap without stopping the other. |
| exclusive pumping tracker app | [Exclusive pumping](https://www.nubotracker.com/exclusive-pumping/) | See which record a caregiver can read and why the totals can differ. |
| baby tracker for both parents | [Caregivers](https://www.nubotracker.com/caregivers/) | Set up one profile, two accounts and an iPhone to Android test entry. |
| free baby tracker app | [App](https://www.nubotracker.com/app/) | Identify what works for free on their phone, alone, offline and with someone else. |

## What we know

### Searches that already reached Nubo

I used the June 20 Search Console Web export referenced in the [earlier audit](../../seo-improvement-plan.md#first-month-search-console-read). Its daily rows run May 22 through June 18, 2026. The US had 44 clicks and 5,514 impressions in the country table, the largest market in that sample. The query and URL figures below cover **all countries**. Start with US English and keep other English-language variants such as “nappy” on the same URLs.

| Scope | Impressions | Clicks | Avg. position | Decision |
| --- | ---: | ---: | ---: | --- |
| Exact query “baby tracker device” | 22 | 0 | 13.14 | Keep the phrase and clarify what it tracks. |
| Exact query “no app baby feeding tool” | 3 | 0 | 34.00 | Explain a press without a phone versus a fully standalone product. |
| URL `/device/` | 123 | 6 | 6.37 | Protect existing links, product details and Amazon destination. |
| URL `/blog/tracking/physical-baby-tracker-vs-app/` | 200 | 3 | 9.02 | Answer the choice between paper, app and button. |
| URL `/app/` | 354 | 2 | 5.57 | Watch click-through after the directory redesign. |
| URL `/caregivers/` | 112 | 2 | 7.65 | Make sharing on different phones easy to find. |
| URL `/alexa/` | 116 | 3 | 6.82 | Preserve the skill page and test its current commands. |
| URL `/blog/tracking/newborn-diaper-output-normal/` | 1,757 | 5 | 9.27 | Review the answer and sources before pursuing more general newborn traffic. |

The export contains 97 query rows with 1,100 impressions and seven clicks. The 46 retained queries cover 1,004 of those impressions and all seven clicks. Most visible impressions were branded, including 753 for “nubo” alone. The page table totals 7,336 impressions and 56 clicks. These reports have different aggregation and incomplete query visibility. **We cannot assign those six device page clicks to the device phrase.** We have no current query-by-page report or market-wide volume data. No row for dads, twins or exclusive pumping appeared in this export. That leaves demand unmeasured.

### Language parents use

On December 19 I sampled 70 Google autocomplete prefixes with US and English parameters, deduplicated the results and reviewed the intent of 533 distinct suggestions. For example, [baby tracker for …](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=baby%20tracker%20for%20) returned dads, twins, both parents, grandparents and Apple Watch. [Exclusive pumping app](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=exclusive%20pumping%20app) led to tracker wording. [Device](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=baby%20tracker%20device) also returned location terms. Qualify the product with feeds, naps and diapers immediately. [Google explains how predictions vary](https://support.google.com/websearch/answer/7368877?hl=en). Their order cannot establish demand or difficulty.

The inventory covers **741 unique phrases in 86 groups**. Each row has one recommended destination, an intent, an action and one primary evidence label.

- **GSC, 46**. Exact historical query. Four also matched suggestions. The metrics belong to the query across the site.
- **Suggest, 258**. Additional exact suggestions. The seed column gives a matching prefix with outer spaces removed. Results can change.
- **Hypothesis, 437**. Editorial variants, questions and product-specific language to test. A row describes a possible need, never proof of demand or feature support. Blank metrics mean unknown.

A lead phrase names a task. The label reflects editorial judgment. Search volume is unknown. The map excludes irrelevant, repetitive and unsafe targets. It should grow from new queries after each release.

### The release changes what searchers see

I compared the [live sitemap](https://www.nubotracker.com/sitemap-0.xml) and public HTML with the ordinary local Astro build. “Live URL” means listed on the live sitemap. It says nothing about Google's index or whether local content has shipped. The live sitemap had 70 entries including the support redirect. The build produced 72 canonical entries, excludes that redirect and adds Imprints, the iPhone widgets article and Nubo Intelligence. The map uses 57 live destinations, those three build-only pages and two proposals. It accounts for all 44 MDX posts and the first-12-weeks guide.

| Path | Live observation | What to keep or change in the local version |
| --- | --- | --- |
| `/device/` | Title includes “Physical Baby Tracker Device”. The opening heading does little to explain it. | Keep the new bottle example. Put “device” back in the title and identify the hardware above the first purchase link. |
| `/app/` | The title starts “Free Baby Tracker App”. No twins text found. | Restore “Free” to the feature directory title. Retain the new profiles section and add a route to the twin demonstration. |
| `/caregivers/` | Title emphasizes nannies and grandparents. | Retain the mixed-phone example and add a way into the first night shift. Keep grandparents and nannies visible. |
| `/blog/caregiver/co-parenting-newborn-tracking/` | The headline promises to prevent arguments. | Keep the local shift-change framing and give Dad a concrete task. Preserve old section bookmarks. |
| `/exclusive-pumping/` | The title already names an exclusive pumping tracker app. | Keep “app” and the local private versus shared example. Resolve access wording before launch. |

Use [product facts](../../src/data/productFacts.ts), [store and marketplace destinations](../../src/data/destinations.ts), [the editorial workflow](../../content_strategy.md) and [release checks](../../TODO.md). Several features marked `launch` appear in the ordinary build ahead of distribution verification. A rendered example alone cannot verify behavior on a phone.

Across the 70 live sitemap URLs I found no “twin” or “twins” in main text. Only the local app directory contained that language in the build checked. Counting distinct other sitemap pages linking from inside `main` to a path, including listing cards and ignoring fragments, gives another clue.

| Destination | Live | Local | Implication |
| --- | ---: | ---: | --- |
| Device | 19 | 23 | Restore the specific hardware wording before adding more links. |
| Caregivers | 15 | 42 | Use this well-connected page to surface the shift and twin examples. |
| Exclusive pumping | 3 | 25 | The redesign already improves discovery. Check which article ranks after launch. |
| Co-parenting article | 3 | 4 | Add contextual links from Caregivers and Resources. All four local sources are in the blog. |

## First release briefs

These are draft titles and content tests. Keep existing paths. A person should get an answer before being asked to visit a store.

### 1. A baby tracker device for night feeds

**Proposed title** · Baby Tracker Device for Feeds, Sleep and Diapers | Nubo Remote

**Opening** · “At 2 a.m., you can log a bottle without unlocking your phone. Nubo Remote is a physical baby tracker device with buttons for feeds, sleep and diaper changes.”

- Keep the local benefit-led H1. Move a real close-up of the buttons near the opening. Replace the generic ease claim with “What does each button record?” Show how a configured amount per press affects the saved bottle. Include Sleep and Awake as separate actions.
- Show two outcomes for Grandma’s 9:55 press. If a paired phone is nearby, it can collect the event over Bluetooth and sync online. If the only paired phone is at work, the Remote keeps the time until a paired phone returns. Do not promise immediate updates, automatic monitoring or fully phone-free setup.
- Link “When a button press reaches your phone” to `/blog/product/nubo-bluetooth-sync/`. Keep `/compare/talli/` for hardware comparisons and `/blog/tracking/physical-baby-tracker-vs-app/` for paper versus app versus device. Both should point back to the buttons. Keep **Buy on Amazon** direct and show the app-only option.
- Check the actual button sequence, current listing, offer and per-phone Plus terms. [Talli](https://talli.me/pages/baby-tracker) and [Cubtale](https://www.cubtale.com/products/the-sleep-cub) surface physical controls for routine logging. A clear phone-away example helps a shopper choose.

### 2. A baby tracker for dads taking the next shift

**Proposed article title** · A baby tracker for dads taking the night shift

[Parents discussing shared logs](https://www.reddit.com/r/daddit/comments/qz4v2w/) want a record both people can check. [Pippy](https://meetpippy.com/baby-tracker-for-dads.html) and [Dadweb](https://dadweb.app/) also frame this search around shifts. Lead with a father running a whole shift, whether he sets up the profile or accepts an invitation. Keep the broader two-parent guidance useful to any family.

**Reuse the [existing MDX](../../src/content/blog/co-parenting-newborn-tracking.mdx)**. Put the search phrase naturally in the opening, and add a copyable handoff example. The parent taking over should be able to answer the following from one screen or a paper note.

| Example shift | What Dad checks or records | What the next parent sees |
| --- | --- | --- |
| 1:50 a.m. | Check the last feed, diaper and active timer on the correct profile. | A known starting point. Ask if something is unclear. |
| 2:14 a.m. | Baby finished 3 oz of a 4 oz bottle. The person who gave it logs 3 oz once. | Time and amount after sync. Pump output belongs in a separate record. |
| 2:42 a.m. | Record a wet diaper. Note who will stop the current nap timer. | “Wet at 2:42. I’ll stop the timer when she wakes.” |

Give a second option for a nursing parent who asks Dad to record a start and stop. Explain how to check an offline entry before adding another. Include the existing iPhone and Android proof, a paper fallback and **Invite a caregiver** at `/caregivers/#invite`. The checklist should work without a subscription or paid messages. Use the shared setup page for “both parents” and “multiple users”. Avoid a duplicate `/dads/` page. Reconsider only if a separate task emerges, such as independent setup before a first solo leave, with distinct evidence and content.

### 3. A baby tracker for twins

**Proposed title** · Baby Tracker for Twins | Separate Feeds and Nap Timers | Nubo

**H1** · “Which twin had the last bottle?” Show a worked example on `/twins/` using fictional profiles. The table below is a suggested editorial summary. Do not depict it as an app screen.

| Time | June | Sam |
| --- | --- | --- |
| 9:05 | Start a nap | Awake |
| 9:12 | Still asleep | Finished a 3 oz bottle |
| 9:20 | Still asleep | Start a nap |
| 9:42 | Stop June’s timer after 37 minutes | Sam’s timer continues |
| 10:00 | Awake | Stop Sam’s timer after 40 minutes |

1. Show creation of separate free profiles, the visible child identifier before a save, switching profiles during a nap and checking each timeline afterward. Include a blank two-column version families can print.
2. Show how the other parent gets the right history for each child and what to check after reconnecting. Add a short siblings example. Link to `/app/#profiles`, `/caregivers/#invite` and the shift checklist. Use both direct stores where supported.
3. Before publication, test two simultaneous sleep timers, stop each independently, switch during an interrupted save, verify the two histories after relaunch and record how approval works for each child on both released platforms. Check any correction steps before describing them. Capture genuine screens with fictional data. Omit unsupported steps and qualify platform differences.
4. Do not infer tandem nursing, a shared two-child dashboard, automatic profile selection, Remote routing for twins, or one Plus entitlement across different children. [Twin parents discuss shared feed logs](https://www.reddit.com/r/parentsofmultiples/comments/1bupqxz/), while [Twinkle](https://twinkleapp.baby/) and [TwinTally](https://apps.apple.com/us/app/twintally-twin-baby-tracker/id6833278394) illustrate expectations about simultaneous views. Verify Nubo independently.

Keep `#profiles` as a short general answer for siblings. Link into the new demonstration from that section, the caregiver setup page and Resources only after the page exists. A rotating home card can help, but discovery should work when the card is absent.

### 4. An exclusive pumping tracker app

**Proposed title** · Exclusive Pumping Tracker App and Shared Bottle Log | Nubo

Keep the current local “You pumped 4 oz. Baby drank 3 oz.” Show two signed-in views and a no-app version of the same log. Answer what is visible, what costs extra, whether the other parent can log the bottle and why one remaining ounce says nothing about freezer inventory. [Pump Log](https://pumplogapp.com/) illustrates the inventory expectation, and [pumping parents discuss time and volume](https://www.reddit.com/r/ExclusivelyPumping/comments/1uoibiy/tracking_pumping_stats/).

| Destination | Owns | Editorial action |
| --- | --- | --- |
| `/exclusive-pumping/` | App selection | Keep the two screenshots. Add links to the worked day and privacy details beside the example. Use supported store badges. |
| `/blog/feeding/exclusive-pumping-tracker/` | What to log | Change the overlapping primary keyword to “how to track pumping sessions”. Extend the existing tables with an example day and blank rows for time, duration, side and amount. Link back for the app. |
| `/blog/privacy/pumping-tracker-private-data/` | Who can see what | Show separate sign-ins, shared notes and saved transcripts, plus what an exported file might reveal. |
| `/blog/caregiver/exclusive-pumping-return-to-work/` | Return to work | Follow the bottle from home to a sitter. Keep session details out of the shared handoff. |

**Release check**. The [US App Store](https://apps.apple.com/us/app/baby-tracker-nubo-newborn-log/id1667461158) 3.5.2 release notes describe free signed-in pumping while the main description still mentions Plus. [Google Play](https://play.google.com/store/apps/details?id=com.clicksie.nuboapp) lists it among upgrades. The local record marks iOS listed and Android launch. Verify on fresh and upgraded, signed-in Free accounts without Preview, Remote or shared Plus. Reconcile the listings, app, pricing, FAQ and metadata by OS before promising free access across platforms. Do not send an Android visitor to an unverified free feature.

### 5. Free app and shared care

- **App title** · Free Baby Tracker App for iPhone and Android | Nubo. Keep the directory and introduce it with a saved feed, how to log on one phone without signing in, and how sharing changes setup. Keep `/` for Nubo and the overall experience. Give `/pricing/` ownership of “cost” and the no-subscription article the concrete after-Preview example.
- **Caregivers title** · Free Shared Baby Tracker for Both Parents and Caregivers | Nubo. Keep the local two-phone demonstration. Show who creates the profile, who accepts, when sync needs a connection and how to remove access. Include “Taking the night shift?” and “Tracking twins?” links. Test the reverse phone direction too.
- **First useful action**. A reader should be able to tell if their partner needs a separate account, a paid subscription or the Remote. Keep the invitation steps available in static HTML and make the install links work without interacting with the demo.

## Make the answers findable after the click

The [app page](../../src/pages/app.astro) filters each [directory entry](../../src/data/featureDirectory.ts) by checking whether its topic, text and platform labels together contain every typed term. I reproduced this against the built HTML. “Twins”, “pumping” and “Apple Watch” worked. “Dads”, “partner”, “two babies”, “exclusive pumping”, “night shift” and “baby tracker device” returned no rows. “Device” alone matched nine, including color themes.

| Test input | First useful result | Acceptance check |
| --- | --- | --- |
| dad, dads, both parents, partner, nanny, grandparents | Shared timeline and timers | A visible link opens the invitation steps. |
| night shift, last bottle | Caregiver handoff | The free check is distinguishable from paid Lock Screen features. |
| twins, two babies, multiple children, siblings | Twins and siblings | Both profile selection and independent timers are explained. |
| exclusive pumping, pump output, EP | Private pumping | Sign-in, platform and the separate bottle entry are visible. |
| baby tracker device, physical buttons, Remote | Nubo Remote | A link shows Bluetooth behavior and the purchase path. |
| mixed feeding, combo feeding, formula, breastfeeding | Feed tracking | Explain the types the app actually logs. Avoid implying a special combined event. |

Use natural visible descriptions first. Add a small reviewed synonym list per relevant entry for remaining gaps. Keep synonyms in the local filter logic, preserve platform and plan filters, and offer a reset and relevant help on zero results. Never send free-text searches or baby details to analytics. Keep all core answers in server-rendered HTML. Test on phones, with a keyboard and with scripts disabled. The directory should remain readable without the filter.

For the native app, give product and support the same tests. Verify that a new user can find the profile switcher, invite a second account and distinguish a pumping session from a bottle. If parents miss a step, add a short contextual tip there and mirror the verified label on the site. Do not assume a native search box or a supported deep link. Use the same verified examples for store screenshots and help content, with store-specific release checks.

## What follows the first release

Use the wave number to set review priority. Keep pages that already answer the question. One change can satisfy several groups. Give a separate URL to a task only when it needs its own evidence, explanation or reusable tool. [Google’s spam policies](https://developers.google.com/search/docs/essentials/spam-policies) cover near-duplicate doorway pages.

| Proposed timing | Owner | Work and exit criteria |
| --- | --- | --- |
| Days 1 to 3 | Search lead + product QA | Save the current query-by-page baseline, live titles, selected canonicals and store click rates. Run the pumping, sharing, Remote and twins checks. Record OS, version, plan, result and limitations. |
| Week 1 | Web + editorial | Protect device and free app titles. Review the first screen and product metadata. Link the Bluetooth guide. Confirm the direct marketplace paths. |
| Week 2 | Editorial + web | Update the night-shift article, caregiver links and directory matching. Separate the pumping page from its three supporting articles. Publish only verified claims through the normal release process. |
| Weeks 3 to 4 | Product QA + design + web | Deliver the twin example with authentic profiles and a printed sheet if verified. Otherwise keep the supported profile explanation in the directory and record the blocker. Check discovery links and inspect the released URL. |
| Weeks 5 to 8 | Editorial + search lead | Review Wave 2. Prioritize one feeding demonstration, one printable tool and the strongest next device or sharing question. Compare incoming query groups with the first baseline. |
| Weeks 9 to 12 | Search lead + product | Review outcomes by destination and platform. Expand a proven task, consolidate overlapping answers, or defer. Review Wave 3 only where query evidence, product changes or a safety correction justify work. |

### Wave 2 choices

| Opportunity | Smallest useful addition | When to go further |
| --- | --- | --- |
| Bottle, nursing, formula and combination feeding | Add a partial bottle and a nursing session to `/app/#tracking`. Show amount finished separately from nursing duration. | Build `/baby-feeding-tracker/` only if mixed-feed queries recur across two review periods or parents repeatedly struggle in task tests, and a full day with verified screens adds value. Link the nursing timer article and pumping page. Keep the app section if the short example suffices. |
| Printable logs | Add a filled example and blank day to the [first 12 weeks guide](../../src/content/guides/track-feeding-sleep-diapers-first-12-weeks.mdx). Include time, feed type, amount or duration, diaper, nap and a handoff note. | Test Letter and A4, black and white, no sign-in. Only offer PDF language when the reader can get a working PDF. Adapt the existing grandmother checklist for a sitter. |
| Apple Watch, voice, Alexa | Keep wrist logging at `/app/#watch`, spoken catch-up at `/app/#voice` and the connected skill at `/alexa/`. Explain one bottle via each and the different requirements. | Add a setup guide only for a repeated unresolved task. Separate free paired Watch logging, English on-device voice with review and linked online Alexa with Plus. |
| Nannies, grandparents, daycare | Keep app choice, invitation steps, printable handoff and return-to-work reporting on their existing pages. | Show how to copy one center report without duplicating a bottle. Do not suggest integrations with daycare systems. |
| Switching apps | Use `/compare/#apps` and existing Huckleberry, Nara Baby and Nighp articles. Verify each comparison with dated primary sources. | Name the correct developer when “Baby Tracker” is ambiguous. Check import eligibility by OS, child, time zone and duplicates. Never promise an unverified importer. |
| Sleep and diapers | Improve timer, history and wet/dirty examples first. Keep the age-specific sleep and diaper articles separate from choosing an app. | Verify clinical sources before changing health copy. Keep newborn history distinct from release-dependent forecasts for eligible older babies. |
| Gifts and privacy | Keep recommendations evergreen, route device gifts to `/gift/`, and explain local, synced and backed-up data on `/privacy/`. | Recheck policy and release disclosures before editing trust claims. Never roll a year forward without reviewing the recommendations. |

Wave 3 covers activity logs, growth, milestones, first foods, medicine records, widgets, visual summaries and other narrower questions in the CSV. Keep manual records distinct from health advice. Exclude GPS, pregnancy and fetal tracking, surveillance, wearable breathing or oxygen monitoring, diagnosis, medication dosing, milk supply prescriptions, automated freezer inventory and unsupported integrations. A query about a missing capability can warrant one honest limitation in an existing answer. It does not justify an acquisition page.

## Indexing and measurement

**Discovery, indexing, impressions and outbound clicks are separate checks.** The inventory assigns a preferred page for each query. It cannot establish which URL Google selected. A fragment such as `/app/#profiles` takes a reader to a section of `/app/`. Count only the parent path as an indexable destination. See [Google’s URL guidance](https://developers.google.com/search/docs/crawling-indexing/url-structure).

### Before and after each batch

1. **Baseline**. Export Search Console Web for the latest complete 28 days and previous 28. Also retain a 90-day view for sparse queries. Record dates, US versus all markets, mobile versus desktop, branded versus nonbranded, query, page, clicks, impressions, CTR and position. Use a filtered query group's Pages tab or paired dimensions. Never join two independent aggregate exports as if each query mapped to a known page. See [Search Console performance reports](https://support.google.com/webmasters/answer/7576553?hl=en).
2. **Editorial and engineering**. Review the lead question, a useful first paragraph, a verified example, a limitation and a next step. Follow [title guidance](https://developers.google.com/search/docs/appearance/title-link). Preserve article URLs, dates and [bookmarks](../../src/data/articleBookmarks.json). Set unique metadata, absolute self-canonicals, social previews and appropriate visible schema through BaseLayout. Keep Product on the Remote, app identity at `/app/#app`, Article on posts and only visible Q&A in FAQ markup. Add contextual HTML links from at least two relevant pages for a new destination.
3. **Build**. Run `npm run build`, `python3 scripts/check-site.py dist` and `npm run dev` for implementation work. Test rendered HTML, selectors, contrast, keyboard, 320 and 390 px screens, zoom, no JavaScript, real store links and release flags. Keep the two existing refresh redirects working outside the sitemap. Finish with the ordinary build.
4. **After authorized release**. Confirm HTTP 200, crawlable content, canonical, robots directives, [robots.txt](https://www.nubotracker.com/robots.txt) and inclusion in the [sitemap index](https://www.nubotracker.com/sitemap-index.xml) and child sitemap. Check Google Search Console URL Inspection for the actual indexed status, last crawl, rendered page and Google-selected canonical. Inspect important changed URLs, request indexing once where appropriate, and verify sitemap processing in Search Console and Bing Webmaster Tools. [A crawl request cannot guarantee inclusion](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
5. **Follow-up**. Day 7 checks discovery and technical failures. At days 28, 56 and 90 compare equal complete windows, record releases and annotate changes. Give each batch its own clock. For a new URL, compare the whole query group across the site before and after as well as the new page itself.

### Starter query filters

Use the Search Console Query custom regex filter, then inspect the Pages tab. Review matches manually for product names, GPS and pregnancy. Groups overlap, so do not total their impressions together.

- **Brand** · `(?i)\b(nubo|nubobaby|nübo)\b`
- **Device** · `(?i)(baby track(er|ing) device|physical baby|track(er|ing) button|one[ -]touch|talli|without (a )?phone|nubo remote)`
- **Dads and shifts** · `(?i)(\b(dad|dads|father|fathers)\b|night shift|night duty|split night)`
- **Sharing** · `(?i)(both parents|partner|caregiver|nanny|grandparent|multiple users|shared baby|sync with)`
- **Twins** · `(?i)(twin|multiples|two babies|multiple babies|two children|siblings|two under two)`
- **Pumping** · `(?i)(pump(ing|ed)?|milk output|expressed milk|milk stash)`
- **Free app** · `(?i)(free.*(baby|newborn).*track|(baby|newborn).*track.*free|no subscription|without subscription)`

### Decisions at review

| Observation | Next step |
| --- | --- |
| URL missing from the index | Check crawlability, incoming links, canonical selection, duplicate content and last crawl before rewriting headlines. |
| Indexed but little exposure | Recheck the intent against live results, including user language. Look at the parent topic over 90 days. Avoid creating a second page on sparse data. |
| Impressions rise but few clicks | Compare CTR within similar position, country and device bands. Inspect the actual result title, competing result types and whether the opening answers the query. Test one change per page. |
| Two URLs appear for a cluster | Inspect the actual queries. Keep distinct buying and how-to answers. If the wrong URL repeatedly wins the same task, differentiate headings and links before considering consolidation. Preserve established URLs. |
| Clicks rise but store visits fall | Test the matched platform, visible proof, free/paid caveat and destination on a phone. For how-to pages, check whether the reader already got the answer. |

Use [the current Plausible setup](../../plausible-setup.md) to compare organic landing visits with at least one **App Store Click** or **Google Play Click**, divided by organic landing visits for that destination. Deduplicate visits for the combined rate or report the platforms separately. Use **Amazon Device Click** separately on device and gift paths. **Download Intent Click** is an intermediate action. The [destination handler](../../src/layouts/BaseLayout.astro) tracks **Amazon Review Click** and **Alexa Skill Click** separately from product listing clicks. Compare those three goals from the date that tracking goes live. Keep web clicks separate from downloads, purchases and activation.

For every review, save the period, group, intended and actual landing pages, index status, impressions, clicks, CTR, average position, organic visits, visits with a relevant click, release notes and next decision. Maintain aggregate reporting only. Success means more qualified nonbrand clicks to useful answers and more relevant marketplace visits without losing existing visibility. Report raw counts beside rates and mark sparse results inconclusive. Refresh the CSV with new observed queries, retaining the observation window separately from this historical baseline.
