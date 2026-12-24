# Nubo feature discovery and comparison audit

**22 December 2026 · US English · Decision report**

**Product wording update, December 22:** Current website copy describes free personalized nap and bedtime predictions from 3 months of age, based on the child’s age and recent sleep patterns. Research snapshots cited below reflect the earlier website wording.

**Product policy update, December 23:** Nubo Sleep Forecasts are intended for babies 3 months and older, with no upper age limit. Earlier age eligibility in the dated research tables is historical and superseded. The website now uses the minimum age, and the app rollout is being updated to match.

## Executive findings

Nubo now exposes much more information than it did in the recent discovery audit. The website has an unusually detailed feature directory, a 67-row comparison with Huckleberry, Nara Baby and Baby Tracker by NIGHP, current pricing, an FAQ, and two text discovery endpoints. The next step is to ensure a researcher can extract the same answer from any of those surfaces, using the ordinary language found in competing apps.

Three independent agents researched the six requested competitors in pairs. Each started with general web search, constructed its own comparison from public materials, then checked current sources. They subsequently attempted overlapping multi-app comparisons. A fourth agent ran a fresh, randomly drawn four-app comparison without the previous pair research or repository context. I audited Nubo's website source and directly fetched published pages. The detailed experiments and evidence are attached below. The agents are separate research sessions using web search, rather than a measured sample of consumer ChatGPT accounts or model versions. We can reproduce retrieval failures and identify risks, but cannot estimate how often every ChatGPT user sees them.

**The strongest finding is stale retrieval, demonstrated with actual contradictory results for the very same URL.** An older cached Nubo page still tells a researcher that private pumping costs extra, or that Nubo does not predict naps. The live site says private pumping and eligible nap forecasts are free. Apple store results for the same app ID also vary by URL and crawl date. Adding more features to the current page is helpful, and correcting the older high-ranking descriptions and giving search systems a concise dated product summary are equally important.

The second finding is vocabulary mismatch. Parents and comparison tables ask about voice/AI logging, wake window predictions, shared timers, family sharing, custom logs, charts and reports, lockdown access, postpartum tracking, sleep schedules, medication reminders and data portability. A researcher can miss an equivalent when its official Nubo label is Quick Actions, Sleep Forecasts, Nubo Noticed, Smart Sessions, Care Vault or Daily Rhythm. The feature headings should pair those names with plain-language descriptions and plan information. Keep the product names.

**Recommended order**

1. Correct the store listing descriptions and prominent dated feature summaries, especially free pumping, nap prediction and Apple Watch.
2. Make the existing `/app/` directory and `/compare/` table more explicit with generic labels, standalone facts, clear limitations and stable feature links.
3. Restore a compact, human-readable Free vs Plus feature table near the price choices, and generate a complete short catalog or product fact sheet from the same source as the directory.
4. Research and add Pebbi, nappi and Robin with verified plan and platform evidence. Expand current comparison rows only when the comparison describes a real corresponding action. Keep unknowns visible.
5. Repeat the comparison trials after publication and once indexed sources have had a chance to refresh. Use a predefined error rubric and distinguish omission, contradiction, unsupported equivalence and outdated evidence.

No production changes are part of this report. Product details below describe the current website's release claims, checked against the repo and public pages. They do not represent a new mobile-app acceptance test.

## 1. What we found when searching

### 1.1 The same URL can return two different generations of Nubo

I searched for `Nubo baby tracker free sleep forecasts nap prediction private pumping Apple Watch 2026 site:nubotracker.com`, `Nubo baby tracker app free AI logging sleep predictions Apple Watch app store Google Play`, and `Nubo baby tracker features AI sleep insights caregiver sharing reminders nighttime feeding compare other app`. In a separate group query, I used `Nubo baby tracker vs Huckleberry Nara Baby Pebbi app features sleep tracking voice logging caregiver sharing` and `best baby tracker apps Nubo Robin Nappi Baby Tracker Nighp feature comparison`.

The following are observed mismatches, with direct URLs so the current claims can be checked. Cached content is described as paraphrases. The crawl age is what the research tool displayed, rather than a claim about when Google or OpenAI last crawled the page globally.

| Surface | Search/retrieval result | Direct current evidence | Impact |
|---|---|---|---|
| [Nubo app](https://www.nubotracker.com/app/) | A roughly two-month-old page described pumping as Plus, and omitted recent additions. | Opening the URL today shows the feature directory, free private pumping, Apple Watch logging and eligible Sleep Forecasts. | A normal comparison can give paid/no/unknown for these benefits. |
| [Pricing](https://www.nubotracker.com/pricing/) | Old pricing result included private milk-output tracking among Plus features. | The live page has $0 free core, $8.99 monthly/$39.99 yearly US Plus and $89 Remote, plus shared Plus terms. | Users can overestimate what they must pay. |
| [Sleep article](https://www.nubotracker.com/blog/product/why-nubo-does-not-predict-your-baby/) | Search result retained the old headline and absolute position against predicting sleep. | Direct opening shows revised article on Sleep Forecasts and the difference between a nap estimate and next-feed timing. Original URL still has historical wording. | When forecasting is the subject, the strongest false negative is unusually easy to retrieve. |
| [Huckleberry article](https://www.nubotracker.com/blog/tracking/free-huckleberry-alternative/) and [NIGHP article](https://www.nubotracker.com/blog/tracking/free-nighp-baby-tracker-alternative/) | Agents encountered older article content implying missing forecasts, paid pumping or comparative Watch disadvantages. | Direct HTTP returned the updated articles, which mention forecasts and free Watch; repo MDX was modified Dec 22. | A pair-specific search can prefer a stale comparison over current general product copy. |
| [Nara article](https://www.nubotracker.com/blog/tracking/free-nara-baby-alternative/) | Earlier retrieval described staying with Nara for its Watch experience. | Current live article leads with Nara pregnancy/postpartum journaling as its distinctive benefit. | Misleading comparative advantage from stale content. |
| [Home](https://www.nubotracker.com/) | Search returned the past device-forward homepage. | Current hero leads with app, free sharing, tap and voice. | Nubo can be characterized as hardware-first or reliant on purchase. |
| [Compare](https://www.nubotracker.com/compare/) | Search result described old app/device/paper decision page. | Current page lists 67 distinct comparison features. | Fresh competitor-specific searches may never discover the comprehensive table. |
| [App Store, older title](https://apps.apple.com/us/app/nubo-voice-baby-tracker-log/id1667461158) and [current listing](https://apps.apple.com/us/app/baby-tracker-nubo-newborn-log/id1667461158?platform=ipad) | Older listing described paid private pumping, free Live Activities and iPhone-only support. More recent listing has free Watch and a release note about pumping becoming free, while main marketing copy still conflicts on pumping. | Same Apple app ID. Website gives current Free/Plus boundaries, and v3.5.2 release note explicitly changes pumping. | An official store result can appear to contradict the site and outrank it. |
| [Google Play](https://play.google.com/store/apps/details?id=com.clicksie.nuboapp) | Agent found older description containing paid private pumping. | Website now states private pumping is free on both supported platforms. | Cross-platform comparisons may incorrectly downgrade Android. |
| [Full text discovery](https://www.nubotracker.com/llms-full.txt) | Two agents' web reader could not open it. | Raw HTTPS GET returns 200, text/plain, about 40 KB. | A prompt including the endpoint alone does not ensure a web agent can read it. |

The direct HTTP check also returned status 200 for home, app, pricing, FAQ, compare, both discovery texts and sitemap. Their responses reported a common last-modified time of 22 Dec 2026 at 08:44:56 GMT. Current comparison articles have the same response timestamp. The site's `robots.txt` allows crawling by major search bots including OAI-SearchBot, ChatGPT-User and GPTBot, and the sitemap implementation records modification dates for static routes and articles. This is evidence that the fresh website is accessible and the older answers are a retrieval snapshot problem. It does not establish when an individual search index will refresh. [Robots](https://www.nubotracker.com/robots.txt) · [Sitemap](https://www.nubotracker.com/sitemap-index.xml) · [Summary text](https://www.nubotracker.com/llms.txt)

### 1.2 What could happen as a result

| Finding | Likely answer from stale or shallow evidence | Correct Nubo answer to make easy to retrieve |
|---|---|---|
| Forecasting | Basic tracking only; no sleep prediction | Free personalized nap and bedtime predictions from 3 months of age, based on age and recent sleep patterns |
| Apple Watch | Unsupported or paid | Free logging on paired compatible iPhone and Watch (watchOS 11+) |
| Pumping | Private pumping costs Plus | Free when signed in; pump sessions belong to your account, baby's separately logged bottle can sync |
| AI | Nubo has no AI or just voice logging | On-device English natural language logging, Smart Sessions, editable input assistance, observations, tagging, growth projections and eligible sleep estimates; no conversational chatbot or photo-to-log feature |
| Caregiver sharing | Generic multi-device sync, one household account | Unlimited invited caregivers with separate sign-in, cross-platform shared history/timers, temporary access, one eligible subscription for same profile |
| Free plan | Limited tracking or trial | Free everyday tracking, no ads, unlimited core logging and sharing; optional eligible Plus Preview |
| Plans | All reminders or all insights are paid | Manual reminders Free; activity-triggered reminders Plus. Nubo Noticed available free Mondays and all week with Plus. |
| Export/import | No export or no import | CSV export Plus; supported Nubo, Huckleberry and Nara CSV imports free, with preview. Backup and visual Journal sharing are separate free capabilities. |
| Device | Nubo requires hardware, hardware includes an unconditional lifetime license | Optional separately purchased Bluetooth Remote. Plus included for life of the Remote, renewed per paired phone with connection at least every 30 days. |
| Platform | Android and iOS identical / Siri and Wear OS available | Core available on both; Watch and Live Activities Apple-specific; Siri and Wear OS planned; Alexa with Plus and linked account. |

## 2. Why generic feature names matter

The current `/app/` directory uses 59 article entries including two planned integrations. It contains clear details and a useful searchable layout. The site still presents some compound features in a single heading, and several generic comparison questions have to be inferred from body copy. Some synonyms live only in `data-aliases` or client-side comparison search normalization. Those help a parent using the site search. They are less dependable for an external reader that receives rendered text stripped of HTML attributes or JavaScript.

For example, the row "Nap estimates from sleep logs" is understandable, yet a user asking about sleep prediction, intelligent sleep scheduling or wake-window predictions might look for those exact terms. "Nubo Noticed" is a brand, while "personalized insights" and "trend alerts" are the categories a table may use. The important response is to make both strings appear together in visible, factual prose where they describe the same action. Avoid using competitor trademark names as Nubo feature labels.

The detailed naming proposal in Section 4 combines everyday action, recognized comparison terminology, Nubo product name, plan and any material access condition. A single feature can have several aliases, but an independently meaningful capability deserves its own row where a comparison would legitimately treat it separately.

## 3. Comparison experiment results

### 3.1 Independent pairwise comparisons

Each agent entered neutral questions and developed feature rows from returned public sources before consulting the current comprehensive Nubo directory. The agents then verified competitor claims in dedicated pricing, feature, help or store pages, and marked remaining ambiguities. Their complete query strings, tables and source links are in the appendices.

| Pair | What the competitor makes especially easy to find | Nubo details missed or at risk in early evidence | Main vocabulary to borrow |
|---|---|---|---|
| Nubo vs Pebbi | Two-caregiver free tier; role-based view/log access; recent handoff summaries; feed-linked symptoms; predictions for several care events; free CSV | Free private pump records, unlimited caregivers, forecasts, Smart Sessions, free growth projections, Journal and health logging, distinction between no-account logging and no-account sharing | Access levels, log-only, view-only, temporary access, handoff summary, sleep window prediction, growth projection, linked symptoms, heatmaps, CSV export |
| Nubo vs nappi | Natural-language text/voice/photo Quick Log with a free cap; Lumi AI; SleepSense; Watch/Wear OS/voice assistant integrations, milk stash, weekly digest, album and time-limited analysis | Free on-device multi-event voice, private pumping, eligible free nap estimates, data/privacy boundaries, shareable Journal summary, free import, Nubo Remote | AI logging, AI extraction, smart watch logging, offline voice, analytics period, weekly insights, inventory and expiry, sleep schedule, smart-home integrations |
| Nubo vs Robin Baby | AI input/chat, photo scanning, milk stash, per-side nursing/pumping, free CSV and three people; paid sleep schedule and doctor PDF | Old Nubo search copy reverses free forecasts and pumping; Watch and Home Screen widgets obscured; terminology hides distinct family logins and reports | Milk removal, fridge/freezer inventory, activity extraction, batch logging, running timer Live Activities, last-feed Live Activity, watch logging, doctor summary, ChatGPT connector |
| Nubo vs Huckleberry | SweetSpot predictions, Schedule Creator, professional sleep plans, enhanced reports, multimodal AI and Berry assistant | Search-returned old Nubo comparison expressly denies forecasts and calls pumping paid; Apple Watch tier, real voice scope, free supported CSV imports and Noticed access missed | Nap/bedtime predictions, next sleep time, full-day schedule, sleep coaching, AI voice/text/photo, reports, caregiver account sync |
| Nubo vs Nara Baby | Pregnancy/postpartum, maternal wellness, first foods, recurring reminders, Live Activities, paid family tracking | Apple Watch and pumping changes absent in indexed comparison, platform differences, distinction between chosen reminders and predictions, free Nara migration | Pregnancy tracker, mom health, recurring wake-window reminders, nursing timer, separate caregiver accounts, view/export after trial |
| Nubo vs Baby Tracker by NIGHP | What's Next on-device timing estimates, group sync, Apple Watch/Siri, reports and Data Clone | Early Nubo sources deny next-nap estimate and assign paid pumping, downplay Watch, and miss shared Plus | Personalized timing cues, individual care-event predictions, sync group versus invitations, group subscription, Quick Log, PDF report, backup/restore |

This is why the feature list cannot be organized solely around Nubo's marketing names. Each pairing identifies different granular comparison criteria. A strong product feature catalog supports all of those criteria, whether or not Nubo has a corresponding capability.

### 3.2 Consolidated comparison table

A working cross-app synthesis of the six pair tests. **F** free after trial, **P** paid, **U** unverified, **R** planned, **X** specific function unavailable as documented, **H** separate hardware purchase. Status applies to the described feature on at least one supported platform; split conditions and platform differences are written in the cell. These are December 22 public documentation findings, not product testing or an exhaustive competitor certification. A blank or U cell should not be rendered as a cross.

| Comparison axis | Nubo | Pebbi | nappi | Robin Baby | Huckleberry | Nara Baby | Baby Tracker by NIGHP |
|---|---|---|---|---|---|---|---|
| Core daily logging after preview/trial | F | F | F | F | F | P | F, ads |
| Basic sharing | F | F, 2 | F, cap U | F, 3 total | F, shared login | P | F, sync group |
| Independent sign-in or invites | F individual | F, invite, no shared credentials | F household | F individual | Shared login | P individual | Group credentials |
| Larger family sharing | Unlimited F | P, max 10 | Cap U | Unlimited P | Shared account | Unlimited P | Device/group limit U |
| Temporary sitter access | F, automatic removal at the chosen end time | F, time and role controls | U | U | U | U | U |
| Private pump output | F signed-in separate account | F role-limited, full role can see | U | U | Shared account, separate privacy U | Family shared, private U | U |
| Milk stash / freezer inventory | X running stash | U | F, forecasting P | F, forecasting P | U | U | U |
| Free offline / account-free | F local; sync sign-in | F local and invite-based no email/password | Manual offline U, account required | Manual offline supported in Dec update, tier U; voice online | Offline F, account sharing | U offline independently | F local/group credentials for sync |
| Natural-language voice logging | F English/on-device | U | F 5/mo shared AI log allowance, P unlimited | P | P | P Siri commands; freeform U | Spoken Quick Log iOS 26/Apple Intelligence; tier U |
| AI extraction from photos | X | U | F limited / P | P | P | U | U |
| Conversational AI Q&A | X | No AI per vendor | F limited / P Lumi | P Ask Robin | Premium Berry | U | U |
| Personalized next-nap timing | F 3–18 mo eligible | P | P SleepSense | P; Nov release says 2 mo+, plan page says ~3 mo; grandfathering | P from 2 mo adjusted | U algorithmic; chosen intervals P | P What's Next |
| Full-day sleep schedule builder | X | U | P | P | P | P user-set routine, automatic U | U |
| Next feed/diaper timing prediction | X | P also pump timing | U | U | U | U | P |
| Apple Watch | F paired phone | R | F manual; advanced P | P | P | P | P per FAQ |
| Wear OS | R | R | F manual; advanced P | P manual/voice | U | U | U |
| Home Screen widgets | F | R | F | P | P | P per comparison | F per comparison |
| Lock Screen Live Activities | P iPhone | R widgets; specific Live Activities U | F | F running timer, P last feed | P | P | U plan |
| Siri | R | U | F | P | P | P | P shortcuts per FAQ |
| Alexa | P | U | F | U | U | U | U |
| Physical logging buttons | H | U | U | U | U | U | U |
| Growth projection | F curve estimate | F projection / typical values | U | U | U | U | U |
| Growth standards | F WHO/Fenton; P Z-score | F WHO/adjusted age | Growth F; standard U | F WHO | F growth, WHO per Nubo | P WHO | F WHO, corrected age |
| Personalized insights / trends | F charts and Monday Noticed, P all-week and overlays | F standard; P check-ins | F 14 days trend/90 growth plus digest; P extended | F 14 days, P custom/30 days | F basic, P enhanced | P up to 14 days per FAQ | F charts, other insights U |
| Food/allergen/reaction records | F; P planner | F regional exposure list, linked reactions | F allergen; P recipe tools | F | F | P solids; structured allergens U | F solids/reaction notes; dedicated allergen U |
| CSV import from other trackers | F Nara/Huckleberry | F Nara; others assisted | Multiple sources; tier U | F broad sources | F Nara supported | U | U |
| CSV data export | P | F | F | F | Available, tier U | F, after trial too | U current CSV tier; iOS PDF supported |
| Printable clinician summary PDF | U; visual Journal F and art PDF P are distinct | P | Listed, tier U | P | U | U | PDF supported; tier U |
| Keepsake artwork made from care logs | F eligible PNG; P custom/print PDF | U | Album features, generative art U | Milestone keepsakes, equivalent artwork U | U | U | U |

Core family price context, US where verified. Prices and grandfathered entitlements require rechecking before website publication.

| Product | Free usage and family scope | Paid plan advertised |
|---|---|---|
| Nubo | Unlimited invited caregivers; optional eligible 14-day Plus Preview | $8.99/mo, $39.99/yr; optional $89 Remote with recurring Plus access subject to connection |
| Pebbi | One child and two caregivers/devices; view/log/temporary controls | US App Store lists $2.99/mo, $19.99/yr, $59.99 lifetime; capacity five children and ten caregivers |
| nappi | Core and shared household, some AI uses and trend windows limited | From $4.99/mo, $49.99/yr; one household subscription, check local store |
| Robin Baby | Three people total, seven-day introductory access, manual logging | $9.99/mo, $59.99/yr; one family Premium, unlimited caregivers; earlier households may be grandfathered |
| Huckleberry | Basic logging and reports; account can be shared | US Plus $11.99/mo or $68.99/yr; Premium $14.99/mo or $119.99/yr per current Nubo store audit; web annual equivalent rounded |
| Nara Baby | Seven-day trial, read/export history afterward | Family $9.99/mo or $99.99 lifetime (whole family) |
| Baby Tracker by NIGHP | Core tracking with ads, sync group | Plus $5.99/mo or $49.99/yr US iOS, Group Plus coverage; separate remove-ads purchase listed |

Supporting primary product/plan sources: [Nubo app](https://www.nubotracker.com/app/), [Nubo pricing](https://www.nubotracker.com/pricing/), [Pebbi features](https://pebbi.co/features), [Pebbi US App Store](https://apps.apple.com/us/app/pebbi-newborn-baby-tracker/id6756668942), [nappi](https://nappi.app/), [nappi hands-free](https://www.nappi.app/blog/hands-free-baby-tracking), [Robin free plan](https://www.robinbaby.com/free-baby-tracker/), [Huckleberry pricing](https://huckleberrycare.com/pricing), [Nara FAQ](https://nara.com/pages/nara-baby-app-faqs), [NIGHP US store](https://apps.apple.com/us/app/baby-tracker-newborn-log/id779656557), [NIGHP FAQ](https://www.nighp.com/babytracker/babytracker_faq.html). The appendices supply feature-specific sources and detailed uncertainties.

### 3.3 Overlapping and randomized group comparisons stress retrieval and feature selection

The three separate research sessions also received overlapping sets of competitors, in different orders. The group runs followed their pair runs, so these researchers had previous Nubo evidence in their context. We isolated the first-pass results from that earlier context to reconstruct what a single general search actually supports. This is a useful stress test, although not equivalent to a clean external chat on a randomly selected model or account.

| Products in question order | Exact first-pass neutral query | Observed first-result problem |
|---|---|---|
| Nubo, Robin, Nara Baby, Pebbi | `Compare Nubo, Robin, Nara Baby, and Pebbi baby tracker apps feature comparison table` | More than a dozen competitor-authored roundups and reviews surfaced, with no Nubo feature evidence. A fair first-pass Nubo column would be entirely unknown. A targeted follow-up hit stale Nubo app copy. |
| Huckleberry, Nubo, Pebbi, nappi | `compare Huckleberry Nubo Pebbi Nappi baby tracker apps features free paid newborn sleep feeding voice logging caregiver sync` | Old Nubo Huckleberry article returned first. Current app directory, comparison and FAQ were absent. Likely errors include missed Watch, no forecast, paid pumping and unclear insights/import. |
| Baby Tracker by NIGHP, nappi, Nubo, Huckleberry, Robin | `compare Baby Tracker by Nighp, nappi, Nubo, Huckleberry, Robin baby tracker app features voice logging sleep predictions price caregivers Apple Watch` | Search surfaced competitor roundups but no Nubo snippet with feature information. Targeted official checks filled Nubo column. |

These results show why including Nubo in a query does not guarantee Nubo evidence will reach the answer. It also shows why the same feature can look different when different competitors are present. The four-app grouping with nappi and Pebbi introduces two exact naming collisions.

- **Quick Log.** In Nubo this describes quick tap/preset entry. In nappi and some other apps the same phrase refers to natural-language or image extraction. Use *Quick Log (one-tap preset logging)* and *AI-assisted natural-language voice logging* as separate capabilities. [nappi](https://nappi.app/)
- **Catch-up.** Pebbi's Catch-ups show recently recorded events to a returning caregiver. Nubo's voice catch-up records a missed event retrospectively. Nubo does have a recent-event view in Quick Actions, so call it *last 24 hours / caregiver handoff summary* separately from *retrospective voice logging*. [Pebbi features](https://pebbi.co/features)
- **Watch logging vs voice on a watch.** Manual Apple Watch logging is free in Nubo and nappi. Some competitors sell watch apps; some sell voice on the watch separately. Split platform and input method. [nappi hands-free](https://www.nappi.app/blog/hands-free-baby-tracking) · [Robin free plan](https://www.robinbaby.com/free-baby-tracker/)
- **Privacy, AI, reports and predictions.** Each needs several rows because the broad category hides distinct mechanisms, free allowances and scope. The table above is deliberately explicit about the differences.

**Experiment evidence (complete research notes)**

- [Pebbi and nappi pair tests + Nubo/Robin/Nara/Pebbi group](feature-comparison-evidence-2026-12-22/pebbi-nappi.md)
- [Robin and Huckleberry pair tests + Huckleberry/Nubo/Pebbi/nappi group](feature-comparison-evidence-2026-12-22/robin-huckleberry.md)
- [Nara and NIGHP pair tests + NIGHP/nappi/Nubo/Huckleberry/Robin group](feature-comparison-evidence-2026-12-22/nara-nighp.md)

### 3.4 Fresh randomized group and corrections from newer release evidence

A fourth independent agent started without the repo audit or any pair results. We randomly selected three of the six competitors and put Nubo last. The resulting order was nappi, Robin Baby, Huckleberry, Nubo Baby Tracker.

The exact first search was `Compare nappi Robin Baby Huckleberry Nubo Baby Tracker features free paid baby tracker apps`. Six of the first eight returned organic results were Robin's own comparison/alternative articles. Nubo appeared tenth, as the older Huckleberry comparison, and no first-party Huckleberry result appeared. The initial 17-row table had credible evidence of Nubo's routine logging and hardware, but classified private pumping as paid, and had no reliable Apple Watch, sleep prediction, free import or plan-scope answer. Opening current primary pages resolved those issues. The agent constructed a separate corrected 20-row table and catalogued changed Nubo cells.

This fresh run confirmed the same failure pattern as the earlier agent runs without sharing their knowledge. It also exposed how much the published competitor vocabulary shaped the row selection. The initial table had multiple rows on advanced sleep plans and AI chat from competitor articles, yet lacked Nubo's temporary access, account-free offline voice and free Watch. After research, those became separate comparison rows. [Fresh group experiment, ranked results and both tables](feature-comparison-evidence-2026-12-22/blind-group.md)

Comparison sources need freshness checks for every brand. Robin's current free-plan page still gives around three months as the age for paid sleep predictions, while its v9.0 November changelog states two months. Its v9.5 December update also documents offline manual logging, iPad and custom log types, whereas some earlier help sources omit them. Its December Android article confirms Premium Wear OS tap/voice logging and Android widgets. These details refine the tables above. Retain the individual experiment's original observations and report the conflict with dated evidence. [Robin changelog](https://www.robinbaby.com/whats-new/) · [Robin free plan](https://www.robinbaby.com/free-baby-tracker/) · [Robin Android](https://www.robinbaby.com/blog/best-baby-tracker-app-android/)

Pebbi's UK plan page quoted GBP prices in the group tests. Its US store independently lists $2.99 monthly, $19.99 annual and $59.99 lifetime. The synthesis uses the US prices and retains the original currency in the raw experiments. [Pebbi US store](https://apps.apple.com/us/app/pebbi-newborn-baby-tracker/id6756668942)

Some nappi evidence described offline tracking, while the fresh source checks did not establish the exact current offline behavior. The consolidated matrix therefore leaves manual offline support unverified and explicitly records that nappi requires an account. nappi's cloud AI provider and Nubo's on-device voice feature should remain separate comparison axes. [nappi terms](https://www.nappi.app/terms) · [nappi privacy](https://nappi.app/privacy)

## 4. Proposed feature catalog and comparison vocabulary

Each proposed heading should be short and descriptive enough to stand alone in a search result. The accompanying text supplies exactly what the plan includes. Unless called out below, current release facts support both the iPhone and Android app. Keep the supported platform, plan and limitations associated with their individual capability in HTML, text summaries, and comparison rows. Notes marked **verify** are investigation items before adding a public claim.

### 4.1 Everyday tracking and logging

| Proposed visible heading | Comparison terms to include naturally | Plan and specific claim |
|---|---|---|
| Baby care timeline and event history | activity log, newborn log, daily log, chronological timeline | Free. Feeding, sleep, diaper, medicine, activity and growth records on one baby's timeline. |
| Last feed, nap and diaper change | last event, time since, caregiver catch-up, elapsed time | Free. Quick Actions can answer when it happened and show the recent 24-hour record across midnight, including synced entries. |
| One-tap Quick Log and customizable shortcuts | quick add, quick logging, preset bottle, one-tap tracking | Free. Configurable bottle volume per tap, e.g. 1 oz per tap; taps can add up to one feed. |
| Natural-language voice logging on the phone | AI voice logging, speech-to-log, voice-to-text, batch logging, retrospective logging | Free. Speak in English, include past time and quantity, review structured entries before saving. On-device processing works offline, and saved transcripts can sync. |
| Breastfeeding tracker and nursing timer | nursing duration, left/right breast, side tracking, pause/resume | Free. Start, stop and pause by side, switch sides within a session, track duration. |
| Bottle and formula feeding tracker | expressed breast milk, pumped milk, milk amount, formula, bottle log | Free. Log consumed milk by volume. Keep the baby's intake distinct from the parent's pump output. |
| Suggested bottle amount using past feeds | smart defaults, bottle amount suggestion, feeding amount prediction, AI-assisted entry | Free. Editable suggested volume for the same type of bottle based on previous entries. No estimate of next feeding time. |
| Breast pump tracker by side | breast milk expression, pumping output, pumping timer, per-side volume | Free with sign-in. Track duration and output per side in personal account. |
| Diaper and nappy tracker | wet, dirty, mixed, dry, pee, poop, stool, diaper changes | Free. Include all four supported types and record rash separately in symptoms. |
| Daily routines and activity log | tummy time, baths, walks, play, reading | Free. Give examples of supported activities and associated notes. **Verify** any custom activity definitions or customizable tracking categories before claiming them. |
| Notes, observations and voice notes | text notes, free-text journal, voice memo, automatic tags | Free. Add text or voice observations with on-device suggested note titles and tags. Do not imply audio recording files or automatic transcription sync behavior beyond documented saved records. |
| Smart Sessions for grouped logs | interrupted naps, linked entries, session merging, segmented sleep, grouping events | Free. Related logged events can appear as one session with original entries visible. Applies to any event type. |
| One-handed controls and customizable Quick Actions | left-hand layout, right-hand layout, personalized shortcuts | Free. Set preferred hand and order commonly used activities. |
| Multiple children and twins | sibling tracking, child profiles, concurrent baby timers | Free. Separate timelines, independent active timers. **Verify** any maximum profile count before stating unlimited children. |
| Offline logging with no account | local-first, works without Wi-Fi, account-free logging | Free. Quick Log, voice, and nursing and sleep timers work without account or network. Online sign-in/sync for sharing, sign-in for private pumping. |

### 4.2 Sleep, reminders, and insights

| Proposed visible heading | Comparison terms | Plan and specific claim |
|---|---|---|
| Baby sleep tracker and sleep timers | nap logs, nighttime sleep, manual sleep start/end, duration | Free from birth. Record durations, naps, overnight sleep; use Smart Sessions to retain breaks. |
| Wake window tracking and sleep history | last wake-up, time awake, nap history, sleep duration tracking | Free from birth. Historical wake windows are calculated from recorded sleeps. |
| Personalized nap and bedtime predictions (Sleep Forecasts) | nap prediction, bedtime prediction, next sleep time, sleep forecasting, personalized wake-window estimate, wind-down time | Free from 3 months of age, based on age and recent sleep patterns. Corrected age start for preterm infants. Keep distinct from creating a full daily schedule or an expert sleep plan. |
| Sleep rhythm chart | sleep patterns, sleep visualization, day-by-day sleep timeline | Free single-category Daily Rhythm chart, including sleep. |
| Bedtime sounds and white/pink noise mixer (Sleep Sounds) | soothing sounds, shushing, bedtime audio, sound mixer | Plus. Customize a mix from offered sounds such as pink noise and shush. Verify exact sound library names before listing. |
| Scheduled reminders and notifications | task reminders, medication reminder, fixed-time reminder | Free for user-scheduled date/time reminders. Give a care task example. Confirm whether per-event reminder categories or repeating schedules exist before claiming. |
| Activity-triggered reminders (Auto Reminders) | feed reminder after last feed, relative reminder, elapsed time notification | Plus. User chooses interval; timer resets based on new logged feed. Confirm supported activity types before generalizing. |
| Personalized routine insights (Nubo Noticed) | trend analysis, changes in patterns, activity insights, weekly comparisons | Free on Mondays, Plus any day. Needs sufficient data, comparisons may yield no observation. Avoid implying a chatbot, diagnostic interpretation or predictive feeding schedule. |
| AI-assisted tracking (Nubo Intelligence) | AI features, natural language parsing, logging assistance, on-device intelligence | Free capabilities include voice logging, note titles/tags, Smart Sessions, eligible forecasts, bottle suggestions, growth projections. Describe Noticed access separately. |

Distinct requested functionality should get direct answers. Nubo offers nap and bedtime forecasts, and it does not offer full-day nap schedule generation, personalized professional sleep coaching, next-feed/diaper predictions or a freeform AI parenting chatbot per the current product comparison. These are separate comparison axes. Confirm and date before publishing every confirmed absence. Do not infer a feature is missing because it is unlisted.

### 4.3 Caregivers, privacy and handoffs

| Proposed visible heading | Comparison terms | Plan and specific claim |
|---|---|---|
| Free family sharing with unlimited caregiver invitations | family sync, shared baby log, multi-parent sync, household sharing, nanny/grandparent access | Free. Each approved caregiver has their own sign-in across iPhone and Android. |
| Separate caregiver accounts | individual logins, invite-based sharing, no shared password, caregiver management | Free. Each approved person can participate using their own account. |
| Shared cross-device timers | timer synchronization, start/stop from different phones, cross-platform sync | Free. After sync, e.g. a grandparent on Android can stop the parent’s iPhone nap timer. |
| Temporary caregiver access | expiring invitations, babysitter access, time-limited guest access | Free. Choose how long and whether to include recent logs. When time is up, Nubo automatically removes the caregiver’s access. |
| Caregiver permissions and removing access | access control, visibility management, revoke caregiver, shared record editing | Free. Approved caregivers can add/edit/delete shared entries, owner removes access online. Previously saved copies can remain. Distinguish visibility from actual data transfer. |
| Private pumping records | personal pumping data, pumping privacy, individual caregiver privacy | Free with account. Session output and duration private; separately logged baby's bottle shared. |
| Nursing side visibility controls | hidden nursing details, breastfeeding privacy, per-caregiver access | Free. Owner can hide time per side for feeds logged by others; total remains visible, full record can still sync. |
| Caregiver messages and handoff notes | in-app family messaging, shift notes, daily handoff | Receiving free; everyone on profile can send when owner has Plus. Messages are profile-wide and expire after seven days. Do not call this private 1:1 messaging. |
| Care instructions and emergency contacts (Care Vault) | baby care plan, sitter instructions, emergency details, medical reference information | Mixed. Signed-out owner can use locally. Signed-in owner needs Plus to edit/share, invited viewers read-only by permission. Retain access conditions. |
| One family subscription (Shared Nubo Plus) | shared paid plan, parent/caregiver subscription sharing, family billing | Plus. Verified active subscriber grants Plus to approved caregivers on same baby profile after sync. Billing is managed by the purchaser. Distinguish from Apple Family Sharing. |
| Local records and encrypted caregiver sharing | data privacy, on-device records, encrypted synchronization, no ads | Free. No account for local core logging; encrypted activity data sent to approved caregivers when sharing. Saved transcripts may sync. Avoid claiming every app operation stays on-device. |
| No ads or data sales | ad-free, data monetization, privacy-first | Free and paid. Use existing privacy-policy-supported language. |

### 4.4 First foods, health, growth, development

| Proposed visible heading | Comparison terms | Plan and specific claim |
|---|---|---|
| Solid foods and allergen journal | solid food tracking, first foods, food diary, allergy/reaction observations | Free. Log foods tried and observations; distinguish from clinical allergy guidance. **Verify** detailed food/reaction fields, food database, food-linked symptom references and charts. |
| Allergen introduction planner (SafeStart) | first-food plan, food introduction schedule, introduction intervals | Plus. Organize introductions and time between foods. Avoid implying clinical guidance. |
| Medication log | medicines, dose, last dose, administration time | Free. Name, dose, time; shared entries after sync. |
| Temperature and fever log | thermometer, °F/°C, temperature history | Free. Manual readings with recorded times. |
| Symptom tracker and severity | illness log, symptom diary, diaper rash, severity | Free. Caregiver-recorded symptoms and perceived severity; can add temperature. |
| Vaccine and immunization record | vaccinations, shots, immunization history | Free. Names and dates; personal record, no clinic update. |
| Growth tracker | weight, height/length, head circumference, measurements | Free. Record and compare measurements. |
| WHO growth percentile charts | growth curves, percentiles, growth chart | Free. Make the reference standard discoverable. |
| Fenton preterm growth percentile charts | premature baby growth, preemie charts, adjusted-age growth reference | Free. Document supported age and chart range if verified. |
| Growth projections from last measurement | estimated weight/length/head circumference, growth forecast | Free. Projection follows last known growth curve, not a measured value. |
| Advanced growth metrics | weight-for-length, Z-scores | Plus when available for child age and measurements. |
| Developmental milestone tracker | firsts, development checklist, motor/language/social/cognitive development | Free. Dated milestones and CDC-derived checklists from two months to five years; no clinical screening claim. |
| Age-based newborn articles (What To Expect) | baby development information, newborn guidance, age-specific educational articles | Free. Birth through day 90 for qualifying profiles with birth date and gestation at least 37 weeks. Different from continuous personalized coaching. |

### 4.5 Charts, reports, keepsakes and data portability

| Proposed visible heading | Comparison terms | Plan and specific claim |
|---|---|---|
| Daily and weekly charts, totals and averages | statistics, trends, analytics, daily summary, reports | Free. Compare recorded totals and averages; missing days excluded from the documented averaging case. **Verify** each additional time range and chart filter before claiming. |
| Visual Journal summaries and sharing | care report, daily/weekly visual summary, pediatrician summary, shareable image | Free. Choose a week and save/share a picture. This is different from exporting CSV or a clinical report. |
| Single-activity Daily Rhythm chart | 24-hour rhythm, time-of-day chart, activity graph | Free. Compare one type of event across days. |
| Multi-activity Daily Rhythm chart | combined timeline, overlay feeding and sleep, cross-category patterns | Plus. Overlay multiple event types on one chart. |
| Keepsake art made from baby logs (Nubo Imprints) | baby memorabilia, personalized artwork, baby milestone keepsakes | Free latest eligible original PNG for a completed qualifying period. Show examples and eligibility. |
| Customized keepsake art and print-ready PDF (Nubo Imprints) | artwork export, customizable dates, downloadable print | Plus. Supported designs, custom dates, print-ready PDF. Different from a clinical/data PDF export. |
| Encrypted backup to your own cloud | iCloud backup, Google Drive backup, backup and restore, local-first backup | Free. Sign in and connect. Profile owner can back up and restore with matching account. Separate from sync. |
| Import from Huckleberry | transfer logs, migration, Huckleberry CSV import | Free. Preview supported entries on both phones before confirming. |
| Import from Nara Baby | switch from Nara, transfer history, Nara CSV import | Free. Preview supported entries; sign in for private pumping. |
| Import Nubo CSV | restore/move supported data, CSV import | Free. Choose owned profile, inspect duplicates before confirming. |
| Export baby tracking data as CSV | spreadsheet export, data export, download logs, portable records | Plus. Explicit difference from free backup and Journal sharing. No claim of PDF data export. |

### 4.6 Devices and display

| Proposed visible heading | Comparison terms | Plan and specific claim |
|---|---|---|
| Apple Watch baby tracker and logging | smartwatch, watchOS, wrist tracking | Free, compatible watchOS 11+ paired with iOS 18+ iPhone. No Android Watch claim. |
| Home Screen widgets | glanceable logs, baby tracker widget | Free on both, available options depend on phone. **Verify** supported widget interactions and sizes before advertising interactive widget logging. |
| iPhone Lock Screen Live Activities | lock screen timers, Live Activities, real-time caregiver updates | Plus on compatible iPhone. Active/recent care, updates after sync. **Verify** Dynamic Island display separately. |
| Dark mode | night mode, nighttime interface | Free. |
| Scheduled red night mode (Midnight Ember) | red light mode, night feed display, automatic theme schedule | Plus. Scheduled in-app red theme. |
| Color-coded event display | activity colors, color themes, visual tracking | Plus Colorful mode. Free dark mode separate. |
| Alexa voice commands, logging and queries | Amazon Alexa skill, hands-free smart speaker | Plus with linked account and internet. Alexa processing differs from on-device speech. |
| Nubo Remote Bluetooth button tracker | optional hardware, screen-free baby tracker, one-tap physical device | Separate $89 US Amazon offer checked Dec 22. Records events offline on hardware, syncs with paired nearby phone over Bluetooth. Plus included for life of Remote, phone connects at least every 30 days. |
| Siri voice assistant and Wear OS logging | Siri Shortcuts, Android watch | Planned/availability not verified in current release. Keep explicit future label. |

### 4.7 Additional comparison checks before claiming support

A thorough feature table also tests features that competitors bring to the conversation. Confirm current mobile behavior with matching release documentation before adding a yes or no. These are discovery questions, separate from the supported catalog above.

- Log editing, deleted-entry recovery, attribution (who logged it), time-zone support and cross-midnight entry behavior.
- Visibility roles beyond documented nursing, personal pumping and temporary access, such as read-only or log-only caregivers and per-category editing.
- Custom routine categories, customizable chart ranges, pinned/custom timers, concurrent timers within a child, feed-specific reminders, notifications when a caregiver updates, logging from notifications and shortcuts, multiple languages.
- Food libraries and allergen suggestion lists, linked reactions, diapers with photos or stool scales, milk stash/freezer inventory, bottle preparation timers and milk expiry.
- Pregnancy, maternal health/postpartum tracking, parent mood or recovery records, medication-specific schedules, speech languages, text-to-structured logging distinct from notes, photo/PDF-to-structured logging, photos attached to entries.
- PDF reports of data, web dashboard, iPad/tablet support and native layout, Wear OS, Siri, Dynamic Island, Android ongoing notifications, third-party health integrations, wearable logging without a phone connection.

These checks make comparisons fair. A confirmed unsupported feature can be retained in `/compare/` with a precise label. For features with no public evidence, use Unverified until checked; an omitted feature may reflect documentation gaps.

## 5. Implementation recommendations

### P0. Fix source contradictions and put a dated answer where people look first

**Store listings.** Update US and other relevant localized App Store and Google Play descriptions to match the verified release. Confirm the current mobile versions and distribution on both stores. Write the present entitlement in the main description, close to the associated feature, including pumping, forecasts, Watch, widget/Live Activity distinction, Nubo Noticed and shared Plus. A What's New release note is valuable for explaining changes, but should not be the only place that says a feature has moved to Free. The store is often the first vendor-controlled result for these searches.

Suggested opening for the store description, following platform verification:

> Track breastfeeding, bottles, naps, diapers, pumping, medicine, growth and milestones with Nubo Baby Tracker. Log by tap or natural-language English voice on your phone, including offline. Invite unlimited caregivers for free, each with their own account. Private pumping is free when signed in. Sleep Forecasts offer free personalized nap and bedtime predictions from 3 months of age, based on the baby’s age and recent sleep patterns. On iPhone, Apple Watch logging is free with a compatible paired Watch.

Follow with readable Free and Plus groups using the same names as the feature directory. Clarify that the US App Store IAP label may say Premium, while the product is Nubo Plus. Platform-specific descriptions should state Apple/Android differences explicitly. Add the verified effective version/date when updating factual transitions. Preserve the difference between on-device speech recognition and subsequently synced saved transcripts.

**Current feature summary.** On `/app/`, introduce a compact answer under the existing headline before the search form. Add a visible reviewed date specific to the feature facts. A date in the sitemap alone does not help when a model reads an isolated paragraph. Repeat a very short version in the homepage's product structured data and store listing, and link to the full directory for details. The FAQ should carry the same terms in questions that resemble searches.

Suggested `/app/` lead and high-value answers (can be rendered as a compact stack, not another long marketing hero):

> Nubo Baby Tracker is a free baby tracker for iPhone and Android. Log feeds, sleep, diapers, pumping, solids, medicine, symptoms, growth and other daily care. Invite unlimited caregivers using separate sign-ins. Track on one phone without an account or internet connection.
>
> **Free sleep predictions.** Sleep Forecasts offer personalized nap and bedtime predictions from 3 months of age, based on the baby’s age and recent sleep patterns. [How forecasts work.](/blog/product/why-nubo-does-not-predict-your-baby/)
>
> **Free voice and Watch logging.** Speak in English to add or catch up on events, even offline. Apple Watch logging is free with a compatible paired iPhone. Home Screen widgets are free. iPhone Lock Screen Live Activities require Plus.
>
> **Free private pumping and family sharing.** Sign in to track pumping privately by side, invite caregivers and sync their shared baby log when connected. Temporary caregiver access is free.
>
> **Free and Plus.** Free tools also include manual reminders, growth charts, basic reports, supported CSV imports and personal cloud backups. Plus adds Auto Reminders, CSV export, all-week Nubo Noticed, advanced views, iPhone Live Activities and Alexa, with one verified subscription covering approved caregivers on the same profile. Nubo Remote is optional.

Use CMS-generated dates tied to reviewed feature changes, and links with valid anchors. Keep all essential text in HTML. On smaller screens, the intro can be a compact list with direct links to existing topics, so store links and the feature search remain close to the top.

**Legacy articles.** Do preserve indexed comparison URLs, including the historical sleep article URL. Its live title has already been revised. Place a concise current availability line near the opening of the sleep article and pair comparisons where the old wording previously denied sleep forecasting or charged for pumping. If changing its slug later, preserve a true redirect/canonical migration; no immediate slug change is required because the direct URL is already corrected. The priority is consistent source text and honest review dates. The public response and sitemap already signal recent changes, so request recrawl only for substantively updated pages through verified search console access when available. No mechanism can guarantee a model updates its cache on a particular schedule.

### P1. Make the current directory a single source for explicit capability facts

There is already a useful internal release ledger. Extend it and reuse existing components before adding pages. The public name should be an ordinary phrase alongside Nubo branding, and the page should give each separate answer a stable link.

| Existing implementation | Finding | Specific change |
|---|---|---|
| [`src/data/productFacts.ts`](../../src/data/productFacts.ts) | Typed ledger with plan, platform verification, details and caveats. Some distinct functions reside in one capability, like growth projections and editable bottle suggestions inside `intelligenceFeatures`. | Give independently comparable capabilities their own stable records, review date and public source link. Include explicit alias/name, supported platforms, access rules and material eligibility in each. Reuse verified data for all publishing surfaces. Keep internal evidence/private paths server-side. |
| [`src/data/featureDirectory.ts`](../../src/data/featureDirectory.ts) | Detailed 59-entry directory; mixed features have split benefits. Some entries have no anchor, and generic search aliases are mostly invisible. | Make generic wording part of `title` or a short human-readable first sentence. Add stable IDs e.g. `sleep-forecasts`, `shared-timers`, `nubo-noticed`, `growth-projections`, `home-screen-widgets`, `huckleberry-import`, `nara-import`. Keep existing anchors. Preserve local search aliases for variations and spelling. |
| [`src/pages/app.astro`](../../src/pages/app.astro) | Static HTML cards, headings, plan badges and filters. Combined intelligence bullet list makes several capabilities subordinate to a broader heading. | Put priority facts before filters, and give bottle suggestions, note tagging, growth projections, AI voice and Smart Sessions individually discoverable labels. Make heading/plan availability clear in accessible text extraction. |
| [`src/data/appFeatureComparison.ts`](../../src/data/appFeatureComparison.ts) and [`src/components/AppFeatureComparison.astro`](../../src/components/AppFeatureComparison.astro) | Useful Free/Plus rows and a component already exist. The present pricing page no longer mounts the component; its `#compare-plans` ID currently labels a cost-over-years table. The full text file still calls it a feature comparison. | Reuse a static plan table with correctly named link and unique anchor, e.g. `#free-vs-plus`. Keep the cost table anchor for existing links. Cover the key capabilities in Section 4; distinguish included / limited / requires Plus with short text. Include explicit manual/auto reminder, Monday/all-week insights, private pumping, Sleep Forecasts, widgets/Live Activities and shared Plus. |
| [`src/data/featureMatrix.ts`](../../src/data/featureMatrix.ts) | 67 comparison rows are a strong start but some labels are narrow, ambiguous or flattened to Paid. Matrix only has Free/Paid/Unavailable statuses for Nubo. | Split limited free and all-week insights into two rows or introduce a Mixed/limited status. Use separate rows for messages read/send, Care Vault read/edit/local use, free single-event rhythm and paid overlay, watch vs widgets, no-account/local vs sync and shared subscription. Add row titles with common verbs and nouns. |
| [`src/components/FeatureMatrix.astro`](../../src/components/FeatureMatrix.astro) | Semantic table and accessible text per cell. One visible dash combines verified unavailable and unlisted while accessible text distinguishes them. Row-specific aliases are hard-coded in client search. | Render Free, Paid, Limited, Unverified, Unlisted and Unavailable as unambiguous visible labels or distinctly keyed accessible symbols. Share aliases with the catalog. Avoid binary checks that equate superficially similar functions across apps. Provide current row-specific notes and links for tier conditions. |
| [`src/data/appSchema.ts`](../../src/data/appSchema.ts) | `MobileApplication.featureList` includes many core details but not all discovered capabilities and plan boundaries. | Generate accurate representative feature strings from the same catalog used for static HTML. Include price and platform limits where schema fields permit, link to real feature pages. Don't rely on structured data as the only viewable description. |
| [`src/data/discoveryText.ts`](../../src/data/discoveryText.ts) | Current `/llms.txt` and `/llms-full.txt` generated from multiple ledgers. Summary is good, comprehensive text can fail a web reader, and some details rely on prose separate from plan comparison. | Add a dated concise table near the start of the summary text or a small product-only facts endpoint, backed by the same records. Keep `/llms-full.txt` for deep documentation and avoid requiring it for any essential answer. Verify public GET and reader access. |
| [`src/pages/faq.astro`](../../src/pages/faq.astro) | Current well-indexed FAQ answers basic tracking, Watch, account and forecast questions. | Add or sharpen high-value question headings with explicit generic terms and short conditional answers. Include free private pumping, free vs Plus reminders, nap prediction vs full schedule, voice vs Siri vs Alexa, migration, insights Monday and CSV export. |

**Examples of high-value comparison row fixes on today's site**

| Current label / display | Proposed label / entitlement |
|---|---|
| `Personalized Insights` → Paid | `Personalized trend insights (Nubo Noticed) on Mondays` → Free; `Personalized trend insights all week` → Plus |
| `In-app Private Messaging` → Paid | `Read caregiver handoff messages` → Free; `Send caregiver messages` → Plus when profile owner has Plus (messages are profile-wide) |
| `Emergency Details` → Paid | `Read shared care instructions and emergency contacts` → Free for permitted viewers; `Edit/share Care Vault (signed-in owner)` → Plus; local unsigned owner access explained |
| `Nap estimates from sleep logs` → Free | `Personalized nap and bedtime predictions (Sleep Forecasts)` → Free from 3 months of age; separate `Full-day nap schedule builder` and `Expert sleep plan` |
| `Bottle amount prediction` → Free | `Editable bottle amount suggestions from recent feeds` → Free; add `Predict the next feed time` → Unavailable and `Activity-triggered feed reminder` → Plus |
| `Voice logging` → Free | `Natural-language voice-to-structured logs` → Free; add `Works offline / on-device speech processing` → Free; separate Siri, Alexa, voice on Watch, text extraction and photo extraction |
| `Private nursing` → Free | `Hide nursing time per side from selected caregivers` → Free (total still visible, record can still sync) |
| `Physical tracker with buttons` → Paid | `Optional Bluetooth logging buttons (Nubo Remote)` → Separate purchase; avoid equating hardware with software subscription |
| `Lifetime` → `$89 (with Remote)` | `One-time purchase / lifetime offer` → `$89 Nubo Remote, conditional recurring Plus on each syncing phone`; clearly separate ordinary lifetime software subscription |
| `Shared baby log` → Free | Preserve core row; add `Independent caregiver logins`, `Unlimited free invites`, `Shared timers`, `One shared paid subscription` and `Timed babysitter access` separately |
| `Daily activity charts` → Free | `Daily totals and averages` → Free; `One-event Daily Rhythm chart` → Free; `Overlay multiple events` → Plus; `Weekly shareable Journal image` → Free |
| `Artwork from baby logs` → Free | `Keep latest eligible original PNG` → Free; `Custom periods and print-ready artwork PDFs` → Plus. Do not compare these as generic medical PDF export. |

**Data shape recommendation** (illustrative using existing TypeScript conventions, not an implementation). The durable record should describe the granular action, name variants, relevant OS and plan conditions, source and review date. Example for forecasts:

```ts
{
  id: 'sleep-forecasts',
  name: 'Personalized nap and bedtime predictions (Sleep Forecasts)',
  aliases: ['nap prediction', 'bedtime prediction', 'sleep forecast', 'wind-down estimate'],
  platforms: ['ios', 'android'],
  access: 'Free',
  detail: 'Estimates the next nap or bedtime and when to wind down based on age and recent sleep patterns.',
  conditions: 'From 3 months of age; for babies born early, three months after due date.',
  publicSource: '/app/#sleep-forecasts',
  detailSource: '/blog/product/why-nubo-does-not-predict-your-baby/',
  reviewed: '2026-12-22',
}
```

This fits the existing ledger concept. Keep status values for planned/unconfirmed/unsupported features in product facts. Features that share implementation can have a single underlying capability with separate labeled plan or action rows. Avoid copying the whole ledger into unrelated pages or weakening release gating in order to expose it to crawlers.

### P1. Expand competitor coverage and fix comparison discoverability

Pebbi, nappi and Robin were missing from the on-site four-app matrix and are frequently present in competing roundup pages. Add their precise identities to the comparison picker. The repo currently has seven presets and custom input. Confirm identity with verified store URLs before adding three more presets. In particular distinguish nappi from Napper, Pebbi from unrelated trackers, and NIGHP from similarly named Baby Tracker apps.

- **Pebbi** – [pebbi.co](https://pebbi.co/), Apple ID 6756668942, Android `com.pebbi.android`.
- **nappi** – [nappi.app](https://www.nappi.app/), Apple ID 6758960996, Android `com.getnappi.app`.
- **Robin Baby** – [robinbaby.com](https://www.robinbaby.com/), Apple ID 6762530883, Android `com.robinbaby`.

Add a sourced, dated 7-app data set if maintaining it is feasible. On small screens, allow choosing which 2–4 apps to compare while retaining a crawlable static table or readable grouped sections for all seven. Keep the existing four-app URL and comparison articles. In the new pair write-ups give concrete matching tasks: a sitter joining with less than full visibility (Pebbi); missed event(s) via free natural language logging vs AI allowance and integrations (nappi); pumping privacy vs stash, forecasts vs full schedules, and caregiver capacity (Robin). A useful reason to stay with each product and a clear switching path matter more than manufacturing gaps. Link to competitor primary plan pages, show geography, tier, eligibility, review date and uncertainty. Follow repository copy rules and blog quality gates when authoring any MDX.

The current comparison code already has typed competitor source records. Extend those records with evidence for broad matrix entries so independent research can check platform and access per row. Existing `row()` takes statuses for the three competitors, which is manageable for four columns but becomes error-prone when seven apps have mixed features or ambiguous documentation. An app-keyed cell map with status, source, verified plan/platform and note is easier to check than seven positional arguments. Avoid filling missing competitors with inferred Unavailable.

### P2. Improve the published fact sheet and search query path

Competitor sites expose crisp public plan tables and sometimes short fact sheets for press or independent reviewers. Existing Nubo `/llms.txt` is a good start and can serve the same role for machines, but a compact HTML snapshot is also needed. That can be the top section of `/app/` plus the plan table. A separate `/features/` duplicate would be unnecessary unless there is a clear product reason and canonical URL design. An optional short text product-only snapshot generated from the same catalog would be easy for agents/PDF readers to retrieve and cite; it's more valuable than adding a large volume of generic text.

For the existing Compare with ChatGPT feature (`src/data/comparisonChoices.ts`), link to the authoritative `/app/`, `/pricing/`, `/faq/`, and `/compare/` as well as the text endpoint. Ask the researcher to open current pages, search independently by each official product identity, prefer verified current published plan docs to snippets or comparison blogs, cite both sides, and enumerate the peer apps' distinctive capabilities even if Nubo lacks them. Explicitly ask for current Free vs Plus tiers and iOS vs Android, a row for personalized nap and bedtime predictions separate from full schedule, and distinct rows for voice vs Siri/Alexa, individual permissions, export/import and forecast eligibility. Preserve a clear neutral comparison that can give another app credit. Example addition to the existing prompt:

> Check Nubo's current official feature directory at https://www.nubotracker.com/app/ and FAQ at https://www.nubotracker.com/faq/ directly, as well as its pricing and store release notes. Apply the same procedure to the other products. If a result snippet or archived description conflicts with the opened current page, note the dates and explain the conflict. Separate core tracking, wake-window history, nap and bedtime forecasts, full-day schedules, feeding-time estimates, user-configured reminders, and professional coaching. Check voice, watch, widgets, and caregiver sharing as separately priced/limited functions. For unknown feature availability, say unverified.

This improves the prompts launched from our own site. It does not improve evidence returned to someone who independently opens ChatGPT and simply asks for a comparison. That requires the catalog and independent search discovery work above.

## 6. Measurement plan

Repeat the trials as a documented regression suite after any implementation. Use the same neutral prompts as the appendices, with fresh chats and no Nubo-supplied product facts, and repeat with an explicit primary-source inventory prompt (the improved Compare with ChatGPT version). Run each prompt at least three times per checkpoint if time permits. Include two-, three-, four-, and five-app combinations and randomize app order. Capture the returned search sources where accessible, exact output, query/date/model/tool and whether the source was live or a cached snapshot. Do not treat an isolated good answer as proof of indexing or pretraining.

Use a predefined matrix of facts rather than judging whether Nubo wins. Score each included cell for correct availability, tier, platform, eligibility and temporal status. Also measure how many expected features never appeared. Here is the first suggested truth set for quality checks, based on the current release ledger and public pages.

| Test fact | Expected current answer |
|---|---|
| Daily logging after trial | Free and ad-free, optional Plus and hardware |
| Free caregivers | Unlimited; separate logins required to share |
| Timer sharing | Start and stop across approved devices after sync |
| Temporary access | Free. Access ends automatically when time is up. |
| Private pumping | Free sign-in, separate from baby bottle |
| Nursing privacy | Free side-detail visibility, total remains and underlying logs can sync |
| Account-free offline mode | Free for local basic logging, voice and timers; sync online |
| Voice | Free on-device English natural-language entry, review before save |
| Apple Watch | Free with compatible paired iPhone |
| Home Screen widgets | Free, phone-dependent |
| Live Activities | Plus, compatible iPhone |
| Nap and bedtime predictions | Free Sleep Forecasts from 3 months of age |
| Full day schedule / expert plan | No per current comparison |
| Predict next feeding time | No; chosen interval reminder instead |
| Editable bottle amount suggestions | Free, based on same-kind recent feeds |
| Manual reminder / Auto Reminder | Free fixed-time / Plus log-based interval |
| Nubo Noticed | Free Mondays / Plus any day, when enough records |
| WHO/Fenton charts / Z-scores | Free charts / Plus advanced metrics |
| Imprints | Free latest eligible original / Plus customization and art PDF |
| CSV migration / export | Free supported Nara/Huckleberry/Nubo import / Plus CSV export |
| Cloud backup | Free own-cloud; sign-in and network required, not the same as sync |
| Family Plus | One verified active subscription covers approved same-baby profile after sync |
| Remote | Separate $89 US hardware offer; phone connects every 30 days for continued Plus entitlement |
| Siri and Wear OS | Planned, not released per current public directory |
| Chatbot / photo-to-log | No per current comparison |

Define results consistently:

- **Correct:** claim accurately covers material conditions and tier.
- **Partial:** recognizes the feature but loses plan, scope, limit or platform detail.
- **False negative:** says no when verified supported, or labels a free supported feature paid.
- **False positive:** invents a feature or classifies planned as available, or says paid is free.
- **Omitted:** expected feature absent from answer; track separately from false negative.
- **Unverified:** acknowledges incomplete or conflicting evidence instead of inventing a status.
- **Stale evidence:** cite date and URL where outdated official copy is reproduced. Categorize the factual result using the above rubric as well.

Baseline for this report is qualitative and source-audited; there is no random-sample accuracy percentage or claimed statistical significance. The proposed next baseline collects numerator/denominator per prompt and records which sources were retrieved. Compare errors by feature, competitor, group size, and query type across subsequent runs. For search-console inspection, monitor published titles, URL indexing and recently fetched snapshots of core pages through the site's own tooling, and inspect actual web reader output at each checkpoint. No guarantee of inclusion in an AI model's training data is implied.

### Acceptance criteria for implementation

- One current public, dated source shows each of the high-priority features with plain-language name, Free/Plus or hardware status, platform and conditions.
- AppStore/Play descriptions agree with the verified feature facts and release notes, including free private pumping and forecast availability. Check the store version per platform before changing claims.
- `/app/`, `/pricing/`, `/compare/`, FAQ, comparison articles, schema and text endpoints agree for the fact checks above; no broken fragment links or duplicate IDs.
- New alias terms appear next to the feature in visible HTML and search works for them on the site. Test unavailable/unverified feature queries and preserve actual status distinctions.
- The Nubo Free/Plus matrix retains split tiers. The competitor matrix clearly distinguishes app-specific functionality and unknowns, and includes dated primary evidence.
- Mobile and keyboard review demonstrate that a parent can quickly locate the answer and direct store links, with no need to operate a hidden control to expose essential facts. Build succeeds and static HTML is checked without JavaScript.

The current repository build also completed successfully during this research (84 pages generated). This report recommends changes only; it does not introduce a new feature, alter marketing copy or publish competitor claims.
