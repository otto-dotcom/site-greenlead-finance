# Book of the Day — Higgsfield → Slack cron

Daily Vercel Cron job: picks one heavily-recognized business book, generates
a branded black/gold hero + concept-card image set via the Higgsfield REST
API, and posts them to Slack.

```
Vercel Cron (daily) -> /api/book-of-the-day
                          1. pick today's book (lib/books.js, day-of-year rotation)
                          2. build on-brand prompts (lib/prompts.js)
                          3. Higgsfield REST API generates hero + concept images (lib/higgsfield.js)
                          4. poll each job until images are ready
                          5. post book + images to Slack (lib/slack.js)
```

## Setup

1. `cp .env.example .env` and fill in the values (see below).
2. In Vercel project settings, add the same variables under
   **Settings -> Environment Variables**.
3. Host the brand logo at a public HTTPS URL and set
   `HIGGSFIELD_LOGO_REFERENCE_URL` to it — no upload API call is required,
   Higgsfield accepts a direct image URL as a reference input.
4. Confirm `HIGGSFIELD_MODEL_ENDPOINT` against your Higgsfield dashboard.
   The default (`flux-pro/kontext/max/text-to-image`) is a general
   text-to-image endpoint; if you want the Marketing Studio / "DTC Ads"
   model specifically, open that model in cloud.higgsfield.ai and copy its
   endpoint slug from the Docs tab, then set it as an env var override.
5. `vercel.json` sets `maxDuration: 300` on the function — this requires a
   Vercel Pro plan (Hobby caps serverless functions at 60s). Five parallel
   image generations plus polling can take a few minutes.

## Manual test (no deploy needed)

```
npm run book-of-the-day
```

Runs the same pipeline as the route handler directly against your `.env`
and posts to the real Slack channel — use a test channel first.

## Manual trigger once deployed

```
curl -X POST https://<your-domain>/api/book-of-the-day \
  -H "Authorization: Bearer $CRON_SECRET"
```

## Defaults chosen (confirm with OTTO, change freely)

These were left as open questions in the handoff doc. Shipped with the
doc's own suggested defaults so the pipeline is testable end-to-end;
change them any time without touching the pipeline logic:

- **Post time:** `0 13 * * *` in `vercel.json` = 13:00 UTC (9am ET during
  EDT / 8am ET during EST). Edit the cron string directly for a different
  time — Vercel Cron schedules are always UTC.
- **Concept cards per day:** 4 (`CONCEPTS_PER_BOOK` env var, default 4) —
  matches the 4 concepts already listed per book. Set to 3 to trim.
- **Book list:** the 10 titles from the handoff doc, in `lib/books.js`.
  Add more entries any time — rotation just wraps by day-of-year.
- **Slack channel:** not defaulted — set `SLACK_CHANNEL_ID` yourself.

## Known gap to verify before relying on the daily schedule

`HIGGSFIELD_MODEL_ENDPOINT` and the exact response shape
(`images[0].url`) are based on Higgsfield's publicly documented SDK
conventions, not a live call against your account — the Marketing Studio
UI feature doesn't have a confirmed public REST slug. Run the manual test
above once with real credentials before trusting the daily cron; if the
endpoint or response shape differs, `lib/higgsfield.js` is the only file
that needs to change.
