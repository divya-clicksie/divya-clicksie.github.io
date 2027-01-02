# Nubo content strategy and execution tracker

For [www.nubotracker.com](https://www.nubotracker.com/). Reviewed December 19, 2026. The current editorial instructions and link map come first. Earlier briefs are archived below. Their product assumptions, medical references, counts and sample copy are historical. Keep the dated execution log intact.

## What a reader needs first

**Answer the question in the first sentence.** This applies to page titles, section headings, FAQs, article excerpts, comparisons, feature descriptions, demos and tools. State any condition that changes the answer immediately. Follow with the reason, then a short example only when it makes the answer clearer. This takes precedence over opening hooks in archived briefs.

Nubo Baby Tracker is free on iPhone and Android. Start with the app. Show the optional Nubo Remote when a physical button helps, and Alexa when a linked speaker makes sense. Keep a pen and paper in the comparison if they would do the job. A family does not have to buy hardware, pay for Plus or start a trial to log everyday care.

The source of truth for current access, platform wording and release state is [productFacts.ts](src/data/productFacts.ts). Follow [destinations.ts](src/data/destinations.ts) for canonical paths, marketplace links and the scope and date of a price check. Verify against the actual app, release evidence and relevant primary sources before changing a claim. See [the editorial brief](docs/app-discovery/09-editorial.md) and [release evidence](docs/app-discovery/01-evidence.md) for the rationale.

### Reviewing a parent’s question

Nubo’s design philosophy is to give tired parents a second memory. Before publishing, ask **what can the parent now stop doing, remembering or worrying about?** Use the answer to decide which details belong in the opening, which can wait and which to remove.

- Read the heading and first sentence on their own. Could the parent stop there? If the excerpt appears under the title, test that first. Repeat the check on each section, including those that contain tables, screenshots or demos.
- For a yes or no question, give the decision and the relevant limit. For “what” or “how much,” name the feature, amount or cost. For “how,” give the first useful action. For “why,” give the reason. If the answer depends on something, say what changes it. Keep essential safety guidance with the answer.
- Give separate answers to separate questions. Skip opening scenes, analogies, generic reassurance and follow-up questions that delay the answer. Remove details that belong to another topic.
- Give each app feature its own clear explanation. Name what a parent can do and show the practical benefit in the same sentence when possible. Add an example only if it helps. Mention related features where they are required, then link to their own entries for details. For example, Live Activities explains what appears on the Lock Screen. Live Glance explains how another caregiver’s entry updates it.
- **What goes in the bottle log?** Record the time and how much the baby drank. If you offered 4 oz and 1 oz remains, record 3 oz.
- **Is voice logging free?** Yes. In-app voice logging is free, even offline. Alexa requires Nubo Plus.
- Read the heading and first answer together. A parent asking when the baby last ate needs the last logged feed and how long ago it happened. Explain why a bottle at 11:50 p.m. is still visible at 12:07 a.m. before introducing daily totals.
- Check what the record supports. “No feeds logged since midnight” leaves room for an entry someone may add later. A suggested bottle amount is editable during logging. Parents choose the timing of reminders.
- Check the handoff. Can a reader tell what the next caregiver sees after sync, what stays private and what a copied or printed note includes?
- Use plain, specific wording in titles, search aliases, descriptions and structured data. Keep the public summary in `src/data/discoveryText.ts` consistent with the visible explanation. Use direct language instead of wordplay.

## Current product language

| Parent’s question | What the article should explain |
| --- | --- |
| Can I start now? | Free daily logging without a Nubo Remote. One phone can start without signing in. Use a specific example such as a 3 oz bottle, a nap or a diaper. |
| How do I catch up? | Quick Log, manual entry or in-app voice logging with review before saving. Voice processing runs on the phone. After you save an entry, no one can read the transcript in the app. Backups can include transcripts. With Nubo Plus and a linked account, Alexa transcribes speech and sends the text to Nubo. Nubo’s servers interpret the request and send a reply for Alexa to read aloud or display. |
| Can someone else see the last feed? | Unlimited caregiver sync is free. Use separate sign-ins, approval and a shared baby profile. Entries can be logged offline. The phones need to connect and sync before another person sees an update. |
| What stays private? | Keep private pumping separate from the shared bottle log. In feature lists and summaries, say “Private pumping” or “Free private pumping”. Explain sign-in only where it affects setup, access or imports. Use the platform qualifier. Explain exactly which records can sync or appear in a view. Avoid guarantees that nothing leaves a phone. |
| Can I log a screenshot from my daycare app? | Photo logging in Nubo Plus uses cloud AI on iPhone and Android. After stating the Plus requirement, explain how to copy a screenshot of the daily report and tap Clipboard in Nubo. Use Photos for a saved screenshot and Camera for a paper sheet. Parents check and select drafts before saving. Use the current in-app disclosure in [productFacts.ts](src/data/productFacts.ts) for retention and training. Free voice logging processes speech on the phone, even offline. |
| What does Private intelligence mean? | Use Private intelligence for the brand promise and Nubo Intelligence for the feature name. Show how the phone processes speech or compares logs. Explain what can sync after saving and who processes Alexa requests. Use cloud-connected intelligence only for specific features with documented cloud processing. |
| Is Ask Nubo free? | Yes. Keep Ask Nubo in Free. Say “currently by invitation” when describing access. Reserve “beta” for the testing explanation and contact instructions. |
| What changes with Plus? | Make the free and paid boundaries explicit where the decision depends on them. Reminders and CSV export are free. Auto Reminders, Midnight Ember and iPhone Live Activities require Plus. Receiving a message and sending one have different access rules. Check owner permissions for Care Vault. |
| Is there a trial? | Check the eligibility rules for the app Preview. A one-time 14-day Preview for an eligible born profile or confirmed arrival ends without starting a charge. A subscription is a separate purchase managed in the buyer’s store. |
| Can I log from my wrist? | A compatible Apple Watch paired with an iPhone supports free logging. Keep Watch separate from Lock Screen controls and Alexa. |
| Can I move my records? | Explain the source file, supported rows, child, time zone and duplicates. Qualify Huckleberry by platform. Use Nara Baby or Nubo CSV only where verified. There is no verified Nighp importer. Keep the original export. |
| Can I see a change in routine? | History describes saved events. Available Nubo Noticed observations require enough recent and comparison history. They are free on Mondays. Plus opens access throughout the week. |
| Do I need buttons? | Nubo Remote is optional and sold separately on Amazon. A press reaches a nearby paired phone over Bluetooth. Online caregiver sync is a separate step. Each qualifying Remote sync refreshes 30 days of Plus on that phone. Avoid unverified prices, range and timing promises. |

### Release-sensitive writing

Use the server-rendered availability and platform helpers in the article, its navigation and its examples. Keep titles, descriptions, social previews, tags, schema, links, image captions and listing excerpts consistent with what is visible in a given build. The historical sleep slug is intentional. Its title and summary follow [editorial.ts](src/data/editorial.ts).

- **Sleep Forecasts** use the child’s age and recent sleep patterns. Follow the [Sleep Forecasts copy rule](AGENTS.md#copy-rules) and use “Free nap and bedtime predictions for babies 3 months and older.” Explain the due-date adjustment for babies born early only in the “Who can use Sleep Forecasts?” section of the [Sleep Forecasts article](src/content/blog/why-nubo-does-not-predict-your-baby.mdx). Omit it from all other pages, comparison tables, excerpts, metadata, feeds and generated summaries. Keep setup instructions about stopping the timer in the setup guide. Keep the newborn guide focused on sleep history.
- **Nursing details** can be hidden for individual caregivers where supported. Explain what a person sees for nursing logged by others. Total time remains visible. Display settings do not determine whether underlying records sync.
- **Shared Plus** depends on a verified, account-linked active subscription, caregiver approval for that baby and synchronization. Billing remains with the buyer. Existing subscriptions do not cancel automatically. Avoid treating a Remote window or Preview as transferable.
- **Nubo Imprints** needs the platform gate for every reference and link. A sample is for viewing. Personal artwork needs qualifying logs and a completed period. The original PNG for the latest eligible period is free. Personalization, custom dates, parent-written designs and PDF export require Plus. Use fictional examples and remind people to review names, dates and totals before sharing.
- A release candidate is for local review. Check both its rendering and the public build. Product availability must be confirmed before changing the shared release facts.

## Writing and publishing workflow

1. Read the repository instructions and this current guidance. Start with a requested topic or the next active pending task in phase order. Read related MDX first. Update an existing destination when it already answers the question.
2. Identify the decision and the evidence. Give the answer and its essential limits before any example. Show warmth through plain language and useful detail. Avoid fear, guilt, invented first-person stories, blanket rankings and speed claims. Use sentence-case headings. No em dashes.
3. Put the search question or natural primary keyword in the first 80 to 100 words. Keep the title concise and write a useful, unique description and excerpt. Name the task, the person involved and any material access restriction.
4. Keep examples specific. A light mention may be a single way to keep a note. A medium treatment can compare recording methods for one handoff. Reserve a full paper, app and button comparison for a reader choosing among them. Never impose a number of ways to log. For sensitive health topics, keep product coverage brief and secondary to care.
5. Use the original size tiers when planning a new reference article. A focused correction, short setup task or new comparison can be shorter. Aim for about 450 to 700 words of core copy on app comparisons. Cut repetition before adding another paragraph.
6. Use descriptive anchors and link to existing routes. Pick two to five relevant internal links where useful. Include additional source or safety links when needed. Use direct marketplace destinations and the shared store badge component. External marketplace, store, social and video links need `target="_blank"` and `rel="noopener noreferrer"`.
7. Keep original publication dates and categories. Set `dateModified` to the actual revision date. Use the MDX collection schema, then run the build and review the rendered page in a browser. Check mobile and desktop, keyboard and no-script navigation, tables, live anchors, metadata, local image text, alternative text and shared app links.
8. Mark completed writing work with its date and append an entry under **Execution Log**. Preserve all previous entries. Distinguish a local revision from publication or deployment. If a claim cannot be verified, remove or qualify it and record the gap.

### Evidence and health guidance

Verify each academic or health claim against the cited study or current institutional guidance. Check that the link resolves, the cited population and age match, and that an association has not become a promise. Link the specific guidance by name near the claim. Current starting points include the [CDC on newborn breastfeeding](https://www.cdc.gov/infant-toddler-nutrition/breastfeeding/newborn-basics.html), [AAP on safe sleep](https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx) and [AAP on common food allergens](https://www.healthychildren.org/English/healthy-living/nutrition/Pages/when-to-introduce-egg-peanut-butter-and-other-common-food-allergens-to-your-baby-food-allergy-prevention-tips.aspx).

Separate fictional amounts from feeding advice. A chart can describe recorded activity. A feeding timer cannot measure milk transfer, a sleep estimate cannot certify safety and a food journal cannot diagnose or clear an allergen. A personal vaccine log cannot substitute for official documentation. Never recommend waiting to complete a log before seeking care. Do not present clinicians or medical organizations as endorsing Nubo.

### App comparisons

Use the [shared positioning](src/data/positioning.ts) verbatim for the answer to “Why choose Nubo?” and keep the primary tagline with it. The [article layout](src/components/editorial/Article.astro) automatically adds [WhyNubo](src/components/WhyNubo.astro) for registered app pairs and focused guides, except the free comparison, which places the same block after its selection criteria. Register new comparisons in the appropriate list and verify the rendered page contains the sentence once. Use the excerpt and examples to show what the family gains in this particular comparison. Keep the title and description specific to the decision.

Name Nubo as publisher. Start with who should stay and who might switch. Explain actual task cost for a family, free access after a preview or trial, age and platform limits, a switching checklist and one concrete example. Use a compact comparison table, current first-party evidence and visible check dates with country and store where relevant. Distinguish a checked source, a parser test and a hands-on trial. Review monthly and after a price, release, entitlement, privacy or import change.

**Make the case for Nubo through a specific family decision.** When Nubo fits, lead the answer and excerpt with who should choose it, what the family can stop remembering and what it costs. Show that advantage in a realistic example and close with something the reader can try in Nubo. Give a clear reason someone might stay with a competitor. If a requirement rules Nubo out, recommend the qualifying option and explain the limit plainly.

**Separate AI availability from accessibility.** Name which apps can answer questions about logged care and what access costs. Then use “How much formula did we log overnight?” to show where a parent asks, which account they need, what they authorize, whether it works offline and who processes the records. Compare the tracker’s price after trials with any separate assistant requirements. Check each caregiver’s setup separately from repeat use. Credit voice entry, proactive insights, in-app questions and external assistant connections independently. Keep unverified details explicit. See the [AI comparison evidence](docs/seo/comparison-guides-2026-12-24.md#conversational-ai-about-logged-care).

### Files and shared presentation

Use `src/content/blog/<slug>.mdx` or `src/content/guides/<slug>.mdx`. Follow [the collection schema](src/content/config.ts). Both collections use `title`, `description`, `datePublished`, `dateModified` and an author defaulting to Nubo Team. Add `excerpt` and useful `tags`. Blog posts also take `primaryKeyword` and a category of `sleep`, `feeding`, `tracking`, `caregiver`, `privacy`, `product` or `gifts`. Optional local image fields are `heroImage` and `ogImage`.

Blog and guide layouts provide article metadata and store links. Keep the publication date out of body copy. Dated source checks remain visible where claims change. Use [reviewed media](src/data/discoveryMedia.ts) when a screen teaches the reader something. Identify fictional examples and reject old screenshots containing outdated prices, plan labels or feature claims.

## Active link map

| Reader task | Destination | Where to continue |
| --- | --- | --- |
| Start a newborn log | `/guides/track-feeding-sleep-diapers-first-12-weeks/` | `/app/`, `/faq/`, `/caregivers/` |
| Recover a missed bottle | `/blog/tracking/catch-up-baby-logging-after-the-fact/` | `/app/#voice` |
| Choose an app or switch | `/compare/` | Existing tracking articles for Huckleberry, Nara Baby and Baby Tracker by Nighp, with import steps linked from `/app/#switch` |
| Compare ongoing free plans | `/blog/tracking/best-free-baby-tracker-apps/` | `/blog/caregiver/best-shared-baby-tracker-apps/`, `/app/#switch` |
| Compare free sleep predictions | `/blog/sleep/best-free-baby-sleep-tracker-apps/` | `/app/#sleep-forecasts` and the Huckleberry switching guide |
| Choose a voice workflow | `/blog/tracking/baby-tracker-apps-with-voice-logging/` | `/app/#batch-voice-logging`, `/alexa/` |
| Check free access | `/free-baby-tracker/` | `/pricing/#free`, `/pricing/#plus` |
| Share a shift | `/blog/caregiver/how-to-share-baby-tracking-with-nanny/` | `/caregivers/#invite`, `/privacy/` |
| Catch up after a night shift | `/blog/caregiver/care-recap-caregiver-handoff/` | `/app/#caregiver-handoff`, `/app/#handoff` |
| Follow a baby’s cues | `/blog/caregiver/responsive-caregiving/` | `/app/#observations`, `/caregivers/` |
| Stay connected from outside the NICU | `/blog/caregiver/staying-connected-with-your-baby-in-the-nicu/` | `/caregivers/#invite`, `/blog/product/fenton-preemie-growth-charts/` |
| Reconcile a daycare daily report | `/blog/caregiver/daycare-daily-report/` | `/app/#photo-logging`, `/tools/caregiver-handoff-builder/` |
| Track twins on separate timelines | `/twins/` | `/app/#profiles`, `/caregivers/#invite` |
| Check an exported baby log | `/blog/privacy/export-baby-tracker-data/` | `/app/#csv-export`, `/privacy/#backup-status` |
| Print a handoff | `/blog/caregiver/returning-to-work-baby-caregiver-handoff/` | `/blog/caregiver/grandma-baby-handoff-checklist/` |
| Keep pumping private | `/blog/privacy/pumping-tracker-private-data/` | `/exclusive-pumping/`, `/blog/feeding/exclusive-pumping-tracker/` |
| Understand a nap | `/blog/product/why-nubo-does-not-predict-your-baby/` | `/app/#sleep`, `/pricing/` |
| Understand Nubo Intelligence | `/blog/product/nubo-intelligence/` | `/app/#journal`, `/blog/tracking/catch-up-baby-logging-after-the-fact/` |
| How does Ask Nubo answer questions privately? | `/blog/product/why-nubo-doesnt-have-an-ai-chatbot/` | `/app/#ask-nubo`, `/privacy/#ask-nubo`, `/blog/product/nubo-intelligence/` |
| Understand Nubo’s design philosophy | `/blog/product/designing-a-second-memory-for-tired-parents/` | `/about/#philosophy`, `/app/#last-feed`, `/caregivers/` |
| Save a keepsake when supported | `/imprints/` | Qualifying logs and completion in the app, then `/pricing/` for extras |
| Compare privacy for a shared log | `/blog/privacy/best-private-baby-tracker-apps/` | `/blog/privacy/nubo-privacy-architecture/`, `/blog/privacy/what-data-does-baby-tracking-app-collect/` |
| Decide whether to sign in | `/blog/privacy/why-nubo-asks-you-to-sign-in/` | `/privacy/#sign-in`, `/faq/#backup-status`, `/privacy-policy/#app` |
| Understand Nubo’s privacy philosophy | `/blog/privacy/nubo-privacy-architecture/` | `/privacy/`, `/privacy-policy/` |
| Choose paper, the app or buttons | `/blog/tracking/physical-baby-tracker-vs-app/` | `/compare/#hardware`, `/compare/talli/`, `/device/` |
| Find more help | `/resources/` | `/blog/`, `/guides/`, `/faq/`, `/contact/` |

### Backlog

POST-020 is superseded by the comparison hub and its three existing app comparisons. Keep the hardware comparison at its current address. There is no new four-way article to publish. Check query and support evidence before adding a separate Apple Watch walkthrough, CSV troubleshooting guide, mixed-phone Plus FAQ or further app comparison.

### Focused app comparisons

US English, iPhone and Android, 450 to 700 words each. Use an illustrative shift, a sourced table and a reason to keep the current app. The four-app hub and individual switching articles keep their own scope.

| Brief and primary query | Destination | Decision and logging coverage | Status |
| --- | --- | --- | --- |
| A08 best free baby tracker apps | `/blog/tracking/best-free-baby-tracker-apps/` | Two parents need free logging and sharing. Compare a third and fourth caregiver, ads, history and plan requirements after trials. Medium. | Revised locally 2026-12-28 |
| A09 best baby tracker apps for both parents | `/blog/caregiver/best-shared-baby-tracker-apps/` | Mixed phones and a sitter who must see the last feed, log and lose access after a shift. Compare read-only and limited history. Medium. | Revised locally 2026-12-27 |
| Best private baby tracker app | `/blog/privacy/best-private-baby-tracker-apps/` | Compare where shared history lives, caregiver access and what happens when tracking ends. Light. | Revised locally 2026-12-28 |
| A10 easiest baby tracker apps | `/blog/tracking/easiest-baby-tracker-apps/` | Compare one-handed tasks only after equivalent hands-on trials with versions and results. Heavy. | Awaiting study |
| A14 free baby sleep tracker apps | `/blog/sleep/best-free-baby-sleep-tracker-apps/` | Can a family get a personal nap estimate at this age for free? Separate timers, reminders and planning. Light. | Revised locally 2026-12-27 |
| A14 baby tracker apps with voice logging | `/blog/tracking/baby-tracker-apps-with-voice-logging/` | Recover two missed events. Compare offline speech, review, Siri and a connected speaker. Medium. | Revised locally 2026-12-28 |

## Archived planning material

<details>
<summary>Original size tiers, research leads, cross-links and phase briefs from the 2026 plan</summary>

The following plans document earlier decisions. The active instructions above replace old access rules, device-led positioning, clinical claims, feature counts, example links, word targets for corrections and file naming. The completed MDX and shared product data are authoritative. Do not use this archive as copy or as an open task list.

## Post Sizing Tiers

Not every post needs to be big. Some topics have a sharp, single insight that gets diluted by padding. Shorter posts can rank just as well when they answer the query faster and more completely than competitors. Each post is assigned a tier:

| Tier | Word range | When to use | Three-ways cap |
|------|-----------|-------------|----------------|
| **Full** | 1,200-2,500 | Reference tables, hub posts (high inbound links), high-anxiety topics needing reassurance depth, decision-stage comparisons | Light / Medium / Heavy per post |
| **Medium** | 900-1,100 | Genuine depth but a simpler core insight. The value is a table, template, or single framework, not long prose. | Light or Medium |
| **Mini** | 500-800 | Single-insight posts. The answer is a chart, a screenshot walkthrough, or a 5-paragraph explanation. Readers came for one thing. Respect their time. | Light only (one sentence max) |

### Tier assignments

| Tier | Posts |
|------|-------|
| **Full** | 001, 002, 003, 004, 005, 006, 008, 009, 011, 012, 013, 015, 016, 020, 022, 026, 027, 028 |
| **Medium** | 007, 010, 018 |
| **Mini** | 014, 017, 019, 021, 023, 024, 025 |

### Per-post reference suggestions (all verified)

| Post | Topic area | Suggested references |
|------|-----------|---------------------|
| **POST-001** Wake windows | Age-appropriate wake windows, sleep pressure | Mindell JA et al., "Development of infant and toddler sleep patterns: real-world data from a mobile application" (J Sleep Res, 2016; PMID 27252030). National Sleep Foundation age-based sleep duration recommendations (2015). |
| **POST-002** Feeding schedule | Feeding frequency, hunger cues, intake volumes | AAP "Infant Food and Feeding" policy guidelines. WHO "Infant and Young Child Feeding" fact sheet. Kent JC et al., "Volume and frequency of breastfeedings and fat content of breast milk throughout the day" (Pediatrics, 2006; PMID 16510619). |
| **POST-003** Why track | Benefits of structured infant monitoring | AAP guidance on well-child visit preparedness. *(No verified paper specifically on infant tracking benefits. Writer should research and verify any specific citation before use.)* |
| **POST-004** Sleep regressions | Sleep consolidation, developmental leaps | Henderson JMT et al., "Sleeping through the night: the consolidation of self-regulated sleep across the first year" (Pediatrics, 2010; PMID 20974775). Galland BC et al., "Normal sleep patterns in infants and children: a systematic review" (Sleep Medicine Reviews, 2012; PMID 21784676). Mindell JA & Owens JA, "A Clinical Guide to Pediatric Sleep" (Lippincott Williams & Wilkins, 3rd ed., 2015). |
| **POST-005** Cluster feeding | Cluster feeding patterns, milk supply regulation | Kent JC et al., "Volume and frequency of breastfeedings and fat content of breast milk throughout the day" (Pediatrics, 2006; PMID 16510619). Academy of Breastfeeding Medicine clinical protocols. |
| **POST-007** Sleep hours | Total sleep norms by age | Hirshkowitz M et al., "National Sleep Foundation's sleep time duration recommendations" (Sleep Health, 2015; PMID 29073412). Paruthi S et al., "Recommended amount of sleep for pediatric populations: a consensus statement of the AASM" (J Clin Sleep Med, 2016; PMID 27250809). |
| **POST-011** Baby app privacy | Health data privacy, COPPA | FTC COPPA guidelines. Huckvale K et al., "Unaddressed privacy risks in accredited health and wellness apps" (BMC Medicine, 2015; PMID 26404673). Grundy Q et al., "Data sharing practices of medicines related apps" (BMJ, 2019; PMID 30894349). |
| **POST-012** Eat play sleep | Circadian rhythm development, feed-wake-sleep patterns | Rivkees SA, "Developing circadian rhythmicity in infants" (Pediatrics, 2003; PMID 12897290). |
| **POST-015** Is baby eating enough | Adequacy indicators, weight gain, diaper output | AAP clinical guidance on breastfed infant weight gain. WHO Multicentre Growth Reference Study Group (2006). *(Writer should research and verify any specific newborn weight-loss studies before citing.)* |
| **POST-017** Diaper output | Normal diaper counts, stool patterns | Fontana M et al., "Bowel frequency in healthy children" (Acta Paediatrica Scandinavica, 1989; PMID 2688353). AAP HealthyChildren.org diaper output guidelines. |
| **POST-019** Contact napping | Safe sleep, biological basis of contact sleep | Ball HL, "Breastfeeding, bed-sharing, and infant sleep" (Birth, 2003; PMID 12911801). Moon RY et al., AAP Task Force on SIDS, "Sleep-Related Infant Deaths: Updated 2022 Recommendations" (Pediatrics, 2022; PMID 35726558). |
| **POST-021** Midnight Ember | Blue light and melatonin suppression | Shechter A et al., "Blocking nocturnal blue light for insomnia: A randomized controlled trial" (J Psychiatr Res, 2018; PMID 29101797). Burkhart K & Phelps JR, "Amber lenses to block blue light and improve sleep: a randomized trial" (Chronobiol Int, 2009; PMID 20030543). Lockley SW et al., "Short-wavelength sensitivity for the direct effects of light on alertness, vigilance, and the waking electroencephalogram in humans" (Sleep, 2006; PMID 16494083). |
| **POST-022** Fenton charts | Preemie growth methodology | Fenton TR & Kim JH, "A systematic review and meta-analysis to revise the Fenton growth chart for preterm infants" (BMC Pediatrics, 2013; PMID 23601190). Fenton TR, Elmrayed S & Alshaikh BN, "Fenton Third-Generation Growth Charts of Preterm Infants Without Abnormal Fetal Growth" (Paediatr Perinat Epidemiol, 2025; PMID 40534585). WHO Multicentre Growth Reference Study Group, "WHO Child Growth Standards" (2006). |
| **POST-025** Vaccine tracker | Immunization schedule complexity | CDC "Recommended Child and Adolescent Immunization Schedule." WHO vaccine position papers. |
| **POST-028** Allergen introduction | Early allergen introduction guidelines, FALCPA Top 9, wait windows | Du Toit G et al., "Randomized trial of peanut consumption in infants at risk for peanut allergy" (LEAP study, NEJM, 2015; PMID 25705822). Perkin MR et al., "Randomized trial of introduction of allergenic foods in breast-fed infants" (EAT study, NEJM, 2016; PMID 26942922). ASCIA Guidelines for infant feeding and allergy prevention. AAP "Introduction of Allergenic Foods" clinical guidance. |
| **Bonus post** What To Expect | Age-specific newborn guidance, expected feeding, sleep, diaper, growth, and development norms | AAP newborn care and well-visit guidance. WHO Infant and Young Child Feeding fact sheet. La Leche League guidance on colostrum-to-milk transition and cluster feeding. *(Writer should verify the current institutional pages and add one peer-reviewed source for newborn weight-loss ranges or early feeding norms before publishing.)* |
| **POST-026** Privacy architecture | Health data sensitivity, encryption standards | HIPAA Security Rule (45 CFR 164) as a benchmark. Huckvale K et al. (BMC Medicine, 2015; PMID 26404673) for health app privacy context. *(Writer should verify any specific NIST or OWASP references before citing.)* |

---

## Content Pillars

| Pillar | Slug | Description |
|--------|------|-------------|
| Sleep | `/blog/sleep/` | Sleep science, schedules, regressions, wake windows |
| Feeding | `/blog/feeding/` | Feeding schedules, breastfeeding, formula, hunger cues |
| Tracking | `/blog/tracking/` | Why tracking matters, physical vs app, data literacy |
| Caregiver | `/blog/caregiver/` | Nanny coordination, partner sync, grandparents |
| Privacy | `/blog/privacy/` | Baby data privacy, what apps collect, Nubo's model |
| Product | `/blog/product/` | Nubo feature deep-dives, UX design philosophy, how-it-works |

---

## Internal Cross-Linking Map

Every post should link to at least 2 other posts once the blog has 3+ published. This map identifies every natural linking opportunity. When writing a post, use the **Outbound links** list to embed contextual links. Anchor text should feel editorial, never "click here."

### Hub posts (linked FROM many others)

These posts are referenced most often and should be published early in each phase:

| Hub post | Role | Inbound link count |
|----------|------|--------------------|
| **POST-003** · Why track | The foundational "why" that every other post leans on | 17 (linked from nearly all) |
| **POST-027** · Invisible tracker | The definitive ecosystem post; other posts link here for "how it all works" | 11 |
| **POST-002** · Feeding schedule | Reference for expected feeding frequencies | 8 |
| **POST-009** · Physical vs app | The definitive method comparison | 8 |
| **POST-013** · Pediatrician visit | The "what to do with the data" payoff post | 8 (now includes Phase 4 links) |
| **POST-021** · Midnight Ember | Night mode deep-dive; linked from every 3am scenario post | 6 |

### Cross-linking by post

Each post lists its outbound links (posts it should link TO) and the context where the link fits naturally.

---

**POST-001 · Wake windows** (Sleep)
| Link to | Anchor context |
|---------|----------------|
| POST-003 | "If you're not sure whether tracking is worth the effort, [here's what you actually learn from it]." |
| POST-004 | "Wake windows shift during sleep regressions. [Here's what to expect at every age.]" |
| POST-007 | "Wake windows and total sleep hours are two sides of the same coin. [See the full sleep table.]" |
| POST-012 | "Wake windows define the 'play' portion of eat-play-sleep. [How to build that routine.]" |

---

**POST-002 · Feeding schedule** (Feeding)
| Link to | Anchor context |
|---------|----------------|
| POST-003 | "Tracking feeds helps you answer the pediatrician's questions. [Why tracking matters.]" |
| POST-005 | "Cluster feeding throws the schedule out the window. [What cluster feeding actually looks like.]" |
| POST-008 | "If logging feeds feels hard at 2am, [here are three ways to track breastfeeding] without your phone." |
| POST-013 | "Your pediatrician will ask about feeds at every visit. [What to bring and what data to have ready.]" |
| POST-015 | "Worried your baby isn't eating enough? [Here's how to tell.]" |
| POST-028 | "When solids start, allergen introductions add a new layer of tracking. [How to manage all 9.]" |

---

**POST-003 · Why track** (Tracking) — HUB
| Link to | Anchor context |
|---------|----------------|
| POST-008 | "For a hands-on look at how the three methods compare for breastfeeding, [see our nursing-specific guide]." |
| POST-009 | "Want a deeper comparison of physical trackers vs. apps? [Read the full breakdown.]" |
| POST-011 | "Privacy matters when you're logging your baby's health data. [What baby apps actually collect.]" |
| POST-013 | "The real payoff of tracking is the pediatrician visit. [Here's what to bring.]" |
| POST-020 | "Ready to pick a specific tool? [Compare Nubo, Huckleberry, Talli, and BabyConnect.]" |

---

**POST-004 · Sleep regressions** (Sleep)
| Link to | Anchor context |
|---------|----------------|
| POST-001 | "During a regression, wake windows often need to shrink. [See the full wake window chart.]" |
| POST-003 | "Tracking data is what lets you tell the pediatrician 'this started Tuesday.' [Why tracking matters.]" |
| POST-007 | "If total daily sleep drops suddenly, you're probably in a regression. [How much sleep is normal.]" |
| POST-012 | "Regressions often break the eat-play-sleep rhythm. [How to rebuild the routine.]" |
| POST-019 | "Contact napping tends to increase during regressions. [Everything you need to know about contact naps.]" |

---

**POST-005 · Cluster feeding** (Feeding)
| Link to | Anchor context |
|---------|----------------|
| POST-002 | "Outside of cluster phases, most feeding follows a predictable pattern. [See the full schedule.]" |
| POST-003 | "Tracking helps you distinguish a cluster from a real supply problem. [Why data matters.]" |
| POST-008 | "Logging during a cluster feed is hard when your hands are full. [Three ways to track nursing sessions.]" |
| POST-015 | "The #1 fear during cluster feeding is 'is my baby getting enough?' [How to tell.]" |

---

**POST-006 · Nanny tracking** (Caregiver)
| Link to | Anchor context |
|---------|----------------|
| POST-003 | "Before setting up a system with your nanny, it helps to understand [why tracking matters in the first place]." |
| POST-009 | "For a full comparison of paper, apps, and devices, [see our tracking method guide]." |
| POST-010 | "The communication challenges with a nanny mirror what happens [between co-parents]." |
| POST-014 | "If grandparents also watch the baby, the same friction applies. [How to set up grandparent-friendly tracking.]" |
| POST-018 | "Nanny tracking becomes critical when you return to work. [The complete handoff guide.]" |

---

**POST-007 · Newborn sleep hours** (Sleep)
| Link to | Anchor context |
|---------|----------------|
| POST-001 | "If your baby is awake longer than expected, the problem might be the wake window. [See the chart.]" |
| POST-003 | "Tracking sleep totals is easier than doing the math in your head. [Three ways to do it.]" |
| POST-004 | "A sudden drop in total sleep often means a regression has started. [The complete regression guide.]" |
| POST-012 | "The eat-play-sleep cycle helps you build structure around sleep. [How to start.]" |
| POST-019 | "Contact naps count toward daily totals. [Is contact napping right for your family?]" |

---

**POST-008 · Track breastfeeding** (Feeding)
| Link to | Anchor context |
|---------|----------------|
| POST-002 | "Knowing how many feeds you're logging helps you match [the expected feeding schedule]." |
| POST-003 | "Not sure if tracking is worth the trouble? [Here's the case for it.]" |
| POST-005 | "During cluster feeds, logging feels impossible. [What cluster feeding is and when it ends.]" |
| POST-006 | "If someone else feeds the baby, the tracking system needs to work for them too. [How to share with a nanny.]" |
| POST-009 | "For a broader comparison beyond breastfeeding, [see physical tracker vs. app]." |
| POST-020 | "Ready to pick a product? [Compare Nubo, Huckleberry, Talli, and BabyConnect.]" |

---

**POST-009 · Physical tracker vs app** (Tracking)
| Link to | Anchor context |
|---------|----------------|
| POST-003 | "Start with the basics: [why tracking matters at all]." |
| POST-006 | "For multi-caregiver households, the method question matters more. [How to set up nanny tracking.]" |
| POST-008 | "See how the three methods compare in a specific scenario: [breastfeeding at 2am]." |
| POST-011 | "Privacy is a real axis of comparison. [What baby tracking apps actually collect.]" |
| POST-014 | "For grandparents, the simplicity gap between methods gets even wider. [Grandparent-friendly tracking.]" |
| POST-020 | "For a product-by-product comparison, [see our full tracker breakdown]." |

---

**POST-010 · Co-parenting tracking** (Caregiver)
| Link to | Anchor context |
|---------|----------------|
| POST-003 | "The foundation of co-parenting with data is deciding [why and what to track]." |
| POST-006 | "When a nanny enters the picture, the same sync challenges multiply. [Nanny tracking setup.]" |
| POST-014 | "Grandparents caring for the baby need the same visibility. [How to keep them in the loop.]" |
| POST-018 | "When one parent returns to work, real-time sync goes from nice to essential. [The handoff guide.]" |

---

**POST-011 · Baby app privacy** (Privacy)
| Link to | Anchor context |
|---------|----------------|
| POST-003 | "Privacy is one factor in the tracking decision. [Start with the full picture.]" |
| POST-009 | "See how paper, apps, and devices compare on privacy and other factors. [The full comparison.]" |
| POST-020 | "For specific privacy policies of Nubo, Huckleberry, and others, [see the product comparison]." |

---

**POST-012 · Eat play sleep** (Sleep)
| Link to | Anchor context |
|---------|----------------|
| POST-001 | "The 'play' phase is defined by your baby's wake window. [See the chart by age.]" |
| POST-002 | "The 'eat' phase follows [expected feeding frequencies]." |
| POST-003 | "Logging all three events gives you a data trail. [Why that matters.]" |
| POST-004 | "Regressions often break the cycle. [How to recognize and survive each one.]" |
| POST-007 | "If your baby's total sleep seems off, the routine may need adjusting. [How much sleep is normal.]" |

---

**POST-013 · Pediatrician visit** (Tracking)
| Link to | Anchor context |
|---------|----------------|
| POST-002 | "The doctor will ask about feeding frequency. [See the expected schedule.]" |
| POST-003 | "Walking in with data instead of guesses changes the whole visit. [Why tracking pays off.]" |
| POST-007 | "They'll ask about sleep totals. [Here's what's normal.]" |
| POST-015 | "The 'is my baby eating enough?' question often comes up at visits. [How to answer it before you arrive.]" |
| POST-017 | "Diaper counts are one of the first things the pediatrician checks. [Normal diaper output by age.]" |
| POST-028 | "Allergen history is another data point the pediatrician will ask about. [How to track introductions.]" |

---

**POST-014 · Grandparent tracking** (Caregiver)
| Link to | Anchor context |
|---------|----------------|
| POST-003 | "Before handing Grandma a tracker, it helps to understand [what you're tracking and why]." |
| POST-006 | "The nanny version of this problem looks similar. [Nanny tracking setup.]" |
| POST-009 | "For a full breakdown of methods, [see physical tracker vs. app]." |
| POST-010 | "If both parents and grandparents are sharing care, [co-parenting tracking] covers the partner side." |
| POST-016 | "Nubo makes a great grandparent gift. [See more practical gift ideas.]" |

---

**POST-015 · Is newborn eating enough** (Feeding)
| Link to | Anchor context |
|---------|----------------|
| POST-002 | "Start with expected feeding frequencies. [The full schedule.]" |
| POST-005 | "Cluster feeding can feel like the baby isn't satisfied, but it's usually normal. [What cluster feeding is.]" |
| POST-013 | "If you're unsure, the pediatrician visit is the place to get answers. [What to bring.]" |
| POST-017 | "Wet diaper count is one of the four key indicators. [Full diaper output guide.]" |
| POST-003 | "Tracking feeds and diapers takes the guesswork out of this question. [Three ways to do it.]" |

---

**POST-016 · Baby shower gifts** (Gift/Conversion)
| Link to | Anchor context |
|---------|----------------|
| POST-003 | "A baby tracker is the kind of gift that earns its keep. [Why new parents track.]" |
| POST-009 | "Wondering why a physical tracker instead of an app? [Here's the difference.]" |
| POST-014 | "Nubo also makes a great gift for grandparents. [Grandparent-friendly tracking.]" |

---

**POST-017 · Diaper output** (Tracking)
| Link to | Anchor context |
|---------|----------------|
| POST-002 | "Diaper output is directly tied to intake. [See the feeding schedule.]" |
| POST-003 | "Tracking diapers sounds tedious, but it's one of the simplest things to log. [Why it's worth doing.]" |
| POST-013 | "Your pediatrician will ask about diaper counts. [How to walk in prepared.]" |
| POST-015 | "Wet diapers are one of the top indicators that your baby is eating enough. [The full reassurance guide.]" |

---

**POST-018 · Return to work handoff** (Caregiver)
| Link to | Anchor context |
|---------|----------------|
| POST-002 | "Include expected feeding times in the handoff sheet. [Feeding schedule by age.]" |
| POST-003 | "If your caregiver is new to tracking, [start with the basics]." |
| POST-006 | "Setting up tracking with a nanny is the first step. [The full nanny guide.]" |
| POST-010 | "The partner dynamic also shifts when one parent goes back to work. [Co-parenting tracking.]" |
| POST-014 | "If grandparents are stepping in, [set them up for success]." |

---

**POST-019 · Contact napping** (Sleep)
| Link to | Anchor context |
|---------|----------------|
| POST-001 | "Contact naps happen within (or because of) wake windows. [See the timing chart.]" |
| POST-003 | "Even during contact naps, you want the data. [Three ways to track.]" |
| POST-004 | "Contact napping often increases during regressions. [The full regression guide.]" |
| POST-007 | "Contact naps count toward total daily sleep. [How many hours is normal.]" |
| POST-012 | "In eat-play-sleep, the contact nap is the 'sleep' phase. [How the routine works.]" |

---

**POST-020 · Baby tracker comparison** (Tracking) — CULMINATION
| Link to | Anchor context |
|---------|----------------|
| POST-003 | "Not sure you even want to track? [Start here.]" |
| POST-008 | "See how the three methods compare for breastfeeding specifically. [Nursing-session tracking.]" |
| POST-009 | "For a category-level comparison (not product-specific), [physical tracker vs. app]." |
| POST-011 | "Privacy is a real differentiator. [What baby apps collect.]" |
| POST-006 | "If caregiver sync is your top priority, [see the nanny tracking guide]." |
| POST-021 | "Nubo's Midnight Ember night mode [constrains blue light to amber wavelengths]." |
| POST-023 | "Smart Averages [exclude under-logged days] so your daily totals are real." |
| POST-026 | "For a deep-dive on how Nubo handles your data, [see the privacy architecture post]." |
| POST-027 | "Want to see how the whole ecosystem works together? [The invisible tracker.]" |

---

**POST-021 · Midnight Ember night mode** (Product)
| Link to | Anchor context |
|---------|----------------|
| POST-001 | "Wake windows matter most at 3am. [See the full chart.]" |
| POST-007 | "Checking total sleep hours shouldn't cost you your own sleep. [How much should a newborn sleep.]" |
| POST-008 | "Midnight Ember was designed for the 2am nursing session. [Three ways to track breastfeeding.]" |
| POST-019 | "Dark-room contact naps are where every photon matters. [The contact napping guide.]" |
| POST-027 | "Midnight Ember is one piece of the ecosystem. [See how all the pieces fit together.]" |

---

**POST-022 · Fenton preemie growth charts** (Product)
| Link to | Anchor context |
|---------|----------------|
| POST-013 | "Growth chart data is most useful at the pediatrician visit. [What to bring and how to prepare.]" |
| POST-023 | "Accurate averages matter even more for preemies. [How Smart Averages work.]" |
| POST-025 | "Preemie immunization schedules are often catch-up. [The vaccine tracker.]" |
| POST-026 | "Growth measurements are sensitive health data. [How Nubo protects it.]" |
| POST-027 | "Growth charts are entered in the app. [See the full ecosystem.]" |

---

**POST-023 · Smart Averages** (Product)
| Link to | Anchor context |
|---------|----------------|
| POST-002 | "The pediatrician asks 'how much is she eating per day?' [Expected feeding schedule by age.]" |
| POST-013 | "Smart Averages give you the real number for the waiting room. [What to bring to the visit.]" |
| POST-015 | "When the 'is she eating enough?' anxiety hits, accurate data is the antidote. [How to tell.]" |
| POST-022 | "For preemies, accurate averages matter even more. [Fenton charts for corrected-age tracking.]" |
| POST-027 | "Smart Averages are the safety net for incomplete data. [How the whole ecosystem reduces gaps.]" |

---

**POST-024 · Phone Hand mode** (Product)
| Link to | Anchor context |
|---------|----------------|
| POST-008 | "One-handed breastfeeding logging is the core use case. [Three ways to track nursing.]" |
| POST-019 | "Contact napping with one free hand. [The scenario where Phone Hand mode matters most.]" |
| POST-021 | "Phone Hand mode at 3am pairs with Midnight Ember. [Why your night mode matters.]" |
| POST-027 | "Phone Hand mode solves the app-interaction constraint. The device and Alexa solve the others. [The full ecosystem.]" |

---

**POST-025 · Vaccine tracker** (Product)
| Link to | Anchor context |
|---------|----------------|
| POST-013 | "An immunization record is one of the most useful things to have at a well-child visit. [The full prep guide.]" |
| POST-022 | "Preemie catch-up schedules add complexity. [Fenton charts for corrected-age tracking.]" |
| POST-026 | "Vaccine records are health data. [How Nubo keeps it encrypted.]" |
| POST-027 | "The vaccine tracker is one part of the app. [See how the ecosystem works.]" |

---

**POST-026 · Privacy architecture** (Privacy)
| Link to | Anchor context |
|---------|----------------|
| POST-011 | "Start with the broader question: [what do baby tracking apps actually collect?]" |
| POST-020 | "Privacy is a real axis of comparison between trackers. [The product comparison.]" |
| POST-022 | "Growth measurements are among the most sensitive data. [Fenton charts for preemies.]" |
| POST-025 | "Immunization records sync to all caregivers via encrypted pipeline. [The vaccine tracker.]" |
| POST-027 | "The device uses Bluetooth only. The app stores locally. The server relays encrypted blobs. [The full ecosystem.]" |

---

**POST-027 · The invisible tracker (ecosystem)** (Product) — PRODUCT HUB
| Link to | Anchor context |
|---------|----------------|
| POST-003 | "The foundation: [why tracking matters at all]." |
| POST-006 | "Multi-caregiver sync in practice. [Setting up tracking with your nanny.]" |
| POST-009 | "For the category-level comparison, [physical tracker vs. app]." |
| POST-021 | "Midnight Ember: the night-mode deep-dive. [How it preserves dark adaptation.]" |
| POST-023 | "Smart Averages: the safety net for incomplete days. [How the algorithm works.]" |
| POST-024 | "Phone Hand mode: one-handed app interaction. [The UX design story.]" |
| POST-025 | "88 vaccines in the tracker. [The immunization record deep-dive.]" |
| POST-026 | "Privacy architecture: E2E encryption explained. [The full technical story.]" |
| POST-028 | "Allergen introductions are the next tracking challenge after feeds and sleep. [How to track all 9.]" |

---

**POST-028 · Allergen introduction tracker** (Feeding)
| Link to | Anchor context |
|---------|----------------|
| POST-002 | "Allergen introduction starts during the transition from milk to solids. [The feeding schedule for the first year.]" |
| POST-003 | "Tracking allergens is tracking. The same case for logging feeds applies here. [Why tracking matters.]" |
| POST-013 | "A structured allergen history is one of the most useful things you can bring to a well-child visit. [What to prepare.]" |
| POST-025 | "Allergen records sit alongside vaccine records as health milestones the app manages. [The vaccine tracker.]" |
| POST-006 | "When the nanny introduces an allergen, you need to know. [Setting up shared tracking.]" |

---

### Link density summary

| Post | Outbound | Inbound | Role |
|------|----------|---------|------|
| POST-001 | 4 | 6 | Sleep anchor |
| POST-002 | 6 | 9 | Feeding anchor |
| POST-003 | 5 | **17** | **Primary hub** |
| POST-004 | 5 | 4 | Sleep deep-dive |
| POST-005 | 4 | 3 | Feeding deep-dive |
| POST-006 | 5 | 7 | Caregiver anchor |
| POST-007 | 5 | 6 | Sleep reference |
| POST-008 | 6 | 6 | Feeding + tracking bridge |
| POST-009 | 6 | **8** | **Comparison hub** |
| POST-010 | 4 | 4 | Caregiver mid-tier |
| POST-011 | 3 | 5 | Privacy standalone |
| POST-012 | 5 | 5 | Sleep routine |
| POST-013 | 5 | **9** | **Data payoff hub** |
| POST-014 | 5 | 5 | Caregiver + gift |
| POST-015 | 5 | 5 | Feeding anxiety relief |
| POST-016 | 3 | 2 | Gift/conversion |
| POST-017 | 4 | 3 | Tracking + clinical |
| POST-018 | 5 | 3 | Caregiver transition |
| POST-019 | 5 | 5 | Sleep scenario |
| POST-020 | 9 | 2 | Culmination comparison |
| POST-021 | 5 | 6 | **Night mode hub** |
| POST-022 | 5 | 4 | Preemie growth |
| POST-023 | 5 | 5 | Smart Averages |
| POST-024 | 4 | 3 | UX deep-dive |
| POST-025 | 4 | 4 | Vaccine tracker |
| POST-026 | 5 | 4 | Privacy deep-dive |
| POST-027 | 8 | **11** | **Product hub** |
| POST-028 | 5 | 3 | Allergen + feeding bridge |

### Cross-pillar bridges

These links are the most valuable for SEO because they connect different content pillars, preventing siloed clusters:

| From pillar | To pillar | Link | Why it works |
|-------------|-----------|------|-------------|
| Sleep → Feeding | POST-001 → POST-012 → POST-002 | Wake windows define when to feed | Natural parent journey |
| Feeding → Tracking | POST-005 → POST-008 | Cluster feeding makes tracking hard | Problem → solution |
| Feeding → Tracking | POST-015 → POST-017 | "Eating enough" leads to diaper counts | Clinical connection |
| Caregiver → Tracking | POST-006 → POST-009 | Nanny needs inform method choice | Use case → comparison |
| Caregiver → Feeding | POST-018 → POST-002 | Return-to-work handoff includes feeding schedule | Practical overlap |
| Sleep → Caregiver | POST-019 → POST-003 | Contact napping logging needs method choice | Scenario → framework |
| Privacy → Tracking | POST-011 → POST-009 | Privacy as comparison axis | Trust building |
| Gift → Caregiver | POST-016 → POST-014 | Shower gift for grandparents | Purchase funnel |
| Product → Sleep | POST-021 → POST-001, POST-019 | Midnight Ember ties to 3am wake windows and contact naps | Feature → scenario |
| Product → Feeding | POST-023 → POST-002, POST-015 | Smart Averages tie to feeding schedule and adequacy | Feature → parent anxiety |
| Product → Tracking | POST-027 → POST-003, POST-009 | Ecosystem post ties to "why track" and method comparison | Product education → SEO foundation |
| Product → Privacy | POST-026 → POST-011 | Privacy architecture deep-dive ties to general privacy post | Technical credibility → trust |
| Product → Caregiver | POST-027 → POST-006 | Multi-caregiver sync ties to nanny tracking | Feature → use case |
| Product → Tracking | POST-022 → POST-013 | Fenton charts tie to pediatrician visit | Clinical feature → clinical scenario |
| Product → Product | POST-027 → POST-021..026 | Ecosystem hub links to all feature deep-dives | Internal product mesh |
| Feeding → Product | POST-028 → POST-025 | Allergen tracker ties to vaccine tracker as health records | Clinical milestones bridge |
| Feeding → Caregiver | POST-028 → POST-006 | Allergen introduction needs multi-caregiver visibility | Safety-critical sync |

## Phase 1 — Foundation (Posts 1–8)
**Goal:** Capture high-volume, high-intent search traffic. Publish before moving to Phase 2.

---

### POST-001 · Newborn wake windows guide
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Sleep
**Tier:** Full (1,500-1,800 words)
**URL slug:** `/blog/sleep/newborn-wake-windows-by-age`
**Primary keyword:** `newborn wake windows`
**Secondary keywords:** `wake windows by age`, `newborn awake time`, `baby wake window chart`
**Search volume:** High
**Search intent:** Informational → purchase consideration

**Images:**
- Shareable wake window infographic (age vs. minutes of awake time)
- App screenshot: logged wake/sleep cycle with timestamps
- Reuse: Midnight Ember screenshot (3am scenario context)

**Instructions for Claude Code:**
1. Write a 1,500-1,800 word post following brand voice guidelines.
2. Open with a 2-3 sentence hook that validates the exhaustion of guessing when to put baby down.
3. Include a wake window chart showing minutes of awake time by week (weeks 1-16).
4. Cover: what wake windows are, why they matter, signs of overtiredness, how tracking helps you dial in timing.
5. Use "newborn wake windows" in the first 80 words, at least 2 H2s, and in the meta description.
6. Nubo mention: in the context of logging the exact moment baby wakes, without picking up your phone.
7. **Three ways angle (Light):** In the section on how tracking helps, drop a single sentence acknowledging the three methods: "Some parents scribble wake times on a notepad, some use a phone app, and some press a button on a physical tracker. The method matters less than catching that moment before the window closes." Then, when discussing the 3am scenario, note that a physical tracker lets you log the wake without reaching for your phone or a pen.
8. **App feature weave (Midnight Ember):** In the 3am scenario, mention that the Nubo App's Midnight Ember mode uses amber-red wavelengths instead of blue light, so checking the app doesn't reset your melatonin. One sentence, naturally placed. Link to POST-021 when live.
9. **Citations:** Reference National Sleep Foundation sleep duration recommendations and Mindell et al. (J Sleep Res, 2016; PMID 27252030) on infant sleep pattern development. See Academic Citation Guide.
10. Output format: full markdown with frontmatter (title, slug, metaDescription, pillar, primaryKeyword, wordCount).

**Output file:** `post-001-newborn-wake-windows.md`

---

### POST-002 · Newborn feeding schedule guide
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Feeding
**Tier:** Full (1,500-1,800 words)
**URL slug:** `/blog/feeding/newborn-feeding-schedule`
**Primary keyword:** `newborn feeding schedule`
**Secondary keywords:** `how often to feed newborn`, `newborn feeding chart`, `how much should newborn eat`
**Search volume:** High
**Search intent:** Informational → purchase consideration

**Images:**
- Feeding frequency chart infographic (breastfed vs. formula columns by age)
- Reuse: Smart Averages daily view screenshot
- Optional: hunger cue illustration (rooting, hand-to-mouth)

**Instructions for Claude Code:**
1. Write a 1,500-1,800 word post.
2. Open by acknowledging that feeding frequency questions are the #1 anxiety for new parents.
3. Include a feeding frequency table: birth-week 1, weeks 2-4, months 1-2, months 2-4. Separate columns for breastfed vs formula-fed.
4. Cover: hunger cue glossary (5-6 cues with descriptions), feeding duration expectations, what to track at pediatric visits.
5. Nubo mention: in the context of "the pediatrician always asks how many feeds in the last 24 hours. Nubo gives you that answer before they finish the sentence."
6. **Three ways angle (Medium):** In the "what to track at pediatric visits" section, add a paragraph comparing the three logging methods for feeding data. Paper tallies work but are easy to lose and hard to total at the end of the day. Apps give great summaries but require unlocking your phone mid-feed (awkward when baby is latched or you are holding a bottle). A physical tracker lets you tap once at the start of each feed and review the totals in the companion app later. Frame it as: all three work, the question is which one you will actually use at 2am.
7. **App feature weave (Smart Averages + Auto-Reminders):** When discussing how many feeds per day, note that naive averages are misleading if you miss logging a day. Nubo's Smart Averages detect under-logged days and exclude them, giving the real number. Also mention that Nubo's auto-reminders reschedule from the last feed, so "every 3 hours" stays accurate even when the schedule shifts. Link to POST-023 when live.
8. Include a short FAQ section (3 questions) at the end with FAQ schema markup.
9. **Citations:** Reference AAP infant feeding guidelines and WHO feeding fact sheet. Cite Kent et al. (Pediatrics, 2006; PMID 16510619) for breastfeeding volume/frequency data if relevant. See Academic Citation Guide.
10. Output format: full markdown with frontmatter.

**Output file:** `post-002-newborn-feeding-schedule.md`

---

### POST-003 · Why track baby sleep feeds diapers
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Tracking
**Tier:** Full (1,200-1,500 words)
**URL slug:** `/blog/tracking/why-track-baby-sleep-feeds-diapers`
**Primary keyword:** `should I track baby sleep and feeding`
**Secondary keywords:** `baby tracking benefits`, `newborn tracking tips`, `baby log first months`
**Search volume:** Medium
**Search intent:** Top-of-funnel awareness

**Images:**
- Three-methods comparison table as a designed graphic (Method / Speed / Insight / Caregiver sharing / 3am friendliness)
- Photo: all three methods side by side (notebook, phone with app, Nubo device)
- Reuse: Nubo ecosystem diagram

**Instructions for Claude Code:**
1. Write a 1,200-1,500 word post. This is a persuasion piece, make the case for tracking without being preachy.
2. Open by acknowledging the "isn't that obsessive?" objection head-on, then pivot to why data helps.
3. Sections: What you actually learn from tracking · The first 90 days matter most · Three ways to track (see below) · What to bring to the pediatrician · When you can stop.
4. Address the common fear: "I don't want another thing to manage."
5. Nubo mention: tracking doesn't have to mean a phone screen at 3am. The whole product exists to solve this tension.
6. **Three ways angle (Heavy, dedicated H2 section):** This is the anchor post for the three-ways narrative. Add a full H2 section titled "Three ways to track (and how to pick one)" between the persuasion content and the pediatrician section. Cover pen-and-paper (the hospital sends you home with a worksheet, it works until it doesn't), phone apps (powerful analytics but one more screen in a screen-heavy life), and physical trackers (one-tap logging that syncs to an app, best of both worlds). Include a mini comparison table: Method / Speed / Insight / Caregiver sharing / 3am friendliness. Be fair. End the section with: "Plenty of parents use more than one. The point is to find something you'll actually use when you're exhausted." This post will be internally linked from nearly every other post as the "why track" reference.
7. Tone: conversational, validating, not lecture-y.
8. **Citations:** Reference AAP guidance on well-child visit preparedness. Any specific academic papers on infant tracking benefits must be researched and verified before citing. See Academic Citation Guide.

**Output file:** `post-003-why-track-baby.md`

---

### POST-004 · Baby sleep regression complete guide
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Sleep
**Tier:** Full (2,000-2,500 words)
**URL slug:** `/blog/sleep/baby-sleep-regressions-every-age`
**Primary keyword:** `baby sleep regression`
**Secondary keywords:** `4 month sleep regression`, `8 month sleep regression`, `12 month sleep regression`, `18 month sleep regression`
**Search volume:** High
**Search intent:** Informational

**Images:**
- Regression timeline infographic (4mo / 8mo / 12mo / 18mo with causes, duration, signs)
- No app screenshots needed; pure educational content

**Instructions for Claude Code:**
1. Write a comprehensive 2,000-2,500 word definitive guide. This should be the most thorough resource on the page.
2. Cover each regression age: 4 months, 8 months, 12 months, 18 months, what causes it, how long it lasts, what to do.
3. Include a comparison table: Age | Cause | Duration | Key signs.
4. Include a section on how to tell regression from illness or teething.
5. Tracking angle: "If your baby's total daily sleep drops suddenly and you can't explain it, tracking data makes it easy to show the pediatrician exactly what changed and when."
6. Each regression section should have its own H2. No promotional language, this is a pure resource.
7. **Three ways angle (Light):** In the tracking angle paragraph, briefly acknowledge all three methods: "Whether you're jotting nap times on the fridge chart, logging them in an app, or tapping a physical tracker, having two weeks of sleep data is what lets you say 'this started Tuesday' instead of 'I think it's been a few days.'" The emphasis stays on data itself, not the tool. Link to POST-003 when it exists.
8. **Citations:** Reference Henderson et al. (Pediatrics, 2010; PMID 20974775) on sleep consolidation in the first year, Mindell & Owens "A Clinical Guide to Pediatric Sleep" (Lippincott, 3rd ed.), and Galland et al. (Sleep Medicine Reviews, 2012; PMID 21784676) on normal sleep patterns. Each regression section should note the developmental basis. See Academic Citation Guide.

**Output file:** `post-004-sleep-regressions.md`

---

### POST-005 · Cluster feeding guide
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Feeding
**Tier:** Full (1,300-1,600 words)
**URL slug:** `/blog/feeding/cluster-feeding-what-it-is`
**Primary keyword:** `cluster feeding`
**Secondary keywords:** `cluster feeding newborn`, `cluster feeding schedule`, `cluster feeding vs low supply`
**Search volume:** High
**Search intent:** Informational + reassurance

**Images:**
- Cluster feeding timeline graphic (showing a real evening pattern: feeds at 5pm, 5:40, 6:15, 6:50, 7:30)
- App screenshot: feeding log showing clustered entries in quick succession

**Instructions for Claude Code:**
1. Write a 1,300-1,600 word post. Lead with empathy, cluster feeding feels endless and scary.
2. Cover: definition, what causes it, when it peaks (days 2-4, 3-6 weeks, 3 months), how long each cluster phase lasts.
3. Critical section: how to tell cluster feeding from low milk supply (this is the #1 fear). Be clear and reassuring.
4. Include an age chart showing when cluster feeding is most common.
5. Nubo mention: "Tracking each nursing session during a cluster gives you something concrete to look at, and sometimes 'this has been going on for 2 hours' is more manageable when you can see the timeline."
6. **Three ways angle (Medium):** In the tracking section, paint the specific scenario: during a cluster feed, baby is latched, you are pinned to the couch. Scribbling on paper means finding a pen one-handed. Pulling out your phone means screen glare in a dark room and the temptation to doomscroll instead of resting. A physical tracker on the side table means one tap, eyes closed, done. Frame it as: in this specific moment, the method you choose matters because the easier it is, the more likely you are to log consistently through the cluster.
7. **App feature weave (Alexa voice logging):** In the "pinned to the couch" scenario, mention that Alexa lets you log hands-free: "Alexa, tell Newborn Tracker that she started nursing 5 minutes ago." Both hands occupied, phone across the room, voice is the only option. One sentence. Link to POST-027 when live.
8. End with a short reassurance paragraph, it does end.
9. **Citations:** Reference Kent et al. (Pediatrics, 2006; PMID 16510619) on breastfeeding frequency/volume patterns and Academy of Breastfeeding Medicine clinical protocols for cluster feeding norms. See Academic Citation Guide.

**Output file:** `post-005-cluster-feeding.md`

---

### POST-006 · Sharing baby tracking with your nanny
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Caregiver
**Tier:** Full (1,200-1,500 words)
**URL slug:** `/blog/caregiver/how-to-share-baby-tracking-with-nanny`
**Primary keyword:** `nanny baby tracking app`
**Secondary keywords:** `share baby tracking with caregiver`, `nanny communication baby log`, `baby tracking for nannies`
**Search volume:** Medium
**Search intent:** Informational + purchase

**Images:**
- Reuse: Shared caregiver timeline screenshot (events logged by different caregivers with names)
- QR code invitation flow (2-3 step screenshot sequence)
- Reuse: Nubo device product photo (lifestyle: device on kitchen counter next to a baby bottle)

**Instructions for Claude Code:**
1. Write a 1,200-1,500 word post. This targets parents who have or are about to hire a nanny.
2. Open with the specific failure mode: "You come home and ask 'how many times did she eat?' and the answer is a rough guess."
3. Sections: Why verbal handoffs fail · What information caregivers need at a glance · Three ways your nanny can log (see below) · How to pick the right method for your household.
4. Nubo mention is central here, this post is the clearest product fit in the collection. Keep it natural, not salesy.
5. Include a "what to log" checklist: last feed time, duration, which breast, last diaper, last nap start/end.
6. **Three ways angle (Heavy, structural):** Restructure the comparison around the three methods as experienced by the nanny, not the parent. Paper log on the counter: simple, but you come home to shorthand you can't decode, and the nanny forgets to write things down when she's soothing a screaming baby. Shared app: powerful, but requires the nanny to download it, create or share a login, and be comfortable navigating it (many nannies and older caregivers are not). Physical tracker: the nanny taps a button, the parent sees every event in the app in real time, no training required. Include a side-by-side: Method / Nanny effort / Parent visibility / Real-time sync / Learning curve. Be fair to all three. The post's thesis: the best tracking system for a multi-caregiver household is the one the caregiver will actually use without being reminded.
7. **App feature weave (Alexa + multi-caregiver sync):** Note that Nubo's Alexa skill gives nannies a fourth input surface: voice. No phone, no button, just "Alexa, tell Newborn Tracker she had 4 ounces." Also mention QR-code caregiver invitations (no account creation for the nanny). Link to POST-027 when live.
8. Tone: practical, slightly insider, written for organized parents who take their childcare communication seriously.

**Output file:** `post-006-nanny-baby-tracking.md`

---

### POST-007 · How many hours should a newborn sleep
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Sleep
**Tier:** Medium (900-1,100 words)
**URL slug:** `/blog/sleep/how-many-hours-should-newborn-sleep`
**Primary keyword:** `how many hours should a newborn sleep`
**Secondary keywords:** `newborn sleep total 24 hours`, `newborn sleep too much`, `is my newborn sleeping enough`
**Search volume:** High
**Search intent:** Informational + anxiety relief

**Images:**
- Sleep hours table as infographic (age / total daily / nighttime / nap count)
- Reuse: Live Activities sleep timer on lock screen screenshot

**Instructions for Claude Code:**
1. Write a 900-1,100 word post. Answer the question directly in the first paragraph.
2. Include an age-by-age sleep table: total daily sleep, nighttime sleep, nap count, typical nap length, from birth to 6 months.
3. Cover: AAP guidelines (2-3 sentences, not a full section), why newborns vary so much, day vs. night split.
4. Address "My baby seems to sleep all day" and "My baby barely sleeps" in one paragraph each, not full sections.
5. Nubo mention: "The app shows total sleep in the last 24 hours automatically. You don't have to do the mental math at 3am."
6. **Three ways angle (Light):** When discussing how to know if your baby is hitting the right totals, briefly note the challenge of adding it up: "If you keep a paper log, you are manually totaling nap lengths at the end of the day. Most apps do the math for you. A physical tracker like Nubo does too, since every tap syncs to the app where daily totals update automatically." One sentence, then move on. The focus stays on the sleep data, not the tool.
7. **App feature weave (Midnight Ember + Live Activities):** When discussing nighttime sleep logging, mention Live Activities (sleep timer visible on the lock screen without opening the app) and Midnight Ember (amber-only light when you do check). Two features, one sentence each, tied to the 3am context. Link to POST-021 when live.
8. Short FAQ at the end with 3 questions. Include FAQ schema.
9. **Citations:** Reference Hirshkowitz et al. (Sleep Health, 2015; PMID 29073412) for NSF recommendations and Paruthi et al. (JCSM, 2016; PMID 27250809) for AASM pediatric sleep consensus. See Academic Citation Guide.

**Output file:** `post-007-newborn-sleep-hours.md`

---

### POST-008 · How to track breastfeeding without your phone
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Feeding
**Tier:** Full (1,200-1,500 words)
**URL slug:** `/blog/feeding/how-to-track-breastfeeding-without-phone`
**Primary keyword:** `how to track breastfeeding`
**Secondary keywords:** `breastfeeding log`, `track nursing sessions`, `breastfeeding tracker`
**Search volume:** Medium
**Search intent:** High purchase intent

**Images:**
- Reuse: Live Activities nursing timer on lock screen (L/R side switch visible)
- Reuse: Midnight Ember screenshot during a nursing session
- Side-by-side photo: hospital paper log, phone app, Nubo device

**Instructions for Claude Code:**
1. Write a 1,200-1,500 word post. This is the highest purchase-intent post in Phase 1.
2. Open with the exact scenario: "You're nursing in the dark at 2am. Baby is latched. You need to log this. But your phone is across the room."
3. Sections: The three ways to log a nursing session (see below) · What information you actually need to log · One-handed logging · When to use more than one method.
4. Be honest, this is a comparison post. Address when apps are great (detailed analytics, reminders, history review). Don't oversell.
5. Nubo is the natural answer but treat it as a discovery, not a hard sell.
6. **Three ways angle (Heavy, structural backbone):** This post IS the three-way comparison applied to breastfeeding. Structure the first major section around the three methods, each with its own H3:
   - **H3: Paper log.** The hospital gives you one. It works for the first week. Then it gets lost under a pile of burp cloths, and your handwriting at 3am is illegible even to you.
   - **H3: Phone app.** The analytics are great. But nursing requires two hands (or at least one free hand and no phone). Screen light disrupts the dark-room calm. And if your partner needs to see the log, they need the app too.
   - **H3: Physical tracker.** One tap starts the session. One tap ends it. No screen, no pen, no fumbling. Data syncs to the app where you or your partner can review it later.
   After the three H3s, add a synthesis paragraph: "Most nursing parents end up using a combination. The app for detailed review, the device for in-the-moment logging. The point is that the logging method should be easier than the thing you're logging."
7. Include the comparison table at the end: Paper / App / Physical tracker, columns for speed, hands-free, caregiver sync, battery, insights. This table echoes the one introduced in POST-003 but is specific to breastfeeding scenarios.
8. **App feature weave (Live Activities + Phone Hand mode + Midnight Ember):** In the phone-app H3, note that Nubo's Live Activities put the nursing timer on the lock screen with a one-tap L/R side switch, so you don't open the app at all. Phone Hand mode moves buttons to your thumb side. Midnight Ember keeps the screen amber at 2am. These three features address the exact friction points this post describes. Weave naturally, not as a feature list. Link to POST-021 and POST-024 when live.

**Output file:** `post-008-track-breastfeeding.md`

---

## Phase 2 — Differentiation (Posts 9–15)
**Goal:** Own the angles competitors ignore. Build brand trust and white-space SEO.
**Start when:** All Phase 1 posts are `[x] DONE`.

---

### POST-009 · Physical baby tracker vs app comparison
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Tracking
**Tier:** Full (1,400-1,700 words)
**URL slug:** `/blog/tracking/physical-baby-tracker-vs-app`
**Primary keyword:** `physical baby tracker vs app`
**Secondary keywords:** `best baby tracker`, `baby tracker device`, `baby tracking device vs app`
**Search volume:** Medium
**Search intent:** High purchase intent — decision stage

**Images:**
- Full comparison table as a designed graphic (Paper / App / Device, 8-10 rows)
- Reuse: Nubo device product photo
- Lifestyle photo: device on nightstand in dim room

**Instructions for Claude Code:**
1. Write a 1,400-1,700 word post. This is the most important comparison post on the blog.
2. Be scrupulously honest. Apps win on analytics, notifications, and integrations. Say so.
3. Physical devices win on: 3am speed, hands-free, no phone required, caregiver simplicity, battery life.
4. Sections: The three approaches parents use today (see below) · Who should use an app · Who should use a physical device · Who should use both · Decision framework.
5. Include a full feature comparison table.
6. Do not bash competitors by name. Compare categories, not brands.
7. Nubo mention is natural here since it's the product category being discussed. Keep it factual.
8. **Three ways angle (Heavy, the post's entire frame):** Expand from a two-way (device vs app) comparison to an explicit three-way comparison. Open the post by acknowledging all three methods parents encounter: paper in the hospital, apps from day 3 when they search "baby tracker" on their phone, and physical devices they may discover later. Paper gets its own short section (H3) before the app and device sections, because most readers started there. The three-way frame makes the post more comprehensive than any competitor's two-way comparison, and it's more honest: paper is still what millions of parents use, and ignoring it would feel incomplete. The feature comparison table should have three columns: Paper Log / Phone App / Physical Device. Link back to POST-003's three-way section.

**Output file:** `post-009-physical-tracker-vs-app.md`

---

### POST-010 · Co-parenting newborn tracking
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Caregiver
**Tier:** Medium (900-1,100 words)
**URL slug:** `/blog/caregiver/co-parenting-newborn-tracking`
**Primary keyword:** `co parenting newborn tracking`
**Secondary keywords:** `newborn tracking both parents`, `partner baby tracking`, `share baby data with partner`
**Search volume:** Medium
**Search intent:** Informational + purchase

**Images:**
- Reuse: Shared caregiver timeline screenshot (showing both parents' logged events with names/avatars)

**Instructions for Claude Code:**
1. Write a 900-1,100 word post. Written for both parents equally, not a "mom post."
2. Open with the classic failure mode: one parent is with the baby all day, the other comes home and asks questions the first parent can't answer because they're too exhausted to remember.
3. Sections: The communication failures that cause conflict · What data actually needs to be shared · How real-time sync prevents the most common arguments · Building the habit together (3-4 bullet points, not a full section).
4. Tone: warm but practical. Not preachy about gender roles. Inclusive of all family structures.
5. Nubo mention: the caregiver sync feature is built for this scenario specifically.
6. **Three ways angle (Light):** One paragraph showing how each method handles partner sync. Paper on the fridge: only visible when you're in the kitchen. Shared app: works if both parents use it. Physical device + app: at-home parent taps, at-work parent sees everything. Frame as: the best system removes the need to ask "did she eat?" entirely.
7. **App feature weave (Alexa + multi-caregiver sync):** Mention that Alexa gives the at-home parent a voice-only logging option when hands are full, and QR-code caregiver invitations mean both partners are set up in seconds with no separate accounts. Link to POST-027 when live.

**Output file:** `post-010-co-parenting-tracking.md`

---

### POST-011 · Baby app data privacy guide
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Privacy
**Tier:** Full (1,400-1,700 words)
**URL slug:** `/blog/privacy/what-data-does-baby-tracking-app-collect`
**Primary keyword:** `baby app data privacy`
**Secondary keywords:** `baby tracking app privacy`, `who owns baby health data`, `baby app data collection`
**Search volume:** Low-medium
**Search intent:** Trust building + brand differentiation

**Images:**
- Privacy comparison table graphic (what data each method collects)
- Architecture diagram lite: "Your data stays here" vs. "Your data goes here" flow

**Instructions for Claude Code:**
1. Write a 1,400-1,700 word post. This is an investigative/transparency piece, not promotional.
2. Explain what typical baby tracking apps collect: account data, usage patterns, health data, device identifiers.
3. Explain what they may do with it: analytics, third-party advertising partners, data brokers.
4. Do not name specific competitor apps by name. Keep it categorical ("some popular apps," "many app-based trackers").
5. Sections: What "free" baby apps often cost · Types of data collected · The three methods through a privacy lens (see below) · Questions to ask before installing any baby app · How to read an app privacy policy (simplified checklist).
6. Nubo mention: factually describe Nubo's model. No account required, data stays on-device, no server uploads. Keep it short and link to the privacy policy.
7. **Three ways angle (Medium):** Add a section titled "The three methods through a privacy lens" that examines each approach's data exposure. Paper: fully private, no data leaves your notebook, but also no backup and no analytics. Phone apps: the privacy spectrum is wide, from privacy-respecting paid apps to free apps that monetize your baby's health data. Physical device: depends on the implementation, but a device that syncs only to a local app (like Nubo) keeps data on your phone, not on a server. Frame it as: privacy isn't binary, and the right question isn't "is tracking safe?" but "where does my data go after I log it?"
8. **App feature weave (Privacy architecture):** When describing Nubo's model, go one level deeper: local-first SQLite, E2E encrypted caregiver sync (per-child AES keys), encrypted iCloud backup. The Nubo device communicates only via Bluetooth (no internet). The server relays encrypted blobs it cannot read. Keep it factual, 2-3 sentences. Link to POST-026 for the full technical deep-dive.
9. Tone: informative journalist, not alarmist. Give parents agency, not fear.
10. **Citations:** Reference COPPA regulations, Huckvale et al. (BMC Medicine, 2015; PMID 26404673) on health app privacy risks, and Grundy et al. (BMJ, 2019; PMID 30894349) on app data sharing. See Academic Citation Guide.

**Output file:** `post-011-baby-app-privacy.md`

---

### POST-012 · Eat play sleep routine for newborns
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Sleep
**Tier:** Full (1,400-1,600 words)
**URL slug:** `/blog/sleep/eat-play-sleep-routine-newborns`
**Primary keyword:** `eat play sleep newborn routine`
**Secondary keywords:** `eat play sleep schedule`, `eat wake sleep cycle`, `newborn daily routine`
**Search volume:** High
**Search intent:** Informational

**Images:**
- Eat-play-sleep cycle diagram (circular infographic showing the three phases with typical durations by age)
- App screenshot: three consecutive logged events (feed, awake, sleep)

**Instructions for Claude Code:**
1. Write a 1,400-1,600 word post. Balanced, not prescriptive.
2. Explain what eat-play-sleep is, where it came from, and the rationale behind it.
3. Honest about limitations: it doesn't work well in weeks 1-4 because newborns often fall asleep nursing. Note the age when it becomes realistic (around 6-8 weeks).
4. Cover common failure points: baby falls asleep during feed, play window too long, sleep association issues.
5. Tracking angle: "Logging all three events gives you a data trail. If baby is fussy at nap time every day, you can see whether the play window was too long."
6. **Three ways angle (Light):** When discussing logging all three events (eat, play, sleep), add one sentence: "You need a way to mark three transitions per cycle, many times a day. A notebook works, an app works, a physical tracker works. The key is consistency, because the pattern only emerges when you have a few days of complete data." Then move on. The emphasis is on the routine, not the tool. If you mention Nubo, tie it to the specific pain of logging the eat-to-play transition while still holding the baby.
7. **App feature weave (Auto-Reminders):** In the routine section, mention that Nubo's auto-reminders reschedule from the last event: "Remind me 3 hours after the last feed" adapts when the cycle shifts. One sentence tied to maintaining the eat-play-sleep rhythm. Link to POST-027 when live.
8. Short H2 at the end: "What if it's not working?" Reassure that routines are flexible.
9. **Citations:** Reference Rivkees SA (Pediatrics, 2003; PMID 12897290) on infant circadian rhythm development. See Academic Citation Guide.

**Output file:** `post-012-eat-play-sleep.md`

---

### POST-013 · What to bring to newborn pediatrician visit
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Tracking
**Tier:** Full (1,200-1,400 words)
**URL slug:** `/blog/tracking/what-to-bring-newborn-pediatrician-visit`
**Primary keyword:** `what to bring to newborn pediatrician appointment`
**Secondary keywords:** `newborn check-up questions`, `2 week newborn visit`, `1 month baby appointment`
**Search volume:** Medium
**Search intent:** Informational + trust

**Images:** *(Best post for multiple app screenshots. The payoff is "look how prepared you are.")*
- App screenshot: daily summary view (feeds, sleep, diapers in one screen)
- Fenton chart screenshot (for preemie mention)
- Vaccine tracker screenshot
- Reuse: Smart Averages daily view

**Instructions for Claude Code:**
1. Write a 1,200-1,400 word post. Practical, checklist-friendly format.
2. Cover the 2-week and 1-month visits specifically. Note what the doctor measures and what questions they typically ask.
3. Include: physical items to bring, questions to prepare, data to have ready (feeds, diapers, sleep).
4. Make a clear, downloadable-feeling checklist section.
5. Nubo mention: in the data section. Having timestamped logs means you walk in prepared instead of guessing.
6. **Three ways angle (Medium):** In the "data to have ready" section, show how each method performs in the waiting room. Paper: you flip through a notebook, try to count yesterday's feeds, and hope your handwriting is legible. App: you open it, scroll to the summary screen, and read the numbers off. Physical tracker + app: same as the app view, but the data includes events logged by every caregiver who tapped the device (not just the parent who remembered to open the app). Note that the pediatrician doesn't care how you tracked it, they just want accurate numbers. The best preparation is whatever gave you the most complete data.
7. **App feature weave (Smart Averages + Fenton charts + Vaccine tracker + CSV export):** This post is the natural home for multiple Nubo features because the pediatrician visit is where data pays off. Mention: Smart Averages give you accurate daily feeding totals even if you missed logging some days (link POST-023). For preemie parents, Fenton growth charts show corrected-age percentiles (link POST-022). The vaccine tracker provides a searchable immunization history (link POST-025). CSV export lets you share raw data with a specialist. Weave each into the relevant data category, not as a list.
8. Include common parental questions at each visit stage with brief answers.

**Output file:** `post-013-pediatrician-visit.md`

---

### POST-014 · Grandparent-friendly baby tracking
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Caregiver
**Tier:** Mini (600-800 words)
**URL slug:** `/blog/caregiver/baby-tracking-for-grandparents`
**Primary keyword:** `baby tracking for grandparents`
**Secondary keywords:** `grandparent baby log`, `easy baby tracker for caregivers`, `simple baby tracker`
**Search volume:** Low
**Search intent:** Purchase + gift intent

**Images:**
- Photo: older person's hand pressing the Nubo device (warmth, simplicity)
- App screenshot: caregiver name on a logged event ("Grandma logged: bottle, 4oz")
- Reuse: Shared caregiver timeline screenshot

**Instructions for Claude Code:**
1. Write a 600-800 word mini post. Warmest post in the collection.
2. Open by acknowledging the generational tech gap without being condescending about it.
3. Key sections: What grandparents need to track (short list) · The simplest setup wins (tap a button, parents see everything) · Gift angle ("setup is already done" device).
4. Frame it as: Grandma/Grandpa does one thing (tap the button). Parents see everything in their app. That's the whole system.
5. **Three ways angle (Light):** One sentence acknowledging paper, apps, and devices. The emphasis is on minimal friction for grandparents, not a method comparison.
6. **App feature weave (Alexa voice logging):** For tech-comfortable grandparents with an Echo, mention Alexa as a zero-friction alternative: "Alexa, tell Newborn Tracker she had a bottle." One sentence. Link to POST-027 when live.
7. Tone: warm, celebratory of grandparent caregivers.

**Output file:** `post-014-grandparent-tracking.md`

---

### POST-015 · Is my newborn eating enough
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Feeding
**Tier:** Full (1,300-1,600 words)
**URL slug:** `/blog/feeding/is-my-newborn-eating-enough`
**Primary keyword:** `is my newborn eating enough`
**Secondary keywords:** `how to know newborn is eating enough`, `newborn wet diapers enough`, `newborn weight gain`
**Search volume:** High
**Search intent:** Informational + anxiety relief

**Images:**
- Wet diaper progression infographic (Day 1: 1 diaper, Day 2: 2, ... Day 6+: 6-8)
- Weight gain guideline graphic

**Instructions for Claude Code:**
1. Write a 1,300-1,600 word post. High anxiety topic. Lead with reassurance, not alarm.
2. Open with: "Most new parents ask this question every single day. The fact that you're asking is a good sign."
3. Cover the 4 main indicators: weight gain, wet diapers, feeding duration/frequency, contentment after feeds.
4. Include the 6 wet diapers rule with age context (day 1-6 progression).
5. Make a clear "when to call the doctor" section. Specific, not vague.
6. Nubo mention: in the diaper count section. "Nubo logs every diaper change. When your pediatrician asks 'how many wet diapers today?' you'll know before they finish the question."
7. **Three ways angle (Light):** In the wet diaper counting section, one brief paragraph: "Keeping a diaper tally sounds simple until you're sleep-deprived and can't remember if that was diaper five or six. A hash-mark chart on the changing table works. A tap in your phone app works. A tap on a physical tracker on the changing table works. The method doesn't matter. What matters is that you have a number, not a guess, when the doctor asks." Keep it light. The focus is on reassurance, not product comparison.
8. **App feature weave (Smart Averages):** When discussing feeding adequacy, note that Nubo's Smart Averages exclude under-logged days so the daily intake number is accurate even during chaotic weeks. One sentence. Link to POST-023 when live.
9. Include a brief FAQ at the end (3 Qs). Add FAQ schema.
10. **Citations:** Reference AAP weight gain guidance and WHO growth reference standards. Any specific papers on newborn weight-loss patterns must be researched and verified before citing. See Academic Citation Guide.

**Output file:** `post-015-newborn-eating-enough.md`

---

## Phase 3 — Long-tail & Conversion (Posts 16–20)
**Goal:** Capture gift-intent, comparison, and long-tail searches. Highest purchase signal content.
**Start when:** All Phase 2 posts are `[x] DONE`.

---

### POST-016 · Best baby shower gifts guide
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Privacy *(gift/conversion)*
**Tier:** Full (1,500-1,800 words)
**URL slug:** `/blog/gifts/best-baby-shower-gifts-for-new-parents`
**Primary keyword:** `best baby shower gifts for new parents`
**Secondary keywords:** `practical baby shower gifts`, `baby shower gift ideas new mom`, `what to buy new parents`
**Search volume:** High
**Search intent:** Gift purchase intent

**Images:**
- Reuse: Nubo device product photo (gift-worthy, with packaging if possible)
- Optional: lifestyle image header per gift category

**Instructions for Claude Code:**
1. Write a 1,500-1,800 word gift guide. Genuinely useful. Nubo is one gift in a curated list, not the whole focus.
2. Structure: 3-4 categories (Sleep & recovery · Feeding · Tracking & organization · Self-care for parents). 2-3 gift ideas per category.
3. Keep gift descriptions tight (2-4 sentences each). What it is, why it matters, who it's for.
4. Nubo appears in "Tracking & organization." Position as: "the gift that takes one thing off their mental load from day one."
5. Write a brief intro that validates skipping cute-but-useless gifts (onesies are already covered by everyone else at the shower).
6. **Three ways angle (Light):** In the Tracking & organization category, briefly frame the evolution: "Most new parents start with a paper chart the hospital sends home. Many graduate to an app. A physical tracker is the gift they wouldn't buy themselves but will use every single day." This positions Nubo as the thoughtful, upgrade gift without making the whole section about tracking methods.
7. This post will have affiliate-link potential. Write as if it will be monetized later.

**Output file:** `post-016-baby-shower-gifts.md`

---

### POST-017 · Baby diaper output guide
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Tracking
**Tier:** Mini (700-900 words)
**Publish priority:** Move to early Phase 2 cadence (high-volume query, pure reference piece, easy win)
**URL slug:** `/blog/tracking/newborn-diaper-output-normal`
**Primary keyword:** `newborn diaper output normal`
**Secondary keywords:** `newborn wet diapers per day`, `baby diaper count by age`, `newborn poop color guide`
**Search volume:** High
**Search intent:** Informational + anxiety relief

**Images:**
- Diaper output table as infographic (Day 1 through Month 1+)
- No app screenshots needed; this is a clinical reference post

**Instructions for Claude Code:**
1. Write a 700-900 word mini post. The table and "when to call the doctor" checklist ARE the search intent. Respect that.
2. Include a diaper output table by day/week: Day 1, Day 2-4, Day 5-7, Weeks 2-4, Month 1+.
3. Cover: wet vs. dirty diapers separately, breastfed vs. formula-fed differences, poop color guide (clear descriptions, no images), when frequency changes.
4. "When to call the doctor" section must be specific: what colors, frequencies, and textures warrant a call.
5. Nubo mention: one sentence at the bottom. Logging diaper changes takes 1 second and gives you the 24-hour count instantly.
6. **Three ways angle: SKIP.** Nobody Googling "newborn diaper output normal" cares about tracking methods. Keep focus on the clinical reference.
7. Tone: clinical where helpful, reassuring throughout.
8. **Citations:** Reference AAP HealthyChildren.org diaper output guidelines and Fontana et al. (Acta Paediatrica Scandinavica, 1989; PMID 2688353) for stool frequency norms. See Academic Citation Guide.

**Output file:** `post-017-diaper-output.md`

---

### POST-018 · Returning to work baby handoff
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Caregiver
**Tier:** Medium (900-1,100 words)
**URL slug:** `/blog/caregiver/returning-to-work-baby-caregiver-handoff`
**Primary keyword:** `returning to work baby handoff caregiver`
**Secondary keywords:** `returning to work after maternity leave baby routine`, `daycare handoff checklist`, `going back to work new mom`
**Search volume:** Medium
**Search intent:** Emotional + practical

**Images:**
- Daily info sheet template as a downloadable/printable graphic
- App screenshot: real-time feed log (what the at-work parent sees)

**Instructions for Claude Code:**
1. Write a 900-1,100 word post. Keep the emotional opening (it's the differentiator). The "daily info sheet" template is the real value and centerpiece.
2. Practical sections: What information your caregiver needs on day one · Daily info sheet template (the centerpiece) · The first week back checklist.
3. Include a "daily info sheet" template. A simple table parents can adapt and print or share with their caregiver.
4. Nubo mention: in the "real-time logging" section. When you're in a meeting and you wonder "did she eat yet?" you can check without texting the nanny.
5. **Three ways angle (Light):** One sentence noting that the return-to-work parent needs real-time visibility, which paper can't give and apps only provide if the caregiver logs consistently. A physical tracker makes logging effortless for the caregiver.
6. Write the emotional parts with care. Do not minimize how hard it is. Do not rush to "here's the solution."

**Output file:** `post-018-return-to-work-handoff.md`

---

### POST-019 · Contact napping guide
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Sleep
**Tier:** Mini (600-800 words)
**URL slug:** `/blog/sleep/contact-napping-newborn`
**Primary keyword:** `contact napping newborn`
**Secondary keywords:** `contact napping safe`, `how to stop contact napping`, `contact nap transition`
**Search volume:** High
**Search intent:** Informational

**Images:**
- Lifestyle photo: parent on couch with baby on chest, Nubo device on armrest
- Reuse: Live Activities lock screen showing sleep timer running

**Instructions for Claude Code:**
1. Write a 600-800 word mini post. The reader is holding a sleeping baby and reading one-handed. Respect their time.
2. Normalize it (2-3 sentences + biological basis). Safety (one short list: SAFE position, flat firm surfaces). When/how to transition (one paragraph around 3-4 months, gentle methods only).
3. Tracking tip: you're pinned, the device is on the armrest, one tap.
4. **Three ways angle (Light):** One sentence: contact napping is the scenario where a physical tracker genuinely changes whether you track at all, since paper is impossible and your phone may be out of reach.
5. **App feature weave (Live Activities + Midnight Ember):** If the phone IS within reach, Nubo's Live Activities show the sleep timer on the lock screen (no unlock needed). Dark-room contact nap? Midnight Ember keeps it amber. Two sentences. Link to POST-021 when live.
6. Tone: absolutely no judgment. Parents are doing their best.
7. **Citations:** Reference Moon RY et al., AAP Task Force on SIDS (Pediatrics, 2022; PMID 35726558) for the safety section, and Ball HL (Birth, 2003; PMID 12911801) on the biological basis of contact sleep. See Academic Citation Guide.

**Output file:** `post-019-contact-napping.md`

---

### POST-020 · Baby tracker comparison: Nubo vs Huckleberry vs Talli
**Status:** `SUPERSEDED` by the comparison hub and existing pair articles, 2026-12-19
**Pillar:** Tracking
**Tier:** Full (1,500-1,800 words)
**URL slug:** `/blog/tracking/baby-tracker-comparison-nubo-huckleberry-talli`
**Primary keyword:** `best baby tracker app comparison`
**Secondary keywords:** `Huckleberry vs BabyConnect`, `baby tracker device comparison`, `best newborn tracking app`
**Search volume:** Medium
**Search intent:** High purchase intent — decision stage

**Images:**
- Product comparison grid (designed, not just a markdown table)
- Side-by-side app screenshots: Nubo, Huckleberry, Talli home screens (fair representation)
- Nubo device vs. Talli device photo
- Alexa skill screenshot or Echo with voice command bubble overlay

**Instructions for Claude Code:**
1. Write a 1,500-1,800 word honest comparison. This must be credible. Any bias will be obvious.
2. Cover: Nubo (device + app), Huckleberry (app only), Talli (device + app), BabyConnect (app only).
3. For each product: what it is, what it tracks, price, standout feature, biggest limitation. Keep it factual.
4. Include a full feature comparison table: columns for each product, rows for: logging method, caregiver sync, sleep analytics, feeding tracking, diaper tracking, AI insights, price, privacy, battery/charging.
5. Add a "who should choose each" section. Genuinely honest.
6. Nubo recommendation: factual. "Nubo wins for: caregiver sync simplicity, privacy, hands-free logging. Consider alternatives if: you want push notifications, detailed AI sleep coaching, or you only need solo parent tracking."
7. **App feature weave (ecosystem showcase):** In the Nubo section, highlight features competitors lack: Midnight Ember night mode, Smart Averages, Fenton preemie charts, Phone Hand mode, 88-vaccine tracker, Alexa voice logging, Live Activities, E2E encrypted sync. Present as a feature table row per item, not prose. The reader should be able to scan and compare. Link to relevant Phase 4 posts for depth.
8. **Three ways angle (Heavy, culmination post):** Open the post by framing the choice parents face as three categories, not four products: paper, app-only, and device + app. This is the definitive articulation of the three-ways framework. After the category intro, dive into the product-by-product comparison. The feature table should include a "Paper log" column alongside the four products, showing that paper is still a real option (free, private, no battery) but loses on analytics, caregiver sync, and 3am usability. This makes the table more complete and more honest than any competitor comparison post. In the "who should choose each" section, include "Who should stick with paper" as the first entry, not a dismissive one. End the post with: "Some families use paper and a device. Some use an app and a device. The goal is the same: know what happened, share it with the people who need it, and never lose the data when it matters most." Link back to POST-003, POST-008, and POST-009.
8. This post will likely be linked from comparison searches. Treat it as the definitive resource.

**Output file:** `post-020-baby-tracker-comparison.md`

---

## Phase 4 — Feature Deep-Dives & Ecosystem (Posts 21–28)
**Goal:** Showcase Nubo App features that differentiate it from competitors. Establish the Nubo ecosystem (Device + App + Alexa) as a category of its own. These posts serve double duty: SEO for feature-specific searches and internal link targets from Phases 1-3.
**Start when:** At least 8 posts from Phases 1-2 are `[x] DONE`. Phase 4 posts can interleave with Phase 3.

---

### POST-021 · Why your baby tracker's night mode is ruining your sleep
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Product
**Tier:** Mini (600-800 words)
**URL slug:** `/blog/product/midnight-ember-night-mode`
**Primary keyword:** `baby tracker night mode`
**Secondary keywords:** `blue light baby app`, `dark mode baby tracker`, `night mode melatonin sleep`
**Search volume:** Medium
**Search intent:** Informational + feature discovery

**Images:**
- Reuse: Midnight Ember screenshot (full app in night mode, amber/red palette)
- Side-by-side comparison: standard dark mode vs. Midnight Ember (same screen, two screenshots)
- Optional: wavelength spectrum mini-graphic (blue light band vs. amber band)

**Instructions for Claude Code:**
1. Write a 600-800 word mini post. The science is 2 paragraphs. The feature is 2 paragraphs. The parent angle is 1 paragraph. That's it.
2. Hook: "Every baby tracker has a dark mode. Most of them are still blasting blue light into your eyes at 3am."
3. Explain the science simply: blue wavelengths (~480nm) stimulate melanopsin, suppress melatonin production. Standard dark mode uses white text (full spectrum), which still triggers this response. Reference Shechter et al. (2018) and Burkhart & Phelps (2009) for credibility, but keep it accessible.
4. Describe what Midnight Ember does: blue channel constrained to 25% or less of red channel, green to 30% or less. True black (#000000) backgrounds on OLED. Luminance capped at 35%. Schedule-based activation with crossfade.
5. The parent angle: dilated pupils + screen = 20-40 min lost falling back asleep. Multiply by 3 wake-ups per night. Midnight Ember preserves dark adaptation.
6. **Three ways angle (Light):** One sentence: the device emits no light (it's a button), the Alexa skill is voice-only. Midnight Ember solves the one remaining light source when you need to check the app. Three input surfaces, zero unnecessary photons at 3am.
7. Tone: science-backed but warm. Not a product spec sheet.
8. **Citations (critical for this post):** Reference Shechter et al. (J Psychiatr Res, 2018; PMID 29101797), Burkhart & Phelps (Chronobiol Int, 2009; PMID 20030543), and Lockley et al. (Sleep, 2006; PMID 16494083) on short-wavelength sensitivity. This post's credibility depends on real science. See Academic Citation Guide.

**Output file:** `post-021-midnight-ember.md`

---

### POST-022 · Fenton charts: why your preemie's growth can't be measured on a standard curve
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Product
**Tier:** Full (1,400-1,700 words)
**URL slug:** `/blog/product/fenton-preemie-growth-charts`
**Primary keyword:** `Fenton growth chart preemie`
**Secondary keywords:** `preemie growth chart`, `corrected age growth chart`, `premature baby percentile`
**Search volume:** Medium (niche but high-intent)
**Search intent:** Informational + trust building

**Images:**
- Fenton chart screenshot from the app (with percentile overlays)
- Before/after graphic: same baby plotted on WHO chart (scary low percentile) vs. Fenton chart (normal percentile)
- Corrected age explanation diagram

**Instructions for Claude Code:**
1. Write a 1,400-1,700 word post. This targets preemie parents, a smaller but intensely engaged audience.
2. Hook: "If your baby was born before 37 weeks, every standard growth chart you've seen is measuring against the wrong reference."
3. Explain why WHO charts fail for preemies: built from full-term, breastfed infants starting at 40 weeks gestation. A 28-week baby is being compared to peers with 12 more weeks of in-utero growth.
4. Cover: Fenton 2013 charts (22.5-50 weeks PMA), LMS method for z-score/percentile calculation, how corrected age adjustment works, the Fenton-to-WHO transition at 50 weeks PMA.
5. What Nubo provides: enter the due date once, all measurements plot against corrected age automatically. Height, weight, head circumference each have dedicated charts with 7 percentile overlays (3rd through 97th).
6. The parent angle: "Seeing your baby at the 3rd percentile when they're actually 50th for corrected age is a gut punch you shouldn't have to experience."
7. **Three ways angle (Light):** Brief mention that growth measurements are entered in the app (this is a detailed-input scenario, not a one-tap device scenario). The device and Alexa handle daily events; the app handles clinical data like growth and vaccines.
8. Tone: empathetic and precise. Preemie parents want accuracy and respect, not simplification.
9. **Citations (critical for this post):** Reference Fenton TR & Kim JH (BMC Pediatrics, 2013; PMID 23601190) for the second-generation chart, Fenton TR, Elmrayed S & Alshaikh BN (Paediatr Perinat Epidemiol, 2025; PMID 40534585) for the third-generation chart excluding growth-restricted infants, and WHO Multicentre Growth Reference Study Group (2006) for the standard charts Fenton improves upon. This audience expects precision. See Academic Citation Guide.

**Output file:** `post-022-fenton-charts.md`

---

### POST-023 · Your baby tracker is only as good as its worst day (how smart averages work)
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Product
**Tier:** Mini (600-800 words)
**URL slug:** `/blog/product/smart-averages-baby-tracking`
**Primary keyword:** `baby feeding average per day`
**Secondary keywords:** `baby tracker daily average`, `how much baby eats per day`, `baby bottle daily average`
**Search volume:** Medium
**Search intent:** Informational + feature discovery

**Images:**
- 7-day example table as a graphic (with strikethrough on incomplete days and corrected average highlighted)
- Reuse: Smart Averages daily view screenshot from the app

**Instructions for Claude Code:**
1. Write a 600-800 word mini post. The 7-day table IS the post. Hook, concept, example, closing.
2. Hook: "You tracked 6 bottles Monday, 5 Tuesday, and forgot the app existed Wednesday when grandma was babysitting. Now your daily average says 3.7 bottles. That's wrong."
3. Explain why naive averages fail: total divided by days treats an under-logged day the same as a complete day. The result is always lower than reality.
4. How Smart Averages work: find peak day, set threshold at 80% of peak, classify days below threshold as "incomplete," average only robust days.
5. Include the 7-day visual example: raw daily totals, flagged incomplete days, corrected average.
6. The parent angle: "When the pediatrician asks how much she eats per day, you want the real number."
7. **Three ways angle (Light):** One sentence: missed days happen less when logging is a tap instead of a multi-step app interaction. Smart Averages are the safety net for when gaps still happen.

**Output file:** `post-023-smart-averages.md`

---

### POST-024 · One-handed at 3am: how phone hand mode rethinks baby tracker UX
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Product
**Tier:** Mini (500-700 words)
**URL slug:** `/blog/product/phone-hand-mode-one-handed`
**Primary keyword:** `one handed baby tracker app`
**Secondary keywords:** `baby app one hand`, `baby tracker UX design`, `quick action baby tracker`
**Search volume:** Low-medium
**Search intent:** Feature discovery + purchase consideration

**Images:**
- Side-by-side screenshots: right-hand mode vs. left-hand mode
- Thumb zone heat map overlay showing reachable area
- Quick action card close-up screenshot

**Instructions for Claude Code:**
1. Write a 500-700 word mini post. This is a visual post, not a wordy one. The screenshots do the heavy lifting.
2. Hook: "You're holding a baby in your left arm. The phone is in your right hand. Your thumb reaches the right side. Every important button is on the left."
3. Explain Phone Hand mode: right-handed puts action buttons on the right, left-handed flips them. One toggle.
4. Quick action cards: context-aware, live elapsed timers, large 44pt tap targets.
5. The parent angle: moving the tap target 2 inches closer to your thumb eliminates micro-fumbles.
6. **Three ways angle (Light):** One sentence: the device solves one-handed logging by being a physical button, the Alexa skill by being voice-only, and Phone Hand mode solves it for the times you need the phone but only have one hand.
7. Tone: design-aware, slightly technical, but accessible.

**Output file:** `post-024-phone-hand-mode.md`

---

### POST-025 · 88 vaccines, zero guesswork: building a complete immunization record
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Product
**Tier:** Mini (600-800 words)
**URL slug:** `/blog/product/vaccine-tracker-immunization-record`
**Primary keyword:** `baby vaccine tracker app`
**Secondary keywords:** `digital immunization record`, `baby vaccine schedule tracker`, `vaccine record app`
**Search volume:** Medium
**Search intent:** Informational + feature discovery

**Images:**
- Vaccine tracker timeline screenshot (grouped vaccines by month with child's age)
- Vaccine detail view screenshot

**Instructions for Claude Code:**
1. Write a 600-800 word mini post. Confusion hook, what Nubo tracks, when it matters. Done.
2. Hook: "Did she get DTaP or Tdap at the 4-month visit? If you've frozen in the pediatrician's office trying to remember, you're not alone."
3. Explain the complexity: CDC recommends 24-31 doses by age 2. Combination vaccines blur lines. Paper cards get lost.
4. What Nubo provides: WHO vaccine glossary with 88 standard vaccines, custom vaccine entry, timeline history grouped by month with child's age, caregiver sync.
5. When it matters (one sentence each): switching pediatricians, international travel, daycare enrollment.
6. **Three ways angle (Light):** Brief note: vaccines are logged in the app (detailed input), synced to all caregivers. The device and Alexa handle daily events; the app handles clinical milestones.
7. Cross-link: POST-013 (pediatrician visit prep).
8. **Citations:** Reference current CDC immunization schedule and WHO vaccine position papers. See Academic Citation Guide.

**Output file:** `post-025-vaccine-tracker.md`

---

### POST-026 · Your data stays yours: how Nubo's privacy architecture actually works
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Privacy
**Tier:** Full (1,500-1,800 words)
**URL slug:** `/blog/privacy/nubo-privacy-architecture`
**Primary keyword:** `baby tracker privacy data security`
**Secondary keywords:** `baby app data encryption`, `local first baby tracker`, `baby data privacy app`
**Search volume:** Low-medium
**Search intent:** Trust building + brand differentiation (bottom of funnel)

**Images:**
- Data flow architecture diagram (Device → BLE → Phone SQLite → Encrypted blob → Server relay → Caregiver phone)
- Encryption key flow diagram for caregiver sync
- No app screenshots needed; this is a trust/transparency post

**Instructions for Claude Code:**
1. Write a 1,500-1,800 word post. This is the technical credibility piece. Factual, transparent, detailed.
2. Hook: "Most baby tracking apps ask you to create an account and immediately start uploading your child's data to their servers. Where it goes from there is anyone's guess."
3. Explain why baby data is uniquely sensitive: biometric measurements, medical records, behavioral patterns, and it describes a person who cannot consent.
4. Cover each layer of Nubo's architecture:
   - **Local-first:** All events stored in local SQLite. App works fully offline. Events marked `isSync = false` until server acknowledges. `EventManager.broadcastUnsyncedEvents()` batches 50 at a time.
   - **E2E encrypted collaboration:** Each child has a unique symmetric key (`symkey`). QR code invitation includes encrypted child profile. AES/CBC encryption for all shared events. Server relays encrypted blobs, cannot read contents.
   - **Backup encryption:** AES with per-child keys in iOS Keychain. SHA-256 checksums for integrity. Only owned children backed up. Three tiers: manual, foreground (2hr), scheduled (2am via BGTaskScheduler).
   - **Conflict resolution:** Last-Write-Wins without server-side data access. Client-side deduplication.
5. The parent angle: "Your pediatrician's office has HIPAA obligations. Your baby tracker should have equivalent respect for your child's data."
6. **Three ways angle (Medium):** The three-methods-through-a-privacy-lens angle from POST-011, but deeper. Paper: fully private but no backup. Competitor apps: privacy spectrum is wide (reference POST-011). Nubo ecosystem: the device communicates only with the phone via Bluetooth (no internet). The app stores locally and encrypts before any cloud sync. The Alexa skill processes voice commands and pushes events to the encrypted pipeline. At no point does Nubo read your baby's data on the server side.
7. Link to the actual Nubo privacy policy page. Tone: transparency report, not marketing. Let the architecture speak.
8. **Citations (critical for this post):** Reference HIPAA Security Rule (45 CFR 164) as a health-data benchmark and Huckvale et al. (BMC Medicine, 2015; PMID 26404673) for health app privacy context. Cite specific encryption standards (AES-256) with verified NIST references where applicable. Any additional privacy research papers must be verified before citing. See Academic Citation Guide.

**Output file:** `post-026-privacy-architecture.md`

---

### POST-027 · The invisible tracker: how Nubo works when you're not looking
**Status:** `[x] DONE`
**Completed:** 2026-03-30
**Pillar:** Product
**Tier:** Full (1,400-1,700 words)
**URL slug:** `/blog/product/nubo-ecosystem-how-it-works`
**Primary keyword:** `nubo baby tracker how it works`
**Secondary keywords:** `baby tracker device and app`, `baby tracker Alexa`, `automatic baby tracking`
**Search volume:** Low (branded)
**Search intent:** High purchase intent + product education

**Images:**
- Reuse: Nubo ecosystem diagram (Device + App + Alexa feeding into one data layer)
- "Day in the life" infographic (morning: app review, daytime: device taps, dinner: Alexa voice, night: device + Midnight Ember)
- Product family photo (device, phone with app, Echo)

**Instructions for Claude Code:**
1. Write a 1,400-1,700 word post. This is the definitive ecosystem post. The "how the whole thing works together" story.
2. Hook: "The best baby tracker is one you barely have to think about. Not because it tracks less, but because it tracks for you."
3. Frame the core argument: tracking fatigue is the #1 reason parents abandon baby apps. Nubo's design philosophy is progressive automation: manual logging where necessary, intelligent automation everywhere else.
4. Cover each ecosystem surface with its signature capability:
   - **Nubo Device (BLE):** Pair once, auto-reconnect, battery monitoring, OTA firmware updates. The always-on physical logger.
   - **Nubo App (Live Activities):** Sleep/nursing timers on lock screen and Dynamic Island. Nursing mode with L/R side switch on lock screen. Stop button without unlocking or app launching.
   - **Nubo App (Auto-Reminders):** Rule-based, self-rescheduling. "Remind me 3 hours after the last bottle." Auto-cancel on early events. Quiet hours.
   - **Nubo Alexa Skill:** Natural language logging with relative and absolute times. Events sync to all caregivers via standard pipeline.
   - **Multi-caregiver sync:** QR code invitation. Real-time shared timeline. Works offline with sync-on-reconnect.
5. The parent angle: each feature removes one more reason to pull out your phone and open an app. Compound effect: more data with less effort = better insights, more accurate averages, fewer gaps.
6. **Three ways angle (Heavy, ecosystem showcase):** This post IS the ecosystem reveal. Structure around the three Nubo surfaces, showing how a typical day flows between them: morning routine (app for review), daytime with nanny (device for quick logging, nanny sees data via her phone), dinner prep (Alexa for hands-free logging), nighttime feeds (device + Midnight Ember for checks). End with: "Three input methods, one data layer. You pick the right tool for the moment."
7. This is the post that other posts link to when they mention the Nubo ecosystem. Treat it as the product education hub.

**Output file:** `post-027-invisible-tracker.md`

---

### POST-028 · How to introduce allergens to your baby (and actually keep track)
**Status:** `[x] DONE`
**Completed:** 2026-04-02
**Pillar:** Feeding
**Tier:** Full (1,200-1,500 words)
**URL slug:** `/blog/feeding/baby-allergen-introduction-tracker`
**Primary keyword:** `baby allergen introduction schedule`
**Secondary keywords:** `when to introduce allergens to baby`, `baby food allergy tracker`, `top 9 allergens baby`, `allergen wait window baby`
**Search volume:** High (seasonal peak at 4-8 month age bracket)
**Search intent:** Informational + high anxiety + product discovery

**Images:**
- Reuse: Allergen Tracker screenshot (9-allergen checklist with progress bar and wait-window status)
- "Top 9 allergens" reference graphic (emoji grid: milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soy, sesame)
- Wait-window countdown example screenshot (showing "Safe to try next allergen" vs "Wait 2 more days")
- Optional: reaction severity scale graphic (None/Mild/Moderate/Severe/Unsure color spectrum)

**Instructions for Claude Code:**
1. Write a 1,200-1,500 word post. This targets parents in the 4-8 month bracket who are starting solids and terrified of allergic reactions. Real guidelines, real structure, real tool.
2. Hook: "Your pediatrician said to start introducing allergens. They did not say how to keep track of which ones, when, or what happened. That part is on you."
3. Open with the current science: early introduction (4-6 months) reduces allergy risk. Reference the LEAP and EAT studies. This is counter to the old "delay until age 1" advice that many grandparents still believe. Acknowledge the anxiety directly.
4. Cover the FALCPA Top 9 allergens (Milk, Eggs, Fish, Shellfish, Tree Nuts, Peanuts, Wheat, Soybeans, Sesame). Include a reference table with each allergen, common first-food forms (e.g., "thinned peanut butter" not "whole peanuts"), and typical introduction age range.
5. Explain the wait-window rule: introduce one new allergen, wait 3-5 days, watch for reactions, then move to the next. This is the core tracking problem. With 9 allergens and a 3-day wait, the process spans 4-6 weeks minimum. Add maintenance exposures (offer each introduced allergen weekly) and the tracking burden multiplies.
6. Cover what to track per introduction: which allergen, what food form, date/time, and reaction (none, mild, moderate, severe, unsure). Explain why "unsure" is a valid option. Parents may not know if a rash is from the peanut butter or the new detergent.
7. **Three ways angle (Medium):** Dedicated paragraph comparing methods for allergen tracking specifically. Paper: a fridge chart works for the first 2-3, but by allergen #6 with overlapping maintenance windows, it's a mess. App: most baby trackers don't have a dedicated allergen feature, so parents hack it with notes fields or separate apps. Physical device: daily feeds and diapers, not allergen-specific. Then the Nubo reveal: a dedicated allergen tracker with a 9-allergen checklist, wait-window countdown, reaction logging, and auto-reminders when the wait clears. Multi-caregiver sync means the nanny or grandparent sees exactly which allergens have been introduced and which are still waiting.
8. The pediatrician payoff: at the 6-month or 9-month visit, having a structured allergen history (which 9 allergens, dates introduced, any reactions with severity) is far more useful than "I think we did peanut butter a few weeks ago." Link to POST-013.
9. Nubo mentions: 2 (allergen tracker feature in the three-ways section, soft CTA). The feature is genuinely useful here. The wait-window countdown and multi-caregiver visibility are things no other baby tracker offers.
10. Tone: empathetic, science-backed, practical. This is a high-anxiety topic. Validate the fear, then give structure.
11. **Citations (critical for this post):** Reference Du Toit et al. (LEAP study, NEJM, 2015; PMID 25705822) for early peanut introduction evidence. Reference Perkin et al. (EAT study, NEJM, 2016; PMID 26942922) for broader early allergen introduction. Reference ASCIA guidelines for practical introduction recommendations. AAP clinical guidance on allergenic food introduction. This post's credibility depends on the science being current and correct. See Academic Citation Guide.
12. Include a disclaimer note: "This post is for informational purposes. Consult your pediatrician before introducing allergens, especially if your baby has eczema or a family history of food allergies."
13. FAQ section (3 questions for schema markup): "What are the top 9 baby allergens?" / "How long should I wait between introducing new allergens?" / "What counts as a mild allergic reaction in a baby?"

**Output file:** `post-028-allergen-introduction-tracker.md`

---

### Bonus shorter posts (Phase 4 backlog, not numbered yet)

These are natural minis (500-700 words). Interleave between full posts for publishing cadence:

- **Color-coded profiles for multi-child tracking** — 11 system colors, entire UI shifts on child switch. Pillar: Product. Best for: parents with multiples or Irish twins. Images: side-by-side screenshots of two child profiles with different color schemes.
- **CSV export: because sometimes you need a spreadsheet** — For data-driven parents bringing logs to specialists. Pillar: Product. Links to: POST-013. Images: CSV export flow screenshot, sample spreadsheet.
- **What CDC milestones actually mean (and how to track them without anxiety)** — 4 developmental categories, 12 age groups, radial progress rings. Pillar: Tracking. Links to: POST-013. Images: radial progress rings screenshot.
- **What To Expect: age-specific guidance that comes to you** - Feature spotlight on Nubo's in-app guidance layer. Show why a parent of a 5-day-old needs different reassurance than a parent of a 6-week-old, then use day-5 and week-6 examples to make the narrow relevance window feel concrete. Pillar: Product. Links to: POST-002, POST-007, POST-015, POST-017, POST-027. Images: day-5 guidance card, week-6 guidance card, unlock reminder card. Sources: AAP, WHO, La Leche League. Angle: Nubo as a logging tool plus age-specific guidance companion.
- **The quick action card: designed for the 4-second interaction** — Deep-dive into the home screen: taps-to-log, live timers, contextual summaries. Pillar: Product. Links to: POST-024. Images: quick action card screenshot with annotation overlays.
- **How Nubo syncs over Bluetooth: the buttons, the range, and the caregiver hub** — High-level explainer of how button presses queue, sync over BLE, and reach every caregiver's phone. Covers all nine buttons with multi-click behaviors (formula/pumped volume, nursing L/R auto-stop), real-world Bluetooth range (20-40 ft), and why pairing every caregiver's phone creates the fastest opportunistic sync. Pillar: Product. Tier: Medium (~1,000 words). Links to: POST-026, POST-027, best-baby-tracker-for-nanny-grandparents. Images: caregiver-hub.webp.
- **[Live Glance brings baby care to your iPhone Lock Screen](src/content/blog/baby-care-at-a-glance-shared-live-activity.mdx)**. DONE 2026-09-20. Revised locally 2026-12-29 with setup instructions and an interactive caregiver handoff using iPhone Live Activities.

---

</details>

## Execution Log

> Append new entries here as tasks are completed. Format: `[YYYY-MM-DD] POST-NNN — Status — Notes`

*(No entries yet. Claude Code: add your first entry when POST-001 is complete.)*

[2026-03-30] POST-001 — DONE — Newborn wake windows guide. 1,520 words. Filed as src/content/blog/newborn-wake-windows-by-age.mdx. Citations: Mindell et al. (J Sleep Res, 2016; PMID 27252030), National Sleep Foundation (2015). Three-ways angle: Light (one sentence). App feature weave: Midnight Ember. Build: pass.

[2026-03-30] POST-002 — DONE — Newborn feeding schedule guide. 1,593 words. Filed as src/content/blog/newborn-feeding-schedule.mdx. Citations: WHO Infant and Young Child Feeding fact sheet, Kent et al. (Pediatrics, 2006; PMID 16510619). Three-ways angle: Medium (full paragraph comparing paper/app/device for feeding logging). App feature weave: Smart Averages + Auto-Reminders. Internal link: POST-001 (wake windows). Build: pass.

[2026-03-30] POST-003 — DONE — Why track baby sleep, feeds, diapers. ~1,480 words. Filed as src/content/blog/why-track-baby-sleep-feeds-diapers.mdx. Citations: AAP Bright Futures Guidelines (HealthyChildren.org). Three-ways angle: Heavy (full H2 section with comparison table). Nubo mentions: 2 (app list, soft CTA). Internal links: POST-001 (wake windows), POST-002 (feeding schedule). Build: pass.

[2026-03-30] POST-004 — DONE — Baby sleep regressions at every age. ~2,450 words. Filed as src/content/blog/baby-sleep-regressions-every-age.mdx. Citations: Henderson et al. (Pediatrics, 2010; PMID 20974775), Galland et al. (Sleep Medicine Reviews, 2012; PMID 21784676), Mindell & Owens (A Clinical Guide to Pediatric Sleep, 3rd ed., 2015). Three-ways angle: Light (one sentence in tracking section). Nubo mentions: 1 (physical tracker in tracking data section). Internal links: POST-001 (wake windows), POST-003 (why track). Build: pass.

[2026-03-30] POST-005 — DONE — Cluster feeding guide. ~1,450 words. Filed as src/content/blog/cluster-feeding-what-it-is.mdx. Citations: Kent et al. (Pediatrics, 2006; PMID 16510619), Academy of Breastfeeding Medicine Clinical Protocols. Three-ways angle: Medium (full paragraph comparing paper/app/device in pinned-to-couch scenario). App feature weave: Alexa voice logging. Nubo mentions: 2 (tracking section, soft CTA). Internal links: POST-002 (feeding schedule), POST-003 (why track). Build: pass.

[2026-03-30] POST-006 — DONE — Sharing baby tracking with your nanny. 1,499 words. Filed as src/content/blog/how-to-share-baby-tracking-with-nanny.mdx. Citations: none (no clinical claims). Three-ways angle: Heavy (full H2 section with three H3s structured from nanny's perspective, comparison table). App feature weave: Alexa voice logging + QR-code caregiver invitations. Nubo mentions: 2 (physical tracker section, soft CTA). Internal links: POST-003 (why track), POST-002 (feeding schedule). Build: pass.

[2026-03-30] POST-021 — DONE — Midnight Ember night mode. 766 words. Filed as src/content/blog/midnight-ember-night-mode.mdx. Citations: Lockley et al. (Sleep, 2006; PMID 16494083), Burkhart & Phelps (Chronobiol Int, 2009; PMID 20030543), Shechter et al. (J Psychiatr Res, 2018; PMID 29101797). Three-ways angle: Light (one sentence covering device/Alexa/app as zero-photon surfaces). Nubo mentions: 2 (Midnight Ember technical details, soft closing). No internal links (Phase 4 standalone). Build: pass.

[2026-03-30] POST-022 — DONE — Fenton preemie growth charts. ~1,670 words. Filed as src/content/blog/fenton-preemie-growth-charts.mdx. Citations: Fenton & Kim (BMC Pediatrics, 2013; PMID 23601190), Fenton, Elmrayed & Alshaikh (Paediatr Perinat Epidemiol, 2025; PMID 40534585), WHO Multicentre Growth Reference Study Group (2006). Three-ways angle: Light (brief mention of device/Alexa for daily events, app for clinical data). Nubo mentions: 2 (corrected-age charting feature, soft CTA). Internal links: POST-003 (why track). Build: pass.

[2026-03-30] POST-009 — DONE — Physical baby tracker vs app comparison. ~1,650 words. Filed as src/content/blog/physical-baby-tracker-vs-app.mdx. Citations: none (no clinical claims). Three-ways angle: Heavy (entire post structured as three-way comparison with paper/app/device sections and full 10-row comparison table). Nubo mentions: 2 (apps list, device recommendation). Internal links: POST-003 (why track, x2), POST-006 (nanny tracking, x2), POST-021 (midnight ember). Build: pass.

[2026-03-30] POST-010 — DONE — Co-parenting newborn tracking. ~1,098 words. Filed as src/content/blog/co-parenting-newborn-tracking.mdx. Citations: none (no clinical claims). Three-ways angle: Light (one paragraph comparing paper/app/device for partner sync). App feature weave: Alexa voice logging + QR-code caregiver invitations. Nubo mentions: 2 (caregiver sync in habit section, soft CTA). Internal links: POST-003 (why track). Build: pass.

[2026-03-30] POST-008 — DONE — How to track breastfeeding without your phone. ~1,496 words. Filed as src/content/blog/how-to-track-breastfeeding-without-phone.mdx. Citations: none (no clinical claims). Three-ways angle: Heavy (structural backbone with three H3s for paper/app/device, synthesis paragraph, comparison table). App feature weave: Live Activities + Phone Hand mode + Midnight Ember. Nubo mentions: 2 (app H3 features, soft CTA). Internal links: POST-003 (why track), POST-005 (cluster feeding), POST-021 (Midnight Ember). Build: pass.

[2026-03-30] POST-014 — DONE — Grandparent-friendly baby tracking. ~730 words. Filed as src/content/blog/baby-tracking-for-grandparents.mdx. Citations: none (no clinical claims). Three-ways angle: Light (one sentence acknowledging paper/apps/device). App feature weave: Alexa voice logging. Nubo mentions: 2 (device on counter scenario, gift angle). Internal links: POST-006 (nanny tracking), POST-003 (why track). Build: pass.

[2026-03-30] POST-023 — DONE — Smart Averages. ~650 words. Filed as src/content/blog/smart-averages-baby-tracking.mdx. Citations: none (no clinical claims). Three-ways angle: Light (one sentence on device tap vs multi-step app interaction). Nubo mentions: 1 (Smart Averages feature, implicit throughout). No internal links (Phase 4 standalone). Build: pass.

[2026-03-30] POST-011 — DONE — Baby app data privacy guide. ~1,550 words. Filed as src/content/blog/what-data-does-baby-tracking-app-collect.mdx. Citations: Grundy et al. (BMJ, 2019; PMID 30894349), Huckvale et al. (BMC Medicine, 2015; PMID 26404673), COPPA/FTC. Three-ways angle: Medium (dedicated paragraph section examining paper/apps/device through privacy lens). App feature weave: Privacy architecture (local-first SQLite, E2E encrypted AES/CBC caregiver sync, encrypted iCloud backup, BLE-only device). Nubo mentions: 2 (privacy lens section, What Nubo does differently section). Internal links: POST-003 (why track), privacy policy page. Build: pass.

[2026-03-30] POST-026 — DONE — Privacy architecture deep-dive. ~1,808 words. Filed as src/content/blog/nubo-privacy-architecture.mdx. Citations: Huckvale et al. (BMC Medicine, 2015; PMID 26404673), HIPAA Security Rule (45 CFR 164), NIST FIPS 197 (AES). Three-ways angle: Medium (dedicated section examining paper/apps/Nubo ecosystem through privacy lens). Architecture layers: local-first SQLite, E2E encrypted caregiver sync (per-child AES/CBC, QR key exchange), encrypted iCloud backup (SHA-256 checksums, BGTaskScheduler), client-side LWW conflict resolution, BLE-only device, Alexa pipeline. Nubo mentions: throughout (architectural, not promotional). Internal links: POST-011 (baby app privacy), POST-009 (physical vs app), privacy policy page. Build: pass.

[2026-03-30] POST-012 — DONE — Eat play sleep routine for newborns. ~1,619 words. Filed as src/content/blog/eat-play-sleep-routine-newborns.mdx. Citations: Rivkees SA (Pediatrics, 2003; PMID 12897290) on infant circadian rhythm development. Three-ways angle: Light (one sentence acknowledging paper/app/device, emphasis on consistency over tool). App feature weave: Auto-Reminders (reschedule from last event). Nubo mentions: 2 (physical tracker tap in tracking section, auto-reminders). Internal links: POST-001 (wake windows x3), POST-002 (feeding schedule), POST-003 (why track), POST-005 (cluster feeding). Build: pass.

[2026-03-30] POST-015 — DONE — Is my newborn eating enough. ~1,600 words. Filed as src/content/blog/is-my-newborn-eating-enough.mdx. Citations: Flaherman et al. (Pediatrics, 2015; PMID 25554815) on newborn weight loss nomograms, WHO Multicentre Growth Reference Study Group (2006) for growth standards. Three-ways angle: Light (one paragraph in wet diaper section acknowledging paper/app/device). App feature weave: Smart Averages (one sentence, linked to POST-023). Nubo mentions: 2 (diaper logging tap, soft CTA). Internal links: POST-002 (feeding schedule), POST-005 (cluster feeding), POST-003 (why track), POST-023 (Smart Averages). FAQ schema: 3 questions. Build: pass.

[2026-03-30] POST-016 — DONE — Best baby shower gifts for new parents. ~1,740 words. Filed as src/content/blog/best-baby-shower-gifts-for-new-parents.mdx. Citations: none (no clinical claims). Three-ways angle: Light (paper-to-app-to-device evolution in Tracking category). Nubo mentions: 1 (tracking system gift, naturally positioned among 11 other gifts). Internal links: POST-003 (why track, pediatrician visit context). Added "gifts" category to blog collection schema. Build: pass.

[2026-03-30] POST-017 — DONE — Newborn diaper output guide. ~830 words. Filed as src/content/blog/newborn-diaper-output-normal.mdx. Citations: Fontana et al. (Acta Paediatrica Scandinavica, 1989; PMID 2688353), AAP HealthyChildren.org. Three-ways angle: SKIP (per spec, clinical reference post). Nubo mentions: 1 (closing paragraph, diaper logging). No internal links. Build: pass.

[2026-03-30] POST-018 — DONE — Returning to work baby caregiver handoff. ~1,030 words. Filed as src/content/blog/returning-to-work-baby-caregiver-handoff.mdx. Citations: none (no clinical claims). Three-ways angle: Light (one three-sentence passage comparing paper/app/device for real-time visibility). App feature weave: Caregiver sync + QR-code invitations. Nubo mentions: 1 (caregiver sync in real-time section). Internal links: POST-006 (nanny tracking). Build: pass.

[2026-03-30] POST-024 — DONE — Phone Hand mode UX. ~580 words. Filed as src/content/blog/phone-hand-mode-one-handed.mdx. Citations: none (no clinical claims). Three-ways angle: Light (one paragraph covering device/Alexa/Phone Hand mode as three solutions to one-handed logging). App feature weave: Phone Hand mode (L/R toggle), quick action cards (44pt tap targets, context-aware). Nubo mentions: 2 (Phone Hand mode feature, closing line). Internal links: POST-009 (physical tracker vs app). Build: pass.

[2026-03-30] POST-025 — DONE — Vaccine tracker immunization record. ~798 words. Filed as src/content/blog/vaccine-tracker-immunization-record.mdx. Citations: CDC Immunization Schedule, WHO Vaccine Position Papers. Three-ways angle: Light (one paragraph noting vaccines are app territory, device/Alexa handle daily events). Nubo mentions: 2 (WHO glossary with 88 vaccines + caregiver sync, soft closing). No internal links (POST-013 not yet published). Build: pass.

[2026-03-30] POST-019 — DONE — Contact napping guide. ~750 words. Filed as src/content/blog/contact-napping-newborn.mdx. Citations: Moon RY et al. (Pediatrics, 2022; PMID 35726558) for AAP safe sleep guidelines, Ball HL (Birth, 2003; PMID 12911801) for biological basis of contact sleep. Three-ways angle: Light (one sentence on physical tracker vs paper/phone when pinned). App feature weave: Live Activities (lock screen sleep timer) + Midnight Ember (amber screen). Nubo mentions: 2 (device on armrest scenario, app features). Internal links: POST-021 (Midnight Ember). Build: pass.

[2026-03-30] POST-007 — DONE — How many hours should a newborn sleep. ~1,100 words. Filed as src/content/blog/how-many-hours-should-newborn-sleep.mdx. Citations: Hirshkowitz et al. (Sleep Health, 2015; PMID 29073412) for NSF recommendations, Paruthi et al. (JCSM, 2016; PMID 27250809) for AASM pediatric sleep consensus. Three-ways angle: Light (one passage comparing paper/app/device for daily totaling). App feature weave: Live Activities (lock screen sleep timer) + Midnight Ember (amber screen at 3am), linked POST-021. Nubo mentions: 2 (nighttime logging section, three-ways totaling paragraph). Internal links: POST-001 (wake windows), POST-003 (why track), POST-021 (Midnight Ember). FAQ: 3 questions. Build: pass.

[2026-03-30] POST-027 — DONE — The invisible tracker (ecosystem). 1,700 words. Filed as src/content/blog/nubo-ecosystem-how-it-works.mdx. Citations: none (no clinical claims). Three-ways angle: Heavy (full day-in-the-life section showing device/app/Alexa flow through morning, daytime with nanny, dinner, and nighttime). App feature weave: Device (BLE auto-reconnect, OTA firmware, event queuing), Live Activities (sleep/nursing timers on lock screen, L/R side switch), Auto-Reminders (rule-based, self-rescheduling, quiet hours), Alexa voice logging (natural language, relative/absolute times), Multi-caregiver sync (QR code, real-time, offline sync-on-reconnect). Nubo mentions: throughout (ecosystem post, architectural not promotional). Internal links: POST-026 (privacy architecture x2), POST-021 (Midnight Ember x2), POST-023 (Smart Averages x2), POST-014 (grandparent tracking). Build: pass.

[2026-03-30] POST-013 — DONE — What to bring to newborn pediatrician visit. ~1,312 words. Filed as src/content/blog/what-to-bring-newborn-pediatrician-visit.mdx. Citations: AAP Bright Futures/HealthyChildren.org (well-child visit schedule). Three-ways angle: Medium (full section comparing paper/app/device performance in the waiting room). App feature weave: Smart Averages (feeding data accuracy), Fenton charts (preemie corrected-age percentiles), vaccine tracker (searchable immunization history), CSV export (specialist referrals). Nubo mentions: 2 (Smart Averages in feeding section, daily summary in closing). Internal links: POST-023 (Smart Averages), POST-022 (Fenton charts), POST-025 (vaccine tracker), POST-005 (cluster feeding). Build: pass.

[2026-04-02] POST-028 — DONE — Allergen introduction tracker. ~1,283 words. Filed as src/content/blog/baby-allergen-introduction-tracker.mdx. Citations: Du Toit et al. (LEAP study, NEJM, 2015; PMID 25705822), Perkin et al. (EAT study, NEJM, 2016; PMID 26942922), AAP HealthyChildren.org, ASCIA guidelines. Three-ways angle: Medium (dedicated section comparing paper/apps/Nubo allergen tracker for the multi-week introduction workflow). Nubo mentions: 2 (allergen tracker feature in three-ways section, soft CTA in closing). Internal links: POST-013 (pediatrician visit). FAQ schema: 3 questions. Disclaimer included. Build: pass.

[2026-04-03] BONUS — DONE — What To Expect feature spotlight. ~1,230 words. Filed as src/content/blog/what-to-expect-age-specific-guidance.mdx. Citations: La Leche League International, WHO Infant and Young Child Feeding fact sheet, HealthyChildren.org, Flaherman et al. (Pediatrics, 2015; PMID 25554815). Three-ways angle: Light (one framing sentence acknowledging paper, app, and physical tracking, then shifting to interpretation). Nubo mentions: throughout as logging tool plus guidance companion. Internal links: POST-002 (feeding schedule), POST-017 (diaper output), POST-015 (eating enough), POST-005 (cluster feeding), POST-007 (sleep hours). Build: pass.

[2026-05-21] BONUS — DONE — Grandma baby handoff checklist. Filed as src/content/blog/grandma-baby-handoff-checklist.mdx. Citations: none. Three-ways angle: Light (one sentence acknowledging paper, phone notes, and app-based handoff tracking). App feature weave: Care Vault + caregiver sync. Internal links: baby tracking for grandparents, privacy architecture article, app page, caregiver page. Build: pass.

[2026-05-30] BONUS — DONE — Best baby tracker for nannies and grandparents. Filed as src/content/blog/best-baby-tracker-for-nanny-grandparents.mdx. Citations: none (no clinical claims). Tier: Full (~1,200 words). Three-ways angle: Heavy (full comparison table with paper/app/device columns evaluated through caregiver lens). App feature weave: QR-code caregiver invitations, Alexa voice logging for grandparents, end-to-end encrypted sync. Nubo mentions: 2 (ecosystem reveal section, soft CTA). Internal links: POST-018 (return to work handoff), POST-006 (nanny tracking), POST-009 (physical tracker vs app), POST-026 (privacy architecture), POST-014 (grandparent tracking). Targets "best baby tracker for nanny" and "best baby tracker for grandparents" search queries. Build: pass.

[2026-06-01] BONUS — DONE — How Nubo syncs over Bluetooth. Filed as src/content/blog/nubo-bluetooth-sync.mdx. Citations: none (no clinical claims). Tier: Medium (~1,000 words prose). Three-ways angle: Light (one sentence acknowledging paper/apps/device in the sync context). Covers: all nine buttons with multi-click behaviors (formula/pumped volume counting, nursing L/R auto-stop, sleep/wake, pee/poop), event queuing and BLE sync explained at consumer level, real-world range (20-40 ft), caregiver hub concept with caregiver-hub.webp, and the case for pairing every caregiver's phone. Internal links: POST-026 (privacy architecture), POST-027 (ecosystem), best-baby-tracker-for-nanny-grandparents (caregiver hub), returning-to-work handoff. Build: pass.

[2026-06-21] BONUS — DONE — Exclusive pumping opportunity implementation. Added /exclusive-pumping/ landing page, updated homepage/app/pricing/caregiver/privacy/FAQ/resources/footer copy, retargeted pumping privacy article around private pumping and exclusive pumping, and filed five EP cluster posts: src/content/blog/exclusive-pumping-tracker.mdx, src/content/blog/exclusive-pumping-newborn-schedule-tracking.mdx, src/content/blog/pumped-milk-bottle-log.mdx, src/content/blog/exclusive-pumping-caregiver-handoff.mdx, and src/content/blog/exclusive-pumping-return-to-work.mdx. Citations: CDC expressed milk storage and workplace pumping guidance, HealthyChildren.org expressed milk storage guidance, La Leche League exclusive expressing and pumping guidance, Kent et al. (Pediatrics, 2006; PMID 16510619). Three-ways angle: Light to Medium by post. Product boundary: baby intake is shared, pumping output is private, freezer stash tracking is not claimed.

[2026-06-21] BONUS — REVISED — EP content cluster reduced after editorial review. Removed the redundant pumped milk bottle log and held the extra newborn-schedule and caregiver-handoff EP posts out of the published blog. Kept only two EP articles: src/content/blog/exclusive-pumping-tracker.mdx as the hub and src/content/blog/exclusive-pumping-return-to-work.mdx as the distinct work/caregiver use case. Backdated the kept posts so /blog/ opens with a non-EP article instead of an EP title.

[2026-09-20] BONUS: DRAFTED. Added src/content/blog/free-nara-baby-alternative.mdx for Nara-specific comparison intent. Nara pricing, caregiver access, and CSV export were checked against Nara's FAQ. The post does not promise a direct import into Nubo. Build and browser review: pass.

[2026-09-20] BONUS: REVISED. Updated src/content/blog/free-baby-tracker-no-paywalls.mdx for baby-tracker-without-subscription intent, kept its indexed URL, and clarified the 7-day Preview versus a subscription trial. Updated pricing and terms copy to match. Build and browser review: pass.

[2026-09-20] BONUS: DONE. Added src/content/blog/baby-care-at-a-glance-shared-live-activity.mdx for caregiver handoffs and Nubo Plus Live Activities on iPhone. Updated app, pricing, caregiver, and related blog copy to describe recent feed and diaper details from the shared timeline after caregiver or device sync. No clinical claims or external citations. Build and browser review: pass.

[2026-09-20] BONUS: REVISED. Reduced src/content/blog/free-nara-baby-alternative.mdx to a search-intent page for Nubo's free app. Removed Nara pricing, comparison, and migration guidance. Added the Nubo App carousel and direct app-page CTA. Build and browser review: pass.

[2026-09-20] BONUS: DONE. Added free-alternative search-intent pages for Huckleberry and Baby Tracker by Nighp. These pages, and the existing Nara page, show the Nubo App carousel and the free-versus-Plus feature table. Removed the pricing-oriented blog sidebar from all three pages. Build and browser review: pass.

[2026-09-22] BONUS: REVISED. Reworked src/content/blog/free-nara-baby-alternative.mdx into a Nara-to-Nubo decision page. Added the new Nara import, clear Free/Plus/Nara recommendations, verified Nara pricing and feature tradeoffs, and direct app-store CTAs. Kept the indexed URL. Build and browser review: pass.

[2026-09-22] BONUS: REVISED. Reworked src/content/blog/free-huckleberry-alternative.mdx and src/content/blog/free-nighp-baby-tracker-alternative.mdx into decision pages. Compared current free and paid features using official Huckleberry pages and Nighp's App Store listing, explained where each competitor remains a good fit, and added direct app-store CTAs. Kept both indexed URLs. Build and browser review: pass.

[2026-12-19] REVISED. App discovery review of all 42 blog posts and the first 12 weeks guide. Preserved URLs, categories, authors and publication dates. Corrected free and paid access, sharing, imports, app and Remote setup, privacy, sleep history and availability-sensitive examples. Rechecked changed health guidance and removed unsupported medical and stopwatch claims. The shared article layouts, category introductions, indexes and resources directory were reviewed in a local browser. No new articles or deployment.

[2026-12-19] POST-020. SUPERSEDED. The comparison hub at `/compare/` and three existing app comparisons serve the decision. Hardware and paper remain available, including `/compare/talli/`.

[2026-12-19] REVISED. `/blog/tracking/free-huckleberry-alternative/` covers US annual pricing, SweetSpot by age, shared login, migration by platform and a four-log reimport. Includes Nubo attribution, dated sources, a six-row comparison, fictional examples, conditional Imprints and direct install links.

[2026-12-19] REVISED. `/blog/tracking/free-nara-baby-alternative/` explains trial and read-only export, family cost, tested CSV import and pumping privacy. Replaced timed videos with fictional examples. Includes Nubo attribution, dated sources, a six-row comparison, conditional Imprints and direct install links.

[2026-12-19] REVISED. `/blog/tracking/free-nighp-baby-tracker-alternative/` distinguishes ad removal, Group Plus for iOS and Android and What’s Next. Uses an illustrated handoff without promising an import. Includes Nubo attribution, dated sources, a six-row comparison, fictional examples, conditional Imprints and direct install links.

[2026-12-19] REVISED. Reviewed the openings of all 42 posts and the first 12 weeks guide for the local website redesign. Paired 26 stories with distinct Nubo Growth photographs. Kept 17 openings focused on instructions, product evidence or sensitive questions. Updated the handoff, voice and pumping examples, topic indexes and related reading. Rechecked the three app comparison articles against first-party sources. Clarified Huckleberry’s monthly equivalents billed yearly, Nara’s private import limits by platform and Nighp’s Group Plus. Retained the original URLs and publication dates. No new posts or publication.

[2026-12-19] BONUS. DONE. Added `/blog/product/iphone-home-screen-widgets/` and a homepage post. Both show the three Home Screen widgets. The Activity at a glance preview pairs Sleep and Diaper to show how each widget can follow a different activity. Checked the layouts, feeding totals, combo feeds and the midnight reset against the iOS source and tests. Verified setup against [Apple’s widget guide](https://support.apple.com/en-us/118610). Local build, site checks and browser review passed. No deployment.

[2026-12-19] BONUS. DONE. Added a homepage post and `/blog/product/nubo-intelligence/`. One fictional family shows how Nubo Intelligence brings changes in bottle logs, a wind-down estimate and a voice entry into everyday tracking without a chat interface. Checked where Nubo Noticed appears in the iOS and Android source. Reviewed the local card and article on mobile and desktop, including keyboard navigation and the link without JavaScript. No deployment.

[2026-12-19] REVISED. Expanded the Nubo Intelligence feature list, homepage card and article to explain proactive AI and predictive assistance without a chatbot. Checked editable bottle amounts and growth projections through today against the iOS and Android source. No deployment.

[2026-12-19] REVISED. Corrected the reminder plan details in the newborn feeding schedule, eat-play-sleep routine, free tracker and Huckleberry comparison articles. Reminders are free. Auto Reminders require Nubo Plus. Local changes only.

[2026-12-20] REVISED. Updated the Huckleberry, Nara Baby and Baby Tracker by NIGHP comparisons in place. Each now leads with a family decision, compares US pricing and sharing, and explains transfer limits. Checked the publishers’ pricing pages, support material and store listings. Kept the sample imports and cross-device example. Removed the standalone Imprints sections and preserved previous heading links. Direct NIGHP import and an official Huckleberry Alexa skill remain unverified. Local revision only.

[2026-12-20] REVISED. Matched US App Store monthly and annual billing periods on the Huckleberry comparison. Replaced the sample CSV walkthrough with a single sentence about importing supported entries. Kept both previous import links. Local revision only.

[2026-12-20] REVISED. Compared Nara Baby and Nubo monthly plans side by side and separated annual billing from lifetime access. Simplified the Nara CSV import to one sentence and kept prior section links. Local revision only.

[2026-12-20] REVISED. Updated the Sleep Forecasts article at its original URL. Explained how a wind-down estimate helps parents prepare, why Nubo leaves the next feed time open and how parent-set reminders work. Checked hunger cues and individual feeding plans against American Academy of Pediatrics guidance. Local revision only.

[2026-12-20] REVISED. Adapted homepage demos for 38 blog posts and the first 12 weeks guide, including the exclusive pumping pilot. Matched the examples to each article and retained app screenshots for specific steps. Checked the local build, mobile and desktop layouts, keyboard controls and homepage cards. No deployment.

[2026-12-20] REVISED. Restored detailed CSV instructions in the Nara Baby and Huckleberry articles, linked the app directory directly to the steps and explained how to keep NIGHP records when starting fresh. Used release source and official export guidance. A fresh device import is still outstanding. Connected the daily log, age calculator, shift sheet, caregiver checklist and comparison hub to relevant articles and the first 12 weeks guide. Local changes only.

[2026-12-20] REVISED. After independent editorial reviews, clarified trial costs, sleep estimate eligibility and export steps in the Huckleberry, Nara Baby and NIGHP comparisons. Made the return-to-work handoff example more specific and moved the age calculator to the checkup section of the first 12 weeks guide. Kept article URLs and section links. Local changes only.

[2026-12-20] DONE. Added a caregiver article on staying connected with a baby in the NICU. Covered family calls, the timing of shared updates, Bluetooth restrictions, hospital approval for staff voice logging and a link to the Fenton chart guide. Checked parent guidance from Wolfson Children’s and London Health Sciences Centre. Local changes only.

[2026-12-20] REVISED LOCALLY. Added a worked example and two next steps to each of the seven blog categories. Linked the first 12 weeks guide and related posts to feeding, sleep, caregiver, privacy and tracking resources. Kept the existing article URLs and publication dates. Deployment and Google recrawling are pending.

[2026-12-22] BONUS. DONE. Added [Designing a second memory for tired parents](/blog/product/designing-a-second-memory-for-tired-parents/) and linked it from About. A sample bottle logged before midnight explains recent history, missed entries and what a caregiver can see after sync. Revised the Nubo Intelligence article to clarify that a suggested bottle amount is an editable starting point when logging a feed. Local changes only.

[2026-12-22] DONE. Revised the 2027 comparisons with [Huckleberry](/blog/tracking/free-huckleberry-alternative/), [Nara Baby](/blog/tracking/free-nara-baby-alternative/) and [Baby Tracker by NIGHP](/blog/tracking/free-nighp-baby-tracker-alternative/). Each opens with a recommendation, then compares prices and explains when to stay or switch. Rechecked US prices against store listings and Nara’s published plans. The visible summaries also appear in Article structured data and both discovery files. A direct transfer from NIGHP remains unverified. Local changes only.

[2026-12-22] BONUS. DONE. Added [Why Nubo doesn’t have an AI chatbot](/blog/product/why-nubo-doesnt-have-an-ai-chatbot/) and linked it from Nubo Intelligence. Verified the Nubo Noticed time periods, bottle composition and data checks against both apps. Automatic cross-correlation between feeds and sleep remains exploratory. Checked the static build, mobile and desktop layouts, keyboard navigation and the article without JavaScript. Local changes only.

[2026-12-22] REVISED. Clarified the distinction between an open-ended chatbot and planned uses of large language models for specific tasks in Nubo Intelligence. Added a hypothetical feeding summary to explain limits on data access, use and disclosure. Local changes only.

[2026-12-22] REVISED. Added on-device voice logging as a current example of a small language model in [Why Nubo doesn’t have an AI chatbot](/blog/product/why-nubo-doesnt-have-an-ai-chatbot/). Running every model on the device is a long-term goal. A saved transcript can still sync or be backed up. Local changes only.

[2026-12-22] REVISED. Rewrote the chatbot article to answer the headline directly, explain the privacy and accuracy issues with open-ended chat, then show how Nubo Intelligence handles them. Local changes only.

[2026-12-22] REVISED. Explained how an age-based answer can miss a change in an individual baby’s sleep. Nubo Noticed uses the baby’s own earlier records and skips comparisons when there is too little history. Local changes only.

[2026-12-22] REVISED. Made medical hallucinations and missing clinical context the lead concerns in the chatbot article. Linked the World Health Organization’s guidance on health responses from large language models and clarified how Nubo can support a conversation with a child’s clinician. Local changes only.

[2026-12-22] REVISED. Explained why Nubo leaves out freeform chat, how Nubo Noticed presents calculations using predefined wording and how parents can correct voice entries before saving. Checked the presentation and review code in both apps. Kept selective use of larger language models and the on-device goal distinct from current features. Local changes only.

[2026-12-22] REVISED. Reused the shared nursing privacy example in the breastfeeding and nanny articles and aligned the pumping privacy article with the 18-minute nursing total. Local changes only.

[2026-12-22] REVISED. Updated Sleep Forecasts across the website, comparison articles and discovery metadata to describe free personalized nap and bedtime predictions from 3 months of age based on the child’s age and recent sleep patterns. Kept setup details in the forecast article and FAQ. Local changes only.

[2026-12-24] COMPLETED LOCALLY. Added comparison guides for free plans (A08), mixed-phone care with a sitter (A09), free sleep estimates and voice logging (A14). Linked all four from the comparison hub and connected free-plan guidance to the app, pricing, resources and existing Nubo article. See [evidence and limits](docs/seo/comparison-guides-2026-12-24.md). A10 awaits comparable device trials. No deployment.

[2026-12-24] REVISED LOCALLY. Checked the four comparison guides against the [SEO and GEO plan](seo-geo-strategy-2026-12-23.md#comparison-guide-review-december-24). Added US prices and family limits, offline and sleep examples, related article links and sourced tables shared with Article metadata. Both discovery files use the visible excerpts. Kept existing article dates for link-only changes. No deployment.

[2026-12-24] REVISED LOCALLY. Led the four focused guides with the family task that favors Nubo. Updated excerpts, table order and practical next steps while preserving alternative recommendations and release conditions. No price or verification dates changed.

[2026-12-24] REVISED LOCALLY. The free tracker guide discloses how Nubo earns money before the table and closes with [funding, support and data questions](docs/seo/comparison-guides-2026-12-24.md#who-pays-for-free-tracking). Include what fully free providers say about their costs. Price alone tells parents little about privacy or long-term support.

[2026-12-24] REVISED LOCALLY. A08 now compares six free plans in one table covering free features, upgrades and trade-offs. The guide separates [built-in insights and outside assistant costs](docs/seo/comparison-guides-2026-12-24.md#free-guide-comparison-refresh) and recommends apps by task. No deployment.

[2026-12-24] REVISED LOCALLY. Transposed A08 into eight feature rows with six app columns. The final rows show Nubo’s editorial opinion of everyday use and one annual plan per app where offered. Preserve the distinction between offline entry and solo storage without sync. No deployment.

[2026-12-24] REVISED LOCALLY. Added [conversational AI](docs/seo/comparison-guides-2026-12-24.md#conversational-ai-about-logged-care) to A08. Kept eight rows by moving CSV export to the opening. Updated the comparison hub’s AI link and search wording. Distinguish the free Ask Nubo beta from bringing an assistant to Miara for chat. No deployment.

[2026-12-24] REVISED LOCALLY. A08 compares [data storage for two caregivers sharing a log](docs/seo/comparison-guides-2026-12-24.md#feature-table-review). Keep offline entry and optional backups separate from shared storage. No deployment.

[2026-12-24] REVISED LOCALLY. A08 lists Nubo voice logging as free and shows both [Miara voice options](https://getmiara.com/voice-baby-tracker), in-app logging and a connected assistant. No deployment.

[2026-12-24] REVISED LOCALLY. Narrowed the A08 row to AI voice logging. Miara’s [assistant guide](https://getmiara.com/assistants) covers spoken entries through a connected assistant. The article distinguishes basic voice commands from Nubo’s ability to log several events at once. No deployment.

[2026-12-24] REVISED LOCALLY. A08 now ends the comparison table with how each app covers costs, including annual subscriptions, the one-time Remote purchase and [self-funding disclosures](docs/seo/comparison-guides-2026-12-24.md). No deployment.

[2026-12-24] REVISED LOCALLY. A08 closes with “When is free not free?” and covers ongoing costs, [customer support](/contact/), free export and [account deletion](/privacy/#deletion). No deployment.

[2026-12-24] REVISED LOCALLY. A08 now identifies on-device processing in both Nubo AI cells and keeps the free beta qualifier for Ask Nubo. No deployment.

[2026-12-24] REVISED LOCALLY. A08 shows routine insight limits on a separate line, explains free Monday access in the text and identifies [Sofi’s sleep changes](https://www.sofibabytracker.com/baby-sleep-predictions) as the basis for its entry. No deployment.

[2026-12-24] REVISED LOCALLY. A08 labels Nubo routine insights as on-device and [Miara insights](https://getmiara.com/privacy) as cloud AI. The article retains the Monday access and opt-in details. No deployment.

[2026-12-24] REVISED LOCALLY. A08 separates the Ask Nubo beta label from free access in the comparison, answer, excerpt and metadata. The Nubo voice and routine insight cells show processing location on a second line. No deployment.

[2026-12-24] REVISED LOCALLY. A08 moves unlimited caregivers directly below everyday tracking. Rechecked [free household limits](docs/seo/comparison-guides-2026-12-24.md#feature-table-review) and added a two-parent sitter example. No deployment.

[2026-12-24] REVISED LOCALLY. Removed the offline logging row from A08. The seven remaining feature rows are followed by user experience and funding. No deployment.

[2026-12-24] REVISED LOCALLY. Removed the publisher’s experience ratings from A08. The existing nap predictions row shows free access for Nubo. No deployment.

[2026-12-24] REVISED LOCALLY. A08 compares [temporary caregiver access](docs/seo/comparison-guides-2026-12-24.md#feature-table-review) directly below unlimited caregivers. The table distinguishes a scheduled end time from an expiring invitation. No deployment.

[2026-12-24] REVISED LOCALLY. A08 uses “No” for shared logins and manual removal. Miara’s automatic expiry remains unverified. No deployment.

[2026-12-24] REVISED LOCALLY. A08 adds [widgets and Apple Watch](docs/seo/comparison-guides-2026-12-24.md#feature-table-review) immediately after everyday tracking. No deployment.

[2026-12-24] REVISED LOCALLY. A08 leads with the Nubo recommendation and alternatives above the table. The [column order](docs/seo/comparison-guides-2026-12-24.md#shortlist-review) keeps Nubo beside Huckleberry and groups Miara with Sofi. No deployment.

[2026-12-24] REVISED LOCALLY. A08 now leads the table with everyday tracking and AI voice logging. Caregiver access and storage stay together, followed by nap predictions, routine insights, conversational AI, widgets and Apple Watch, then funding. No deployment.

[2026-12-24] REVISED LOCALLY. The [comparison table](/compare/#prices) now shows Huckleberry Plus and Premium together so families can compare monthly and yearly charges in the same order. Verified both tiers against [Huckleberry pricing](https://huckleberrycare.com/pricing) and the [US App Store](https://apps.apple.com/us/app/huckleberry-baby-tracker/id1169136078). Removed the separate Plus note. Checked the build, site tests, search, keyboard navigation, mobile and desktop layouts and full text listing.

[2026-12-24] REVISED LOCALLY. Updated the [existing AI explainer](/blog/product/why-nubo-doesnt-have-an-ai-chatbot/) and its link from Nubo Intelligence to distinguish the free Ask Nubo beta from open-ended parenting advice. The feature directory and comparison now cover offline answers about logged care. No new articles.

[2026-12-24] REVISED LOCALLY. Updated the privacy walkthrough and free tracker guides with the Last Backup check, the limits of phone-only storage and links to restore and transfer instructions. The FAQ covers CSV transfer from iPhone to Android for primary caregivers and rejoining on a new phone for invited caregivers. No deployment.

[2026-12-24] REVISED LOCALLY. The [free baby tracker guide](src/content/blog/best-free-baby-tracker-apps.mdx) opens with one recommendation and closes with “When is free not free?” Removed the trial-only example and repeated verdicts. Kept AI, nap and Monday access conditions beside the table. Preserved existing bookmarks and checked mobile and desktop layouts. No deployment.

[2026-12-24] REVISED LOCALLY. Updated the existing [Huckleberry](src/content/blog/free-huckleberry-alternative.mdx), [Nara Baby](src/content/blog/free-nara-baby-alternative.mdx) and [Baby Tracker by NIGHP](src/content/blog/free-nighp-baby-tracker-alternative.mdx) guides. Each opens with when to stay or switch and compares four tasks. Kept original URLs, dates of publication and bookmarks. [Evidence and limits](docs/seo/switching-guides-2026-12-24.md) cover forecast eligibility, family costs, ad removal and import limits. Checked the build, site checks, feature tests and keyboard navigation on narrow and desktop screens with and without JavaScript. No deployment or end-to-end app transfers.

[2026-12-24] REVISED LOCALLY. Connected the [free tracker guide’s closing](src/content/blog/best-free-baby-tracker-apps.mdx) to [Divya’s story and Nubo’s design philosophy](/about/#philosophy). A nighttime bottle and a morning question illustrate how processing on the phone protects privacy and avoids per-question AI charges. The closing explains how optional purchases help fund support and updates. No deployment.

[2026-12-24] REVISED LOCALLY. The [free tracker guide](src/content/blog/best-free-baby-tracker-apps.mdx) now closes with the goal of keeping everyday tracking, voice logging, unlimited caregivers and CSV export free forever. No deployment.

[2026-12-24] REVISED LOCALLY. Simplified Nubo nap prediction wording in the free app guide, sleep guide, Huckleberry comparison and their previews. Added the [copy rule](AGENTS.md#copy-rules) for future edits. Keep the starting age and due-date adjustment. No deployment.

[2026-12-24] REVISED LOCALLY. Rewrote the [Huckleberry](src/content/blog/free-huckleberry-alternative.mdx), [Nara Baby](src/content/blog/free-nara-baby-alternative.mdx) and [Baby Tracker by NIGHP](src/content/blog/free-nighp-baby-tracker-alternative.mdx) comparisons around what families can keep doing for $0. Five rows per pair show free and paid access. Added a different question about logged care to each page for the free, private, on-device Ask Nubo beta. [Evidence and limits](docs/seo/switching-guides-2026-12-24.md#what-stays-free-after-trials). No deployment.

[2026-12-24] COMPLETE LOCALLY. Reworked [Nubo’s privacy philosophy](src/content/blog/nubo-privacy-architecture.mdx) at the original address and preserved section bookmarks. Linked from About. Added the [private baby tracker comparison](src/content/blog/best-private-baby-tracker-apps.mdx) for Nubo, Vaava, Pebbi and Miara and linked it from the comparison hub and philosophy article. The [source notes](docs/seo/comparison-guides-2026-12-24.md#privacy-and-retention) distinguish storage, delivery and deletion. Build, site checks, 39 Node tests and desktop and narrow browser checks passed. No deployment.

[2026-12-24] REVISED LOCALLY. Simplified the [privacy comparison](src/content/blog/best-private-baby-tracker-apps.mdx) to show where shared history lives and how two people can share for free. Highlighted Nubo for that combination and retained the Vaava recommendation for local Wi-Fi. Verified the four rows fit without horizontal scrolling down to 320 px. Build, site checks and all 39 Node tests passed.

[2026-12-24] REVISED LOCALLY. Updated the [vaccine tracker article](src/content/blog/vaccine-tracker-immunization-record.mdx), app feature list and FAQ to explain how families can log childhood vaccines used worldwide. Nubo provides a personal history without vaccination schedules. Verified search by name or code and custom names in the iOS and Android apps’ source code. Build, site checks, 39 Node tests and desktop and mobile browser checks passed. No deployment.

[2026-12-25] REVISED LOCALLY. Added Huckleberry to the [private baby tracker comparison](src/content/blog/best-private-baby-tracker-apps.mdx). Compared free sharing, server storage and account deletion with Nubo. [Source notes](docs/seo/comparison-guides-2026-12-24.md#privacy-and-retention) record the limits of the sitter access check.

[2026-12-25] REVISED LOCALLY. Expanded the [private baby tracker comparison](src/content/blog/best-private-baby-tracker-apps.mdx) to 33 questions across five apps. The [comparison data](src/data/privacyComparison.ts) links each app’s sources and distinguishes local logs, encrypted delivery, server storage, caregiver permissions, AI use and deletion.

[2026-12-25] REVISED LOCALLY. Added a [symbol comparison](src/data/privacyOverview.ts) with numbered footnotes above the [detailed privacy comparison](src/content/blog/best-private-baby-tracker-apps.mdx). Removed the question about reading server copies from the 32 remaining topics.

[2026-12-25] REVISED LOCALLY. Introduced Private intelligence on the [privacy page](src/pages/privacy.astro), in the [Nubo Intelligence guide](src/content/blog/nubo-intelligence.mdx) and across the site. Updated the [privacy comparison](src/content/blog/best-private-baby-tracker-apps.mdx) with feature-specific processing examples. Reviewed [Vaava’s privacy policy](https://vaava.app/privacy/), [Miara’s privacy policy](https://getmiara.com/privacy), [Pebbi’s privacy policy](https://pebbi.co/privacy) and [Huckleberry’s offline guide](https://huckleberry.zendesk.com/hc/en-us/articles/4499354970643-Can-I-use-the-app-offline). Vaava’s offline chat availability remains unverified.

[2026-12-25] REVISED LOCALLY. Clarified Alexa transcription, Nubo’s handling of the request and Alexa’s delivery of the reply in the [setup guide](src/pages/alexa.astro), [privacy policy](src/pages/privacy-policy.astro), [voice comparison](src/content/blog/baby-tracker-apps-with-voice-logging.mdx) and related product copy.

[2026-12-26] REVISED LOCALLY. Updated the [allergen journal example](src/content/blog/baby-allergen-introduction-tracker.mdx) to show the food, exposure date, reaction severity and notes in one free entry. Clarified what Allergen SafeStart adds with Plus. Updated the [Sleep Forecasts article](src/content/blog/why-nubo-does-not-predict-your-baby.mdx) to show the wind-down prompt alongside the sleep estimate and explain how logging an early or extra nap changes the forecast.

[2026-12-26] DONE LOCALLY. Added [How to take over baby care with Nubo Care Recap](src/content/blog/care-recap-caregiver-handoff.mdx) and linked it from the features page. Checked the recap periods and automatic opening settings against the iPhone and Android apps. The build and site checks passed.

[2026-12-26] DONE LOCALLY. Added [What is responsive caregiving? How to follow your baby’s cues](src/content/blog/responsive-caregiving.mdx) and linked it from the [feed and diaper timing FAQ](src/pages/faq.astro) and [Nubo’s design philosophy](src/content/blog/designing-a-second-memory-for-tired-parents.mdx). Checked the examples about comfort, feeding and play against the guidance linked in the article.

[2026-12-27] REVISED LOCALLY. Standardized the answer to “Why choose Nubo?” across the [comparison hub](src/pages/compare.astro), Talli, three app pairs, five focused guides and two guides comparing paper, apps and buttons. Added the homepage section, product page taglines, FAQ answer, press materials, app metadata and discovery summaries. Checked Nubo’s public pricing, privacy and US store pages. Competitor review dates are unchanged. Verified the build, site checks, phone and desktop layouts, no-script content and keyboard navigation. Not deployed.

[2026-12-27] REVISED LOCALLY. Added [photo logging](src/data/featureDirectory.ts) for the confirmed iPhone and Android Plus rollout. Updated the comparison matrix, voice and privacy comparisons, pricing, FAQ, Nubo Intelligence and privacy articles, policy and discovery summaries. Matched the in-app notice about OpenAI safety monitoring and checked Huckleberry’s image logging and plan documentation.

[2026-12-27] REVISED LOCALLY. Led photo logging examples with screenshots from daycare apps, distinguished Clipboard from Photos and kept Camera for paper sheets. Updated the feature directory, comparison, FAQ, privacy copy and related articles.

[2026-12-27] REVISED LOCALLY. Updated the [free tracker guide](src/content/blog/best-free-baby-tracker-apps.mdx) with six app recommendations, optional side-by-side views and a family cost comparison for Nubo and Robin Baby. Linked it from the homepage and comparison hub. Revised the free Nubo, shared care, sleep and voice guides and clarified reminders and optional photo logging in the website press kit. Used the website’s confirmed Nubo plans, including the planned photo logging rollout, and reviewed the other apps’ published plans and instructions. No hands-on app tests or marketplace edits.

[2026-12-27] REVISED LOCALLY. Folded family costs into the [six-app comparison](src/content/blog/best-free-baby-tracker-apps.mdx). The main table and selected pairs now cover the same five routines. Updated the shared-care link and kept the previous bookmark working.

[2026-12-27] REVISED LOCALLY. Restored the shared “Why choose Nubo?” introduction in [A08](src/content/blog/best-free-baby-tracker-apps.mdx). Replaced Sofi with Baby Tracker by NIGHP in this guide, added each app’s strongest use case and switched the family routines and funding row to plan names. Used plan names in the related sharing, sleep, voice, privacy and free Nubo guides. Checked NIGHP’s [iPhone](https://www.nighp.com/babytracker/babytracker_faq.html) and [Android](https://nighp.com/babytracker/babytracker_faq_android.html) sync instructions.

[2026-12-27] REVISED LOCALLY. The [free tracker guide](src/content/blog/best-free-baby-tracker-apps.mdx) now leads with ongoing two-parent logging and explains the six-app selection before the shared Nubo introduction. Paired free features with plan limits, clarified shared storage and added a sample two-phone handoff for readers to try. Rechecked [Miara sleep estimates](https://getmiara.com/baby-sleep-predictions), [assistant access](https://getmiara.com/assistants), [Huckleberry sleep plans](https://huckleberrycare.com/pricing), [Robin Baby](https://www.robinbaby.com/free-baby-tracker/), [Pebbi](https://pebbi.co/pricing) and [Baby Tracker by NIGHP](https://play.google.com/store/apps/details?id=com.nighp.babytracker_android). Added all six apps to Article metadata and a dedicated social preview. No hands-on performance tests.

[2026-12-27] REVISED LOCALLY. Clarified in A08 that each caregiver who wants to ask about the log connects their own [AI assistant](https://getmiara.com/assistants). [Sharing the Miara log](https://getmiara.com/shared-baby-tracker) works without an assistant.

[2026-12-27] REVISED LOCALLY. Separated charts from personalized insights and chat from quick lookups. Updated voice and privacy tables to show plan names, added the missing guide citations and improved keyboard navigation in the [free comparison](src/components/editorial/FreePlanMatrix.astro). Added checks for the six guides, the homepage link and app selection across the three table sections. See the [comparison review](docs/seo/comparison-guides-2026-12-24.md#december-27-free-guide-review). No deployment.

[2026-12-27] REVISED LOCALLY. The [Sleep Forecasts copy rule](AGENTS.md#copy-rules) now limits the due-date adjustment to the [Sleep Forecasts article](src/content/blog/why-nubo-does-not-predict-your-baby.mdx). This supersedes the December 24 guidance on where to include that adjustment.

[2026-12-28] REVISED LOCALLY. Updated the free, voice and privacy guides and comparison hub to separate in-app questions, offline answers, routine insights and connected assistants. Checked [Miara’s Insights](https://getmiara.com/privacy), [Miara’s assistant setup](https://getmiara.com/assistants), [Robin Baby’s connectors](https://www.robinbaby.com/connectors/) and [Robin’s ChatGPT plan](https://www.robinbaby.com/chatgpt/). Updated the [Miara strategy](docs/customer-acquisition/miara-strategy.md) with a first-use and repeat-use comparison. No deployment.

[2026-12-28] REVISED LOCALLY. Added role-based data access to the six-app free guide. Checked [Robin Baby’s shared log permissions](https://www.robinbaby.com/terms/) and [Miara’s paper log comparison](https://getmiara.com/compare/robin-baby). No deployment.

[2026-12-28] REVISED LOCALLY. The [free guide](src/content/blog/best-free-baby-tracker-apps.mdx) identifies Nubo as the only one of six apps with verified offline answers about saved logs. Kept offline logging, reports and on-device insights separate from questions.

[2026-12-28] REVISED LOCALLY. Reviewed [external assistant access](docs/seo/comparison-guides-2026-12-24.md#external-assistant-access-december-28) in the free guide. Huckleberry and NIGHP list no official connection. Pebbi lists ChatGPT and Claude as planned.

[2026-12-28] REVISED LOCALLY. Restored the four questions about funding, support, privacy and export in [When is free not free?](src/content/blog/best-free-baby-tracker-apps.mdx#when-is-free-not-free) for the current six apps. Moved feature questions under their own heading. The caregiver comparison stays in the table and dedicated sharing guide. No deployment.

[2026-12-28] REVISED LOCALLY. Shortened the [free guide](src/content/blog/best-free-baby-tracker-apps.mdx) to four main sections. Removed the feature checklist, kept links to the comparison and moved all six apps’ funding details from the table to “When is free not free?” No deployment.

[2026-12-28] REVISED LOCALLY. Expanded [When is free not free?](src/content/blog/best-free-baby-tracker-apps.mdx#when-is-free-not-free) to seven questions covering funding, support, storage, AI provider access, model training, caregiver permissions and taking or deleting records when leaving. No deployment.

[2026-12-28] REVISED LOCALLY. Updated [How we keep everyday tracking free](src/content/blog/best-free-baby-tracker-apps.mdx#how-we-keep-everyday-tracking-free) to answer the seven parent questions through Nubo’s design principles. Checked the founder quote, support response time, optional cloud processing, caregiver controls and deletion wording against the site. No deployment.

[2026-12-28] REVISED LOCALLY. The [free guide](src/content/blog/best-free-baby-tracker-apps.mdx#private-intelligence) opens the Ask Nubo example with questions about changes in sleep and nights with a bath. Clarified what Amazon transcribes and what Nubo stores for Alexa. No deployment.

[2026-12-28] REVISED LOCALLY. Made the first sentence answer the heading across the [free app page](src/pages/free-baby-tracker.astro), blog category examples, selected product and FAQ answers, and the guides to [shared apps](src/content/blog/best-shared-baby-tracker-apps.mdx) and [choosing a tracker for a caregiver](src/content/blog/best-baby-tracker-for-nanny-grandparents.mdx). Updated the editorial review instructions. No deployment.

[2026-12-29] REVISED LOCALLY. Updated the existing [iPhone Live Activities article](src/content/blog/baby-care-at-a-glance-shared-live-activity.mdx) to explain Live Glance. Verified setup labels against the iPhone app. Added a sample afternoon with Grandma’s phone, Alexa and Nubo Remote updating one locked iPhone. Checked playback, keyboard controls, reduced motion and the static example without JavaScript. The isolated build and site checks passed. No deployment.

[2026-12-29] CORRECTED LOCALLY. The [Live Glance demo](src/components/editorial/LiveGlanceDemo.astro) starts with Last feed, Last diaper change and Sleep already running. Each source updates its own activity in place. Clarified the requirement in the article and checked the controls in different orders on mobile and desktop. No deployment.

[2026-12-30] REVISED LOCALLY. The [voice logging guide](src/content/blog/catch-up-baby-logging-after-the-fact.mdx) opens with the iPhone morning demo. The 23-second web edit uses the v4 voiceover and timing from the growth project. Added English captions, links to each moment and an explanation of the two entries for a mixed bottle. Verified the [feature directory](src/data/featureDirectory.ts) event list against the iPhone and Android voice logging code. No deployment.

[2026-12-30] DONE LOCALLY. Added [When baby tracking starts to feel like another chore](src/content/blog/baby-tracking-fatigue.mdx) about dropping optional details and starting again with one note. Kept the page free of product pitches and linked it from [Should I track baby sleep, feeding and diapers?](src/content/blog/why-track-baby-sleep-feeds-diapers.mdx). No deployment.

[2026-12-30] REVISED LOCALLY. Linked the tracking fatigue article from [Resources](src/pages/resources.astro), the first 12 weeks guide and the articles on design, voice logging and feeding averages. Added “When can I stop tracking my baby?” to the [FAQ](src/pages/faq.astro). No deployment.

[2026-12-30] DONE LOCALLY. Added the [daycare pickup walkthrough](src/content/blog/daycare-daily-report.mdx), [twins page and printable log](src/pages/twins.astro) and [export guide and checklist](src/content/blog/export-baby-tracker-data.mdx). The downloadable CSV is a fictional reading example based on both apps’ export formats. Inspected the mobile code and ran focused iOS simulator and Android unit tests. Live photo extraction, fresh exports on released devices and the two-phone twins handoff still need hands-on verification. No deployment.

[2026-12-30] REVISED LOCALLY. Independent simulated parent reviews of the daycare, twins and export pages prompted an unanswered pickup message, both twins’ last bottles, cross-phone handoff steps and a per-child checklist for checking records before erasing a phone. Checked the profile picker, second invitation, CSV sharing and import labels against both mobile codebases. The examples are fictional. No deployment.

[2026-12-30] REVISED LOCALLY. Separated the Ask Nubo (beta) label from free access across the site, comparison tables, articles and generated summaries. No deployment.

[2026-12-30] REVISED LOCALLY. Free app summaries now highlight unlimited caregivers, voice logging and Ask Nubo. Removed language and beta labels from feature copy, comparisons, articles and generated summaries. The pricing table links to the free features and Nubo Remote. No deployment.

[2026-12-31] REVISED LOCALLY. Clarified that Ask Nubo is free and currently available by invitation in app descriptions, comparisons, articles and generated summaries. The interactive examples link to the contact page for parents interested in testing. No deployment.

[2027-01-01] REVISED LOCALLY. Updated the Bluetooth guide, Remote and caregiver pages, Talli comparison, FAQs and generated summaries. Explained how to pair a caregiver’s own phone, check logged times from work and test a handoff. The product owner confirmed that only the first paired phone to connect receives each tap and shares it with other caregivers over the internet. Verified Talli’s Wi-Fi and storage details against its device FAQ. No deployment.

[2027-01-01] DONE LOCALLY. Added “Why does Nubo Baby Tracker ask me to sign in?” and linked it from the homepage, app directory, FAQ, privacy page and related articles. Explained the privacy trade-off, separate caregiver accounts, notification tokens and recovery from a personal backup. Aligned the policy and generated summaries. Checked sign-in and backup requirements against the mobile source and provider guidance. After two simulated reader reviews, clarified which profiles are backed up, how invited caregivers rejoin and what ongoing access includes. No deployment.

[2027-01-01] REVISED LOCALLY. Corrected the Android sign-in disclosures in the FAQ, privacy pages, articles and generated summaries. The updated Android login request omits the Google profile picture link. The product owner confirmed Nubo never stored the Google profile picture on its servers. No deployment.

[2027-01-01] REVISED LOCALLY. Simplified the Google profile picture explanation across the site to describe what happens on the phone during sign-in. No deployment.

[2027-01-01] REVISED LOCALLY. Clarified what Nubo sends at sign-in, which name appears in caregiver invitations, when private pumping requires sign-in and which accounts to use for recovery. Explained the default backup setting in the article and related copy. No deployment.

---

## Summary Tracker

Original IDs, planned lengths and completion dates are retained. See the execution log for subsequent revisions.

| Post | Title | Phase | Tier | Words | Status | Completed |
|------|-------|-------|------|-------|--------|-----------|
| POST-001 | Newborn wake windows guide | 1 | Full | 1,500-1,800 | `DONE` | 2026-03-30 |
| POST-002 | Newborn feeding schedule | 1 | Full | 1,500-1,800 | `DONE` | 2026-03-30 |
| POST-003 | Why track baby | 1 | Full | 1,200-1,500 | `DONE` | 2026-03-30 |
| POST-004 | Sleep regression guide | 1 | Full | 2,000-2,500 | `DONE` | 2026-03-30 |
| POST-005 | Cluster feeding | 1 | Full | 1,300-1,600 | `DONE` | 2026-03-30 |
| POST-006 | Nanny tracking | 1 | Full | 1,200-1,500 | `DONE` | 2026-03-30 |
| POST-007 | Newborn sleep hours | 1 | Medium | 900-1,100 | `DONE` | 2026-03-30 |
| POST-008 | Track breastfeeding | 1 | Full | 1,200-1,500 | `DONE` | 2026-03-30 |
| POST-009 | Physical tracker vs app | 2 | Full | 1,400-1,700 | `DONE` | 2026-03-30 |
| POST-010 | Co-parenting tracking | 2 | Medium | 900-1,100 | `DONE` | 2026-03-30 |
| POST-011 | Baby app privacy | 2 | Full | 1,400-1,700 | `DONE` | 2026-03-30 |
| POST-012 | Eat play sleep | 2 | Full | 1,400-1,600 | `DONE` | 2026-03-30 |
| POST-013 | Pediatrician visit | 2 | Full | 1,200-1,400 | `DONE` | 2026-03-30 |
| POST-014 | Grandparent tracking | 2 | Mini | 600-800 | `DONE` | 2026-03-30 |
| POST-015 | Is newborn eating enough | 2 | Full | 1,300-1,600 | `DONE` | 2026-03-30 |
| POST-016 | Baby shower gifts | 3 | Full | 1,500-1,800 | `DONE` | 2026-03-30 |
| POST-017 | Diaper output | 3* | Mini | 700-900 | `DONE` | 2026-03-30 |
| POST-018 | Return to work handoff | 3 | Medium | 900-1,100 | `DONE` | 2026-03-30 |
| POST-019 | Contact napping | 3 | Mini | 600-800 | `DONE` | 2026-03-30 |
| POST-020 | Baby tracker comparison | 3 | Full | 1,500-1,800 | `SUPERSEDED` | 2026-12-19 |
| POST-021 | Midnight Ember night mode | 4 | Mini | 600-800 | `DONE` | 2026-03-30 |
| POST-022 | Fenton preemie growth charts | 4 | Full | 1,400-1,700 | `DONE` | 2026-03-30 |
| POST-023 | Smart Averages | 4 | Mini | 600-800 | `DONE` | 2026-03-30 |
| POST-024 | Phone Hand mode UX | 4 | Mini | 500-700 | `DONE` | 2026-03-30 |
| POST-025 | Vaccine tracker | 4 | Mini | 600-800 | `DONE` | 2026-03-30 |
| POST-026 | Privacy architecture | 4 | Full | 1,500-1,800 | `DONE` | 2026-03-30 |
| POST-027 | The invisible tracker (ecosystem) | 4 | Full | 1,400-1,700 | `DONE` | 2026-03-30 |
| POST-028 | Allergen introduction tracker | 4 | Full | 1,200-1,500 | `DONE` | 2026-04-02 |
| BONUS | Nubo Bluetooth sync | 4 | Medium | 900-1,100 | `DONE` | 2026-06-01 |
| BONUS | Free Home Screen widgets for iPhone and Android | 4 | Mini | 500-800 | `DONE` | 2026-12-19 |
| BONUS | How Nubo Intelligence helps before you ask | 4 | Mini | 500-800 | `DONE` | 2026-12-19 |
| BONUS | How to stay connected with your baby in the NICU | 4 | Medium | 900-1,100 | `DONE` | 2026-12-20 |
| BONUS | Designing a second memory for tired parents | 4 | Mini | 600-800 | `DONE` | 2026-12-22 |
| BONUS | What is responsive caregiving? How to follow your baby’s cues | 4 | Mini | 500-800 | `DONE` | 2026-12-26 |
| BONUS | Why Nubo doesn’t have an AI chatbot | 4 | Short | 400-450 | `DONE` | 2026-12-22 |
| BONUS | When baby tracking starts to feel like another chore | 4 | Short | 400-450 | `DONE` | 2026-12-30 |
| BONUS | How to log a daycare report without counting a bottle twice | 4 | Mini | 600-800 | `DONE` | 2026-12-30 |
| BONUS | How to keep your baby’s history when you switch apps | 4 | Guide | 800-1,000 | `DONE` | 2026-12-30 |
| BONUS | Why does Nubo Baby Tracker ask me to sign in? | 4 | Mini | 600-800 | `DONE` | 2027-01-01 |
