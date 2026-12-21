#!/usr/bin/env python3
"""
Local HTTP + direct-save server for the review Wiki de l'histoire.
Zero third-party dependencies (Python 3 stdlib only).

Serves Docs/wiki-histoire/ on http://127.0.0.1:18771/wiki-histoire.html
and persists edits directly to Docs/wiki-histoire/source/local_edits.json.
"""

import json
import os
import sys
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

SOURCE_DIR = Path(__file__).resolve().parent
WIKI_DIR = SOURCE_DIR.parent
EDITS_FILE = SOURCE_DIR / "local_edits.json"
COMMENTS_MD_FILE = SOURCE_DIR / "commentaires_revue.md"
VALID_COLS = {"cases", "scenario", "fiches", "comments", "rev_ack"}
TAG_LABELS = {
    "change": "À changer",
    "cut": "À couper",
    "love": "J'adore",
    "question": "Question",
}
ACT_ORDER = ["prologue", "acte-1", "acte-2", "acte-3", "acte-4", "acte-5", "epilogue"]


def load_db() -> dict:
    if EDITS_FILE.is_file():
        try:
            data = json.loads(EDITS_FILE.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                for c in VALID_COLS:
                    data.setdefault(c, {})
                return data
        except Exception:
            pass
    return {c: {} for c in VALID_COLS}


def export_comments_md(data: dict) -> None:
    raw = data.get("comments") or {}
    items = [v for v in raw.values() if isinstance(v, dict) and v.get("comment")]

    def sort_key(c: dict):
        act = c.get("actId") or ""
        ai = ACT_ORDER.index(act) if act in ACT_ORDER else 999
        return (ai, str(c.get("nodeId") or ""), bool(c.get("resolved")), str(c.get("createdAt") or ""))

    items.sort(key=sort_key)
    open_cnt = sum(1 for c in items if not c.get("resolved"))
    lines = [
        "# Commentaires de la rédaction — Version Premium",
        "",
        f"*Synchronisé automatiquement depuis le Wiki · {open_cnt} ouvert(s) / {len(items)} au total.*",
        "",
    ]
    if not items:
        lines.append("Aucun commentaire pour le moment.")
    else:
        cur_act = None
        cur_node = None
        for c in items:
            act_id = str(c.get("actId") or "inconnu")
            act_kicker = str(c.get("actKicker") or act_id)
            node_id = str(c.get("nodeId") or "inconnu")
            node_titre = str(c.get("nodeTitre") or node_id)
            if act_id != cur_act:
                cur_act = act_id
                lines.append(f"## {act_kicker} (`{act_id}`)")
                lines.append("")
            if node_id != cur_node:
                cur_node = node_id
                lines.append(f"### `{node_id}` — {node_titre}")
                lines.append("")
            badges = []
            tag = c.get("tag") or ""
            if tag in TAG_LABELS:
                badges.append(f"[{TAG_LABELS[tag]}]")
            if c.get("resolved"):
                badges.append("[Traité]")
            quote = (c.get("quote") or "").strip()
            if quote:
                q_fmt = quote.replace("\r\n", "\n").replace("\n", " / ")
                lines.append(f"> « {q_fmt} »")
            else:
                lines.append("> *(Commentaire général sur l'étape)*")
            prefix_badge = f"**{' '.join(badges)}** " if badges else ""
            cm_body = str(c.get("comment") or "").strip().replace("\r\n", "\n").replace("\n", "\n  ")
            lines.append(f"- {prefix_badge}{cm_body}")
            pre = str(c.get("prefix") or "").replace("\n", " ")
            suf = str(c.get("suffix") or "").replace("\n", " ")
            if pre or suf:
                q_short = quote[:60].replace("\n", " ")
                lines.append(f"  - *Contexte* : `…{pre}[{q_short}]{suf}…`")
            lines.append(f"  - *ID* : `{c.get('id', '')}` · *Maj* : `{c.get('updatedAt') or c.get('createdAt') or ''}`")
            lines.append("")
    tmp = COMMENTS_MD_FILE.with_suffix(".md.tmp")
    tmp.write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8")
    os.replace(tmp, COMMENTS_MD_FILE)


def save_db(data: dict) -> None:
    tmp = EDITS_FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, EDITS_FILE)
    if "comments" in data:
        export_comments_md(data)


class WikiHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(WIKI_DIR), **kwargs)

    def _send_json(self, obj: dict, code: int = 200) -> None:
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def end_headers(self) -> None:
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        if self.path.endswith(".html") or self.path == "/":
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self.end_headers()

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/db":
            self._send_json(load_db())
            return
        super().do_GET()

    def do_POST(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        parts = [p for p in parsed.path.split("/") if p]
        qs = urllib.parse.parse_qs(parsed.query)
        if len(parts) == 4 and parts[0] == "api" and parts[1] == "db" and parts[2] in VALID_COLS:
            col, doc_id = parts[2], urllib.parse.unquote(parts[3])
            if qs.get("delete") == ["1"]:
                data = load_db()
                data.setdefault(col, {}).pop(doc_id, None)
                save_db(data)
                self._send_json({"ok": True})
                return
            length = int(self.headers.get("Content-Length", "0") or "0")
            raw = self.rfile.read(length) if length > 0 else b"{}"
            try:
                payload = json.loads(raw.decode("utf-8"))
            except Exception as e:
                self._send_json({"ok": False, "error": str(e)}, 400)
                return
            data = load_db()
            data.setdefault(col, {})[doc_id] = payload
            save_db(data)
            self._send_json({"ok": True})
            return
        self._send_json({"ok": False, "error": "not found"}, 404)

    def do_DELETE(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        parts = [p for p in parsed.path.split("/") if p]
        if len(parts) == 4 and parts[0] == "api" and parts[1] == "db" and parts[2] in VALID_COLS:
            col, doc_id = parts[2], urllib.parse.unquote(parts[3])
            data = load_db()
            data.setdefault(col, {}).pop(doc_id, None)
            save_db(data)
            self._send_json({"ok": True})
            return
        self._send_json({"ok": False, "error": "not found"}, 404)

    def log_message(self, fmt: str, *args) -> None:
        pass


def main() -> int:
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 18771
    srv = ThreadingHTTPServer(("127.0.0.1", port), WikiHandler)
    print(f"[wiki] Serveur local actif sur http://127.0.0.1:{port}/wiki-histoire.html (sauvegarde -> {EDITS_FILE})", flush=True)
    srv.serve_forever()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
