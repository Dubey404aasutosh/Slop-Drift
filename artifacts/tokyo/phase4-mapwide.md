# Phase 4 map-wide verification

Date 2026-12-03 · Tokyo night · same build as the 21-sector stitch (`HEAD` after G09; E11 was added as evidence only and changed no source).

## Drive-line clearance and scene stills

`node artifacts/tokyo/verify.cjs` boots the city in roam, sweeps every road at
4 m spacing with three probes per station (centreline and both wheel lines,
1.15 m radius at wheel height) and throws on the first obstacle. The sweep
reported **no hits**. It then rendered:

- 10 named scenes: `shibuya`, `minato`, `akihabara`, `shinjuku`, `expressway`,
  `tunnel`, `bay`, `meet`, `lantern-counter`, `arcade-counter`;
- 9 parkade levels: `b2`, `b1`, `1f`, `2f`, `3f`, `4f`, `5f`, `6f`, `roof`;
- the `night-drive.jpg` postcard at the Shibuya start.

All 20 JPEGs were written. The run log is `verify-g09.log`; the shell
reported a non-zero status because PowerShell wrapped Vite's stderr warnings
(`THREE.WebGLProgram ... X4122`) as a native-command error, but the script
reached the end of its work with no exception and every artifact present.

## Benchmarks

Low preset, 960×600 window (canvas 942×504), Intel UHD Graphics, 90 samples
after a 5-frame warm-up. The 21-sector re-run measured:

| Area | Median | p95 | Draw calls | Triangles |
|---|---:|---:|---:|---:|
| parkade | 33.5 ms | 63.2 ms | 355 | 352,626 |
| roam | 23.7 ms | 47.9 ms | 619 | 551,863 |

The comparable figure is the draw/triangle workload: the parkade control is
**identical** to the Phase 4 run (355 / 352,626), and roam gains **+1 draw /
+712 triangles** from G09's massing at the spawn view (618 / 551,151 →
619 / 551,863). The wall-clock medians are roughly double the Phase 4 run
*including the parkade control, which cannot see G09*, so the difference is
desktop/browser load during this run, not a rendering regression. The Phase 4
60 fps measurement remains the wall-clock reference: parkade 16.8 ms median /
25.3 ms p95, roam 16.4 ms / 23.4 ms.

## FR-003 collision contract

`node artifacts/tokyo/solid-probe.cjs`:

- indexed solids **8,981 / 8,981** in their collision bucket;
- **8,702** answer as themselves, **279** are masked by a neighbour at the same
  point (depth contest), **0** no answer;
- registered prop footprints **1,163**, declared `collides` **214**, visual-only
  **949**; **214 / 214** declared colliders own an answering solid, 0 failing;
- `physicalCount === solidCount === indexed === 8,981`.

Full tables: `solid-probe.md` / `solid-probe.json`.

## Stitch

The 31-seam stitch is reported in `stitch-probe.md` / `stitch.json` and
summarised in `accepted-regression.md`: **4,805 / 4,805 rays covered, 0 voids,
0 sinks**, surface y −1.37 (harbour sheen) … 111.63. G10 adds two seams,
`x@960 F10/G10` (−0.35 … 76.08) and `z@−320 G10/G11` (−0.35 … 93.54); G09 adds
one, `z@−640 G09/G10` (−0.35 … 105.43); all 155 rays each. G09's other edges
face unbuilt F09, H09 and G08. The four E11 seams remain `x@320 D11/E11`,
`z@−320 E10/E11`, `z@0 E11/E12` and `x@640 E11/F11`. The empty-edge seams are
interior floor (−0.38 m), not road frontage. The `stitch-top.jpg` /
`stitch-overview.jpg` plates now include G10's 14 back blocks and G09's 18
(2,381 / 1,289,176 and 3,720 / 1,799,776).

## H10 addendum (22 sectors)

H10 was accepted after this map-wide run. It adds no driveable surface (0 roads
in-sector; the Midnight Circuit stays outside the south edge), so the road sweep
and the parkade/roam benchmark poses are unchanged in coverage. The integrated
evidence was re-measured at the 22-sector state:

- regression `compare` → **overall PASS** for 22 sectors; H10 351 / 393,710 top
  and 462 / 440,280 overview; G10 +4.7% / +3.3% top and +2.2% / +1.4% overview;
  H11 +2.4% / +1.7% and +2.9% / +1.0%; all content unchanged.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **33 seams · 5,115 / 5,115 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). H10 adds `x@1280 G10/H10` (−0.35 … 89.16) and
  `z@−320 H10/H11` (−0.38 … 76.71), 155 rays each; its other edges face
  unbuilt H09/I10. The union plates now read 2,405 / 1,296,892 (top) and
  3,743 / 1,807,468 (overview).

## F09 addendum (23 sectors)

F09 was accepted after the H10 addendum. It adds no new geometry (the circuit
and the elevated expressway were already in the map) and no source change, so
the road sweep and the parkade/roam benchmark poses are unchanged in coverage.
The integrated evidence was re-measured at the 23-sector state:

- regression `compare` → **overall PASS** for 23 sectors; F09 447 / 395,896 top
  and 414 / 434,882 overview, frozen at those counts. The only non-zero
  neighbour delta is F10's overview triangles +4.2% (467,946 → 487,410), the
  already-accepted H10 fill spill; all other rows are within ±0.3% or unchanged
  and content is unchanged.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **35 seams · 5,425 / 5,425 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). F09 adds `z@−640 F09/F10` (−0.38 … 56.1) and
  `x@960 F09/G09` (−0.35 … 111.3), 155 rays each; its other edges face
  unbuilt E09/F08. The union plates are unchanged at 2,405 / 1,296,892 (top)
  and 3,743 / 1,807,468 (overview), because F09 adds no geometry.

## E09 addendum (24 sectors)

E09 was accepted after the F09 addendum. It also adds no source change, so the
road sweep and the parkade/roam benchmark poses are unchanged in coverage.
The integrated evidence was re-measured at the 24-sector state:

- regression `compare` → **overall PASS** for 24 sectors; E09 449 / 361,932 top
  and 448 / 371,528 overview, frozen at those counts. The H10-era neighbour
  deltas remain (E10 +0.3% top draws, +0.7% overview draws, +0.1% overview
  triangles, content +0.3% instances / −1.6% glows; G10, H11 and F10 unchanged
  from the F09 record); all are inside the ±5% gate.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **37 seams · 5,735 / 5,735 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). E09 adds `x@640 E09/F09` (−0.38 … 86.78) and
  `z@−640 E09/E10` (−0.38 … −0.35), 155 rays each; its other edges face
  unbuilt D09/E08. The union plates are unchanged at 2,405 / 1,296,892 (top)
  and 3,743 / 1,807,468 (overview), because E09 adds no geometry.

## D09 addendum (25 sectors)

D09 was accepted after the E09 addendum. It adds no source change, so the road
sweep and the parkade/roam benchmark poses are unchanged in coverage. The
integrated evidence was re-measured at the 25-sector state:

- regression `compare` → **overall PASS** for 25 sectors; D09 319 / 310,028 top
  and 284 / 304,352 overview, frozen at those counts. The H10-era deltas remain
  (D10 −0.3% top draws, +0.4% overview draws, content +0.2% instances / +2.1%
  glows; E09 and the other rows unchanged); all are inside the ±5% gate.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **39 seams · 6,045 / 6,045 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). D09 adds `x@320 D09/E09` (−0.38 … 93.82) and
  `z@−640 D09/D10` (−0.38 … 76.34), 155 rays each; its other edges face
  unbuilt C09/D08. The union plates are unchanged at 2,405 / 1,296,892 (top)
  and 3,743 / 1,807,468 (overview), because D09 adds no geometry.

## C09 addendum (26 sectors)

C09 was accepted after the D09 addendum. It also adds no source change, so the
road sweep and the parkade/roam benchmark poses are unchanged in coverage.
The integrated evidence was re-measured at the 26-sector state:

- regression `compare` → **overall PASS** for 26 sectors; C09 232 / 282,410 top
  and 112 / 238,694 overview, frozen at those counts and the lightest accepted
  sector. C10's top triangle count and overview triangles differ from its
  25-sector row by less than 0.01% (draw calls and content identical), which is
  same-pose frame jitter; D09 and the other rows are unchanged. All deltas are
  inside the ±5% gate.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **41 seams · 6,355 / 6,355 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). C09 adds `x@0 C09/D09` (−0.38 … 3.2) and
  `z@−640 C09/C10` (−0.38 … −0.35), 155 rays each; its other edges face
  unbuilt B09/C08. The union plates are unchanged at 2,405 / 1,296,892 (top)
  and 3,743 / 1,807,468 (overview), because C09 adds no geometry.

## C08 addendum (27 sectors)

C08 was accepted after the C09 addendum. It adds no source change, so the road
sweep and the benchmark poses are unchanged in coverage. The integrated
evidence was re-measured at the 27-sector state:

- regression `compare` → **overall PASS** for 27 sectors; C08 119 / 236,668 top
  and 59 / 194,784 overview, frozen at those counts and the lightest accepted
  sector. Every previously accepted row is unchanged (26 baseline entries
  byte-identical); all deltas are inside the ±5% gate.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **42 seams · 6,510 / 6,510 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). C08 adds `z@−960 C08/C09` (−0.38 … 2.72), 155 rays;
  its other edges face unbuilt B08/D08/C07. The union plates are unchanged at
  2,405 / 1,296,892 (top) and 3,743 / 1,807,468 (overview), because C08 adds
  no geometry.

## H09 addendum (28 sectors)

H09 was accepted after the C08 addendum. It adds no source change, so the road
sweep and the benchmark poses are unchanged in coverage. The integrated
evidence was re-measured at the 28-sector state:

- regression `compare` → **overall PASS** for 28 sectors; H09 401 / 337,128 top
  and 445 / 402,164 overview, frozen at those counts. Every previously accepted
  row is unchanged (27 baseline entries byte-identical); all deltas are inside
  the ±5% gate.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **44 seams · 6,820 / 6,820 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). H09 adds `x@1280 G09/H09` (−0.35 … 87.6) and
  `z@−640 H09/H10` (−0.38 … 78.54), 155 rays each; its other edges face
  unbuilt H08/G08/I09. The union plates are fixed whole-map poses and remain
  2,405 / 1,296,892 (top) and 3,743 / 1,807,468 (overview); H09 lies at the
  north edge of the top pose and outside its fixed frame, so the counts do not
  change.

## H08 addendum (29 sectors)

H08 was accepted after the H09 addendum. It adds no source change, so the road
sweep and the benchmark poses are unchanged in coverage. The integrated
evidence was re-measured at the 29-sector state:

- regression `compare` → **overall PASS** for 29 sectors; H08 351 / 328,462 top
  and 369 / 368,982 overview, frozen at those counts. Every previously accepted
  row is unchanged (28 baseline entries byte-identical); all deltas are inside
  the ±5% gate.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **45 seams · 6,975 / 6,975 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). H08 adds `z@−960 H08/H09` (−0.35 … 68.48), 155 rays;
  its other edges face unbuilt G08/I08/H07. The union plates remain
  2,405 / 1,296,892 (top) and 3,743 / 1,807,468 (overview); H08 lies north of
  the top pose's fixed frame, so the counts do not change.

## H07 addendum (30 sectors)

H07 was accepted after the H08 addendum. It adds no source change, so the road
sweep and the benchmark poses are unchanged in coverage. The integrated
evidence was re-measured at the 30-sector state:

- regression `compare` → **overall PASS** for 30 sectors; H07 265 / 271,170 top
  and 283 / 292,482 overview, frozen at those counts and the lightest of the
  accepted tour/highway group. Every previously accepted row is unchanged
  (29 baseline entries byte-identical); all deltas are inside the ±5% gate.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **46 seams · 7,130 / 7,130 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). H07 adds `z@−1280 H07/H08` (−0.35 … 61.71), 155 rays;
  its other edges face unbuilt G07/I07/H06. The union plates remain
  2,405 / 1,296,892 (top) and 3,743 / 1,807,468 (overview); H07 lies north of
  the top pose's fixed frame, so the counts do not change.

## I08 addendum (31 sectors)

I08 was accepted after the H07 addendum. It adds no source change, so the road
sweep and the benchmark poses are unchanged in coverage. The integrated
evidence was re-measured at the 31-sector state:

- regression `compare` → **overall PASS** for 31 sectors; I08 368 / 322,684 top
  and 408 / 380,638 overview, frozen at those counts. Every previously accepted
  row is unchanged (30 baseline entries byte-identical); all deltas are inside
  the ±5% gate.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **47 seams · 7,285 / 7,285 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). I08 adds `x@1600 H08/I08` (−0.38 … 98.4), 155 rays; its
  other edges face unbuilt I07/J08/I09. The union plates remain
  2,405 / 1,296,892 (top) and 3,743 / 1,807,468 (overview); I08 lies outside
  the fixed frames, so the counts do not change.

## I09 addendum (32 sectors)

I09 was accepted after the I08 addendum. It adds no source change, so the road
sweep and the benchmark poses are unchanged in coverage. The integrated
evidence was re-measured at the 32-sector state:

- regression `compare` → **overall PASS** for 32 sectors; I09 273 / 269,102 top
  and 402 / 381,874 overview, frozen at those counts. Every previously accepted
  row is unchanged (31 baseline entries byte-identical); all deltas are inside
  the ±5% gate.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **49 seams · 7,595 / 7,595 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). I09 adds `x@1600 H09/I09` (−0.35 … 82.32) and
  `z@−960 I08/I09` (−0.38 … −0.35), 155 rays each; its other edges face
  unbuilt I10/J09. The union plates remain 2,405 / 1,296,892 (top) and
  3,743 / 1,807,468 (overview); I09 lies outside the fixed frames, so the
  counts do not change.

## I07 addendum (33 sectors)

I07 was accepted after the I09 addendum. It adds no source change, so the road
sweep and the benchmark poses are unchanged in coverage. The integrated
evidence was re-measured at the 33-sector state:

- regression `compare` → **overall PASS** for 33 sectors; I07 301 / 288,846 top
  and 298 / 320,040 overview, frozen at those counts. Every previously accepted
  row is unchanged (32 baseline entries byte-identical); all deltas are inside
  the ±5% gate.
- FR-003: **9,037 / 9,037** indexed solids, 8,758 answer as themselves, 279
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,037`.
- stitch: **51 seams · 7,905 / 7,905 rays covered · 0 voids · 0 sinks**
  (y −1.37 … 111.63). I07 adds `x@1600 H07/I07` (−0.38 … 62.09) and
  `z@−1280 I07/I08` (−0.35 … −0.35), 155 rays each; its other edges face the
  unbuilt I06 backdrop and J07. The union plates remain 2,405 / 1,296,892
  (top) and 3,743 / 1,807,468 (overview); I07 lies outside the fixed frames,
  so the counts do not change.
- Open item: the northern port apron (102 base-floor cells at −0.38) is visible
  from the taller J07 deck (23 clear sightline points, 233 m east); it is
  hidden from every I07 road station. Re-check when J07 is accepted.

## J07 addendum (34 sectors)

J07 was accepted after the I07 addendum with the hairpin repair and the parapet
subdivision, so the source did change in this pass. The integrated evidence was
re-measured at the 34-sector state:

- regression `compare` -> **overall PASS** for 34 sectors; J07 302 / 286,048
  top, 334 / 345,570 overview and 567 / 525,714 street-right. The J07
  provisional row was refreshed from the final hairpin build (1,373 instances /
  88 solids / 13 glows, 1,164 footprints, 9,036 indexed solids, 19 aprons);
  every other frozen entry is unchanged and all deltas are inside the +/-5%
  gate.
- Survey lens: `tests/autopilot.js` now pins stills to `SURVEY_FOV = 44`.
  The accepted baselines were captured at that lens; inheriting the 62-degree
  gameplay lens had produced a false C12 overview regression (558 -> 640
  calls). Gameplay FOV is unchanged.
- FR-003: **9,036 / 9,036** indexed solids, 8,754 answer as themselves, 282
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,036`. The hairpin cap removed one
  indexed solid from the map-wide total (9,037 -> 9,036).
- stitch: **52 seams x 8,060 / 8,060 rays covered x 0 voids x 0 sinks**
  (y -1.37 to 111.63). J07 adds `x@1920 I07/J07` (-0.38 to 86.0), 155 rays;
  its other edges face unbuilt J08/J06/K07. The stitched plates are
  **2,403 / 1,296,128** (top) and **3,744 / 1,806,600** (overview).
- The northern port apron remains the accepted edge-of-map backdrop: J07's
  sightline audit finds 2 clear points, both the apron from the taller tour
  deck, and 0 J07-owned interior points. I07's earlier 23 clear points were
  the same apron seen from J07; the re-check is now closed as a deliberate
  backdrop, not a hole.

## Z01 addendum (45 sectors)

Z01 was accepted after the J07 addendum with no `src/` change: the 11 members
(K07, L07, J08, K08, L08, J09, K09, L09, J10, K10, L10) passed their own
sector survey, void probe, sightline, solid probe and visual review, and each
has a `verdict.md`. The integrated evidence was re-measured at the 45-sector
state:

- regression `compare` -> **overall PASS** for 45 sectors. The 11 new rows
  were added additively with `REGRESSION_MODE=accept`; the 34 frozen rows are
  unchanged. The new rows record 1,194 station samples, 328 sector-owned
  solids and 0 structure / void / placement / FR-003 failures.
- FR-003: **9,036 / 9,036** indexed solids, 8,754 answer as themselves, 282
  masked, **0** no answer; **214 / 214** declared colliders answer;
  `physicalCount === solidCount === 9,036`.
- stitch: **71 seams x 11,005 / 11,005 rays covered x 0 voids x 0 sinks**
  (y -1.37 to 111.63). The Z01 block adds 24 seams; the 52 pre-existing seams
  are unchanged. Stitched plates are **2,403 / 1,296,128** (top) and
  **3,744 / 1,806,600** (overview); the new block lies outside the fixed
  frames, so the plate counts do not change.
- Visual: the Z01 contact sheet and the per-sector road/edge stills read as a
  lit road over a covered outer apron with the skyline beyond. The four
  backdrop members (L09/J10/K10/L10) are the accepted `Tokyo city floor`
  (#232830) edge treatment, solid at -0.38 m. L10's sightline station count is
  0 because the nearest carriageway is 525 m away, outside the 300 m sampling
  radius, while its 289/289 void grid is all solid city floor.
- Harness: `zone-survey.cjs` now shoots road-less backdrops from the nearest
  real carriageway instead of an unreachable camera inside the empty plate,
  and no longer deletes the sector-root survey stills. Both changes are
  evidence-only and touch no baseline row.

## Z02 addendum (75 sectors)

Z02 (A01-E06, 30 sectors: 7 highway, 23 backdrop) was accepted after every
member passed its own sector survey, void probe, sightline audit, map-wide
FR-003 probe and visual review, and each has a `verdict.md`. The integrated
evidence at the 75-sector state:

- structure: **820** station samples, 0 obstacle hits, 0 in-corridor barriers,
  0 wheel-line gaps, 0 height mismatches, 0 terminal gates, 0 junction
  overlaps, 0.00 m max sink, 0 off-road. The seven highway members are the
  underground road 2 carriageway at y -9 m; the 23 backdrops have no
  carriageway in-sector.
- void: **8,670 / 8,670** rays covered (30 x 289), 0 voids, 0 sinks, surface
  range -0.38 to -0.35 m (7,156 cells on the city floor, 1,514 on the white
  paving lid). The tunnel ceiling at -2.82 m is never the first hit.
- placement: **1,164 / 1,164** registered footprints, **9,036 / 9,036**
  physical solids, **19 / 19** corner aprons, 0 road intrusions, 0 sector
  intrusions, 0 skipped kiosks.
- FR-003: **9,036 / 9,036** indexed solids, 8,754 self, 282 masked, **0** no
  answer, **0** not indexed; **214 / 214** declared colliders answer.
- sightline: **1,500** stations across the 15 sectors that have any within
  300 m, **0 visible / 0 clear**; the other 15 sectors have no station in
  radius. No ray ends in a hole.
- regression: `REGRESSION_MODE=compare` -> **overall PASS** for 75 sectors.
  The 30 Z02 rows were appended additively with `REGRESSION_MODE=accept`; the
  45 frozen rows are byte-identical. The Z02 rows were frozen before the
  three tunnel fixes; the post-fix compare remains inside the +/-5% gate.
- stitch: **120 seams x 18,600 / 18,600 rays covered x 0 voids x 0 sinks**
  (y -1.37 to 111.63). Z02 adds 49 seams to the 71-seam Z01 union; the 71
  pre-existing seams are unchanged. Stitched plates are
  **2,403 / 1,296,128** (top) and **3,742 / 1,805,928** (overview).
- visual: the close tunnel stills exposed three render defects, all fixed at
  source and re-probed: floating lamp spheres (`9fc0b84`), a wall-joint slit
  on the C05 curve (`3727ff8`) and a portrait exit sign floating off the
  lining (`cc22e54`). No collider changed. The 23 backdrops are the solid
  city-floor / paving-lid treatment; their batch street poses are
  `sector-interior` documentation views where no above-ground carriageway is
  within 700 m.
- performance: heaviest Z02 street view D06 405 / 496,172; heaviest triangle
  view D05 road-2-7656 400 / 521,666; all stills under 900 calls / 750,000
  triangles.

## Z03/Z04 addendum (117 sectors)

Z03 (F01-I06, 24 sectors: 11 active, 13 backdrop) and Z04 (J01-L06, 18
sectors: 4 active, 14 backdrop) were accepted as separate isolated branches
(`70d7225` and `4db9ccd`, base `8a32e14`) and merged into
`feat/tokyo-quality-pass` at `9f1ce81` / `b9bcf92` on top of the
`44a50da` Z02 acceptance. The merged HEAD is `cc22e54` (render-only tunnel
fixes). The integrated evidence at the 117-sector state:

- structure: Z03 **1,479** station samples (172 in F02, 160 in G02, 0 in the
  13 backdrops), Z04 **514** station samples (J01 159, K01 135, K02 135, L02
  85; 0 in the 14 backdrops). 0 obstacle hits, 0 in-corridor barriers, 0
  wheel-line gaps, 0 height mismatches, 0 terminal gates, 0 junction overlaps,
  0.00 m max sink, 0 off-road across both zones. Z04's four highway sectors
  are the elevated J01/K02 deck at y 16.55..19 m; Z03's F02/G02 are the road 2
  cut-and-cover tunnel at y -9..0.74 m.
- void: Z03 **6,936 / 6,936** rays (24 x 289), Z04 **5,202 / 5,202** (18 x
  289), 0 voids, 0 sinks. Z03 surface range -0.38 to 111.97 m (H05 roof), Z04 -0.38 to
  107.5 m (J01 roof); every cell lands on the city floor, coarse apron, road
  deck or a building roof.
- placement: **1,164 / 1,164** registered footprints, **9,036 / 9,036**
  physical solids, **19 / 19** corner aprons, 0 road intrusions, 0 sector
  intrusions, 0 skipped kiosks.
- FR-003: **9,036 / 9,036** indexed solids, 8,754 self, 282 masked, **0** no
  answer, **0** not indexed; **214 / 214** declared colliders answer. Z03 owns
  399 solids (G02 31, F02 0), Z04 owns 154; all answer at their own footprint.
- sightline: Z03 **2,930** road stations across 24 sectors, **211 visible /
  162 clear** (F02 25/24 after the tunnel fitting re-probe, G02 35/28, F01
  36/33, G01 35/29, H01 16/1, H02 22/6, I02 1/1, G03 36/35, I06 5/5; the
  other 15 sectors 0/0). Z04 **1,526** stations, **10 visible / 10 clear** across 4 sectors
  (K01 1/1 and K02 1/1 onto the -0.35 m ground plane between roadside
  buildings; J06 6/6 and K06 2/2 onto the -0.38 m city floor from elevated
  road 6 stations in accepted Z01 J07/K07, hidden below the parapet line); the
  other 14 sectors 0/0. Every clear ray lands on the solid apron, road deck or
  skyline; no bare interior block or ground hole.
- regression: `REGRESSION_MODE=accept` appended 42 rows (24 Z03 + 18 Z04);
  `REGRESSION_MODE=compare` at the merged HEAD -> **overall PASS** for 117
  sectors. The 75 pre-existing rows are byte-identical; the two tunnel rows
  carry their `cc22e54` re-probe values.
- stitch: **202 seams x 31,310 / 31,310 rays covered x 0 voids x 0 sinks**
  (y -1.37 to 111.9). Z03/Z04 add 82 seams to the 120-seam Z02 union. Stitched
  plates are **2,403 / 1,296,128** (top) and **3,742 / 1,805,928** (overview)
  - unchanged, because the new sectors sit inside the already-stitched plate
  bounds.
- visual: the two tunnel sectors were re-reviewed at `cc22e54`: twin-tube
  luminaires sit flush on the ceiling, the 1.2 m wall-box overlaps seal the
  portal joints (teal stripe steps at each joint, no slit or z-fighting), and
  the exit plate is a flush horizontal 2.4 x 0.68 m sign in the teal-stripe
  plane. No floating spheres and no portrait banner remain.
- performance: Z03 batch max **451 / 583,166** (`G03 street`), survey max
  **593 / 595,244** (`I02 street-back`, `8a32e14`) with F02 412/547,492 and
  G02 441/568,954 at `cc22e54`; Z04 batch max **473 / 592,874**
  (`K03 street`), survey max **489 / 599,090** (`K02 street-left`). All
  stills sit under the 900 calls / 750,000 triangles ceiling and inside the
  accepted maxima (top 660/557,266 C11, street-forward 800/684,194 C12).

## Z05 addendum (129 sectors; merged into 221-sector union)

Z05 (M01-N06, 12 sectors: 7 active, 5 backdrop) was accepted on `feat/tokyo-quality-pass` (`c62913b`, on top of `46cd978`, 0 `src/` changes). Its sector metrics:

- structure: **843** station samples (M02 87, M03 99, N03 121, N04 160, M05
  74, N05 87, M06 215; 0 in the 5 backdrops) and **424** raised barrier
  samples on the Metropolitan Expressway (road 2, flat at y 19.00, 1,703.2 m
  in-sector). 0 obstacle hits, 0 in-corridor barriers, 0 wheel-line gaps, 0
  height mismatches, 0 terminal gates, 0 junction overlaps, 0.00 m max sink,
  0 off-road, 0 parking slots, 0 skipped kiosks.
- void: **3,468 / 3,468** rays (12 x 289), 0 voids, 0 sinks. The five backdrops
  (M01, N01, N02, M04, N06) land only on the -0.38 m city floor and -0.35 m
  coarse ground (-0.38 to -0.35 m); the seven highway sectors span -0.38 to
  107.37 m (M05 roof) over the deck and building roofs. M01/N01 are the
  intentionally empty map-edge apron rows (289/289 city floor each).
- placement & FR-003: **1,164 / 1,164** registered footprints, **9,036 / 9,036**
  physical solids, **19 / 19** corner aprons, 0 road intrusions, 0 sector
  intrusions, 0 skipped kiosks; **9,036 / 9,036** indexed solids (8,754 self,
  282 masked, 0 no answer, 0 not indexed), **214 / 214** declared colliders
  answer. Z05 owns 254 solids (M02 24, M03 29, N03 39, N04 47, M05 23, N05 25,
  M06 67), all answering at their own footprint.
- sightline: **1,227** road stations across 12 sectors, **3 visible / 2 clear**.
- unified 221-sector state (after merging `c62913b` onto `feat/tokyo-z09` `c099191`):
  `REGRESSION_MODE=compare` -> **overall PASS for 221 sectors**; unified
  `stitch-probe.cjs` measures **406 seams · 62,930 / 62,930 rays covered · 0 voids · 0 sinks**
  (`y -1.41..111.9`, adding Z05's 16 internal, 6 west `L01..L06`, and 2 south
  Z05↔Z08 seams `M06/M07` + `N06/N07`); stitched `stitch-top` **2,403 / 1,296,097**,
  `stitch-overview` **3,709 / 1,776,701**.

## Z06 addendum (138 sectors)

Z06 (West and southwest active ring: A07-G08, A09-B12; 21 sectors: 13 active, 8
backdrop, 0 water) was taken to individual acceptance on `feat/tokyo-z06`
(base `46cd978`, render-only horizon cull fix at `d332b69`). The integrated
evidence at the 138-sector state:

- structure: **2,783** road station samples across 13 active sectors (0 in the 8
  backdrops); **0** obstacle hits, **0** in-corridor barriers, **0** wheel-line
  gaps, **0** height mismatches, **0** terminal gates, **0.00 m** max sink, **0**
  off-road, **48** parking slots probed (**0** blocked, max gap 0.00 m). **17**
  benign at-grade junction overlap samples (**3** in `A11` road 7 s=1685-1689
  owned by road 1; **14** in `B12` road 6 s=6030-6044 owned by road 1; 0.00 m
  mismatch, 0.00 m sink).
- void: **6,069 / 6,069** rays (21 x 289), **0** voids, **0** sinks; surface range
  **-0.38 to 107.81 m** (`E08` roof), every backdrop ray landing on the -0.38 m
  city floor or -0.35 m coarse apron.
- placement & FR-003: **1,164 / 1,164** registered footprints, **19 / 19** corner
  aprons, **0** road/sector intrusions; **1,285 / 1,285** Z06-owned solids
  answer in-sector (**1,229** self, **56** masked, **0** missed, **0** not
  indexed); map-wide `solid-probe.cjs` **9,036 / 9,036** indexed (8,754 self,
  282 masked, **0** no answer), **214 / 214** declared colliders answering.
- sightline & visual: **6,116** road stations within 300 m across 21 sectors,
  **206 visible / 147 clear** across 11 sectors (`D08` 36/36, `E08` 29/28,
  `F08` 24/5, `G08` 1/1, `A09` 5/2, `B09` 2/2, `A10` 9/8, `B10` 35/23,
  `A11` 9/7, `B11` 31/21, `B12` 25/14; other 10 sectors 0/0); every clear ray
  lands cleanly on the covered -0.35/-0.38 m apron, plaza, or road deck with zero
  holes. All `cc22e54` tunnel finishes verified intact across `E07, A08, B08, E08,
  A09, A10, A11, B11`, plus `A11` Shinjuku Yokocho gateway and `B12` Shinjuku
  Backstreets / Lantern Alley.
- regression & stitch: `REGRESSION_MODE=accept` appended all 21 Z06 rows
  additively (0 deletions across the 117 frozen baseline entries);
  `REGRESSION_MODE=compare` -> **overall PASS** for **138 sectors**.
  `stitch-probe.cjs` measures **250 seams x 38,750 / 38,750 rays covered x 0
  voids x 0 sinks** (y -1.37 to 111.9 m; +48 Z06-connected seams including
  `A06-G06` north boundary and `C07/C08`, `B08/C08`, `C08/D08` anchor seams);
  stitched plates are **2,403 / 1,296,128** (top) and **3,709 / 1,776,732**
  (overview); `A12-A13` and `B12-B13` defer to Z09.
- performance: Pre-fix triage exceeded 750k triangles on `B11 street-back`
  (893 / 770,404) and `A11 street-left` (829 / 750,706) due to unculled
  444-mesh far-field `RoadView` sector tiles. Commit `d332b69` adds render-only
  XZ distance culling (`1800 + Math.max(0, pos.y - 40) * 45`) via `RoadView.update`,
  bringing `B11 street-back` to **704 / 584,544** (Z06 max calls) and `A11 street-left`
  to **633 / 584,964** (Z06 max survey tris); batch max **553 / 505,906** (`B11 plan-clay`),
  sightline/edge max **776 / 614,140** (`A10 edge-w` calls) / **582 / 622,616** (`B12 edge-w` tris).
  All stills sit inside 900 calls / 750,000 triangles with 0 new draw buckets and 0% regression drift.

## Z07 addendum (162 sectors)

Z07 (Southeast active belt: `I10`-`I12`, `J11`-`L17`; 24 sectors: 13 active — 8 `port`, 4 `tour`, 1 `link` — plus 11 backdrop, 0 water, no anchors) was taken to individual acceptance on `feat/tokyo-z07` directly at clean `feat/tokyo-z06` base `87ceb7c` (`0` source changes). The integrated evidence at the 162-sector state:

- structure: **3,177** road station samples across 13 active sectors (`0` in the 11 backdrops); **0** obstacle hits, **0** in-corridor barriers, **0** wheel-line gaps, **0** height mismatches, **0** terminal gates, **0.00 m** max sink, **0** off-road, **45** parking slots probed (**0** blocked, max gap **0.09 m** on `K14`). **104** benign at-grade port/junction overlap samples (**84** in `J12`, **12** in `J13`, **8** in `J14`; `0.00 m` mismatch, `0.00 m` sink); `K14` reports **7** (road 3) and **8** (road 10) elevated Y-junction gore openings with `0` misses and `0` gaps.
- void: **6,936 / 6,936** rays (`24 × 289`), **0** voids, **0** sinks; surface range **-1.37 to 106.93 m** (`J17`; `-1.37 m` is bounded Tokyo Bay basin water inside concrete quay walls in `I12`-`L14`, `-0.38/-0.35 m` floor/apron elsewhere).
- placement & FR-003: **1,164 / 1,164** registered footprints, **19 / 19** corner aprons, **0** road/sector intrusions; **779 / 779** Z07-owned solids answer in-sector (**770** self, **9** masked in `J15`, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036 / 9,036** indexed (`8,754` self, `282` masked, `0` no answer), **214 / 214** declared colliders answering.
- sightline & visual: **5,722** road stations sampled within 300 m across 24 sectors, **579 visible / 372 clear** across 18 sectors (`I11` 36/34, `I12` 36/18, `J11` 36/32, `K11` 36/36, `J12` 32/14, `K12` 36/28, `L12` 36/31, `J13` 34/4, `K13` 34/8, `L13` 36/18, `J14` 28/5, `K14` 36/12, `L14` 36/13, `J15` 29/27, `K15` 35/34, `L15` 35/31, `J16` 11/11, `K16` 17/16; remaining 6 sectors `0/0`). Full visual review across harbour basins, `Shibaura Dock Arena` (`J12`/`J13`), elevated `road 3`/`road 6`/`road 10` skyways/ramps, and clear-sightline backdrops confirms clean quay bulkheads, no water leaking under piers, and intact `-0.35/-0.38 m` aprons; pre-existing visual-only curve guardrail grazing (`K16`) and ramp blade sign proximity (`K15`) are outside drivable asphalt (`0` collider / `0` barrier intrusion).
- regression & stitch: `REGRESSION_MODE=accept` appended all 24 Z07 rows additively (`1,644` inserted lines, `0` deletions across the 138 frozen entries); `REGRESSION_MODE=compare` -> **overall PASS** for **162 sectors**. `stitch-probe.cjs` measures **294 seams · 45,570 / 45,570 rays covered · 0 voids · 0 sinks** (`y −1.37..111.9 m`, adding 44 Z07-connected seams: 3 west core `H10/I10..H12/I12`, 5 core/Z01 `I09/I10, I10/J10, J10/J11..L10/L11`, and 36 internal Z07 seams); stitched `stitch-top` **2,403 / 1,296,128**, `stitch-overview` **3,709 / 1,776,732**; `L11`-`L17` east seams defer to Z08 and `I12/I13` + `J13`-`J17` west seams defer to Z10.
- performance: Survey & batch max **680 calls / 644,978 triangles** (`J15 overview`), sightline/edge max **434 calls** (`J15 sight-4`, `386,496` tris) / **398,634 triangles** (`I12 edge-e`, `408` calls). All stills sit well inside `900 / 750,000` with `0` new draw buckets and `0%` regression drift.

## Z08 addendum (184 sectors)

Z08 (East water and backdrop belt: `M07`-`N17`; 22 sectors: 1 active `M07` `expressway`, 12 water `M11`-`N16`, 9 backdrop `N07`-`N10`, `M17`, `N17`, no anchors) was taken to individual acceptance on `feat/tokyo-z08` (from `46f4a29`) with a render-only bay cutout and world-space sea-UV fix in `src/render/TokyoCity.js` and `g.scenery.sea` inclusion in `stitch-probe.cjs`. The integrated evidence at the 184-sector state:

- structure: **17** road station samples in `M07` (`road 2 Metropolitan Expressway`, `y = 19 m`, `37.4 m` in-sector, `9` barrier samples `9.55–9.55 m` with `0` openings/misses) and `0` across the 21 water/backdrop sectors; **0** obstacle hits, **0** in-corridor barriers, **0** wheel-line gaps, **0** height mismatches, **0** terminal gates, **0.00 m** max sink, **0** off-road, **0** junction overlaps.
- void: **6,358 / 6,358** rays (`22 × 289`), **0** voids, **0** sinks; all **12 water sectors** (`M11`-`N16`) hit `Tokyo Bay` (`MeshBasicMaterial`) at **-1.40 to -1.41 m** (`0` city floor hits after `buildGround` open-bay cutout `x >= 2880, z -320..1600`); all **9 backdrops** (`N07`-`N10`, `M17`, `N17`) hit `Tokyo city floor` (`MeshStandardMaterial`) at **-0.38 m**; `M07` spans **-0.38 to 67.33 m**.
- placement & FR-003: **1,164 / 1,164** registered footprints, **19 / 19** corner aprons, **0** road/sector intrusions; **5 / 5** Z08-owned solids answer in-sector (`M07`, `0` masked/missed); map-wide `solid-probe.cjs` **9,036 / 9,036** indexed (`8,754` self, `282` masked, `0` no answer), **214 / 214** declared colliders answering.
- sightline & visual: **333** road stations sampled within 300 m across Z08, **27 visible / 21 clear** across 4 bay-adjacent water sectors (`M12` 3v/1c, `M13` 6v/4c, `M14` 12v/11c, `M15` 6v/5c; remaining 18 sectors `0/0`), all originating on elevated `road 3` (`L13`/`L14`) and landing cleanly on valid `Tokyo Bay (-1.40/-1.405 m)` water. Full visual review of `Z08/contact.jpg`, all 22 `sheet.jpg`, `M07` road/street stills, `M11`-`N17` overviews, and re-probed `L11`-`L16` overviews confirms seamless seawalls, wave-textured bay water under `road 3` piers, and intact `-0.38 m` north/south aprons.
- regression & stitch: `REGRESSION_MODE=accept` appended all 22 Z08 rows additively (`1,230` inserted lines, `0` deletions across the 162 frozen entries); bay-adjacent Z07 neighbors `L11`-`L16` were re-probed in full (`-31` overview tris / `-0.0%` delta, `0` voids) and `REGRESSION_MODE=compare` -> **overall PASS** for **184 sectors**. After adding `g.scenery.sea` to `stitch-probe.cjs`, the 184-sector stitch measures **336 seams · 52,080 / 52,080 rays covered · 0 voids · 0 sinks** (`y −1.41..111.9 m`, adding 42 Z08-connected seams: 11 west `L07/M07`–`L17/M17` + 31 internal Z08 seams; `6,510 / 6,510` covered, `0` voids, `0` sinks); stitched `stitch-top` **2,403 / 1,296,097**, `stitch-overview` **3,709 / 1,776,701**; `M06/M07` and `N06/N07` north seams defer to `Z05`.
- performance: Survey & batch max **375 calls / 571,373 triangles** (`N17 overview`), sightline/edge max **78 calls** (`M07 edge-w`, `197,613` tris) / **223,635 triangles** (`M10 edge-s`, `63` calls). All stills sit well inside `900 / 750,000` with `0` new draw buckets and `0%` regression drift.

## Z09 addendum (209 sectors)

Z09 (Southwest backdrop belt: `A13`-`E17`; 25 sectors: 9 active — 2 `core` `shibuya` (`B13`, `C13`), 7 `tour` (`A13`, `A14`, `B14`, `C14`, `E14`, `D15`, `E15`) — plus 16 backdrop `D13`, `E13`, `D14`, `A15`-`C15`, `A16`-`E16`, `A17`-`E17`, 0 water, no anchors) was taken to individual acceptance on `feat/tokyo-z09` directly at clean `feat/tokyo-z08` base `a296d65` (`0` source changes). The integrated evidence at the 209-sector state:

- structure: **1,230** road station samples across the 9 active sectors (`0` in the 16 backdrops); **0** obstacle hits, **0** in-corridor barriers, **0** wheel-line gaps, **0** height mismatches, **0** terminal gates, **0** junction overlaps, **0.00 m** max sink, **0** off-road, **18** parking slots probed (`B13` 10, `C13` 8; **0** blocked, **0.00 m** max gap).
- void: **7,225 / 7,225** rays (`25 × 289`, `19 m` inset), **0** voids, **0** sinks; surface range **-0.38 to 97.42 m** (`A13`; `-0.38 m` `Tokyo city floor` / `-0.35 m` apron across backdrops, `0 m` asphalt on carriageways).
- placement & FR-003: **1,164 / 1,164** registered footprints, **19 / 19** corner aprons, **0** road/sector intrusions; **1,093 / 1,093** Z09-owned solids answer in-sector (**1,032** self, **61** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036 / 9,036** indexed (`8,754` self, `282` masked, `0` no answer), **214 / 214** declared colliders answering.
- sightline & visual: **2,435** road stations sampled within 300 m across Z09, **44 visible / 24 clear** across 11 sectors (`A13` 5v/4c, `B13` 4v/4c, `C13` 5v/2c, `D13` 7v/2c, `A14` 2v/2c, `B14` 2v/1c, `C14` 4v/2c, `D14` 4v/3c, `D15` 4v/3c, `E15` 3v/1c, `E16` 4v/0c; remaining 14 sectors `0/0`). Full visual review across `Z09/contact.jpg`, all 25 `views/zone/sheet.jpg` sheets, active street/top/overview stills, southwestern/southern boundary stills (`A16/edge-w`, `A17/edge-s`, `E17/edge-s`), and all 19 `sight-*.jpg` stills verifies continuous shopfronts, sealed `sealFrontages()` courtyard/alley walls behind setbacks, intact `-0.38 / -0.35 m` ground cover out to `x = -960` and `z = 1920`, and panoramic skyline continuity with zero sky-through-floor.
- regression & stitch: `REGRESSION_MODE=accept` appended all 25 Z09 rows additively (`1,551` inserted lines, `0` deletions across the 184 frozen entries in `accepted-baseline.json`); `REGRESSION_MODE=compare` -> **overall PASS** for **209 sectors** (`+0.0%` on Z09). `stitch-probe.cjs` measures **382 seams · 59,210 / 59,210 rays covered · 0 voids · 0 sinks** (`y −1.41..111.9 m`, adding 46 Z09-connected seams: 5 north `A12/A13`–`E12/E13`, 1 east `E13/F13`, and 40 internal Z09 seams = `7,130 / 7,130` covered, `0` voids, `0` sinks); stitched `stitch-top` **2,403 / 1,296,097**, `stitch-overview` **3,709 / 1,776,701**; `E14/F14`, `E15/F15`, `E16/F16`, and `E17/F17` east seams defer to `Z10`.
- performance: Survey max **505 calls / 460,063 tris** (`E14 street-back`) and **502,817 tris / 500 calls** (`A14 street-right`); batch max **418 calls / 427,279 tris** (`B13 street`) and **439,593 tris / 381 calls** (`E13 overview`); overall/sightline max **510 calls / 504,347 tris** (`B13 edge-s`). All views sit cleanly inside `900 / 750,000` (`over: []`) with `0` new draw buckets and `0%` regression drift.

## Z10 addendum (238 sectors — map complete)

Z10 (South central active belt: `I13`, `F14`–`I17`; 17 sectors: 12 active — `I13`, `I15`, `I16` `link`, `H14`, `I14` `port`/`bay`, and `F14`, `G14`, `G15`, `H15`, `H16`, `H17`, `I17` `tour` — plus 5 backdrop `F15`, `F16`, `G16`, `F17`, `G17`, 0 `water`-role sectors, no anchors) was taken to individual acceptance on `feat/tokyo-z10` at clean unified 221-sector Z05+Z09 baseline `33aac60` (`0` source changes). The integrated evidence at the complete 238-sector state:

- structure: **1,450** road station samples across the 12 active sectors (`0` in the 5 backdrops); **0** obstacle hits, **0** in-corridor barriers, **0** wheel-line gaps, **0** height mismatches, **0** terminal gates, **0** junction overlaps, **0.00 m** max sink, **0** off-road, **18** harbourside parking slots probed (`H14` 6, `I14` 12; **0** blocked, **0.00 m** max gap); **494** raised parapet barrier samples across 9 sweeps (`0` misses; `H16` elevated T-junction `road 6 × road 10` reports `3` and `4` gore openings at ramp merge with `0` misses and `0` intrusions).
- void: **4,913 / 4,913** rays (`17 × 289`, `19 m` inset), **0** voids, **0** sinks; surface range **-1.37 to 109.88 m** (`I17`); `I13`, `H14`, and `I14` cover Tokyo Bay basin water (`Tokyo Bay sheen`) at `-1.37 m` inside seawalls (`I13` 269, `H14` 16, `I14` 162 water cells), while backdrops sit cleanly on `-0.38 m` `Tokyo city floor` and `-0.35 m` apron.
- placement & FR-003: **1,164 / 1,164** registered footprints, **19 / 19** corner aprons, **0** road/sector intrusions; **451 / 451** Z10-owned solids answer in-sector (**451** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036 / 9,036** indexed (`8,754` self, `282` masked, `0` no answer), **214 / 214** declared colliders answering.
- sightline & visual: **3,813** road stations sampled within 300 m across Z10, **282 visible / 154 clear** across 12 sectors (`F14` 35v/31c, `G14` 31v/19c, `H14` 36v/1c, `I14` 36v/2c, `F15` 15v/15c, `H15` 33v/32c, `I15` 36v/33c, `I16` 23v/19c, `G17` 1v/1c, `I17` 1v/1c; `I13` 34v/0c, `H17` 1v/0c; remaining 5 sectors `0/0`). Full visual review across `Z10/contact.jpg`, all 17 `views/zone/sheet.jpg` sheets, active `top`/`overview`/`street` stills, southern boundary `views/edge-s.jpg` stills (`F17`–`I17`), and all 29 `views/sight-*.jpg` stills confirms unbroken viaduct parapets, clean elevated T-junction deck transitions (`H16`), watertight seawalls and bay crossings (`I13`/`H14`/`I14`), and unbroken `-0.38 m` floor/skyline continuity out to `z = 1920`.
- regression & stitch: `REGRESSION_MODE=accept` appended all 17 Z10 rows additively (`1,176` inserted lines, `1` trailing-comma line across 221 frozen entries in `accepted-baseline.json` -> **238 rows**); `REGRESSION_MODE=compare` -> **overall PASS** for **238 / 238 sectors** (`+0.0%` on all 17 Z10 entries). `stitch-probe.cjs` closes the entire `14 × 17` grid at **445 seams · 68,975 / 68,975 rays covered · 0 voids · 0 sinks** (`y −1.41..111.9 m`, adding 39 Z10-connected seams = `6,045/6,045` covered, `0` voids, `0` sinks, plus Z05↔Z08 `M06/M07` and `N06/N07`); stitched `stitch-top` **2,403 / 1,296,097**, `stitch-overview` **3,709 / 1,776,701** (`0` deferred seams remain anywhere on the map).
- performance: Max calls **559** (`G14 overview`, `509,959` tris), max triangles **581,983** (`I15 overview`, `530` calls), sightline/edge max **528 calls / 463,121 tris** (`G14 edge-s`). All stills sit cleanly inside `900 / 750,000` (`over: []`) with `0` new draw buckets and `0%` regression drift.
