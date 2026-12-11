# Claude Implementation Brief — GEWC

You are implementing GEWC in the existing repository:
https://github.com/m24explo/gewc-dashboard

Read these documents before changing code:
1. `docs/PRODUCT_VISION.md`
2. `docs/DATA_SOURCES.md`
3. `docs/COPYRIGHT_AND_DATA_GOVERNANCE.md`
4. `docs/ARCHITECTURE_AND_ROADMAP.md`

## Non-negotiable instructions

- Work incrementally. Do not replace the entire dashboard or redesign everything in one commit.
- First inspect the full repository, current live app, all JS modules, workflow files, data files, vendor assets and external requests.
- Preserve working functionality unless a change is justified and explained.
- Do not invent endpoints, API capabilities, data, coordinates, source licenses or operational status.
- Do not treat a public website, RSS feed, search result or image URL as permission to republish its content.
- Do not ingest ACLED or OpenSky operational data without written approval/license.
- Do not put API keys, bot tokens or credentials in browser code or committed files.
- Do not copy full news articles, paywalled text, publisher images, livestreams or commercial datasets.
- Every data module must have attribution, source URL, timestamps, license status, rate limiting, stale/error state and documented limitations.
- Keep confidence, impact and freshness as separate concepts.
- Do not label keyword matches as “critical intelligence” or a threat score.
- Do not generate false precision or infer attribution/intent from correlation.
- Keep all source-specific restrictions in the source registry and enforce them in code, not just documentation.

## Task 1 — Audit only (do not change app behavior yet)

Return a report covering:
- Current app entry points and script load order.
- Every API/RSS/external URL and refresh interval.
- Every dataset in `data/`, its origin and license status.
- Every dependency in `vendor/`, its version and license.
- Existing map layers, their source and attribution.
- Which elements are live, cached, static, mock, placeholder or hard-coded.
- Any API keys or secrets exposed in the public frontend/repository.
- Current limitations and likely browser/CORS/rate-limit issues.

If source/license provenance cannot be established, mark it `review_required`; do not guess.

## Task 2 — Source registry and data-health foundation

Create a machine-readable source registry based on `docs/DATA_SOURCES.md`. Suggested fields:
`id, name, domain, category, endpoint, terms_url, license, status, attribution, allowed_use, commercial_use, redistribution, ai_processing, refresh_seconds, rate_limit_notes, last_checked_at`.

- Start only with sources marked approved for the exact use.
- Add source health states and last successful fetch.
- Make the UI clearly distinguish stale, delayed, offline and license-review sources.

## Task 3 — Event schema and reliable feed

Implement a schema and validation layer based on the canonical event schema in `PRODUCT_VISION.md`.

- Keep raw source records separate from grouped events.
- Keep original URL, publisher, source ID, publication time and retrieval time.
- Deduplicate source-native IDs.
- Group similar articles as candidate duplicates, not guaranteed same event.
- Do not count syndicated copies as independent corroboration.
- Retain source records even when grouped into one event.
- Do not copy article body or publisher images.
- Use an original GEWC-authored summary only where input processing is allowed.

## Task 4 — First data adapters

Implement in this order:
1. Existing GDELT discovery integration, with GDELT citation and publisher-content restrictions.
2. CISA KEV official JSON feed, with license and source metadata.
3. USGS GeoJSON earthquake feed.
4. EMSC/SeismicPortal FDSN event API, CC BY 4.0 attribution.
5. Natural Earth geographic layer, public-domain provenance documented.

Then consider GDACS and NASA FIRMS after confirming current endpoints and attribution/disclaimer requirements. Do not start ACLED or OpenSky integrations.

## Task 5 — UI improvements

- Overview: concise KPIs and source health, no fabricated scores.
- Intelligence feed: filters for category, region, time, confidence and source type.
- Event details: source list, evidence level, chronology, location precision, caveats.
- Map: every layer toggleable and attributed; location precision visible.
- Cyber: KEV/CVE fields with official source link.
- Disasters: USGS/EMSC events with data time and magnitude.
- Media: link-out first; official player embed only when allowed.
- Data sources: show source, license, attribution, last update and status.

## Task 6 — Alerts (later milestone)

Do not implement until event grouping and confidence are reliable.
- Telegram bot token only in GitHub Actions secret or server secret store.
- No token in frontend JS, HTML, JSON or logs.
- Alert rules should require documented thresholds and evidence.
- Add deduplication, cooldown, quiet hours, test mode and delivery status.
- Every alert must include timestamp, source links, evidence level and uncertainty.

## Delivery expectations

For each milestone:
1. Explain planned file changes before broad refactors.
2. Make a small, reviewable commit or pull request.
3. Include tests and a short manual test plan.
4. List new data sources and their license status.
5. State known limitations honestly.
6. Do not merge a major change without the repository owner's review.

**First requested output:** complete Task 1 audit report only. Do not implement new modules until the owner reviews the audit and confirms the plan.
