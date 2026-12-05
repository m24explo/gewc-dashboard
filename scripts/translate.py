"""Adds title_ro to the feed with the open-source Argos en->ro model (runs in GitHub Actions)."""
import json, os, pathlib, subprocess, urllib.request, zipfile

FEED = pathlib.Path("data/gdelt-feed.json")
URL = "https://argos-net.com/v1/translate-en_ro-1_9.argosmodel"
HOME = pathlib.Path.home() / ".gewc-model"

feed = json.loads(FEED.read_text(encoding="utf-8"))
try:
    old = json.loads(subprocess.check_output(["git", "show", "HEAD:data/gdelt-feed.json"]))
    cache = {a["title"]: a["title_ro"] for a in old["articles"] if a.get("title_ro")}
except Exception:
    cache = {}
for a in feed["articles"]:
    if a["title"] in cache:
        a["title_ro"] = cache[a["title"]]
todo = [a for a in feed["articles"] if "title_ro" not in a]
if todo:
    import ctranslate2, sentencepiece
    if not list(HOME.glob("*/model")):
        HOME.mkdir(exist_ok=True)
        archive = HOME / "model.zip"
        req = urllib.request.Request(URL, headers={"User-Agent": "GEWC/1.0"})
        with urllib.request.urlopen(req, timeout=120) as r:
            archive.write_bytes(r.read())
        zipfile.ZipFile(archive).extractall(HOME)
        archive.unlink()
    root = next(HOME.glob("*/model")).parent
    sp = sentencepiece.SentencePieceProcessor(model_file=str(root / "sentencepiece.model"))
    tr = ctranslate2.Translator(str(root / "model"), device="cpu")
    out = tr.translate_batch([sp.encode(a["title"], out_type=str) for a in todo], beam_size=4, max_batch_size=32)
    for a, o in zip(todo, out):
        a["title_ro"] = "".join(o.hypotheses[0]).replace("▁", " ").strip()
FEED.write_text(json.dumps(feed, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("Translated", len(todo), "new titles")
