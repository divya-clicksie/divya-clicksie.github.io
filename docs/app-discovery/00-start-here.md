# Start here · Lead agent plan for the Nubo website revamp

**Assignment for the next implementation session** · December 19, 2026 · Repository `/Users/guru/Projects/Nubo/nubo-web`

> When the user asks you to implement this plan, act as the lead engineer and editor. Spawn and coordinate subagents using the work orders below. Build, integrate, test and present the entire website as a release candidate. Start work immediately from the newest mobile source. Do not wait for store approval to build. Do not change the mobile repos, schedule campaigns, submit listings or deploy the site as part of this assignment.

**Most urgent release check.** Imprints must be in the candidate. At handoff, Android `common/FeatureFlags.kt:99` gates it on `BuildConfig.DEBUG`. The iOS working tree enables it, but the committed `HeaderConstant.swift` at `f4ff6a9e` still disables it outside Debug. Inspect the actual distribution revision on both platforms, then tell the release owner if either discrepancy remains. A review submission may already include a newer fix. See [the precise source checks and approved example paths](11-imprints.md). This is an exposure check for a single feature, never a reason to delay the rest of the work.

## 1. What to deliver

Build one mobile-first, app-led experience on **www.nubotracker.com**. Keep the practical value of shared tracking and give the parent something back for the effort of logging. The two ideas should be obvious from two phone screens.

> **When was the last bottle?**
>
> Log feeds, sleep and diapers with a tap or your voice. Everyone you invite can check the same timeline.
>
> **Download on the App Store**   **Get it on Google Play**
>
> *Free on iPhone and Android. No device required.*

One fictional saved bottle, same time and amount on the next caregiver’s phone. Then show **A week of sleep, in seven flowers.** Each flower represents one day. Each petal represents a logged stretch of sleep. Let a visitor explore it and discover what they can keep. These are two distinct examples.

This is one full redesign, not a phased landing-page patch. Prepare all of the following for the initial candidate.

- **App discovery and conversion.** Home, /app/, new /imprints/, caregiver, pumping, trust, support, resources and every other existing page. Real screens and original keepsake art. Direct store actions above the fold. Anchor the experience in a parent’s question, keep the response short and let deeper pages carry detail.
- **Latest app capabilities.** Free Sleep Forecasts for eligible ages and history, free Apple Watch logging with paired iPhone, signed-in private pumping, per-caregiver nursing detail, automatic Plus sharing across iPhone and Android, Nubo Imprints, voice, Journal, Nubo Noticed, charts, migration and the other supported features. Build every section against current source, including upcoming release features. Explain scope where a parent makes a choice.
- **One offer people can understand.** Free app, optional Plus, optional Nubo Remote. Keep /device/ as the separate Remote page. Include Remote on /pricing/ and retain relevant gift, Alexa and Talli paths. Direct Amazon purchases only.
- **Comparisons that earn trust.** Rebuild /compare/ and the existing Huckleberry, Nara Baby and Baby Tracker by Nighp articles. Give each a reason to switch, a reason to stay and a verified migration path or clear limitation. Include keepsakes. Implement the sticky “Compare Nubo with” control, ten choices, custom entry, “Ask ChatGPT,” copy/open fallback and local comparison route.
- **Complete consistency.** Audit all 42 blog posts and the guide present at handoff, generated lists, metadata, structured data, social cards, machine summaries, product links, old navigation and trust statements. Retain URLs and working redirects. Install conversion, truthfulness and accessibility take precedence over word count, decoration or AI referrals.
- **No Care dependency.** Borrow research and reusable ideas from `gk/positioning-exploration`. Do not merge that branch wholesale. No appointment recording, visit recap, unlaunched assistant, hospital campaign, Care domain transition, local commerce, new tracking service or new paid API integration.

## 2. Read this package efficiently

This file and the owner’s latest release direction supersede earlier proposals to wait weeks or defer new features. Audit dates, store snapshots and API replies are historical evidence. Public claims need fresh evidence. Follow repository AGENTS.md and user instructions. Preserve working production behavior unless this revamp explicitly changes it.

| Priority | Read | Use |
|---|---|---|
| Required for lead and workers | [12 · Work orders, shared interfaces and acceptance tests](12-delivery.md) | Read the agreement, your own work order and relevant scenarios before editing. |
| Required for launch experience | [11 · Nubo Imprints](11-imprints.md) | Verified art source, copy, day controls, eligibility, platform switches, complete design inventory and Free/Plus division. |
| Product | [01 · Feature and release ledger](01-evidence.md) | Implementation paths and public contradictions. Refresh each item. |
| Design | [02 · Phone layouts, copy and media](02-experience.md) | Starting layouts, demo states and screen captures. Imprints takes priority over the older feature order. |
| Market | [03 · Competitor research](03-market.md) and [04 · Four-app comparison](04-comparisons.md) | Nappi, Robin and Pebbi observations, comparative evidence and test scenarios. |
| Interaction | [05 · Ask ChatGPT](05-ask-chatgpt.md) | Picker states, exact prompt, custom input, accessibility and fallback. Add the Imprints question from work order Q. |
| Search and content | [06 · Discovery and launch audit](06-discovery.md) and [09 · Editorial briefs](09-editorial.md) | Correction list, titles, leads, link plan, search and measurement. |
| Diagnostic only | [07 · Baseline](07-api-readout.md), [08 · Follow-up](08-api-followup.md), [10 · Pair tests](10-pair-tests.md) | Find unanswered questions. Never use these answers as primary evidence or publish them as endorsements. |
| Background | [Original decision memo](README.md) | Context for the founder’s goals. Do not spend a session repeating the market research. |

**Working roots** are sibling folders under `/Users/guru/Projects/Nubo/`. Read NuboIOS, NuboAndroid and nubo-growth in place. They may have user edits. Inspect both committed and working versions. Do not reset, stash, commit, clean, modify, switch branches or update dependencies in those repositories. When handed to another checkout, first ensure the entire docs/app-discovery directory is available. At handoff these are new local Markdown files and may not exist in a clean clone.

## 3. First actions for the lead

1. Verify path, branch and local instructions. Record `git status --short --branch`, `git rev-parse HEAD`, the positioning branch revision and relevant dirty paths in all four repos. Use `git show gk/positioning-exploration:docs/homepage-benefit-redesign-plan.md` and branch references in [03](03-market.md) instead of checking out the branch. Never copy out private configuration.
2. Work on a dedicated implementation branch such as `codex/app-first-imprints` from the current safe web baseline unless the user specifies otherwise. Preserve user work and this package. No direct changes to main, pushes or publication. Avoid duplicate worktrees unless workers truly need isolation. If using worktrees, ensure subagents can read the local plan and assets.
3. Inventory current routes, source files and inbound links. Capture baseline rendered home, app, pricing and comparison at phone and desktop sizes. Record current build, broken links, sitemap and redirects. Reuse installed dependencies when compatible. If installation is needed, use the repository’s npm workflow. Do not block independent product or media work on a baseline issue.
4. Create the integration board in ignored `tmp/` before assigning writes. Columns are ID, agent, status, exact owned paths, inputs due, first usable output, test evidence, blockers, next handoff. Use queued, active, ready for integration, returned for fix and accepted. Keep one writer per path. Record shared interface decisions and freeze them early.
5. Start independent tasks immediately. When workers return, verify and integrate incrementally. Do not wait for one large final merge. Carry on with unblocked tasks while a worker is capturing evidence or waiting on a tool. Give workers relevant file paths and acceptance criteria, not this entire conversation as a substitute for a brief.

## 4. Parallel dispatch

The lead is **L**. Use as many workers as the environment supports without exceeding its live limit. If four slots are available including the lead, run three workers concurrently and keep reusing freed slots. More slots can begin independent work earlier. No recursive spawning except a specifically applicable review workflow. Keep the lead free for decisions, browser ownership and integration.

| ID | Assign | First handoff | Before acceptance |
|---|---|---|---|
| P | Release evidence, pricing and shared data | Capability keys, current OS gates, URL constants and fallback rules | Consumer imports and legacy arrays compatible, no contradictory plan rows |
| S | Shell, visual system and CTA | Tokens, header and store component API | Responsive nav, OG defaults, single comparison mount, no sticky collision |
| M | Media and release demonstrations | Genuine flower print, existing app proof, manifest | Verified handoff and release screens or honest static equivalents with provenance |
| I | Imprints product surface | Reusable preview and conditional /imprints/ route | Full [11](11-imprints.md) acceptance including gallery, privacy and visibility variants |
| H | Home and /app/ | First two phone screens and handoff states | Complete benefit sequence, feature anchors, badges and responsive proof |
| Q | Compare with ChatGPT | Selector, static fallback and event contract | All ten options, custom input, accessible review and privacy tests |
| B | Pricing, Remote and ecosystem | Correct household example and Free/Plus/Remote separation | Commercial paths, eligibility, optional costs and direct Amazon links |
| T | Trust, access, pumping and support | Visibility example, FAQ and privacy boundaries | All trust routes, identity, legal checks, redirects and 404 |
| C | Comparison hub and three articles | Current competitor sources and dated conditions | Three differentiated articles, mobile hub and honest switching evidence |
| E | Other articles, templates, guides and resources | Content disposition list, stale claims and plan | Full collection and category review, current internal links and editorial log |
| D | Machine-readable discovery and site checks | Baseline issues and URL validation | Integrated crawl and metadata parity across builds |
| V1–V4 | Fresh read-only reviewers | Issues in severity order | Retest every blocker using scenarios in [12](12-delivery.md) |

**Fast path with three workers** Start P, S and M. L runs the baseline and prepares the route matrix. When someone frees up, prioritize I and H, then C. Workers do not need to wait for completed media to design against guaranteed dimensions. Start Q, B and T as capacity opens. Start E and D as soon as the feature record is stable. Prefer early C or E if content work is long. Use idle slots for fresh reviews on completed slices. Run the integrated V1–V4 checks even when early review occurred. If only one agent can work, execute the same work orders sequentially. Do not drop scope.

**With more workers** start C’s competitor verification, Q’s picker, E’s inventory and T’s access review alongside P/S/M. I can use the existing Seven Nightflowers PNG immediately. H and B can begin page composition after the shared contracts are announced. Avoid concurrent full Astro builds and concurrent control of the same browser tab or simulator. Lead assigns each exclusive resource and records hand-back.

### Dispatch template

> Implement work order {ID} from docs/app-discovery/12-delivery.md in the Nubo web repo. Read 00-start-here.md and the task-specific references. Our target is the complete incoming app release including Nubo Imprints. You own {exact file paths}. Treat all other files as read-only. Other agents share this worktree. Never discard their work. Do not modify sibling repos, deploy, post, purchase, call paid APIs, change dependencies or take over shared layout files. Use the agreed interfaces {contract}. Send a first usable handoff as soon as {artifact} is ready. Report mismatches to L with path and evidence. Continue independently where possible. Return changed paths, acceptance test results, screenshots or source evidence, uncertainties by platform and the smallest next fix. Do not make broad formatting edits.

For V reviewers replace “implement” with “review only” and provide the rendered candidate URL, role and scenarios. No changes to tracked files. A reviewer identifies the defect, the owner corrects it, and the reviewer verifies the correction. If delegation is unavailable the lead does all checks.

## 5. Integration gates

**A · Agree on evidence and visual direction.** Require the feature record, store destinations, actual Imprints art, shell API and first-screen composition. Decide mixed-platform wording once. Promotional prices, legal promises and sensitive privacy statements require evidence. Avoid publishing unverifiable numbers or claims. Preserve current version notes in a dated public release block only after verification.

**B · Walk the whole conversion journey.** Validate /, /app/, /imprints/, /pricing/, /device/, /caregivers/, /exclusive-pumping/, /compare/ and each existing pair article on a phone. At 390 × 844 verify Free, category, both install destinations, a readable result and a usable compact comparison control. Make the Imprints reveal unmistakable on the next screen. Verify the one-record → second-caregiver example, the data-to-art key, store path, one-subscription scope and hardware independence. App and Imprints details must be useful as direct search landings.

**C · Integrate the rest.** Exercise all supporting pages, both content collections, FAQ, privacy, navigation, old links, social cards and text mirrors. No surviving stale paid-pump copy, blanket rejection of forecasts, obsolete per-caregiver pricing or hardware-first app CTA. Keep old sleep article address with current reasoning. Scan title, description, excerpt, JSON-LD, image captions, alt, text mirrors and all built HTML in addition to source. Review matches in context. Do not delete relevant educational content just because it uses a matched word.

**D · Prove readiness.** Run `npm run build` after integration and `npm run dev` for browser verification. Check the built output using `npm run preview` as appropriate. Use the actual port printed by Astro. Run the complete [12 scenario suite](12-delivery.md), all-link crawl and independent reviews. Rebuild after fixes. Validate the latest-feature candidate plus the default public-safe variant while any distribution difference exists. Capture the differences in the report. No release blocked by lack of private analytics, a new video or a pending review on an unrelated feature.

**E · Hand back the release candidate.** Provide the working preview, branch and diff summary, phone and desktop screenshots, verification results, exact availability decisions, unresolved store checks, and the smallest action to expose each approved feature. For an urgent partial storefront rollout, display platform-specific wording backed by evidence. Keep complete candidate artwork and interactions ready. Do not schedule waiting jobs, change the app or launch the website without authorization.

## 6. Done means

- A visitor understands Nubo is a free app without hardware, sees why it matters tonight and sees what the effort of tracking can give them later.
- Every requested capability is implemented in the launch candidate. The public-safe output accurately reflects the verified release on each platform. Absence from an older store description alone never removes a feature from the candidate.
- Every current route has an explicit owner and review result. Every requested comparison works locally and the ChatGPT option is voluntary. No raw family data, custom query or API secret leaves through website analytics.
- No broken internal destination, inaccessible primary interaction, invented review, unsupported exclusivity claim, misleading sample, unresolved pricing conflict or unauthorized publication. All failures have been corrected and retested or documented as a concrete external dependency.
- The plan is executed, the preview is usable and the user can make a release decision without assembling partial agent reports.
