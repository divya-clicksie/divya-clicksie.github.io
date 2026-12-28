# Competing with Miara when the family pays $0

Internal decision brief for Nubo · December 24, 2026 · AI access reviewed December 28 · US iPhone and Android

**“Can our sitter check the last bottle and log the next one without seeing months of family history?”** For two parents on different phones, that is a reason to choose Nubo even if Miara stays free indefinitely. Both apps offer free shared tracking. Lead with exactly what the next person can see, what they can add and when access ends.

**Keep the current price. Make the first shared shift work entirely on Free.** Nubo already documents the essential controls. Show them before asking families to evaluate Plus. Give a parent who missed several logs a second reason to choose Nubo with a demonstration of offline voice catch-up. Treat the impression that Miara is cluttered as a research question.

## Where we are losing attention

In the [December 23 search-assisted answer sample](../../exports/seo-baseline-2026-12-23/geo-api-answers/), Miara appeared by name in 5 of 25 completed unbranded answers and Nubo in 4. Count visible answer text once per brand per prompt, excluding search results. Miara appeared for ad-free tracking, sharing with a nanny, caregiver permissions, sleep at six months and Huckleberry alternatives (G05, G10, G15, G18, G19). Nubo appeared in G12, G15, G16 and G23. **G10 recommended Miara for a job Nubo also does for $0.** This single run measures discoverability, with no evidence of customers switching.

The [Search Console export](../../exports/seo-baseline-2026-12-23/gsc-web-91-days.zip) for September 22 through December 21 shows 34 clicks from 1,582 impressions for `/caregivers/` across markets, and 11 from 457 for `/compare/`. No reported query contained “Miara”. Sparse and omitted queries limit the inference. Invest in the family decision first. Revisit a branded comparison if direct questions or search impressions recur.

## What a family can choose today

Based on official pages and US listings checked December 24. No hands-on speed, reliability or ease ranking. The [Miara iOS](https://apps.apple.com/us/app/miara-baby-tracker-sleep/id6822446679) and [Android](https://play.google.com/store/apps/details?id=me.presler.miaraos) listings confirm distribution. Its feature pages describe more than the listings do.

| Family priority | Recommendation and boundary |
| --- | --- |
| A tracker with no paid tier | Choose [Miara](https://getmiara.com/free-baby-tracker) if any paid tier rules an app out. It advertises no ads, purchases or subscription. Its promise to update the page if pricing changes gives no date or intention to charge. A family already happy there has little reason to move for routine logging. |
| Two parents and a sitter | Both cost $0 for shared logging. [Miara](https://getmiara.com/shared-baby-tracker) documents unlimited invitations and a read-only Viewer role. For a sitter who must log with limited history, choose [Nubo Temporary Access](https://www.nubotracker.com/caregivers/#temporary-caregiver-access). Share the last 24 hours or only new entries. Access ends automatically. [Miara’s seven-day code expiry](https://getmiara.com/support) describes an unused invitation. Equivalent limits after joining remain unverified. |
| Catch up after a busy morning | [Nubo](https://www.nubotracker.com/app/#voice) documents free English speech processing offline, several events in one request and corrections before save. [Saved transcripts](https://www.nubotracker.com/privacy/) can sync or be backed up. [Miara](https://getmiara.com/voice-baby-tracker) also advertises in-app voice, Siri and undo. Compare the complete task before claiming any advantage in speed. |
| Remember what the pediatrician said | Choose [Miara’s recorder](https://getmiara.com/pediatrician-visit-recorder) if recording with everyone’s agreement is essential. Miara says it deletes audio after producing draft notes for parent review. [Nubo’s free Journal reports](https://www.nubotracker.com/app/#doctor-reports) help a parent show what happened before the visit. They do not capture the conversation. |

## AI availability and accessibility

**“How much formula did we log overnight?”** Show a parent asking inside [Ask Nubo (free beta)](../../src/data/featureDirectory.ts) on iPhone or Android, including a mixed bottle. The phone calculates from saved entries offline without a separate AI account. The [question and answer stay on the phone](../../src/data/productFacts.ts). A shared entry can still sync. Keep [open-ended parenting advice](../../src/content/blog/why-nubo-doesnt-have-an-ai-chatbot.mdx) out of this demonstration.

**When a family already uses an assistant**, [Miara’s free MCP connection](https://getmiara.com/assistants) lets them work in a familiar conversation. Each person who wants chat connects a compatible account, authorizes access within their role and asks online in ChatGPT, Claude or Gemini. The provider’s plan and privacy terms apply. We found no documented chat inside Miara. Free shared tracking, [basic voice entry and Siri](https://getmiara.com/voice-baby-tracker) work without setting up this connection.

**When a parent wants to see a pattern without asking**, credit [Miara’s free, optional Insights](https://getmiara.com/privacy). Parents enable the cards inside Miara. An AI provider writes them using a summary that can include recent notes. Nubo Noticed checks patterns on the phone. Available observations are free on Mondays and accessible all week with Plus. Compare access across the week as well as processing location.

**Use Robin Baby as a cross-check.** [Ask Robin](https://www.robinbaby.com/press/) is an in-app Premium feature. [Robin’s MCP connections](https://www.robinbaby.com/connectors/) are separate. [ChatGPT requires Robin Premium](https://www.robinbaby.com/chatgpt/) after the trial. Confirm other assistants individually. A connector alone tells us nothing about whether a tracker also has in-app questions.

**Measure first use and repeat use separately.** With fictional records, have each caregiver find an overnight total from a fresh install, then repeat after setup and again offline. Record accounts, plan eligibility, permissions, app switches, time and whether the answer matches the log. Also test a family already using a compatible assistant. Report setup barriers separately from answer quality. See the [evidence and limits](../seo/comparison-guides-2026-12-24.md#conversational-ai-about-logged-care).

## First 30 days

### Days 1 to 7 · Product and store owners

1. Verify the US production builds with an iPhone parent, Android parent and sitter outside Preview. Reverse phone roles. Check free CSV export, private pumping and temporary access. The [Apple description](https://apps.apple.com/us/app/baby-tracker-nubo-newborn-log/id1667461158) puts pumping in Plus even though version 3.5.2 says it became free. [Google Play](https://play.google.com/store/apps/details?id=com.clicksie.nuboapp) groups pumping and exports with upgrades. Reconcile both with [current plan facts](../../src/data/productFacts.ts) and observed access. Correct any mismatch at its source.
2. Test the first three store screenshots as one story. “When was the last bottle?” → “Choose what your sitter sees.” → “Their access ends after the shift.” Show actual free screens. Use the same sequence in the first-run sharing flow. Let a solo parent log first and invite later.
3. Explain the business model on [pricing](https://www.nubotracker.com/pricing/). Proposed copy follows.

> You and everyone you invite can keep logging for free. Your Plus Preview ends without a charge. We sell optional tools through Nubo Plus and a separate Nubo Remote for families who like physical buttons.

### Days 8 to 14 · Web and acquisition

Keep the [homepage](https://www.nubotracker.com/) headline. Test a free-only first interaction in the [family demo](../../src/components/FamilyDemo.astro). The current demo includes Plus Live Activities and Colorful mode. Move those to an optional second step. Use the existing [caregiver page](https://www.nubotracker.com/caregivers/) as the next stop.

> **When was her last bottle?** She had 3 oz at 11:50 p.m. After your phones sync, your partner can see it at 12:07 a.m. without waking you. Sharing is free on iPhone and Android.

> **Just helping tonight?** Give the sitter access for the evening. Share the last 24 hours or start with new entries. They can log the next bottle either way.

Use two short real-device clips for the store and parent communities. Show a shift ending in one. In the other, speak a bottle and diaper change offline, correct the amount, save, reconnect and show the other phone. Test both with returning-to-work families. Keep the Remote demonstration separate for grandparents who prefer a button.

### Days 15 to 30 · Research and editorial

- Recruit eight mixed-phone households for a directional test. Alternate app order, use fictional profiles with identical history, disclose the publisher and keep paid previews out of the test. Have each household find a pre-midnight bottle, correct an amount, add two missed events and set up one evening of limited sharing. Check the sitter’s screen after expiry and reconnect. Count unaided completion, mistakes, time and unexpected visibility per task. Record unsupported tasks separately from failed attempts. Stop promotion of any permission claim that fails verification.
- Keep Miara in the [free and shared guides](../../seo-geo-strategy-2026-12-23.md) at `/blog/tracking/best-free-baby-tracker-apps/` and `/blog/caregiver/best-shared-baby-tracker-apps/`. Credit its free plan and recorder. Keep the four-app matrix on `/compare/` scoped to its researched products. Refresh the existing Huckleberry alternative with the verified switching steps. Recheck Miara weekly while promoting these guides.

## Product and revenue decisions

**Build next.** Prioritize the [shift recap](../future-product-roadmap.md) on Free. Show what changed since the parent last checked, the latest sync and a way back to correct each entry. Respect each viewer’s allowed history and exclude private pumping. A missing log stays unknown. The roadmap predates the current temporary access controls and free doctor reports. Verify those before planning duplicate work.

**Prototype visit follow-up.** Add a question list to the existing Journal report, then let the parent type what they heard, choose a follow-up reminder and preview what to share. Test with families after recent checkups. Ask separately whether they needed a record of the conversation itself. Advance recording only if families repeatedly choose another tracker for it despite trying the simpler flow. First evaluate consent, retention, review errors and per-visit processing cost with scripted visits. Defer an assistant connector until families repeatedly ask to use their own assistant. Start with a parent-selected, reviewable copy if demand emerges.

**Keep Plus at the [US Apple annual listing of $39.99](https://apps.apple.com/us/app/baby-tracker-nubo-newborn-log/id1667461158).** One verified active subscription can cover approved caregivers on one baby profile after sync. Show the upgrade when someone wants a reminder to restart with each bottle or wants Alexa logging. Miara also offers reminders and Lock Screen updates, so test willingness to pay for the actual workflow. If families abandon sharing at Preview expiry because they lose the Lock Screen view, test a free basic last-feed view before a price cut. The optional [Remote](https://www.nubotracker.com/device/) offers dedicated buttons and includes Plus on each paired phone that connects at least every 30 days. Model its margin separately.

**Decide after measurement.** Start with a 28-day baseline. Compare store clicks per 100 eligible visits, then separately measure the share of new baby profiles with entries by two caregivers within seven days and the share still sharing in week four. Use permitted aggregate counts where available, otherwise rely on opt-in research. Track net Plus and Remote contribution per new household after variable costs where measurable. Keep web clicks separate from installs. Collect no care details in analytics. Set sample and minimum useful lift from actual volumes before testing. If clicks rise but families stall at invitations, fix setup first. If sharing improves but contribution falls, test upgrade timing before changing the free plan. Rerun the same 25 prompts as a separate visibility check.
