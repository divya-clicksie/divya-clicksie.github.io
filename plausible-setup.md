# Nubo conversion measurement

[BaseLayout](src/layouts/BaseLayout.astro) loads the approved cookieless Plausible script. Automatic outbound, file and form measurement stays off so each store link sends one explicit event.

## Configured marketplace funnels

The [Plausible funnels](https://plausible.io/nubotracker.com/settings/funnels) for `nubotracker.com` use these sequential steps. Each completion measures a click. Purchases, installations and skill activations happen outside the website.

| Funnel | Pageview goal | Click goal |
| --- | --- | --- |
| App page to App Store | Visited App (`/app/`) | `App Store Click` |
| App page to Google Play | Visited App (`/app/`) | `Google Play Click` |
| Device page to Amazon buy link | Visited Device (`/device/`) | `Amazon Device Click` |
| Device page to Amazon reviews | Visited Device (`/device/`) | `Amazon Review Click` |
| Alexa page to skill listing | Visited Alexa (`/alexa/`) | `Alexa Skill Click` |

Use [Goals](https://plausible.io/nubotracker.com/settings/goals) for sitewide counts, including visitors who went straight from the homepage to a store. The registered [custom property](https://plausible.io/nubotracker.com/settings/properties) `placement` distinguishes links such as `hero`, `footer`, Alexa `setup`, the Amazon review list (`reviews`) and the individual review (`testimonial`). `Download Intent Click` and `Decision Support Click` are also configured for earlier steps.

Keep **App Download** and **Device Purchase** for historical comparisons only. They end with the generic `Outbound Link: Click`. Use the deployment of the updated tracking code as the start of the Amazon split and Alexa reporting. Earlier device counts can include review traffic.

## Homepage cards on Plausible Business

1. In **Site Settings → Goals → Add goal → Custom event**, add the four names below exactly. Keep their default display names. Leave automatic outbound, file and form tracking off. [Custom event setup](https://plausible.io/docs/custom-event-goals)
2. In **Site Settings → Custom Properties**, add `card`, `position` and `sampled`. Include `choice` for the comparison bar when enabled. [Property setup](https://plausible.io/docs/custom-props/props-dashboard)
3. After deployment, open a card on the live site. On the dashboard, select **Goals → card-open → Properties → card**. Look for the matching ID and check the position. Repeat with an interactive example and a details link. Impressions only appear on sampled loads.
4. Annotate the deployment date. Keep the lineup steady for the first 28 complete days. Check usage after the first week. [Each impression and action counts toward usage](https://plausible.io/docs/content-impressions-tracking).

| Custom event | What counts |
| --- | --- |
| `card-impression` | On a random 20% of homepage loads, the first time at least half of the card heading enters the visible viewport or the visitor opens the card, whichever comes first. This passive event leaves bounce tracking intact. |
| `card-open` | First tap, click or keyboard opening of each card per page load. |
| `card-interact` | First use of a demo control per card per page load. Examples include changing a widget, adjusting a slider or moving the print carousel. Closing, automatic animations and opening alone do not count. |
| `card-cta` | Each activation of the details link on the back of a card, including keyboard and middle clicks. An existing destination goal such as `imprint-open` can also fire. Keep those counts separate. |

[Card tracking](src/scripts/homeCards.ts) uses the artwork ID as `card`, the actual one-based feed order as `position`, and `home-feed` as `placement`. The `sampled` value is `yes` or `no` for that page load. No identifiers persist between loads. The [lineup](src/data/homeLineup.json) and [card definitions](src/data/homePosts.ts) map IDs to features. A platform-specific build may fill an omitted slot with another card.

### Compare cards

For popularity, use all `card-open` events grouped by `card`. For the **open rate**, filter both goals to `sampled=yes` and divide total `card-open` events by total `card-impression` events for the same card, position and dates. Show the sample size alongside the rate. A missing denominator means the rate is unknown. A visible heading measures an opportunity to read. It cannot prove attention.

Use all loads for demo usage per open. Compare interactions only for cards with controls, and link clicks only for cards with a details link. Check the rendered lineup before comparing periods. Repeat clicks can exceed opens.

### Measure store interest

In **Site Settings → Funnels**, create a sequential funnel from `/` to `card-open` to `App Store Click`. Create a second ending in `Google Play Click`. Also compare the direct path from `/` to each store without requiring a card open. For a single feature, add a separate [property-filtered goal](https://plausible.io/docs/custom-props/for-custom-events) for `card-open` with `card=ember-night` or `card=handoff` and use that goal for the middle step. The store events do not carry a card ID. Applying a card filter to every step could exclude the store clicks.

Other useful [sequential funnels](https://plausible.io/docs/funnel-analysis) include a blog entry → `/app/` → store, `tool-complete` → store, a comparison article → a store click with `placement=migration`, and `/` → `/device/` → `Amazon Device Click`. Use the dashboard's journeys view to explore other paths. A sequence shows an association with a store click. It proves neither causation nor installation.

### Optional local report

The [report](scripts/home-card-report.mjs) reads aggregate counts from the [Stats API](https://plausible.io/docs/stats-api). Use a Stats API key in the local environment variable `PLAUSIBLE_API_KEY` only for the report process. Keep it out of source, public environment variables, chat and builds. The default site ID is `nubotracker.com`. Override `PLAUSIBLE_SITE_ID` if the portal uses a different ID.

Run `node scripts/home-card-report.mjs` for the last 28 days or pass two dates in YYYY-MM-DD format for a fixed baseline. The report groups cards by position and separates sampled open rates from all opens, demo interactions and link clicks. Homepage store counts include all placements. The report runs on demand and writes only to the terminal.

## Other events

| Question | Event names |
| --- | --- |
| Did a visitor choose a store? | `App Store Click`, `Google Play Click` |
| Did they open the installation picker or visit pricing or comparisons? | `Download Intent Click`, `Decision Support Click` |
| Did they approve the caregiver example? | `demo-connected` (website simulation only) |
| Did they explore the keepsake? | `imprint-open`, `imprint-design`, `imprint-full` |
| How did they use the comparison bar when enabled? | `compare-open`, `compare-select`, `compare-article`, `compare-copy`, `compare-external` |
| Did they follow a link to the Remote product listing? | `Amazon Device Click` |
| Did they open the Amazon reviews or a specific review? | `Amazon Review Click` |
| Did they open the Alexa skill listing? | `Alexa Skill Click` |

Use only the fixed codes documented for each event. A typed app name that is not a known match has the single bucket `custom`. Never use element text, raw input, a destination URL, a prompt, a child identifier or a care record as a property. The site retains canonical page paths and the campaigns in the [UTM link reference](utm-links.md). Choosing an app opens ChatGPT with a draft in the external link. Count `compare-external` as a link activation. It cannot tell us whether anyone submitted the prompt.

Verify the actual requests in an isolated browser with delivery intercepted. Check that an image-only badge and a keyboard activation each produce one correctly named event. Try a Unicode name, a rejected URL, an unrecognized tag, a hash, a 404 path and a blocked clipboard. Verify that none of the arbitrary values appears in the request or referrer.

## Inbound campaign links

See the [UTM link reference](utm-links.md) for copy-ready URLs, naming rules, landing page selection and the procedure for adding a new placement.

## Evaluate the result

Use the share of eligible landing visits with a store click, segmented by first page, source and operating system when available. If only event counts are available, report taps per 100 visits. The installation picker, artwork and comparison actions are supporting measures. Check whether visitors who reach the store also make a first download using separately authorized, aggregate store reports. Activation and return visits belong in product reporting. Keep identities separate across systems.

Where traffic allows, compare equivalent 28-day periods. Change one important thing at a time. Start with the saved bottle versus voice-first introduction. Set a minimum useful effect and sample size from actual traffic before judging a winner. If the audience is small, have parents walk through the first five seconds, explain what is free, find the last bottle and choose a store. Check whether anyone believes hardware is required. Do not interpret an external prompt click as a recommendation.

## Tools and switching

Register the exact custom goals below in Plausible when dashboard access is available. Use the canonical page path to distinguish tools. The only event property needed here is the fixed placement `tool`. The browser never sends a chosen date, entry, contact, note, file, amount, result or clipboard text to analytics.

| Event | Meaning |
|---|---|
| `tool-start` | First deliberate edit or entry action. Automatic restoration does not count. |
| `tool-complete` | First successful age calculation, saved daily row or handoff detail beyond a date. |
| `tool-copy` | The browser successfully copied the output. Manual copies are unmeasured. |
| `tool-print` | A print request, including blank sheets. The browser cannot confirm printing. |

Start and completion count once until a fresh form or page load. A blank print can happen before either. Separate print requests from completion rates. Filter existing store events by placement `migration` for links next to the switching steps, `app` for the feature directory introduction, `compare` for the comparison hub and `tool` for the three tools. The general article footer retains `article`.

The preflight browser test intercepted requests from the configured Plausible script. Each canonical URL sent one pageview. Both app stores, the Remote product listing, both review links, the Alexa skill, cards and the age calculator produced their expected events. The test sent no data to Plausible. Production delivery of the new build remains unverified.

## Archived setup notes

The earlier proposal below is retained for its dashboard background. Its automatic tracking, code snippets, campaign suggestions and account assumptions are superseded by the current implementation and privacy contract.

## Part 1: Plausible Dashboard (no code required)

### Step 1: Connect Google Search Console

This is the single highest-leverage integration. The site has dozens of blog posts targeting specific search queries. Without this, all Google traffic appears as one unlabeled referral source. With it, you see the exact keywords bringing visitors, impressions, click-through rate, and average position — all inside Plausible.

**Steps:**

1. Go to [Google Search Console](https://search.google.com/search-console/) and confirm `nubotracker.com` is verified. If not, add it as a Domain property and verify via DNS.
2. Log into Plausible. Go to **nubotracker.com > Site Settings > Integrations**.
3. Click **Continue with Google** in the Search Console section.
4. Sign in with the Google account that has Search Console access.
5. On the permissions screen, tick **"View Search Console data for your verified sites"**. This is required or the integration will show no data.
6. Back in Plausible, select `nubotracker.com` (or `sc-domain:nubotracker.com` if you used a Domain property) from the dropdown and click **Save**.

**What to expect:** Search Console data has a 24-36 hour delay. After a day or two, click Google in the Sources tab and you will see the keyword list alongside click and impression counts.

---

### Step 2: Enable Enhanced Measurements

Go to **nubotracker.com > Site Settings > General > Site Installation** and enable the following toggles:

#### Outbound link clicks

Enable this immediately. Every link on the site that goes to Amazon, the App Store, Google Play, and the Alexa skill page becomes a tracked event automatically. No code changes needed. This is the primary conversion signal on this site.

After enabling, Plausible creates an `Outbound Link: Click` goal automatically. All external link clicks will appear in the Goals tab with the destination URL as a custom property.

#### 404 error pages

Enable this toggle. It prepares the script to receive 404 events. You will still need to add a small code snippet to the 404 page itself (covered in Part 2). The site migrated from WordPress, so there may be indexed URLs that no longer exist.

#### Form submissions

The contact page uses `mailto:` links rather than an HTML form, so this toggle is not currently needed. Revisit if a contact or waitlist form is added in future.

**Important:** After changing any toggle, Plausible regenerates the script snippet. The proxied script URL in `BaseLayout.astro` may need to be updated to match the new snippet shown in Site Settings. Check the **Site Installation** page after saving and compare the `src` attribute to what is in the codebase.

---

### Step 3: Create Goals

After outbound tracking is enabled, the `Outbound Link: Click` goal is created automatically. Create the following additional goals manually in **Site Settings > Goals > + Add goal**.

#### Outbound destination goals (Custom event, filtered)

These narrow the broad outbound goal into destination-specific goals so you can see Amazon clicks vs App Store clicks vs Play Store clicks separately in the dashboard.

| Goal display name | Goal trigger | Property filter |
|---|---|---|
| Buy on Amazon | Custom event: `Outbound Link: Click` | `url` contains `amazon.com` |
| Download on App Store | Custom event: `Outbound Link: Click` | `url` contains `apps.apple.com` |
| Get on Google Play | Custom event: `Outbound Link: Click` | `url` contains `play.google.com` |
| Alexa Skill | Custom event: `Outbound Link: Click` | `url` contains `alexa.amazon.com` or the skill's specific URL |

To set property filters when creating a goal: after selecting Custom event and entering the event name, click **Add property filter** and set `url` > `contains` > the relevant domain string.

#### Scroll depth goals

These reveal whether visitors read key pages all the way through before clicking a CTA or bouncing. Create each as a **Scroll Depth** goal type.

| Page path | Threshold | Why |
|---|---|---|
| `/pricing/` | 50% | Are visitors reading the comparison before deciding? |
| `/pricing/` | 75% | Do they get to the setup chooser section at the bottom? |
| `/device/` | 75% | Are visitors reading the full device pitch? |
| `/app/` | 75% | Are visitors reading the full free-vs-premium breakdown? |
| `/blog/**` | 50% | Blog engagement baseline across all posts |
| `/blog/**` | 75% | Deep engagement benchmark |

To set a wildcard: enter `/blog/**` in the page path field. The `**` matches any URL that starts with `/blog/`.

#### Pageview goals (high-intent pages)

These let you filter the entire dashboard to see only visitors who reached a key page and trace back where they came from.

Create as **Pageview** goal type:

| Goal name | Page path |
|---|---|
| Visited Pricing | `/pricing/` |
| Visited Device | `/device/` |
| Visited App | `/app/` |
| Visited Gift | `/gift/` |

#### 404 goal

Create as **Custom event** with event name exactly `404` (case-sensitive). This will start showing data once the 404 page code change in Part 2 is deployed.

---

### Step 4: Build Two Conversion Funnels

Funnels require at least two steps and are built from goals. Wait until you have a few days of data from the goals above before creating these, so the funnel population is not zero.

Go to **Site Settings > Funnels > + Add funnel**.

#### Funnel 1: Device purchase path

Name: `Device Purchase`

Steps:
1. Pageview goal: `Visited Device`
2. Pageview goal: `Visited Pricing`
3. Goal: `Buy on Amazon`

This shows how many visitors who land on the device page make it to pricing, and how many of those click through to Amazon. The step where you lose the most visitors is the highest-leverage place to improve copy or layout.

#### Funnel 2: App download path

Name: `App Download`

Steps:
1. Pageview goal: `Visited App`
2. Goal: `Download on App Store` or `Get on Google Play`

---

### Step 5: Traffic Spike Notifications

Go to **Site Settings > General > Traffic spike notifications**.

Enable email alerts. Set a threshold that makes sense once you have a baseline (start with 100 visitors in a day if traffic is currently moderate). This alerts you when a blog post gets shared, picked up in search, or mentioned somewhere, so you can act while the traffic is live rather than discovering it weeks later.

---

### Step 6: Email Digest Reports

Go to **Site Settings > General > Email reports**.

Set up a weekly report sent to the account owner (and any other stakeholders). A weekly digest sent to your inbox means you see trends without logging in every day. Choose Monday morning so you review the prior week's data at the start of each week.

---

### Step 7: Exclude Internal Traffic

Go to **Site Settings > General > Shields**.

Add your own IP address (and any team members' IPs) to the block list. This prevents your own browsing, writing, and testing from inflating visitor and engagement numbers. Your home IP and any office IP should be added.

To find your current IP, visit [whatismyip.com](https://www.whatismyip.com) and copy the IPv4 address.

---

## Part 2: Code Changes

### Step 8: Create the 404 page

The site currently has no `404.astro`. This page is needed both for Plausible 404 tracking and as a good user experience for anyone who hits a broken URL.

Create `src/pages/404.astro`:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';

const title = 'Page not found | Nubo Baby Tracker';
const description = 'This page does not exist. Try the Nubo app, device, or pricing pages.';
---

<BaseLayout title={title} description={description}>
  <Header />
  <main>
    <section class="page-hero">
      <div class="container">
        <p class="overline">404</p>
        <h1>Page not found.</h1>
        <p class="page-hero-sub">
          This URL does not exist. Use the links below to find what you need.
        </p>
        <div class="hero-ctas" style="margin-top: 2rem;">
          <a href="/" class="btn-primary">Go home</a>
          <a href="/app/" class="btn-secondary">Explore the app</a>
        </div>
      </div>
    </section>
  </main>
  <Footer />
</BaseLayout>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    if (typeof window.plausible === 'function') {
      plausible('404', { props: { path: document.location.pathname } });
    }
  });
</script>
```

The `path` custom property records which URL triggered the 404, so you can see in Plausible which specific broken paths are getting the most traffic.

After deploying, visit a non-existent URL like `https://www.nubotracker.com/this-does-not-exist` and check the Plausible real-time dashboard. A `404` event should appear within a few seconds. If it does not, open the browser Network tab and look for a POST to `plausible.io/api/event`.

---

### Step 9: Add blog category as a custom property on pageviews

The blog has 30+ posts across categories like `sleep`, `feeding`, `tracking`, `caregiver`, `privacy`, `product`, and `gifts`. Without custom properties, Plausible treats `/blog/sleep-regressions/` and `/blog/free-baby-tracker-no-paywalls/` identically in the aggregate view. With a `category` property attached to each blog pageview, you can filter the entire dashboard by category and answer questions like: which category drives the most Amazon clicks? Which category has the best scroll depth?

**First, enable Custom Properties in Plausible:**

Go to **Site Settings > General > Site Installation** and confirm **Custom properties** is toggled on. If the toggle exists and is off, enable it and update the script URL in `BaseLayout.astro` to match the regenerated snippet.

**Then, add the following script to `src/layouts/BlogLayout.astro`:**

Find the closing `</BaseLayout>` tag and add a script block immediately before it:

```astro
<script define:vars={{ category }}>
  document.addEventListener('DOMContentLoaded', function () {
    if (typeof window.plausible === 'function') {
      plausible('pageview', { props: { category: category } });
    }
  });
</script>
```

The `category` variable is already destructured from `Astro.props` in `BlogLayout.astro` so no additional frontmatter changes are needed. Astro's `define:vars` passes the server-side value into the client-side script.

**Then, register the property in Plausible:**

Go to **Site Settings > Goals** and open any goal or pageview goal. Custom properties declared via `plausible('pageview', {props: ...})` need to be registered in the dashboard before they appear. Go to **Site Settings > Custom Properties** (or it may surface automatically after the first event fires) and add `category` as a tracked property.

**How to use it:** In the Plausible dashboard, click Filter in the top right, choose Property, select `category`, and pick a value like `sleep`. The entire dashboard will filter to show only blog visitors who landed on sleep-category posts. You can then see which sources drive sleep readers and whether they click through to the device page.

---

## Part 3: Off-site and Ongoing (UTM Tagging)

### Step 10: Tag all external links back to the site

Any URL you share that points to `nubotracker.com` should carry UTM parameters. Without them, traffic from your own Amazon listing, App Store description, social posts, and any PR coverage shows up as "Direct / None" and is invisible in the Sources report.

Use the [Plausible UTM Builder](https://plausible.io/utm-builder) to generate tagged links without doing it by hand.

#### Amazon product listing

The device listing on Amazon should link back to the site in the product description. Use:
```
https://www.nubotracker.com/device/?utm_source=amazon&utm_medium=listing&utm_campaign=device
```

#### App Store listing

If the App Store developer page or description links back to the site:
```
https://www.nubotracker.com/app/?utm_source=app-store&utm_medium=listing&utm_campaign=ios-app
```

#### Google Play listing

```
https://www.nubotracker.com/app/?utm_source=google-play&utm_medium=listing&utm_campaign=android-app
```

#### Social media bios

Instagram, TikTok, and Facebook bio links:
```
https://www.nubotracker.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio
```

Use a consistent `utm_source` per platform and `utm_medium=social` for all social channels. This way Plausible can group all social traffic into the Social channel while still letting you break it down by platform in the Campaigns tab.

#### Email (if any newsletters or drip sequences are added)

```
https://www.nubotracker.com/pricing/?utm_source=email&utm_medium=email&utm_campaign=welcome-series
```

---

## Summary: Priority Order

| Priority | Step | Effort | Impact |
|---|---|---|---|
| 1 | Connect Google Search Console | 10 min, no code | High: unlocks keyword data |
| 2 | Enable outbound link tracking | 2 min in dashboard | Critical: this is the main conversion signal |
| 3 | Create Amazon / App Store / Play goals | 10 min in dashboard | High: destination-level attribution |
| 4 | Enable 404 toggle + create 404 page (Part 2) | 30 min code | High: catches broken links from WordPress migration |
| 5 | Create scroll depth goals | 10 min in dashboard | Medium: content and CTA placement insight |
| 6 | Create pageview goals + funnels | 15 min in dashboard | Medium: end-to-end conversion visibility |
| 7 | Exclude internal traffic | 2 min | Medium: data hygiene |
| 8 | Traffic spike notifications + weekly digest | 5 min | Low-medium: operational awareness |
| 9 | Blog category custom properties (Part 2) | 30 min code | Medium: content performance by category |
| 10 | UTM tag all external links (Part 3) | Ongoing | High over time: source attribution |
