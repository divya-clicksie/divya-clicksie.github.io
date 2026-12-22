# Nubo product roadmap for shared care and the first year

**Decision draft · US market · December 19, 2026**

Based on the three supplied comparisons with Pebbi, nappi and Robin Baby, checked against the proposed Nubo site and the linked product documentation. These are recommendations. No delivery dates or pricing changes are committed.

## Where to invest first

**All three comparisons chose Nubo for newborns. All three chose the other app at six months.** The clearest opportunity is to keep the family that already logs night feeds with Nubo when they start solids, return to work and plan a day around changing naps.

1. **Make basic CSV export free.** All three alternatives include it. On December 22, 2026, Nubo decided to include CSV export in Free on both platforms. Test free routine reminders alongside it.
2. **Ship a shift summary first.** Build on the latest feed, nap and diaper already shown in Quick Actions. Summarize everything since the returning caregiver last checked. Start the access-control work alongside it so a sitter only receives the information they need.
3. **Make first foods the first major investment.** Expand the food journal into a shared history of exposures and observations. Follow with milk inventory and a flexible nap and bedtime plan. All three comparisons identified gaps in food tracking.

Keep free offline voice logging, Quick Log, unlimited caregivers, multiple child profiles and private pumping easy to find. Parents should still be able to log a bottle in the middle of the night without configuring any of the new tools.

## What changes the verdict

| Comparison | Why the other app stood out | What would make Nubo the stronger choice |
| --- | --- | --- |
| [Pebbi](https://pebbi.co/faq) | A sitter can have limited access. A returning parent gets a recap. The family can trace a symptom back to a particular meal. | Combine those capabilities with unlimited free caregivers. Let a fourth caregiver join for one evening, log a bottle and leave without seeing months of history. |
| [nappi](https://www.nappi.app/) | First Bites, food ideas, milk storage, bedtime planning, weekly digests and free basic Wear OS logging cover more of the day. | Help a family plan food and sleep around daycare, share available milk while keeping pump sessions private, and use either parent's watch. |
| [Robin Baby](https://www.robinbaby.com/free-baby-tracker/) | A family can manage stored milk, scan a daycare sheet, ask questions about logs, plan naps and take a summary to a visit. | Turn a photo, typed note or voice update into reviewed entries. Answer questions from the same records and let parents choose what leaves the app. |

## Establish the release baseline first

The original comparisons used older public pages. The [product facts](../src/data/productFacts.ts), [feature directory](../src/data/featureDirectory.ts) and [plan comparison](../src/data/appFeatureComparison.ts) describe a stronger proposed release. Check the native apps before assigning engineering work. Missing documentation leaves a feature unverified.

| Status in the proposed site | What to count |
| --- | --- |
| Already documented | Free cross-phone timers after sync, symptom severity, temperature, vaccine logs, allergen journal, single-activity Daily Rhythm, Monday observations, Journal images, widgets and Nara Baby import. Caregivers can be removed. Eligible families get a one-time 14-day Plus preview that ends automatically. Apple Watch logging is free on compatible Apple devices. |
| Confirm at launch on both platforms | Shared Plus after sync for approved caregivers on the same baby profile, free personalized nap and bedtime predictions from 3 months of age, nursing detail controls and Imprints. Private pumping is free on current iPhone releases and marked for Android launch. |
| Limits that matter | Huckleberry import is confirmed for iPhone and pending on Android. Hiding nursing details changes the display and can still allow records to sync. Care Vault read access covers that vault only. Imprints PDFs are artwork. None of these proves full role restrictions or visit reports. |

### Recalculate the family bill

Use one baby, one iPhone parent, one Android parent and a third caregiver with separate sign-ins. Compare annual US app offers before tax. Check Android checkout separately. The figures below use US Apple listings or advertised US plans.

| App | Can all three log free? | Annual upgrade for this family | Qualification |
| --- | --- | --- | --- |
| [Nubo](https://apps.apple.com/us/app/baby-tracker-nubo-newborn-log/id1667461158) | Yes | $39.99 after shared Plus launches | One verified subscription on the shared profile. Check owner-specific permissions separately. |
| [Pebbi](https://apps.apple.com/us/app/pebbi-newborn-baby-tracker/id6756668942) | No, two free | $19.99 | US Apple also lists $59.99 lifetime. [Web pricing](https://pebbi.co/pricing) differs. Recheck both. |
| [nappi](https://www.nappi.app/) | Yes | From $49.99 | One household subscription. |
| [Robin Baby](https://www.robinbaby.com/) | Yes, three total | $59.99 | Standard new-family price. Check legacy offers separately. |

Once verified, shared Plus puts Nubo $10 below nappi, $20 below Robin and $20 above Pebbi per year. Retire the $119.97 estimate for three separate subscriptions in this scenario. Keep the $89 Remote separate. Its included Plus access depends on each paired phone connecting by Bluetooth at least once every 30 days.

**Keep the annual price for now.** Demonstrate the value of one shared purchase before testing a lifetime offer. A lower price alone would leave the six-month gap open.

## Prioritized backlog

Work down each group in order. The plan column proposes packaging for future work. Each final column gives a concrete release check.

### P0 · Before the next public comparison

| Work | Decision | Evidence needed |
| --- | --- | --- |
| Verify mixed-platform sharing | Test an iPhone purchase, then an Android purchase, with a third caregiver. Check owner-only Messages, removal, expiry and reconnecting after offline edits. | Each eligible phone gains or loses the correct tools after sync. Changing a subscription never expands record visibility. |
| Repair inconsistent claims | Align store descriptions, release notes, pricing, FAQ, app directory and both machine-readable summaries. Resolve Live Activity tiers and Android pumping availability. | A reader can verify cost, tier, platform and limitations from current public sources. Track Android support issues and reviews separately from feature coverage. |
| Make the six-month story visible | The [homepage library](../src/data/homePosts.ts) already has first-food and SafeStart examples outside the [selected lineup](../src/data/homeLineup.json). Surface a real food example alongside sleep and handoffs. | A parent can find the free journal, paid introduction tools and their limits from the homepage. Only show examples supported by the released app. |

### P1 · Free value and caregiver handoffs

| Work | Proposed plan and scope | Ready when |
| --- | --- | --- |
| Data portability | **Free, packaging decided December 22, 2026.** Offer raw CSV export without Plus. Offer migration help and test exports from all three alternatives before adding named imports. | An owner can export after Plus expires. Import previews identify duplicates, skipped rows, time zones, units and child profiles. Exports respect private records. |
| Routine reminders | **Free** basic intervals. **Plus** multiple schedules, shared rules and calendars. Assess demand for a combined nursing and pumping timer. | Logging a feed resets the right reminder after sync. Editing a time or reconnecting never creates a second reminder for the same event. |
| Since you last checked | **Free.** Show recent feeds, diapers, sleep, active timers, unread messages and last sync. Offer 6, 12 and 24 hours or since the last review. | A parent can answer “What happened overnight?” on one screen. In a test with a missed sync, the summary identifies stale data and excludes private pumping. |
| Caregiver roles | **Free** viewer, log-only sitter, full caregiver and expiring invitations. Keep access management with the owner. Consider custom category permissions later. | A sitter can log during a shift without downloading prior history. Check search, recaps, widgets, notifications, exports and cached records after expiry. Explain offline limits. |

### P2 · Make Nubo useful through the first year

| Work | Proposed plan and scope | Ready when |
| --- | --- | --- |
| First foods and observations | **Free** regional and custom foods, portion, texture, exposure count, last tried, untried foods and links from symptoms to breast, bottle or solids feeds. **Plus** SafeStart planning, optional reminders and reviewed meal ideas. | A parent logs yogurt, attaches a later observation and sees both times. An authorized caregiver sees the same history. A link records what the parent observed without assigning a cause or declaring a food safe. |
| Milk inventory | **Free** bags, amounts, storage location, dates, thawing, partial use and corrections. Let the parent share available stock separately from output. **Plus** use-first reminders and estimated days remaining. | A parent privately pumps 4 oz. A caregiver uses 3 oz from shared stock. Both see 1 oz remaining after sync. The caregiver cannot see the pump session. Undo restores the balance once. |
| Flexible day planning | Keep personalized nap and bedtime predictions **free**. First address forecasts after another phone stops a timer. Explore **Plus** whole-day planning with remaining naps and changing nap patterns. | A short nap logged on Android updates the iPhone plan after sync. Explain the estimate, suppress it when history is insufficient and let parents hide it. |
| Weekly and visit summaries | **Free** weekly highlights and basic trends. **Plus** custom periods, monthly check-ins and a printable visit PDF with charts, measurements, feeding, sleep, recorded symptoms, medicines, vaccines and parent questions. | A parent can preview a one-page summary, exclude sensitive fields and trace totals to entries. Missing logs are distinguishable from zero activity. |

### P3 · Expand where families show demand

| Order | Opportunity | First experiment |
| --- | --- | --- |
| 1 | Daycare notes and questions about logs | Start with pasted notes, then test on-device photo extraction. Require review before saving and flag possible duplicates. Answer “When did she last try egg?” with the source entry. Keep answers tied to records. |
| 2 | Android and hands-free access | Review Android reliability and support feedback now. Prototype free Wear OS logging and timers alongside Apple Watch. Verify Siri, shortcuts and Android widget actions before claiming coverage. |
| 3 | Multilingual families and easier invitations | Test Spanish onboarding, caregiver invitations and recaps first. Evaluate voice language support separately. Check demand for older iPhones and iPad layouts. |
| 4 | Deeper planning and personalization | Test heatmaps, custom events, shared appointments and optional pumping or feeding estimates. Prioritize recurring requests over diaper predictions. Offer symptom photos only with explicit sharing controls. |

Defer a separate family album, pregnancy suite, professional workspace, public API and general parenting chatbot. Revisit if families identify one as a reason they switch. Preserve Imprints, growth charts, newborn guidance and the optional Remote as distinctive reasons to stay.

## How to rerun the comparison

Use the unchanged [website comparison prompt](../src/data/comparisonChoices.ts) with custom names **Pebbi**, **nappi** and **Robin Baby**. Run each in a fresh conversation after the updated pages and app releases are public. Verify the app identity against the store links below. Use the same US household and include a fourth caregiver as a separate stress test.

**Aim for a Nubo recommendation in all 12 cells.** Record Nubo, competitor, tie or unclear in each cell and retain the decisive reason. These are the original reports' verdicts. Rerun before scoring the proposed release.

| Original comparison | Newborn | Six months | Value | Shared care |
| --- | --- | --- | --- | --- |
| Pebbi | Nubo | Pebbi | Pebbi for two free or paid, Nubo for three free | Nubo for reach, Pebbi for permissions |
| nappi | Nubo | nappi | Mixed free, nappi for paid household | Tie for everyday care |
| Robin Baby | Nubo | Robin | Nubo free, Robin for paid household | Nubo |

### Review log

Copy these rows for each release and record the versions of both apps on each platform.

| Date and versions | Compared with | Newborn | Six months | Value | Shared care | Evidence and next decision |
| --- | --- | --- | --- | --- | --- | --- |
| Pending | Pebbi | | | | | |
| Pending | nappi | | | | | |
| Pending | Robin Baby | | | | | |

Keep split verdicts visible. A missed existing feature calls for clearer evidence. A real workflow gap goes into the backlog. A pricing loss calls for a separate packaging test.

Pair the comparison with three product measures from consented research or existing aggregate data. Track how often a caregiver can explain the last shift without help, how many mixed-phone households complete a handoff, and how many newborn families still use Nubo at six months. Establish baselines before rollout. A favorable answer alone cannot show that family routines improved.

### Sources to refresh

- **Nubo** · [Release and pricing references](../src/data/destinations.ts), [public summary source](../src/data/discoveryText.ts), [caregiver rules](../src/pages/caregivers.astro), [milk inventory limitation](../src/pages/exclusive-pumping.astro), [Google Play](https://play.google.com/store/apps/details?id=com.clicksie.nuboapp).
- **Pebbi** · [Free and paid features](https://pebbi.co/pricing), [allergen links and recaps](https://pebbi.co/faq), [US Apple listing](https://apps.apple.com/us/app/pebbi-newborn-baby-tracker/id6756668942).
- **nappi** · [Plans, watches, imports and reports](https://www.nappi.app/), [US Apple listing and release notes](https://apps.apple.com/us/app/nappi-baby-tracker/id6758960996).
- **Robin Baby** · [Free plan and upgrades](https://www.robinbaby.com/free-baby-tracker/), [Android and Wear OS](https://www.robinbaby.com/blog/best-baby-tracker-app-android/), [US Apple listing and release notes](https://apps.apple.com/us/app/baby-tracker-robin/id6762530883).
