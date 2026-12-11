# GEWC — Task 1 Audit (2026-12-12)

Scope: repository `m24explo/gewc-dashboard` as of 2026-12-12, before the Step 1 changes described at the end. Method: reading all `docs/`, all JS modules, workflows, `data/`, `vendor/`, `assets/` and git history. Where provenance could not be established the item is marked `review_required`; nothing is guessed.

## 1. Entry points and script order

`index.html` holds all CSS and a `<meta>` CSP. Scripts (plain globals, later files wrap earlier functions):
`vendor/globe.gl.min.js` → `map.js` → `app.js` → `extra.js` → `tabs.js` → `weather.js` → `outages.js` → `views.js` → `dash.js` → `cables.js` (removed in Step 1) → `conflicts.js` → `honest.js` (added in Step 1).

## 2. External URLs and refresh intervals (before Step 1)

| What | Where | Interval |
|---|---|---|
| GDELT DOC 2.0 | `gewc-feed.yml` | cron every 15 min |
| 11 publisher RSS feeds (BBC, Sky, CNN, NYT, Daily Mail, HotNews, The Bright News, DW, Al Jazeera, France 24, Euronews) | `gewc-feed.yml` | every 15 min |
| Argos en→ro model (`argos-net.com`) | `scripts/translate.py` | first run, then cached |
| `data/gdelt-feed.json` | browser, same origin | 5 min |
| Dashboard panels | browser | 60 s |
| Iframes: YouTube-nocookie, Ventusky, ArcGIS (Rețele Electrice), aisemnal.ro | browser | on open |
| Link-outs: SkylineWebcams, submarinecablemap.com, USGS, NATO, IAEA, Reuters, AP | – | – |

No browser-side API calls to third parties. The CSP allowed `api.gdeltproject.org` in `connect-src` without using it.

## 3. Datasets

| File | Origin | License | Status |
|---|---|---|---|
| `data/countries.geojson` | added 2026-12-05; believed Natural Earth, **not documented**; simplified 2026-12-12 | Natural Earth is public domain if origin is confirmed | review_required |
| `data/cables.json` | built from github `Tristan-Hotham/submarine-cables` (TeleGeography), landing points matched by proximity | CC BY-NC-SA | approved_limited → **removed in Step 1** |
| `data/gdelt-feed.json` | GDELT discovery metadata (+ publisher RSS items, removed in Step 1) | GDELT: citation required; publisher content separate | approved_attribution (GDELT items only) |
| `assets/earth-night.jpg`, `night-sky.png` | not documented | unknown | review_required |
| `assets/earth-lights.jpg` | generated from `earth-night.jpg` | derivative of unknown license | review_required |

## 4. Dependencies

- `vendor/globe.gl.min.js` 2.46.2, MIT. Bundles three.js and other libraries; their notices are not reproduced in the repo.
- Workflow: `ctranslate2`, `sentencepiece` (unpinned), Argos model downloaded without checksum (license unverified → review_required), GitHub Actions pinned by tag, not hash.
- No `package.json`, no SBOM, no repository license.

## 5. Map layers

Globe/countries (textures and GeoJSON above, no attribution in UI); submarine cables (removed); country "war/risk" colouring (hand-written editorial list, removed); conflict zones/rings (keyword counts + hard-coded coordinates); weather, outage and coverage layers (third-party embeds, replaced by link-outs).

## 6. Live / cached / static / mock

Cached: news feed (regenerated every 15 min). Keyword-derived: category counts, key incidents, missile/nuclear alert, "global status". Placeholder: AI risk forecast, availability rings. Mock/illustrative: impact chain. Static: webcam links, cable data, conflict lists, guides.

## 7. Findings

Compliance with the brief:
1. Publisher headlines (and automatic Romanian translations) were committed to the public repo every 15 minutes. RSS terms of the publishers were not reviewed.
2. "Critical/High" labels, a 0–10 alert scale and a "headline index" were derived from regular expressions.
3. Third-party embeds without documented reuse permission.
4. Hand-written country conflict/risk lists without a structured source.
5. Cable data under CC BY-NC-SA without NC-SA notice in the UI.

Technical: `CONNECTED` shown whenever the JSON loaded (no stale/offline detection); deduplication by URL only; mixed date formats and `seendate` used for RSS publication time; regex tab filters produce false positives; Pages publishes the whole repo root; no tests, schema validation or secret scan. No secrets were found in the repository.

## 8. Changes made in Step 1 (owner decisions 2026-12-12)

1. RSS publisher feeds disabled until terms are reviewed (registry status `review_required`, `enabled:false`); the feed contains only GDELT items.
2. Embeds (Ventusky, ArcGIS, aisemnal) replaced by link-outs; CSP `frame-src` reduced to `youtube-nocookie.com`.
3. Cable data and cable UI removed.
4. Country conflict/risk colouring removed (Ukraine/Russia styling from the original design is unchanged).
5. Source registry `data/sources.json` + `scripts/check_registry.py` + tests; the workflow refuses to run if a non-approved source is enabled; feed carries per-source health; UI shows UPDATED / STALE / DEGRADED / OFFLINE and a "Data sources & licenses" panel.
6. Keyword labels renamed ("keyword match"), risk scales and the AI-forecast and impact-chain mock panels removed.

Not yet done (later steps): event schema and grouping, CISA KEV / USGS / EMSC adapters, Natural Earth provenance, texture provenance, translation license review, alerts. Git history still contains earlier feed commits with publisher headlines; rewriting history is a decision for the owner.

## 9. Terms re-check requested by the owner (2026-12-12)

Question: can the disabled items be re-enabled for a non-commercial project?
- **NYT, Al Jazeera, Euronews:** terms read. All limit use to *personal* non-commercial use and forbid redistribution or use on another website without written permission (NYT also forbids caching/archiving, display incl. inline linking, scraping and AI use). A public dashboard is not personal use, so non-commercial status does not remove the need for permission. Kept disabled.
- **BBC, Sky News, CNN, Daily Mail, HotNews, DW, France 24, The Bright News:** no RSS-specific terms could be retrieved from the tools available. Not cleared; kept disabled until the owner or publisher confirms.
- **Ventusky embed:** the provider offers an official embed widget; its guide publishes no usage conditions. Re-enabled (CSP `frame-src` extended to `embed.ventusky.com`), terms unconfirmed.
- **Rețele Electrice map, aisemnal.ro:** terms pages could not be retrieved; ANCOM material reviewed gives no reuse terms. Kept as link-outs.
- **Cables:** TeleGeography states its raw geocoded data requires a paid license, public maps/screenshots are CC BY-SA 4.0 with credit and the interactive map is not an embeddable resource. The GitHub mirror used earlier is therefore not a clean provenance. Kept removed.
