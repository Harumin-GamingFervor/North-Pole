# Editing North Pole 1.0

This folder contains the editable generator. It builds the game files in `pack/` and the installer ZIP in the project root. Make lasting edits in `source/`. Building leaves Minecraft saves unchanged.

## License

The [North Pole Community License](../LICENSE.txt) covers the original code and content. Study, build and test locally, make private edits for personal use or submit a fix through GitHub. A public fork for contributing a fix does not grant permission to publish a separate release. [Read the permissions summary](../README.md#license-and-permissions).

## Build

Run these commands in PowerShell from the repository root. Use Node.js 22 or later and PowerShell 7. No package installation or network access is required.

```powershell
node ./source/build.cjs
& ./source/package.ps1
```

The first command writes the pack and copies the repository’s `LICENSE.txt` without modification. The second checks that the generated license is present and identical to the original before opening the ZIP. It creates `North-Pole-1.0-Java-26.4.1.zip`. It places `LICENSE.txt`, `pack.mcmeta`, `pack.png` and `data` at the archive root, then reads every entry back and compares its SHA-256 hash with the file on disk. It packages all files under `pack`. If you remove a generated resource, remove its obsolete output file too. Keep unrelated files outside the pack tree.

To compile to an isolated directory, set the environment variable `NP_PACK` to a new output path for the Node command. The packaging script always reads the project’s `pack` folder.

Run these commands from a checkout that includes the root `LICENSE.txt` and `source/` directory. The original `v1.0` Git tag predates the license file. Its automatic source archives rebuild the first 1.0 ZIP. See the [1.0 release](https://github.com/Harumin-GamingFervor/North-Pole/releases/tag/v1.0) for a link to the exact source of the updated ZIP.

The generated folder and ZIP are excluded from Git. For the exact 1.0 archive, see [release assets](https://github.com/Harumin-GamingFervor/North-Pole/releases/tag/v1.0). The [test report](../Verification.md) includes its SHA-256 digest. ZIP compression can vary between runtimes.

## Where to make changes

| Source | Responsibility |
| --- | --- |
| `build.cjs`, `inputs.cjs` | Pack metadata, shared constants and input data |
| `terrain.cjs` | Centered climate tests, density functions, vanilla biome parameters, materials, trees and lamps |
| `settlement.cjs`, `blocks.cjs` | Structure placement, plot graph, state validation, block entities, jigsaws and compressed NBT |
| `plots.cjs`, `grading.cjs` | Rotated terrain samples, lot elevations, stairs and foundation clearance |
| `connections.cjs` | Connections on panes, wooden fences and bars after each lot is graded |
| `chalet.cjs`, `winter.cjs` | Reusable building shells, roofs, furniture and decorations |
| `streets.cjs`, `houses.cjs`, `homes.cjs`, `shops.cjs`, `toyworks.cjs` | Street plan, landmarks, shops, houses, characters, clues and interiors |
| `destinations.cjs`, `corners.cjs` | Eight outer buildings, the Trail Shelter, Snowball Fort and Carol Pavilion |
| `camp.cjs` | Expedition tent, field journal, biome, height checks and spacing |
| `gifts.cjs` | Treasure, explorer maps, the three vanilla chest patches, rations and the sleigh bell instrument |
| `chime.cjs` | Arrival, individual note progress, inventory guard and present |
| `post.cjs` | Map advancement, press interaction, personalized written book and plain paper exchange |
| `lights.cjs` | Star marker events, outdoor finale, repeatable bell and scheduled frames |
| `icon.cjs` | Original pixel art for the pack list |

## Adjust the slopes

Write buildings relative to local Y 0, the paving block at world Y 215. Feet start at local Y 1. Building fronts point toward local +Z, and `local()` rotates positions and directional properties together. Author each building once. The builder writes 67 village template files covering 21 lots, including the color choices. The expedition camp has one additional template.

- `terrain.cjs` samples two horizontal noise fields. The inner multiplier of 1.38 keeps full snow blocks within a step of the square. Beyond radius 71 the range gradually widens, then fades between radii 76 and 94. If you change the amplitude or the radii, revisit the bottom corner checks and the minimum foundation heights in `grading.cjs`.
- `plots.cjs` maps template edges back to an agreed sample point inside the lot. The two halves of each southern residential block use the same sample. Keep these offsets in sync with the lot sizes in `blocks.cjs`. The 144-chunk grid and its two possible offsets on each axis are essential. The builder checks that each start retains an unambiguous sample.
- The initial square, market and gate share Y 215. Eighteen outer lots have full variants for Y 214, 215 and 216. Jigsaw connectors stay at the common street level. Higher and lower versions are tried first using corner constraints. The level version is the fallback. There is no runtime structure placement function.
- `grading.cjs` moves each building, all its block entities and its occupants as a unit. Preserve the one-block strip under the eaves in `chalet.cjs`, and leave clear door thresholds. When adding streets, plan a stair on the higher column facing uphill. The shoulder should meet the native snow without flattening the rest of the yard.
- If you change the workshop elevations, update the interaction bounds in `chime.cjs`. A useful regression test is to solve the puzzle on seeds `2641`, `-42` and `152` with a first and a second player. Those seeds cover all three workshop levels at the closest summit to the origin.

## Keeping village routes clear

- Leave the blue and white wool in `streets.cjs` at local Y 0. The lowest leaves start at Y 4. Placing carpet on a one-block present leaves only 1.9375 blocks beneath the branches. An adult villager needs 1.95. A route can appear valid even when the villager cannot physically follow it.
- Each workshop door is at local X ±9, Z −2 in `toyworks.cjs`. The paths meet the side streets at village Z −32. In `grading.cjs`, the last paver stays at street level. The step belongs at |X| 11 on raised lots and 12 on lowered lots. Keep the lantern clear of the threshold.
- Single-pane window boxes in `chalet.cjs` need space beside the pot. On wider windows the extra slab on each side separates the plant from the open shutters.
- The `sign` helper accepts a face name for a wall sign or a rotation from 0 to 15 for a standing sign. The last argument sets the reverse text. At each junction read the arrows from the square, then from the ring road. The two sides should point to the same destinations.
- The village has 42 signs, counting both faces of a board as one sign. Keep the four colored clues, the four cellar labels, the postmark instructions and the building names. A camp sign and a test lookout label are outside this count.

## Checking connected blocks

The generator sets the horizontal sides of panes, bars and fences from their final neighbors. If a new wall material touches these blocks, check the rules in `connections.cjs`. Keep the one-block verge beside low fences in `grading.cjs` and the two green slabs at the rear of the Trail Shelter in `corners.cjs`. Together they keep snowbanks and the neighboring roof from changing connections.

To check an edit, create a fresh village. On seed 2641 the front entrance at Claus Lodge should be three blocks wide, with continuous railings and windows on either side. See the [Claus Lodge entrance](../previews/Claus-Lodge.png). Existing pieces retain their saved block states.

## Adding a destination

The eight long roads meet new buildings centered at one coordinate of ±51 and another of ±15, measured from the spruce. The frontage is on local Z 4 with a three-block approach. Define any new lot and its joints in `blocks.cjs`, then adjust its sample profile in `plots.cjs`, the landing and shoulder in `grading.cjs`, and the local builder in `destinations.cjs`. The three smaller stops reuse space inside the existing Mile Zero, skate hut and Lantern House plots. Their access lanes must stay open at every grade.

The tent is a separate structure in Lantern Grove. The engine projects its start nine blocks below the world surface. All four bottom corners must read height 76–128 and projected offset 6–13. Trees and lamp placements respect the tent space. The placement grid uses spacing 10 and separation 5 in chunks. Keep the camp outside the `northpole:on_polar_maps` tag. That tag belongs to the summit alone.

The world generator filters vanilla monster room starts above Y 200 in Polar Plateau and Frosted Ridge. Earlier native generation tests found that a room starting in an adjacent chunk could overwrite a finished shop. The added height filter follows the original placement rolls. Deep rooms use the standard game feature.

## Keep the interactions safe

- `chime.cjs` checks the 36 inventory and hotbar slots before removing the third progress tag or granting the hidden advancement. Leave both actions behind this check. The advancement issues one bundle per player per world.
- `post.cjs` recognizes the floor button over waxed chiseled copper and red glazed terracotta in a registered village. A plain single sheet is exchanged in the selected slot. For stacks, the card must be successfully issued into free space before the held stack is decremented. The name in the postmark is resolved at creation.
- The tree holds one `np.square` marker. `lights.cjs` uses a short scheduled function for 28 frames, five ticks apart. The last frame clears the active tags. Rockets have an empty explosion list. Colored particles supply the bursts. The pack has no global tick function.
- For repeat tests use separate fresh players or worlds. The postcard and encore use completion of `northpole:midnight`. The map advancement also checks the map ID and the custom chart tag. Renaming a map or a sheet of paper should never trigger a reward.
- If editing the card, keep both pages within 114 pixels per line and 14 lines in the default font. A normal standing sign allows four lines of up to 90 pixels. Check signs on both sides of a junction after rotating the village.

## Input snapshot

`inputs-26.4.1.json.gz` stores the particular vanilla data and registry reports used by the builder, including default block states, allowed properties and the 7,595 climate rows. It is derived from Mojang’s Java 26.4.1 data. The buildings, decorations, gameplay and terrain additions are original to this project.

To regenerate that snapshot, point `MC_VANILLA` at the extracted server’s `data/minecraft` directory and `MC_REPORTS` at the generated reports directory containing `blocks.json` and `biome_parameters/minecraft/overworld.json`. Then run `node ./source/build.cjs --refresh-inputs`. The switch defaults to the local research caches when the variables are unset. A normal build uses only the bundled snapshot unless those environment variables are defined.

Test changes in a fresh world. The generator is specific to Java 26.4.1 and uses data format 129.0 and structure data version 5141. Keep the pack enabled in any world using this generator.
