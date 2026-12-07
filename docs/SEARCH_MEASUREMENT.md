# Search measurement without a paid connector

Google Search Console and Bing Webmaster Tools remain the account-side sources for indexing and performance. This release does not establish ownership, create analytics accounts, activate subscriptions, or claim access to private reports.

## Owner verification

1. Open the existing DarrenDang.com property in Google Search Console. Confirm ownership and that `https://darrendang.com/sitemap.xml` was read without errors.
2. Inspect the homepage, `/about/`, `/books/`, `/books/for-those-who-come-after-us/`, `/dots/`, the Writing hub, and the published works featured in its six themes. Inspect the canonical URL of each work. The six original map links share the Writing URL; each map also links to an independently indexable theme page under /writing/. Compare the Google-selected canonical to the live canonical. Request indexing where the indexed content is stale.
3. Open the verified site in Bing Webmaster Tools. Confirm sitemap processing and inspect the same pages. Review AI Performance where the account exposes it.
4. Export a settled 28-day baseline for pages, queries, clicks, impressions and CTR, with branded and nonbranded queries distinguished. Record Bing AI citations separately from clicks; citations are not visits or conversions.
5. Review referral traffic and meaningful actions through an existing, authorized analytics property. No tracker is deployed by this release: a property/stream and processing notice must be selected before connecting one. Book-seller clicks and speaking/contact actions are the useful outcomes to measure.

## What the website now measures mechanically

- `npm run export:check` checks all sitemap pages for unique metadata, canonical and sharing URLs, local preview images, article/breadcrumb markup, image files, and protected noindex routes.
- `out/search-manifest.json` contains public URLs, semantic content fingerprints, known modification dates and the deployed commit. It contains no visitor or contributor data.
- `content/search-history.json` is the October 23 bootstrap: every listed page received search/structured metadata changes in this release. Its date is a page-update date, not a book release date or article publication date.
- Later builds preserve known dates when the fingerprint is unchanged. They compare the prior live manifest to avoid advancing dates for bundle-only rebuilds. If no prior or matching baseline is available, unknown dates are omitted.
- Changed/removed public URLs are queued for IndexNow. Notification runs only after the expected commit is live. HTTP 200 means received; HTTP 202 means received with key verification pending. Neither means indexed.
- Each deployment retains the IndexNow receipt as an Actions artifact for 30 days. The notification step warns without rolling back a successful website deployment if the search endpoint or live verification is unavailable.

## Writing discovery pilot

Use the last complete 28 days before launch as the baseline and compare the next complete 28 days when data settles. Keep the Writing hub and its six featured works identifiable in each export. In Search Console compare clicks, impressions and queries for those URLs, separating title or author searches from topic questions. Review Google-selected canonicals for the hub and a featured letter, excerpt and paper. In Bing AI Performance, compare cited pages and the reported grounding queries for those same works. Record whether the observed query fits the theme. If the prior period has no observations, report the new count directly. The preceding homepage redesign and other releases can also affect these results.

Track the four collection guides at `/books/`, `/letters/`, `/papers/` and `/ideas/` separately from the Writing hub in the same comparison. Evaluate search visibility at the canonical page URL. A jump to a question within a guide uses a fragment of that URL.

For individual works, compare organic and AI-referred entrances to the same canonical URLs before and after release. On the services that show it, distinguish arrivals from onward visits to the suggested work. A direct journey can start at Mẹ Ơi and continue to The Word English Could Not Hold, or start at Staying in Sync and continue to the idea on automating repetition. A search engine’s receipt of a URL measures notification only.

For the five introductions at `/the-way/`, `/your-way/`, `/use-the-way/`, `/dots/` and `/the-way-in-motion/`, evaluate each canonical URL once. The reading map and takeaway are fragments of that guide. Where reports allow, look for searches about a specific reader question, citations of the guide, and visits from the guide to a work named on its map.

For About, Speaking and The Dang Genome, distinguish searches for Darren by name, for a speaker on a topic, and for the meaning of the Genome. The map and takeaway belong to the canonical page. When reporting permits, compare visits from these introductions to their linked works. A professional email link measures an opportunity to contact Darren. Counting a completed inquiry requires separate evidence.

## Phase 6 topic-level discovery

Inspect the six new canonical theme addresses under `/writing/` in Search Console and Bing Webmaster Tools. Compare the indexed canonical, crawl status and topic-query impressions for each page against the Writing hub and the individual works; do not combine their impressions as if they were unique people. Use the site's release date as the start of a new-URL observation window; these pages have no prior-page baseline. Track their appearance in AI Performance reports where available, including cited pages and grounding queries. Verify the current revision using the live manifest and record IndexNow receipt separately from indexing. The new pages answer real reader questions with visible public source links and the existing theme metadata. No additional crawler permission, tracking or paid subscription is implied.

## Remaining evidence gaps

Actual Google/Bing index coverage, rankings, clicks, impressions, AI citations and field Core Web Vitals require their native reports. Public search results and successful HTTP responses cannot substitute for those reports. GSC Wizard was excluded under Darren's instruction to avoid paid subscriptions.

OpenAI search and training controls remain separate. The existing public robots policy is preserved; this release does not change training permissions or add speculative AI-specific files.
