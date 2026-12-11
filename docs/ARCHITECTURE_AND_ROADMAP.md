# GEWC — Architecture & Delivery Roadmap

## 1. Current baseline (repository review)

Repository: https://github.com/m24explo/gewc-dashboard
Default branch: `main`
Current published approach: static HTML/JavaScript with GitHub Pages.

The repository currently contains:
- `index.html`
- multiple browser modules under `js/` (including app, map, conflicts, outages, cables, weather, views and tabs)
- `data/gdelt-feed.json`, `data/cables.json`, `data/countries.geojson`
- `scripts/translate.py`
- a `.github/workflows/` directory
- a `vendor/` directory

The README describes GDELT DOC API discovery and a five-minute browser refresh. It explicitly notes that priority labels are headline keyword matches, not a verified intelligence assessment, and that Telegram notifications are not yet implemented. Treat this as the baseline, not as proof that all displayed feeds or datasets are currently healthy.

**First audit task:** inspect the exact provenance/license of the bundled cable and country GeoJSON files and every vendored dependency. Do not assume their licenses from their file names.

## 2. Recommended architecture

Keep the existing static frontend initially. Add a controlled ingestion pipeline rather than putting more API calls and credentials into the browser.

```text
Official APIs / RSS / open datasets
              |
              v
       Source adapters
              |
              v
  Validation + normalization
              |
              v
   Deduplication / correlation
              |
              v
      Event + source store
              |
       +------+------+
       |             |
       v             v
 Static JSON/API   Alert engine
       |             |
       v             v
 GitHub Pages     Telegram bot
       |
       v
 GEWC frontend / map / filters
```

### Frontend
- Keep the dashboard static and deployable on GitHub Pages.
- Load only curated normalized JSON/API outputs.
- Do not put secret keys in frontend JavaScript.
- Show last update and stale/error states for every module.
- Use MapLibre GL JS or another appropriately licensed mapping library; verify version/license.
- Keep basemap data licensing separate from tile-hosting terms.

### Ingestion / automation
Initial low-cost option: GitHub Actions scheduled workflows. Alternative: n8n on a self-hosted instance.
- Scheduled source adapters fetch only documented endpoints.
- Validate response schema and timestamps.
- Normalize to common event schema.
- Deduplicate by source ID and similarity.
- Write generated JSON to a data output location or artifact storage.
- Record run metadata and errors.
- Use GitHub Actions secrets for credentials. Do not commit .env files.

Do not use GitHub Actions as a high-frequency streaming backend. It is suitable for periodic collection and batch updates, not guaranteed real-time delivery.

### Storage
For initial stage, versioned JSON files may be sufficient if the data volume and license permit. For scale, use a database (PostgreSQL/PostGIS or managed equivalent) for events, sources, geospatial queries and audit history. Do not store restricted article bodies or datasets.

### Alert engine
- Run after normalization and deduplication.
- Alert only on defined rules and evidence levels.
- Add per-event cooldown and duplicate suppression.
- Send concise message with source links and uncertainty.
- Keep Telegram token in a secret store.
- Add test mode and delivery logs.

## 3. Canonical data objects

Maintain at least:
- `SourceDefinition`: publisher, URL, terms, license, allowed use, attribution, quota, refresh cadence, status.
- `SourceFetchRun`: started/finished time, HTTP status, item count, error, last successful run.
- `SourceRecord`: source-native ID, source URL, title if permitted, publication/retrieval timestamps, permitted metadata.
- `Event`: normalized candidate event, location precision, category, confidence, impact, status.
- `EventSource`: many-to-many link from event to source records.
- `Alert`: rule, event, channel, sent time, delivery status.

Keep source record and event separate. One event can have multiple reports; one report can mention multiple events.

## 4. Data pipeline requirements

1. Fetch with provider-approved interval and rate limit.
2. Validate content type, response schema and source timestamp.
3. Reject or quarantine malformed data.
4. Normalize dates to UTC internally while retaining original timezone/field.
5. Normalize country codes and controlled categories.
6. Deduplicate source-native IDs first; use fuzzy matching only as a candidate grouping step.
7. Keep each source record separately for traceability.
8. Use geocoding only from supported evidence. Save geocoder/provider and precision.
9. Calculate confidence separately from impact and data freshness.
10. Persist last successful fetch and last event timestamp.
11. Show stale status if expected refresh is missed.
12. Back off on 429/5xx and honor Retry-After.
13. Do not interpret an empty feed as “no event”.
14. Never replace a source's original publication date with the fetch date.

## 5. Proposed directory structure (incremental)

Do not mass-rewrite the current project in one step. Claude should first map existing code and preserve working functionality.

```text
/
  index.html
  README.md
  docs/
    PRODUCT_VISION.md
    DATA_SOURCES.md
    COPYRIGHT_AND_DATA_GOVERNANCE.md
    ARCHITECTURE_AND_ROADMAP.md
    CLAUDE_IMPLEMENTATION_BRIEF.md
  js/
    (existing modules; refactor gradually)
  data/
    (only license-cleared public data and generated normalized metadata)
  scripts/
    (source adapters and validation scripts)
  .github/workflows/
    (scheduled collection, validation, deployment)
```

## 6. Roadmap

### Milestone 0 — Safety and audit
- Inventory all current modules, endpoints, external libraries and bundled datasets.
- Identify the origin/license of cables.json, countries.geojson and vendor assets.
- Check all browser network requests and current refresh cadence.
- Identify exposed secrets or credentials; rotate any leaked token.
- Document what is actually working versus placeholder/mock data.
- Add source registry and source health indicators.

Acceptance: no undocumented dataset or dependency is treated as cleared for public reuse; all current modules have a short status note.

### Milestone 1 — Reliable event foundation
- Define and validate canonical event/source schemas.
- Keep GDELT discovery records as source metadata with original links.
- Add source timestamp, retrieval timestamp and stale warnings.
- Add deduplication and event grouping.
- Replace keyword “critical/high” badges with transparent labels such as “keyword match” until evidence-based classification exists.
- Add source details panel and evidence level.

Acceptance: every feed item has a traceable source URL and timestamps; duplicates can be grouped without losing original sources.

### Milestone 2 — Open, low-friction data modules
- CISA KEV
- USGS earthquakes
- EMSC/SeismicPortal
- Natural Earth geographic base data
- GDACS and NASA FIRMS after implementation-specific terms review
- official government / regulator RSS or APIs

Acceptance: each module shows source attribution, update time, error state and data limitations.

### Milestone 3 — Cyber / telecom / infrastructure
- NVD enrichment after API policy review.
- RIPEstat / RIPE Atlas after rate and terms review.
- ANCOM / national regulator datasets after confirming reuse rights.
- Cable and infrastructure layers only after provenance/license audit.
- Add outage taxonomy and confidence levels.

Acceptance: modeled coverage, observed measurement, official outage and media report are distinct data types.

### Milestone 4 — Alerts and AI assistance
- Rule-based alerts with deduplication and cooldown.
- Telegram integration through server-side secret.
- AI-generated summaries only from license-cleared input.
- Human review for high-impact alerts.
- Audit log of AI outputs and source evidence.

Acceptance: no alert is sent solely on a keyword hit; every alert includes source links, timestamp and uncertainty.

### Milestone 5 — Restricted / premium sources
- ACLED only after a license appropriate to the operator and use is signed.
- OpenSky only after written operational API approval.
- Commercial AIS, satellite imagery, market data and news APIs only after rights and budget are confirmed.

Acceptance: license record, approved use, attribution and technical controls are documented before activation.

## 7. Testing and quality gates

- Unit tests for each parser and schema.
- Fixtures for valid, empty, malformed and stale API responses.
- Tests for duplicate stories and syndicated copies.
- Tests that restricted source status blocks ingestion.
- Tests that missing timestamps remain unknown rather than invented.
- Tests that alerts include source URL and confidence.
- Static scan for secrets before deployment.
- Build/deploy check and browser smoke test.
- Manual check of map attribution and source health.

## 8. Operational status labels

- **LIVE:** source returns within expected interval and is documented as live/near-real-time.
- **UPDATED:** periodic source successfully refreshed; not a live feed.
- **DELAYED:** source is available but its own data timestamp is old.
- **STALE:** expected update interval has been exceeded.
- **DEGRADED:** partial response or elevated errors.
- **OFFLINE:** repeated fetch failures.
- **LICENSE REVIEW:** disabled pending rights clarification.

Never label a periodic RSS feed or five-minute poll as “real-time” unless the source itself guarantees that cadence.
