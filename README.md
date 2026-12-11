# GEWC — Geopolitical Early Warning Center

A lightweight static OSINT dashboard for discovering geopolitical reporting from public sources.

## Features
- Responsive Dark Intelligence dashboard for desktop and mobile
- Headlines from the GDELT DOC API, collected every 15 minutes by a GitHub Actions workflow (periodic, not live)
- Watchlist themes: Russia–Ukraine, NATO/Europe, Middle East, China–Taiwan, energy/infrastructure
- Headline keyword matches (not risk scores), search, and sorting
- Source registry (`data/sources.json`) with license status and per-source health; see `docs/AUDIT.md`
- Direct links to original reporting and reference sources

## Project documentation

Before implementing new features, read the project specifications:

- [Product vision and functional requirements](docs/PRODUCT_VISION.md)
- [Data sources and API catalogue](docs/DATA_SOURCES.md)
- [Copyright, licensing and data governance](docs/COPYRIGHT_AND_DATA_GOVERNANCE.md)
- [Architecture and implementation roadmap](docs/ARCHITECTURE_AND_ROADMAP.md)
- [Claude implementation brief](docs/CLAUDE_IMPLEMENTATION_BRIEF.md)

**Important:** sources are not automatically cleared for every use. ACLED and OpenSky are marked permission-required for the proposed operational dashboard. News articles, images, videos and livestreams must not be copied or rebroadcast without the relevant rights. See the copyright and source documents.

## Limitations
- GDELT is an article-discovery service, not a verification authority.
- Priority labels are simple headline keyword matches, not an intelligence assessment.
- A missing result does not mean an event did not occur.
- Browser/API/network availability can affect data retrieval.
- This version does not send Telegram notifications or guarantee real-time alerts.

## Publish with GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. The included workflow deploys the site on pushes to the main branch.
4. After the first successful workflow, GitHub displays the live URL in Settings → Pages. It will normally be https://m24explo.github.io/gewc-dashboard/.

## Local preview
Open index.html in a modern browser. If the browser blocks requests from local files, serve the folder with a local static web server.

## Next stage
Telegram bot alerts can be added through a server-side automation such as n8n. Keep bot tokens and chat IDs in server-side secrets/environment variables. Never put secrets in this public repository or browser JavaScript.
