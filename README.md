# ATLAS V5, Terra Intelligence: Definitive Edition
Procedural terrain and cartography workstation. Plain HTML, CSS and JavaScript, no dependencies.

![Workstation](screenshots/workstation.png)

## Setup
VS Code Live Server, or `python3 -m http.server 8000`. Tests: `node --test tests/engine.test.js`.

## GitHub Pages
Push the folder contents to a repository, then Settings > Pages > Deploy from a branch > main, / (root).

## Controls
2D: drag to pan, wheel or pinch to zoom; the Tools menu picks pan, a brush, ruler or labels.
2.5D: drag to rotate and tilt, Shift-drag to pan, presets for top-down, isometric, survey and low angle.
Keys: G generate, F focus, R reset view, E export PNG, Ctrl+S save, Ctrl+Z undo, Ctrl+Y redo.

## Features
12 presets, 10 map modes, sculpting, labels, profiles, 2.5D preview, named saves and autosave in IndexedDB, PNG, heightmap, JSON and CSV exports.

## Known limitations
See RELEASE_REPORT.md.
