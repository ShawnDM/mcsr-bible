# MCSR Bible

An unofficial static field reference for Minecraft Java **1.16.1 RSG + MCSR Ranked**, designed as a quick companion to [Couriway’s Ultimate Minecraft Speedrun Guide](https://metafy.gg/guides/view/ultimate-minecraft-speedrun-guide-cIzfjeTmwOm/chapter-1-setup-and-introduction-to-minecr-27gkaYtpx61), not a replacement for its demonstrations.

## What’s inside

- Opening checklists, splits/baselines, fortress/blind, stronghold/End fight, and practice plan
- Plains, savanna/acacia, desert, taiga, and snowy village adjustments; cod-bucket trading fallback
- Terrain/structure variants for temple, shipwreck, buried treasure, and ruined portal openings
- F3 key combinations plus “press → read → act” interpretation, profiler paths, and caveats
- Bridge, Housing, Stables, and Treasure identification/route cards, original orientation diagrams, and direct beginner-route video links
- Ranked, heading-level search results with snippets/highlights, multiword matching, acacia/savanna aliases, keyboard controls, and jumps into collapsed details; personal notes/logs stay out of search
- In-site image lightbox and timestamp-aware video dialog with dimmed backdrops, Escape/close, focus restoration, and original-source fallbacks; ordinary external links open new tabs (internal navigation stays in-page)
- Boat-eye source screenshots; step-by-step bastion → fortress pie-ray with profiler path, chunk-boundary tests, Treasure false-positive handling, visual demonstrations, and separate Ranked/server caveats; End setup/perch/swing gameplay references
- Responsive layouts, official vanilla item/section art, panorama, and favicon; no custom/generated art except the bastion layouts
- Per-section notes, persistent checklists/milestones, progress log, and JSON export/import

Guide references link to the relevant chapters. Exact bastion placements need practice with the linked videos: diagrams are **orientation only**, not block-accurate route maps. Ranked filters/rules and tool legality can change; follow the current linked rules rather than treating this page as authoritative for future versions.

## Run locally

```sh
python3 -m http.server 8765
```

Open http://localhost:8765. No build step, production dependencies, tracking, or third-party requests on load. External references open only when followed. YouTube embeds are created only on click; linked wiki gameplay clips load only when played. Playback may contact the media provider and depends on its availability/embedding permissions.

- `index.html`: semantic content and browser-only personal-data behavior; retains the existing `mcsr-bible-v1` storage key
- Light/dark header toggle defaults to the system theme and remembers an explicit choice in `mcsr-bible-theme`, separately from personal notes. System changes are followed until you choose a theme; blocked storage still allows toggling for the current visit.
- `assets/theme.js`: early theme initialization (before first paint), accessible toggle, and cross-tab preference sync
- `assets/field-guide.css`: field-guide presentation and responsive/print overrides
- `assets/interactions.js`: passage search, external links, image lightbox, and on-demand video dialog
- `assets/`: vanilla art, source screenshots, and bastion layouts; see [asset provenance](assets/README.md)
- `tests/{smoke,interactions,theme}.cjs`: optional browser regression checks

Notes never leave the visitor’s browser. Export before clearing browser data or changing domains/devices. Import accepts this site’s JSON export format and rejects malformed data. Corrupt or unavailable storage must not prevent reading the reference.

## Browser verification (optional dev tools)

With the local server running in another terminal:

```sh
npm install --prefix /tmp/mcsr-browser --no-audit --no-fund playwright
/tmp/mcsr-browser/node_modules/.bin/playwright install chromium
NODE_PATH=/tmp/mcsr-browser/node_modules node tests/smoke.cjs
NODE_PATH=/tmp/mcsr-browser/node_modules node tests/interactions.cjs
NODE_PATH=/tmp/mcsr-browser/node_modules node tests/theme.cjs
```

Set `BASE_URL` to test another origin or a GitHub Pages-style subpath. Tests check 320–2560px layouts for page overflow, local images, anchor targets, search/jumps/disclosures, notes and partially completed checklist persistence, run logging/deletion, JSON export/import roundtrip, invalid-import rejection, and malformed-storage recovery. Desktop/mobile screenshots are written to `/tmp/mcsr-desktop.png` and `/tmp/mcsr-mobile.png` for manual inspection. The interaction suite additionally checks multiword/alias search, private-note exclusion, disclosure preservation, keyboard jumps, new-tab links, image lightbox sizing/backdrop/Escape/fallback behavior, and responsive timestamped-video lifecycle/focus/fallback behavior. YouTube is stubbed in that test: it does not guarantee third-party playback. The theme suite covers system defaults/changes, keyboard operation, persistence, cross-tab reset, blocked storage, and responsive controls in both palettes. These checks supplement, not replace, in-game route practice and manual accessibility/browser testing.

## Deploy on GitHub Pages

1. Push the repository (including `assets/`; `index.html` stays at the root).
2. Repo → Settings → Pages → Source: **Deploy from a branch** → `main` / `/ (root)`.
3. Site goes live at `https://<username>.github.io/mcsr-bible/`.

Unofficial fan reference; not affiliated with Mojang, Microsoft, MCSR Ranked, or the guide authors. Minecraft assets belong to Mojang/Microsoft.
