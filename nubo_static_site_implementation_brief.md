# Nubo website reference

Reviewed December 19, 2026. The site at [www.nubotracker.com](https://www.nubotracker.com/) helps families choose a free baby tracker. Start with a real question and a verifiable answer. A caregiver can check the time and amount of the last bottle without waking anyone. A family with enough logged history can look back at a week of sleep. Make the next step a direct visit to the appropriate app store.

## Work from the current product

Check the [feature record](src/data/productFacts.ts), [store links and release dates](src/data/destinations.ts), [comparison sources](src/data/competitorFacts.ts) and [editorial guidance](content_strategy.md) before drafting. Old plans, historical price tables, test configurations and proposed campaigns cannot establish current access. Keep instructions, screenshots, accessible text, navigation, comparison rows and discovery summaries consistent.

- **Nubo Baby Tracker** is free on iPhone and Android. Everyday logging works on a single phone without an account. Show the benefit of inviting caregivers, the need to sign in for sharing and the connection required to sync. Avoid claims about instant updates or which tracker is fastest.
- **Private pumping** uses the signed-in person's account. Follow the platform qualifier. Pumping output and a bottle taken by the baby are different entries. Keep them separate in text and illustrations. Access to Plus never grants a caregiver more visibility.
- **Nubo Plus** is optional. Give the billing period, country, store and date alongside verified prices. The buyer manages billing. Promotional Preview, a Remote access window, a shared entitlement and a subscription have distinct rules. Never multiply the price by caregiver count.
- **Nubo Remote** is optional hardware. Describe the physical buttons and when a paired phone is needed. Keep the attributed purchase link on Amazon. Check current availability there. **Alexa** requires the skill, a linked account and Plus. In-app English voice logging is free.
- **Nubo Imprints** is part of the app. Use genuine, fictional native samples. Label the period, how to read it and when a personal print appears. A sample is for viewing. A latest qualifying personal original can be saved as a PNG for free. Distinguish customization, print-ready PDF and CSV export. Tell parents to check dates, names and private totals before sharing a copy.
- Avoid blanket privacy promises, clinical claims, manufactured urgency, invented ratings or unsupported savings. Use specific tasks and a reason someone might keep their current app. Retain health and safety citations next to the information they support.

## Work locally

Use the repository's existing npm workflow with Node 20. Run `npm ci` on a fresh checkout with the lockfile. Start the requested dev build and use the URL Astro prints. A plain `npm run dev` or `npm run build` uses verified platform availability. The optional local candidate shows the incoming release.

```sh
NUBO_CANDIDATE=1 npm run dev
NUBO_CANDIDATE=1 npm run build
npm run preview
```

Test a partial Imprints rollout with `NUBO_CANDIDATE_IMPRINTS=ios`, `android` or `off` alongside `NUBO_CANDIDATE=1`. A partial build names the available platform and limits that feature's store buttons. The rest of the app stays available on both platforms. Keep the GitHub Actions guard. End local release checks with an ordinary build so `dist/` uses verified availability.

```sh
npm run build
npm run preview
```

For a repeatable offline check, run `python3 scripts/check-site.py dist` with Python 3.9 or later. Add `--imprints off`, `--imprints ios`, `--imprints android` or `--imprints both` to assert the expected availability. This optional check reads the built HTML, marketplace badges, assets, old bookmarks, text summaries and sitemap without sending requests.

### Promoting a confirmed feature

1. Verify a distribution build on the relevant platform. Check fresh and upgraded apps, navigation, ownership, plan and expiry. A source change or Debug build alone is insufficient.
2. Update just that platform's `pending` status to `listed` in the relevant feature in [productFacts.ts](src/data/productFacts.ts) after live verification. For artwork, change the shared `imprints` record once. It controls the route, original and customization. Sharing Plus across platforms requires confirmation on both. Update store release records and the review date with supporting evidence.
3. Run the default build. Check the affected pages, assets, search previews and both text summaries. The site generates static HTML. Changing a browser setting cannot activate a feature.
4. Complete the [release checks](TODO.md) before publishing. A push to main triggers GitHub Pages. Keep publication separate from preview work.

## Templates and routes

| Area | What to preserve |
| --- | --- |
| Home and app | First show the saved bottle and both direct stores. Preserve `/app/#app-downloads`, `#voice`, `#sleep`, `#watch`, `#share`, `#switch`, `#releases` and the Instagram profile landing URL. |
| Artwork | Generate `/imprints/` and links to it only where available. Keep the opening example separate from the bottle example. Current proof images use responsive AVIF or WebP with dimensions. |
| Pricing and trust | Keep Free and Plus together on `/pricing/`. Cover access in `/caregivers/`, `/exclusive-pumping/`, `/privacy/` and `/faq/`. Preserve the privacy policy, terms, contact, about and 404 pages. |
| Remote | Keep `/device/`, `/gift/`, `/alexa/` and `/compare/talli/`. Purchase and skill links go directly to Amazon. There is no local commerce flow. |
| Comparisons | Keep the app table at `/compare/#apps`, hardware at `#hardware`, and the three established app comparisons. Each article offers a second opinion in ChatGPT. Choosing an app in the picker opens a new tab with an editable draft. Keep local links and a copyable prompt available. |
| Articles | Keep existing MDX slugs, dates of first publication, categories and guide routes. Review [article bookmarks](src/data/articleBookmarks.json) when editing a heading. The empty key sends a retired topic to the introduction. |
| Redirects | `/support/` refreshes to `/contact/`. `/how-it-works/` refreshes to `/`. Keep both live and out of the canonical sitemap. |

Use [BaseLayout](src/layouts/BaseLayout.astro) for unique metadata and the shared organization. Keep the app's identity at `/app/#app`, the Remote's Product entry on its own page, and Article dates and headings consistent with the page. Only mark up visible FAQ answers. Index canonical pages in `/sitemap-index.xml`. Keep crawler policy in [robots.txt](public/robots.txt). Both `/llms.txt` and `/llms-full.txt` are generated from [publicly visible facts](src/data/discoveryText.ts).

Use semantic HTML, Quicksand, shared color and spacing tokens, clear focus states, readable contrast, real store badges and practical tap targets. Test the first two phone screens, 320 px, landscape, large text, keyboard navigation and JavaScript disabled. A comparison or sticky install action must leave the content and other controls usable.

## Privacy and measurement

Plausible is the site's only analytics service. Keep manual destination events, finite placement and choice codes, canonicalized page URLs and the approved Instagram campaign. Disable automatic outbound, download and form reporting. Only the external ChatGPT link carries the comparison prompt and app name. Validate custom names locally and wait for the visitor to press Enter or choose Ask ChatGPT. Keep prompts and typed names out of Nubo URLs and analytics. Do not add pixels, replay, fingerprinting or heatmaps.

Use **App Store Click** and **Google Play Click** to measure store visits from this site. A tap alone cannot establish a download or activation. Keep totals distinct from visits with a click. See the [measurement handoff](plausible-setup.md).
