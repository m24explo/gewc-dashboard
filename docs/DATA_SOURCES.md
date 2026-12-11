# GEWC — Data Sources Catalogue

> This is an engineering shortlist, not blanket legal clearance. Terms, API policies and licenses can change. Before enabling a source in production, record the exact terms version/date, intended use (personal, non-commercial, commercial), caching, attribution, retention and redistribution permissions. If unclear, mark the source `review_required` and do not ingest it automatically.

## 1. Recommended first-stage sources

| Domain | Source | Data / access | Current use guidance | Priority |
|---|---|---|---|---|
| Global news discovery | GDELT Project DOC / datasets | Article metadata, URLs, language, themes, location mentions | GDELT datasets are offered for unrestricted use and redistribution with citation to GDELT. This does **not** grant rights to the underlying publisher's article, image or video. Store discovery metadata and link out. | P0 |
| Cyber | CISA Known Exploited Vulnerabilities (KEV) | Official JSON catalog of vulnerabilities known to be exploited | CISA's KEV feed has a published CC0 license. Verify the current upstream license file and preserve source/version metadata. Third-party links remain under their own terms. | P0 |
| Cyber | NIST NVD API | CVE enrichment, CVSS, CPE, references | API is public but has request limits and NVD terms/policies. Review current NIST API terms before caching or redistributing. Use CISA KEV as the initial low-friction source. | P1 |
| Earthquakes | USGS Earthquake feeds | GeoJSON earthquake event data | USGS-produced data is generally US public domain; credit USGS. Check third-party media separately. | P0 |
| Earthquakes | EMSC / SeismicPortal FDSN event API | Earthquake event catalog in JSON/CSV/QuakeML | SeismicPortal event data is CC BY 4.0. Provide attribution and link to EMSC/CSEM; retain timestamps and disclaimer. | P0 |
| Disasters | GDACS | Alerts and modeled impact estimates | Use official feed/API if permitted by current terms; retain GDACS attribution and model/disclaimer context. Do not present impact estimates as confirmed ground truth. | P1 |
| Fire / thermal anomalies | NASA FIRMS | Active-fire detections, confidence, satellite/time fields | NASA promotes open data; follow LANCE/FIRMS citation and disclaimer requirements. Hotspot detection is not a verified fire perimeter. | P1 |
| Satellite | Copernicus Sentinel / Copernicus Data Space | Earth-observation data | Sentinel data is free and open under the applicable EU legal notice, with specified exceptions. Other portal content may have separate, more restrictive terms. | P2 |
| Base map | Natural Earth | Country boundaries and geographic layers | Natural Earth vector/raster data is public domain. Cite optionally. Verify provenance of any existing GeoJSON before reuse. | P0 |
| Base map | OpenStreetMap | Community-contributed map data | ODbL applies to data; display attribution “© OpenStreetMap contributors” and link to ODbL. Tile servers have separate usage policies; do not treat tile.openstreetmap.org as a free unlimited production tile API. | P1 |
| Weather | National meteorological agencies / NOAA NWS | Warnings, observations and forecasts | NOAA/NWS material is generally public domain unless noted; third-party content on their sites may not be. Use regional official agencies for European alerts and follow their API/terms. | P1 |
| Geopolitics | Official government / intergovernmental releases | Press releases, sanctions, official statements, advisories | Prefer original pages, RSS/API where provided, and link to source. Copyright and reuse conditions vary by jurisdiction and publisher. Avoid full-text republication. | P0 |
| Telecom / routing | RIPEstat, RIPE RIS, RIPE Atlas | Routing, ASN, BGP and measurement context | Useful for network-level indicators. Review current RIPE service terms, acceptable use, rate limits and data-specific licenses before production caching or redistribution. | P1 |
| Telecom / coverage | ANCOM and national regulators | Published mobile coverage maps, measurements, operator notices | Use official publications. Do not assume a public map implies an API or permission for bulk extraction/republication; seek clarification where terms are silent. | P2 |

## 2. Restricted / permission-required sources

| Source | Why useful | Restriction / decision |
|---|---|---|
| ACLED | Structured political violence and protest event data | ACLED EULA restricts access and use; commercial and public-sector entities require additional licenses. It restricts redistribution, derivative datasets and AI/LLM use. Do not ingest into GEWC until the exact license for this project is obtained and approved. |
| OpenSky Network | Live aircraft ADS-B state vectors | Current terms require written permission for operational REST API integration, including live products and automated systems; commercial/for-profit use also requires a license. Do not use in the live GEWC dashboard without written approval. |
| Commercial AIS / flight tracking providers | Maritime and aviation situational awareness | Usually provider-specific licensing, rate limits and redistribution restrictions. No scraping or republishing without written rights. |
| News publishers / wire services | High-quality reporting and breaking news | Article text, photographs, video and often feeds are copyrighted or contractually restricted. Use authorized RSS/API access for permitted metadata, link to originals and do not mirror content. |
| Social networks | First-hand public posts | Use only official APIs and comply with platform terms, privacy rules, deletion obligations and rate limits. Do not scrape or bulk archive posts. |
| Commercial satellite imagery | High-resolution imagery and change detection | Requires a license for viewing, storage, derived products and redistribution. Do not download or display arbitrary images found online. |
| TV / livestream providers | Live media context | Embed only the official player where the provider allows it. Do not rebroadcast, record or proxy streams without rights. |

## 3. Source links

### GDELT
- Project terms: https://www.gdeltproject.org/about.html
- Data and documentation: https://www.gdeltproject.org/data.html
- DOC API documentation: https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/
- Rule: cite GDELT when redistributing GDELT datasets. Publisher copyright remains separate.

### Cyber
- CISA KEV catalog: https://www.cisa.gov/known-exploited-vulnerabilities-catalog
- CISA KEV JSON: https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json
- CISA KEV license: https://www.cisa.gov/sites/default/files/licenses/kev/license.txt
- NVD API: https://nvd.nist.gov/developers/vulnerabilities
- NVD terms / policies: https://nvd.nist.gov/general/terms-of-use

### Disasters / earth observation
- USGS earthquake feeds: https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php
- USGS data copyright: https://www.usgs.gov/faqs/are-usgs-reportspublications-copyrighted
- EMSC SeismicPortal API: https://www.seismicportal.eu/fdsn-wsevent.html
- EMSC terms: https://www.emsc-csem.org/service/terms/
- GDACS terms: https://www.gdacs.org/About/termofuse.aspx
- NASA FIRMS: https://firms.modaps.eosdis.nasa.gov/
- NASA LANCE citation / disclaimer: https://earthdata.nasa.gov/data/instruments/viirs/land-atmosphere-near-real-time-capability-for-eos-lance
- Copernicus Sentinel legal notice: https://cds.climate.copernicus.eu/licences/ec-sentinel
- Copernicus Data Space terms: https://dataspace.copernicus.eu/terms-and-conditions

### Maps
- Natural Earth terms: https://www.naturalearthdata.com/about/terms-of-use/
- OpenStreetMap copyright and ODbL: https://www.openstreetmap.org/copyright
- OSM tile usage policy: https://operations.osmfoundation.org/policies/tiles/
- MapLibre GL JS: https://maplibre.org/ (check current package license when selecting version)

### Network / telecom
- RIPEstat: https://stat.ripe.net/docs/
- RIPE Atlas: https://atlas.ripe.net/docs/
- ANCOM: https://www.ancom.ro/

### Restricted sources
- ACLED EULA: https://acleddata.com/eula
- ACLED API access: https://acleddata.com/api-documentation/getting-started
- OpenSky terms: https://opensky-network.org/about/terms-of-use
- OpenSky API docs: https://openskynetwork.github.io/opensky-api/

## 4. Ingestion implementation rules

1. Prefer official APIs, official downloadable datasets and documented RSS feeds.
2. Never scrape a website merely because it is publicly viewable.
3. Before ingestion, add a source record with:
   - source_id, publisher, domain, source_type
   - official_terms_url, license_name, license_version_or_checked_date
   - allowed_use, attribution_text, redistribution_allowed
   - caching_allowed, retention_limit, rate_limit
   - commercial_use_allowed, ai_processing_allowed
   - status: approved / restricted / review_required / disabled
4. If any important permission is unknown, set status to `review_required`.
5. Do not save article body, paywalled text, photos, video, audio or full HTML unless a license explicitly allows it.
6. Keep only the minimum metadata required: source URL, publisher, title/headline if permitted, publication time, retrieval time, source-native IDs and permitted structured fields.
7. Do not assume that a headline or snippet is automatically free of copyright. Keep snippets disabled unless the source terms explicitly permit them.
8. For RSS feeds, follow the publisher's feed terms and robots/technical policies; an RSS feed is a delivery format, not a blanket copyright license.
9. Respect API quotas, identify the client where required, use conditional requests, exponential backoff and cache headers.
10. Never republish credentials, API tokens, personal data or deleted social content.
11. Maintain a source registry and periodically re-check terms (e.g. quarterly and before commercial launch).
12. Store original timestamps and timezone. Do not convert an article publication time into an event occurrence time without evidence.

## 5. Recommended phased source rollout

- **Phase 1:** GDELT metadata + CISA KEV + USGS + EMSC + Natural Earth. Low-friction, documented sources.
- **Phase 2:** GDACS + NASA FIRMS + Copernicus Sentinel + official authority feeds.
- **Phase 3:** RIPEstat / RIPE Atlas and regulator coverage data after policy and API review.
- **Phase 4:** ACLED, OpenSky, commercial AIS, premium news and market data only after written licensing approval.
