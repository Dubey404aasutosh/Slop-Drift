# C11 — shibuya / core — survey

Generated 2026-12-02T12:27:12.672Z · High · 1280×720

## Content

- Instances (exact): **7679**
- Solids (exact): **282** (32 crossing)
- Glow sources: **121** · parking slots: **86**
- City tiles touching: **24** (19 shared) → **299** instanced meshes, **142,320** triangles
- Road meshes intersecting: **445** → **433,302** triangles

## Landmark placement

- Scramble geometry: **0.07, -0.04** → sector **D11**
- Shibuya Crossing (district): road 0 @ 43 → **-17.09, -39.24** → sector **C11** · 42.8 m from the scramble
- Midnight Parkade (district): road 1 @ 360 → **-260.91, -180.64** → sector **C11** · 317.4 m from the scramble

Junctions within 45 m: **1**
- Shibuya Neon Circuit × District link at **-237.18, -172.73** (78 m from centre, C11)

## Structural probes

| Road | Samples | Obstacle hits | Barrier hits | Edge gaps | Terminal gates in sweep | Height mismatches | Junction overlaps | Max sink | Off-road |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 4 Midnight Parkade | 820 | 0 | 0 | 0 | 3 | 0 | 0 | 0.00 m | 0 |
| 1 Shibuya Neon Circuit | 177 | 0 | 0 | 0 | 0 | 0 | 11 | 0.00 m | 0 |
| 7 District link | 165 | 0 | 0 | 0 | 0 | 0 | 12 | 0.00 m | 0 |
| 0 Tokyo Midnight Circuit | 104 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 m | 0 |
| 5 Parkade entrance | 29 | 0 | 0 | 0 | 0 | 0 | 6 | 0.00 m | 0 |

**1295** stations in sector · **0** obstacle hits · **0** barrier intrusions into the drivable corridor · **0** wheel-line ground gaps · **3** terminal gates in the sweep · **0** centreline height mismatches · **29** same-height junction overlaps.

### Terminal ends

The station sweep stops 1 m short of a road end, so each end is probed separately across the full carriageway.

- Road 4 Midnight Parkade **start** @ 1 m (y -11.2) at **-242.77, -238.1**: **5/5** laterals blocked by a 18.0 m wall · sealed

### Barrier edges

- Road 4 Midnight Parkade: **370** raised stations · asphalt edge 8.1 m · barrier span 9.30–9.55 m · parapet inset 1.19 m · **0** entrance openings · **0** gaps

### Parking slots

- Probed **86** slots in sector · **0** with a ground gap over 0.22 m
- Station range: **13.8** … **2221.8** m along its road

## Stills

| View | Draw calls | Triangles | File |
| --- | ---: | ---: | --- |
| top | 660 | 557,240 | [top.jpg](top.jpg) |
| clay | 658 | 556,488 | [clay.jpg](clay.jpg) |
| plan | 660 | 557,240 | [plan.jpg](plan.jpg) |
| overview | 585 | 497,334 | [overview.jpg](overview.jpg) |
| road-1-250 | 561 | 476,516 | [road-1-250.jpg](road-1-250.jpg) |
| road-7-1167 | 397 | 416,202 | [road-7-1167.jpg](road-7-1167.jpg) |
| road-0-105 | 607 | 551,098 | [road-0-105.jpg](road-0-105.jpg) |
| road-4-2134 | 522 | 456,456 | [road-4-2134.jpg](road-4-2134.jpg) |
| road-4-527 | 455 | 420,782 | [road-4-527.jpg](road-4-527.jpg) |
| road-4-1063 | 455 | 419,488 | [road-4-1063.jpg](road-4-1063.jpg) |
| road-4-1598 | 454 | 417,226 | [road-4-1598.jpg](road-4-1598.jpg) |
| road-4-259 | 106 | 256,056 | [road-4-259.jpg](road-4-259.jpg) |
| landmark-0-43 | 751 | 572,458 | [landmark-0-43.jpg](landmark-0-43.jpg) |
| landmark-1-360 | 524 | 474,406 | [landmark-1-360.jpg](landmark-1-360.jpg) |
| terminal-4-start | 265 | 379,602 | [terminal-4-start.jpg](terminal-4-start.jpg) |
| crossing-plan | 214 | 285,162 | [crossing-plan.jpg](crossing-plan.jpg) |
| crossing-se | 700 | 543,038 | [crossing-se.jpg](crossing-se.jpg) |
| crossing-sw | 759 | 660,262 | [crossing-sw.jpg](crossing-sw.jpg) |
| crossing-ne | 387 | 386,884 | [crossing-ne.jpg](crossing-ne.jpg) |
| crossing-nw | 492 | 434,212 | [crossing-nw.jpg](crossing-nw.jpg) |
| street-forward | 547 | 468,418 | [street-forward.jpg](street-forward.jpg) |
| street-back | 627 | 566,376 | [street-back.jpg](street-back.jpg) |
| street-left | 390 | 449,498 | [street-left.jpg](street-left.jpg) |
| street-right | 638 | 608,002 | [street-right.jpg](street-right.jpg) |
| shibuya-crossing | 764 | 597,238 | [shibuya-crossing.jpg](shibuya-crossing.jpg) |
| crossing-approach | 574 | 488,190 | [crossing-approach.jpg](crossing-approach.jpg) |
| stop-arcade | 731 | 579,170 | [stop-arcade.jpg](stop-arcade.jpg) |
| parkade-gate | 628 | 562,728 | [parkade-gate.jpg](parkade-gate.jpg) |
| parkade-0 | 212 | 345,134 | [parkade-0.jpg](parkade-0.jpg) |
| parkade-1 | 100 | 248,648 | [parkade-1.jpg](parkade-1.jpg) |
| parkade-2 | 551 | 475,704 | [parkade-2.jpg](parkade-2.jpg) |
| parkade-3 | 551 | 481,016 | [parkade-3.jpg](parkade-3.jpg) |
| parkade-4 | 551 | 479,296 | [parkade-4.jpg](parkade-4.jpg) |
| parkade-5 | 552 | 478,522 | [parkade-5.jpg](parkade-5.jpg) |
| parkade-6 | 551 | 475,994 | [parkade-6.jpg](parkade-6.jpg) |
| parkade-7 | 539 | 469,994 | [parkade-7.jpg](parkade-7.jpg) |
| parkade-8 | 608 | 509,256 | [parkade-8.jpg](parkade-8.jpg) |
| parkade-2-across | 411 | 417,300 | [parkade-2-across.jpg](parkade-2-across.jpg) |
| parkade-8-across | 490 | 465,862 | [parkade-8-across.jpg](parkade-8-across.jpg) |
