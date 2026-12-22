#!/usr/bin/env python3
"""
Local HTTP + direct-save server for Narrative Wiki Editor.
Zero third-party dependencies (Python 3 stdlib only).

Serves the standalone wiki on http://127.0.0.1:18771/wiki-histoire.html
and persists edits atomically to source/local_edits.json.
"""

import json
import os
import shutil
import sys
import tempfile
import threading
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

SOURCE_DIR = Path(__file__).resolve().parent
WIKI_DIR = SOURCE_DIR.parent
EDITS_FILE = SOURCE_DIR / "local_edits.json"
COMMENTS_MD_FILE = SOURCE_DIR / "commentaires_revue.md"
VALID_COLS = {"cases", "scenario", "fiches", "comments", "rev_ack", "relations", "knowledge", "entity_meta", "project"}
ALLOWED_STATIC_FILES = {"/wiki-histoire.html", "/index.html", "/favicon.ico"}
ALLOWED_STATIC_PREFIXES = ("/Captures/", "/source/portraits/")
DB_LOCK = threading.Lock()
TAG_LABELS = {
    "change": "À changer",
    "cut": "À couper",
    "love": "J'adore",
    "question": "Question",
}
ACT_ORDER = ["prologue", "acte-1", "acte-2", "acte-3", "acte-4", "acte-5", "epilogue"]


class CorruptDatabaseError(RuntimeError):
    """Raised when local_edits.json exists on disk but cannot be parsed."""


def _empty_db() -> dict:
    return {c: {} for c in VALID_COLS}


def _atomic_write_text(target: Path, text: str) -> None:
    target.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_name = tempfile.mkstemp(prefix=f".{target.name}.", suffix=".tmp", dir=str(target.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as f:
            f.write(text)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp_name, target)
    except Exception:
        try:
            os.unlink(tmp_name)
        except OSError:
            pass
        raise


def load_db() -> dict:
    if not EDITS_FILE.is_file():
        return _empty_db()
    try:
        raw = EDITS_FILE.read_text(encoding="utf-8")
        data = json.loads(raw) if raw.strip() else {}
        if not isinstance(data, dict):
            raise ValueError("Root JSON must be an object")
        for c in VALID_COLS:
            if not isinstance(data.get(c), dict):
                data[c] = {}
        return data
    except Exception as exc:
        bak = EDITS_FILE.with_suffix(".json.corrupt.bak")
        if not bak.exists():
            try:
                shutil.copy2(EDITS_FILE, bak)
            except OSError:
                pass
        raise CorruptDatabaseError(f"Cannot parse {EDITS_FILE.name}: {exc}") from exc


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
    _atomic_write_text(COMMENTS_MD_FILE, "\n".join(lines).rstrip() + "\n")


def save_db(data: dict) -> None:
    _atomic_write_text(EDITS_FILE, json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    if "comments" in data:
        export_comments_md(data)


def _is_local_origin(origin: str, port: int) -> bool:
    if not origin or origin == "null":
        return True
    parsed = urllib.parse.urlparse(origin)
    return parsed.scheme == "http" and parsed.hostname in {"127.0.0.1", "localhost"} and parsed.port in {port, None}


def _is_local_host(host_header: str) -> bool:
    if not host_header:
        return True
    host = host_header.split(":")[0].strip().lower()
    return host in {"127.0.0.1", "localhost"}


def _is_allowed_static(req_path: str) -> bool:
    clean = urllib.parse.unquote(req_path)
    if ".." in clean.split("/"):
        return False
    if clean in {"", "/"}:
        return True
    if clean in ALLOWED_STATIC_FILES:
        return True
    return any(clean.startswith(p) for p in ALLOWED_STATIC_PREFIXES)


class WikiHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(WIKI_DIR), **kwargs)

    def _server_port(self) -> int:
        return int(self.server.server_address[1])

    def _check_local_security(self) -> bool:
        if not _is_local_host(self.headers.get("Host", "")):
            self._send_json({"ok": False, "error": "forbidden host"}, 403)
            return False
        origin = self.headers.get("Origin", "")
        if origin and not _is_local_origin(origin, self._server_port()):
            self._send_json({"ok": False, "error": "forbidden origin"}, 403)
            return False
        return True

    def _send_json(self, obj: dict, code: int = 200) -> None:
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def end_headers(self) -> None:
        origin = self.headers.get("Origin", "")
        if origin and _is_local_origin(origin, self._server_port()):
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
        if self.path.endswith(".html") or self.path == "/":
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_OPTIONS(self) -> None:
        if not self._check_local_security():
            return
        self.send_response(204)
        self.end_headers()

    def do_GET(self) -> None:
        if not self._check_local_security():
            return
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/db":
            try:
                with DB_LOCK:
                    data = load_db()
                self._send_json(data)
            except CorruptDatabaseError as e:
                self._send_json({"ok": False, "error": str(e)}, 500)
            return
        if parsed.path in {"", "/"}:
            self.path = "/wiki-histoire.html"
            super().do_GET()
            return
        if not _is_allowed_static(parsed.path):
            self.send_error(403, "Forbidden")
            return
        super().do_GET()

    def do_POST(self) -> None:
        if not self._check_local_security():
            return
        parsed = urllib.parse.urlparse(self.path)
        parts = [p for p in parsed.path.split("/") if p]
        qs = urllib.parse.parse_qs(parsed.query)
        if len(parts) == 4 and parts[0] == "api" and parts[1] == "db" and parts[2] in VALID_COLS:
            col, doc_id = parts[2], urllib.parse.unquote(parts[3])
            if qs.get("delete") == ["1"]:
                try:
                    with DB_LOCK:
                        data = load_db()
                        data.setdefault(col, {}).pop(doc_id, None)
                        save_db(data)
                    self._send_json({"ok": True})
                except CorruptDatabaseError as e:
                    self._send_json({"ok": False, "error": str(e)}, 500)
                except Exception as e:
                    self._send_json({"ok": False, "error": str(e)}, 500)
                return
            length = int(self.headers.get("Content-Length", "0") or "0")
            raw = self.rfile.read(length) if length > 0 else b"{}"
            try:
                payload = json.loads(raw.decode("utf-8"))
            except Exception as e:
                self._send_json({"ok": False, "error": str(e)}, 400)
                return
            try:
                with DB_LOCK:
                    data = load_db()
                    data.setdefault(col, {})[doc_id] = payload
                    save_db(data)
                self._send_json({"ok": True})
            except CorruptDatabaseError as e:
                self._send_json({"ok": False, "error": str(e)}, 500)
            except Exception as e:
                self._send_json({"ok": False, "error": str(e)}, 500)
            return
        self._send_json({"ok": False, "error": "not found"}, 404)

    def do_DELETE(self) -> None:
        if not self._check_local_security():
            return
        parsed = urllib.parse.urlparse(self.path)
        parts = [p for p in parsed.path.split("/") if p]
        if len(parts) == 4 and parts[0] == "api" and parts[1] == "db" and parts[2] in VALID_COLS:
            col, doc_id = parts[2], urllib.parse.unquote(parts[3])
            try:
                with DB_LOCK:
                    data = load_db()
                    data.setdefault(col, {}).pop(doc_id, None)
                    save_db(data)
                self._send_json({"ok": True})
            except CorruptDatabaseError as e:
                self._send_json({"ok": False, "error": str(e)}, 500)
            except Exception as e:
                self._send_json({"ok": False, "error": str(e)}, 500)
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
