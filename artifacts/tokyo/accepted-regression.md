# Accepted-sector regression — placement integrity pass

Generated 2026-12-02T13:17:00.151Z · mode `recheck` · profile High 1280×720 (same as acceptance).

Gate: top and overview draw calls and triangles within **±5%** (two-sided); the
FR-003 drive probe (1.05 m radius at wheel height) finds no obstacle, barrier,
wheel-line gap, height mismatch or off-road station; sink 0.00 m; no road
intrusion; indexed solid count equals the collider count; sector-owned
instances/solids/glows may not drop >5% without a named removal; every indexed
solid sits in its collision bucket and answers `collideObstacle` at its own
footprint, and every prop that declares `collides` owns an answering solid (FR-003).

## Pose

Every number is from a fixed survey pose, so runs are comparable:

- `top`: orthographic, half-size 185 m, camera `(cx, 500, cz)`, up `(0, 0, -1)`,
  looking at `(cx, 0, cz)`, temporary ambient 1.3 + directional 2.2, fog off.
- `overview`: perspective `look([cx + 205, 155, cz + 205], [cx - 15, 8, cz - 15])`.
- `cx,cz` is the sector record centre; 1280×720, pixel ratio 1, night preset.

## Performance

| Sector | top calls | Δ | top tris | Δ | overview calls | Δ | overview tris | Δ |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| C10 | 547 → 547 | +0.0% | 465,950 → 465,826 | -0.0% | 475 → 475 | +0.0% | 449,914 → 449,802 | -0.0% |
| C11 | 658 → 660 | +0.3% | 557,596 → 557,240 | -0.1% | 584 → 585 | +0.2% | 497,610 → 497,334 | -0.1% |
| D11 | 502 → 503 | +0.2% | 476,600 → 476,420 | -0.0% | 485 → 486 | +0.2% | 443,316 → 443,138 | -0.0% |
| D12 | 397 → 397 | +0.0% | 377,084 → 376,908 | -0.0% | 525 → 525 | +0.0% | 479,692 → 479,540 | -0.0% |
| C12 | 440 → 440 | +0.0% | 487,678 → 487,388 | -0.1% | 557 → 558 | +0.2% | 493,308 → 493,130 | -0.0% |
| D10 | 383 → 383 | +0.0% | 408,178 → 408,066 | -0.0% | 515 → 515 | +0.0% | 475,938 → 475,786 | -0.0% |
| E10 | 377 → 377 | +0.0% | 373,774 → 373,714 | -0.0% | 443 → 443 | +0.0% | 429,808 → 429,758 | -0.0% |
| E12 | 321 → 321 | +0.0% | 318,118 → 318,080 | -0.0% | 376 → 376 | +0.0% | 402,910 → 402,910 | +0.0% |
| F12 | 259 → 259 | +0.0% | 298,908 → 298,868 | -0.0% | 422 → 422 | +0.0% | 467,940 → 467,830 | -0.0% |
| F13 | 440 → 451 | +2.5% | 377,270 → 378,420 | +0.3% | 496 → 499 | +0.6% | 485,582 → 486,106 | +0.1% |
| G13 | 472 → 474 | +0.4% | 395,156 → 394,364 | -0.2% | 604 → 606 | +0.3% | 550,992 → 550,314 | -0.1% |

## Structure

| Sector | Stations | Obstacles | Barriers | Edge gaps | Height | Sink | Off-road | Slots | Max gap |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| C10 | 286 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 25 | 0.03 m |
| C11 | 1295 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 86 | 0.02 m |
| D11 | 236 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 5 | 0.00 m |
| D12 | 233 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 13 | 0.00 m |
| C12 | 164 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 9 | 0.00 m |
| D10 | 190 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 11 | 0.00 m |
| E10 | 165 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 0 | 0.00 m |
| E12 | 164 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 10 | 0.00 m |
| F12 | 106 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 7 | 0.00 m |
| F13 | 308 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 13 | 0.15 m |
| G13 | 345 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 7 | 0.37 m |

## Content

| Sector | Instances | Δ | Solids | Δ | Glows | Δ | Aprons (map) | Road intrusions | Solids in index |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| C10 | 1,471 → 1,471 | +0.0% | 24 → 24 | +0.0% | 13 → 13 | +0.0% | 19/19 | 0 | 8,917/8,917 |
| C11 | 7,694 → 7,679 | -0.2% | 282 → 282 | +0.0% | 122 → 121 | -0.8% | 19/19 | 0 | 8,917/8,917 |
| D11 | 2,443 → 2,435 | -0.3% | 164 → 164 | +0.0% | 62 → 60 | -3.2% | 19/19 | 0 | 8,917/8,917 |
| D12 | 2,710 → 2,710 | +0.0% | 190 → 190 | +0.0% | 46 → 46 | +0.0% | 19/19 | 0 | 8,917/8,917 |
| C12 | 2,515 → 2,511 | -0.2% | 189 → 189 | +0.0% | 72 → 71 | -1.4% | 19/19 | 0 | 8,917/8,917 |
| D10 | 2,574 → 2,574 | +0.0% | 186 → 186 | +0.0% | 47 → 47 | +0.0% | 19/19 | 0 | 8,917/8,917 |
| E10 | 2,132 → 2,132 | +0.0% | 131 → 131 | +0.0% | 64 → 64 | +0.0% | 19/19 | 0 | 8,917/8,917 |
| E12 | 2,049 → 2,049 | +0.0% | 160 → 160 | +0.0% | 39 → 39 | +0.0% | 19/19 | 0 | 8,917/8,917 |
| F12 | 1,600 → 1,600 | +0.0% | 129 → 129 | +0.0% | 30 → 30 | +0.0% | 19/19 | 0 | 8,917/8,917 |
| F13 | 3,827 → 3,809 | -0.5% | 239 → 239 | +0.0% | 89 → 88 | -1.1% | 19/19 | 0 | 8,917/8,917 |
| G13 | 2,575 → 2,539 | -1.4% | 169 → 169 | +0.0% | 65 → 63 | -3.1% | 19/19 | 0 | 8,917/8,917 |

Map-wide apron and intrusion figures repeat in each row because they are
properties of the built city, not of the sector being photographed.

### Named removals

- **F13** — corner disc at (901.0, 486.9): 2.73 m kerb lap, disc slab and its kerb/furniture parts removed; a clipped apron replaces the paving (317fb22, corner fix)
- **G13** — corner disc at (989.7, 553.6): 3.21 m kerb lap, disc slab and its kerb/furniture parts removed; a clipped apron replaces the paving (317fb22, corner fix)

## FR-003 collision contract

- indexed solids: **8,917**, in their collision bucket **8,917**, answering as self **8,640**, masked by a neighbour **277**, no answer **0**
- registered prop footprints: **1,161**, declared `collides` **214**, visual-only **947**
- declared-collidable footprints with an answering solid: **214**, failing **0**
- visual-only footprints that happen to stand on a solid: **9** (informational — proximity is not a collider)
- collider count: `physicalCount` **8,917**, `solidCount` **8,917**, indexed **8,917**, `registeredCollidable` **214**

| Category | Footprints | Declared collidable | With solid | Visual-only | Matched solids |
|---|---:|---:|---:|---:|---:|
| street-lamp | 817 | 0 | 0 | 817 | 0 |
| utility-pole | 190 | 190 | 190 | 0 | 203 |
| catenary-pole | 80 | 0 | 0 | 80 | 0 |
| corner-furniture | 39 | 0 | 4 | 35 | 5 |
| traffic-signal | 18 | 18 | 18 | 0 | 19 |
| meet-car | 7 | 0 | 5 | 2 | 6 |
| gateway-post | 6 | 6 | 6 | 0 | 9 |
| gantry-post | 4 | 0 | 0 | 4 | 0 |

**FR-003: PASS**

## Verdict

- **C10 — PASS**
- **C11 — PASS**
- **D11 — PASS**
- **D12 — PASS**
- **C12 — PASS**
- **D10 — PASS**
- **E10 — PASS**
- **E12 — PASS**
- **F12 — PASS**
- **F13 — PASS**
- **G13 — PASS**

**Overall: PASS**
