# GEWC — Geopolitical Early Warning Center

A lightweight static OSINT dashboard for discovering geopolitical reporting from public sources.

## Features
- Responsive Dark Intelligence dashboard for desktop and mobile
- GDELT DOC API query on page load and every five minutes
- Watchlist themes: Russia–Ukraine, NATO/Europe, Middle East, China–Taiwan, energy/infrastructure
- Headline keyword labels (critical/high/standard), search, and sorting
- Direct links to original reporting and reference sources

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
