# Nubo website revamp | Implementation plan

**Edition 04 · 19 December 2026 · Ready for a multi-agent implementation session**

> **Start a new session in `nubo-web` with this instruction**
>
> Read `AGENTS.md` and `docs/website-revamp/IMPLEMENTATION.md`. Execute the full redesign in this working tree with multiple agents. Lead the creative reviews, implement the Astro site, inspect it in browsers, revise it and verify every route and build variant. Preserve my current work. Continue through the final review without waiting for routine approvals. Leave the result local for my review.

The deliverable is a working, cohesive website. Start with a real homepage, a real article and the existing comparison interaction. Resolve their visual direction together, then carry it through the entire site. A plan, a fresh set of mockups or a polished homepage alone leaves the job unfinished.

**Reading map** · [Creative brief](#1-what-the-team-is-making) · [Starting state](#2-start-from-the-working-site) · [Agent assignments](#3-direct-the-team-in-rounds) · [Design and assets](#4-foundation-and-art-production) · [First build](#5-build-the-first-three-experiences-together) · [Route work orders](#6-carry-the-direction-through-every-route) · [Tests](#7-search-accessibility-and-validation) · [Handoff](#8-handoff-to-the-owner)

## 1. What the team is making

**Care. Clarity. Confidence.**

**Beautifully simple. Remarkably intelligent. Privacy by design.**

Nubo should feel like a premium parenting magazine made by people who know the app and the little device beside the bed. A reader sees a baby wide awake, finds the exact nap that just ended and knows what the next caregiver can see. The connection between that face, Nubo’s Sleep icon and the family’s actual question is the identity.

| Pillar | What the reader should experience | How to earn the tagline |
| --- | --- | --- |
| Care | “You know why I missed that feed.” A tiny hand grips a thumb. There is no free hand for a phone. | **Beautifully simple.** Show how to log it later in one short, familiar example. |
| Clarity | “I can see what it understood.” The parent’s words sit beside the time, amount and type of feed. | **Remarkably intelligent.** Show the review step before saving. Let the details make the case. |
| Confidence | “I know who can see this, and I can choose what works for us.” | **Privacy by design.** Separate a private pump session from the bottle a caregiver sees. Invite parents to compare Nubo with a competitor on their own terms. |

Use the three taglines verbatim, in order, together once in the home story where the examples give them meaning. Carry the pillars through decisions on every page. Avoid repeating a three-card manifesto across the site. Keep the language plain enough for an exhausted reader and precise enough to quote out of context. Let expression, composition, color and scale bring the energy. Humor is optional.

### Visual brief to open before coding

Read the local [Website identity, Edition 04](../../output/pdf/nubo-website-identity-v4.pdf) if present. It is in ignored output. These page renders travel with this plan. Inspect them visually. They are internal references, never production assets.

| Open | Decision |
| --- | --- |
| [Magazine direction](references/edition-04-p4.jpg) · [Growth details](references/edition-04-p18.jpg) | Match the portrait quality, texture and purposeful crop. Keep the hand, face or button that explains the moment. |
| [Sleep icon](references/edition-04-p8.jpg) · [Type and color](references/edition-04-p9.jpg) | Use the native product vocabulary. Ignore the palette in the old brand guidelines. |
| [Article openers](references/edition-04-p7.jpg) · [Voice demonstration](references/edition-04-p23.jpg) | The image sets the situation. A real screen answers the question. |
| [Comparison decision](references/edition-04-p13.jpg) · [Privacy and pricing](references/edition-04-p25.jpg) | Keep the comparison bar and ChatGPT option. Qualify prices and privacy statements beside the claim. |
| [Desktop study](references/edition-04-p20.jpg) · [Phone study](references/edition-04-p21.jpg) | Start with the nap composition. The studies predate the decision to keep the bar. Recompose the header and opening for it. |

![Earlier study of a sleeping Nubo face and a delighted baby connected by a 41-minute nap. Restore the comparison bar when implementing.](references/edition-04-p20.jpg)

**Direction versus discretion.** The magazine look, pillars, taglines, accessible language, lifestyle storytelling, real product demonstrations and visible ChatGPT comparison are settled. The nap cover, exact headline, section order, crops, spacing and component names below are implementation defaults. Improve them when side-by-side browser evidence supports the change. Preserve a clearly recognizable Nubo idea and record why it changed.

## 2. Start from the working site

Read the current files on disk. At planning time the working tree includes extensive edited, deleted and untracked files, including much of the app experience. A checkout of HEAD alone loses that work. Keep agents in this same working tree with exclusive file assignments. Do not reset, clean, stash, revert user changes, resurrect deleted components from older briefs, or overwrite another agent’s changes.

- **Authority.** Follow current user instructions and repository rules. Use this plan and Edition 04 for creative direction. Use the working code for behavior and released claims. [App discovery](../app-discovery/README.md) provides earlier research and regression cases. Its bottle-first opening and proposed release order have been superseded. Do not restart that project.
- **Read first.** [BaseLayout](../../src/layouts/BaseLayout.astro), [Header](../../src/components/Header.astro), [home](../../src/pages/index.astro), [product facts](../../src/data/productFacts.ts), [destinations](../../src/data/destinations.ts), [media](../../src/data/discoveryMedia.ts), [comparison](../../src/components/CompareBar.astro), [article](../../src/components/editorial/Article.astro), [build integration](../../astro.config.mjs) and [checks](../../scripts/check-site.py). Inspect sibling components before replacing them.
- **Product names.** The current site uses Nubo Baby Tracker, Nubo Plus and Nubo Remote. Preserve genuine store labels where needed. Use the dated, platform-specific price and access records. Older documents contain inconsistent Premium, pumping and hardware claims. Do not carry those into the new design.
- **Scope.** Keep Astro 4, static output, MDX, self-hosted Quicksand, direct external destinations, GitHub Pages and existing privacy-friendly analytics. No new commerce routes, framework migration, tracking pixels, account flows, new campaigns, Care launch, deployment or changes to external services. Keep the native apps, Growth library, source artwork and their caches read-only.
- **Baseline.** Record `git status --short`, current routes, anchors, metadata and known issues. With Node 20 and existing dependencies run `npm run build`, then `python3 scripts/check-site.py dist`. Use `npm ci` if dependencies need installation. Start `npm run dev` on the assigned local port. Capture the current home, app, Caregivers, a caregiver article, Compare with its dialog, pricing and Remote at 390 and 1440 px. Save evidence under `output/review/website-revamp/before/`. Do not overwrite prior reviews.

On 19 December the default build passed with **72 HTML pages, 69 sitemap URLs and two redirects**. The local candidate and each single-platform Imprints candidate passed with **73, 70 and two**. There were **42 blog posts and one guide**. Regenerate the inventory if the working tree changes. Explain any loss of routes or anchors before accepting the result.

## 3. Direct the team in rounds

The lead owns the whole outcome, the home composition and integration. Use up to three other active agents at a time when slots allow. Rotate roles as tasks finish. Keep one writer per file. Each role owns its files only during its assigned round. Explicitly return ownership to the lead before reassignment. Give each agent its work order, reference pages, files, dependencies, product constraints, test cases and a request to challenge one weak decision. Ask for changed files, screenshots, unresolved questions and evidence on return.

When assigning a task, copy this pattern and fill in the specifics.

> You own [files] for [round]. Read the implementation plan, the relevant reference images and current code. Deliver [parent outcome] on [routes]. Preserve [dependencies and release states]. Coordinate shared edits with the lead. Inspect the result at [sizes] using the shared server. Return evidence, the weakest remaining choice and your recommended change. Do not touch unrelated work.

The lead keeps a short table in `output/review/website-revamp/status.md` with work order, owner, files, status, evidence and next action. Record current baseline, design decisions and outstanding issues there so another session can resume. Only the lead runs builds, manages shared dev servers and integrates shared edits. Workers can inspect the same server and write separate screenshots. Avoid concurrent Astro builds writing into the same cache.

| Round | Lead | Agent A | Agent B | Agent C | Exit condition |
| --- | --- | --- | --- | --- | --- |
| 0. Inspect | Inventory and baseline | Art director selects native assets and crops | Parent reviewer reads home, article and comparison on mobile | Search and product editor checks claims, links and gates | Share the specific problems to solve. Decide the opening, article and comparison priorities. |
| 1. Build a complete example | Home and nap composition | Foundation, header and comparison bar | Art sources, responsive assets and image helper | Article template and three pilot stories | Real pages work together on mobile and desktop, including the ChatGPT path. |
| 2. Critique and revise | Compare screenshots, resolve tradeoffs and direct fixes | Independent creative critique | Tired parent and caregiver critique | SEO, answer quality and accessibility critique | At least one revision and a second inspection. Resolve the first screen before replicating it. |
| 3A. Extend | Finish home, refine shared rules | App and caregiver journeys | Remote, gift, Alexa and conditional Imprints | Resources, indexes and remaining article art | All assigned pages have deliberate layouts, coherent examples and tested mobile crops. |
| 3B. Complete | Integrate and review every route | Privacy, pumping, pricing and support | Comparison hub, pair articles and Talli | About, metadata, social previews and discovery | All routes accounted for. No overlaps with 3A writers. |
| 4. Verify | Own builds, fixes and final report | Design and responsive review | Parent tasks, keyboard and interaction tests | Search, evidence, crawl and release audit | Fix findings, rerun relevant tests and deliver an inspectable local result. |

Use fresh reviewers where possible in rounds 2 and 4. Have reviewers first inspect screenshots without hearing the designer’s defense. Then share each other’s strongest objections with the makers. Require a response in the form “keep or change, why, evidence after revision.” Record rejected suggestions too when they affect direction. Treat agent feedback as simulated critique. Never report user testing that did not occur.

### Review questions that change the design

1. **Creative director.** Cover the logo and store badges. What specifically says Nubo? Does each opening tell a different story? Point to anything that looks interchangeable with another tracking site. Compare the hero, article and pricing page side by side.
2. **Parent on a phone.** In five seconds, what is free, which phones work, is hardware required and where would you tap? Can you tell when the nap ended, who sees the pump session and how to get another opinion? Quote the exact phrase or crop that confused you.
3. **Search and product editor.** Read only the rendered HTML with imagery and scripts unavailable. Can you state the product, platform, cost, action and limit accurately? Compare that answer to the page, metadata, schema and both text exports. Which statement might be quoted too broadly?
4. **Lead.** Keep the lively composition if it passes the comprehension test. When space runs short, tighten navigation, crop and secondary copy first. Keep the app explanation, store destinations and comparison accessible. Recheck at small sizes.

### How the lead should handle a disagreement

For example, the art director may want the cover to fill the phone while a parent reviewer cannot see the store badges. Have the maker try a shorter crop and a tighter header on the same 390 px screen. Compare the two versions with the bar present and the same text size. Choose the version where the baby’s expression, free app offer and next action all survive. Apply the winning rule to similar pages only after checking their content.

## 4. Foundation and art production

### A. Shared design and navigation

Own `src/layouts/BaseLayout.astro` and the following files in `src/components/` for round 1. Update `Header.astro`, `Footer.astro`, `MobileStickyCTA.astro`, `StoreLinks.astro` and `CompareBar.astro` together. Agree with the lead on token names, container widths and focus treatment before other agents consume them. Keep the existing shared classes viable during migration.

- Start from the app canvas **#FAF4E8**, ink **#192129** and launch slate **#2E6073**. Use native Sleep **#7654B3**, Formula **#BD514B**, Nursing **#AC497A** and Pumped milk **#237F83** where the event actually appears. Derive accessible foregrounds and focus colors. Label each event with text or its icon as well as color. Leave native screenshots faithful.
- Use the actual horizontal mark, clear space of at least one eighth its width and a rendered width of at least 64 px. Keep the wordmark and store badges undistorted. Use Quicksand for headlines, questions and figures, system sans for reading, Georgia italic sparingly for speech. Start near 36–44 px for the mobile display, 56–76 px on wide screens, body 17–19 px with comfortable leading and roughly 60–70 characters per line. Test real titles and zoom. These are starting sizes.
- Establish a wide image area, a narrower reading column, a clear grid for paired examples and a compact factual layout for pricing or policy. Use comfortable margins, hairline rules, space and a deliberate change of scale. Vary the rhythm. Remove repetitive gradients, pill labels, floating shadows, identical rounded cards and centered slogans where they add no information.
- Preserve the skip link, menu, feature deep links, keyboard navigation, store picker, direct links and route-specific sticky behavior. Budget for the header, comparison row, safe areas and sticky CTA together. Do not let them hide anchors, controls or a focused item. Keep the CTA out of the way when equivalent actions are visible.

### B. Find the actual art and make it portable

The art owner supplies a small, typed local media map and responsive picture helper if the existing media helpers are insufficient. Agree on `src/data/editorialMedia.ts`, `src/components/EditorialPicture.astro` and `public/images/editorial/` or an equally small shared solution. The lead owns any changes to existing shared data files. Provide a stable key, variants and sizes, dimensions, mobile and desktop focal points, accessible description or deliberate decorative treatment, and source provenance outside the public bundle. Keep the production build self-contained.

| Story | Growth artwork under `library/artwork/` | Product evidence |
| --- | --- | --- |
| A short nap | `expect-grin.jpg` | The native Sleep icon, `sleep-history`, Remote Sleep and Awake buttons |
| Someone takes over | `handoff.jpg`, `share-shift.jpg` | `handoff-owner` and `handoff-partner` |
| Hands full, remembered later | `tap-thumb.jpg`, `onehand.jpg`, `voice-mic.jpg` | `voice-review` or `voice-result` |
| A private record | `privacy-yours.jpg` | `private-pump` and `shared-milk` |
| Feature or editorial detail | `why-life-signature.jpg`, `why-life-pillars.jpg`, `laugh-socks.jpg`, `rhythm-week.jpg` | Use the real `journal-rhythm` chart to explain what the app shows. |

The Growth catalog is in `../nubo-growth/data/media.json`. The logical path may have no local file in the library. This read-only lookup worked at planning time. Run from the repository root.

```sh
python3 - <<'PY'
from pathlib import Path
import json
growth = Path('../nubo-growth')
catalog = json.loads((growth / 'data/media.json').read_text())
cache = Path.home() / 'Library/Caches/NuboGrowth/media/v1'
for key, item in catalog.items():
    if not key.startswith('library/artwork/'):
        continue
    digest = item['sha256']
    local = growth / key
    path = local if local.is_file() else next((cache / digest[:2]).glob(digest + '.*'), None)
    print(key, path or 'unavailable')
PY
```

- Native SVGs are in `../NuboIOS/Nubo/Assets.xcassets/Events/ic_event_sleep.imageset/Icon_Sleep.svg` and `ic_event_awake.imageset/Icon_Awake.svg` under the same Events directory. Check the native shapes before changing the treatment. Use `public/images/remote/`, `public/images/discovery/app/` and `src/data/discoveryMedia.ts` for product proof. Amazon A+ source is in `../Visuals/AmazonListing/A+/`. Look to the [Brand Store](https://www.amazon.com/stores/Nubo/page/F60EB7DD-FA56-48CB-8154-EF9D5460C7BC) for the night-to-morning story. Recheck any claim carried across.
- Inspect original pixels. Choose unlettered masters. Do not bake headlines into web art, trace a PDF page, substitute a generic emoji for Nubo’s face, invent UI, or portray generated families as customers or the founder. Check anatomy, care context, visible data and the actual button shown. When a master is missing, use a suitable approved local alternative, document the gap and keep going.
- Copy selected sources to a local working area before any processing. Never write through symlinks into a cache. Export only useful responsive derivatives into the site. Use WebP with accurate `srcset`, `sizes`, intrinsic dimensions and art-directed crops when needed. Load the likely LCP image eagerly. Lazy-load below the fold. Keep tiny previews out of large slots and full-size portraits out of thumbnail lists.
- Review at 320, 390, 768 and 1440 px. Keep eyes, hands, device edges and essential UI visible. For each image, state what the parent learns. Remove decorative repetition. Avoid bundling the entire Growth library or shipping images for unavailable features. Check the build pruning logic before adding conditional assets.

## 5. Build the first three experiences together

### Home · Lead owns `src/pages/index.astro` and the new nap composition

The current opening uses a dark gradient, a question about the last bottle and an interactive clock. Move that valuable handoff lower on the page. Use the recognizable nap as the cover. Keep one H1 and let someone who never plays a demo understand the app.

| Reading order | What to implement | Acceptance test |
| --- | --- | --- |
| 1. Masthead | Existing navigation, app access and compact comparison row. | Someone can compare before scrolling. Opening either menu leaves the other controls usable. |
| 2. Cover | Native Sleep face on violet, delighted awake baby on a rich orange field, one quiet central time marker. Render “Nap 41 min” as real text. Keep the two expressions legible on a phone and clear of the seam. | The mark connects the two states. Nothing obscures the eyes. If the art disappears the information survives. |
| 3. Product and action | Start with **A free baby tracker you can share**. Follow with “Log feeds, sleep and diaper changes on one timeline. Invite unlimited caregivers for free on iPhone and Android.” Keep both official badges and “The app works without Nubo Remote.” | At 390 × 844, aim to see the main idea, both store actions and the compact comparison control at default text size. Shrink the visual before shrinking the type or hiding a control. |
| 4. The answer | **When did that nap end?** “At 9:55 am. In this example, the baby slept from 9:14 to 9:55 am.” Show `media['sleep-history']` at readable size. | Exactly 41 minutes everywhere. Caption it as an example, never a recommended sleep duration. |
| 5. A different moment | Transition clearly to an overnight bottle. Reuse `HandoffDemo.astro` for the 3 oz entry at 2:14 AM on another phone after sync. Show the value to a solo parent too. | The second example cannot be mistaken for part of the nap. The time and amount survive with JavaScript disabled. |
| 6. What Nubo understands and shares | Place the taglines where they introduce the product stories. Demonstrate voice review and the difference between a private pump record and a shared bottle. Use short links to the deeper pages. | A parent can state what happens before saving, who sees a saved entry and what requires sign-in. |
| 7. Decisions | Integrate eligible Imprints in the story when active. Keep switching help, comparison, free versus Plus, optional Remote and closing store links. | No blank module when a feature is off. The free route stays obvious and Remote stays optional. |

Preserve live deep links including `#three-ways`, `#caregivers`, `#privacy`, `#buy` and gated artwork anchors. They can point to redesigned sections. Do not enumerate a fixed number of ways to log. Do not duplicate the hero image for different breakpoints or require an autoplay sequence. The time marker is editorial artwork, distinct from the unaltered product screen below.

### Editorial pilot · Article owner

Start with the slugs `baby-tracking-for-grandparents`, `catch-up-baby-logging-after-the-fact` and `pumping-tracker-private-data`. Pair the first with the grandparent portrait, the second with the occupied thumb and the third with a quiet close detail. Inspect the actual MDX and the [three examples](references/edition-04-p7.jpg). Keep a plain H1 and a useful first paragraph near the image. Compare the three pages together at phone width.

The current `Article.astro` has a single fixed-size image slot with empty alt text. At planning time no post or guide sets `heroImage`. The existing `articlePreview()` assets are for sharing and may contain headlines. Add a shared slug-to-image lookup with deliberate crops and alt handling, or extend both collection schemas for typed image data. Resolve the same art in the article, index and relevant resource entry. Preserve explicit frontmatter overrides and a clean text layout when no suitable image exists. Keep social previews separate.

### Comparison pilot · Foundation owner, then comparison owner

**Keep “Ask ChatGPT.”** The reason is confidence. A parent should be able to ask what another app does better and why they might stay. Preserve Nubo’s guide as a first-class alternative. The trust comes from the invitation and control over the question. Avoid presenting the answer as an independent certification or endorsement.

1. Preserve the single `Header.astro` mount below navigation for `/`, `/app/`, `/pricing/`, `/compare/` and the Huckleberry, Nara Baby and Nighp alternative articles. Keep Compare in navigation too. Style the row like a restrained magazine service line. Let a phone open it from a visible “Compare apps” control.
2. After a valid selection, surface **Ask ChatGPT** beside the local choice. Desktop currently hides that path under “More options.” Prefer a direct label that opens the existing preview. Keep the local article or guide link and the current article’s `#comparison-table` jump. Preserve collapse, restoration, mobile choice sheet and keyboard focus.
3. Reuse `src/data/comparisonChoices.ts` and the reviewed question. Explain that Nubo prepared the prompt. Let people inspect, copy and open ChatGPT, or copy manually and decide what to paste. Preserve the request for current sources, uncertainties and a reason to choose or keep either app. No automatic submission, prompt in a URL, API request, user data or custom text in analytics. Leave the prompt out of page metadata.
4. Preserve presets, ten suggestions, custom app validation, ambiguity handling, the Nubo pricing branch, clipboard-denied fallback, manual prompt and no-script links. Keep the comparison dialog usable above mobile keyboards. Consult [interaction notes](../app-discovery/05-ask-chatgpt.md) for edge cases. Do not replace the working flow with a bare external link.

## 6. Carry the direction through every route

Each work order includes the page, its states, scoped styles, relevant copy, links and screenshots. Shared file edits go to the named owner. Reuse the existing implementation for behavior. Avoid laying the same hero and card grid over every route.

### 3A · Product and editorial work

| Owner and files | Page decisions and proof |
| --- | --- |
| App · `app.astro`, `HandoffDemo.astro` | Lead with the difference between a tap now and speaking later. Show Quick Log and the exact spoken example, “She had three ounces of formula at 2:14 AM.” Place the review screen beside it. Preserve English, offline, review, save and sync distinctions. Keep sleep history, optional forecasts, sharing, Watch, Journal, import, releases and download anchors from `destinations.ts`. Retest the home demo after any shared change. |
| App · `caregivers.astro`, `SharingDemo.astro`, `SharingPhones.astro` | Show a recognizable change of shift and the same 3 oz, 2:14 AM entry on iPhone and Android. Explain separate sign-ins, invitation and sync. Keep the interactive setup, permissions, free caregivers and billing distinctions. Check the printed and no-script versions. |
| Hardware · `device.astro`, `RemoteNap.astro`, `PlusFollowsDevice.astro` | Give a real in-hand Remote space on the page. Demonstrate Sleep at 9:14, Awake at 9:55 and Bluetooth sync when a paired phone returns. Preserve replay, manual stepping, reduced motion and a static explanation. Clarify pairing, qualifying sync and optional Plus access. Direct purchase to Amazon. |
| Hardware · `gift.astro`, `alexa.astro` | Give the gift buyer a concrete bedside use, contents and setup. Give Alexa a hands-busy situation and a supported command. Keep the linked account, internet, Amazon service and Plus requirements clear. Link directly to the correct marketplace or skill. |
| Hardware · `[imprints].astro`, `ImprintsPreview.astro`, `components/imprints/*` | When available, treat the gallery like an art feature. Keep its samples, complete-period requirements, personal export conditions, platform-specific badges and full-image viewing. Coordinate home and app placements. Check omissions in the default build. |
| Editorial · `resources.astro`, `pages/blog/**`, `pages/guides/**`, `components/editorial/**`, `BlogLayout`, `GuideLayout`, `data/editorial.ts` | Lead Resources with a real question, one short answer, a guide and a small related selection. Give indexes a considered lead and a varied, readable list. Preserve all seven categories, guide navigation, article headings, bylines, table of contents, printable tools, related actions and bookmarks. |
| Editorial · `src/content/**` except the three alternative articles | Read [content strategy](../../content_strategy.md) before post work. Review every slug and give each a purposeful opening. Default to a Growth-quality lifestyle image for a relatable situation. For a technical comparison, sensitive topic or practical checklist, choose a more helpful product example, diagram or quiet text treatment and record the reason. Keep an inventory of slug, art choice, mobile crop and review outcome. Avoid recycling a single portrait across the collection. |

Keep historical slugs, original publication dates, intentional suppression of CTAs, medical citations and meaningful article structure. Limit rewrites to the redesign and corrections supported by evidence. Check changed health statements with authoritative sources. Follow the writing workflow for substantive post edits. Keep the conditional version of the sleep article and its different social preview intact. Never manufacture testimonials, dates or price comparisons.

### 3B · Trust, choices and discovery

| Owner and files | Page decisions and proof |
| --- | --- |
| Trust · `privacy.astro`, `exclusive-pumping.astro` | Start with who sees what. Show a private 4 oz session and a separate shared 3 oz bottle. In the current public build put iPhone and sign-in in the first answer. Explain saved transcripts, sharing, backup and offline behavior accurately. Check every qualification against the current platform logic. |
| Trust · `pricing.astro`, `AppFeatureComparison.astro`, `CaregiverEconomics.astro` | Answer “Does each caregiver need a subscription?” first. Make the free plan, Plus, Preview, renewal, cancellation, exports and Remote relationship easy to scan. Place the storefront, currency and interval immediately beside the price. Use the data in `destinations.ts`. Do not infer a Google Play or Amazon price. |
| Trust · `faq.astro`, `contact.astro`, `privacy-policy.astro`, `terms-of-use.astro`, `404.astro` | Apply typography and navigation with restraint. Keep the first answer or contact method easy to find. Preserve existing contact channels, legal meaning, canonical URLs, noindex behavior and accessible FAQ controls. Flag legal inconsistencies separately. |
| Comparison · `compare.astro`, `compare/talli.astro`, `Comparison*.astro`, `competitorFacts.ts`, the three `free-*-alternative.mdx` files | Give each comparison a clear household question, a defensible reason to choose either app, a reason to stay, dated evidence, migration limits and readable tables. Make Nubo’s authorship clear. Keep app, hardware and paper choices distinct. Use original article URLs. Reverify any changed competitor claims with primary sources. Test the shared bar against all three presets. |
| Discovery · `about.astro`, social assets, `appSchema.ts`, `discoveryText.ts`, `llms*.txt.ts` | Lead About with Divya’s existing attributed words and the specific missed-feed problem. Keep any illustrative family image clearly separate from her identity. Align search descriptions, share images, alt text, text exports and visible pages. Replace the old bottle-first home social treatment with the chosen cover. Send any shared BaseLayout and global metadata edits to the lead. |

**Lead retains ownership of** `productFacts.ts`, `destinations.ts`, shared media and pricing data, configuration, build scripts, redirects and final integration. Review changes to common components on every consuming page. Preserve the working `/support/` to `/contact/` and `/how-it-works/` to `/` meta refreshes. Keep the original `/`, `/privacy-policy/`, `/faq/` and `/contact/` addresses exactly.

## 7. Search, accessibility and validation

### The page must answer without the picture

- Write US English, sentence case and direct labels. Use one descriptive H1 on each content page and short, specific answers below meaningful headings. Explain each product using its real name before relying on shorthand. No em dashes, vague wordplay, guilt, medical promises, unsupported rankings or made-up superlatives.
- Keep the home title “Nubo Baby Tracker | Free Feed, Sleep & Diaper Tracking” if still accurate. In the opening, cover feeds, sleep, diapers, free sharing, iPhone and Android. Use visible HTML for the nap duration, prices, eligibility, platform limits and next action. Do not place a key fact only in a screenshot, animation, carousel or closed dialog.
- Check unique titles and descriptions, trailing slash canonicals, OG and Twitter images, JSON-LD matching the visible answer, breadcrumbs, `Article` dates and publisher, FAQ parity and supported app/product offers. Reuse `BaseLayout`. Do not promise rankings or AI citations. Verify real built `llms.txt` and `llms-full.txt` against public pages and gates.
- Keep direct App Store, Google Play, Amazon and Alexa destinations from the existing source. Use protected external links with `target="_blank"` and `rel="noopener noreferrer"` where required. Preserve the existing Plausible events, safe identifiers, placement values and no-script experience. Do not send test events to production services.

### Local build matrix

The lead runs this sequentially from the repository root after integration. These commands exercise the current platform filtering. Use a fresh ignored output directory for each run. Adapt the expected default only if verified release facts have actually changed. Never flip the release ledger or alter CI to make the tests pass.

```sh
(
  set -e
  unset NUBO_CANDIDATE NUBO_CANDIDATE_IMPRINTS
  mkdir -p tmp
  run_dir=$(mktemp -d "$PWD/tmp/website-revamp-XXXXXX")
  echo "$run_dir"
  npm run build
  python3 scripts/check-site.py dist --imprints off

  NUBO_CANDIDATE=1 npm run build -- --outDir "$run_dir/both"
  python3 scripts/check-site.py "$run_dir/both" --imprints both

  for platform in ios android
  do
    NUBO_CANDIDATE=1 NUBO_CANDIDATE_IMPRINTS="$platform" npm run build -- --outDir "$run_dir/$platform"
    python3 scripts/check-site.py "$run_dir/$platform" --imprints "$platform"
  done
)
```

Run locally outside GitHub Actions. The both-platform case deliberately leaves `NUBO_CANDIDATE_IMPRINTS` unset. The candidate flag exposes other pending capabilities too. Inspect forecasts, access sharing, pumping qualifiers, imports and all conditional links in each relevant state. Verify no disabled gallery route, artwork, index entry or claim leaks into default output. Keep `dist/` as the normal public build.

The checker covers many routes, internal references, historical bookmarks, badges, redirects, sitemap parity and Imprints. Add focused regression coverage where valuable. It does not judge the design, interaction quality or accuracy of the claims.

### Browser test sheet

Use `npm run dev` during iteration and `npm run preview` for the final public build. Inspect a locally served candidate build too. For example, serve the built candidate from its output directory with `python3 -m http.server 4174 --bind 127.0.0.1 --directory "$run_dir/both"` using the actual directory printed by the matrix in place of `$run_dir`. Use available browser automation for coverage and open the saved screenshots at reading size. Keep new test tooling local unless needed for maintainable repo checks.

| Check | How to demonstrate a pass |
| --- | --- |
| Layout | Crawl all generated HTML at phone and desktop widths for broken images, missing assets, page overflow, duplicate IDs and console errors. Inspect each distinct template at 320 × 568, 390 × 844, 768 × 1024 and 1440 × 900. Add a landscape check. Review long titles, dark sections, photos, badge wrapping, footers and tables. |
| Parent tasks | From Home, find the free app, identify the nap end time and open the right store destination. Follow the handoff, log-by-voice explanation, private pump comparison, plan cost and Remote demo. Confirm no purchase, signup, external submission or live message is needed to test. |
| Comparison | Test desktop and mobile, all seven placements, preset jumps, a listed app without an article, a custom name, Nubo, ambiguous Baby Tracker, blank and invalid input, denied clipboard, close/reopen and keyboard focus return. Inspect outgoing URLs and event payloads with external sends intercepted. No prompt or typed name may leak. Verify the manual route with scripts off. |
| Accessibility | Test keyboard-only navigation, skip links, Escape, focus restoration, readable labels and heading order, screen reader names, 200% zoom, reduced motion and no JavaScript. Aim for 44 px touch controls, WCAG AA contrast and no color-only meaning. Keep horizontal scrolling local to a clearly indicated data table where necessary. |
| Stability and weight | Compare mobile transferred bytes, selected `currentSrc`, layout shifts, largest contentful paint and blocking scripts before and after under the same conditions. Check for duplicate image requests and excessive preload, fonts or JS. Resolve material regressions or explain the measured tradeoff. Record lab conditions separately from field data. |
| Discovery and release | Compare pre/post route and anchor inventories. Validate all JSON-LD parses and matches visible content. Check social images open at the declared dimensions, robots, sitemap and text exports. Inspect normal, gated, printed and no-script pages. Confirm the two redirects and 404 behavior separately. |

## 8. Handoff to the owner

Finish only after the lead has seen the rendered work, resolved regressions and repeated the affected checks. Keep evidence in `output/review/website-revamp/` with a short `report.md` linking to it. Include the following.

- [ ] A working local preview address and the command to restart it. Clearly identify the default build and any separate candidate preview.
- [ ] Before/after mobile and desktop screenshots of Home, App, Caregivers, Remote, pricing, article and comparison. Include the selected-app prompt preview, a privacy example and the available Imprints state.
- [ ] A route and article inventory with intentional exceptions, assets used, source locations and any substitutions. List evidence for any changed public claims.
- [ ] Feedback from the creative, parent and search reviews, the most important disagreement, the decision and a second screenshot showing the revision.
- [ ] Build/check outcomes by variant, tested browser sizes, accessibility and performance findings, remaining limitations and any untested device or live-service behavior.
- [ ] A final diff review that distinguishes existing changes from this redesign. Keep temporary previews and documentation artwork out of the deployed site. Leave the user’s work intact. Do not push or deploy unless separately requested.

Close with a concise summary and direct links to the preview, report and most useful screenshots. If a specific asset or fact is unavailable, use a safe fallback, identify what remains and finish the rest of the site.
