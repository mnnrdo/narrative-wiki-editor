#!/usr/bin/env python3
"""Zero-dependency automated test suite for Narrative Wiki Editor.

Run from repository root:
    python -m unittest discover -s tests -v
"""
from __future__ import annotations

import concurrent.futures
import http.client
import json
import os
import re
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = REPO_ROOT / "source"


def find_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


class BuildAndSyntaxTests(unittest.TestCase):
    def test_build_is_deterministic_and_injects_all_placeholders(self):
        with tempfile.TemporaryDirectory() as tmp:
            out1 = Path(tmp) / "wiki1.html"
            out2 = Path(tmp) / "wiki2.html"
            r1 = subprocess.run(
                [sys.executable, str(SRC_DIR / "build.py"), str(out1)],
                cwd=str(REPO_ROOT),
                capture_output=True,
                text=True,
                check=True,
            )
            r2 = subprocess.run(
                [sys.executable, str(SRC_DIR / "build.py"), str(out2)],
                cwd=str(REPO_ROOT),
                capture_output=True,
                text=True,
                check=True,
            )
            self.assertIn("wiki1.html", r1.stdout)
            self.assertIn("wiki2.html", r2.stdout)
            html1 = out1.read_text(encoding="utf-8")
            html2 = out2.read_text(encoding="utf-8")
            self.assertEqual(html1, html2, "Build output should be deterministic")
            for marker in [
                "/*__FICHES__*/",
                "/*__FICHES_EN__*/",
                "/*__SCENARIO__*/",
                "/*__SCENARIO_EN__*/",
                "/*__RELATIONS__*/",
                "/*__RELATIONS_EN__*/",
                "/*__PORTRAITS__*/",
                "/*__HISTOIRE__*/",
                "/*__HISTOIRE_EN__*/",
            ]:
                self.assertNotIn(marker, html1, f"Placeholder {marker} was not substituted")

            # Validate JS blocks with Node if available
            node = shutil.which("node")
            if node:
                check_js = (
                    "const fs=require('fs'),vm=require('vm');"
                    "const h=fs.readFileSync(process.argv[1],'utf8');"
                    "const re=/<script>([\\s\\S]*?)<\\/script>/g;"
                    "let m,i=0;"
                    "while((m=re.exec(h))){new vm.Script(m[1],{filename:'block_'+(++i)+'.js'});}"
                    "if(i<2)throw new Error('Expected at least 2 script blocks');"
                    "console.log('OK:'+i);"
                )
                res = subprocess.run(
                    [node, "-e", check_js, str(out1)],
                    capture_output=True,
                    text=True,
                    check=True,
                )
                self.assertIn("OK:", res.stdout)

    def test_fr_en_dataset_parity(self):
        node = shutil.which("node")
        if not node:
            self.skipTest("node not installed")
        script = (
            "const fs=require('fs'),vm=require('vm'),path=require('path');"
            "const dir=process.argv[1];"
            "const ctx={};vm.createContext(ctx);"
            "for(const f of ['fiches.js','fiches_en.js','scenario.js','scenario_en.js','relations.js','relations_en.js']){"
            "  let code=fs.readFileSync(path.join(dir,f),'utf8');"
            "  code=code.replace(/^(const|let)\\s+/gm,'var ');"
            "  vm.runInContext(code,ctx);"
            "}"
            "const ids=a=>a.map(x=>x.id).sort();"
            "const out={"
            "  fichesFr:ids(ctx.FICHES),fichesEn:ids(ctx.FICHES_EN),"
            "  actsFr:ids(ctx.SCENARIO),actsEn:ids(ctx.SCENARIO_EN),"
            "  stepsFr:ctx.SCENARIO.flatMap(a=>a.noeuds.map(n=>n.id)).sort(),"
            "  stepsEn:ctx.SCENARIO_EN.flatMap(a=>a.noeuds.map(n=>n.id)).sort(),"
            "  relsFr:ids(ctx.RELATIONS),relsEn:ids(ctx.RELATIONS_EN),"
            "  knowFr:ids(ctx.KNOWLEDGE),knowEn:ids(ctx.KNOWLEDGE_EN),"
            "  playerKnowFr:ctx.KNOWLEDGE.filter(k=>(k.detenteurs||[]).some(d=>d.perso==='__player__')).map(k=>k.id).sort(),"
            "  playerKnowEn:ctx.KNOWLEDGE_EN.filter(k=>(k.detenteurs||[]).some(d=>d.perso==='__player__')).map(k=>k.id).sort()"
            "};"
            "console.log(JSON.stringify(out));"
        )
        res = subprocess.run([node, "-e", script, str(SRC_DIR)], capture_output=True, text=True, check=True)
        data = json.loads(res.stdout)
        self.assertEqual(data["fichesFr"], data["fichesEn"])
        self.assertEqual(data["actsFr"], data["actsEn"])
        self.assertEqual(data["stepsFr"], data["stepsEn"])
        self.assertEqual(data["relsFr"], data["relsEn"])
        self.assertEqual(data["knowFr"], data["knowEn"])
        self.assertEqual(data["playerKnowFr"], data["playerKnowEn"])
        self.assertEqual(len(data["fichesFr"]), 10)
        self.assertEqual(len(data["stepsFr"]), 15)
        self.assertEqual(len(data["relsFr"]), 11)
        self.assertEqual(len(data["knowFr"]), 5)
        self.assertEqual(len(data["playerKnowFr"]), 5)

    def test_exporter_cli_fr_and_en_and_edits(self):
        node = shutil.which("node")
        if not node:
            self.skipTest("node not installed")
        with tempfile.TemporaryDirectory() as tmp:
            subprocess.run(
                [node, str(SRC_DIR / "exporter.js"), str(tmp), "--lang=en", "--include-revisions"],
                cwd=str(REPO_ROOT),
                capture_output=True,
                text=True,
                check=True,
            )
            md = (Path(tmp) / "scenario_step_by_step_en.md").read_text(encoding="utf-8")
            self.assertIn("Scenario, step by step", md)
            self.assertIn("Hidden POV", md)
            self.assertIn("Revision Notes", md)
            lore = (Path(tmp) / "lore_entries_en.md").read_text(encoding="utf-8")
            self.assertIn("Lore Encyclopedia", lore)

    def test_public_repo_has_no_private_or_internal_leaks(self):
        forbidden = [
            "The Wind Remembers",
            "thewindremembers",
            "C:\\Users\\",
            "dis « recopie »",
            "copie-le et dis",
        ]
        for p in REPO_ROOT.rglob("*"):
            if ".git" in p.parts or "__pycache__" in p.parts or not p.is_file():
                continue
            if p.suffix.lower() not in {".html", ".js", ".py", ".md", ".json", ".txt"}:
                continue
            if p.name == "test_suite.py":
                continue
            txt = p.read_text(encoding="utf-8", errors="ignore")
            for term in forbidden:
                self.assertNotIn(
                    term.lower(),
                    txt.lower(),
                    f"Forbidden term {term!r} found in {p.relative_to(REPO_ROOT)}",
                )


class ServeWikiSecurityAndPersistenceTests(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="wiki_srv_test_"))
        shutil.copytree(SRC_DIR, self.tmp / "source")
        (self.tmp / "wiki-histoire.html").write_text("<html><body>demo</body></html>", encoding="utf-8")
        (self.tmp / "secret.txt").write_text("TOP_SECRET", encoding="utf-8")

        # Load serve_wiki from temp copy so its ROOT/DB_PATH point to self.tmp
        import importlib.util
        spec = importlib.util.spec_from_file_location("serve_wiki_test", self.tmp / "source" / "serve_wiki.py")
        self.mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.mod)
        self.port = find_free_port()
        self.srv = self.mod.ThreadingHTTPServer(("127.0.0.1", self.port), self.mod.WikiHandler)
        self.thread = threading.Thread(target=self.srv.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self):
        self.srv.shutdown()
        self.srv.server_close()
        shutil.rmtree(self.tmp, ignore_errors=True)

    def req(self, method: str, path: str, body: str | None = None, headers: dict | None = None):
        conn = http.client.HTTPConnection("127.0.0.1", self.port, timeout=5)
        hdrs = {"Host": f"127.0.0.1:{self.port}"}
        if headers:
            hdrs.update(headers)
        conn.request(method, path, body=body.encode("utf-8") if body is not None else None, headers=hdrs)
        resp = conn.getresponse()
        raw = resp.read()
        conn.close()
        return resp.status, dict(resp.getheaders()), raw

    def test_static_whitelist_and_traversal_blocked(self):
        st, _, body = self.req("GET", "/wiki-histoire.html")
        self.assertEqual(st, 200)
        self.assertIn(b"demo", body)

        for forbidden_path in [
            "/secret.txt",
            "/source/serve_wiki.py",
            "/source/local_edits.json",
            "/../secret.txt",
            "/%2e%2e/secret.txt",
        ]:
            st, _, _ = self.req("GET", forbidden_path)
            self.assertEqual(st, 403, f"Expected 403 for {forbidden_path}, got {st}")

    def test_external_origin_and_host_rejected(self):
        st, _, _ = self.req("GET", "/api/db", headers={"Origin": "https://evil.example"})
        self.assertEqual(st, 403)
        st, _, _ = self.req("POST", "/api/db/cases/home", body="{}", headers={"Origin": "https://evil.example"})
        self.assertEqual(st, 403)
        st, _, _ = self.req("GET", "/api/db", headers={"Host": "evil.example"})
        self.assertEqual(st, 403)

    def test_concurrent_writes_lose_zero_records(self):
        def worker(i: int):
            payload = json.dumps({"id": f"rel_{i}", "label": f"Link {i}"})
            st, _, _ = self.req("POST", f"/api/db/relations/rel_{i}", body=payload, headers={"Content-Type": "application/json"})
            return st

        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
            statuses = list(pool.map(worker, range(16)))
        self.assertEqual(statuses, [200] * 16)

        st, _, raw = self.req("GET", "/api/db")
        self.assertEqual(st, 200)
        data = json.loads(raw.decode("utf-8"))
        self.assertEqual(len(data["relations"]), 16)
        for i in range(16):
            self.assertEqual(data["relations"][f"rel_{i}"]["label"], f"Link {i}")

    def test_corrupt_database_is_preserved_and_not_overwritten(self):
        db_file = self.tmp / "source" / "local_edits.json"
        db_file.write_text("{corrupt json", encoding="utf-8")

        st_get, _, _ = self.req("GET", "/api/db")
        self.assertEqual(st_get, 500)

        st_post, _, _ = self.req("POST", "/api/db/cases/test", body='{"modifs":{}}', headers={"Content-Type": "application/json"})
        self.assertEqual(st_post, 500)
        self.assertEqual(db_file.read_text(encoding="utf-8"), "{corrupt json")
        bak = db_file.with_suffix(".json.corrupt.bak")
        self.assertTrue(bak.exists(), "Corrupt backup should be written")


if __name__ == "__main__":
    unittest.main()
