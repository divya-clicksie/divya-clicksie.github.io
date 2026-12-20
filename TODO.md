# Nubo release checklist

Reviewed December 19, 2026. See the [site reference](nubo_static_site_implementation_brief.md) for both preview modes. Keep unverified features out of the ordinary build.

## Before publishing

- [ ] Confirm the privacy and terms drafts, effective dates and any required notices. Resolve whether deleting an account actually removes iCloud and Google Drive backups within the published 30 days. Verify the server, personal cloud accounts, support uploads and abandoned CSV reports. Reconcile app disclosures with diagnostics and store labels.
- [ ] Confirm current Apple and Google Play releases, store purchase screens and plan labels in the relevant markets. Check a new installation, an upgrade, Preview expiry, existing entitlements, restoration and cancellation.
- [ ] Confirm Imprints in both actual distribution builds. Verify the iOS release value of `BabyHubImprintsCardEnabled` and the Android release flag in `common/FeatureFlags.kt`. Check both app entry points, sample restrictions, a personal original, custom dates and PDF. Enable only the confirmed platforms.
- [ ] Test two signed-in caregivers in both iPhone and Android directions. Confirm sync, last bottle, private output, nursing detail, profile removal and shared subscription expiry. Confirm sleep age, history, preterm rules and pausing. Check Huckleberry and Nara migration on the platform being released.
- [ ] Recheck the Remote listing, Amazon attribution and Alexa skill, stock, invocation, button sequence, out-of-range sync and per-phone access. Confirm rights for any new product imagery.
- [ ] Build the full local preview and the ordinary output. Verify canonical links, redirects, old article bookmarks, badges, artwork, XML, text endpoints, structured data and 404 behavior. Test phone widths, keyboard, larger text, screen reader, reduced motion and static content. Leave the ordinary output in `dist/`.
- [ ] Review the store and growth descriptions against verified availability. Keep the public website, support wording, app UI and release notes consistent. Confirm campaign permissions separately.

## After an authorized release

- [ ] Check live caching, canonical URLs and the generated sitemap. Inspect priority routes in Search Console. Check [Plausible goals](plausible-setup.md) without collecting individual visitor histories.
- [ ] Compare equivalent weekdays, platforms, sources and feature exposure over a representative period. Review store visits, downloads and activation separately.

## Historical ideas

These items describe the earlier hardware site. They are preserved as history and carry no current approval. The current design uses a direct app demonstration, verified capabilities and genuine artwork.

### Earlier high priority

- [ ] **Demo video/GIF above the fold**. 10-15 second looping video of a parent holding a baby in one arm and tapping Nubo with the other. Shows the use case instantly without reading. Could also be a simple screen recording of the app syncing with the device.
- [ ] **Founder photo**. Photo of Guru (ideally with baby) for the founder section. Parent-to-parent trust is everything in this market.
- [ ] **Video testimonial**. Real exhausted parent saying "this thing saved me" is worth 10x any written review. Even one is enough.

### Earlier medium priority

- [ ] **Real parent photos on reviews**. User-submitted photos of real parents to accompany testimonial cards. Makes the reviews section feel less sparse.
- [ ] **Email capture service**. Choose a provider (ConvertKit, Mailchimp, etc.) and set up a list. Lead magnet idea: "Get our free newborn tracking guide" or "Join 5,000+ parents." Captures visitors who aren't ready to buy yet.

### Other ideas

- [ ] **"See how it works" button should link to a video**. Currently scrolls to the text section. Once the demo video exists, update the hero button to scroll to / play the video.
- [x] **Gifting landing page** - Dedicated page for gift buyers with different psychology (generous & thoughtful, not practical). Implemented at `/gift/` with direct Amazon CTAs.
