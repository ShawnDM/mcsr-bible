# Asset provenance

- `textures/*.png`: unmodified vanilla Minecraft Java **1.16.1** block textures, extracted from the client JAR distributed through Mojang's version manifest at https://piston-meta.mojang.com/mc/game/version_manifest_v2.json.
- `items/{blaze_rod,bread,ender_eye,ender_pearl,flint_and_steel,gold_ingot,golden_helmet,iron_pickaxe,oak_boat,string,water_bucket}.png`: unmodified vanilla 1.16.1 item textures from the same client JAR. Display with nearest-neighbor/pixelated scaling.
- Remaining item renders (`crying_obsidian`, `obsidian`, `red_bed`, `respawn_anchor`) predate this change and are retained from this repository. Their original rendering provenance is not recorded. They are not claimed as newly extracted textures.
- `header.svg`: original geometric split/terrain illustration with embedded vanilla block textures (embedded so it works as a CSS background without nested external requests).
- `routes/*.svg`: original, deliberately simplified orientation diagrams. **Not block-accurate maps**, nor screenshots of generated bastions. Exact routing placements are taught by the linked guide videos.
- `favicon.svg`: original stylized eye motif. `favicon.png`: resized vanilla eye item texture as a raster fallback.
- Existing `hero.webp`, `bastion.webp`, `end.webp` are no longer used. Their provenance was not documented; they are intentionally not presented as gameplay screenshots.

Minecraft artwork belongs to Mojang/Microsoft. Used for identification in an unofficial fan reference; no endorsement is implied. See https://www.minecraft.net/usage-guidelines. This notice does not relicense Minecraft assets or the external guide content.
