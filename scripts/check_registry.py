"""Fails if a source that is not approved is enabled, or if required fields are missing."""
import json, sys
APPROVED = {"approved_open", "approved_attribution", "approved_limited"}
REQUIRED = ["id","name","domain","category","endpoint","terms_url","license","status","attribution","allowed_use","commercial_use","redistribution","ai_processing","refresh_seconds","rate_limit_notes","last_checked_at","enabled"]
def check(reg):
    errs, ids = [], set()
    for s in reg["sources"]:
        for k in REQUIRED:
            if k not in s: errs.append(f"{s.get('id')}: missing {k}")
        if s.get("id") in ids: errs.append(f"duplicate id {s.get('id')}")
        ids.add(s.get("id"))
        if s.get("enabled") and s.get("status") not in APPROVED:
            errs.append(f"{s['id']}: enabled but status={s.get('status')}")
        if s.get("enabled") and not s.get("terms_url"):
            errs.append(f"{s['id']}: enabled without terms_url")
        if s.get("enabled") and not s.get("attribution"):
            errs.append(f"{s['id']}: enabled without attribution")
    return errs
if __name__ == "__main__":
    errs = check(json.load(open(sys.argv[1] if len(sys.argv) > 1 else "data/sources.json")))
    print("\n".join(errs) or "registry ok"); sys.exit(1 if errs else 0)
