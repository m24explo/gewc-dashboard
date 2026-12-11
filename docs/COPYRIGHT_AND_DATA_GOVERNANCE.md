# GEWC — Copyright, Licensing & Data Governance

**Purpose:** prevent GEWC from infringing copyright, violating API terms or redistributing datasets without permission. This is an engineering compliance policy, not legal advice. Before monetization, obtain legal review for the actual jurisdictions and use case.

## 1. Core distinction: facts vs. protected expression

Facts, dates, locations and independently established event attributes may generally be recorded as factual metadata, subject to database rights, contractual terms, privacy rules and applicable law. The way a journalist or photographer expresses those facts (article text, photographs, video, graphics, audio and creative maps) is protected content.

A public URL, public RSS feed, search result, social post or publicly accessible image does **not** automatically grant GEWC permission to copy, store, display, translate, summarize at scale, train AI on, or redistribute the underlying work.

## 2. Default safe display policy

Unless a source license explicitly grants broader rights, GEWC should display only:
- publisher/source name;
- a link to the original page;
- publication timestamp, where available;
- a source-native identifier;
- factual metadata that is lawfully reusable;
- an original short GEWC-authored classification or summary based on permitted facts, not a substitute for the article.

Do not display by default:
- full article text;
- copied paragraphs or long excerpts;
- article thumbnails or publisher photographs;
- video clips, audio, livestreams or broadcast recordings;
- paywalled content;
- scraped social posts or user profile data;
- a third-party dataset in a way that lets users reconstruct or download the original dataset.

Even headlines and short snippets can be protected in some jurisdictions or subject to feed/API terms. Disable snippets unless explicitly permitted. Link to the publisher instead.

## 3. License tiers for the source registry

Use these statuses in the source registry:

- `approved_open`: explicit open license or public-domain status has been checked for the exact data product and intended use.
- `approved_attribution`: reuse allowed with mandatory attribution and possibly share-alike.
- `approved_limited`: permitted only for defined non-commercial/research/personal purposes or within stated API restrictions.
- `permission_required`: written permission or commercial/public-sector license required.
- `review_required`: rights, scope or terms unclear; do not ingest until reviewed.
- `disabled`: prohibited, withdrawn, or not worth the compliance risk.

A source can have different rights for different assets. Example: Copernicus Sentinel data has open terms, while other content on the Copernicus portal may have separate restrictions. USGS text/data may be public domain while third-party photos embedded on a USGS page are not.

## 4. Important source-specific cautions

### GDELT
The GDELT Project states that its datasets may be used and redistributed without restriction provided the project is cited. That permission concerns GDELT datasets and does not override copyright or terms applicable to each publisher's article, photograph, video or other linked content. Do not mirror publisher content simply because GDELT discovered it.

### CISA KEV
Use the official CISA JSON feed and verify the current license file. Preserve CISA attribution and do not imply endorsement. The license for the catalog does not grant rights to linked vendor advisories or external vulnerability write-ups.

### USGS
USGS-authored data and information are generally public domain in the United States; credit USGS. Check each image/graphic for third-party copyright notices.

### EMSC / SeismicPortal
The SeismicPortal event API identifies its event data as CC BY 4.0. Provide attribution and link to EMSC/CSEM; retain the data disclaimer and do not imply official emergency authority.

### Copernicus
Sentinel data is free/open under the relevant EU legal notice for lawful uses, including reproduction, distribution, communication and adaptation, subject to stated exceptions. Do not assume every image, document, map or other portal asset shares the Sentinel license.

### Natural Earth
Natural Earth raster/vector map datasets are public domain. Check provenance of imported third-party layers separately.

### OpenStreetMap
OSM data is ODbL. Provide “© OpenStreetMap contributors” attribution and link to the ODbL/copyright notice. If you publicly use a derivative database, share-alike obligations may apply. OSM tile servers are a separate service with a usage policy; do not use the community tile endpoint as an unlimited production tile service. Choose a tile provider with suitable terms or self-host.

### ACLED
Do not use ACLED until the exact license is obtained. Current EULA imposes restrictions on commercial/public-sector access, redistribution, derivative materials and AI/LLM use. Do not use ACLED data as model training, embeddings or a public-facing substitute dataset without express written consent.

### OpenSky
Do not integrate its REST API into an operational live GEWC product without written permission. Current terms require a written agreement for operational API use, including non-profit live systems; commercial use also requires a license.

### RSS and news
RSS is a technical syndication mechanism, not a universal content license. Follow each publisher's terms. Prefer publisher-approved feeds and link-outs. Do not store article bodies or images by default.

### Social media
Use official APIs only. Follow each platform's rules on display, attribution, deletion, retention, privacy and derived data. No scraping, account circumvention, bulk archiving or republishing of user content.

## 5. Attribution requirements

- Show attribution near the data or map layer, not only in a buried legal page.
- Link the source name to its official source/terms page where possible.
- For map layers, show provider, license and data timestamp in the map legend or layer details.
- For derived analysis, say “GEWC analysis based on [sources]” and list those sources.
- Preserve required copyright notices and share-alike notices.
- Never use government logos, agency seals or brand marks in a way that implies endorsement.

## 6. AI processing policy

- AI may classify permitted metadata and produce original summaries.
- Do not send restricted/licensed content to an AI service unless the relevant license and privacy terms permit it.
- Do not use ACLED content for model training, embeddings or knowledge-base input without express written consent.
- Keep a provenance trail: input source IDs, model/provider, prompt/version, generated timestamp and reviewer status.
- AI summaries must link to their sources and be labelled as generated.
- Do not generate claims of responsibility, intent, casualties or impact without direct source evidence.
- A summary must not substitute for the original publisher's article.

## 7. Retention and deletion

- Keep only the data needed for the product and allowed by the source terms.
- Respect source-specific retention, deletion and correction requirements.
- For social data, implement deletion propagation where required by platform policy.
- Maintain a record of source terms and review date.
- If permission expires or is revoked, stop ingestion and delete/disable retained content as required.
- Do not commit raw restricted datasets to this public GitHub repository.

## 8. Public repository hygiene

- Do not commit API keys, passwords, Telegram bot tokens, cookies or personal data.
- Do not commit full news article text, paid datasets, unlicensed images, videos or large third-party data dumps.
- Keep only code, original documentation, source URLs, schema definitions and datasets whose license explicitly allows public redistribution.
- Include license notices for bundled open-source code and data.
- Audit existing `data/cables.json`, `data/countries.geojson`, vendor libraries and any other bundled assets: identify original source, version, license, attribution and modifications before claiming they are safe to redistribute.
- The repository currently has no declared repository-wide license. Do not add a license automatically; the owner should choose one after checking all existing code and bundled assets. A repository license does not override third-party data licenses.

## 9. Release checklist

Before a data source is enabled:
- [ ] Official source and exact dataset/API identified.
- [ ] Terms and license URL recorded.
- [ ] Intended use (personal/non-commercial/commercial) checked.
- [ ] API access and rate limits checked.
- [ ] Caching and retention checked.
- [ ] Redistribution and derivative-work rights checked.
- [ ] AI processing rights checked.
- [ ] Attribution text implemented in UI.
- [ ] Source freshness and errors visible.
- [ ] No protected content copied unnecessarily.
- [ ] Legal uncertainty marked and source disabled until resolved.

## 10. Official legal references

- GDELT terms: https://www.gdeltproject.org/about.html
- CISA KEV license: https://www.cisa.gov/sites/default/files/licenses/kev/license.txt
- USGS copyright guidance: https://www.usgs.gov/faqs/are-usgs-reportspublications-copyrighted
- EMSC SeismicPortal license: https://www.seismicportal.eu/fdsn-wsevent.html
- Copernicus Sentinel legal notice: https://cds.climate.copernicus.eu/licences/ec-sentinel
- Natural Earth terms: https://www.naturalearthdata.com/about/terms-of-use/
- OSM license: https://www.openstreetmap.org/copyright
- OSM tile policy: https://operations.osmfoundation.org/policies/tiles/
- ACLED EULA: https://acleddata.com/eula
- OpenSky terms: https://opensky-network.org/about/terms-of-use
- NOAA/NWS disclaimer: https://www.weather.gov/disclaimer
