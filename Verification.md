# North Pole 1.0 · Verification

**Minecraft Java Edition 26.4.1** · [Release ZIP](https://github.com/Harumin-GamingFervor/North-Pole/releases/download/v1.0/North-Pole-1.0-Java-26.4.1.zip) · [Player guide](README.md) · [Source guide](source/README.md)

## Official build

On December 23, 2026, the [North Pole Community License](LICENSE.txt) was added to version 1.0. The updated ZIP contains 272 files and is 589,926 bytes. Its root contains `LICENSE.txt`, `pack.mcmeta`, `pack.png` and `data/`.

| Check | Result |
| --- | --- |
| Pack contents | 154 JSON resources, 68 structure templates, 47 functions, one icon, one metadata file and the license |
| Comparison with the original public 1.0 ZIP | All 271 original files matched byte for byte. The only new entry was `LICENSE.txt`, identical to the license in the repository. |
| Comparison with the approved RC2 ZIP | All 270 resources outside `pack.mcmeta` matched. The version label changed for 1.0, and the license was added separately. |
| Metadata | The pack list now displays v1.0. Format 129.0 is unchanged. |
| SHA-256 | `b8b2074203fd6cff89bcd715fcedae0e066c3a05cb7cbef6d7a869645512e4fd` |

A clean rebuild produced the same archive. Packaging also rejected a missing or altered license without overwriting the previous ZIP.

### Gameplay check with the license included

On seed `2641` the Java 26.4.1 server engine loaded the updated ZIP and generated all 21 lots. The four two-sided corner boards and the Yule Fair directions passed their separate checks. Two simulated players tested map discovery, the full-inventory retry, one gift per player, a postcard transfer, the outdoor lights and the bell encore. All checks passed.

### Gameplay checks on the original 1.0 download

The Java 26.4.1 server engine generated three villages using the packaged release and a separate test harness. Two simulated players tried the music box at each of the three workshop heights.

| Seed | Workshop floor | Village lots | Sealed loot containers | Result |
| ---: | ---: | ---: | ---: | --- |
| 1510 | Y 214 | 21 | 30 | Passed |
| 2641 | Y 215 | 21 | 30 | Passed |
| 120 | Y 216 | 21 | 30 | Passed |

Each run checked the four map tables, real map discovery, a full inventory with all 36 stacks preserved, a second player claiming a gift while the first waited, last-note retry and duplicate reward prevention. The press preserved renamed paper and the recipient could read the original postmark. The outdoor display, bell encore and cleanup completed in every run.

These are functional checks. The server logged startup lag while loading chunks. The runs do not measure performance or cover third-party packs.

## Earlier tests on the same game content

The records below use internal development labels. **1.2.1-rc2** is the final test build promoted to public **1.0**. These wider tests ran on that candidate using server-side villagers and simulated players.

## Where villagers got stuck

| Test | Earlier layout | RC2 |
| --- | --- | --- |
| [Room above six small gifts](verification/1.2.1-rc2/tree.csv) | Six collisions | Six clear positions |
| [Short walks onto those spots](verification/1.2.1-rc2/steps.csv) | 0 of 12 completed | 12 of 12 completed |
| [Stepping off the Bell Loft sill](verification/1.2.1-rc2/bell-loft.csv) | 24 of 36 completed | 36 of 36 completed |
| [Routes from the side streets and windows to the workstations](verification/1.2.1-rc2/workshop-routes.csv) | 0 of 64 found | 64 of 64 found |

**[Tree Square](previews/Tree-Floor.png).** The raised packages left 1.9375 blocks below the leaves. An adult villager is 1.95 blocks tall. Removing the carpet alone in a test copy cleared all six collisions. The final design puts a blue and white parcel into the floor. The tree, three large presents and all three loot chests remain.

The pathfinder returned routes for both layouts from all four approaches and back. A separate walking test put an adult villager one block away on each of two sides of each parcel, held the destination fixed and let the movement controller try for 120 ticks. This exposed the collision that route planning missed.

**Bell Loft.** On seed `120`, Tess stopped on a pot next to an open shutter. All twelve attempts from that position stalled in RC1. Repeating the same approaches from that position and two other spots on the sill confirmed that all 36 could step off after removing the shutters beside single-pane window boxes. The flowers and potted spruces remain.

**[Toy workshop](previews/Workshop-Door.png).** During a snow run on seed `1510`, Tess spent part of a shift outside the wall near her grindstone. The comparison used a layout with the original front entrance and an otherwise identical set of starting points in RC2. In each of four rotations, the test tried eight approaches per worker plus three indoor or front-door controls. Routes from the sides now go through lantern-lit delivery doors. A separate test found [all 104 routes to the beds](verification/1.2.1-rc2/beds.csv) across the same four villages. The cellar hatch and the front entrance remain accessible.

## Three-day observation

The [workday log](verification/1.2.1-rc2/workdays.csv) covers ten residents on seeds `120`, `518`, `1009`, `1510` and `2641` in [clear weather and snow](verification/1.2.1-rc2/weather.csv). Each test ran for 73,050 ticks with the village loaded. After exhausting one trade, the test checked for a restock, then exhausted it again before the next workday. Visitors did not steer the villagers.

- Tess restocked on **30 of 30 days** and slept on **30 of 30 nights**. She crossed into the workshop through a delivery door 151 times.
- All ten residents survived every run. Across 100 resident observations, 100 included at least one restock and 100 included at least one night asleep.
- Across 8,999 one-second position samples within the central 11 by 11 blocks, 0 showed an overlap with a solid block. All main and side paths passed the final route checks in both weather conditions.

The tests establish a physical obstruction under the tree. They cannot identify the cause of a missed shift in a previous playthrough. Vanilla AI still controls movement, bed claims and work schedules.

## Signs and gameplay

- **42 village signs, down from 54.** The counts exclude expedition camps and the preview lookout. Ten seeds covered 40 [two-sided direction boards](verification/1.2.1-rc2/boards.csv). The tests checked both faces against the rotated buildings. Building names, four clues, four cellar labels, tune and press instructions remain.
- **Reading.** Mara’s three-page *At Mile Zero* includes the compass tip. The [page check](verification/1.2.1-rc2/pages.csv) used default font widths for nine books and 27 pages. It also checked both sign faces. The longest line on a village sign measured 82 of 90 pixels.
- **[Two-player tests](verification/1.2.1-rc2/gameplay.csv).** Ten seeds covered all three workshop heights. A full inventory preserved all 36 stacks and the last note. Both players earned one gift each. Real map discovery, postcard transfers, renamed paper, the outdoor lights, the bell encore and cleanup passed.

## Generation and installation

All **73 freshly generated villages** passed on seed `20261224` across all four rotations. Each had 21 lots, 15 doors, 30 accessible loot containers, 812 clear checks under the eaves and 2,603 walk samples. Minecraft recomputed 326,914 neighboring block shapes without a mismatch. [Village survey](verification/1.2.1-rc2/villages.csv) records changes in snowbanks off the marked paths separately from route failures.

A [comparison with RC1](verification/1.2.1-rc2/templates.csv) found changes in 43 village templates and the pack version label. The other 227 files matched byte for byte. Villager data, loot, workstation and bed locations, jigsaw connectors, puzzle clues, functions and terrain definitions are unchanged. Existing villages retain their saved blocks.

The [preview observations](verification/1.2.1-rc2/preview.csv) cover a separate test save on seed `2641`. The lookout and starting supplies were exclusive to that save. The public data pack generates the mountain and village naturally.

[Release notes](Release.md) · [Report a problem](https://github.com/Harumin-GamingFervor/North-Pole/issues/new?template=bug_report.yml)
