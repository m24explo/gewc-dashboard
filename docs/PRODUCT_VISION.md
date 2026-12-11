# GEWC — Product Vision & Functional Requirements

## 1. Mission

GEWC (Geopolitical Early Warning Center) is an independent, source-transparent OSINT dashboard that helps users discover, correlate and monitor publicly available information about geopolitical developments, cyber incidents, critical infrastructure, telecommunications, financial-system stress, air/maritime activity and natural hazards.

GEWC is an information-awareness and research tool. It is not an intelligence agency, an emergency authority, a military command system, or a substitute for official warnings. It must never present an unverified report as established fact.

## 2. Product principles

1. **Source-first:** every event or claim must retain its original source URL, publisher, publication time and retrieval time.
2. **Traceability:** users can open the original source and understand why an item was classified or highlighted.
3. **Corroboration:** distinguish one-source reporting from independently corroborated reporting. Syndicated copies are not independent sources.
4. **Uncertainty:** show confidence, source quality, freshness and missing information separately. Do not collapse them into one unexplained score.
5. **No fabricated precision:** never infer exact event coordinates, casualty counts, responsible actors or impact where sources do not support them.
6. **Copyright by design:** store facts and permitted metadata, not copies of protected articles, photographs, broadcasts or paid datasets.
7. **Resilience:** a failed or stale feed must be visible. Absence of data is not evidence that no event occurred.
8. **Security:** API keys, bot tokens and credentials stay server-side in GitHub Actions secrets or a backend secret store. Never commit secrets or expose them in browser JavaScript.
9. **Human review:** AI may summarize and classify, but high-impact claims and alerts require review or multiple authoritative sources.
10. **Accessibility and performance:** responsive desktop/mobile UI, clear labels, keyboard navigation, graceful degradation.

## 3. Main navigation / modules

### A. Overview / Global Situation
- Global event stream with filters by time, region, category and confidence.
- Small KPI tiles: new reports, corroborated events, active alerts, stale feeds.
- Threat/risk indicators must show methodology and input data. Do not call a keyword count a threat score.
- Timeline of significant changes and an at-a-glance source-health panel.

### B. Geopolitics & Conflict
- Monitor armed conflict, diplomatic escalation, sanctions, elections, protests, border incidents and political instability.
- Separate event occurrence date from article publication date.
- Map only locations supported by the source or a trusted geocoder; show location precision (country / region / city / exact).
- Differentiate an official statement, a media report, an analyst assessment and an unverified social post.
- ACLED is optional and requires the appropriate license; do not scrape or redistribute its platform content.

### C. Cyber Intelligence
- CISA Known Exploited Vulnerabilities (KEV) catalog.
- NVD/CVE vulnerability metadata, CVSS and CPE where API terms permit.
- CERT-EU, ENISA, national CSIRTs and vendor security advisories.
- Track affected product, CVE, publication/update date, exploited-in-the-wild status, mitigation link and source.
- Do not infer that a vulnerability is being exploited against a particular organization without evidence.
- Do not host exploit code or operational instructions; this is a monitoring and awareness module.

### D. Critical Infrastructure
- Publicly reported disruptions affecting energy, electricity, gas, water, ports, airports, rail, roads, data centers and undersea cables.
- Cable data should identify source, license, last verification and positional accuracy.
- Distinguish planned maintenance, outage, damage, suspected sabotage and confirmed sabotage.
- Avoid exposing sensitive non-public infrastructure details or exact vulnerabilities.

### E. Telecommunications & Internet
- Publicly available regulator coverage datasets (e.g. ANCOM, national regulators), published outage notices, RIPEstat/RIPE RIS routing indicators and RIPE Atlas measurements where permitted.
- Track 2G/3G/4G/5G availability only when the underlying dataset supports that claim.
- Show operator, technology, geography, observation time, methodology and coverage-data age.
- A coverage map is not proof of live service availability. Distinguish modeled coverage from measured outages.
- For ANCOM, use published datasets and obtain permission/clarification for bulk extraction or republication if the terms are not explicit.

### F. Airspace & Maritime
- Airspace: use official aviation notices and licensed/open datasets. OpenSky live API is not approved for a production operational dashboard without written permission under its current terms.
- Maritime: investigate official AIS providers and public port/authority notices. AIS commercial feeds are commonly licensed; do not assume public visibility equals reuse rights.
- Never label an aircraft or vessel as military, hostile or suspicious solely from a track or callsign. Require corroboration and explain uncertainty.

### G. Financial & Economic Signals
- Official central bank, treasury, regulator, exchange and statistical-agency releases.
- Market data only through providers whose terms permit display and caching; many exchange feeds are licensed.
- Show source timestamp, delayed/live status, units, currency and methodology.
- Do not turn market movement into a geopolitical event without evidence.

### H. Natural Disasters & Environment
- USGS earthquake feeds, EMSC/SeismicPortal event API, GDACS alerts, NASA FIRMS active-fire detections, Copernicus Sentinel data and official meteorological agencies.
- Display magnitude, severity, confidence, detection time and update time as distinct fields.
- Satellite hotspot pixels are detections, not confirmed fire perimeters. Model-based impact estimates are not ground truth.

### I. Media Center
- Link to original publisher pages.
- Embed third-party video only using the publisher's official player and in accordance with its terms.
- Do not download, mirror, rebroadcast or extract full broadcasts.
- Show publisher, title, time and a link; use no article image or excerpt unless explicitly licensed.

### J. Intelligence Feed / Event Explorer
- Deduplicate near-identical reports.
- Group reports into candidate events while retaining each source record.
- Allow users to filter by category, geography, date, source class and confidence.
- Provide event history and audit trail.

### K. Watchlists & Alerts
- User-defined countries, regions, organizations, topics and infrastructure categories.
- Telegram alerts through a server-side bot only. Store bot token and chat ID as secrets.
- Alert payload: concise original wording or an original GEWC summary, category, confidence, timestamp, source links and uncertainty note.
- Rate-limit, deduplicate and provide quiet hours / severity thresholds.
- Never send an alert based only on a single weak keyword match.

### L. Data Sources & System Health
- Per-source status: healthy, delayed, failing, rate-limited, disabled, license-review.
- Last successful retrieval, last item timestamp, expected refresh interval, error count and attribution.
- Display stale-data warnings. Keep data freshness separate from event confidence.

## 4. Standard event schema

Every normalized item should map to a documented schema. Suggested minimum:

- id: stable internal ID
- event_group_id: nullable correlation/group ID
- category: controlled vocabulary
- subcategory: controlled vocabulary
- title: original headline or concise original title; respect source terms
- summary: original GEWC-generated summary, not copied article text
- source_name
- source_url
- source_type: official / news / research / social / sensor / dataset
- source_license_status: approved / attribution_required / restricted / review_required / unknown
- published_at
- observed_at: nullable
- retrieved_at
- event_start_at / event_end_at: nullable and evidence-based
- location_name / country_code / latitude / longitude: nullable
- location_precision: country / region / city / point / unknown
- actors: only where source-supported
- evidence_level: unverified / single_source / corroborated / official_confirmation
- confidence: low / medium / high, with documented rubric
- impact_level: unknown / low / moderate / high / severe, with documented rubric
- status: developing / ongoing / resolved / disputed / false_or_retracted
- tags
- attribution_text
- raw_source_record_ref: internal pointer to permitted source data, not a copied article
- expiry_at / retention_policy

Do not force unknown fields to guessed values. Use null and display “unknown”.

## 5. Evidence and confidence rubric

- **Unverified:** one unconfirmed social post, anonymous claim or low-reliability source.
- **Single source:** one identifiable source reports the event, not independently confirmed.
- **Corroborated:** at least two genuinely independent sources support the same core facts.
- **Official confirmation:** a competent authority or directly responsible organization confirms the event. This does not automatically prove every detail in the report.

Confidence is not impact. A high-impact event can have low confidence; a low-impact event can be confirmed. Show both separately.

## 6. Risk indicator design

Do not calculate a global “threat score” from headline keywords. If a risk indicator is implemented:
- publish its formula and component weights;
- show the underlying observations and time window;
- distinguish probability, impact and confidence;
- avoid false precision (e.g. 83.7/100) unless statistically validated;
- include “insufficient data” and stale-data states;
- never infer intent or attribution from correlation alone.

## 7. UX requirements

- Dark professional intelligence-console visual language, but prioritize readability.
- Left navigation with clear module names and active state.
- Main event feed with compact, scannable rows.
- Map as a supporting view, not the sole representation of truth.
- Detail panel includes evidence, source links, chronology, location precision and caveats.
- Responsive layout and resizable panels where practical.
- Every map layer has a legend, source, timestamp and toggle.
- No decorative red alert state for ordinary news.

## 8. Out of scope for the first release

- Predicting wars, coups, attacks or financial crashes.
- Identifying individual people from imagery or tracking private individuals.
- Operational targeting, tactical military intelligence or instructions for interference.
- Republishing paywalled or copyrighted news, live television or satellite imagery without a license.
- Claiming comprehensive global coverage.

## 9. Definition of done for any new data module

- Source documented in DATA_SOURCES.md.
- License/terms reviewed and recorded.
- Attribution visible in the UI where required.
- Rate limits, caching and refresh interval implemented.
- Last-updated and stale status visible.
- Errors handled without breaking other modules.
- Schema validation and duplicate handling implemented.
- Source URL retained for each item.
- No secrets in frontend or repository.
- Tests cover normal, empty, stale and error responses.
