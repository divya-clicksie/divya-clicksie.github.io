# What would make a baby tracker worth using?

**Can I see what happened last, even if someone else did it or I only remembered to log it later?** That question connects all four situations. Give each person a different moment where the answer matters.

Six independent AI role-plays covered a first-time mom, a dad and his partner taking shifts, Grandma and a parent, a recurring nanny, a parent considering a return to paper, and a parent going back to work. They answered before seeing the cards. The questions below are synthesized in the speaker’s voice. The order reflects how often the problem could arise, what work it would save and whether it could put someone off trying the app. We have no frequency estimates or customer interviews.

## The first three questions to answer in each situation

The first row in each group is the proposed lead. Card names refer to the [homepage stories](../../src/data/homeStories.ts), [workshop selections](../../src/dev/hero/moments.ts) and [workshop scenarios](../../src/dev/hero/scenarios.ts). The times and amounts below are examples.

### I’m a new mom

| Question | What the card should show | Starting point |
|---|---|---|
| **When did she last eat?** | Show the time beside the detail she’d otherwise have to remember. For a bottle, show 3 oz at 2:10 AM. For nursing, show the last side. | Test two versions using `midnight-bottle` without the partner story and `nursing-clock`. |
| Can I do this with the hand I have free? | Move the controls to the left while the baby rests on the right arm. | Keep `onehand`. |
| I forgot to stop the nap timer. Can I fix it? | She woke at 6:45 AM. You hit Stop at 7:35 AM. Edit the saved wake time and show the corrected nap. | Prototype [inventory idea 46](situational-cards.md#one-free-hand-a-late-log-or-two-babies). |

**Next questions**  
Can I start with just feeds and diapers? If I nurse and then offer a bottle, how do I see both? How many wet diapers did we log yesterday? Keep the checkup question available through the existing `diapers` card. Verify the precise combined feeding view before depicting it.

### We take turns

| Question | What the card should show | Starting point |
|---|---|---|
| **Can I take over without waking my partner?** | At 12:15 AM, Dad finds the 11:50 PM bottle, 3 oz, on his own phone. The date changed 15 minutes ago. The feed was 25 minutes ago. | Lead with `midnight-bottle`. |
| Can I go back to sleep without talking through the whole night? | At 7 AM, the next parent opens Overnight. Three bottles appear, including the 10 PM one. Today shows two. | Keep `overnight`. |
| Can one of us start a nap and the other finish it? | Start on an iPhone, stop on Android, then show one sleep entry. | Reuse `handoff` if this is the only situation shown. Give Grandma this moment in the combined feed. |

**Next questions**  
Can we both log for free on our own phones? What if we enter the same bottle twice? Can I keep pumping details private? Show how to correct an entry. Verify duplicate handling before suggesting the app recognizes two people’s entries as the same bottle.

### Grandma’s helping

| Question | What the card should show | Starting point |
|---|---|---|
| **She’s already asleep. What do I do when she wakes?** | Grandma stops the nap on her phone. She doesn’t need the start time or the parent’s phone. | Keep `handoff`. |
| What did she have before I got here? | Show Grandma finding the last bottle and wake time. With a temporary invitation, the parent must include the previous 24 hours for earlier logs to be visible. | Adapt `weekend`. Show Grandma’s view after the invitation. |
| She only drank 2 oz of the 4 oz I made. What should I put down? | Grandma records 2 oz. A parent sees the same amount at pickup. | Adapt `quick-taps` with Formula set to 1 oz per tap. |

**Next questions**  
Do I need my own account? Will I have to set this up every Tuesday? Can we share for just the weekend? Can I help without installing an app? Distinguish an ongoing invitation from temporary access and a printed handoff sheet. A printout won’t reflect later entries.

### I’m a caregiver

| Question | What the card should show | Starting point |
|---|---|---|
| **I logged the bottle. Do I need to write it all out again at pickup?** | A nanny records a 3 oz feed at 10:05 AM. A parent opens What’s new after work and finds that same bottle among the entries since their last visit. | Adapt `work-return` from the nanny’s side. Agree with the family about which updates still need a call or text. |
| Where’s the usual routine, and did anything change today? | Show the standing bedtime instructions in Care Vault. Give a one-off change its own message. The profile owner needs Plus for sharing the instructions and enabling messages. Everyone on the profile can read messages for seven days. | Bring `vault` and `message-note` from the homepage into the workshop. Test separately. |
| Can I settle the baby first and log the real time later? | At 10:30 AM, enter the 10:05 AM feed. The shared entry shows 10:05 AM. | Prototype the late bottle below. |

**Next questions**  
Which child am I logging for? Who can see what I write? What happens to access when the job ends? Keep `twins` for families with more than one baby. Explain ongoing access and removal separately from an invitation that expires.

## The first new card to try

**Front**  
She drank 2 oz at 2:15 PM. It’s 3 PM now.  
You can still log the bottle for 2:15 PM.

**Back**  
Choose 2:15 PM and save 2 oz. At pickup, Dad sees **2:15 PM · 2 oz** on his phone.

**Test**  
Show the front to a parent or caregiver. Ask what time Dad will see and how much the baby drank. Then ask them to fix an amount on the back. If they add a second bottle, try the simpler correction from [inventory idea 32](situational-cards.md#sitter-tonight-and-nanny-handoffs) as its own card.

The existing voice demo shows how to catch up. This card answers a different worry about which time the next person will see. The app supports [manual entry and editing](../../src/data/featureDirectory.ts) and [changing a past bottle](../../src/content/blog/catch-up-baby-logging-after-the-fact.mdx).

## Put the decision details beside the cards

- **Can I try it alone?** Start on one phone for free without an account. Sign in to share.
- **Do we each have to pay?** Shared routine tracking is free on iPhone and Android. Each person signs in separately and the profile owner approves them.
- **How much history am I sharing?** Ongoing access includes the full shared history. A temporary invitation can include the previous 24 hours or only new entries. Access lasts up to two days. When it expires, Nubo clears the shared log from the caregiver’s app. Copies saved separately can remain.

Check the [sharing rules](../../src/pages/caregivers.astro), [product facts](../../src/data/productFacts.ts) and [Care Recap time windows](../../src/content/blog/care-recap-caregiver-handoff.mdx) before final copy.

## What outside accounts support

Parents describe looking for a simpler record than paper and asking whether two phones can share one free log. [Newborn feed and diaper question](https://www.reddit.com/r/NewParents/comments/17bgdt9/) and [two-parent sharing question](https://www.reddit.com/r/NewParents/comments/13xmhgp/tracking_apps/).

Dads describe using the last bottle and wake time across opposite shifts, and including a grandparent so parents can check in without interrupting. These accounts give the parent’s side of the grandparent handoff. Grandma’s own priorities still need a direct conversation. [Opposite shifts](https://www.reddit.com/r/NewDads/comments/1d0bpuj/) and [grandparent handoff](https://www.reddit.com/r/daddit/comments/1dnh0sm/).

Nannies describe being asked to repeat information after logging it and receiving questions while still caring for a baby. A missing log tells the reader nothing about whether care happened. [Repeated reporting](https://www.reddit.com/r/Nanny/comments/1kceqkq/) and [expectations around logging](https://www.reddit.com/r/Nanny/comments/13rsgn0/).
