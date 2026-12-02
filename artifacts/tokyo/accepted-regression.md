# Accepted-sector regression - 29 sectors

Generated 2026-12-02T23:10:46.629Z · mode `accept` · profile High 1280×720 (same as acceptance).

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
| C08 | 119 → 119 | +0.0% | 236,668 → 236,668 | +0.0% | 59 → 59 | +0.0% | 194,784 → 194,784 | +0.0% |
| C09 | 232 → 232 | +0.0% | 282,410 → 282,410 | +0.0% | 112 → 112 | +0.0% | 238,694 → 238,694 | +0.0% |
| C10 | 547 → 547 | +0.0% | 465,826 → 465,898 | +0.0% | 475 → 475 | +0.0% | 449,802 → 449,778 | -0.0% |
| C11 | 660 → 660 | +0.0% | 557,240 → 557,312 | +0.0% | 585 → 585 | +0.0% | 497,334 → 497,118 | -0.0% |
| C12 | 440 → 440 | +0.0% | 487,388 → 487,328 | -0.0% | 558 → 558 | +0.0% | 493,130 → 493,130 | +0.0% |
| D09 | 319 → 319 | +0.0% | 310,028 → 310,028 | +0.0% | 284 → 284 | +0.0% | 304,352 → 304,352 | +0.0% |
| D10 | 383 → 382 | -0.3% | 408,066 → 408,042 | -0.0% | 515 → 517 | +0.4% | 475,786 → 475,930 | +0.0% |
| D11 | 503 → 500 | -0.6% | 476,420 → 476,324 | -0.0% | 486 → 486 | +0.0% | 443,138 → 443,246 | +0.0% |
| D12 | 397 → 397 | +0.0% | 376,908 → 376,884 | -0.0% | 525 → 525 | +0.0% | 479,540 → 479,732 | +0.0% |
| E09 | 449 → 449 | +0.0% | 361,932 → 361,932 | +0.0% | 448 → 448 | +0.0% | 371,528 → 371,528 | +0.0% |
| E10 | 377 → 378 | +0.3% | 373,714 → 373,752 | +0.0% | 443 → 446 | +0.7% | 429,758 → 430,154 | +0.1% |
| E11 | 259 → 259 | +0.0% | 330,212 → 330,212 | +0.0% | 359 → 359 | +0.0% | 388,290 → 388,290 | +0.0% |
| E12 | 321 → 321 | +0.0% | 318,080 → 318,044 | -0.0% | 376 → 376 | +0.0% | 402,910 → 402,910 | +0.0% |
| F09 | 447 → 447 | +0.0% | 395,896 → 395,896 | +0.0% | 414 → 414 | +0.0% | 434,882 → 434,882 | +0.0% |
| F10 | 472 → 476 | +0.8% | 431,588 → 435,952 | +1.0% | 500 → 504 | +0.8% | 467,946 → 487,410 | +4.2% |
| F11 | 338 → 341 | +0.9% | 374,544 → 376,160 | +0.4% | 352 → 354 | +0.6% | 430,098 → 431,118 | +0.2% |
| F12 | 259 → 259 | +0.0% | 298,868 → 299,036 | +0.1% | 422 → 423 | +0.2% | 467,830 → 467,878 | +0.0% |
| F13 | 451 → 452 | +0.2% | 378,420 → 378,840 | +0.1% | 499 → 500 | +0.2% | 486,106 → 486,670 | +0.1% |
| G09 | 473 → 473 | +0.0% | 370,050 → 370,050 | +0.0% | 500 → 500 | +0.0% | 451,776 → 451,776 | +0.0% |
| G10 | 507 → 531 | +4.7% | 441,632 → 456,056 | +3.3% | 643 → 657 | +2.2% | 508,570 → 515,854 | +1.4% |
| G11 | 481 → 481 | +0.0% | 433,732 → 433,732 | +0.0% | 466 → 466 | +0.0% | 496,770 → 496,770 | +0.0% |
| G12 | 371 → 371 | +0.0% | 376,044 → 376,044 | +0.0% | 469 → 469 | +0.0% | 522,296 → 522,296 | +0.0% |
| G13 | 474 → 474 | +0.0% | 394,364 → 394,700 | +0.1% | 606 → 607 | +0.2% | 550,314 → 550,566 | +0.0% |
| H08 | 351 → 351 | +0.0% | 328,462 → 328,462 | +0.0% | 369 → 369 | +0.0% | 368,982 → 368,982 | +0.0% |
| H09 | 401 → 401 | +0.0% | 337,128 → 337,128 | +0.0% | 445 → 445 | +0.0% | 402,164 → 402,164 | +0.0% |
| H10 | 351 → 351 | +0.0% | 393,710 → 393,710 | +0.0% | 462 → 462 | +0.0% | 440,280 → 440,280 | +0.0% |
| H11 | 410 → 420 | +2.4% | 401,668 → 408,452 | +1.7% | 487 → 501 | +2.9% | 490,646 → 495,506 | +1.0% |
| H12 | 341 → 341 | +0.0% | 351,588 → 351,588 | +0.0% | 544 → 544 | +0.0% | 540,864 → 540,864 | +0.0% |
| H13 | 280 → 282 | +0.7% | 323,214 → 323,538 | +0.1% | 534 → 537 | +0.6% | 540,984 → 541,224 | +0.0% |

## Structure

| Sector | Stations | Obstacles | Barriers | Edge gaps | Height | Sink | Off-road | Slots | Max gap |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| C08 | 160 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 0 | 0.00 m |
| C09 | 21 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 0 | 0.00 m |
| C10 | 286 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 25 | 0.03 m |
| C11 | 1295 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 86 | 0.02 m |
| C12 | 164 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 9 | 0.00 m |
| D09 | 309 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 7 | 0.00 m |
| D10 | 190 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 11 | 0.00 m |
| D11 | 236 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 5 | 0.00 m |
| D12 | 233 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 13 | 0.00 m |
| E09 | 261 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 10 | 0.00 m |
| E10 | 165 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 0 | 0.00 m |
| E11 | 0 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 0 | 0.00 m |
| E12 | 164 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 10 | 0.00 m |
| F09 | 392 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 10 | 0.00 m |
| F10 | 340 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 0 | 0.00 m |
| F11 | 11 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 0 | 0.00 m |
| F12 | 106 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 7 | 0.00 m |
| F13 | 308 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 13 | 0.15 m |
| G09 | 545 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 4 | 0.00 m |
| G10 | 350 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 10 | 0.00 m |
| G11 | 302 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 7 | 0.00 m |
| G12 | 67 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 0 | 0.00 m |
| G13 | 345 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 7 | 0.37 m |
| H08 | 268 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 0 | 0.00 m |
| H09 | 223 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 0 | 0.00 m |
| H10 | 0 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 0 | 0.00 m |
| H11 | 230 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 14 | 0.00 m |
| H12 | 477 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 14 | 0.00 m |
| H13 | 473 | 0 | 0 | 0 | 0 | 0.00 m | 0 | 17 | 0.00 m |

## Content

| Sector | Instances | Δ | Solids | Δ | Glows | Δ | Aprons (map) | Road intrusions | Solids in index |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| C08 | 980 → 980 | +0.0% | 0 → 0 | +0.0% | 5 → 5 | +0.0% | 19/19 | 0 | 9,037/9,037 |
| C09 | 246 → 246 | +0.0% | 0 → 0 | +0.0% | 1 → 1 | +0.0% | 19/19 | 0 | 9,037/9,037 |
| C10 | 1,471 → 1,471 | +0.0% | 24 → 24 | +0.0% | 13 → 13 | +0.0% | 19/19 | 0 | 8,923/8,923 |
| C11 | 7,694 → 7,673 | -0.3% | 282 → 282 | +0.0% | 122 → 121 | -0.8% | 19/19 | 0 | 8,923/8,923 |
| C12 | 2,515 → 2,511 | -0.2% | 189 → 189 | +0.0% | 72 → 71 | -1.4% | 19/19 | 0 | 8,923/8,923 |
| D09 | 2,607 → 2,607 | +0.0% | 116 → 116 | +0.0% | 48 → 48 | +0.0% | 19/19 | 0 | 9,037/9,037 |
| D10 | 2,574 → 2,580 | +0.2% | 186 → 186 | +0.0% | 47 → 48 | +2.1% | 19/19 | 0 | 8,923/8,923 |
| D11 | 2,443 → 2,431 | -0.5% | 164 → 164 | +0.0% | 62 → 60 | -3.2% | 19/19 | 0 | 8,923/8,923 |
| D12 | 2,710 → 2,710 | +0.0% | 190 → 190 | +0.0% | 46 → 46 | +0.0% | 19/19 | 0 | 8,923/8,923 |
| E09 | 2,966 → 2,966 | +0.0% | 185 → 185 | +0.0% | 58 → 58 | +0.0% | 19/19 | 0 | 9,037/9,037 |
| E10 | 2,132 → 2,139 | +0.3% | 131 → 131 | +0.0% | 64 → 63 | -1.6% | 19/19 | 0 | 8,923/8,923 |
| E11 | 50 → 50 | +0.0% | 6 → 6 | +0.0% | 0 → 0 | +0.0% | 19/19 | 0 | 8,923/8,923 |
| E12 | 2,049 → 2,049 | +0.0% | 160 → 160 | +0.0% | 39 → 39 | +0.0% | 19/19 | 0 | 8,923/8,923 |
| F09 | 3,444 → 3,444 | +0.0% | 221 → 221 | +0.0% | 62 → 62 | +0.0% | 19/19 | 0 | 9,037/9,037 |
| F10 | 3,788 → 3,788 | +0.0% | 222 → 222 | +0.0% | 97 → 97 | +0.0% | 19/19 | 0 | 8,945/8,945 |
| F11 | 257 → 260 | +1.2% | 19 → 19 | +0.0% | 4 → 5 | +25.0% | 19/19 | 0 | 8,923/8,923 |
| F12 | 1,600 → 1,600 | +0.0% | 129 → 129 | +0.0% | 30 → 30 | +0.0% | 19/19 | 0 | 8,923/8,923 |
| F13 | 3,827 → 3,827 | +0.0% | 239 → 239 | +0.0% | 89 → 89 | +0.0% | 19/19 | 0 | 8,923/8,923 |
| G09 | 3,347 → 3,347 | +0.0% | 218 → 218 | +0.0% | 75 → 75 | +0.0% | 19/19 | 0 | 8,981/8,981 |
| G10 | 4,233 → 4,233 | +0.0% | 258 → 258 | +0.0% | 107 → 107 | +0.0% | 19/19 | 0 | 9,037/9,037 |
| G11 | 3,439 → 3,439 | +0.0% | 216 → 216 | +0.0% | 93 → 93 | +0.0% | 19/19 | 0 | 8,923/8,923 |
| G12 | 1,021 → 1,021 | +0.0% | 58 → 58 | +0.0% | 21 → 21 | +0.0% | 19/19 | 0 | 8,923/8,923 |
| G13 | 2,575 → 2,541 | -1.3% | 169 → 169 | +0.0% | 65 → 64 | -1.5% | 19/19 | 0 | 8,923/8,923 |
| H08 | 1,170 → 1,170 | +0.0% | 84 → 84 | +0.0% | 12 → 12 | +0.0% | 19/19 | 0 | 9,037/9,037 |
| H09 | 1,034 → 1,034 | +0.0% | 86 → 86 | +0.0% | 11 → 11 | +0.0% | 19/19 | 0 | 9,037/9,037 |
| H10 | 943 → 943 | +0.0% | 86 → 86 | +0.0% | 51 → 51 | +0.0% | 19/19 | 0 | 9,037/9,037 |
| H11 | 2,534 → 2,534 | +0.0% | 193 → 193 | +0.0% | 48 → 48 | +0.0% | 19/19 | 0 | 9,037/9,037 |
| H12 | 3,403 → 3,403 | +0.0% | 215 → 215 | +0.0% | 70 → 70 | +0.0% | 19/19 | 0 | 8,923/8,923 |
| H13 | 2,287 → 2,276 | -0.5% | 144 → 144 | +0.0% | 33 → 34 | +3.0% | 19/19 | 0 | 8,923/8,923 |

Map-wide apron and intrusion figures repeat in each row because they are
properties of the built city, not of the sector being photographed.

### Content-drift note

The small non-zero deltas on C11/C12/D10/D11/E10/E12/G13/H13/F11 are
service-alley dressing moving with the shared `this.rand` stream after the F10
frontage fix (`069ca7b`) added one lot and therefore one sealed gap; they are
not removals of props or solids. Every sector keeps its solids and all road
furniture; F11's +3 instances / +1 glow is the documented 28-power door light
at (951.3, −288.7). The named F13/G13 corner removals remain the only
deliberate content drops.

### Named removals

- **F13** — corner disc at (901.0, 486.9): 2.73 m kerb lap, disc slab and its kerb/furniture parts removed; a clipped apron replaces the paving (317fb22, corner fix)
- **G13** — corner disc at (989.7, 553.6): 3.21 m kerb lap, disc slab and its kerb/furniture parts removed; a clipped apron replaces the paving (317fb22, corner fix)

## FR-003 collision contract

- indexed solids: **9,037**, in their collision bucket **9,037**, answering as self **8,758**, masked by a neighbour **279**, no answer **0**
- registered prop footprints: **1,163**, declared `collides` **214**, visual-only **949**
- declared-collidable footprints with an answering solid: **214**, failing **0**
- visual-only footprints that happen to stand on a solid: **9** (informational — proximity is not a collider)
- collider count: `physicalCount` **9,037**, `solidCount` **9,037**, indexed **9,037**, `registeredCollidable` **214**

| Category | Footprints | Declared collidable | With solid | Visual-only | Matched solids |
|---|---:|---:|---:|---:|---:|
| street-lamp | 817 | 0 | 0 | 817 | 0 |
| utility-pole | 190 | 190 | 190 | 0 | 203 |
| catenary-pole | 80 | 0 | 0 | 80 | 0 |
| corner-furniture | 41 | 0 | 4 | 37 | 5 |
| traffic-signal | 18 | 18 | 18 | 0 | 19 |
| meet-car | 7 | 0 | 5 | 2 | 6 |
| gateway-post | 6 | 6 | 6 | 0 | 9 |
| gantry-post | 4 | 0 | 0 | 4 | 0 |

**FR-003: PASS**

## Stitch

- 44 seams · 6,820 rays · 6,820 covered · 0 voids · 0 sinks at 10 m spacing, offsets 0 / -9 / 9 / -19 / 19 m across each seam; surface y -1.37 … 111.63.
- Lowest surface: Tokyo Bay sheen at (1440, 329), y -1.37 — water, not a sink; highest: Mesh at y 111.63.
- `stitch-top.jpg` and `stitch-overview.jpg` cover the accepted union; the per-seam table is in `stitch-probe.md`.

## Map-wide verification

Map-wide scene stills, benchmarks and the drive-line sweep are recorded in `phase4-mapwide.md`.

## Verdict

- **C08 — PASS**
- **C09 — PASS**
- **C10 — PASS**
- **C11 — PASS**
- **C12 — PASS**
- **D09 — PASS**
- **D10 — PASS**
- **D11 — PASS**
- **D12 — PASS**
- **E09 — PASS**
- **E10 — PASS**
- **E11 — PASS**
- **E12 — PASS**
- **F09 — PASS**
- **F10 — PASS**
- **F11 — PASS**
- **F12 — PASS**
- **F13 — PASS**
- **G09 — PASS**
- **G10 — PASS**
- **G11 — PASS**
- **G12 — PASS**
- **G13 — PASS**
- **H08 — PASS**
- **H09 — PASS**
- **H10 — PASS**
- **H11 — PASS**
- **H12 — PASS**
- **H13 — PASS**

**Overall: PASS**
