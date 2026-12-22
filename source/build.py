import base64, json, os, sys
d = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(d, "template.html"), encoding="utf-8").read()
fiches = open(os.path.join(d, "fiches.js"), encoding="utf-8").read()
fiches_en = open(os.path.join(d, "fiches_en.js"), encoding="utf-8").read()
scen = open(os.path.join(d, "scenario.js"), encoding="utf-8").read()
scen_en = open(os.path.join(d, "scenario_en.js"), encoding="utf-8").read()
rels = open(os.path.join(d, "relations.js"), encoding="utf-8").read()
rels_en = open(os.path.join(d, "relations_en.js"), encoding="utf-8").read()
por = {}
pd = os.path.join(d, "portraits")
for f in sorted(os.listdir(pd)):
    if f.lower().endswith((".jpg", ".jpeg", ".png")):
        mime = "image/png" if f.lower().endswith(".png") else "image/jpeg"
        por[f] = "data:%s;base64,%s" % (mime, base64.b64encode(open(os.path.join(pd, f), "rb").read()).decode())
hist = open(os.path.join(d, "histoire.md"), encoding="utf-8").read()
hist_en = open(os.path.join(d, "histoire_en.md"), encoding="utf-8").read()
js = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
for m in (
    "/*__FICHES__*/",
    "/*__FICHES_EN__*/",
    "/*__SCENARIO__*/",
    "/*__SCENARIO_EN__*/",
    "/*__RELATIONS__*/",
    "/*__RELATIONS_EN__*/",
    "/*__PORTRAITS__*/{}",
    '/*__HISTOIRE__*/""',
    '/*__HISTOIRE_EN__*/""',
):
    assert t.count(m) == 1, m
t = (
    t.replace("/*__FICHES__*/", fiches.replace("</", "<\\/"))
     .replace("/*__FICHES_EN__*/", fiches_en.replace("</", "<\\/"))
     .replace("/*__SCENARIO__*/", scen.replace("</", "<\\/"))
     .replace("/*__SCENARIO_EN__*/", scen_en.replace("</", "<\\/"))
     .replace("/*__RELATIONS__*/", rels.replace("</", "<\\/"))
     .replace("/*__RELATIONS_EN__*/", rels_en.replace("</", "<\\/"))
     .replace("/*__PORTRAITS__*/{}", js(por))
     .replace('/*__HISTOIRE__*/""', js(hist))
     .replace('/*__HISTOIRE_EN__*/""', js(hist_en))
)
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(d, "index.html")
open(out, "w", encoding="utf-8").write(t)
print(out, len(t))
