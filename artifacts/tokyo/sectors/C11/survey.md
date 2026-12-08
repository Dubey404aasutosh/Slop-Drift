# C11 — shibuya / core — survey

Generated 2026-12-05T20:48:17.483Z · High · 1280×720

## Content

- Instances (exact): **7673**
- Solids (exact): **282** (32 crossing)
- Glow sources: **121** · parking slots: **86**
- City tiles touching: **24** (19 shared) → **299** instanced meshes, **142,260** triangles
- Road meshes intersecting: **445** → **433,314** triangles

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
| top | 660 | 557,513 | [top.jpg](top.jpg) |
| clay | 658 | 556,761 | [clay.jpg](clay.jpg) |
| plan | 660 | 557,513 | [plan.jpg](plan.jpg) |
| overview | 585 | 497,365 | [overview.jpg](overview.jpg) |
| road-1-250 | 560 | 476,797 | [road-1-250.jpg](road-1-250.jpg) |
| road-7-1167 | 396 | 416,495 | [road-7-1167.jpg](road-7-1167.jpg) |
| road-0-105 | 521 | 488,133 | [road-0-105.jpg](road-0-105.jpg) |
| road-4-2134 | 524 | 456,767 | [road-4-2134.jpg](road-4-2134.jpg) |
| road-4-527 | 458 | 421,053 | [road-4-527.jpg](road-4-527.jpg) |
| road-4-1063 | 457 | 419,723 | [road-4-1063.jpg](road-4-1063.jpg) |
| road-4-1598 | 456 | 417,537 | [road-4-1598.jpg](road-4-1598.jpg) |
| road-4-259 | 106 | 256,303 | [road-4-259.jpg](road-4-259.jpg) |
| landmark-0-43 | 717 | 548,119 | [landmark-0-43.jpg](landmark-0-43.jpg) |
| landmark-1-360 | 524 | 474,589 | [landmark-1-360.jpg](landmark-1-360.jpg) |
| terminal-4-start | 180 | 295,255 | [terminal-4-start.jpg](terminal-4-start.jpg) |
| crossing-plan | 214 | 285,397 | [crossing-plan.jpg](crossing-plan.jpg) |
| crossing-se | 700 | 543,069 | [crossing-se.jpg](crossing-se.jpg) |
| crossing-sw | 658 | 583,669 | [crossing-sw.jpg](crossing-sw.jpg) |
| crossing-ne | 387 | 387,119 | [crossing-ne.jpg](crossing-ne.jpg) |
| crossing-nw | 456 | 403,035 | [crossing-nw.jpg](crossing-nw.jpg) |
| street-forward | 544 | 468,387 | [street-forward.jpg](street-forward.jpg) |
| street-back | 530 | 472,803 | [street-back.jpg](street-back.jpg) |
| street-left | 390 | 449,639 | [street-left.jpg](street-left.jpg) |
| street-right | 531 | 518,813 | [street-right.jpg](street-right.jpg) |
| shibuya-crossing | 712 | 557,361 | [shibuya-crossing.jpg](shibuya-crossing.jpg) |
| crossing-approach | 538 | 457,013 | [crossing-approach.jpg](crossing-approach.jpg) |
| stop-arcade | 656 | 521,667 | [stop-arcade.jpg](stop-arcade.jpg) |
| parkade-gate | 525 | 481,181 | [parkade-gate.jpg](parkade-gate.jpg) |
| parkade-0 | 120 | 274,129 | [parkade-0.jpg](parkade-0.jpg) |
| parkade-1 | 100 | 248,895 | [parkade-1.jpg](parkade-1.jpg) |
| parkade-2 | 551 | 475,899 | [parkade-2.jpg](parkade-2.jpg) |
| parkade-3 | 550 | 481,139 | [parkade-3.jpg](parkade-3.jpg) |
| parkade-4 | 550 | 479,419 | [parkade-4.jpg](parkade-4.jpg) |
| parkade-5 | 550 | 478,597 | [parkade-5.jpg](parkade-5.jpg) |
| parkade-6 | 549 | 476,069 | [parkade-6.jpg](parkade-6.jpg) |
| parkade-7 | 537 | 470,069 | [parkade-7.jpg](parkade-7.jpg) |
| parkade-8 | 606 | 509,331 | [parkade-8.jpg](parkade-8.jpg) |
| parkade-2-across | 375 | 390,489 | [parkade-2-across.jpg](parkade-2-across.jpg) |
| parkade-8-across | 450 | 435,145 | [parkade-8-across.jpg](parkade-8-across.jpg) |
