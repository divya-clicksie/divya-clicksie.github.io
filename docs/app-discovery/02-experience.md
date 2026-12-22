# The app, in one handoff

[Decision memo](README.md) · Proposed experience, not published. Use the [release table](01-evidence.md) for every claim. Bracketed elements are interaction directions.

## The mobile homepage

**Updated launch direction.** Build the entire candidate now. Follow [11 · Imprints](11-imprints.md) for the interactive reveal directly after the handoff, including its own /imprints/ page. Include anchors on the app and pricing pages, a role in switching comparisons and explicit PNG vs PDF access. Apply release qualifications to the public build only.

At 390 × 844, budget roughly 56 px for the header, 56 for the comparison strip, 205 for the category, headline and two lines of support, 100 for badges and secondary action, then show the saved entry. Allow the text to grow. These are composition guides, never fixed heights. At 320 px or with larger type, stack badges and collapse the strip.

```text
nubo                          Get the app    ☰
Compare Nubo with   [Choose app ▾]   Ask ChatGPT

FREE BABY TRACKER FOR IPHONE AND ANDROID

When was the
last bottle?

Log feeds, sleep and diapers with a tap or
your voice. Everyone you invite can check
the same timeline.

[App Store]  [Google Play]
No device required.          Try a handoff ↓

   EXAMPLE                       2:14 AM
   Bottle                           3 oz
   [Your phone]   [Partner’s phone]

   See what your partner sees →
```

Use the real localized badges with accessible names **Download on the App Store** and **Get it on Google Play**. Destination links are the [US Apple app](https://apps.apple.com/us/app/baby-tracker-nubo-newborn-log/id1667461158) and [Google Play app](https://play.google.com/store/apps/details?id=com.clicksie.nuboapp). Place both in the HTML. A desktop QR to the same app page can supplement them. Keep the comparison action visually secondary to the store badges.

### The rest of the page, in order

These are the proposed visible words. Use the sleep and access variants only where verified. Aim for 130–170 words of main copy excluding labels and expanded details. The [live page](https://www.nubotracker.com/) measured about 406 main-region word tokens including interface labels.

| Screen | Copy | What earns the space |
|---|---|---|
| 1B | **A week of sleep, in seven flowers.** Each flower is a day. Each petal is a stretch of sleep you logged. Save your original image free with Nubo Imprints. | Actual bouquet with fictional logs. Link “Explore the flowers” to /imprints/. |
| 2 | **Forgot to log it? Say it now.** “She had three ounces of formula at 2:14.” Nubo Intelligence fills in the details. Check them and save. | Show phrase → time, type and amount → saved entry. Free, English in-app voice. Link “See voice logging.” |
| 3 | **When might the next sleep be?** Free personalized nap and bedtime predictions from 3 months of age use your baby’s age and recent sleep patterns. | One actual estimate and the history it used. “How forecasts work” opens eligibility and when a forecast can be unavailable. Until released use “When did that nap end?” and the last saved wake. |
| 4 | **Share the bottle. Keep pumping private.** Sign in to track your output for free. Log what baby drank separately for everyone helping. | Show two different records. After the access release add “You choose who sees nursing time by side.” Link “See sharing controls.” |
| 5 | **Taking turns?** Invite unlimited caregivers for free. If one of you subscribes, Nubo Plus extends to everyone caring for that baby, on iPhone and Android. | Second sentence depends on verified subscription sharing. Link “Compare Free and Plus.” |
| 6 | **Already tracking somewhere else?** Bring supported logs from Huckleberry or Nara Baby. | Two text links to migration steps. Third link “Compare baby trackers.” |
| End | **Start with the next feed.** | Both badges. One quiet text link “Prefer a physical button? Meet Nubo Remote.” |

Free paired Apple Watch logging gets a short caption under the voice example and a real Watch screen on the app page. If the screen becomes dense, remove a paragraph before reducing the type. No feature carousel, star claim, fake phone notification, full pricing grid or Amazon purchase button in the hero.

### Visual direction

Keep Quicksand, warm paper, dark teal text and the product’s own event colors. Use a pale field behind the one enlarged interface crop, with one small recurring motif from growth artwork, such as a paper bird passing between phones. The answer must be readable at normal phone scale. Avoid a full phone inside a phone. On desktop, run the copy and one interactive frame side by side. Put the second phone in the same frame after the user asks to see it. Preserve a quiet starting state with no automatic sliding.

Header order on wide screens is **App · Pricing · Compare · Nubo Remote · Resources · Get the app**. Group Caregivers, Sleep, Watch, Pumping and Privacy under App. Keep FAQ, support, Alexa, gifting, trust and legacy pages reachable. Preserve the identity of the existing app, including its store icon on the download block.

## Let the visitor finish one task

**Default on home** is a real saved entry, a caption “Example with fictional records” and a switch between the two views. Put a small “Try logging it” link beside the proof. Provide the same answer in ordinary text.

| State | Visitor action | Visible response |
|---|---|---|
| Saved | Select Partner’s phone | Replace the crop with the matching synced event from the second OS. “Same bottle, same time.” Keep 2:14 AM and 3 oz fixed. Show a sync transition only if recorded. |
| Replay | Choose “Try logging it” | Show a prepared phrase and “Use this example.” Never request microphone access or send information. |
| Review | Select the example | Reveal the real review layout for formula, amount and time. “Save example” advances locally. If the installed copy differs, mirror the shipped labels and annotate outside the capture. |
| Result | Choose “See partner’s phone” | Return to the partner view and offer the two store destinations. “Start again” resets the example. |
| Optional on /caregivers/ | Toggle between partner and sitter | One 14-minute nursing session shows 8 + 6 minutes on one screen and 14 minutes on the other, if granted accordingly. Show the private pump record only on the owner screen. Label each state. |

A real recording should determine the phrase, taps and example values. If the voice parser prefers a different sentence, update the entire sequence. A simulated step is never a live transcription. Do not imply a saved utterance is private to the speaker. A shared event may include its transcript. Verify what a restricted viewer sees before showing voice and nursing together.

Reuse the approach from `gk/positioning-exploration:src/components/IntelligenceDemo.astro`, which has fixture utterances and structured results. Give it a visible outcome on a different phone. Keep “A busy morning” for the deep dive. Do not merge the branch or introduce its upcoming clinical workflows.

## Page briefs

### /app/ is the second front door

The growth profile already lands here. Repeat the hero outcome and badges. Add a short in-page menu “Log · Sleep · Share · Switch · Watch.” Make each destination independently useful with visible copy, one verified screen, plan and platform label, and a store exit. Keep `#app-downloads` working. Order the other tools by question.

- **What happened today?** Quick Actions, manual corrections, English voice catch-up, timer and offline logging. Show a saved timestamp before showing setup.
- **What changed this week?** Journal, growth, past wake windows and a real trend. Verify free Monday observations and all-week Plus access. Give Imprints its own prominent gallery preview and link to /imprints/.
- **What can I do from my wrist?** Paired Apple Watch example, free. Separate iPhone lock screen Plus and Android activity updates.
- **What can someone else see?** Link per-person access, account requirements, removal and pumping. Explain retries after offline logging.
- **Can I move my history?** Show the two supported source flows, a sample review and the cost of exporting later. No web upload.

### /pricing/ leads with two software choices

> **Your day-to-day tracker is free.**
>
> Invite everyone who helps. Add Plus if your family wants reminders, exports or a closer look at patterns.

| Free · $0 | Nubo Plus · per active subscription |
|---|---|
| Feeds, sleep, diapers, charts, quick logs, in-app voice and CSV export | Everything in Free, plus automatic reminders, Alexa and advanced charts |
| Unlimited caregivers across iPhone and Android | Once verified, “One subscription covers the caregivers on your baby’s profile, even on different phones.” |
| Private pumping with sign-in, free Apple Watch with paired iPhone, eligible Sleep Forecasts after confirmation | Distinguish Messages, Care Vault, iPhone Live Activities, weekly patterns and other OS restrictions in the complete table |
| Nubo Imprints original personal PNG | Personalize supported designs and generate print-ready PDFs |
| Both store badges | “See Plus in the app” with the two direct store options. Show actual store price and period, never a local checkout. |

**Worked example after verification.** “You use an iPhone. Your partner and sitter use Android. All three can log for $0. If one of you subscribes to Plus for this baby, the other two get access after sync.” Show the checked US price once. Explain who pays, whether the sitter can purchase, that existing subscriptions do not automatically cancel and where to manage renewal. Distinguish eligibility, visibility and who can edit.

Put **Nubo Remote · Optional one-time purchase** underneath in a horizontal panel. “Keep a button near the changing table. Each phone that syncs gets a fresh 30 days of Plus.” Link **Explore Nubo Remote** and **Buy on Amazon**. Explain that a phone can keep using Free if that window ends. Preserve other valid access. Provide short answers about preview, expiry, switching phones, cancellation, exports and regional prices.

### /device/ becomes the Nubo Remote page

> **Log the nap. Leave your phone where it is.**
>
> Tap Sleep when the nap starts and Awake when it ends. Nubo Remote saves the times and syncs with the free app over Bluetooth.

Primary **Buy on Amazon** goes directly to the [US product](https://www.amazon.com/dp/B0CJLNBG4P) using the existing approved attribution link. Secondary “Watch the buttons” opens a captioned demo. Show a hand for scale → press → stored event → paired phone nearby → saved time → next caregiver after sync. Explain what happens out of range, what the phone adds, phone compatibility, pairing, battery, mount, package contents, multiple caregivers, optional Plus and Amazon availability. Confirm current listing details before stating quantities, maximum range, waterproofing or battery life.

Retain the indexed route and Talli comparison. Use “Nubo Remote” consistently in navigation, title, Product data, gift page and FAQs. A legacy “device” mention can explain what it is. The longer narration in `docs/nubo-remote-hands-on-demo.md` on the branch is useful for support. Lead with the 10-second nap task. Save detailed nursing gestures and bottle configuration for a verified how-to.

## Asset and recording list

| Priority | Source to open | Deliverable and check |
|---|---|---|
| 1 | `nubo-growth/docs/video-content-plan.md` and `docs/short-video-discovery.md` | Use the first bottle brief. Make a clean 9:16 master. First 2 seconds hold the answer, next 5 show save, last 3–5 show second phone. Leave three seconds of reading time. Do not speed up to invent a sync claim. |
| 2 | Web `public/images/appscreens/01_onetouch.webp`, `02_voicelogging.webp`, `03_collaboration.webp` | Existing visual references only. Replace dated screens with fictional release data. Keep the same units, timezone, character, icon and clock on both devices. |
| 3 | Growth `library/editorial.md`, `library/captions.csv` items 6, 11, 18 and 26, `library/privacy.csv` | One private pump log beside a shared bottle. A second asset compares nursing detail. Confirm hidden information stays hidden in totals, transcripts and notifications. Use approved masters. The local feed folder was empty. |
| 4 | `NuboIOS/aso/creative/sleep-forecasts/daylight/card.jpg` and `details.jpg` | Reuse the Daylight concept for a social preview or small sleep header. Pair with the actual forecast card, eligible age and “waiting for history” example. Verify availability and rights before reuse. |
| 5 | Web `public/videos/nara-import.mp4` and `nara-speed-comparison.mp4` | Repurpose only if current. Add captions, steps and test date. Re-record with both products’ fastest appropriate paths if making a speed comparison. No blanket “under five seconds.” |
| 6 | Growth `library/remote.md` and `remote.csv`, web `public/images/nubo-instant-tracker-900.webp` | Use “the phone is upstairs” as the visual setup. Photograph or film actual hardware. An emulator cannot prove Bluetooth behavior. |
| 7 | iPhone and paired Watch simulators, Android emulator | Record one Watch log becoming an iPhone entry. Verify any real-device-only behavior separately. Capture one verified import review on each OS. |

These are production directions. No captures or new artwork were created. Use clean fictional test accounts, no real child photos, account IDs, health records, personal notifications or microphones on the website. Label demo data, OS, version and capture date in the asset log. Use a still when sync cannot be reproduced. Follow growth approval and rights checks for final art.

**Delivery criteria.** Responsive WebP poster with dimensions and concise alt text, one priority image, remaining media lazy, user-initiated video with controls, captions and transcript. Target under 150 KB for the first proof image and 1.5 MB for an optional short clip. Keep the demonstration out of the critical path. Use a real button or tab with a named state, visible focus, color-independent text and reduced-motion support. At 200% zoom all copy, actions and proof remain accessible. If scripting fails, show the two labeled stills and store links.
