# From the night feed to the doctor’s visit with Nubo Free, Plus and Remote

**Concept for later review · January 1, 2027**  
Companion to [homepage checklist item 03](homepage-review-checklist.md). The comparison, footage and draft copy are proposals. The free hero can ship independently.

> **Doctor’s visit chapter · Not launched yet.** The new visit preparation page, suggested questions, locked-phone recording, transcript, conversation summary and suggested tasks are internal concepts. All plan assignments for these features are proposed. Keep the chapter and its upgrade invitation out of the public demo until the corresponding features launch. Existing [free doctor reports](../../src/data/productFacts.ts) already let parents save or share summaries, daily totals and timeline charts.

## The idea

Follow Ella and her parents from a night feed through the next morning. Show what the family can do for free first. Later, let parents switch between Free, Plus and Remote at the exact moment they want to compare. Keep the family, times, amounts and outcome the same so the extra convenience is easy to see.

The clearest example is the 4 AM bottle. With Free, Dad records it and Mom can check without waking him. With Plus, Mom can check without unlocking her iPhone. With the Remote, Dad can log it without picking up his phone.

The proposed doctor’s visit brings that bottle back into the story. When the medical assistant asks about feeding, Mom can pull up what both parents logged. After the visit, she can revisit the conversation and decide what to do next.

## Where it belongs

1. **Hero.** Keep “A free baby tracker that remembers for you.” Start the free story immediately without asking visitors to choose a plan. Label the demo “Nubo Free” and keep the download action available throughout.
2. **End of the story.** Try “Everything you just saw is free.” Follow it with a quiet link, “See what gets even easier,” that takes interested viewers to the comparison. Keep replay available.
3. **Near the Free and Plus section.** Put the comparison directly beside the explanation of what costs money. Anyone scrolling here can try it, including visitors who skipped the hero. Test replacing some existing explanation to keep the page compact.
4. **Moment cards.** Keep using individual situations to explain features in depth. Their selection and order are separate work.

## What changes in each scene

Use the [existing story](../../src/components/home/story.ts) as the continuity reference. Ella is four months old. Keep the same recorded care across all versions.

| Moment | Nubo Free | Nubo Plus | Nubo Remote with Plus |
| --- | --- | --- | --- |
| 4:00 AM · Dad logs 3 oz of formula, a wet diaper and sleep | Show Quick Log in standard dark mode and start the sleep timer. | Repeat the same actions in Midnight Ember. | Use real footage of Dad pressing the dedicated buttons. His phone stays dark. |
| 6:45 AM · Mom takes over | Show the free Baby’s day at a glance widget on her Home Screen with feeding, diaper and sleep selected. | Show those updates in existing Live Activities on her locked iPhone. | Keep the same Lock Screen view as Plus. The earlier entries came from the Remote. |
| 7:35 AM · Mom catches up after playtime | Show her speaking, reviewing and saving the morning entries. | Same free voice feature. | Same free voice feature. |
| 8:45 AM · One more block? | Show the in-app forecast suggesting wind-down around 8:55 AM and a possible nap around 9:05 AM. | Show the forecast on the iPhone Lock Screen. | Keep the same forecast view as Plus. |

Keep playtime, the voice catch-up and the 9:10 AM nap in the main story. The nap is what happened. The earlier forecast was an estimate. Use the established wording wherever eligibility is explained, “Free nap and bedtime predictions for babies 3 months and older.”

## Doctor’s visit storyboard · Not launched yet

**Internal concept only.** Pick up when Ella wakes from her 9:10 AM nap. The times, questions and conversation below are illustrative. Use the same visit in all versions.

| Scene | Free at proposed launch | Plus at proposed launch | Remote with Plus at proposed launch |
| --- | --- | --- | --- |
| 10:30 AM · Getting ready | Visit summary and editable questions | Same preparation as Free | Same preparation as Free |
| 11:00 AM · In the room | Mom has her summary and questions. The free story ends here. | With permission, Mom records on her phone and locks the screen. | Same phone recording through Plus. The Remote stays home. |
| 12:15 PM · Back home | The preparation page remains available. | Mom reviews the conversation and confirms suggested tasks. | Same review through Plus on her phone. |

### Screen 1 · 10:30 AM · Ready for the appointment

Ella wakes. Show Mom picking up the diaper bag, then open **Ella’s 4-month visit**. Give her one page she can use when the medical assistant asks how feeding and sleep have been going.

- **What we logged.** Show the last 14 days of recorded feeds, sleep and diaper changes, plus the latest growth measurements and their dates. Let Mom open the feeding summary to see Dad’s 3 oz bottle at 4 AM. A missing entry says nothing about whether care happened.
- **From Ella’s logs.** If the example records show shorter naps, suggest “Ella’s logged naps have been shorter lately. What should we look for?” Show which entries prompted the question.
- **At four months.** Suggest “What developmental changes might we notice over the next couple of months?” Keep age-based prompts separate from observations about Ella.
- **My questions.** Mom can keep, edit or dismiss suggestions and add her own. At the appointment, show her finding the answer about feeding and bringing up the question she saved.

End the free hero here. Once the free visit tools ship, try “Everything you’ve seen is free.” Once the recording and review features also ship, offer an optional continuation.

> What about remembering what the doctor said?  
> See what Nubo Plus adds →

### Screen 2 · 11:00 AM · Present for the conversation

**Proposed for Plus and Remote with Plus.** Show everyone agreeing to the recording before Mom starts it on her phone. She locks the screen and sets the phone down. Show the active recording indicator briefly, then linger on Mom listening to the pediatrician and comforting Ella. Keep the camera on the conversation. Phone only for this concept.

> Be present for the conversation. Come back to the details later.

Let the audience hear one line that will matter later, such as “Please bring the updated vaccination record next time.” Show Mom stopping the recording at the end of the visit.

### Screen 3 · 12:15 PM · Back home

**Proposed for Plus and Remote with Plus.** Dad asks what they need to bring next time. Mom opens the visit recap, sees the topics discussed and taps **Bring the updated vaccination record**. Play the matching sentence from the recording or show it in the transcript. She checks the wording, then chooses whether to save a task or set a reminder.

Let Mom edit or dismiss each suggestion. Keep the recording, transcript and recap private by default. Sharing a baby’s log should never automatically share a visit recording. End on the family together.

> A little less to remember. A little more time together.

### How the longer story fits

Test a 75 to 85 second cut with four chapter shortcuts, **Overnight**, **Morning**, **Nap time** and **Doctor’s visit**. Give the first few seconds a clear payoff and let visitors jump directly to any available chapter. After launch, add **Doctor’s visit** as the fourth comparison moment near pricing. The optional Plus continuation starts in the exam room without replaying the morning. Reuse that continuation for Remote with Plus.

## How the comparison works

**Draft heading**  
Same night. Even less to do.

**Choose a moment**  
Night feed · Morning handoff · Next nap

**Choose an experience**  
Nubo Free · Nubo Plus · Nubo Remote

Start on the free night feed. Switching experiences keeps the selected moment in view and plays only the changed action. Switching moments keeps the selected experience. A parent can jump directly from Free to Remote. There is no need to finish a clip to use the controls.

For example, switch from Free to Plus at 4 AM and the room, phone, bottle and time stay the same. The display changes to Midnight Ember. Choose Remote and cut to the physical button presses. Switch to the morning handoff and show what Mom sees. Where Plus and Remote share a scene, reuse it and explain why.

Keep a short visible caption with each scene. Make the differences readable with playback paused, reduced motion enabled or JavaScript unavailable. On mobile and with a keyboard, keep the controls, selected option and result easy to find without losing the visitor’s place.

## The Remote shot

Film the real Remote in a dark bedroom. Keep the phone untouched in frame. Use enough light to distinguish the bottle button, Dad’s thumb and the small confirmation light. With the Remote set to 1 oz per press, show three presses for the 3 oz bottle. Let the light confirm each press. End on the dark phone.

> 3 oz logged. His phone never lit up.

Keep a clean version of the footage for the device page, Amazon listing and social clips. Load the video only when needed.

## What to verify when revisiting

- [ ] Compare the [current hero](../../src/components/home/SinglePhone.astro) with real free app screens. Replace the red night display and both Lock Screen scenes. Check the [widget layout](../../src/content/blog/home-screen-widgets.mdx) against the actual fields it shows.
- [ ] Verify [Live Activities](../../src/content/blog/baby-care-at-a-glance-shared-live-activity.mdx) on a compatible iPhone. Show updates to activities already running. Keep the platform label visible wherever the comparison uses them.
- [ ] Explain that the Remote is optional hardware. Per [pricing](../../src/pages/pricing.astro), each phone keeps Remote-provided Plus by connecting to it over Bluetooth at least once every 30 days. Verify the current terms and [button behavior](../../src/pages/device.astro) before filming.
- [ ] Prototype the night feed first. Ask a parent what they can do for free, whose phone stays locked with Plus, and what the Remote changes. If the answer is clear, add the other two moments.
- [ ] Test whether the end-of-story link and the comparison near pricing are enough. Consider an earlier link only if interested parents struggle to find it.

### Before publishing any visit scenes

- [ ] Verify each feature, platform and plan against released builds. If only the preparation tools have launched, end with the free visit page and omit the recording invitation.
- [ ] Review how the app handles permission to record, the locked-screen indicator, interruptions, stopping and playback on supported phones. Explain where processing and storage happen, who can access the recording and how to delete it and the transcript.
- [ ] Check the example log history, age-based prompts and transcript against what the demo shows. Keep questions distinct from medical conclusions. Trace every suggested task to the conversation and require parent confirmation before saving.
- [ ] Test whether a parent can explain what is free, find the original sentence behind a task and tell who can listen to the recording. Confirm they understand that the phone records the conversation and the Remote provides access to Plus.
