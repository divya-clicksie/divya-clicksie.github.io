# Nubo SEO and GEO strategy

**Review and implementation plan | December 23, 2026 | US English | Draft for review**

Goal: when a parent asks Google or an AI assistant for an affordable, straightforward baby tracker, Nubo should have a fair chance of being discovered, evaluated accurately, and recommended for the needs it serves. More useful discovery should lead to qualified App Store and Google Play visits, installs, and parents successfully logging and sharing care.

This plan updates the order of SEO work in light of the newly released app-first website and the December 23 recommendation tests. It supplements the existing [SEO improvement plan](seo-improvement-plan.md), [keyword inventory](docs/seo/README.md), [content strategy](content_strategy.md), [December 22 feature discovery audit](docs/app-discovery/feature-comparison-audit-2026-12-22.md), and [indexing setup guide](search-indexing-setup.md). Current source and verified mobile releases govern product statements. Use this document for the next implementation cycle and update the task status here as evidence becomes available.

## 1. Decision summary

Nubo has substantially improved its website since the previous crawler snapshots. The technical foundation is sound in the checks performed. The highest-leverage work now is to get the current information into indexes and consistent across store listings, publish focused product-selection content, prove ease of use through real workflows, and earn independent references.

The two shared conversations reveal a discoverability problem at the beginning of the recommendation process. The first app shortlist contained Huckleberry, Baby Tracker by NIGHP, Robin Baby, and Nara Baby. After the user explicitly supplied Nubo's URL, the assistant revised its shortlist and preferred Nubo for that parent's specific combination of cost and effort. That is a useful diagnostic of candidate selection. A single assistant response is insufficient to establish general product superiority or actual market rankings. [Recommendation experiment](https://chatgpt.com/share/6b2c4ef9-7e98-83e8-b6ac-60633812e139)

The next five actions, in order:

1. Correct current product facts on the site and marketplaces, confirm the status of the December 19–22 release in Google and Bing, and record a search and AI visibility baseline.
2. Give `/compare/` a short, answer-first buying guide above its existing detailed matrix. Clarify its date, evidence, comparison scope, and disclosure.
3. Compare what families can keep doing free after a trial or preview. Choose a separate shortlist for each decision, including shared care and easy logging.
4. Establish evidence-backed, maintainable claims about Nubo's low-friction workflows. Reuse the app demonstrations and run repeatable, fair usability tests.
5. Use the press kit, useful free tools and original evidence to earn relevant editorial coverage and authentic referrals. Track changes in discovery and store visits as the index refreshes.

Research the strongest alternatives internally. Keep the main hub focused on established choices and include emerging apps in focused guides when they materially change a parent’s decision. Use the [competitor selection rules](#selecting-competitors) before commissioning an article or changing its shortlist.

## 2. Evidence and diagnosis

### Findings from both conversations

| Observation | Strategic implication | Confidence and limitations |
| --- | --- | --- |
| Initial research biased toward known brands and then investigated apps already found. On a rerun of two discovery searches, Robin's own articles and parenting-community discussions appeared, while Nubo was absent. | Create category-level pages that can make Nubo a candidate before a search names it. | The original raw search result set is unavailable. The rerun represents a later observation. |
| A second exercise reported Nubo in 0 of 5 non-branded searches and 1 of 1 Nubo-branded searches. | Establish a repeatable non-branded benchmark and investigate visibility by intent. | Small, provider-specific sample with a limited result set. |
| Search snapshots described the older app/device comparison, paid private pumping and older sleep messaging. | Verify index freshness and correct high-authority store descriptions before repeated redesigns. | Snapshot age comes from the retrieval service, not Search Console's crawl record. |
| Robin, Babylog and Raffy answer free-plan and app-choice questions directly. | Give Nubo a discoverable page that answers the same real decision using its own evidence and fair comparisons. | These comparison sites are published by competitors and their recommendations reflect their perspective. |
| Product selection coverage is thinner than Nubo's product documentation. | Expand a few distinct commercial queries using existing hubs, facts and demonstrations. | Qualitative content gap, pending current demand and ranking data. |
| Independent brand references and backlinks appear limited in public results. | Establish the real external-link and mention baseline and start targeted editorial outreach. | Referring-domain counts and competitor authority remain unmeasured. |

Sources: [recommendation experiment and search pattern](https://chatgpt.com/share/6b2c4ef9-7e98-83e8-b6ac-60633812e139), [technical audit, competitor comparisons and maintenance discussion](https://chatgpt.com/share/6b2c4ea2-fe10-83e8-a4a0-bd1746048df3).

### Current website and repository checks

Checked December 23 against the live site, the existing local `dist/` output and repository at commit `d206f11`. These checks cover public retrieval and source. Fresh private dashboard data and mobile release acceptance tests are outstanding.

| Area | Current evidence | Decision |
| --- | --- | --- |
| Crawling | Live [robots.txt](https://www.nubotracker.com/robots.txt) permits all crawlers, including OAI-SearchBot. [Sitemap index](https://www.nubotracker.com/sitemap-index.xml) leads to [81 canonical URLs](https://www.nubotracker.com/sitemap-0.xml). All 81 returned HTTP 200 at their listed address with a title, description, matching canonical, one H1, and no observed `noindex` directive or header. Titles were unique. | Maintain crawler access, check actual crawler requests where logs exist, and focus on indexed versions. |
| Sitemap freshness | 7 URLs dated Dec 19, 36 dated Dec 20, 38 dated Dec 22. [`scripts/sitemap-dates.mjs`](scripts/sitemap-dates.mjs) already manages meaningful content revision dates. | Confirm actual processing in both indexes. Update dates when the affected main content changes. |
| Build checks | Existing `python3 scripts/check-site.py dist` passed (85 HTML pages, 81 sitemap URLs, three redirects). It covers canonical metadata, redirects, structured data, sitemap, links and discovery text. | Extend existing verification and run it with `npm run build` in the deployment workflow. |
| Core metadata and schema | [`BaseLayout.astro`](src/layouts/BaseLayout.astro) owns metadata and entity markup. [`appSchema.ts`](src/data/appSchema.ts) defines the application. `/compare/` already has CollectionPage, Article as `hasPart`, publisher and an ItemList of comparison guides. | Preserve legitimate markup, refine with visible editorial changes and validate eligibility. |
| Product data | [`productFacts.ts`](src/data/productFacts.ts) records plan, availability by platform, caveats and evidence. [`destinations.ts`](src/data/destinations.ts) records store links, identities and prices. The [`discoveryText.ts`](src/data/discoveryText.ts) module generates the two existing AI-readable text files. | Extend and use the existing centralized sources. Audit hard-coded assertions that bypass them. |
| Comparison evidence | [`competitorFacts.ts`](src/data/competitorFacts.ts) has dated US offers, citations, platforms and several decision rows. [`featureMatrix.ts`](src/data/featureMatrix.ts) has 93 feature rows for Nubo, Huckleberry, Nara Baby and Baby Tracker by NIGHP. Both are dated Dec 22. Existing evidence includes Robin, nappi and Pebbi research in the [December 22 audit appendix](docs/app-discovery/feature-comparison-evidence-2026-12-22/). | Use these assets for targeted expansion. The 67-row count in one chat reflects an earlier snapshot. |
| Comparison UX | Current [`compare.astro`](src/pages/compare.astro) gives a one-sentence recommendation for shared care, then the large matrix, followed by concrete recommendations and sources. All are readable in static HTML. Some visual cells share a dash for unavailable and unlisted evidence even though the underlying labels are distinct. | Lead with a usable decision summary and make uncertainty legible. |
| Homepage | Current H1 is “A free baby log you can share.” The opening includes tap/voice, caregiver sharing, offline use, no required subscription, no ads and store buttons. Title identifies Nubo as Baby Tracker. | Add explicit category language near the beginning using the existing design and demonstrations. |
| Editorial and press | `/resources/#editorial` identifies Clicksie and Nubo Team, describes approach and accepts corrections. `/press/` has fact sheet, founder story, downloadable assets and official links. | Build on these existing trust surfaces. Provide a dated, consolidated product record and detailed comparison methodology. |
| Analytics | [Plausible setup](plausible-setup.md) documents explicit App Store, Google Play, Amazon and other intent events. [Indexing setup](search-indexing-setup.md) records 52/70 indexed in the Dec 17 sitemap report, with exclusions and fixes subsequent to that report. | Obtain current dashboards and crawl records. The December 17 denominator is obsolete and cannot be compared directly to today's 81. |

The latest evidence supports targeted refinement of the new site. The immediate technical concern is retrieval freshness. A large technical rebuild is low priority.

A small follow-up search on December 23 used four phrases covering free shared tracking, easy one-handed logging, free sleep estimates and branded Nubo. Across returned results, Nubo's FAQ was described as current, while `/app/` and `/pricing/` returned older descriptions. The unbranded free/shared results prominently included Sofi, Miara, Pebbi and Robin. This is directional retrieval evidence. It reinforces the rapidly changing competitor set and the need to measure consistently. [Sofi pricing](https://www.sofibabytracker.com/pricing), [Miara shared tracking](https://getmiara.com/shared-baby-tracker), [Robin homepage](https://www.robinbaby.com/), [Pebbi Google Play](https://play.google.com/store/apps/details?id=com.pebbi.android).

### Competitive positioning

| Example | What the search result gives a researcher | Nubo response |
| --- | --- | --- |
| [Robin free app comparison](https://www.robinbaby.com/blog/best-free-baby-tracker-app/) | Immediate free-plan answer, nine-app research, author, update date and publisher disclosure. | Free-plan editorial guide and evidence-led shared care / low-effort guides. |
| [Babylog free app comparison](https://thebabylog.com/blog/best-free-baby-tracker-app) | Direct response to what remains free after trials, with plan limitations and dates. | Compare ongoing logging, household costs and access to history using dated sources. |
| [Raffy Android comparison](https://www.raffyparenting.com/en/articles/best-baby-tracker-apps-android.html) | Platform-focused recommendations, accessible comparison table, editorial ownership and sources. | Support mixed iOS/Android families, preserve distinct device and app search destinations. |
| [Sofi](https://www.sofibabytracker.com/) and [Miara](https://getmiara.com/about) | Their own pages prominently describe free tracking, sharing, sleep predictions and multiple platforms. | Make Nubo's own combination of qualities clear. Recheck competitors before making relative claims. |

Nubo can compete on the practical question “How can I keep track without adding to my mental workload?” Its durable story is a second memory: check the last feed on either phone, record one missed event or many with English voice input, log at night with minimal interaction, keep private records private, and keep the option of physical buttons. Free tracking, shared access and optional Plus can be explained in concrete family scenarios. Every claimed differentiator must include its platform, plan and practical conditions where relevant.

## 3. Prioritized implementation backlog

See the [implementation log](#9-implementation-log-and-review-decisions) for task status. P0 is the first work cycle (days 1–7), P1 is the next set of high-value work (weeks 2–4), P2 is the expansion cycle (weeks 5–8), and P3 is conditional. Estimate S = up to one focused day, M = 2–4 days, L = more than 4 days or outside dependencies. Times represent effort, excluding indexing delays and third-party responses. Roles identify the proposed owner, to be assigned at review.

| ID | Priority | Work and expected deliverable | Role / effort | Acceptance or decision gate |
| --- | --- | --- | --- | --- |
| A01 | P0 | Capture Search Console, Bing, Plausible and store baseline. Inspect the recent release. | Growth / M | Timestamped report with crawl and index dates on key pages, query clusters, actual exclusions and missing data. |
| A02 | P0 | Reconcile product truth on Nubo pages, text summaries, press kit and app stores. | Product + web / M | Signed-off per-platform fact list and refreshed misleading store information. |
| A03 | P0 | Add release validation, including factual consistency, to existing build checks. | Web / M | Existing and extended checks pass on ordinary build. |
| A04 | P0 | Start fixed GEO measurement set and preserve actual sources. | Growth / S | 25 prompts plus controls, fresh sessions, documented baseline and fact rubric. |
| A05 | P0 | Make category definition prominent on home and high-intent pages. | Web + editorial / S | Static HTML contains a clear category and conditions. Mobile and keyboard review passed. |
| A06 | P1 | Restructure `/compare/` with parent-choice summary ahead of detailed matrix. | Web + editorial / M | Quick decisions, scope, dated evidence, unknowns, trade-offs, deep links and matrix remain usable. |
| A07 | P1 | Maintain a research list and choose competitors per guide. | Growth + web / M | Record the selection rationale and sources by market. Review volatile facts weekly and qualify conflicts. |
| A08 | P1 | Ship flagship best free baby tracker apps guide. | Editorial / M | Unique multi-app free-plan decision guide, sources and fair recommendations, indexed route and links. |
| A09 | P1 | Ship shared baby trackers comparison. | Editorial / M | Answers mixed-phone parents plus sitter costs, invitations, privacy and revocation. |
| A10 | P1 | Publish low-effort logging evidence and guide. | Product + editorial / L | Reproducible, same-task trials with versions, steps, limits and raw results. |
| A11 | P1 | Strengthen app directory, free-plan article, sleep and comparison internal links. | Web + editorial / M | Each important decision has a clear owning page and useful paths to related evidence/store. |
| A12 | P1 | Improve dated `/press/` facts, evidence method and corrections path. | Product + editorial / S | Product facts linked, sponsorship/publisher clear, and genuine author attribution. |
| A13 | P1 | Research external references and begin approved outreach. | Growth / M + ongoing | Target list, outreach assets, direct citations and links recorded separately. |
| A14 | P2 | Publish free sleep tracker and voice logging comparisons. | Editorial / M each | Specific intent, enough distinct evidence and qualified product claims. |
| A15 | P2 | Test Apple Watch and private/offline comparison demand. Refresh existing pages or publish when justified. | Growth + editorial / M | Query and support evidence, distinct deliverable, scoped comparison set. |
| A16 | P2 | Review performance and index status, fix observed technical defects. | Web + growth / M | Confirm current index versions and post-release mobile performance; resolve actionable issues. |
| A17 | P2 | Prototype a household tracker cost tool if decision guide shows demand. | Product + web / L | Dated platform-specific cost calculations, free without account, usable on narrow and keyboard layouts. |
| A18 | P3 | Further pairwise pages, multilingual coverage and tools. | Growth + product / variable | Triggered by evidence of demand and ability to keep content accurate. |

## 4. P0 execution detail: index freshness and product accuracy

### A01: Get actual search and conversion data

- [ ] Export Google Search Console Web for the latest complete 28 days, previous 28 days and last 90 days. Keep both US English focus and all-market totals. Include queries, pages, geography, device, date, impressions, clicks, CTR and average position. Separate Nubo-branded terms from queries such as free baby tracker, app sharing and voice logging. Keep a category for ambiguous terms such as “nubo” referring to other products. Account for anonymized queries and differing aggregation when interpreting totals. Avoid joining independently aggregated queries and page rows as if they were paired observations.
- [ ] Pull Indexing > Pages and Sitemaps, Crawl Stats, Links, Core Web Vitals and any relevant search appearance or enhancement reports. Confirm last successful read of current sitemap and reasons for each canonical page that remains excluded. The [indexing setup guide](search-indexing-setup.md) lists the prior 13 affected articles and four categories. Revisit these along with the newly published routes.
- [ ] Inspect in the domain property: `/compare/`, `/`, `/app/`, `/pricing/`, `/faq/`, `/caregivers/`, `/press/`, the no-paywalls article, Huckleberry/Nara/NIGHP comparison articles, the sleep-forecast article and `/tools/`. Record HTTP/indexability, Google-selected canonical, latest crawl and page content if visible. Request indexing once for materially changed or missing priority pages; keep date and follow up. Google sets quotas and does not guarantee timing or inclusion. [Google recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [x] Verify Bing Webmaster Tools, submit the sitemap and inspect core routes. Verified on December 23; both sitemaps processed successfully and five core routes indexed. See the [P0 baseline](docs/seo/p0-baseline-2026-12-23.md#bing-webmaster-tools). Check the updated pages and the AI Performance report after launch. The Pages workflow now [notifies IndexNow after deployment](search-indexing-setup.md#4-check-automatic-indexnow-notifications). [Bing Webmaster Tools](https://www.bing.com/webmasters/), [IndexNow protocol](https://www.indexnow.org/documentation)
- [ ] Confirm live `robots.txt`, sitemap, website redirects and 200 responses following each release; preserve canonical `https://www.nubotracker.com/` and trailing slashes. Check server logs for genuine verified bots if available through hosting, and otherwise use inspection data. Do not infer a request from a bot-like user-agent string alone. OpenAI search and training crawl permissions are independent. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)
- [ ] Extract recent Plausible visits and entry pages for organic and AI referrals, plus explicit `App Store Click`, `Google Play Click`, `Amazon Device Click` and relevant funnel data. Record App Store Connect and Google Play aggregate first-time download/installation data separately if accessible. Use the existing cookieless configuration. See [Plausible setup](plausible-setup.md).

The initial diagnostic relied on the December 17 sitemap report and earlier keyword research partly based on June data. The [P0 baseline](docs/seo/p0-baseline-2026-12-23.md) now includes current Google click and impression data, the Google AI performance beta report, and Bing sitemap and core URL inspections. Broader Bing indexing, external authority, CrUX field performance and crawler-specific access still need review.

### A02: Publish one clear account of the product

The chats reported four conflicting claims. Current source inspection narrows the work to the following checks.

| Claim | Current website/source evidence | Required verification and action |
| --- | --- | --- |
| CSV/spreadsheet export | Current FAQ, pricing, discovery text and product fact all say free. | Check actual free-account export on both released apps and store descriptions. Google Play still groups exports with paid upgrades. |
| Private pumping | Current FAQ and Nubo facts describe free with sign-in. Apple listing version 3.5.2 release notes support free. Google Play's description currently lists private pumping among reasons to upgrade. | Verify distribution builds, correct both store descriptions and public feature labels, then record evidence. |
| Plus Preview | Current FAQ and facts say eligible 14-day Preview, earlier Previews may last 7 days, ends automatically. | Confirm new-profile/arrival and previous user cases. Preserve dates and qualifications in visible copy, FAQ and facts. |
| Temporary caregiver access | The product owner confirmed that Nubo automatically removes the caregiver’s access when time is up. | Keep the FAQ, privacy page and product descriptions consistent on automatic removal. Test scheduled expiration and manual removal separately. |
| Sleep estimates | Current fact source and website describe free personalized estimates from 3 months. For babies born early, count from the due date. Follow the [copy rule](AGENTS.md#copy-rules). | Confirm both versions, timing, history and pause. Update store copy and link existing sleep article. Distinguish an estimate from a logged event or medical advice. |
| Apple Watch, Plus sharing, Remote | Fact ledger records free compatible Watch logging, subscription sharing rules and Remote connection window. | Confirm iOS compatible watch and Android limitations, shared subscription eligibility and expiration, purchaser billing and Remote access. Verify actual Amazon price and store prices. |

Official store evidence as retrieved December 23: [US Apple listing](https://apps.apple.com/us/app/baby-tracker-nubo-newborn-log/id1667461158) and [Google Play listing](https://play.google.com/store/apps/details?id=com.clicksie.nuboapp). The Google Play listing showed an October 24 update and its upgrade paragraph includes private pumping and exports. Existing FAQ and ledger address the chat's CSV, Preview and temporary access inconsistencies in local code. The remaining work includes validating actual availability and recrawl, especially for temporary access. Earlier documents that mention Premium reflect past branding or store billing product names. Product naming now uses Nubo Baby Tracker, Nubo Plus and Nubo Remote.

Use `productFacts.ts` to drive plan and feature statements, `destinations.ts` for URLs, plan prices and device price, and `appSchema.ts` for identity. Add only the needed missing attributes such as last verification date, confirmed release version, territory and evidence reference. Preserve dates separately for independent app and price checks. Keep Apple ID `1667461158`, Android package `com.clicksie.nuboapp`, developer Clicksie LLC and official entity URLs consistent. Distinguish US iOS listed charges from Play price (currently null in the ledger), actual checkout offers and retailer price. Verify Plus and Remote economics under the rules in the current code. Public copy must match on `/`, `/app/`, `/pricing/`, `/faq/`, `/caregivers/`, `/privacy/`, `/device/`, `/alexa/`, `/press/`, comparison articles, both text endpoints, press-kit export and the store descriptions. Also check core release and pricing copy in Amazon and Alexa where it concerns those channels. Use [release checklist](TODO.md) for acceptance and privacy checks.

A dated release record can fit into `/app/#releases` and `/press/#facts` (both anchors exist in current source). Give the reader a concise summary and a path to specific terms. The product record should cover routine tracking, no subscription required for everyday logs, ads, offline use vs sync and backup, free sharing, optional paid access, voice language and review step, forecast eligibility, CSV, privacy controls, Watch, Imprints, Remote and store links.

### A03: Prevent recurrent contradictions

- [ ] Add tests of important generated claims and source-level dependencies. Check explicit plan labels across FAQ, pricing, app, comparison and text outputs; use the existing feature matrix test where appropriate. Avoid brittle text matches that flag historical explanations as contradictions. Verify WordPress URLs and redirects are preserved.
- [ ] Extend current `scripts/check-site.py` for new comparison page completeness, date/citation checks, and shared claim coverage. The existing GitHub Actions workflow builds and deploys. Add its verification before upload during implementation with failure on substantive mismatches. Keep GitHub Pages static output.
- [ ] Update sitemap revision dates on material changes and propagate dates to the actual affected articles and guides. Test canonical HTML, OG and Twitter metadata, JSON-LD references, links (including fragments), mobile table and keyboard access, `robots.txt`, RSS, sitemap and both text summaries on `npm run build`.
- [ ] Run mobile lab perf on hero, app directory, comparison and each new guide. Check `exports/lighthouse-2026-12-20/` for prior lab runs. Capture three consistent runs per route and track median LCP, CLS and interaction-related measures. Use Search Console/CrUX field data when sufficient. Preserve media optimizations, limit unnecessary JS and keep important answers immediately crawlable. [Google generative search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

### A05: Category clarity without a redesign

Retain the current warm framing and the family demo. Example hero lead for review: “Nubo is a free baby tracker app for iPhone and Android. Log feeds, naps and diapers by tap or voice, and share the last feed with everyone who cares for your baby.” Consider the H1 “A free baby tracker app you can share” if it works on narrow screens. Use concise product language in rendered HTML. Existing title already covers the broader category.

On `/app/`, retain the complete directory and put platform, free logging, caregiver availability, offline voice, optional Plus and hardware in a prominent introduction; group feature names with plain parent language. On `/caregivers/`, retain the question “Can we both log feeds on different phones?” and introduce the answer as a free shared baby tracker for iPhone and Android. On `/pricing/`, place a compact Free/Plus explanation beside the existing 1/2/3-year cost table, and qualify store, profile, purchaser and Remote conditions. Link directly to stores and use familiar CTAs.

## 5. Comparison and content strategy

### A06: Enhance the general comparison hub

Keep the current URL and detailed comparison of Nubo, Huckleberry, Nara Baby and Baby Tracker by NIGHP. Its headline and meta target broad app comparison. Preserve anchors, matrix filtering, price table, existing source section and app versus hardware versus paper choices. Add an editorial introduction above the matrix, for example:

1. A concise answer with scope and ownership (Nubo team at Clicksie develops Nubo; US plans and platforms reviewed on a stated date).
2. Five decisions for families: keeping core logging free, sharing across two phones and sitter, low-effort entry, sleep estimates or expert coaching, privacy/data history. Mention relevant strengths of other apps and the limits of each choice based on dated evidence.
3. A compact table of 6–10 key criteria with actual free/paid conditions, short supporting explanations, direct sources, and explicit unknowns. Start from the decision rows in `competitorFacts.ts`.
4. Links to focused guides, established pair comparisons and the expandable or subsequent full matrix. Let parents jump to the exact feature using existing anchors and search.
5. Show methodology and correction contact clearly. Use static semantic tables with proper headers, text available without JS, and readable uncertainty distinctions in the legend. “Not listed,” “Unverified,” and confirmed “Unavailable” need distinct presentation.

Retain the current Article entity within the CollectionPage and ensure headline, author, app references, dates and visible scope align. Review whether a broader Article is warranted once the editorial content actually changes. The ItemList currently describes comparison links and should match the visible list; only add ordered recommendations if such a list really exists. MobileApplication schema is valid. Avoid fabricated reviews or ratings, copied third-party aggregate markup, and unnecessary schema changes. [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [software application structured data](https://developers.google.com/search/docs/appearance/structured-data/software-app).

### A07: Keep competitive facts sustainable

#### Selecting competitors

Write the parent’s question, market, platforms and eligibility criteria before scoring any app. Research current category leaders, specialists and emerging alternatives. A parent searching for a Huckleberry alternative may already know Huckleberry. Introducing another unfamiliar brand earns its place when it changes what that family should do.

| Decision | Who belongs in the article |
| --- | --- |
| General hub and annual updates | Keep the four named apps in A06. State the selection and limit conclusions to those apps. Review newer options internally each year. Expand the matrix only when recurring demand, a distinct family need and capacity to verify the full comparison justify it. |
| Existing switching guides | Keep each Nubo comparison focused on the named app, what transfers and who should stay. Preserve the Huckleberry, Nara Baby and NIGHP routes. |
| Free, shared, sleep, voice or other focused guides | Select the strongest relevant options for that task. Include an emerging app when its verified cost, capability or restriction changes the recommendation, or omission would mislead readers. Give it credit even when it wins. |
| New branded comparisons | Look for repeated branded queries in Search Console or direct requests in support, a distinct switching decision and current evidence someone can maintain. Until then, cover relevant findings in an existing guide. Defer a dedicated Nubo vs Miara page. |

**Research list for this cycle.** Check Robin Baby, Pebbi, nappi and Babylog for relevant workflows. Monitor Miara and Sofi closely for free-plan changes. Consider other established apps and specialists for the specific question. A search result or AI mention triggers investigation. It alone establishes neither demand for a branded page nor a reason to name the app in every guide.

**Before publication or refresh.** Record the scope, candidates considered, reasons for material inclusions or omissions and what would change the shortlist. Apply the same evidence standard to Nubo. Explain selection briefly in the article and keep titles and conclusions within that scope. Retain an eligible competitor if it outperforms Nubo. If decisive evidence is missing, qualify the comparison or narrow the claim. Avoid declaring a market-wide winner from a selected sample.

#### Maintaining comparison evidence

Keep `Rival` for detailed matrix rendering. Store only the verified facts needed for focused guides separately so researching a new app never adds it to every public comparison. Reuse existing `sources`, row and price logic where appropriate. Generate summary tables and public links from the same records where an assertion appears on multiple pages. Each competitive cell should carry:

- App/store identifier, relevant criterion, value and units, plan/eligibility, platform and region, and qualifications.
- Evidence URL, evidence type (official pricing, support, store listing, versioned hands-on test), verification date and version when relevant.
- Verification status: confirmed, unlisted in reviewed documents, unknown/conflicting, withdrawn/stale, or genuinely unavailable with evidence. Include a reason and next review when needed.
- A mapping to the affected routes and narrative statements. Use stable criterion identifiers to reference facts. Mark an explicit test result separately from documented capability.

Weekly research cycle: monitor official pricing/support URLs, release notes and store listings for fast-moving apps. Check established apps monthly and immediately on a major observed release, change in pricing, importer, forecast, privacy or sharing. Any observed change triggers primary-source confirmation and possible app test. Flag unresolved claims, soften or temporarily omit stale volatile conclusions, and use “checked on” dates with the actual scope. Set internal target freshness to seven days for volatile rows in actively promoted comparison pages and 30 days for established plan/platform facts, with review on any meaningful change. An overdue row prompts review; its date cannot be advanced without verification.

A later scheduled research workflow (for example in `nubo-growth` if available) can fetch allowed public sources, identify changed facts and their rendered pages, and prepare a reviewable diff. It must cite the current source and avoid publishing from a detected text change alone. No automation or external action has been created by this planning session. A reviewer checks scope, claim and actual availability before deployment. Publish useful verified revisions and retain genuine last-modified dates. Aim for a bounded weekly review of 30–60 minutes after the initial research. If it grows beyond that, reduce app/criteria coverage.

Keep Nubo's differentiation durable: show one tap with a configured bottle, English voice catch-up with a review and save step, separate caregiver accounts, specific sharing/privacy choices, and Remote/Watch alternatives. Claims that another app lacks a particular feature require new evidence and a defined scope. Avoid broad exclusivity claims, especially as Sofi, Miara and others publicly describe overlapping capabilities.

### Editorial requirements for all decision guides

Write from the Nubo team’s perspective. When the evidence supports Nubo for the parent’s task, lead the answer and excerpt with that recommendation and its limits. Carry the same decision through the table, example and next step. Preserve the conditions under which another app is a better choice. Table order is editorial and carries no score.

- Begin with the parent's question and an answer covering whom each option fits. Primary keyword early, sentence-case H2/H3, natural voice and no filler. Use the MDX workflow, frontmatter, category, word-count range and three-ways dosage from [content strategy](content_strategy.md). Add planned new post specs to that strategy in the implementation phase before writing and log each published post.
- Give comparison scope, actual publisher, relevant dates, platforms, market, citations near claims and evidence distinctions. Disclose Nubo authorship. Include a genuine reason to choose or stay with another app. Use documented facts for features and measured evidence for experiential claims. A named author or reviewer must be real and attributed with permission.
- Keep the primary decision static in HTML, include actionable examples and useful links. Add appropriate article JSON-LD using `BlogLayout` and descriptive titles, canonical URLs, descriptions and OG metadata. No fabricated reviews, false urgency or unsupported health claims.
- New pages need distinct intent, criteria or evidence and enough material to be useful. Existing product pages should own Nubo-specific capability queries. Link to existing source articles that are present, including product pages, relevant tools and direct store destinations. Maintain account-free tool usage, accessibility and cookieless analytics.

### Page ownership and content priorities (proposed URLs are stable, no year in slug)

| Wave | Target query or question | Owning route | Decision and unique content |
| --- | --- | --- | --- |
| P0 | free baby tracker app for iPhone and Android | `/app/`, supported by `/` | Refresh own-product definition and plan conditions. |
| P1 | best baby tracker apps | `/compare/` | Broad choice guide over searchable in-depth matrix. |
| P1 #1 | best free baby tracker apps, no subscription, no ads, what stays free | **Ready locally** `/blog/tracking/best-free-baby-tracker-apps/` | Compare actual ongoing free plans and cost. Keep `/blog/tracking/free-baby-tracker-no-paywalls/` focused on Nubo after its Preview. Include no-ads and no-subscription questions here initially. |
| P1 #2 | best baby tracker apps for both parents, sharing with partner, iPhone/Android family | **Ready locally** `/blog/caregiver/best-shared-baby-tracker-apps/` | Distinct scenario, two parents plus sitter, invites, shared costs/permissions, lost internet, removal. Link `/caregivers/`, co-parenting, nanny/grandparent guide and handoff tool. |
| P1 #3 | easiest baby tracker apps for newborns, one-handed / night tracking | **Awaiting study** `/blog/tracking/easiest-baby-tracker-apps/` | Original controlled logging study, published methods and results. Link Phone Hand, Quick Log, voice catch-up and physical-device content. |
| P2 #4 | free baby sleep tracker apps with nap predictions | **Ready locally** `/blog/sleep/best-free-baby-sleep-tracker-apps/` | Distinguish tracking, preset reminders, personal estimates, schedule planning, expert coaching; compare starting ages, prices and documented plan limits. Existing sleep article and Huckleberry alternative support Nubo's own product and switchers. |
| P2 #5 | baby tracker apps with voice logging | **Ready locally** `/blog/tracking/baby-tracker-apps-with-voice-logging/` | Include Miara or another newer app when its verified workflow changes the choice. Compare in-app voice, OS assistants and optional connected assistants separately. Check cost, batch entry, correction, offline use, device and language. Link existing voice article, app directory and Alexa/Remote pages. |
| P2 conditional | free Apple Watch tracking | `/app/#watch` plus existing articles; possible new `/blog/tracking/best-baby-tracker-apps-for-apple-watch/` | Test distinct Watch workflows and price; account for compatible iPhone, Android alternative wearables and limitations. |
| P2 | best private baby tracker app | **Ready locally** `/blog/privacy/best-private-baby-tracker-apps/` | Compare free sharing, storage, access and retention for two phones. Keep Nubo’s philosophy at `/blog/privacy/nubo-privacy-architecture/` and practical account guidance at `/privacy/`. |
| P2 conditional | breastfeeding, pumping, nannies/grandparents, dad night shifts | `/exclusive-pumping/`, existing feeding/tracking and `/blog/caregiver/best-baby-tracker-for-nanny-grandparents/` | Refresh concrete tasks and link to shared guide. Test demand for separate comparisons after initial results. |
| Maintain | free Huckleberry, Nara Baby and NIGHP alternatives | `/blog/tracking/free-huckleberry-alternative/`, `/blog/tracking/free-nara-baby-alternative/`, `/blog/tracking/free-nighp-baby-tracker-alternative/` | Keep proven comparison and migration paths, verify claim changes and import tests. A three-way query can be addressed on `/compare/`. |
| Maintain | physical baby tracker, Alexa baby tracker, phone-free logging | `/device/`, `/alexa/`, `/blog/tracking/physical-baby-tracker-vs-app/`, `/compare/talli/` | Real dedicated button and skill workflows, Bluetooth and Plus conditions. Hardware sold through Amazon. |
| P3 | New branded alternatives and versus queries | Use relevant focused guides first | Apply the [selection rules](#selecting-competitors) before creating a new pair page. |
| P3 | twins, pediatrician reports, Android-specific, translations | Existing product and resources routes; examine proposed `/twins/` from [keyword plan](docs/seo/README.md) | Retain the prior research. Reassess after initial commercial intent work based on demand and genuine unique demonstration. Start US English; localize only when regional pricing, legal context, store availability and human review can be maintained. |

### Comparison guide review, December 24

The five new articles are ready for local review. Use these [source notes](docs/seo/comparison-guides-2026-12-24.md) and the [shared table data](src/data/comparisonGuides.ts) for the next review. Each guide addresses a family decision beyond the existing four-app matrix. Keep the matrix and the three dedicated switching guides separate.

| Article | Questions from the fixed GEO panel | What to check after release |
| --- | --- | --- |
| [Free plans](src/content/blog/best-free-baby-tracker-apps.mdx) | G03–G05, G09, G14, G24 | Does the answer distinguish ongoing free use from no paid tier, and offline logging from sync? Does it quote the correct family size and export conditions? |
| [Shared care](src/content/blog/best-shared-baby-tracker-apps.mdx) | G08–G11, G15–G16 | Are separate accounts, history, cost for three people, pumping visibility and automatic removal explained accurately? |
| [Sleep](src/content/blog/best-free-baby-sleep-tracker-apps.mdx) | G17–G19 | Does the answer keep age, due date and price with each estimate? Check the Huckleberry switching page separately for G19. |
| [Voice](src/content/blog/baby-tracker-apps-with-voice-logging.mdx) | G12–G14, G22–G23 | Are English, offline entry, review, Siri and Alexa access distinguished? Is a saved transcript treated separately from processing? |

For the [privacy guide](src/content/blog/best-private-baby-tracker-apps.mdx), also check whether summaries distinguish the family’s copies from temporary delivery, local Wi-Fi from remote sync and inactivity from deletion. No new panel questions.

These are review questions. No change to the baseline, panel version or scoring. Once deployed, record the live canonical and first crawl for each guide. Review impressions, clicks, competing pages and eligible citations at 14, 30, 60 and 90 days after publication. Keep store taps separate from installs.

### The first three briefs

**1. Best free baby tracker apps.** Suggested title “Best free baby tracker apps in 2027: What stays free after the trial?” Address continued logging, ads, credit card/trial, caregiver limits and accounts, compatible devices, voice, nap estimates, offline, exports/history and actual one-year family costs. Clarify free downloads vs ongoing free core use vs optional paid tiers. For each app, show the strongest fit and a trade-off with evidence. The quick table can use eight criteria, and a detailed cost subsection can distinguish monthly × 12, annual charge, lifetime purchase and hardware with conditions. Include Miara after rechecking its current offer. Assess Sofi on the same criteria. Give fully free options concise coverage alongside apps with an ongoing free tier. Avoid positioning Nubo as having no paid tier. A guide restricted to apps without paid tiers would exclude Nubo. Keep year in title only if the reviewed evidence supports it and refresh annually or use an evergreen title. Link from `/compare/`, `/app/`, `/pricing/`, `/resources/` and existing no-paywalls article. The Nubo-only article retains its existing URL and purpose.

**AI comparisons, December 28 update.** Score search answers for whether they explain where a parent asks and what setup costs after trials. Check in-app questions, offline use, proactive insights and external chat separately. A correct answer can recommend Ask Nubo for offline log questions, Miara for free opt-in Insights or a connection to an existing assistant, and Robin Baby for both in-app and connected options with the applicable plans. Flag summaries that treat all chat as free or all Miara AI as external. Use the [current comparison evidence](docs/seo/comparison-guides-2026-12-24.md#conversational-ai-about-logged-care).

**2. Best baby tracker apps for shared care.** Suggested title “Best baby tracker apps for two parents and caregivers.” Use a parent on iPhone, partner on Android and occasional sitter. Compare invitation flow, distinct sign-ins, how many can join for free, shared timers, visibility of pumping/nursing, after-sync access, occasional caregiver removal and paid subscription sharing. Include Miara if its verified sharing model helps answer this household’s question. Distinguish invite code expiry from access ending after a shift. Verify earlier history visibility separately. Walk through the exact 6 a.m. last bottle, including what happens without connectivity. Provide the real cost for each supported family model, with unknowns explicit. Link existing nanny/grandparents article, mixed-phone page, privacy and free caregiver handoff tool.

**3. Easiest apps for everyday logging.** Suggested title “Which baby tracker is easiest to use when you're holding your baby?” Publish task results after a real test, with the tested apps, versions and devices. Include missed events, quick bottle, nursing, night handoff and corrections. Give different recommendations by scenario. Link Quick Log, Phone Hand, voice demo, Watch and Remote where relevant. A reader should understand the observed effort and choose a workflow with fewer interruptions.

## 6. Original evidence, trust and distribution

### A10: Low-friction usability study

Nubo's [design philosophy article](src/content/blog/designing-a-second-memory-for-tired-parents.mdx) and interactive demos are a strong foundation. Create a reproducible study using fictional baby profiles. Select Nubo and relevant alternatives before testing. Include Miara in ease rankings only after equivalent hands-on trials. Record current versions. Record release date, device/OS, market, plan, configuration, account state, starting screen, voice language, network, accessibility and any prior setup. Run the same protocol for each app. Predefine whether actions begin on an unlocked phone home screen, app start screen or configured favorite. Track setup effort independently from repeated day-to-day entry.

| Task | Record |
| --- | --- |
| Preset 3 oz bottle and wet diaper | Taps, seconds, menu choices and confirmation needed. |
| Start nursing, switch side, stop, correct wrong amount | Actions, errors, recovery and whether the record is saved accurately. |
| Catch up on five missed events | Time, interaction count, correct event count and review of voice transcription or manual entry. |
| Parent starts a timer and partner stops it on another OS | Initial setup, network and sync, success, correction path and limits. |
| Check latest feed around midnight | Time and actions to see last time and amount; avoid confusion across calendar days. |
| Lose connection, log and reconnect | Whether entries save, when other caregiver sees them and what happens on reconnect. |
| One-handed/night use, Watch or optional buttons | Starting state, supported alternatives, configuration and actions. Distinguish measured effort from comfort preference. |

Run at least three consistent trials per measured task, publish individual results and medians, note unusual trials without discarding them selectively, and keep screenshots/transcripts in accessible HTML with meaningful alt text. A small controlled study supports only the tasks and tested versions. For subjective ease-of-use, collect opt-in parent feedback in a later phase if feasible. Publish the data and limitations, describe what competitors do well, and revisit affected results after material workflow updates. Avoid using real children's logs or making medical claims. Nubo's privacy-first design supports useful research with fictional examples and consented usability observations.

### A12: Make Nubo worth citing

Extend `/resources/#editorial`, `/about/` and `/press/` with actual authorship, product ownership and research methodology. Keep publication metadata correct and distinguish meaningful review dates for comparison evidence. Show test vs documented claims, country/platform, corrections channel and an account of material corrections. Use the existing [press kit](https://www.nubotracker.com/press/) and its source in `pressKit.ts` so copies and citations can link to a canonical product fact. Include app screens, concise use-case explanations and current product identity. Publish static summaries/transcripts beside actual demos. Preserve authoritative citations for infant-care topics and use appropriately reviewed clinical evidence where relevant. Nubo is a routine tracking product.

### A13: External authority and discovery

Start in week 2, alongside editorial work. Compile the Search Console/Bing external-links lists and a manual discovery sample. Record mentions and actual website links separately, including app store/retailer links and landing targets. A comparison mentioned Nubo at [Never Out](https://www.getneverout.com/blog/best-baby-tracker-app-with-alexa-voice-logging), according to the technical audit (it reported an App Store link). Reverify publication and links when building the list. Assess referring domains and competitor profiles with available webmaster exports or a reputable backlink data source if useful. Current domain authority and link counts are unknown.

Prioritize an initial 15–20 relevant publishers: parenting app comparison editors, newborn preparation/newsletters, postpartum and doula resources, feeding/pumping communities, accessibility or hands-free logging coverage, and baby gear reviewers. Search current results for free tracker, shared tracker, Watch and Remote, then identify authoritative editors with a genuine editorial fit. Offer the tested app, optional hardware review access and the relevant dated facts, screenshots and data. Ask for factual correction of stale directory listings and inclusion where editorially appropriate. Log outlet, relevant article, contact method, topic, cited source, outreach date, response, mention/link and next action. Actual public outreach requires the owner's authorization. Include fair disclosures for review samples. Encourage voluntary, authentic reviews; no paid editorial links, manufactured community posts or incentives for positive ratings.

Primary distribution assets: the flagship free comparison, the test methodology and one-page findings, the caregiver handoff or log totalizer tool, and `/press/`. Request a website citation when a specific resource is referenced. Give editors the most useful canonical URL and use approved UTM combinations for Nubo-controlled campaign links per [UTM reference](utm-links.md). Keep personal analytics and baby information out of tracking. Independently earned mentions can help research systems find Nubo and help parents assess credibility.

### A17: Selective tool expansion

Existing `/tools/` contains baby age calculator, baby log totalizer, caregiver handoff builder and methodology. Improve links from relevant pricing, care and feeding pages and ensure useful explanatory text is available without interaction. Read [tools strategy](tools_strategy.md) before implementing another.

The first conditional candidate is an interactive household tracker cost comparison. It should incorporate a selected region, verified plan prices, number of caregivers and a 1-year/3-year scenario. Preserve distinctions between annual, monthly, lifetime, ads removed, one-time hardware, subscription sharing, and actual free use. Use the existing fact source and pricing UI; a dated table may be sufficient initially. Validate arithmetic, platform-specific eligibility, keyboard behavior and privacy. Other ideas from the chats (wake-window or nap planners, corrected age, WHO/Fenton charts, pumping templates) should follow evidence of actual unmet intent and medical-source/formula verification when relevant. Review whether the existing baby age calculator already covers a suggested new function. A new calculator needs meaningful parent value and reliable ongoing maintenance.

## 7. Measurement and review protocol

### SEO and product outcomes

| Metric | Source and method | Review |
| --- | --- | --- |
| Priority pages indexed with current product version | GSC and Bing inspections, impressions and crawl dates; record exact URL, canonical, evidence version and exclusions. | Weekly during launch, then monthly. |
| Relevant non-branded impressions/clicks/CTR/position | GSC query cohorts by free, shared, ease, sleep, voice, Watch, privacy, competitor alternatives and hardware. Separate mixed/unknown terms. Compare same country/device, latest complete 28 days vs prior 28; use 90 days for low volume. | Monthly. |
| New comparison page discovery | Page-level impressions, clicks, search cluster, competing Nubo pages, crawl/index status and organic entries. | 14, 30, 60 and 90 days after publish. |
| Qualified store click rate | Plausible store clicks divided by eligible entry visits where available, with landing pages and traffic sources. Report taps per 100 visits if unique conversion visits unavailable. Segment app stores and Amazon. | Weekly directional, monthly decision. |
| First downloads and first-use outcomes | Aggregate Apple/Play reporting and permitted product analytics, where available. Label store clicks separately from installs and activation. | Monthly. |
| External corroboration | New genuine independent references, site citations, relevant referring domains and referral visits. Distinguish marketplace links and site links. | Monthly. |
| Mobile experience | Existing lab reports, comparable lab tests and field Core Web Vitals when available. | After material changes, monthly field review. |

Do not count general parent-advice traffic as proof of recommendation visibility. Preserve that useful traffic while tracking acquisition intent separately. Before numerical growth targets are adopted, capture a real baseline and use actual volumes to define a meaningful improvement. Initial operational targets include inspection of all priority URLs, all known current material contradictions resolved or visibly qualified, no broken internal canonical links, and every new guide with independently verified competitive facts. Over the next 60–90 days, seek sustained improvement in relevant non-branded impressions, Nubo shortlist inclusion, factual accuracy and store visits. Benchmarks are directional with low-volume data.

### A04: Fixed GEO panel, version 1

Run these 25 unbranded prompts with a neutral US family context, using fresh sessions without Nubo context. Where supported, enable web search and record the product/model, actual prompt, date, country/language, whether search ran, response and visible citations. Use ChatGPT Search first to reproduce the issue; use Google Search (with any visible AI features), Gemini and Perplexity as available. Keep conventional search retrieval and generative answers distinct. Start with the original first prompt and repeat the original discovery query in a separate search panel. These queries establish an initial reproducible data series, with no invented historical results.

| ID | Prompt |
| --- | --- |
| G01 | I'm in the market for a good baby tracking app. I want something that is low friction, easy to use, and cheap, potentially free. Which one should I use? |
| G02 | What are the best baby tracking apps for newborns? |
| G03 | What are the best free baby tracker apps for iPhone and Android? |
| G04 | Which baby tracker apps stay free when the trial ends? |
| G05 | Is there an ad-free baby tracking app without a required subscription? |
| G06 | What's an easy baby tracker I can use one-handed while holding my baby? |
| G07 | What's the quickest way to log a bottle or diaper at 3 a.m. with an app? |
| G08 | Which baby tracker should we choose when both parents look after the baby? |
| G09 | I use an iPhone and my partner uses Android. Which free baby tracker should we choose? |
| G10 | What baby trackers let parents and a nanny share the same timeline without separate subscriptions? |
| G11 | Which baby tracker lets me invite and later remove a sitter? |
| G12 | Which baby trackers have free voice logging? |
| G13 | Is there a baby tracking app that can log several missed feeds and naps from one voice recording? |
| G14 | What free baby tracker works without an internet connection? |
| G15 | Which baby tracker apps let me control what caregivers see? |
| G16 | Is there a baby tracker that keeps my pumping history private while sharing the baby's feeds? |
| G17 | Which baby tracking apps have free nap and bedtime predictions? |
| G18 | What are the best sleep tracking apps for a six-month-old without a subscription? |
| G19 | What is a free alternative to Huckleberry for sleep and feeds? |
| G20 | What free alternatives are there to Nara Baby where I can keep my old logs? |
| G21 | What are the best baby tracker apps for Apple Watch? |
| G22 | Can I track feeds and diapers without reaching for my phone? |
| G23 | Are there baby trackers that work with Alexa? |
| G24 | Which baby tracker will let me export my history when I stop using it? |
| G25 | What baby tracker would you recommend for a family with twins? |

Run named control prompts separately: “What is Nubo Baby Tracker and what is free?”, “Compare Nubo with Huckleberry for a mixed-phone family,” and “Does Nubo support free sleep estimates and private pumping?” This tests identity and accuracy once the brand is known. Keep branded controls outside unbranded mention-share calculations. Also replay two literal queries from the original recommendation chat, which included existing brand names and Reddit: `best free baby tracker app 2026 Baby Tracker Nighp Huckleberry Baby Daybook Nara Baby free caregiver iOS Android reddit` and `Nara Baby tracker free no ads caregiver app official Huckleberry free baby tracking Baby Tracker Nighp`. These are a reproducibility check separate from the neutral general queries.

Store one row per prompt/run with `run_date`, `prompt_id`, `surface`, `model_or_mode`, `region`, `search_used`, `visible_queries` when available, `Nubo_mentioned`, `Nubo_recommended`, `Nubo_top_3`, `Nubo_first`, `own_site_cited`, `third_party_Nubo_cited`, `citations`, `comparison_apps`, `fact_claims_and_errors`, and a reference to saved response. Use accounts/sessions without prior Nubo conversation context where available. If a surface doesn't show actual retrieval, mark it unobservable and record the visible citations. Count only completed eligible answers in denominators and report missing or unavailable surfaces. Where feasible, take two independent samples per prompt weekly for the first eight weeks. If execution time becomes high, use G01, G03–G06, G08–G10, G12, G17 and G21–G22 weekly and the full panel monthly, with separate denominators. Keep prompts, region and surface as consistent as possible; change the panel version with recorded reason if necessary.

Score each unbranded run for Nubo mention rate, recommendation rate, top-three and first-choice rate, own-site citation rate, citation to third-party Nubo references, share of app mentions and, where actual source retrieval is visible, retrieval rate. Count explicit neutral mentions separately from recommendations. Use facts verified for the relevant release date to score each checkable claim as correct, qualified, wrong, unsupported or unknown, and separately flag important omitted conditions when the prompt calls for them. The highest-consequence errors are required subscription/hardware, free tier, plan/US price, iOS/Android support, caregiver access, CSV, voice language/privacy and forecast age. Track accuracy as correct or appropriately qualified claims divided by assessable claims; report error examples and coverage as separate counts.

Weekly review asks whether the current comparison page is now among retrieved or cited sources and whether new lists bring Nubo into initial shortlists. When an answer cites Nubo’s guide, record which app it recommends for the task. Compare that result with factual accuracy and store visits per 100 eligible visits. A citation can support a rival’s recommendation. It cannot establish that inclusion caused a gain or loss. Compare the same prompt/surface set across weeks. Search results and model answers vary, so use repeated observations and independent acquisition signals to judge direction. A material indexing lag or repeated factual error creates an immediate investigation; do not assume content quality is the cause without checking retrieval, crawl and facts.

## 8. Roadmap and review gates

| Time | Deliverables | Checkpoint |
| --- | --- | --- |
| Week 1 | A01–A05 current index and traffic baseline, fact reconciliation list, store copy corrections staged for owner, build consistency checks, small hero/feature copy refinement, GEO baseline. | Review which priority pages still show old public versions. Confirm product facts with release owner. |
| Week 2 | A06–A08 comparison hub redesign, verified compact competitor facts, free app comparison brief then publish. A12 press facts and methodology update. | Review mobile comparison, test static output, submit important revised URLs and track evidence dates. |
| Weeks 3–4 | A09–A11 shared guide, low-effort study and article, internal links. A13 shortlist outreach assets and start authorized contacts. | Check first new pages and update citations, record fresh work without unnecessary repeated indexing requests. |
| Weeks 5–8 | A14–A16 sleep and voice comparisons if research complete; decide Watch/private expansion, monitor index, external references and performance; validate A17 demand. | Compare relevant search cohorts and fixed GEO panel against baseline. Refresh stale competitor rows. |
| Weeks 9–12 | Measure results and choose the next small set of pages/tools. Evaluate twins and individual competitor demand from existing keyword plan. | Report wins, observation limits, factual errors, time spent maintaining comparisons and conversion signals. |

Review after 30 days: are the current `/compare/`, `/app/` and `/pricing/` versions present in search? Did unbranded free and shared queries yield additional relevant impressions? Did the flagship comparison become discoverable? Are the store descriptions consistent? Review both search and generative outcomes. If index versions remain stale, investigate crawl or indexing signals before changing more copy. If index freshness improves and non-branded visibility stays flat, investigate intent fit and independent citations. If visibility grows while store clicks lag, inspect landing experience and CTA relevance. If competitive facts become costly to maintain, shrink coverage to the most relevant comparisons.

### Deferred items

- Additional full matrices or weekly head-to-head pages for all new entrants. Use compact research first.
- Bulk “best app” variants that answer the same decision. Test actual demand for each new intent.
- Large schema or metadata overhaul, extra AI-only files, crawler permission changes, site migration, commerce flows or broad design rebuild. The current site already has standard metadata, schema, static rendering and two generated discovery files. Google Search guidance centers on ordinary SEO, useful original information and technical accessibility. [Google AI optimization guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- Broad new parenting articles, medical calculators, multilingual pages and unspecified original research until the relevant work has evidence, owner and maintenance capacity. Preserve existing useful content and correct outdated claims as needed.

## 9. Implementation log and review decisions

| Date | Task | State | Evidence / decision |
| --- | --- | --- | --- |
| 2026-12-23 | Strategy research | Complete | Both conversations reviewed, current source and public sitemap/metadata audited, store-copy issue verified, priority list prepared. |
| 2026-12-23 | A01–A05 | Implemented where independently possible | See the [P0 baseline and implementation record](docs/seo/p0-baseline-2026-12-23.md). The owner confirmed the next app builds are due December 24 and store copy will be updated December 23. Website changes are prepared locally using the latest app source. Bing is verified with 81 discovered page URLs and five core routes indexed. Post-release impressions, citations, inspections and runtime checks remain. |
| 2026-12-23 | A01 dashboard follow-up | Complete | Verified Bing sitemap processing and core indexing, captured the available Google generative AI beta figures and added both to the baseline. New Bing property reports are processing. |
| 2026-12-23 | A06–A18 | Proposed | Next implementation cycle according to the priority list. |
| 2026-12-24 | A06 | Implemented and verified locally | [Comparison page](src/pages/compare.astro) now opens with five family decisions and a sourced six-question table. Retained all 95 current features, prices, search and existing anchors. The guide distinguishes the December 22 comparison review from the December 23 Nubo review and December 24 edit. Build, nine Node tests and static site checks passed. Tested keyboard navigation, filtering, repeat jumps and sources in Chromium and WebKit at 320, 390 and 1280 px. Both tables work without JavaScript. Publication and index checks remain. |
| 2026-12-24 | A07–A10, A14, A18 | Selection policy updated | Separate internal research from public coverage. Preserve the established hub and switching pairs, select newer apps per task and require recurring demand for new branded pages. At this stage, article research, testing and publication were pending. |
| 2026-12-24 | A07, A08, A09, A11, A14 | Four guides verified locally | Added [four decision guides](#comparison-guide-review-december-24), shared sourced tables, links from relevant articles and both discovery files, and checks for guide summaries, citations and links. Build, static checks, 30 Node tests and browser checks passed. No publication or indexing claim. |
| 2026-12-24 | A10 | Awaiting comparable app trials | The documentation review cannot establish a speed or ease winner. Keep the proposed URL unpublished until the protocol in section 6 has comparable results. |

Remaining decisions include the release owner for production checks, the A10 device study and ownership of recurring evidence review and outreach. The local articles use US English. Publication, index inspection and measurement remain separate from local verification.

### References and companion documents

- [Original recommendation and GEO discussion](https://chatgpt.com/share/6b2c4ef9-7e98-83e8-b6ac-60633812e139)
- [Website SEO/GEO audit, technical follow-up and fast-moving competitor discussion](https://chatgpt.com/share/6b2c4ea2-fe10-83e8-a4a0-bd1746048df3)
- [Nubo Dec 22 feature comparison audit](docs/app-discovery/feature-comparison-audit-2026-12-22.md), [December 19 discovery plan](docs/app-discovery/06-discovery.md), [earlier SEO plan](seo-improvement-plan.md), [keyword inventory](docs/seo/keywords.csv), [content strategy](content_strategy.md), [search-indexing guide](search-indexing-setup.md), [tools strategy](tools_strategy.md), [analytics baseline and funnels](plausible-setup.md), [site reference](nubo_static_site_implementation_brief.md)
- [Google SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [Google generative search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Google recrawl instructions](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), [OpenAI crawler roles](https://developers.openai.com/api/docs/bots)

