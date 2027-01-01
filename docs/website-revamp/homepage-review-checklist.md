# Nubo homepage improvement checklist

January 1, 2027 · [Live homepage](https://www.nubotracker.com/) · [Shared ChatGPT review](https://chatgpt.com/share/6b37627f-eef0-83e8-8cd8-e764f3d46682)

**Start with 01.** With the preview paused, can a parent tell what Nubo remembers, what they can do for free and where to get the app? Work down the list one item at a time. Before releasing changes, capture the baseline in 11. Check off each item after verifying the result. For 12 and 13, record a decision to keep or skip each experiment.

Three independent AI walkthroughs scored the mobile homepage **7.3/10** on average. The first-time parent and co-parent each gave it 7.5, the budget-conscious parent 7. The shared review scored the content **8.2/10** without verifying the rendered mobile experience. The scores cover different things. Neither measures real parent behavior.

**Keep** “A free baby tracker that remembers for you,” the overnight handoff, the warm visual style, the situation-led demonstrations and “Start with the next feed.” Keep the app first and the Remote optional. Moment selection, count and order are separate work.

## First pass · Make the free experience clear

- [ ] **01. Explain the benefit on the first phone screen.** All three reviewers saw the headline and family photos before they saw what the app does. The default [hero](../../src/components/home/Hero.astro) hides its explanatory paragraph on small screens. Give it a short, permanent line. Try “Log feeds, sleep and diapers with a tap or your voice. See the last bottle without waking your partner.”

  **Check** at 320 × 640 and 390 × 844 with motion reduced. The answer should be readable before scrolling or playing the story. Keep the desktop layout legible.

- [ ] **02. Make starting feel easy.** Show the existing [Get Nubo header button](../../src/components/Header.astro) from the first screen. The initial icon was easy to overlook and the store badges began around 921 px down on a 390 × 844 phone. Bring the closing reassurance up beside the first download action. “Start without an account. Sign in to share.” Make free iPhone and Android access clear.

  **Check** that a parent can reach either store from the opening screen, close the picker and resume in place. Keep the direct store badges and the closing invitation.

- [ ] **03. Show what both parents get free.** All three reviewers saw a paid iPhone Lock Screen as the payoff under a free headline. In the [overnight preview](../../src/components/home/SinglePhone.astro), show the same bottle time and amount in the free shared log first. Use the free night appearance or label Midnight Ember as Plus. If the Lock Screen stays, identify iPhone Live Activities as Plus in that scene. Update [scene descriptions](../../src/components/home/story.ts) too.

  **Check** that a parent using Android knows they can see the handoff in the free app. A paused frame should make any paid extra clear.

- [ ] **04. Put eligibility beside each offer.** Align the [homepage plans](../../src/components/home/Moments.astro) and [Remote section](../../src/pages/index.astro) with [pricing](https://www.nubotracker.com/pricing/). Use “Free nap and bedtime predictions for babies 3 months and older.” Explain that a verified, active Plus subscription can cover approved caregivers on the same baby’s profile. With the Remote, each phone must connect by Bluetooth at least once every 30 days to keep Plus.

  **Check** that a newborn parent and a grandparent living elsewhere can each tell what applies without opening an FAQ.

## Second pass · Give parents reasons to trust and choose Nubo

- [ ] **05. Show how Nubo saves parents work, even after a missed entry.** Keep the [four pillars](../../src/components/home/Pillars.astro) and replace generic supporting copy with an example that connects logging, sharing and understanding the day. Try “Missed a bottle? Add it later with the original time or correct a saved entry. Your partner can check when and how much your baby drank.” Show how to catch up by voice. Keep the example short enough to replace existing copy.

- [ ] **06. Make sharing and permissions easy to find.** Point “Invite caregivers for free” to the [invitation walkthrough](https://www.nubotracker.com/caregivers/#invite). Show that separate accounts work across iPhone and Android. Link to [sharing permissions](https://www.nubotracker.com/privacy/#sharing) for ongoing access to history, notes, edits and deletions versus a sitter’s optional previous 24 hours. Check that the Care Vault demo distinguishes hiding details in the app from preventing delivery to a device.

- [ ] **07. Explain why everyday tracking is free.** Near the plans, state that no subscription or Remote is required. Connect the optional purchases to the no-ads and no-data-sales commitments. Confirm how Nubo is funded before making a revenue claim. A parent should be able to explain what Nubo sells and what stays free.

- [ ] **08. Strengthen the evidence from other parents.** Move one specific, verified app review about a handoff or saved effort closer to the benefit it supports. In [parent reviews](../../src/components/home/ParentReviews.astro), distinguish app experiences from Amazon Remote reviews. Pair the US App Store score with a verified rating count if it can be kept current. Omit unsupported adoption figures.

- [ ] **09. Lead with intelligence parents can use today.** In the pillars, plans and privacy section, demonstrate a useful pattern in feeds or sleep, automatic grouping or offline voice entry. Reduce repeated Ask Nubo mentions and retain the invitation qualifier wherever it appears. A visitor without an invitation should know what they can use now.

- [ ] **10. Help existing tracker users assess switching.** Add a short [switching link](https://www.nubotracker.com/app/#switch) beside the comparison link using the existing migration destination. Verify the destination explains supported imports, what transfers and what to review before saving. Avoid implying every tracker’s history can be imported.

## Third pass · Verify the journey and test only what is still missing

- [ ] **11. Check download access and measure store interest.** Test the hero, pillars, open demo, reviews, pricing and closing on mobile and desktop. Reuse the persistent header where it works. Check keyboard focus, return position and quick access to pricing, sharing and privacy on the long mobile page.

  Follow the [Plausible guide](../../plausible-setup.md). Verify the current moments actually emit `card-open` before using that funnel. Compare the share of homepage visits with a store click, with and without an opened demo, using `App Store Click` and `Google Play Click`. Count each action once. Report store clicks separately from installs. With little traffic, ask parents to explain what is free and find the last bottle and their store.

- [ ] **12. Test a compact everyday app preview.** If parents still ask what they will see when they open Nubo, use real Quick Actions, shared journal and daily insight screens to follow one feed. Try integrating them into the existing story first. Keep a separate preview only if it makes the task easier to understand.

- [x] **13. Test a short FAQ before the closing invitation.** If questions remain after the earlier changes, answer only those still unresolved. Candidates include free access, accounts, mixed phones, optional hardware, privacy and switching. Reuse the existing “What is Nubo?” area and link to deeper answers. Remove duplication so the mobile page stays easy to scan.

  **Keep (January 1, 2027).** Leave “What is Nubo?” visible and lead with “Is it free?” so parents can see what they can do without a subscription or Remote. Follow with sharing across iPhone and Android and importing logs. Verified locally at 320, 390, 800 and 1440 px, including keyboard navigation, links and use without JavaScript.
