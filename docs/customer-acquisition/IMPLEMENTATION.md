# Nubo website customer acquisition plan

**20 December 2026 · 90 days from kickoff · US English first · Local implementation in review**

Start with parents who already want to switch. A parent holding a Nara export should be able to check what carries over, see an example and reach the right store on one page. Then show families how the next caregiver sees the last bottle. Give them a useful handoff sheet they can take away even if they never install.

**Primary outcome** · Increase visits from people searching without the Nubo name that lead to a store visit. Measure discovery and outbound clicks separately because search queries and individual visits cannot reliably be joined. Use aggregate first downloads to check whether additional store traffic translates into installs. Protect Amazon traffic from visitors looking for a physical tracker.

[Delivery schedule](#delivery-schedule) · [Switching](#1-finish-the-switching-journey) · [Homepage](#2-show-the-handoff) · [Search](#3-reach-parents-choosing-a-tracker) · [Tools](#4-launch-three-useful-tools) · [Professional referrals](#5-give-professionals-something-to-pass-on) · [Expansion](#6-decide-what-to-expand) · [Measurement](#measurement-and-decisions) · [Release](#release-checklist)

## Current status

**Built locally on 20 December.** The homepage, app directory, comparison hub and three switching articles now lead directly to the appropriate store. The handoff demo is visible. The new [tools directory](../../src/pages/tools/index.astro), three free tools and methodology page are linked from the site. The [professional checklist](../../src/components/FamilyKit.astro) includes a QR code for public instructions. No public release, dashboard changes or outreach took place.

The local preview includes both the headline and demonstration changes together for review. To measure each change separately, keep the previous homepage at `f872d48` as the control, then introduce the headline and demonstration in separate observation periods. There is no live split test. The previous 390 × 844 layout placed the bottom of the hero store links at about 780 px. The revised one places them at about 656 px. This is layout evidence only.

**Still open** · Current Search Console and Plausible reports were unavailable in the repository. Store goal configuration, actual install outcomes, real family and professional walkthroughs, native import and cross-device tests, and campaign or localization decisions remain outstanding. Leave unsupported import methods out of public claims. Recheck [release items](../../TODO.md) before publication.

## Starting point

This plan covers the Astro marketing site. The baseline is the working tree verified against `f872d48` on 20 December. Recheck the deployed site and current source at kickoff. The [public homepage](https://www.nubotracker.com/) reviewed for this plan led with hardware. The [working homepage](../../src/pages/index.astro) already has direct store badges, a family portrait and 29 selected feature stories. Evaluate the existing app-first release separately from subsequent experiments.

| What exists | What still needs work |
|---|---|
| [Comparison hub](../../src/pages/compare.astro), three app articles, a Talli page and an optional ChatGPT comparison | The Nara and Huckleberry import sections point to the app directory, which links back to the same articles. Finish the instructions where parents land. |
| [Caregivers](../../src/pages/caregivers.astro) shows the same bottle on two platforms. The homepage includes [HandoffDemo](../../src/components/HandoffDemo.astro). | The standalone homepage example is hidden on screen unless its section is targeted. Test showing it before the feed. |
| 44 blog posts, one long guide, [Resources](../../src/pages/resources.astro) and an existing [keyword inventory](../seo/keywords.csv) | Assign one page to each search need. Build working tools for articles that already explain the task. The tools directory currently has no public pages. |
| [Plausible instrumentation](../../src/layouts/BaseLayout.astro) captures store, Amazon, comparison and demonstration actions | Confirm goals and baseline counts in the dashboard when available. Add only the tool events needed for decisions. |
| [Remote](../../src/pages/device.astro), gift, Alexa and physical tracker comparison pages | Preserve a direct buying path for hardware searches while testing app-first copy elsewhere. |

### Why these priorities

| Observed acquisition tactic | Nubo experiment |
|---|---|
| Robin publishes [rival comparisons](https://www.robinbaby.com/blog/huckleberry-vs-nara-baby/) and [migration steps](https://www.robinbaby.com/blog/nara-baby-alternative/). | Help parents keep their history. Test one impartial comparison of two other apps after the existing switching pages work. |
| Pebbi provides [printable logs](https://pebbi.co/printable-baby-log), an [age calculator](https://pebbi.co/baby-age-calculator) and [professional caregiver material](https://pebbi.co/professionals). | Give one family a useful shift record and a professional a reusable blank version. Show what a third or fourth caregiver can do free. |
| Nappi connects [educational resources](https://www.nappi.app/resources/) to product demonstrations and has a [consultant offering](https://www.nappi.app/business/). | Pair one web task with one app task. Test professional interest through a public kit before considering any business software. |

These public examples show what competitors offer. Their traffic, channel economics and conversion rates are unknown. Treat each recommendation below as a test. The schedule assumes access to standard web development, editorial and product QA work. Use the dates to plan delivery. Actual publication depends on release readiness.

## Delivery schedule

Use each row as a separately reviewable change. Check it off only when its acceptance tests pass. Record the release date and evidence in the log below. Keep work on independent pages moving if a product claim is waiting for verification.

| Window | Deliverable | Lead | Dependency and exit condition |
|---|---|---|---|
| [ ] Days 1 to 3 | A. Baseline and product audit | Growth and product QA | Record deployed revision, store versions, search data, event coverage and gaps. Identify any unsupported claims before release. |
| [x] Days 4 to 10 | B. Two complete migration guides and one honest NIGHP path | Editorial and frontend | A. A reader can finish each decision without circling through the directory. |
| [ ] Days 11 to 14 | C. App-first release review and homepage test preparation | Design and frontend | A. Verify the ordinary build. Keep the existing app-first version as control. Save the alternative locally until a baseline exists. |
| [x] Days 15 to 30 | D. Comparison and resource navigation, first buying guide, blank daily log | Editorial and frontend | B. Publishable pages have sources and incoming links. The blank sheet works without JavaScript. |
| [x] Days 31 to 45 | E. Tools directory, methodology and handoff builder | Frontend and content review | D. Print, copy, storage, clearing and event privacy tests pass. |
| [x] Days 46 to 60 | F. Daily log totals, age calculator and professional kit | Frontend and product QA | E. All three tools work on phones. A professional can send a family a blank kit. |
| [ ] Days 61 to 90 | G. Evaluate the experiments and select the next expansion | Growth, product and editorial | A to F as available. Record keep, revise or defer decisions with denominators and limitations. |

If capacity is constrained, finish A, B, C and the handoff builder before adding more comparisons or locales. Preserve the existing [release checklist](../../TODO.md). This plan proposes a different tool launch order from the [tools backlog](../../tools_strategy.md), keeping its IDs, routes, privacy rules and review process.

## 1. Finish the switching journey

**First change to implement** · Open [Nara](../../src/content/blog/free-nara-baby-alternative.mdx), [Huckleberry](../../src/content/blog/free-huckleberry-alternative.mdx), [NIGHP](../../src/content/blog/free-nighp-baby-tracker-alternative.mdx) and the [app directory data](../../src/data/featureDirectory.ts). Keep the current URLs and heading IDs. Use the directory entry to reach the relevant import heading directly.

1. Put a short answer above the table. Explain which family would stay, which would switch, what remains free and which phones support the transfer. Link to the instructions on this page.
2. Reproduce the export and import on released apps with fictional data. Record source app, OS, version, account requirements, plan, date, timezone and exact menu labels. Verify instructions against official help. Keep the original file and test a second import.
3. Replace the one-line import section with the verified sequence. Show export, choosing the correct child, preview, exceptions, confirmation and checking one old entry afterward. Include a cropped, readable preview and equivalent text. Use sample counts only when measured from the fixture.
4. Place [StoreLinks](../../src/components/StoreLinks.astro) immediately after the successful example. Use platform filtering for import-specific badges. Keep the article's existing general app footer and clearly distinguish general app availability from import support. Keep the external second opinion optional.
5. Keep exact product qualifications in [productFacts.ts](../../src/data/productFacts.ts) and dated competitor evidence in [competitorFacts.ts](../../src/data/competitorFacts.ts). Link references using the existing comparison components. Never ask families to upload exports to the website.

| Source | Current scope to recheck | Test cases and fallback |
|---|---|---|
| Nara Baby | Free supported CSV import on iPhone and Android | Test signed-in and signed-out pumping, entries converted to notes, duplicate handling and dates. Explain which records need manual review. |
| Huckleberry | Free supported CSV import on iPhone. Android is pending in the current ledger. | Test a timezone change, a feed around midnight, duplicate rows and an unsupported row. For Android give an archive and fresh-start path until verified. |
| Baby Tracker by NIGHP | No supported direct import established here | Explain how to retain the original history using verified options and choose a first day in Nubo. Never imply an exported file guarantees compatibility. |

**Acceptance** · Open each article directly and from `/app/#switch`. With scripts off, a reader can determine cost, compatibility, limitations and the next action. An unsupported platform never receives a misleading import CTA. Every screenshot uses fictional records. A failed or unavailable product test leaves a narrow, accurate fallback in place.

## 2. Show the handoff

Preserve the current visual identity, navigation, app badges, optional comparison control and direct Remote link. Check [homeLineup.json](../../src/data/homeLineup.json), [HomeFeed](../../src/components/HomeFeed.astro) and the homepage's target-only CSS before moving anything.

**Test one change at a time.** First compare the current opening with a specific family promise. Keep the same portrait selection, badge placement and feed order across periods. Candidate copy for parent testing follows.

> **One baby. One timeline. Everyone who helps.**
>
> Log feeds, sleep and diapers by voice or with a tap. Invite unlimited caregivers for free on iPhone and Android.
>
> No device required.

Use the official badges directly below. Keep English-only voice availability beside the voice example. Retain the brand lines elsewhere in the story if moved. Avoid a permanent pricing guarantee. Verify badges and the main message remain easy to reach on a small phone with the comparison bar present.

**Second test** · Show the existing `#caregivers` section before the cards. Preserve the old fragment and other bookmarks. Show a saved fictional bottle on iPhone, then the same 3 oz at 2:14 AM on Android. Explain separate sign-ins and online sync. Give a static answer if the demo never plays. Link to `/caregivers/#invite` and keep the store action within reach. Remove immediate repetition from the selected feed without deleting reusable stories. After this test, evaluate grouping remaining stories by night feeds, sharing, privacy and reviewing the day.

**Trust and hardware** · Add a review only after confirming its listing, attribution, permitted use and current wording. Leave the section out until then. On `/device/`, `/gift/` and `/compare/talli/`, check the physical action, phone dependency, Bluetooth conditions and direct Amazon button. Keep direct marketplace URLs in [destinations.ts](../../src/data/destinations.ts). Preserve Alexa's separate skill link and plan requirements.

**Acceptance** · Ask parents to explain what is free, tell whether a purchase is required, find the last bottle and choose their store. Record failed tasks and points of confusion. Confirm a visitor seeking the Remote can still reach Amazon without going through an app store.

## 3. Reach parents choosing a tracker

Make `/compare/` the first stop for choosing between apps. Replace the generic “modern” and “legacy” framing with questions about price, shared care, sleep tools and moving records. Retain the existing table and nap comparison. Link each question to its best answer, keep the comparison bar on its current routes and preserve the manual fallback. A visitor should be able to decide entirely on Nubo.

### Search and content work queue

| Search or parent need | Page to own it | Work and next action |
|---|---|---|
| Best free baby tracker apps | Expand `/compare/` first | Show the same family and task across all four apps, free limits, paid exceptions and a fair reason to choose each. This is the first buying guide. Link to migration articles. |
| What stays free in Nubo? | `/blog/tracking/free-baby-tracker-no-paywalls/` | Keep this focused on Nubo after Preview. Link to the cross-app table and `/pricing/#free`. |
| Baby tracker for both parents, including mixed phones | `/caregivers/` | Test sync in both directions. Show invitation, access removal and a third caregiver. Link from the night-shift, nanny and grandparent articles. |
| Tracking by voice | `/blog/tracking/catch-up-baby-logging-after-the-fact/` | Demonstrate spoken input, review and save. Explain offline processing, later sync and the difference from Alexa. Link to `/app/#voice`. |
| Huckleberry vs Nara Baby | Proposed `/blog/tracking/huckleberry-vs-nara-baby/` | Compare the two on their own merits first. Answer sleep, journaling, price and moving history. Disclose Nubo authorship. Link to both verified migration paths. |
| Printable log, shift summary or age | Tool pages in section 4 | Add contextual links from the first 12 weeks guide, feeding and caregiver articles. Show the relevant app action after the result. |
| Physical baby tracker | `/device/` | Preserve device search language. Link from the physical tracker vs app article and gift guide. Check Amazon attribution independently. |
| Tracking twins | Proposed `/twins/` | Use the [existing twins test brief](../seo/README.md). Verify independent timers, relaunch and permissions on released platforms before making claims. |

For the first new comparison, confirm a distinct need through current queries, recurring support questions or a clear gap in the existing table. If evidence is weak, strengthen the hub first. Keep Baby Connect, Baby Daybook, Robin, Pebbi and Nappi comparisons in reserve. Do not generate template pages for every pair.

**Editorial workflow**

1. Consult [content strategy](../../content_strategy.md), the [search plan](../seo/README.md), related MDX and [collection schema](../../src/content/config.ts). Record the query, existing destination, unique task, sources, reviewer and intended next action.
2. Verify rival pricing and access by country, store, plan and date. Cite official pages close to the claim. When evidence differs, qualify or omit. Check comparisons monthly and whenever a relevant release or pricing change appears.
3. Use existing MDX, `ComparisonTable`, `ComparisonLink` and [Article](../../src/components/editorial/Article.astro) where applicable. Keep one H1, a unique description, a canonical URL, social preview, structured data and crawlable links. Make a new rival-vs-rival article a normal editorial article unless the selector also needs explicit support.
4. Add links from the relevant hub and at least one related page. Check breadcrumbs, anchors, article navigation and store badges. Update the strategy log after publishing and track the page in the keyword inventory.

## 4. Launch three useful tools

Build the printable daily log first as a static sheet at the final daily totalizer URL. Add calculations there in phase F. Link directly to the sheet while the directory is unfinished. Feature only working tools in [Resources](../../src/pages/resources.astro). Expand to the backlog's six featured tools as they become available.

### Proposed files and shared behavior

- Create `src/pages/tools/index.astro`, `src/pages/tools/methodology.astro` and one static Astro page per slug below. Use a small typed registry in `src/data/tools.ts` for published tools, categories, review dates, sources, related pages and app actions. Render links from published entries only.
- Reuse `BaseLayout`, `Header`, `Footer` and `StoreLinks`. Keep one-off styles local. Extract shared form, result, print or storage helpers only as behavior repeats. Separate pure TypeScript calculations from DOM updates so test fixtures can run without a browser.
- Put a short answer, labels, limitations, sources, review date, help, related guide and print-ready blank version where relevant in static HTML. Enhance locally with JavaScript. Provide a useful fallback for unavailable storage, clipboard or scripting. Keep entered data out of URLs, form submissions, page titles and analytics.
- Follow the [tools privacy and review rules](../../tools_strategy.md). Restore validated routine inputs from versioned, tool-specific browser storage and recompute results. Keep contact information and free text in memory unless the parent explicitly chooses local saving. Never require a child's name. State what stays on this device and that installing the app transfers nothing.
- Provide **Clear saved values** and **Start fresh**. The first removes saved inputs without silently saving them again. The second also clears the visible form and result. Announce completion. Make copying, printing, exporting or sharing separate actions. Show exactly what will be included.
- Use print CSS for US Letter and A4. Hide navigation, controls, sticky elements and inactive panels. Preserve labels, units and blank writing space. Keep a blank version accessible even after someone fills the form. Avoid transmitting data to remote PDF, QR or image generators.

### Tool briefs and test fixtures

| ID and route | Inputs and output | Discovery and product connection |
|---|---|---|
| TOOL-013 · `/tools/caregiver-handoff-builder/` | Optional last feed, last sleep or wake, diaper, comfort note, supplies and contact. Preview a concise current-shift summary with explicit dates where needed. Omit empty lines from a completed copy. | Link from the Grandma checklist, nanny setup and return-to-work articles. After the preview show how a caregiver sees updated logs in `/caregivers/`. |
| TOOL-009 · `/tools/baby-log-totalizer/` | Blank one-day log plus editable rows. Total recorded sleep duration, feeds and diaper changes. Keep bottle and pumping volumes separate. Keep units separate unless a conversion is clearly disclosed. | Link from the first 12 weeks guide, newborn feeding and diaper articles. After totals show Quick Log at `/app/#quick-log`. |
| TOOL-002 · `/tools/baby-age-calculator/` | Birth date and an optional as-of date, defaulting to today locally. Return elapsed days, completed weeks plus days, and calendar age. Explain calendar rules. Avoid interpreting development or corrected age. | Link from Resources and the first 12 weeks guide. Show the relevant existing age-specific article and explain eligibility for in-app guidance. |

| Tool | Minimum acceptance cases |
|---|---|
| Handoff | Empty form prints a blank sheet. Partial data omits empty rows. Overnight information keeps the correct date. Long multilingual notes wrap. Contacts disappear on reload by default. A blocked clipboard offers selectable text. |
| Daily log | Empty and zero are distinguishable. Two feeds count twice. A 9:14 to 9:55 nap totals 41 minutes. A cross-midnight interval requires an explicit end date and counts only the overlap with the chosen day. Invalid intervals are flagged. Edits and removals recalculate. Mixed units remain legible. |
| Baby age | Same date gives zero. Eight days gives one week and one day. A future birth date is rejected. Leap day and month-end use documented calendar rules. Adjacent local dates across daylight saving differ by one day. Restoring a default date tomorrow updates the answer. |

For each tool, also test keyboard entry, a 320 px viewport, screen reader announcements, denied storage, a corrupt saved record, clearing and a no-script visit. Keep the tools descriptive. Do not score feeding, predict naps, interpret health or offer clinical recommendations. Log completed tool IDs in the existing tool tracker after verification.

## 5. Give professionals something to pass on

Start with a dedicated section at `/caregivers/#professionals`. Link from Resources and the nanny article. Use a separate `/professionals/` page later only if professionals have enough distinct questions or referral activity to justify one.

1. Offer a printable shift sheet, a first-day checklist and a one-page family introduction. Reuse the blank tools and the existing invitation instructions. Explain who creates the profile and who can see the record. Include a clear end-of-assignment access removal step.
2. Give the professional a **Share with a family** action that copies a public, blank URL. Provide a plain link fallback and a locally generated QR code pointing to the canonical caregiver page. Keep both direct app badges on the landing page. Use no personal tokens.
3. Test a nanny on Android joining an iPhone family, then reverse the phones. Test a grandparent taking over and access removal. A fresh browser opening the shared link must never see the previous family's entries. Make sure a returning browser cannot print another family's saved form by choosing the blank kit.
4. Ask a professional and a family to walk through the kit during a usability review. Capture missing instructions and whether they understood what stays private. Explain only verified family features. Keep professional dashboards, referral rewards and outreach outside this website project.

## 6. Decide what to expand

Review the strongest search destinations and parent feedback in days 61 to 90. Choose one additional investment per release so changes remain interpretable.

- **More tools** · If users complete and share the first tools, prioritize the daily diaper record or pumping worksheet based on actual query and referral evidence. Keep clinical review separate for topics that need it.
- **More audiences** · If profile selection is a recurring barrier and product tests pass, implement the twins brief. If professional use repeats across families, expand the kit into its own page.
- **Localization** · Assess Spanish first using country and query data, store availability, product language, support readiness and a fluent reviewer. Pilot a complete journey from `/es/` through localized caregiver, app and pricing information. Localize navigation, metadata, diagrams, FAQs, accessibility labels and store destinations. Preserve English URLs. Set the document language, self-canonical URLs and reciprocal hreflang including a default. Verify the sitemap and actual device language limits. Hold publication if the journey breaks after installation.

## Measurement and decisions

### A. Record a baseline before changing the journey

Save the last complete 28 days and the prior comparable period by landing URL, source, device class and market where available. Separate branded queries from generic and competitor queries in Search Console. Record major release dates. Use the historical figures in [the SEO research](../seo/README.md) only as context. If access is missing, label figures unavailable and record the first reliable measurement date. Never treat absent goals as zero activity.

| Question | Measure | Decision |
|---|---|---|
| Are new parents finding Nubo? | Search Console non-branded clicks, impressions and click-through rate by query group and landing page | If impressions grow but clicks lag at comparable positions, review the title and promise. Check indexing before rewriting an unseen page. |
| Do visitors choose a store? | Visits with at least one App Store or Google Play click divided by eligible landing visits, by entry page | If only counts exist, label results as taps per 100 visits. Check destination links and placement before changing the offer. |
| Does the handoff help? | Store visit rate plus `demo-partner` and `demo-setup` interaction counts | High demo use with weak store traffic warrants checking whether the install action is apparent. |
| Are tools useful? | Completions per start, print or copy requests and store clicks from tool pages | Review separately by tool. A printable can be useful without an immediate install. Inspect follow-on referrals where measurable. |
| Is hardware demand protected? | `Amazon Device Click` per 100 device, gift and hardware comparison visits | Investigate a drop after navigation changes. Separate Amazon purchases from outbound clicks. |
| Did downloads or activation improve? | Aggregate first downloads by platform and, if available, first log, accepted caregiver invitation and Plus adoption | Compare trends with traffic and release dates. Avoid attributing a download to a particular web visitor. |

### Event implementation

Follow [Plausible setup](../../plausible-setup.md). Reuse `App Store Click`, `Google Play Click`, `Amazon Device Click` and the existing demo and comparison actions. Confirm dashboard goals separately. A ChatGPT click records an outbound action only.

For tools, propose `tool-start`, `tool-complete`, `tool-print` and `tool-copy` through the existing `nubo:interaction` listener. Extend the action and placement allowlists in BaseLayout and document the new goals. Use fixed placement `tool` and the canonical path. Count first deliberate input and first valid result once per form session. Exclude automatic restoration. Record print requests and successful copies separately. Do not track field identifiers, validation reasons, free text, dates, amounts, contact information or clipboard contents.

Intercept requests in local browser tests. Verify one event per action and no input values in URLs, referrers, payloads or outbound links. Preserve existing campaign restrictions and cookieless analytics. Leave ad pixels, session replay and retargeting out.

### Test protocol

Use comparable periods with a stable release, recording traffic mix and seasonality. Set a minimum useful improvement and sample requirement from the measured baseline before starting. Compare the existing app-first homepage with the candidate headline first, then test demonstration placement. Keep the Remote and store link checks as safeguards. Avoid declaring a winner from a handful of taps or attributing a seasonal change to copy. If traffic is sparse, use observed parent tasks, report uncertainty and continue collecting data.

## Release checklist

Run from the repository root using the project Node environment. Install from the lockfile with `npm ci` in a clean CI environment.

```sh
npm run build
python3 scripts/check-site.py dist
npm run dev
```

- [ ] Inspect each changed page in the browser at 320, 390, 768 and 1440 px. Check a short mobile screen, 200% text, keyboard focus, reduced motion, blocked scripts and print where applicable. Verify real store destinations without completing purchases.
- [ ] Check the [site validator](../../scripts/check-site.py) against new requirements. Add assertions for restored migration anchors, incoming tool links, published tool routes and platform-specific actions. Preserve the tests for indexed paths, redirects, comparison prompts and retired bookmarks.
- [ ] Verify generated HTML, unique metadata, JSON-LD, social images, canonicals, sitemap, robots and internal links. When adding a canonical route, update [discoveryText.ts](../../src/data/discoveryText.ts) and verify URL coverage in both text endpoints. Refresh product facts there as needed. Use protected new tabs for external stores and marketplaces.
- [ ] Verify supported platforms against actual releases. Local candidate builds may include pending features. Finish with an ordinary build and check it again. Keep deployments on the existing GitHub Pages workflow.
- [ ] After an authorized release, verify the public HTML and store links, inspect priority URLs in Search Console and record the observation window. For a broken link, incorrect entitlement or exposed form data, withdraw the affected change promptly, rebuild and recheck. Keep unaffected pages available and preserve published URLs.
- [ ] Record baseline, test period, evidence and next decision. Keep user records, exports and private analytics out of the repository.

### Tool verification

All three pages link to [the calculation and storage notes](../../src/pages/tools/methodology.astro). The tools use the visitor’s own observations or date arithmetic. No clinical thresholds or external data service are involved.

| Tool | Inputs, source and rules | Local evidence |
|---|---|---|
| TOOL-002 | [Calendar arithmetic](../../src/components/tools/calendarAge.ts) uses UTC midnight for the calendar labels, local today by default and a clamped monthly anniversary. | Same day, eight days, reversed or invalid dates, January 31, February 29 and daylight saving changes. Restored and cleared in Chromium. |
| TOOL-009 | [Daily totals](../../src/components/daily/dailyLog.ts) use entered wall-clock minutes and distinct units. Overlapping sleep counts once within each day. | 41-minute nap, midnight split, overlapping naps, empty vs zero, volume units, pumping separation, edits, removal and blank prints. |
| TOOL-013 | [Grandma checklist](https://www.nubotracker.com/blog/caregiver/grandma-baby-handoff-checklist/) and [nanny handoff](https://www.nubotracker.com/blog/caregiver/how-to-share-baby-tracking-with-nanny/) informed the optional fields. | Empty and filled sheets, overnight context, multilingual text, contact opt-in, reload, clearing, clipboard fallback and clean blank links. |

Run `node --test src/components/daily/dailyLog.test.mjs src/components/tools/calendarAge.test.mjs`, then the build and static validator above. In a browser, check the public blank links after saving a fictional record. Confirm no previous entries appear on screen or in print. With analytics delivery intercepted, check start, completion, copy and print requests for the fixed placement and absence of any form values.

### Delivery log

| Date | Change | Evidence | Decision or next check |
|---|---|---|---|
| 2026-12-20 | Plan prepared | Repository inspection, public competitor examples and a passing baseline build with 75 HTML pages, 72 sitemap URLs and two redirects | Begin A. No website changes or deployment included in this entry. |
| 2026-12-20 | Local B to F work and partial baseline | Both builds passed with 80 pages, 77 sitemap URLs and two redirects. Eight calculation tests passed. Chromium checked 16 routes at widths 320, 390, 768 and 1440, plus narrower tablet navigation, no-script paths, A4 and Letter sheets and intercepted analytics. | Retain ordinary output. Verify live baselines, release features and parent tasks before evaluating conversion. |
