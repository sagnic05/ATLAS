# V5 release report
## Changes
Continuous 2.5D rotation and tilt, camera presets, directional light, side walls and labels hidden behind ridges; named saves in IndexedDB (localStorage saves are copied, never deleted); grouped toolbar and menus.

## Executed
- Node tests: V4 baseline 11 passed; V5 14 passed (TEST_RESULTS.txt).
- Headless Chromium under /ATLAS/: old-save migration, label placement, save, reload, load; JSON, statistics, PNG, heightmap and CSV downloaded and partly parsed; 3D drag and presets; blocked IndexedDB (save message and JSON export); 390px layout with reduced motion; no console errors.

## Not verified
Real touch gestures, label drag/rename/hide, sculpt comparison in this version, quota-full errors, offline use, 4096px export, pixel accuracy of images, real GitHub Pages, speed on 8 GB hardware.

## Limitations
- 2.5D is a projected height mesh, not full 3D. Label hiding is approximate. No sculpting or compass in 2.5D.
- Eco, Balanced and High Detail change only the 2.5D mesh.
- Analysis runs on the main thread.
- One autosave session. Autosave waits 0.6 s, so a change made just before closing can be lost.
- Offline use needs the downloaded copy and a local server; the hosted site has no service worker.
