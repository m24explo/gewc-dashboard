"""Collects the news feed from sources enabled (and approved) in data/sources.json.
Never fails the workflow because a source is down: the error is recorded and the last good GDELT items are kept, marked stale."""
import json, subprocess, sys, time, datetime, urllib.parse, urllib.request, urllib.error
sys.path.insert(0, "scripts")
from check_registry import check, APPROVED

OUT = "data/gdelt-feed.json"
now = datetime.datetime.now(datetime.timezone.utc)
reg = json.load(open("data/sources.json", encoding="utf-8"))
errs = check(reg)
if errs:
    print("\n".join(errs)); sys.exit(1)

def previous():
    try:
        old = json.loads(subprocess.check_output(["git", "show", "HEAD:" + OUT]))
        return old
    except Exception:
        return {}

def fetch_gdelt(src):
    query = '(Ukraine OR Russia OR NATO OR Taiwan OR Israel OR Iran OR "South China Sea" OR missile OR drone OR "military escalation" OR "critical infrastructure") sourcelang:english'
    params = urllib.parse.urlencode({"query": query, "mode": "ArtList", "format": "json", "maxrecords": 100, "sort": "DateDesc", "timespan": "24h"})
    req = urllib.request.Request(src["endpoint"] + "?" + params, headers={"User-Agent": "GEWC/1.0 (+https://github.com/m24explo/gewc-dashboard)", "Accept": "application/json"})
    last = None
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                payload = json.load(r)
            out = []
            for a in payload.get("articles", []):
                if a.get("title") and a.get("url"):
                    out.append({"title": a["title"], "url": a["url"], "domain": a.get("domain", ""), "seendate": a.get("seendate", ""),
                                "source": "GDELT", "source_id": src["id"], "retrieved_at": now.isoformat()})
            return out
        except urllib.error.HTTPError as e:
            last = e
            wait = int(e.headers.get("Retry-After", "0") or 0) if e.code == 429 else 0
            time.sleep(min(max(wait, 5 * (attempt + 1)), 30))
        except Exception as e:
            last = e
            time.sleep(5 * (attempt + 1))
    raise last

ADAPTERS = {"gdelt-doc": fetch_gdelt}
articles, health = [], []
old = previous()
old_items = [a for a in old.get("articles", []) if a.get("source") == "GDELT"]   # never carry over publisher RSS items
old_health = {s["id"]: s for s in old.get("sources", [])}
for src in reg["sources"]:
    h = {"id": src["id"], "name": src["name"], "status_license": src["status"], "refresh_seconds": src["refresh_seconds"]}
    prev = old_health.get(src["id"], {})
    h["last_success_at"] = prev.get("last_success_at")
    if not src["enabled"]:
        h.update(state="license_review" if src["status"] in ("review_required", "permission_required") else "disabled", count=0)
    elif src["id"] not in ADAPTERS:
        h.update(state="disabled", count=0, error="no adapter implemented")
    else:
        try:
            items = ADAPTERS[src["id"]](src)
            articles += items
            h.update(state="ok", count=len(items), last_success_at=now.isoformat(), error=None)
            print(src["id"], "ok", len(items))
        except Exception as e:
            h.update(state="failing", count=0, error=repr(e)[:200])
            print(src["id"], "FAILED", repr(e))
            seen = {a["url"] for a in articles}
            kept = [dict(a, stale=True) for a in old_items if a["url"] not in seen]
            articles += kept
            h["kept_stale_items"] = len(kept)
    health.append(h)

seen, unique = set(), []
for a in articles:
    if a["url"] not in seen:
        seen.add(a["url"]); unique.append(a)
enabled_states = [h["state"] for h in health if h["state"] in ("ok", "failing")]
overall = "offline" if enabled_states and all(s == "failing" for s in enabled_states) else ("degraded" if "failing" in enabled_states else "ok")
out = {"schema_version": 2, "source": "GDELT DOC 2.0", "citation": "Source: The GDELT Project (gdeltproject.org)", "fetchedAt": now.isoformat(),
       "expected_refresh_seconds": 900, "overall": overall, "sources": health, "count": len(unique), "articles": unique}
json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("Saved", len(unique), "articles; overall:", overall)
