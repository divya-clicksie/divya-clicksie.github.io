# Nubo Imprints · Launch specification

**Owner** Imprints agent for the experience, media agent for exports, product agent for access. The lead owns public availability. This is part of the first complete redesign, including the homepage, pricing and comparisons. The earlier suggestion to relegate it to a secondary example is superseded.

## The story

Parents get something back for all those tiny entries. A log that answers a question tonight can become a picture they will want to keep years from now. Demonstrate it. Do not require a competitor to lack an equivalent feature for this story to work.

> **You logged a week of naps. Look what grew.**
>
> Each flower is a day. Each petal is a stretch of sleep you logged. Nubo Imprints turns your baby’s week into a keepsake.
>
> **Explore the flowers** · Save your original image free in the app.

Include night sleep in the explanation. A more literal heading for landing traffic is **A week of sleep, in seven flowers.** Never imply all sleep was captured. Avoid promising better sleep, a medical insight, or a reward for complete tracking.

### Why it belongs near the top

Start with the free baby tracker, clear store badges and a parent’s immediate question. In the hero example, include a small second path **See what your logs become** with a recognizable portion of the real bouquet. Place the Imprints reveal directly after the saved event example. By the second phone screen a visitor should have seen a practical answer and a keepsake. Cap home Imprints prose at 35 words plus labels. No automatic slideshow. If the main example is a bottle, bridge to **A Week of Bottles** or mark the bouquet as a distinct sleep example. Never animate a bottle becoming a sleep petal.

Once captures are available, test a coherent alternative using one fictional nap across the entire journey. “When did the last nap end?” → logged sleep → partner sees end time → the completed week includes that nap. Match the same fixture and period. Keep the default bottle version until the end-to-end nap example can be proven.

## Check the candidate without waiting to build

The app owner expects review submissions imminently. Build the whole experience against the upcoming app. Do not use age of the storefront description to cut scope. The checks below prevent a CTA pointing to a missing entry point.

| App | Evidence at handoff | Verify in actual release candidate |
|---|---|---|
| iOS | `NuboIOS/Nubo/iOSApp/Classes/BaseClass/HeaderConstant.swift` around line 177. At `f4ff6a9e`, HEAD enables `BabyHubImprintsCardEnabled` only in Debug. The working copy sets it true without that condition. `BabyHub/Presentation/ViewModels/BabyHubViewModel.swift` filters the card. Local `Navigation/AppRouter.swift` handles `nubo://imprints`. | Compare the submitted revision and build configuration with the local changes, including route dependencies. Verify the visible card, gallery, access, original export, cancellation and return. Never assume a dirty worktree went into an archive. |
| Android | `NuboAndroid/app/src/main/java/com/clicksie/nuboapp/common/FeatureFlags.kt` around line 99 at `a078437c` returns `BuildConfig.DEBUG` from `isImprintsEnabled()`. `feature/babyhub/domain/model/BabyHubModels.kt` and `navigation/ImprintsNavigation.kt` use it. | Confirm the distributed release variant exposes both the card and navigation. A Debug screenshot or a Plus carousel listing cannot settle this. Route any discrepancy to the app owner, leave the mobile repositories untouched. |

Use the shared availability record from the lead. Both ready → show both stores for Imprints. Only one ready → name that platform directly on each Imprints claim and its feature-specific CTA. Retain both ordinary app links elsewhere. Neither ready → keep the completed page and embeds in preview. Public build must exclude unavailable feature claims from navigation, sitemap, text mirrors, metadata and links. Switch visibility with one build-time decision when the first platform is ready. Do not imply that the app, forecasts or free tracking are restricted when only Imprints is delayed.

## Art that exists today

Start in `/Users/guru/Projects/Nubo/NuboIOS/aso/creative/nubo-imprints/`.

| File or source | Use |
|---|---|
| `announcement/seven-nightflowers.png` | Inspected actual app rendering, 1280 × 1600. Fictional week 4. Seven numbered teal and orange flowers on warm paper, dots, key and logo. Use as the definitive first proof and full view. No need to wait for a simulator. |
| `README.md`, `announcement/index.html`, `announcement/feed-1.jpg`, `feed-2.jpg` | Reference for the reveal and campaign. Extract the idea, avoid duplicate social CTAs or baked-in captions. Event dates are proposals. |
| `card.jpg`, `details.jpg` | Illustrated campaign with paper flowers and a bunny. Optional editorial art. Never label this a generated personal Imprint. |
| `sleep-mandala/README.md`, `sleep-mandala/card.jpg`, `sleep-mandala/details.jpg` | Campaign compositions using 30 fictional days. Obtain an actual complete in-app export with day numbers and key for an interactive proof. |
| `NuboIOS/NuboTests/Imprints/`, Android `app/src/androidTest/java/com/clicksie/nuboapp/feature/imprints/` | Locate fictional fixtures and rendering tests. Reproduce only through authorized sample or test paths. Never read a family database, cloud backup or real CSV for the site. |

Media agent supplies an uncropped source reference, responsive WebP versions, alt text, build, design, period, fictional origin, sharing clearance and dimensions. Keep originals outside the site unless needed. No photo of a real child is required. Put strategic assets under `public/images/discovery/imprints/` in the future implementation. Use a deliberately framed preview, full piece available on tap and in static HTML. Preserve the typography and proportions inside the native artwork. Use Quicksand outside it. Record any crop, do not move petals, invent logs, remove dots or recolor the original.

## /imprints/ is a first-class product page

**Title** Nubo Imprints | Turn Baby Logs Into Keepsake Art  
**Description** See a week of sleep bloom into seven flowers. Explore art made from baby logs, save your original image free and see what you can personalize with Plus.  
**Primary search intent** baby sleep artwork, baby tracking keepsakes, visualize baby sleep data. These are hypotheses, never invented search volumes.

| Order | Reader’s question | Page answer and interaction |
|---|---|---|
| 1 | What is it? | “A week of sleep, in seven flowers.” Large genuine example, label “Fictional week 4”, short explanation and direct store actions for available platforms. Optional in-page “Read the bouquet.” |
| 2 | How did my records make this? | Choose a numbered day. Outline the corresponding flower, show an enlarged detail and a sentence explaining the petals. Show the full print on request. All meaning available without tapping. |
| 3 | Does it work for something besides sleep? | Curate three to five distinct native examples. Lead with a week of sleep, a month of sleep, bottles and a quilt or growth design. One plain caption and eligibility per example. No grid of 20 tiny cards. |
| 4 | What if I’m new? | “Explore sample Imprints first. Once a week of your baby’s life ends with a completed sleep logged, look for your own bouquet.” Give the tested path through the baby tab. Include how existing eligible history works. No pledge of instant personal art. |
| 5 | What can I keep for free? | “Save or share an original PNG of your own keepsake for free. Plus adds personalization and print-ready PDFs.” Explain non-exportable in-app samples and any design-specific exceptions. Link /pricing/#imprints. |
| 6 | Who can see it? | “Look over the name, dates and routine on the picture before you share it.” Explain account-private pump time can appear on a chosen artwork. Link /privacy/#imprints and /caregivers/#nursing. |
| 7 | How do I start? | Appropriate direct badges. Returning users get a brief path to the card. Confirm app links separately per OS. Do not send first-time visitors to a bare custom URL scheme. |

Keep essential captions, Free vs Plus, eligibility, privacy and links server-rendered. No lead form, file upload, sign-in, microphone, payment, image generation service or baby data on the website. A native sample being non-exportable does not require disabling browser shortcuts on a public fictional illustration.

### Demonstration states and acceptance

1. Default full image with “One flower per day. Longer petals show longer stretches of logged sleep.” Render a real figure and caption. On compact screens, display the seven accessible day controls in a row or two beside the image. Text-only “Read the key” works without scripting.
2. **Explore a day.** Buttons 1–7 or a native select change a labeled detail view. Bind to the actual native image. Approximate flower centers on the inspected 1280 × 1600 original in day order are (184,546), (306,291), (485,498), (637,199), (788,487), (956,289), (1093,548). Recheck each at export time. Position as fractions of the uncropped image, with keyboard-operable equivalents. No tiny tap-only dots.
3. **Decode a mark.** Demonstrate one long and one short petal visually. “A dot marks sleep across midnight.” Show “A ring means no sleep was logged” as a key, never as proof that baby was awake. Do not attach a duration to a petal without the exact fixture. Use a separate verified example to show a missing day if needed.
4. **See the source.** Optional comparison between a real app sleep history and the exact resulting artwork. Only ship when records match. Do not simulate the mobile algorithm in JavaScript. No random synthetic night pattern represented as an app result.
5. **Explore another design.** Update heading, image, caption and eligibility together. Keep navigation reversible. Use accessible labels, selected state and focus return. No automatic motion or tracking of chosen days.
6. **Fallback.** If only the existing flower print is available, ship a complete single-design reading experience and a captioned list of other verified designs. Never publish placeholders, sketches passed off as native art or a gallery that depends on JS. Full gallery remains assigned until captured.
7. Test at 320, 390, 768 and 1440 px, 200% zoom, keyboard and reduced motion. The artwork, period and key remain legible in the full view. On the home route lazy-load below the fold. On /imprints/ reserve 4:5 space and prioritize the hero if it is the LCP.

## Design inventory for the future media agent

The current enums in `Nubo/iOSApp/Imprints/Domain/ImprintDesign.swift` and Android `feature/imprints/domain/ImprintDesign.kt` distinguish 16 history designs and four parent-authored templates. Verify their actual availability before publishing counts. Confirm titles with iOS `en.lproj/Localizable.strings` and Android `res/values/strings_imprints.xml`. Eligibility varies with the design, child profile, permissions, available data and completed periods.

| Design key | What it shows | Capture decision |
|---|---|---|
| seven-nightflowers | A day per flower and sleep stretch per petal, after an eligible completed life week | Lead. Show original and key. |
| week-of-bottles | One bottle per feed, including expressed milk, ordered within a completed life week | Connect directly to the last bottle on the homepage. |
| sleep-mandala | Clockwise days. Each ray runs from midnight at center to midnight at rim. Bands show logged sleep in a completed life month | Second sleep piece. Avoid calling it a calendar month or forecast. |
| the-care-quilt | Bottles, changes and solids as stars, flowers and diamonds over a week | Show a sparse week too. Verify the dense-day totals fallback. |
| little-doorframe, arm-day | Length marks and weight illustrations using a completed 3, 6 or 12 month span with qualifying measurements | Longer-term retention story. These are keepsakes, not growth assessments. |
| sleep-barcode, small-hours | Sleep in daily rows, or nighttime bottles as stars | Distinguish sleep logged vs estimated classification. Show missing intervals as gaps. |
| bottle-clock, diaper-clock | Monthly marks stacked by hour | Option for a second feeding or care example. Keep the visual key. |
| room-service, fresh-again, keep-the-change, we-just-changed-you | Windows, a clothesline, stripes or a close pair of changes | Choose one for a light social-to-web moment. Check for personal names and exact timestamps. |
| nursing-ribbons, milk-bar | Logged nursing sessions or nursing and pump time | Restrict public examples to synthetic fixtures. Check owner and invited views, blocked nursing details and private pump total warnings. |
| department-of-translation, i-say-it-too, words-to-live-by, the-giggle-recipe | Words and family jokes entered by a parent | Separate authored templates from log-based designs. No suggestion that Nubo listens for quotes. Verify personal export terms independently. |

## Cross-site handoff

- **Home and /app/** include a real artwork, one sentence, eligibility and a normal link to /imprints/. Keep /app/#imprints linkable from growth campaigns. Include an anchor in the app navigation and a text link from the footer.
- **/pricing/** include an Imprints row in Free and Plus. Explain sample viewing, personal original PNG, personalization by design and PDF separately. Keep CSV exports a distinct free feature.
- **/compare/ and the three existing pairs** add “What can I keep?” Distinguish a native artwork from an ordinary chart, CSV, report or photo journal. Link an actual example. Verify equivalent rival features with first-party sources during implementation. Use “Could not verify” where appropriate. Avoid “only”, “first” or “no other app” without substantiation.
- **/privacy/, /faq/, /resources/ and /gift/** cover recipient control, visible contents, eligibility, where to find the gallery and the difference between an image generated in the app and physical Remote hardware. No promise of printing, shipping or a gift subscription.
- **Discovery** use the same name, thumbnail, platform qualifier and dates across metadata, app feature list, structured data and text summaries. On /imprints/ represent it as part of the Nubo app. Avoid a new standalone store product or misleading art generator schema.
- **Growth** connect the existing illustrated reveal to the matching real design. Use /imprints/ as the eventual landing page for a bouquet placement and /imprints/#sleep-mandala for an actual mandala placement. Preserve original social files and scheduling. No outbound campaign work.
- **Measurement** use finite events for opening the example, changing design, opening the full artwork and clicking a store. Collect no timestamps from baby logs, custom text, photos or child identifiers. Evaluate first saved event and later in-app usage separately. A newborn may need a full week for a personal bouquet. Compare eligible cohorts over a matching window, never interpreting an ineligible first-day user as a failed export.

## Product checks before public exposure

Record each OS, build and result for a new profile with sample only, eligible weekly profile, incomplete month, missing day, favorite design with old qualifying logs, signed-out or limited access where relevant, original PNG on Free after preview, custom and PDF with and without Plus, shared Plus recipient, revoked recipient, hidden nursing details and an artwork with pump totals. Recheck that examples cannot be mistaken for the visitor’s own records. Disclose whether a result came from source, simulator, release build or a public listing. Any mismatch narrows the specific claim until reconciled.
