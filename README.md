# Narrative Wiki Editor

A local-first, zero-dependency interactive editor for branching game narratives, lore encyclopedias, character knowledge tracking, and side-by-side editorial review.

Originally built to organize quests, story branches, and character sheets while co-creating a narrative game, and designed to work smoothly alongside AI coding/writing assistants: authors and reviewers can edit nodes inline, annotate prose directly, compare Before / After revisions without losing the original text, and even spin up their own custom branching story directly in the browser.

> **Demo dataset:** This repository ships with a self-contained bilingual (FR / EN) fictional demo (*Les phares de sel* / *The Salt Lighthouses* — 15 story steps, branching choices, 2 endings, a side quest, 10 lore entries, 11 evolving relationships, 5 tracked secrets/facts with Player dramatic irony & lies, and a sample editorial revision). All private game scripts and personal data from the original project have been removed.

---

## Screenshots

| Branching Story Tree | Story & Side-by-Side Revisions |
| --- | --- |
| ![Story Tree](Captures/01-Arbre.png) | ![Story & Revisions](Captures/02-Histoire.png) |

| Relationship Map & Interactive Choice Playback | Character Knowledge Matrix (Player + Dramatic Irony) |
| --- | --- |
| ![Relationship Map](Captures/03-Relations.png) | ![Character Knowledge](Captures/04-Savoirs.png) |

| Automated Narrative Consistency Checks |
| --- |
| ![Consistency Checks](Captures/05-Coherence.png) |

---

## Key Features

- **Interactive Story Tree:** Visualize acts, main branches, player choices, hidden POV scenes (`◈ Hidden POV`), prerequisites, and side quests in separate columns; insert or edit steps directly in the graph with full **Undo / Redo** (`Ctrl+Z` / `Ctrl+Y`).
- **Create Your Own Story & Browser Sandbox:** Works immediately in any browser with local auto-save (`localStorage`) — no backend required. Click **✨ Create my own story** to start from a starter branching canvas, a blank slate, or a clone of the demo; add new acts, create lore entries, and **Export / Import** complete versioned JSON projects (`schemaVersion: 1`).
- **Story Reading & Non-Destructive Revision Review:** Switch between scene summaries and full prose with automatic lore linking and backlinks, compare original vs. revised text with inline Before / After diffs, leave highlighted review comments, and export review notes to Markdown.
- **Interactive Relationship Map & Playable Choice Timeline (`#relations`):** Pure-SVG draggable/zoomable graph linking characters, factions, locations, and items with color-coded typed bonds, focus mode, optional lies/secrets overlay, smooth chronological playback (`▶ Play`) that pauses interactively at every narrative choice, and one-click **SVG export**.
- **Character Knowledge Matrix (`#savoirs`):** Track what the **👁️ Player** and each character know, suspect, are unaware of, or falsely believe at any timeline step — including lies, secrets, confidences, and automatic **Dramatic Irony** indicators (`Player > Hero` and inter-character).
- **Narrative Consistency Checks (`#coherence`):** Automated audit in **Global** or **Active Path** (branch-aware) mode flagging chronological contradictions, relationship window errors, epistemic/knowledge contradictions, broken branches/cycles, and missing lore references — with one-click jumps and **Markdown report export**.
- **Built-in FR / EN Switcher, Translation Notice & URL Parameters:** Instant 1-click language toggle (`FR | EN`), clear untranslated-content notice for user-authored stories/entries (plus optional on-device browser translation when supported), light/dark WCAG-checked themes, and URL parameters (`?lang=en|fr`, `?theme=light|dark`, `?view=recit`, `?rev=1`, `?step=<nodeId>`, `?play=1`).
- **Zero External Dependencies:** Standalone HTML/CSS/JS frontend + hardened Python 3 standard-library local server (`serve_wiki.py`), deterministic static builder (`build.py`), and automated `unittest` suite (`tests/test_suite.py`).

---

## Quick Start

### Option 1 — Instant browser sandbox (zero setup)

Open `wiki-histoire.html` directly in any modern browser. All edits, custom stories, relationships, knowledge states, and review comments are auto-saved locally in the browser and can be exported/imported as JSON anytime.

### Option 2 — Local disk persistence server

Requires **Python 3** (no `pip` packages needed):

```bash
python source/serve_wiki.py
```

Then open `http://127.0.0.1:18771/wiki-histoire.html#acte-1` in your browser.
Edits and review notes are saved atomically on disk in `source/local_edits.json` and `source/commentaires_revue.md` (the server listens on `127.0.0.1` only and enforces local Host/Origin and static-path allowlist checks).

### Rebuild, Export & Test

- Rebuild the standalone HTML from `source/` files:
  ```bash
  python source/build.py wiki-histoire.html
  ```
- Run the zero-dependency automated test suite:
  ```bash
  python -m unittest discover -s tests -v
  ```
- Export scenario and lore entries to Markdown (optional, requires Node.js):
  ```bash
  node source/exporter.js . --lang=en --include-edits --include-revisions
  ```

---

## Project Structure

```text
.
├── wiki-histoire.html        # Standalone built web app (fictional demo)
├── LICENSE                   # MIT License
├── Captures/                 # Interface screenshots
├── tests/
│   └── test_suite.py         # Automated Python 3 unittest suite
└── source/
    ├── serve_wiki.py         # Hardened local Python 3 server for disk persistence
    ├── build.py              # Rebuilds standalone HTML from sources
    ├── exporter.js           # Exports scenario & lore entries to Markdown (FR / EN)
    ├── template.html         # App shell, styles & interactive JS
    ├── scenario.js           # Demo story graph & nodes (FR)
    ├── scenario_en.js        # Demo story graph & nodes (EN)
    ├── relations.js          # Demo relationships, timeline metadata & character knowledge (FR)
    ├── relations_en.js       # Demo relationships, timeline metadata & character knowledge (EN)
    ├── fiches.js             # Demo lore entries (FR)
    ├── fiches_en.js          # Demo lore entries (EN)
    ├── histoire.md           # Demo narrative text (FR)
    ├── histoire_en.md        # Demo narrative text (EN)
    └── portraits/            # Demo location illustrations
```

## License

MIT — see [LICENSE](LICENSE).
