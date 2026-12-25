# Nubo landing page audit

December 25, 2026 · US English product decisions · [All 117 proposals and their destinations](landing-page-map-2026-12-25.csv)

**Keep the six buying decisions on Compare. Improve the existing pages first. Prepare one new product page for twins once the team verifies the workflow.** The current site answers most of the proposed questions. The most useful missing demonstration is how two caregivers keep two babies’ records straight during overlapping naps and feeds.

For the first 30 proposals, I recommend keeping 12 on existing destinations, improving 13, testing four before creating a page and deferring one. The four tests are twins, mixed feeding, one-handed logging and Apple Watch. The deferred comparison is Baby Daybook.

Across the whole list, 66 proposals already have a useful destination, 24 warrant a targeted improvement, four need a test, 11 should wait for a distinct comparison and 12 involve claims to avoid. These counts describe proposed topics. Several point to the same URL.

## What the six links should do

The [live comparison page](https://www.nubotracker.com/compare/) gives six answers under “Which app fits your family?” They lead to five articles. The AI and free-plan links share a destination. The [homepage](https://www.nubotracker.com/) has a separate set of six benefits. Keep those as quick links to evidence.

The [local comparison draft](../../src/pages/compare.astro) replaces the prominent sleep question with an additional-caregiver link and shortens the answers to labels. The sleep guide still has a link further down. Keep the six live questions and put the caregiver-method guide under shared care. Preserve the existing question anchors when revising the layout so a link to a specific answer still works.

| Decision | Destination | Recommended change |
| --- | --- | --- |
| Can we keep logging for free? | [Free plans](https://www.nubotracker.com/blog/tracking/best-free-baby-tracker-apps/) | Keep the two-caregiver, ongoing-cost test. Make ads, optional upgrades and the first entry after a trial easy to compare. |
| Can both parents and a sitter log? | [Shared trackers](https://www.nubotracker.com/blog/caregiver/best-shared-baby-tracker-apps/) | Show whether the sitter can add a bottle, read earlier notes and lose access automatically. Offer [paper, app or buttons for a nanny or grandparent](https://www.nubotracker.com/blog/caregiver/best-baby-tracker-for-nanny-grandparents/) as a second link. |
| Can I log with my hands full? | [Voice logging](https://www.nubotracker.com/blog/tracking/baby-tracker-apps-with-voice-logging/) | Use “Can I log a bottle and a diaper by voice?” The current guide can answer this precisely. Add a separate one-handed test when results exist. |
| Can I ask about what we logged? | [AI access in free trackers](https://www.nubotracker.com/blog/tracking/best-free-baby-tracker-apps/#conversational-ai) | The link currently lands on the full plan table. Put the question, answer and relevant limits next to the anchor. Cross-link the [AI rows](https://www.nubotracker.com/compare/#ask-nubo) and [Ask Nubo example](https://www.nubotracker.com/app/#ask-nubo). |
| When might the next nap be? | [Sleep comparison](https://www.nubotracker.com/blog/sleep/best-free-baby-sleep-tracker-apps/) | Keep the age, price and difference between an estimate and a plan beside the recommendation. |
| Who can see the log? | [Privacy comparison](https://www.nubotracker.com/blog/privacy/best-private-baby-tracker-apps/) | Keep the comparison of access, deletion and storage. The live guide covers four apps and the local revision covers five. Match the link label to the published guide or omit the count. |

Keep the four-app overview and detailed feature table on the same page. The free, shared, voice, sleep and privacy guides can use different shortlists because each answers a different question. Explain the selection criteria at the top of each. Keep the publisher disclosure and dated sources. A family can choose a different app for a different job. [Comparison evidence](comparison-guides-2026-12-24.md) · [Switching evidence](switching-guides-2026-12-24.md)

## Where to spend the next round of work

### 1. Make the free plan easy to understand

The [app page](https://www.nubotracker.com/app/) has a useful search title and 82 feature cards in the local build. Its opening tells readers to explore features. Give them an answer above the filters, using the same milk, nap and diaper example as the homepage.

> Log a bottle, a nap or a diaper for free on iPhone and Android. Start on one phone without an account. When you want to share, each caregiver signs in separately. You can keep logging offline. Your other phone sees the update after sync.

Link the example to [last feed](https://www.nubotracker.com/app/#last-feed), [offline logging](https://www.nubotracker.com/app/#offline-logging), [invite steps](https://www.nubotracker.com/caregivers/#invite) and [what stays free after Preview](https://www.nubotracker.com/blog/tracking/free-baby-tracker-no-paywalls/). Keep the direct store badges visible.

On [pricing](https://www.nubotracker.com/pricing/), keep the cost table first. Put one line directly above it explaining that everyday tracking requires no subscription, that any eligible Preview ends without starting a charge and that Plus is optional. Link the explanation to the existing free-plan article. On the [six-app guide](https://www.nubotracker.com/blog/tracking/best-free-baby-tracker-apps/), add a verified ads row or a short answer with the scope of each claim. A free plan, a plan without ads and an app with no paid tier are three different questions.

The homepage already says “Start without an account. Sign in to share.” Keep that line. Point “No subscription required” to the free section of Pricing and “No ads or data sales” to the relevant privacy explanation. Keep the homepage focused on the first feed and the handoff.

**Fix search inside the app directory.** I ran the local [feature matcher](../../src/scripts/featureSearch.ts) against the 82 rendered cards with no phone or plan filters. The matcher requires every search word to match the same card. These are results from the local build. They describe what parents can find after arriving on the page.

| Search | Current result | Recommended first result |
| --- | --- | --- |
| twins | Multiple children | Keep it. |
| two babies, baby tracker for twins | No results for either | Multiple children. Add common profile phrases and handle “baby tracker for” as a search prefix. |
| mixed feeding, combo feeding | No results for either | Bottle and nursing cards. Use the actual feeding terms and link the two examples. |
| diaper tracker | Apple Watch and Nubo Remote | Diaper tracking. Give the feature title priority over accessory descriptions. |
| exclusive pumping | No results | Private pumping and the separate bottle log. |
| both parents, dads, night shift | No results for any of the three | Shared timeline and the handoff example. |
| no subscription | No results | Explain free access and offer the existing Free filter. |

Use the smallest set of aliases that fixes these cases. Retest “partner,” “Apple Watch,” “no account” and “last feed,” which already find relevant cards. Check selected plan and phone filters and preserve names such as Nara Baby. Keep free-text searches on the device.

### 2. Show one night across the existing feature pages

Use one fictional example across the [first 12 weeks guide](https://www.nubotracker.com/guides/track-feeding-sleep-diapers-first-12-weeks/), [app directory](https://www.nubotracker.com/app/#tracking) and [night-shift article](https://www.nubotracker.com/blog/caregiver/co-parenting-newborn-tracking/). Each page answers its own question.

- **11:50 p.m.** A parent offers 4 oz and the baby drinks 3 oz. Show the amount consumed in the bottle entry. Keep a separate pumping session private to the signed-in parent.
- **12:07 a.m.** The next caregiver can find the 3 oz bottle from 17 minutes ago after sync. Show why a new calendar day can have no bottle entries yet. A missing record leaves the actual care unknown.
- **12:20 a.m.** The next caregiver logs one mixed diaper. Show where to find the last change and the day’s count. Link clinical questions to the existing [diaper guide](https://www.nubotracker.com/blog/tracking/newborn-diaper-output-normal/).
- **Later that night.** A nursing session includes time on each side and a pause. Demonstrate how to find the last side and what a caregiver with limited access sees. Show separate nursing time and bottle amounts. [Nursing guide](https://www.nubotracker.com/blog/feeding/how-to-track-breastfeeding-without-phone/) · [Visibility](https://www.nubotracker.com/caregivers/#nursing)

Give the new parent a way to try the same shift on paper with the [printable log](https://www.nubotracker.com/tools/baby-log-totalizer/). Add one link from the caregivers page near the invite steps to the [shared comparison](https://www.nubotracker.com/blog/caregiver/best-shared-baby-tracker-apps/). The directory’s voice card should link to the [voice comparison](https://www.nubotracker.com/blog/tracking/baby-tracker-apps-with-voice-logging/) as well as the catch-up tutorial. Link the sleep forecast card to the sleep comparison. The local build currently links these cards to tutorials.

### 3. Put the proof for sleep, AI and privacy next to the claim

**Sleep.** On [Sleep and naps](https://www.nubotracker.com/app/#sleep), show one recorded wake-up time, the interval between two recorded sleeps and an estimated next nap. Keep the newborn history example distinct from the prediction. Use “Free nap and bedtime predictions for babies 3 months and older.” For babies born early, count from the due date. Keep the [existing forecast article](https://www.nubotracker.com/blog/product/why-nubo-does-not-predict-your-baby/) at its established URL despite the historical slug. [Huckleberry’s plans](https://huckleberrycare.com/pricing) illustrate why an estimate and a personalized sleep plan deserve separate answers.

**AI.** Use one question across the [AI comparison](https://www.nubotracker.com/compare/#ask-nubo), [free guide](https://www.nubotracker.com/blog/tracking/best-free-baby-tracker-apps/#conversational-ai) and [Nubo explanation](https://www.nubotracker.com/blog/product/why-nubo-doesnt-have-an-ai-chatbot/). For example, “Has she slept more today than she had by this time yesterday?” A fictional example can show 6 hr 35 min versus 5 hr 23 min, a difference of 1 hr 12 min. Explain the free on-device beta, the logged records it uses and how to check the calculation. Keep voice entry, Ask Nubo, proactive observations and open-ended guidance separate. Avoid a broad AI winner until equivalent tasks are verified.

**Privacy.** The [privacy page](https://www.nubotracker.com/privacy/) already covers local storage, encrypted delivery, personal backups and deletion. Use a short diagram or table showing one bottle on the first phone, the second phone after sync, a personal backup and a separately exported file. Make clear which copies can survive removal. The [privacy comparison](https://www.nubotracker.com/blog/privacy/best-private-baby-tracker-apps/) can own the buying decision. Avoid “no data collection” and “no cloud” promises.

**Store consistency.** The site presents signed-in pumping and CSV export as free. The US Apple description still associates private pumping with Plus. Google Play groups pumping and exports with upgrades. Check both released apps on fresh and upgraded Free accounts outside Preview, shared Plus and Remote access. Confirm the exact export type, then align the listings, pricing, FAQ and comparison rows before promoting these as reasons to switch. [Apple listing](https://apps.apple.com/us/app/baby-tracker-nubo-newborn-log/id1667461158) · [Google Play](https://play.google.com/store/apps/details?id=com.clicksie.nuboapp) · [Product facts](../../src/data/productFacts.ts)

## Four tests that could justify a new URL

| Order | Candidate | What would earn the page |
| --- | --- | --- |
| 1 | **Twins** · proposed `/twins/` | Show two profiles, overlapping naps and a second caregiver. Publish only after confirming the workflow and limits on both platforms. |
| 2 | **Ease of use** · proposed `/blog/tracking/easiest-baby-tracker-apps/` | Compare the same first-time and repeat one-handed tasks with real app versions, equivalent setup, errors and corrections. Publish the method and results. |
| 3 | **Mixed feeding** · proposed `/baby-feeding-tracker/` | First test the directory example. Expand if mixed-feeding questions recur over two review periods or parents consistently fail the task, and a full-day example solves it. |
| 4 | **Apple Watch** · existing [Watch card](https://www.nubotracker.com/app/#watch) | Start with a paired-iPhone walkthrough. Consider a separate comparison only if a wrist-specific decision remains, such as finding the last feed, logging and undoing a mistake. |

### The twins page brief

The [profiles card](https://www.nubotracker.com/app/#profiles) currently gives two sentences about separate timelines and concurrent nap timers. The [keyword inventory](keywords.csv) contains 14 autocomplete phrases in the twins group. Neither the 28-day nor 91-day Search Console query export shows a twins or multiple-babies term. This is a product demonstration opportunity with uncertain demand.

**Proposed title** · Baby Tracker for Twins on iPhone and Android | Nubo

**Opening question** · “Which baby last ate, and can I stop one nap while the other keeps going?”

1. Show two fictional profiles. Start a nap for Ava at 9:10 a.m. and one for Ben at 9:20 a.m. Stop Ava’s at 9:40 a.m. Show the 30-minute sleep and Ben’s running timer.
2. Record a 3 oz bottle for Ava. Have the other caregiver check both profiles after sync. Show which baby has the new entry and how to spot a wrong-profile entry. Document the actual correction steps.
3. Verify the invitation scope for each profile, what happens on reconnect, any limits on simultaneous timers and how to check the active profile before logging. Test iPhone to Android and the reverse.
4. Use actual screens with fictional data. Explain any need to switch profiles. A competitor already demonstrates a combined family view and simultaneous timers. Compare these workflows only after testing them. [Miara’s twins walkthrough](https://getmiara.com/baby-tracker-for-twins)
5. Link from the profiles card, caregiver setup and the first-weeks guide. Keep one page for twins and multiple babies. Include direct store links and the existing printable log for families who want to try the method first.

If the test cannot establish the workflow, improve the profiles card with the verified portion. The existing [SEO plan](../../seo-geo-strategy-2026-12-23.md) puts twins behind the commercial guides. Those guides are now live, so start the twins verification alongside the comparison refresh.

### The other three tests

**Ease of use.** A prior answer test omitted Nubo from a low-effort free-app recommendation. The current voice guide compares documented functions. To answer “Which is easiest?” use a preset bottle, a missed diaper and a corrected amount. Record first and repeat attempts, taps, completion, wrong entries and whether a caregiver can find the result. Separate the setup cost from repeat use. Give every app the same starting conditions. Publish uncertainty and the sample size.

**Feeding.** A dedicated page should show a full day across nursing, a partial bottle, mixed milk, a formula feed and a handoff. Show what the daily total includes. Keep [exclusive pumping](https://www.nubotracker.com/exclusive-pumping/) focused on output versus intake. A specialist already shows several feeding modes side by side. Nubo’s stronger example would follow the same bottle across caregivers and distinguish the private record. [Cubtale’s feeding page](https://www.cubtale.com/pages/baby-feeding-tracker)

**Watch.** The current card covers free wrist logging on watchOS 11 or later with a paired iPhone on iOS 18 or later. Show the last feed and the saved entry on the phone. Distinguish that from paid iPhone Live Activities and planned Wear OS support. Use the [existing Watch comparison](https://www.nubotracker.com/compare/#watch) for price and compatibility today.

## What the search evidence supports

The December 23 exports cover Web search across all countries. The latest complete 28 days run November 24 to December 21. The 91-day view starts September 22. Each query file contains 1,000 rows. These are visible searches that reached Nubo, with no market-wide volume estimate. The page and query tables are separate. A click on a page cannot be assigned to a phrase from these exports.

| Evidence | Interpretation |
| --- | --- |
| “free baby tracker app no subscription” and “free baby tracking app no subscription” had 41 impressions and 0 clicks in 28 days. Average positions were 7.74 and 7.64. | Improve the existing free answer and check which URL Google shows before adding a page. |
| “baby feeding sleep diaper tracker” had 62 impressions and 0 clicks over 91 days. “breastfeeding tracker” had 21 and “baby diaper tracker” had 19. | Show the combined shift first. A single feeding page is a better test than separate bottle, formula and nursing pages. |
| “free baby feeding tracker” and “baby tracker for dads” each had one click in the latest window. | Use real tasks in the existing shift and feeding content. Each phrase appeared once that period. |
| “baby tracker device” had 192 impressions and 3 clicks over 91 days. The device page had 11 clicks from 519 impressions in the latest 28 days. | Keep the physical product prominent. Test “Baby Tracker Device” in the device title with the screen-free use case and keep the Bluetooth explanation near the purchase link. |
| “nara baby alternative” had 86 impressions and 2 clicks over 91 days. The Nara article had 29 clicks from 2,299 impressions in that period and 1 from 427 in the latest 28 days. | Check the actual queries and result title. Keep the same URL for the alternative and versus questions. |
| The app page rose from 3 clicks on 405 impressions to 19 on 1,094. Caregivers had 13 on 624 and Compare had 5 on 138 in the latest period. | Preserve established routes. The current comparison guides arrived after the measurement window. Give them time to be crawled and evaluated. |
| The newborn diaper article had 18 clicks from 7,511 impressions in the latest window. | Keep the health answer focused. Offer a relevant log example where a parent wants to record a change. |

The December 23 [search and AI baseline](p0-baseline-2026-12-23.md) also recorded Nubo’s site in 4 of 25 unbranded retrieval tests. In a separate 25-question web-grounded API test, Nubo was a preferred choice once and the site was cited three times. That sample predates the current guides. It measures those runs only. The next review should check whether a cited answer gets the task, age, platform and price right.

## What to leave out

- **Separate keyword variants.** Use one URL for each named switching decision. The [Huckleberry](https://www.nubotracker.com/blog/tracking/free-huckleberry-alternative/), [Nara Baby](https://www.nubotracker.com/blog/tracking/free-nara-baby-alternative/), [NIGHP](https://www.nubotracker.com/blog/tracking/free-nighp-baby-tracker-alternative/) and [Talli](https://www.nubotracker.com/compare/talli/) guides already cover both alternatives and direct comparisons. Review the reason to stay, the cost after any trial and what can move. Keep the original export. Verify any new importer before promoting it.
- **New competitor pages.** Defer Daybook, Baby Connect, Glow, Cubtale, What to Expect, Sprout and a rival-only comparison. Require recurring switching questions and a specific family decision supported by current primary evidence. A generic competitor name alone offers little help.
- **Audience and platform duplicates.** Use the same invitation example for two parents on different phones. Provide distinct instructions within existing guides for a sitter, grandparents and a workday handoff. Keep iPhone, Android and compatibility details together. Avoid condition-specific claims about ADHD.
- **Unsupported promises.** Avoid pages promising automatic capture, a freezer inventory, unlimited retention, an online shared tracker, open-ended parenting advice or a full personalized schedule. Verify iPad, Apple Health and Siri support before targeting those searches. Keep the browser tools and the phone app clearly identified.
- **A page for every “best” phrase.** Use firsthand evidence for any ranking. Google warns about substantially similar search entrances and recommends original evidence for reviews. Its guidance for AI search builds on ordinary Search eligibility and useful content. [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) · [Review guidance](https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews) · [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## How to decide what earns a second page

1. **Before the next release**, record the live title, selected canonical, first crawl and query-by-page data for the five focused guides and the main product pages. Use the latest complete 28 days, the preceding 28 and a 90-day view. Check US mobile separately. Record the deployment date for each change.
2. **After release**, verify each destination, its visible answer and store links on a phone. Check keyboard access, the no-script answer and the relevant fragment. Confirm indexing in Search Console. A sitemap entry only shows that the URL was submitted for discovery.
3. **At 14, 30, 60 and 90 days**, follow the comparison review schedule. Compare the whole query group across landing pages, including clicks, impressions and competing URLs. Use organic landing visits with an App Store or Google Play click as a measure of intent. Count a visit once or show the platforms separately. Measure Amazon device clicks separately. Small samples remain inconclusive.
4. **Repeat the same AI questions** after the new pages have been crawled. Record source retrieval, citations, recommendations and factual accuracy separately. Check the existing free and shared questions first. Use the same conditions for comparisons and keep each provider’s results separate.
5. **Create a second page only when** the evidence shows a distinct decision, the existing page leaves a task unfinished and the team has a demonstration or comparison that can answer it. If two URLs compete for the same task, clarify the lead answer and links before considering consolidation.

## Audit scope

I checked the live sitemap and a fresh build of the current working tree. Both listed 86 canonical paths. I reviewed live HTML for 24 product and editorial destinations and checked the local build’s main-content links, including the section anchors in the map. The local draft has changes beyond the published site. The scope was a content and search audit, with no mobile app trials, fresh private analytics pull or deployment.

The [CSV](landing-page-map-2026-12-25.csv) follows the submitted inventory in order. Sort by **Top 30 position** to see the suggested launch list. **Keep** means the current destination answers the question. **Strengthen** means improve the indicated page. **Test first** identifies an unresolved decision. **Defer** means wait for useful evidence. **Avoid claim** flags unsupported or overbroad positioning. A blank primary destination means there is no recommended acquisition page. Supporting destinations provide context. A fragment is a section of the existing page.

[Current editorial guidance](../../content_strategy.md) · [Product directory](../../src/data/featureDirectory.ts) · [Search plan](README.md) · [Measurement protocol](../../seo-geo-strategy-2026-12-23.md#7-measurement-and-review-protocol)
