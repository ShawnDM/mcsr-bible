# Asset provenance

## Vanilla Minecraft art

- `textures/*.png`: unmodified vanilla Minecraft Java **1.16.1** block textures, extracted from the client JAR distributed through [Mojang's version manifest](https://piston-meta.mojang.com/mc/game/version_manifest_v2.json).
- `items/{blaze_rod,bread,diamond,ender_eye,ender_pearl,flint_and_steel,gold_ingot,golden_helmet,iron_pickaxe,oak_boat,string,water_bucket}.png`: unmodified vanilla 1.16.1 item textures from that client JAR.
- `items/{crying_obsidian,obsidian,respawn_anchor}.png`: vanilla 1.16.1 block textures (`crying_obsidian.png`, `obsidian.png`, `respawn_anchor_side0.png`), used as inventory-reference icons rather than third-party 3D renders.
- `items/red_bed.png`: unmodified `assets/minecraft/textures/items/bed.png` from Mojang's Java **1.11.2** client JAR. This is the official legacy red-bed item sprite; 1.16.1 uses a rendered item model, not a flat item PNG. The game mechanics described on the site remain 1.16.1.
- `panorama.png`: unmodified 1024×1024 `minecraft/textures/gui/title/background/panorama_0.png` from the Java **1.16.1 asset index**, used behind the heading. The client JAR contains a 1×1 placeholder, not the panorama. Actual resource: [Mojang CDN](https://resources.download.minecraft.net/fe/fe531cd13f671fa7d7392d090b93bbeca4ed0029), SHA-1 `fe531cd13f671fa7d7392d090b93bbeca4ed0029`.
- `favicon.png`: nearest-neighbor enlargement of the vanilla 1.16.1 eye-of-ender item texture.

The previous custom header/favicon SVGs, decorative WEBPs, and inherited item renders with undocumented origins have been removed. Minecraft artwork belongs to Mojang/Microsoft. Used for identification in an unofficial fan reference; no endorsement is implied. See the [Minecraft usage guidelines](https://www.minecraft.net/usage-guidelines). This notice does not relicense Minecraft assets.

## Original bastion layouts (the only custom visual assets)

`routes/*.svg` are original, deliberately simplified orientation diagrams. **Not block-accurate maps**, nor screenshots of generated bastions. Exact routing placements are taught by the linked guide videos.

## Source screenshots and gameplay references

These show the game/tool itself; they are **community-captured references, not Mojang-published tutorials**. No synthetic replacement diagrams or AI-generated images are used. The screenshots are reproduced unchanged; their ownership is not transferred to this project.

| Local file | Original reference |
| --- | --- |
| `references/fortress-pie-tutorial.jpg` | Unmodified [original gameplay preview](https://i.ytimg.com/vi/Jdv0JnKp-tY/hqdefault.jpg) for the [pie-ray tutorial](https://www.youtube.com/watch?v=Jdv0JnKp-tY) linked by Couriway’s guide, Chapter 3. Opens the source demonstration, not a fabricated locator screenshot. |
| `references/boat-status.png` | [Ninjabrain Bot maintainers' boat-measurement documentation](https://github.com/Ninjabrain1/Ninjabrain-Bot/wiki/Boat-measurements), [original image](https://user-images.githubusercontent.com/8936978/234099506-1911deb5-68bf-4e6e-a988-73aa26207946.png). Shows the tool's green/blue/red boat indicator; older UI, not a universal calibration preset. |
| `references/eye-center-pixel.jpg` | Couriway's Ultimate Minecraft Speedrun Guide, setup chapter (setup explanation credited there to draconix), [original screenshot](https://cdn.metafy.gg/uploads/store/account_attachment/9b0cc62d-c5e7-4cfb-9b3e-d3cf2e236490/attachment/be482fd19e0dd6c9f3e909435039dd85.jpg). |
| `references/eye-pixel-alignment.png` | Same guide/setup chapter, [original annotated pixel reference](https://cdn.metafy.gg/uploads/store/account_attachment/38e2cc63-e325-4dbc-b47d-46ac6de05068/attachment/3120c3c70d08dbfdec81db2db068b8b2.png). Example of 10-left alignment, not a fixed angular correction. |
| `references/one-cycle-setup.png` | ExeRSolver, [Basic obsidian one cycle setup](https://mcsr.miraheze.org/wiki/File:Basic_obsidian_one_cycle_setup.png?oldid=563), MCSR Wiki. Uploaded 16 August 2024; reproduced unchanged. |

[Guide setup chapter](https://metafy.gg/guides/view/ultimate-minecraft-speedrun-guide-cIzfjeTmwOm/chapter-1-setup-and-introduction-to-minecr-27gkaYtpx61). Guide/tool excerpts are credited to their creators and are not relicensed as original work here.

The End section also references (not checked into this repository) ExeRSolver's [Dragon snap](https://mcsr.miraheze.org/wiki/File:Dragon_snap.mp4?oldid=579) and [4 Bed One Cycle](https://mcsr.miraheze.org/wiki/File:4_Bed_One_Cycle.mp4?oldid=560), MCSR Wiki, uploaded 16 August 2024. These are unmodified real gameplay clips and load from the wiki CDN only when played. The file pages state **[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)** unless otherwise noted; this applies to the wiki contributions, not ownership of underlying Minecraft art. Attribution, file history, and the license remain linked beside the references. These media are separate from the site's original code and content.

YouTube demonstrations remain hosted by their creators. The privacy-enhanced player is created only after a visitor clicks a video link and unloaded on close. Embedding availability is controlled by YouTube/the uploader; an ordinary new-tab source link is always offered.
