import json, subprocess, sys, unittest
sys.path.insert(0, "scripts")
from check_registry import check
reg = json.load(open("data/sources.json", encoding="utf-8"))
class T(unittest.TestCase):
    def test_registry_valid(self): self.assertEqual(check(reg), [])
    def test_restricted_sources_blocked(self):
        for sid in ("acled", "opensky"):
            s = next(x for x in reg["sources"] if x["id"] == sid)
            self.assertFalse(s["enabled"])
            bad = json.loads(json.dumps(reg)); next(x for x in bad["sources"] if x["id"] == sid)["enabled"] = True
            self.assertTrue(check(bad))
    def test_unreviewed_rss_blocked(self):
        for s in reg["sources"]:
            if s["kind"] == "rss": self.assertFalse(s["enabled"])
    def test_only_approved_enabled(self):
        for s in reg["sources"]:
            if s["enabled"]: self.assertIn(s["status"], ("approved_open","approved_attribution","approved_limited"))
if __name__ == "__main__": unittest.main()
