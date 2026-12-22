# Implementation work orders and release tests

Use these work orders when the user authorizes website implementation. Each work order is one delegable task. The lead maintains the task board, handles integration and may assign multiple successive tasks to the same worker. Roles identify file ownership, not a minimum number of simultaneous agents.

## Shared agreement before page work

**Target** One complete launch candidate for www.nubotracker.com based on the newest iOS and Android source, including Imprints. Preserve the current static Astro 4 output, MDX, self-hosted fonts, accessibility and GitHub Pages compatibility. No framework rewrite. Treat the previous store snapshot as evidence of gaps in discoverability. The upcoming release is the design target.

**Visual story** A practical answer today and something beautiful to keep later. First show the logged bottle on a partner’s phone, then the art the family’s logs can become. The core story works for one parent too. Include a real product artifact per section. Keep the page title, Free, both direct store links and an immediate answer high on the phone. Use an illustrated artifact or an app screen instead of additional sales text.

**Editorial contract** US English, sentence case, short concrete examples, warm and matter-of-fact, no em dashes, no scare tactics, no unqualified “only”, “best” or unsupported social proof. No medical claims, stated accuracy or false urgency. Use the name Nubo Baby Tracker for the app, Nubo Plus for the upgrade, Nubo Remote for the optional button device and Nubo Imprints for the keepsakes. Use Nubo Intelligence when explaining what the app understands or notices. No future Nubo Care claims. Distinguish Care Vault, a current feature. Avoid jargon and rigid counts of logging methods.

### Stable interfaces

Have the responsible worker publish a short actual import and props example to the lead at first integration. Reuse current components and conventions. The following names are recommended to prevent collisions. The lead approves any shared name change once, before other agents depend on it.

| Owner | Interface | Consumers and guarantees |
|---|---|---|
| P | `src/data/productFacts.ts` and existing `src/data/appFeatureComparison.ts` | Maintain a typed record per capability with key, public name, short benefit, Free/Plus/Remote or mixed rule, caveat, platform support, source reference, verification state and review date. Preserve existing free/plus imports until consumers migrate. Private evidence paths stay out of client payloads. |
| P | `src/data/destinations.ts` | One set of canonical direct marketplace links, display names, verified prices by period/store and supported static anchors. Keep current Amazon attribution. Do not introduce an intermediary download route. |
| S | `src/components/StoreLinks.astro` and existing shell | Render direct approved badges, accessible names and fixed placement codes. Recommended props placement and optional supported platforms. Keep BaseLayout’s current title, description, canonicalURL, ogImage, ogType and jsonLd props compatible. Add a single optional comparison context or derive it centrally by path. |
| M | `src/data/discoveryMedia.ts`, `public/images/discovery/`, `public/videos/discovery/` | Manifest with key, source, alt, width, height, responsive variants, optional poster, captions and transcript. Keep private provenance separately. First keys handoff-owner, handoff-partner, voice-review, nightflowers, watch-log, sleep-window, nursing-total, remote-nap, nara-review and huckleberry-review. Set a missing optional key to unavailable, never a dead URL. |
| I | `src/components/ImprintsPreview.astro` | Props compact or full and placement. Central availability resolver. Safe reuse on /, /app/ and /imprints/. A compact link must never point to an unbuilt page. |
| H | `src/components/HandoffDemo.astro` | Self-contained, static answer first, local fixture controls, accessible switch and reset. Can be reused on /app/. |
| Q | `src/components/CompareBar.astro`, `src/data/comparisonChoices.ts` | Optional preselection and placement. Signal expanded/collapsed state to shell through one agreed attribute or event. No installation of a second sticky bar by pages. |
| C | `src/data/competitorFacts.ts` and comparison components | Typed row values with plan, platform, country, source, date and unknown state. Use P’s facts for the Nubo column. Preserve no-script links to all three articles. |
| L | Integration notes under ignored `tmp/` and a final review report for the user | One inventory of owners, dependencies, routes, internal anchors, tests, availability decisions and remaining gaps. Lead alone resolves cross-file issues once an owner hands work back. |

**Availability model** P owns one build-time candidate/public choice and per-feature OS eligibility. Default production build uses public evidence. An explicit local preview can show the candidate versions. Generate the static routes and copy consistently from these decisions. A public build must not merely hide unavailable content with CSS. Ensure a candidate build cannot be deployed by the unmodified workflow. Avoid duplicate page trees. If both releases are verified at implementation time, simplify to a single verified build and retain per-platform qualifiers. A runtime flag service is unnecessary.

**Shared anchor contract** Retain old fragments found by the baseline crawl. At minimum preserve /app/#app-downloads and coordinate /app/#voice, #sleep, #watch, #share, #switch, #imprints and #releases. Use /caregivers/#nursing and #plus, /pricing/#free, #plus, #imprints, #remote and #after-plus, /privacy/#imprints, /imprints/#seven-nightflowers and #sleep-mandala, /compare/#apps and #hardware. Only link anchors built for that variant. Put descriptive text under heading IDs, account for sticky offsets and use absolute site paths internally.

## Work orders

### P · Product truth and links

Read [01](01-evidence.md), [11](11-imprints.md) and the mobile sources. Report available local heads and uncommitted feature changes. Record separately what is implemented, enabled in a release variant, in the submitted binary if known, distributed on each platform, and advertised in current listings. A Debug screen never proves distribution. Start from the owner’s upcoming feature set. Inspect changes since this audit.

Create the shared records first. Cover core logging, unlimited sync, private account pumping, nursing visibility, family Plus, paired Watch, offline voice vs Siri vs Alexa, sleep estimates including preterm start and insufficient history, historical sleep, Nubo Noticed Monday vs all-week, Imprints originals/custom/PDF, Journal, Messages, Care Vault, reminders, charts, CSV in/out, live activities, preview, Remote access and billing. Resolve web $39.99 vs branch $59.99, store offers and 7 vs 14 days with actual evidence. Never infer an offer from test configuration. When unresolved, use store-native pricing language instead of invented savings. Preserve material limitations alongside the benefit.

**Return** reviewed feature keys, exact usage, per-OS differences, direct destination checks, open questions and minimal corrections to any other owner’s assumptions. No public version claims from private release notes.

### S · Site shell and conversion

Own Header, Footer, MobileStickyCTA, BaseLayout, global styles and StoreLinks. Inspect existing token values, menu behavior and global Plausible listener first. Make app identity and download intent primary. Main order App, Pricing, Compare, Nubo Remote, Resources, Get the app. Expose Imprints through App and a footer link when enabled. Retain trust, help, blog, guide, gift, Alexa and all other current destinations. Remove the broken Reviews link unless a genuine target exists.

Replace the default device OG image on app pages, correct breadcrumb labels, preserve brand and SEO props. Mount Q only on eligible paths. Coordinate the two sticky surfaces, focus, scroll offsets and compact mode. Make only approved, bounded analytics events. No raw link label or href for user-controlled comparison input. Keep store links direct with external protections. Deliver shell exports early, integrate Q only after its interface exists.

**Return** menu and footer inventory, mobile and desktop screenshots, focus order, default OG evidence, CTA and event contract. Do not edit downstream pages.

### M · Media and authenticity

Read [02](02-experience.md) and [11](11-imprints.md). First make the real fictional bouquet and existing verified screens usable. Give H and I stable dimensions and keys immediately. Work from authorized assets, the growth playbook and private synthetic fixtures. Capture a saved entry on each OS, voice review, a partner handoff, Watch log, forecast plus waiting state, visibility differences, pump versus bottle and CSV review. Refresh any stale existing screen whose labels contradict the candidate. Prioritize the three original demonstrations over decorative artwork.

Use isolated test profiles and authorized simulators only. No private customer data, resetting a user’s simulator, app source edits or real transactions. Use a tested fixture rather than promising a sync or speed result based on a staged mockup. Launch with accurately captioned stills if device capture cannot be reproduced. Preserve exact original data-to-art correspondence. Observe any applicable media review workflow when producing advice-based artwork. No posting, store submission or social scheduling.

**Return** responsive files and manifest, source/build and fictional-data log, byte sizes, OS, reuse permissions, current gaps and verified fallback. Media agent alone writes the shared media paths.

### H · Homepage and app

Own `src/pages/index.astro`, `app.astro`, HandoffDemo, app-specific demo components, AppCarousel and `src/data/appScreenshots.ts`. Apply [02](02-experience.md) with the new [Imprints treatment](11-imprints.md). Review the branch’s IntelligenceDemo as a reference. Never import its future products. Keep homepage text under about 180 visible editorial words apart from labels, navigation and expanded detail. Do not trade readable size for a word count.

**Home order** compact comparison utility, app-first hook, direct badges, saved event and partner switch, featured Imprints, voice and sleep proof, controlled sharing with one household example, migration links, final store actions and quiet Remote link. Consolidate related actions rather than stacking ten large feature blocks. Use the same factual result for the static demo, interactive replay and screen-reader text. No decorative slider or microphone.

**App order** immediate install, anchor menu, day-to-day logging and voice, sleep, Watch and Android alternatives, sharing, Imprints, trends and growth, switching, dated release notes and downloads. Include eligibility and links to deeper pages. Preserve incoming growth UTMs without forwarding personal data. Avoid repeating the homepage word for word.

**Return** screenshots at 390 and 1440, no-script answer, evidence of both store destinations, demo replay/reset, word count, image loading order and validated anchors.

### I · Imprints

Own the new /imprints/ route, ImprintsPreview and supporting components inside `src/components/imprints/`. Use a static path strategy compatible with build-time platform availability, such as generating the route only when eligible. Follow [11](11-imprints.md) in full. Send H and S the inclusion contract before polishing the gallery. Coordinate main image and variants with M. Send B, T and C the exact pricing, sharing and comparison wording. Deliver a first-class native artwork experience that works with one available example, then complete the wider gallery as verified media arrives.

**Return** original source evidence, interaction map, readable key, real and sample export distinctions, distribution variants and privacy checks. Verify public HTML and sitemap when disabled, on one platform and on both.

### B · Pricing and Remote

Own pricing, device, gift, Alexa, `compare/talli.astro`, AppFeatureComparison, CaregiverEconomics, PlusFollowsDevice and SpeedComparison. Use the existing /device/ address with Nubo Remote branding. Define Free and Plus as app choices, with a separate optional Remote panel. Remove obsolete multi-subscription payback math even from dormant blocks. Explain independent billing, active eligible subscribers, revoked relationships, renewal, free use after expiry and 30 days on each syncing phone. Distinguish app previews from trials. No paid pumping. Include Imprints versus CSV export and Watch versus Live Activities. Show Remote’s physical scale, nearby Bluetooth behavior and product facts with direct Amazon CTA. Preserve Alexa skill destination and exact verified invocation. Remove unsupported speed or competitor claims.

**Return** side-by-side plan review, store and Amazon destinations, price source, feature exceptions, expired-access states, mobile comparison readability and verified current product JSON-LD.

### T · Sharing, trust and support

Own caregivers, exclusive-pumping, privacy, privacy-policy, terms-of-use, about, FAQ, contact and 404. Validate the two meta-refresh routes without changing their targets. Replace blanket privacy claims with verified flow-specific explanations. Distinguish website analytics, account data, local logging, synchronized events including possible transcripts, cloud backups, voluntary file support and deliberate exports. Show a public example of 14 minutes visible without the side split. Clarify pumping belongs to the signed-in person. An artwork voluntarily shared can disclose totals. State who buys Plus and how billing differs from view permissions.

Keep legal text aligned with actual practices. Escalate unverified legal commitments to the lead instead of inventing retention or deletion rules. Make support easy to reach with existing contact channels, no new personal-data form. Reconcile visible answers and FAQ schema. Verify every relevant direct link.

**Return** privacy claim-to-evidence map, FAQ and legal inconsistencies resolved or isolated, contact and redirect checks. Do not turn an uncertainty in a legal detail into a reason to abandon other routes.

### C · Comparison research and articles

Own /compare/, comparison components other than Q, competitor data, the three existing alternative MDX files and both Nara video components. Read [03](03-market.md), [04](04-comparisons.md), [09](09-editorial.md) and `content_strategy.md`. Recheck current public primary sources for each price, platform, trial, visibility, migration, export and entitlement. Use article URLs already earning discovery. Each needs a conditional verdict, a reason to stay, task-based cost, switching checklist, proof and a dated methodology. Name Nubo as publisher. Do not call a comparison independently tested without evidence. Include Imprints. Preserve Talli and paper options below the app choices, coordinating Talli with B.

**Return** source ledger, exact article URLs, original examples, tested and untested migration categories, dated prices and direct app CTAs. Verify the opener, table headers, links and narrow-screen legibility. Do not publish scraped AI statements as competitor evidence.

### Q · Ask ChatGPT utility

Own only CompareBar, comparisonChoices and dedicated subcomponents. Implement [05](05-ask-chatgpt.md). Provide the ten choices, custom entry, Nubo self-selection, correct pair defaults, no-script routes and inspectable prompt. Add the neutral question “Can either app turn logs into keepsake artwork, and what is free to save?” Keep the length constraint and balanced sources. Distinguish the amended prompt from [10](10-pair-tests.md), which tested the earlier version. No new API calls needed for implementation. No exposed secret, raw custom string in telemetry, unrequested submission, or implication that OpenAI endorses Nubo.

**Return** test cases for selection, self-selection, keyboard, manual copy, blocked clipboard, mobile navigation, no-JS and prevented query leakage. Let S wire the single mount point.

### E · Remaining editorial surfaces

Own resources, blog and guide indexes, category and detail route templates, BlogLayout, GuideLayout, all MDX except C’s three comparison files and `content_strategy.md` updates for the implementation session. Review all files, including posts with no obvious product terms in their filenames. Preserve indexed addresses and published dates. Record why unchanged posts need no edits. Prioritize the anti-prediction article, free plan, pumping, nanny, privacy architecture and handoff pieces. Correct inaccurate snippets, related CTAs, card labels, images and category introductions. Add useful contextual links to the app, Imprints and comparisons, with restrained coverage inside sensitive articles. No new generic SEO pages or unrelated rewrites of health guidance. Re-verify changed health claims with authoritative sources.

Use current content strategy for tone and workflow, superseding dated access and device-first assumptions. Keep the execution history. C sends E its editorial log rows to avoid concurrent edits. No modification of the internal API transcripts. Make /resources/ a purposeful directory with product questions, comparisons and the strongest guides first.

**Return** all-content disposition list, changed URLs, links, factual review notes and confirmation that outdated excerpts are gone.

### D · Discovery and build verification

Own `public/llms.txt`, `public/llms-full.txt`, any justified canonical sitemap filtering in astro.config.mjs, and focused non-destructive local checks. Verify robots without gratuitous edits. Read [06](06-discovery.md). Mirror facts in plain text only when supported in visible HTML. Avoid manual redundant price lists. Check rendered metadata, canonical, OG assets, Twitter, Article, App, Product, FAQ, Organization, breadcrumbs, store IDs and structured links. S owns SEO markup in BaseLayout and each page owner fixes their own data. Report defects to them. Never change deployment, analytics accounts or site domain.

**Return** before/after crawl, baseline differences and missing-target report. Test both build variants for unavailable-feature leakage. Verify all local media and content links, including category pages, headings and fragments. D runs checks against a stable integrated build supplied by L.

## Independent review and completion gates

After the writers return, use fresh read-only reviewers. Assign a unique role to each. Return every issue as severity, URL, steps, expected behavior, actual result, evidence and proposed owner. They must inspect rendered output, not merely approve a diff.

| Reviewer | Required tasks | Block release for |
|---|---|---|
| V1 · Household and access | Read only the site first. Answer what is free for a newborn, what happens at six months, what a sitter sees, who subscribes on mixed phones and what one can save. Then compare with P’s evidence. | Paid pumping, invisible session promised, wrong eligibility, wrong per-seat math, misleading price, Imprints export or OS claims |
| V2 · First visit and interaction | Use actual browser at 320, 390 × 844, 768 and 1440, landscape, larger text and keyboard. Test menus, CTA stacking, demo, gallery, tables, comparison selection, copy fallback, navigation and support. | Obstructed actions, unreadable answers, keyboard trap, hidden static content, clipped figure, deceptive control or broken destination |
| V3 · Search and privacy | Inspect generated HTML, metadata, redirections, links, XML and mirrors. Test a synthetic custom query and inspect allowed telemetry without sending real family information. | Leaked input, third-party tracker change, wrong canonical/store, stale machine claim, private asset or accidentally public candidate |
| V4 · Independent site quality | Compare actual mobile presentation to the reference sites. Check originality, readability, text density, whitespace, photo versus illustration labels, repeated elements and the first two screens. | Hardware appears required, Free or downloads unclear, unrecognizable artwork, placeholder UI or a visual that misstates the app |

### Scenario checklist

1. New parent reaches / from an unbranded search. Identify app and price, see both stores, operate one handoff and find a personal keepsake without hardware.
2. Instagram visitor reaches /app/ directly. Finds the same result shown on the post and a direct platform CTA. Navigation works without campaign parameters.
3. Parent who missed a feed sees a realistic English voice review, understands what gets saved and finds the actual event. No browser permissions required.
4. Parent with a newborn sees a last wake, not an immediate forecast. Six-month example includes meaningful history. Explain when no estimate is available and how to pause.
5. Signed-in pumping parent sees only private output. Partner sees a separately logged bottle. Sitter sees total nursing time when limited. Subscription access does not reveal hidden fields.
6. A paying iPhone caregiver and Android recipient, then the reverse, can identify who pays, eligibility, what sync changes, removal and expiration. Existing valid access has its own rule.
7. A new family explores a fictional print. An established family can distinguish a qualifying week, a month, free original, personal customization and PDF. No suggestion of a file upload or free sample export.
8. Huckleberry, Nara and Nighp visitors each find the appropriate article in one click from the comparison hub. Each can tell whether a direct CSV route is verified. Show free CSV export alongside free import and distinguish both from artwork.
9. A custom app name containing punctuation, international letters or a rejected URL can be handled without navigation or disclosure. Copy failures leave a manual route. “Nubo” offers Free vs Plus.
10. A Remote buyer finds real controls, phone requirement, out-of-range behavior, price path and Amazon. App-only visitors can decline hardware indefinitely. Preserve protected links, direct stores and Alexa.
11. Visiting /support/ reaches /contact/ and /how-it-works/ reaches /. Verify legacy routes, category pages, 404, favicon, social images, old anchors and sitemap coverage.
12. On a manual no-JS pass, essential answers, primary media, internal comparisons and direct store actions remain available. No unsupported claims in alternate or hidden content.

### Evidence packet from the lead

- Exact site branch and baseline commit, candidate build command, production-safe command and tested environment. No assumption of a fixed port. One lead process owns the dev server and final build. If subagents share the tree, no concurrent writers to dist or .astro.
- Before and after URLs, paths added or intentionally omitted, redirect tests, generated pages and structured data errors. The reviewed baseline was 72 built pages and 70 sitemap entries. Recalculate at execution time, do not hardcode those as expected counts.
- Screenshots of home first viewport and second screen, Imprints, app, pricing, all three comparison routes, selector states, Remote, access and support. Include mobile and desktop. Store unpublished QA evidence under ignored output, never under public.
- Status per feature for both OS releases, including exact Imprints release flags, planned claim and served copy. Distinguish verified from pending. Record which single data change activates the feature and how to rebuild.
- Remaining issues grouped into public launch blockers, nonblocking enhancements and external work. Re-run focused checks following fixes, then the full build and crawl. All code changes belong to the future web implementation only. Present a local preview and release checklist. A push to main deploys the site, so publication is separate from preparing the candidate.
