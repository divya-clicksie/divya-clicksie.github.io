# Nubo website UTM link reference

Use this reference whenever you add a Nubo website link to a developer listing, social profile, video description, launch page or other external placement.

## Copy-ready links

| Where to place the link | Full website URL |
| --- | --- |
| Google Play developer website | `https://www.nubotracker.com/?utm_source=google-play&utm_medium=listing&utm_campaign=developer_website` |
| YouTube channel | `https://www.nubotracker.com/?utm_source=youtube&utm_medium=organic_social&utm_campaign=channel` |
| YouTube video description (general) | `https://www.nubotracker.com/?utm_source=youtube&utm_medium=organic_social&utm_campaign=video_description` |
| YouTube video about the Nubo app | `https://www.nubotracker.com/app/?utm_source=youtube&utm_medium=organic_social&utm_campaign=video_description` |
| YouTube video about the Nubo device | `https://www.nubotracker.com/device/?utm_source=youtube&utm_medium=organic_social&utm_campaign=video_description` |
| YouTube video about the Nubo Alexa skill | `https://www.nubotracker.com/alexa/?utm_source=youtube&utm_medium=organic_social&utm_campaign=video_description` |
| Instagram profile | `https://www.nubotracker.com/app/?utm_source=instagram&utm_medium=organic_social&utm_campaign=profile` |
| Facebook page | `https://www.nubotracker.com/?utm_source=facebook&utm_medium=organic_social&utm_campaign=page` |
| LinkedIn page | `https://www.nubotracker.com/?utm_source=linkedin&utm_medium=organic_social&utm_campaign=page` |
| Product Hunt launch | `https://www.nubotracker.com/?utm_source=product-hunt&utm_medium=referral&utm_campaign=launch` |

## How to form a link

The base URL is `https://www.nubotracker.com/`. Use the `www` hostname, HTTPS and a trailing slash on the landing page. Append the three parameters in this format.

```text
https://www.nubotracker.com/{path}/?utm_source={source}&utm_medium={medium}&utm_campaign={campaign}
```

For the homepage, use `https://www.nubotracker.com/?` followed by the parameters.

| Parameter | Meaning | Naming rule |
| --- | --- | --- |
| `utm_source` | The platform where someone found Nubo | Use a stable, lowercase platform name. Use hyphens for multiword names such as `google-play` and `product-hunt`. |
| `utm_medium` | The kind of placement | Use `organic_social` for organic social media, `listing` for store or developer listings and `referral` for launch or directory referrals. |
| `utm_campaign` | The specific placement or initiative | Use a short, lowercase label with underscores between words, such as `developer_website`, `video_description`, `profile`, `page` or `launch`. |

Use the same three tags each time you reuse an existing placement. Plausible can compare its performance over time.

## Choose the landing page

| What you are promoting | Landing page |
| --- | --- |
| Nubo overall, including the app and device | `/` |
| App features or installation | `/app/` |
| One-tap Nubo device | `/device/` |
| Alexa skill | `/alexa/` |
| Premium features and price | `/pricing/` |
| An article or guide | The article's canonical URL |

For an existing approved placement, you can change the landing page while keeping all three UTM values. Keep the existing Instagram profile campaign on `/app/` for continuity.

Use tagged links from external sources. Use clean URLs for navigation within the Nubo website, canonical metadata and sitemaps.

## Adding a new source or placement

1. Check this table for a link you can reuse.
2. If the placement is new, choose the landing page and fixed source, medium and campaign values using the rules above.
3. Check the `allowedCampaigns` list in [BaseLayout.astro](src/layouts/BaseLayout.astro). Add the new exact combination if it is missing, and add its full URL to this reference.
4. Run `npm run build` and verify that the destination loads and that the Plausible request retains the approved tags. Use an isolated test so verification does not add artificial production traffic.
5. Deploy the updated site before relying on the new campaign for attribution.

The site sends only approved UTM combinations and canonical page URLs to Plausible. Other query parameters, including platform click IDs and unapproved UTM values, are removed from analytics requests. Use fixed public labels in campaign parameters. Keep personal identifiers, family data, arbitrary input and per-visitor tracking out of them.

## Find campaign results

Open the [Nubo Plausible dashboard](https://plausible.io/nubotracker.com) and use its source, UTM medium, UTM campaign and entry page filters to compare inbound traffic. Filter by the App Store Click, Google Play Click, Amazon Device Click or Alexa Skill Click goals to see subsequent marketplace interest. These events measure outbound clicks.

See [Plausible conversion measurement](plausible-setup.md) for event names, funnels and verification details.
