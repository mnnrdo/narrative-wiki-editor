# Narrative Wiki Editor

A local-first, zero-dependency interactive editor for branching game narratives, lore encyclopedias, and side-by-side revision review.

Originally built to organize quests, story branches, and character sheets while co-creating a narrative game, and designed to work smoothly alongside AI coding/writing assistants: reviewers can annotate dialogue or prose directly, compare revisions side by side without losing the original text, and decide which edits to accept.

> **Demo dataset:** This repository ships with a self-contained bilingual (FR / EN) fictional demo (*Les phares de sel* / *The Salt Lighthouses* — 15 story steps, branching choices, 2 endings, a side quest, 9 lore entries, and a sample revision). All private game scripts and personal data from the original project have been removed.

---

## Screenshots

| Branching Story Tree | Story Reading & Side-by-Side View |
| --- | --- |
| ![Story Tree](Captures/01-Arbre.png) | ![Story View](Captures/02-Histoire.png) |

| Lore Encyclopedia Entry | Revision & Review Notes |
| --- | --- |
| ![Lore Entry](Captures/03-Fiche.png) | ![Revision View](Captures/04-Revision.png) |

---

## Key Features

- **Interactive Story Tree:** Visualize acts, main branches, choices, prerequisites, and side quests in separate columns; insert or edit nodes directly in the graph.
- **Story & Reading Mode:** Switch between scene summaries and full prose, with automatic links to lore entries and backlinks showing every scene where a character or place appears.
- **Lore Encyclopedia:** Create and edit categorized entries with aliases and cross-references.
- **Non-Destructive Revision Workflow:** Compare original vs. revised text, leave inline review comments, and export comments to Markdown.
- **Built-in FR / EN Language Switcher:** Instant 1-click toggle in the top-right header bar that switches all UI labels and the full demo dataset live between French and English, with automatic language detection (`?lang=en` / `?lang=fr` URL parameter → saved `localStorage` preference → browser language).
- **Zero External Dependencies:** Standalone HTML/CSS/JS frontend + Python 3 standard-library local server (`serve_wiki.py`) and static builder (`build.py`).

---

## Quick Start

### Option 1 — Full interactive mode (with local save)

Requires **Python 3** (no `pip` packages needed):

```bash
python source/serve_wiki.py
```

Then open `http://127.0.0.1:18771/wiki-histoire.html#acte-1` in your browser.
Edits and review notes are saved locally in `source/local_edits.json` and `source/commentaires_revue.md` (the local server listens on `127.0.0.1` only).

### Option 2 — Read-only preview

Open `wiki-histoire.html` directly in any modern browser.

### Rebuild / Export

- Rebuild the standalone HTML from `source/` files:
  ```bash
  python source/build.py wiki-histoire.html
  ```
- Export scenario and lore entries to Markdown (optional, requires Node.js):
  ```bash
  node source/exporter.js .
  ```

---

## Project Structure

```text
.
├── wiki-histoire.html        # Standalone built web app (fictional demo)
├── Captures/                 # Interface screenshots
└── source/
    ├── serve_wiki.py         # Local Python 3 server for saving edits & notes
    ├── build.py              # Rebuilds standalone HTML from sources
    ├── exporter.js           # Exports scenario & lore entries to Markdown
    ├── template.html         # App shell, styles & interactive JS
    ├── scenario.js           # Demo story graph & nodes (FR)
    ├── scenario_en.js        # Demo story graph & nodes (EN)
    ├── fiches.js             # Demo lore entries (FR)
    ├── fiches_en.js          # Demo lore entries (EN)
    ├── histoire.md           # Demo narrative text (FR)
    ├── histoire_en.md        # Demo narrative text (EN)
    └── portraits/            # Demo location illustrations
```
