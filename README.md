# MCSR Bible

An unofficial static field reference for Minecraft Java **1.16.1 RSG + MCSR Ranked**, designed as a quick companion to [Couriway’s Ultimate Minecraft Speedrun Guide](https://metafy.gg/guides/view/ultimate-minecraft-speedrun-guide-cIzfjeTmwOm/chapter-1-setup-and-introduction-to-minecr-27gkaYtpx61), not a replacement for its demonstrations.

## What’s inside

- Opening checklists, splits/baselines, fortress/blind, stronghold/End fight, and practice plan
- Plains, savanna/acacia, desert, taiga, and snowy village adjustments; cod-bucket trading fallback
- Terrain/structure variants for temple, shipwreck, buried treasure, and ruined portal openings
- F3 key combinations plus “press → read → act” interpretation, profiler paths, and caveats
- Bridge, Housing, Stables, and Treasure identification/route cards, original orientation diagrams, and direct beginner-route video links
- Search across sections (including collapsed details), jump navigation, responsive layouts, pixel-art item/section assets, and favicons
- Per-section notes, persistent checklists/milestones, progress log, and JSON export/import

Guide references link to the relevant chapters. Exact bastion placements need practice with the linked videos: diagrams are **orientation only**, not block-accurate route maps. Ranked filters/rules and tool legality can change; follow the current linked rules rather than treating this page as authoritative for future versions.

## Run locally

```sh
python3 -m http.server 8765
```

Open http://localhost:8765. No build step, production dependencies, tracking, or third-party requests on load. External references/videos open only when followed.

- `index.html`: semantic content and browser-only personal-data behavior; retains the existing `mcsr-bible-v1` storage key
- `assets/field-guide.css`: field-guide presentation and responsive/print overrides
- `assets/`: local Minecraft textures/items, illustrations, and icons; see [asset provenance](assets/README.md)
- `tests/smoke.cjs`: optional browser regression checks

Notes never leave the visitor’s browser. Export before clearing browser data or changing domains/devices. Import accepts this site’s JSON export format and rejects malformed data. Corrupt or unavailable storage must not prevent reading the reference.

## Browser verification (optional dev tools)

With the local server running in another terminal:

```sh
npm install --prefix /tmp/mcsr-browser --no-audit --no-fund playwright
/tmp/mcsr-browser/node_modules/.bin/playwright install chromium
NODE_PATH=/tmp/mcsr-browser/node_modules node tests/smoke.cjs
```

Set `BASE_URL` to test another origin or a GitHub Pages-style subpath. Tests check 320–2560px layouts for page overflow, local images, anchor targets, search/jumps/disclosures, notes and partially completed checklist persistence, run logging/deletion, JSON export/import roundtrip, invalid-import rejection, and malformed-storage recovery. Desktop/mobile screenshots are written to `/tmp/mcsr-desktop.png` and `/tmp/mcsr-mobile.png` for manual inspection. These checks supplement, not replace, in-game route practice and manual accessibility/browser testing.

## Deploy on GitHub Pages

1. Push the repository (including `assets/`; `index.html` stays at the root).
2. Repo → Settings → Pages → Source: **Deploy from a branch** → `main` / `/ (root)`.
3. Site goes live at `https://<username>.github.io/mcsr-bible/`.

Unofficial fan reference; not affiliated with Mojang, Microsoft, MCSR Ranked, or the guide authors. Minecraft assets belong to Mojang/Microsoft.
