# Tokyo — After Hours: quality-pass progress

Plain build-mode record. The `.swarm/` plan and settlements are historical: swarm was
removed globally, so this file is the source of truth for what has actually shipped.

## Where the code is

- Repo: `Slop-drift`, branch `feat/tokyo-quality-pass`
- Baseline (pre-pass): `b211ef1`, annotated tag `tokyo-pre-quality-pass`
- Remote: `fork` = https://github.com/RiyanRajak25/Slop-Drift
- Sector grid: 320 x 320 m, 14 x 17 = 238 sectors (`A01`..`N17`), 116 active,
  12 water, 110 backdrop; 45.592 km of road; 0 out-of-envelope samples.

## Accepted sectors (verdicts in `artifacts/tokyo/sectors/<ID>/verdict.md`)

C10, C11, D11, D12, C12, D10, D09, C09, C08, E09, E10, E12, F12, F13, G13, H13, F11, F10, G11, G12, H12, H11, E11, G10, G09, H10, F09, H09, H08, H07, I08, I09, I07, J07, K07, L07, J08, K08, L08, J09, K09, L09, J10, K10, L10, A01, B01, C01, D01, E01, A02, B02, C02, D02, E02, A03, B03, C03, D03, E03, A04, B04, C04, D04, E04, A05, B05, C05, D05, E05, A06, B06, C06, D06, E06, F01, G01, H01, I01, F02, G02, H02, I02, F03, G03, H03, I03, F04, G04, H04, I04, F05, G05, H05, I05, F06, G06, H06, I06, J01, K01, L01, J02, K02, L02, J03, K03, L03, J04, K04, L04, J05, K05, L05, J06, K06, L06, A07, B07, C07, D07, E07, F07, G07, A08, B08, D08, E08, F08, G08, A09, B09, A10, B10, A11, B11, A12, B12, I10, I11, I12, J11, K11, L11, J12, K12, L12, J13, K13, L13, J14, K14, L14, J15, K15, L15, J16, K16, L16, J17, K17, L17, M07, N07, M08, N08, M09, N09, M10, N10, M11, N11, M12, N12, M13, N13, M14, N14, M15, N15, M16, N16, M17, N17, A13, B13, C13, D13, E13, A14, B14, C14, D14, E14, A15, B15, C15, D15, E15, A16, B16, C16, D16, E16, A17, B17, C17, D17, E17, M01, N01, M02, N02, M03, N03, M04, N04, M05, N05, M06, N06, I13, F14, G14, H14, I14, F15, G15, H15, I15, F16, G16, H16, I16, F17, G17, H17, I17 - **238 / 238 sectors (116 active + 110 backdrop + 12 water; 0 remaining — full Tokyo: After Hours map complete; Z10 adds final 12 active `I13, F14, G14, H14, I14, G15, H15, I15, H16, I16, H17, I17` + 5 backdrop `F15, F16, G16, F17, G17`)**.

F11 joins the set as the north rim of the accepted F12 frontage: 11 stations on
the Grand Tokyo Tour (23.8 m in-sector), 0 obstacle hits, 0 barriers, 0 gaps,
0 height mismatches, 0.00 m sink, 0 off-road; 289/289 void rays hit (193 base
floor at -0.38 m, 93 pavement at -0.35 m, 3 built surfaces up to 64.77 m), 0
voids, 0 sinks; top 338 draws / 374,544 tris, overview 352 / 430,098. The base
floor behind the continuous shopfront line is the accepted backdrop treatment.

F10 joins the set at the Grand Tokyo Tour x District link crossing: 340
stations on two roads (175 tour, 165 link), 0 obstacle hits, 0 barriers,
0 wheel-line gaps, 0 height mismatches, 0.00 m sink, 0 off-road, 16 same-height
junction overlaps at the crossing and the two Midnight Circuit mouths;
289/289 void rays hit (12 base floor at -0.38 m, 178 coarse ground at -0.35 m,
23 asphalt at 0, 19 sidewalk at 0.16 m, built surfaces to 100.83 m), 0 voids,
0 sinks; top 472 / 431,588, overview 500 / 467,946. A new 33 m office block at
s 13352 closes the open west frontage north of the junction; the 5.5 m slot to
the 63 m tower is a sealed service alley. FR-003 probe 8,923/8,923 solids,
214/214 declared colliders, 0 no answer.

G11 joins the set as the Akihabara core block: 302 stations on two roads
(184 tour, 118 main), 0 obstacle hits, 0 barriers, 0 wheel-line gaps, 0 height
mismatches, 0.00 m sink, 0 off-road, 0 junction overlaps, 7 parking slots with
0 blocked; 289/289 void rays hit (2 base floor at -0.38 m, 209 coarse ground
at -0.35 m, 13 asphalt, 14 sidewalk, built surfaces to 93.54 m), 0 voids,
0 sinks; top 481 / 433,732, overview 466 / 496,770. The interior block behind
the continuous tour/main frontage is the accepted backdrop treatment; the
L-shaped mass is a solid backdrop roof, not a hole.

G12 joins the set as the short tour sector north of G11: 67 stations on the
Grand Tokyo Tour (135.99 m, s 13912.8-14045.4), 0 obstacle hits, 0 barriers,
0 wheel-line gaps, 0 height mismatches, 0.00 m sink, 0 off-road, 0 junction
overlaps, 0 parking slots; 289/289 void rays hit (138 base floor at -0.38 m,
129 coarse ground at -0.35 m, 5 asphalt, built surfaces to 93.77 m), 0 voids,
0 sinks; top 371 / 376,044, overview 469 / 522,296. The base-floor plain is
behind the continuous tour frontage; the only clear sightline is the elevated
overview, the same backdrop treatment accepted in F11.

H12 joins the set as the three-road port sector: 477 stations (177 tour, 158
circuit, 142 Bay Run), 0 obstacle hits, 0 barriers, 0 wheel-line gaps, 0 height
mismatches, 0.00 m sink, 0 off-road, 33 same-height mouth overlaps (9 tour at
the circuit merge, 24 Bay Run at its circuit mouth), 14 parking slots with 0
blocked; 289/289 void rays hit (42 bay-water cells at -1.37 m, 14 base floor at
-0.38 m, 118 coarse ground at -0.35 m, 34 asphalt, 22 sidewalk, built surfaces
to 101.41 m), 0 voids, 0 sinks; top 341 / 351,588, overview 544 / 540,864. The
waterfront guardrails, quay apron and neon canyon all read correctly; the 33
overlaps are visually seamless at the junction.

H11 joins the set as the Akihabara core canyon: 230 stations on the Tokyo
Midnight Circuit (462.01 m, s 2332.7-2791.4), 0 obstacle hits, 0 barriers, 0
wheel-line gaps, 0 height mismatches, 0.00 m sink, 0 off-road, 0 junction
overlaps, 14 parking slots with 0 blocked; 289/289 void rays hit (15 base floor
at -0.38 m, 193 coarse ground at -0.35 m, 7 asphalt, 10 sidewalk, built
surfaces to 107.84 m), 0 voids, 0 sinks; top 410 / 401,668, overview 487 /
490,646. The east coarse-ground apron sits behind the continuous street-level
frontage (F11/F12 backdrop treatment); the close-up plates show the ramen-shop
interior detail, and the dark rectangle is a solid backdrop roof, not a hole.

H13 joins the set after the 17x17 void grid: 473 stations, 0 obstacle hits,
0 barrier intrusions, 0 wheel-line gaps, 0 height mismatches, 0 off-road,
0.00 m sink, 17 parking slots at 0.00 m gap; 289/289 void rays hit (bay water
at -1.37 m, base floor -0.38 m, deck 0.00 m), 0 voids, 0 sinks; top 280 draws /
323,214 tris, overview 534 / 540,984.

E11 joins the set as the backdrop block between E10/E12 and D11/F11: no
carriageway in-sector (0 stations), 0 obstacle hits, 0 barriers, 0 wheel-line
gaps, 0 height mismatches, 0.00 m sink, 0 off-road, 0 parking slots; 289/289 void
rays hit (base floor -0.38 m, coarse ground -0.35 m), 0 voids, 0 sinks; top
259 draws / 330,212 tris, overview 359 / 388,290 — 62 instanced meshes / 25,366
triangles of its own. The eye-height sightline audit (272 stations within 300 m,
36-point floor grid) finds 19/36 points visible through narrow alley slots; 2 are
stopped by collision solids at wheel height and the rest read as a dark backlot
behind continuous frontage. Exposed floor behind frontage is the accepted
F11/F12/G11/G12/H11/H12 backdrop treatment, not a driveable void: no road enters
E11 and all six solids cross the boundary.

G10 joins the set as the Akihabara core superblock and the Electric Town
landmark: 350 stations on three roads (182 circuit, 162 District link, 6 tour),
0 obstacle hits, 0 barriers, 0 wheel-line gaps, 0 height mismatches, 0.00 m sink,
0 off-road, 5 same-height junction overlaps (1 link, 4 tour, all owned by road 0
at grade), 10 parking slots with 0 blocked; 289/289 void rays hit (built surfaces
to 108.86 m), 0 voids, 0 sinks; top 507 / 441,632, overview 643 / 508,570. The
original interior was a ~150 x 250 m bare-floor plain visible from the circuit;
`fillBackBlocks()` now builds 14 checked back blocks in four rows (22-88 m) plus
four service-alley clusters, with ground bands, roof plant, signs, entrance glows
and full colliders. The eye-height audit drops from 14 clear floor points to 1,
a 448 m ray from the still-unbuilt H09 that lands on the -0.35 m base apron
behind the District-link frontage (covered ground, not driveable; E11 backdrop
treatment; closes when H09 is built). FR-003
8,945/8,945 solids, 214/214 colliders, 0 no answer.

G09 joins the set as the Akihabara north core, the sector G10's superblock was
cut from: 545 stations on four roads (172 expressway, 162 District link, 158
tour, 53 circuit), 0 obstacle hits, 0 barriers, 0 wheel-line gaps, 0 height
mismatches, 0.00 m sink, 0 off-road, 0 junction overlaps (no junction in-sector),
4 parking slots with 0 blocked; 289/289 void rays hit (built surfaces to 111.3 m),
0 voids, 0 sinks; top 473 / 370,050, overview 500 / 451,776. The original
interior was the same failure as pre-fill G10 at larger scale: a ~150 x 250 m
bare-floor plain with scattered roofs. `fillBackBlocks()` now builds 18 checked
back blocks (6 on the north strip, 12 in the central block between the elevated
expressway and the tour) in stepped rows, 20-76 m, plus nine service-alley
clusters; the 12-lot central grid replaced an 8-lot table of which only 3 built.
Every lot was planned against the original city, then re-validated live with
`clearsRoads(h)`, `basinClear` and `backBlockClear`; 18/18 lots and 9/9 clusters
stand. The eye-height audit drops from 11 clear floor points to 3, all 29-30 m
rays through narrow service gaps in the circuit / District-link frontage onto
the covered -0.35 m backlot apron (E11 backdrop treatment; the gaps read as
alleys, not holes), with one point solid-blocked. The pocket at (1000, -670)
is a sealed backlot enclosed by
existing 27-64 m frontage, not a void. FR-003 8,981/8,981 solids, 214/214
colliders, 0 no answer. The fill costs +13 draws / +1.4% tris at top and
+15 / +1.1% at overview; G10, the only accepted neighbour, gains +0.4% / +1.5%
at top and +0.8% / +0.8% at overview with unchanged content.

H10 joins the set as the Akihabara east backdrop between G10 and H11: 0 roads
in-sector (the Midnight Circuit runs along the south edge), 0 road intrusions,
0 sector intrusions; 289/289 void rays hit (roofs to 93.29 m, base apron at
-0.38 m), 0 voids, 0 sinks; top 351 / 393,710, overview 462 / 440,280. The
original interior was a 320 x 320 m bare-floor plain behind a single frontage
row - a black rectangle from `overview`, not a sealed backdrop. A new
`fillLotGroup()` table builds 32 checked lots (30 in a 5 x 6 grid at
x 1286-1594, z -630-384, plus 2 south-east corner lots) in stepped rows,
22-88 m, with 4-12 m service alleys and 12 service-alley clusters. The table is
the `backdrop` variant of the G10/G09 back-block language: base band in the
facade skin, no per-lot blade signs/posters/masts/office frames, because the
shared G10/H10 180 m cell must stay inside the neighbour budget. 32/32 lots and
12/12 clusters build; the main grid's south face is at z -384, 26 m clear of the
frontage and 64 m clear of the circuit centreline, and the two south-east lots
sit east of the frontage, 13 m north of the H11 seam. Sightlines from 352 road
stations to the 36-point inset floor grid drop to 0 visible / 0 clear, so no
bare plain is visible from any road. FR-003 9,037/9,037 solids, 214/214 colliders, 0 no
answer. The fill costs +23 draws / +2.0% tris at top and +23 / +1.8% at
overview; G10 gains +4.7% / +3.3% at top and +2.2% / +1.4% at overview, H11
gains +2.4% / +1.7% and +2.9% / +1.0%, all inside the +/-5% gate with unchanged
content.

F09 joins the set as the Akihabara core interchange around the Midnight Circuit
hairpin and the elevated Metropolitan Expressway: 392 stations on two roads
(215 expressway, 177 circuit), 0 obstacle hits, 0 barriers, 0 wheel-line gaps,
0 height mismatches, 0.00 m sink, 0 off-road, 0 same-height junction overlaps,
10 parking slots with 0 blocked; 289/289 void rays hit (158 coarse ground at
-0.35 m, 2 base floor at -0.38 m, built surfaces to 109.4 m), 0 voids, 0 sinks;
top 447 / 395,896, overview 414 / 434,882. The sector carries the Electric Town
gateway gantry over the circuit at (951.85, -773.92) and the Minato overlook
photo-point on the elevated expressway at (787.95, -726.92, y 7.93); the
street-level frontage is continuous on both roads. The 16 clear sightline
points from 522 stations are 5 on the circuit's own junction apron, 10 on the
covered infield low ground inside the hairpin, and 1 in a north-side service
alley (visible past a low wall, distant skyline beyond); the infield is
enclosed by the hairpin and the expressway, covered
at -0.35 m, and reads as a dark sealed interior at night, not a bare plain. No
source change was needed; F09 was built in Phase 0 and passes as-is. FR-003
9,037/9,037 solids, 214/214 colliders, 0 no answer.

The eleven earlier sectors were re-surveyed after the corner-apron fix and pass
the regression gate: worst draw delta +2.5% (F13), all structure clean, content
drops covered by the two named disc removals. All 19 junction corners are paved
(17 discs, 2 clipped aprons).

Z02 (A01-E06, 30 sectors: 7 highway, 23 backdrop) joins as the northwest
backdrop belt. All 30 have current sector surveys, void grids, sightline audits,
map-wide FR-003 evidence and their own `verdict.md`. The zone measures 820
station samples with 0 obstacle hits, 0 barriers, 0 wheel-line gaps, 0 height
mismatches, 0 terminal gaps, 0 junction overlaps, 0.00 m sink and 0 off-road;
8,670/8,670 void rays hit the solid city plate (7,156 at -0.38 m, 1,514 at
-0.35 m), 0 voids, 0 sinks. The 1,500 sightline stations across 15 sectors
return 0 visible / 0 clear; the other 15 sectors have no station within 300 m.
Placement is 1,164/1,164 footprints, 9,036/9,036 solids, 19/19 corner aprons,
and FR-003 is 9,036/9,036 indexed with 214/214 colliders. The close tunnel
stills exposed three render defects, fixed at source: floating lamp spheres
(`9fc0b84`), a wall-joint slit on the C05 curve (`3727ff8`) and a portrait exit
sign floating off the lining (`cc22e54`). No collider changed. Regression
`compare` is overall PASS for 75 sectors; the stitch is 120 seams x
18,600/18,600 rays with 0 voids and 0 sinks. Heaviest Z02 views are D06 street
405 / 496,172 and D05 road-2-7656 400 / 521,666, inside the accepted band.

Z03 (F01-I06, 24 sectors: 11 active, 13 backdrop) and Z04 (J01-L06, 18 sectors:
4 active, 14 backdrop) join as the north-central active belt and northeast
backdrop belt. All 42 have current sector surveys, void grids, sightline audits,
map-wide FR-003 evidence and their own `verdict.md`. Z03 measures 1,479 station
samples, 6,936/6,936 void rays, 0 voids, 0 sinks, 399/399 owned solids; Z04
measures 514 station samples, 5,202/5,202 void rays, 0 voids, 0 sinks, 154/154
owned solids. The merged 117-sector regression `compare` is overall PASS. The
Z03 tunnel sectors F02/G02 were re-probed at `cc22e54` after the render-only
tunnel fixes: the flush luminaires and exit plates add 6 instances / 6 glows to
F02 and 4 / 4 to G02, and F02's sightline drops from 26v/25c to 25v/24c (one
ray now stops on a fitting); G02 stays 35v/28c. No collider or road geometry
changed. The 117-sector stitch is recorded in `stitch-probe.md`.

## Shipped in the placement-integrity pass

| commit | change |
|---|---|
| `c9b1daa` | `src/world/tokyoPlacement.js`: dependency-free prop registry + height-aware road-intrusion audit; `TokyoCity` registers 9 prop sites, exposes `auditPlacementIntrusions`/`roadIntrusions` |
| `e7dd315` | street-lamp clusters guarded as one prop |
| `53707fb` | `districtInfill` guarded against roads and the bay basin |
| `129c13f` | monorail piers (2.1 x 2.5, h 13.2) tested against every road at margin 0 and given collision only when kept; route lamps (0.2 x 0.2, h 6.4) tested with road 0 excepted. 3 of 16 piers drop, worst gap 2 consecutive = 108 m span; beam and train unchanged |
| `968834e` | kiosk stops keep a record when no station is clear: anchor record + beacon only, no kiosk/glow/solid; `city.skippedKiosks` |
| `e65c66a` | constructor ends with `this.quality`, `tokyoSolids = solid + parkSolids` and one `indexTokyoSolids()`; `sectorReport()` reports `physicalCount`, `solidCount`, `registeredCount`, `registeredPhysicalCount`, `skippedKiosks`. Landmark guards: sign posts (+/-4.2 m), bay gantries as one prop (+/-8.5 m, whole gantry dropped), catenary poles (side 8.1). Meet-car loop untouched — its 4 m margin point test is stronger than a footprint test |
| `34b38e7` | `tests/tokyo-placement.test.mjs` (registry, margin, height band, intruder catch/clear, fail-closed); survey writes a `placement` block; `npm test` includes the new file |
| `317fb22` | Street lamps test their own road too: two on the Grand Tokyo Tour switchback were over a lane and drop. `clearsDisc()` probes a circle instead of a box; corner aprons are built only when every road is at its kerb, except the pad's own junction pair whose lap is bounded at `KERB_RETURN = 1.6 m`. 17 of 19 aprons stay (measured 0.34-1.39 m); one in F13 (2.73 m) and one in G13 (3.21 m) are no longer built. Corner furniture declares `exceptRoadIds:[A,B]`, so the audit reaches 0 without a blanket allowance. Container gantry tests both post bases. Survey reports `cornerAprons`/`corners` and dumps apron centres; `apron-clearance.mjs` re-measures every lap |
| `382d01d` | Registry states collision: `collides` defaults false, set only at the three `block()` sites (utility poles, traffic signals, gateway posts); `registeredCollidableCount` in `sectorReport`. Solid probe proves bucket membership (8,917/8,917) and declared-collidable ownership (214/214, 0 failing); 277 masked solids are a depth-contest artefact. `regression.cjs` gains the `physicalCount === solidCount` invariant, the 5% content-drop rule with named removals, an FR-003 section and `REGRESSION_MODE=compare`; `void-probe.cjs` fires 17x17 rays at meshes only. H13 accepted as the twelfth sector |
| `c57d36f` | Corner discs that fail the kerb-return test are no longer dropped: 36 radial spokes are clipped to the largest legal radius (<= 3.6 m) and built as one star-shaped apron with a full 0.4 m skirt, so F13's 33-cell bare-floor notch closes to 129/129 hit rays (2 cells at -0.23 m, a 0.15 m service ledge above the base floor, not exposed floor); G13 stays 0 low. Ground contact is one thin OBB per spoke, not a 7.2 m square, so nothing lifts a car off the kerb; the fan geometry is disposed with the city. Corner and void probes refresh the 650 m tile cull before casting — the earlier F13/H13 runs measured a hidden tile group. Eleven-sector recheck PASS (worst draw delta +2.5% on F13, one fan mesh in the main and shadow passes); `cornerAprons` 19/19; FR-003 unchanged at 8,917/8,917 and 214/214 |
| `027c4bc` | Night realism: the eight painted facades use a luminance-keyed emissive copy instead of the whole albedo (smoothstep 0.20-0.58, office 0.24-0.62), billboards stay whole-poster, the concrete wall keeps its 0.30 lift. Night tiers office 1.05 / other 1.25 (day unchanged); Tokyo-only night exposure 0.66; anisotropy follows the quality preset. Fixed poses C11 .144 -> .136, F13 .168 -> .161, H13 .135 -> .137 mean luma with contrast up and 0 clipping on the street poses; counts unchanged. Eleven-sector recheck PASS |

### Corner apron follow-up

The `317fb22` drop left a 33-cell bare-floor notch at F13. Root cause of the
earlier "missing geometry" reading was a stale tile cull, not a hole: `Game.js`
culls 180 m tile groups beyond 650 m of the camera, and the raw probe loops were
casting at a hidden city. Scene-ray probes must now move the camera and call
`g.scenery.update(camera.position, 0)` before casting (`p.look` already does this
through `renderStill`). With the cull refreshed, F13 measured 129/129 rays hit, 0
below the -1.5 m sink bar, 2 cells at -0.23 m (a 0.15 m service ledge, not bare
floor), 94 pavement cells at 0.16 m; G13 0 low; the control unchanged. The apron
is one star mesh (36 spokes, 0.4 m skirt) plus one contact OBB per spoke, so the
whole fix costs one draw and 108 tris. Eye-level plates stand on the nearest
carriageway, along each corner's own diagonal.

### Night realism (Phase 2, `027c4bc`)

The eight painted facades no longer use their whole albedo as an emissive map.
A luminance-keyed copy is built when each albedo decodes (smoothstep 0.20-0.58;
office 0.24-0.62) and stored with the other textures, so brick, tile, awnings and
concrete stop emitting while windows, neon and signage keep their colour.
Billboards stay whole-poster emissive; the concrete wall keeps its faint 0.30
lift. Night tiers are office 1.05 / other 1.25 (day values unchanged), Tokyo
night exposure is 0.66 in `resolveAtmospherePreset` (the shared preset stays
0.62), and texture anisotropy follows the quality preset (1/4/8/8) instead of
hardcoded 4/8. Fixed poses: C11 .144 -> .136 mean luma and .116 -> .216 black,
F13 .168 -> .161, H13 .135 -> .137; contrast (std) rises on both street poses
and clipping stays at 0 there. Draw calls, triangles and shaders are unchanged;
the cost is eight 512^2 masks (~11 MB GPU with mips). Six puddle material
variants were measured and rejected: the film is present (780 instances) and
the night sky above the horizon is the limiting reflection, not the material.
Full evidence: `artifacts/tokyo/night-quality.md`.

### Measured no-op (do not "fix" again)

Parkade / meet cars: wheel centre `0.35`, wheel height `0.66` -> wheel bottom `+0.02 m`
proud of the deck; body bottom `-0.065 m`. Lowering the group makes the body worse
(`-0.085 m`). Threshold is `0.03 m`, so the current 0.02 m passes. Bays stay at
`side 6.6`: a 1.86 m car reaches 7.53 m inside the 8.1 m half-width.

## Known open items

1. **Bay gantry foot plates.** `TokyoCity` ~`:1605` puts the post at `up 4.55, h 6.5`
   (base `f.y + 1.3`) with a foot plate at `1.28..1.44`. No 1.3 m plinth exists at
   `side +/-8.5`, so this is a candidate floating prop. Verify visually, then either
   drop the post base to `f.y` or add a plinth.
2. **Two corner aprons, resolved by a clipped buildout (`c57d36f`).** The F13
   (2.73 m) and G13 (3.21 m) discs still exceed the 1.6 m kerb-return budget, so
   they are not restored. Instead each corner gets a star-shaped apron clipped to
   the largest legal radius (<= 3.6 m). Re-measured F13: 129/129 rays hit, 0 below
   the sink bar, 2 cells at -0.23 m (a 0.15 m service ledge, not bare floor); G13 0
   low; the control corner unchanged. The eye-level plates
   (`corner-f13-dropped-close.jpg`, `corner-g13-dropped-close.jpg`) show continuous
   paving. No bollards on the clipped aprons; the star edge follows the kerb.
3. **Six batch instances at `x = -984`**, 24 m west of the sector envelope. Decide:
   move inside, or declare global backdrop in the manifest.
4. **Tokyo Tower** is visible in the D10/E10/E12/F12 overview plates but has no
   in-sector landmark record, so landmark QA cannot see it.
5. **Blocked-stop beacon** floats at `point.y + 3.4` with no kiosk (by design). If a
   stop ever blocks, consider `blocked: true` and a ground-level marker.
6. **Profile mismatch.** `artifacts/tokyo/baseline-sectors.json` is Low / 942x504;
   per-sector `survey.json` is High / 1280x720. Do not compare them directly.
7. **Meet bay: resolved, no change.** The meet "cars" are parking *slots*; only four
   of the seven draw a car (density RNG), and each drawn car gets its own 1.48 m
   collider in `setParking`. One drawn car at `(930.5, 530.4)` sits 1.3 m inside the
   18.7 x 13.9 m workshop block, but `meet-look.jpg` shows that block's ground floor
   is an open, lit showroom with cars under the canopy — the whole-block collider is
   correct and the car is set dressing, not a clip. Slots the RNG leaves empty are
   not geometry. The 4 m point guard in the loop is unchanged.
8. **Old `streetLamps()` builds a collider but never registers it** (`:321` vs the
   registered boulevard lamps at `:820`). The road-intrusion audit therefore cannot
   see those lamps. The 1.05 m drive probe covers the driving envelope (0 hits), so
   the blind spot is measured; register them only if the audit must be exhaustive.

## How to verify

```
node tests/tokyo.test.mjs
node tests/tokyo-sectors.test.mjs
node tests/tokyo-placement.test.mjs
node tests/tokyo-zones.test.mjs
npm run build
node artifacts/tokyo/sector-survey.cjs <SECTOR>     # High 1280x720, self-contained
node artifacts/tokyo/apron-clearance.mjs <SECTOR>   # every apron's measured kerb lap
node artifacts/tokyo/solid-probe.cjs                # FR-003: index + query, map-wide
node artifacts/tokyo/void-probe.cjs <SECTOR>        # 17x17 downward rays, 19 m inset
node artifacts/tokyo/sector-sightline.cjs <SECTOR>  # road stations -> floor grid + edge stills
node artifacts/tokyo/zone-survey.cjs Z01            # one-boot zone batch (triage + contact sheet)
node artifacts/tokyo/regression.cjs                 # full: snapshot + re-survey + compare
REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs   # compare only, no render
REGRESSION_MODE=accept node artifacts/tokyo/regression.cjs    # add a newly accepted sector only
node artifacts/tokyo/stitch-probe.cjs                # every seam across the accepted union
node artifacts/tokyo/night-tune.cjs                 # Phase 2 night poses + pixel stats
```

The regression baseline lives at `artifacts/tokyo/regression/accepted-baseline.json`
and is written once from the accepted survey files; `compare` never re-derives it.
`accept` is additive only: it appends sectors the baseline does not yet cover and
leaves every frozen entry byte-identical. Draw counts are pose-bound, so the report
records the exact `top` and `overview` poses.

## Still to do

- Phase 1 is complete: forty-five sectors accepted (39 active + the E11, H10,
  L09, J10, K10 and L10 backdrops), all 19 junction corners paved, regression
  gate green, FR-003 and void evidence recorded.
- Phase 2 is complete (`027c4bc`): luminance-keyed facade emissive, night tiers,
  Tokyo-only exposure 0.66 and preset-driven anisotropy. Evidence in
  `night-quality.md`; the accepted-sector recheck is PASS with unchanged counts.
- Phase 3 is complete (F10, F11, G11, G12, H12 and H11 accepted): the near
  sector ring is fully verified.
- Phase 4 is complete: the 21-sector regression against `b211ef1` is PASS
  (`accepted-regression.md`), the 31-seam stitch probe is 4,805/4,805 covered
  with 0 voids and 0 sinks (`stitch-probe.md`), and the map-wide verify and
  FR-003 probes pass (8,981/8,981 solids, 214/214 colliders). E11 joined as a
  backdrop block with no source change; its four seams add 620 rays. G10 adds
  14 back blocks and two seams (`x@960 F10/G10`, `z@-320 G10/G11`). G09 adds
  18 back blocks, nine alley clusters and one seam (`z@-640 G09/G10`); its
  other edges face unbuilt F09/H09/G08. The only content drift is F11's
  +3 dressing instances / +1 door light from the F10 frontage fix shifting the
  shared seal-gap RNG; documented in the F11 verdict.
- H10 is accepted as the second backdrop fill: 32 back blocks, twelve alley
  clusters and two seams (`x@1280 G10/H10`, `z@-320 H10/H11`). The 22-sector
  regression is PASS with H10 at 351 / 393,710 top and 462 / 440,280 overview;
  the 33-seam stitch is 5,115/5,115 covered, 0 voids, 0 sinks; FR-003
  9,037/9,037 solids, 214/214 colliders. Its other edges face unbuilt H09/I10.
- F09 is accepted as the Akihabara core interchange (Electric Town gateway +
  Minato overlook): no source change, two seams (`z@-640 F09/F10`,
  `x@960 F09/G09`). The 23-sector regression is PASS with F09 at 447 / 395,896
  top and 414 / 434,882 overview; the 35-seam stitch is 5,425/5,425 covered,
  0 voids, 0 sinks; FR-003 9,037/9,037 solids, 214/214 colliders. Its other
  edges face unbuilt E09/F08.
- E09 is accepted as the Minato landmark ground (Tokyo Tower forecourt and the
  open night plaza): no source change, two seams (`x@640 E09/F09`,
  `z@-640 E09/E10`). 261 stations on three roads, 0 obstacle hits, 0 barriers,
  0 wheel-line gaps, 0 height mismatches, 0.00 m sink, 0 off-road, 10 slots
  with 0 blocked; 289/289 void rays hit (180 coarse ground at -0.35 m, 38 base
  floor at -0.38 m, built surfaces to 92.28 m), 0 voids, 0 sinks; top
  449 / 361,932, overview 448 / 371,528. The 25 clear sightline points from 430
  stations are all the designed tower forecourt/plaza seen down the open
  ground from the circuit approach and the underpass; the plaza is enclosed by
  kerbs, low walls and frontage, and the street corridors are dense and
  continuous. The 24-sector regression is PASS; the 37-seam stitch is
  5,735/5,735 covered, 0 voids, 0 sinks; FR-003 9,037/9,037 solids, 214/214
  colliders. Its other edges face unbuilt D09/E08.
- D09 is accepted as the western Minato landmark ground (Minato Tower and the
  Grand Tokyo Tour tunnel): no source change, two seams (`x@320 D09/E09`,
  `z@-640 D09/D10`). 309 stations on two roads, 0 obstacle hits, 0 barriers,
  0 wheel-line gaps, 0 height mismatches, 0.00 m sink, 0 off-road, 7 parking
  slots with 0 blocked; 7 benign same-height merge samples with the circuit
  (0.00 m mismatch), the accepted C11/C12/D11/F10/F13/G10/G13/H12/H13 class.
  289/289 void rays hit (218 coarse ground at -0.35 m, 8 base floor at
  -0.38 m, the cut-and-cover roof at 0.16 m, built surfaces to 76.34 m),
  0 voids, 0 sinks; top 319 / 310,028, overview 284 / 304,352. The 21 clear
  sightline points from 273 stations are the open tower forecourt and its
  road/tunnel corridor, covered and enclosed by kerbs, frontage and the
  tunnel roof; the lit bore, the Bayshore gantry and the dense street
  frontage carry the visual gate. The 25-sector regression is PASS; the
  39-seam stitch is 6,045/6,045 covered, 0 voids, 0 sinks; FR-003
  9,037/9,037 solids, 214/214 colliders. Its other edges face unbuilt C09/D08.
- C09 is accepted as the covered Grand Tokyo Tour bore and its Minato backlot:
  no source change, two seams (`x@0 C09/D09`, `z@-640 C09/C10`). 21 stations
  on the underground tour, 0 obstacle hits, 0 barriers, 0 wheel-line gaps,
  0 height mismatches, 0.00 m sink, 0 off-road, no slots; 289/289 void rays
  hit (104 coarse ground at -0.35 m, 184 base city floor at -0.38 m, the
  cut-and-cover roof at 2.72 m), 0 voids, 0 sinks; top 232 / 282,410,
  overview 112 / 238,694 (the lightest accepted sector). The 34 clear
  sightline points from 279 stations are the interior backlot behind the
  C08/C10/D09 frontage, the accepted E11/F11/F12/G11/G12/H11/H12 exposed-floor
  treatment, enclosed and non-driveable; the ceiling-lit tunnel bore, wall
  light band, rails and portal carry the visual gate. The 26-sector
  regression is PASS; the 41-seam stitch is 6,355/6,355 covered, 0 voids,
  0 sinks; FR-003 9,037/9,037 solids, 214/214 colliders. Its other edges face
  unbuilt B09/C08.
- C08 is accepted as the deep Grand Tokyo Tour bore and its surface backlot:
  no source change, one seam (`z@-960 C08/C09`). 160 stations on the
  underground tour (y -8.18 … -4.1), 0 obstacle hits, 0 barriers, 0 wheel-line
  gaps, 0 height mismatches, 0.00 m sink, 0 off-road, no slots; 289/289 void
  rays hit (202 coarse ground at -0.35 m, 76 base city floor at -0.38 m, 11
  cut-and-cover roof/portal cells at -0.03 … 2.0 m), 0 voids, 0 sinks;
  top 119 / 236,668, overview 59 / 194,784 (the lightest accepted sector).
  The 1 clear sightline from 142 stations is the surface plain seen from
  road 0 outside the sector, hidden behind the D09 frontage in the still; the
  4 blocked visible points are the tunnel roof. The ceiling-lit bore, wall
  light band, rails and portals carry the visual gate; the surface plain is
  the accepted E11/F11/F12/G11/G12/H11/H12/C09 exposed-floor backdrop, read
  as a dark band below the skyline from the parkade. The 27-sector regression
  is PASS; the 42-seam stitch is 6,510/6,510 covered, 0 voids, 0 sinks;
  FR-003 9,037/9,037 solids, 214/214 colliders. Its other edges face unbuilt
  B08/D08/C07.
- H09 is accepted as the elevated tour/expressway crossing over a dense block:
  no source change, two seams (`x@1280 G09/H09`, `z@-640 H09/H10`). 223
  stations on two roads (Grand Tokyo Tour at y 4.03 … 6.83, Metropolitan
  Expressway at y 17.20 … 18.07), 0 obstacle hits, 0 barriers, 0 wheel-line
  gaps, 0 height mismatches, 0.00 m sink, 0 off-road, no slots; 289/289 void
  rays hit (238 ground at -0.35 m, 19 tour deck at 4.05 … 6.65 m, 6
  expressway deck at 17.34 … 19.0 m, 26 roofs at 25.07 … 79.28 m), 0 voids,
  0 sinks; top 401 / 337,128, overview 445 / 402,164. The 7 clear sightline
  points from 347 stations are the open ground/street under and beyond the
  tour deck, seen from district-link road 8; the stills show the street
  canyon and deck underside, not a bare plain. The two decks, rails, gantries
  and the dense lit frontage carry the visual gate. The 28-sector regression
  is PASS; the 44-seam stitch is 6,820/6,820 covered, 0 voids, 0 sinks;
  FR-003 9,037/9,037 solids, 214/214 colliders. Its other edges face unbuilt
  H08/G08/I09.
- H08 is accepted as the elevated expressway/district-link corridor over a
  dense block: no source change, one seam (`z@-960 H08/H09`). 268 stations on
  two roads (District link at y 2.66 … 3.97, Metropolitan Expressway at
  y 18.09 … 19.00), 0 obstacle hits, 0 barriers, 0 wheel-line gaps, 0 height
  mismatches, 0.00 m sink, 0 off-road, no slots; 289/289 void rays hit (210
  ground at -0.35 m, 27 base floor at -0.38 m, 13 district-link deck at
  2.95 … 4.24 m, 11 expressway deck at 18.38 … 20.36 m, 28 roofs at
  25.52 … 94.61 m), 0 voids, 0 sinks; top 351 / 328,462, overview 369 /
  368,982. The 1 clear sightline from 440 stations is the open ground/skyline
  beside the expressway deck, seen from the deck station; the still shows the
  barrier and the lit city, not a bare plain. The two decks, rails, gantries
  and the dense lit frontage carry the visual gate; the large east-side
  warehouse roof is a solid built structure. The 29-sector regression is
  PASS; the 45-seam stitch is 6,975/6,975 covered, 0 voids, 0 sinks; FR-003
  9,037/9,037 solids, 214/214 colliders. Its other edges face unbuilt
  G08/I08/H07.
- H07 is accepted as the diagonal district-link climb to the tour deck over a
  dense frontage block: no source change, one seam (`z@-1280 H07/H08`). 320
  stations on two roads (District link at y 3.98 … 5.29, Grand Tokyo Tour at
  y 12.51 … 14.67), 0 obstacle hits, 0 barriers, 0 wheel-line gaps, 0 height
  mismatches, 0.00 m sink, 0 off-road, no slots; 289/289 void rays hit (203
  ground at -0.35 m, 18 base floor at -0.38 m, 14 district-link deck at
  4.06 … 5.23 m, 17 tour deck at 12.62 … 14.56 m, 37 roofs at 25.97 …
  98.39 m), 0 voids, 0 sinks; top 265 / 271,170, overview 283 / 292,482 (the
  lightest of the accepted tour/highway group). The sightline audit from 289
  stations finds 0 visible / 0 clear: continuous frontage encloses both decks.
  The 12 glows are deck/street lights; the signage towers and the lit
  `overview` skyline carry the visual gate. The 30-sector regression is PASS;
  the 46-seam stitch is 7,130/7,130 covered, 0 voids, 0 sinks; FR-003
  9,037/9,037 solids, 214/214 colliders. Its other edges face unbuilt
  G07/I07/H06.
- I08 is accepted as the expressway corridor at the east end of the block:
  no source change, one seam (`x@1600 H08/I08`). 172 stations on the
  Metropolitan Expressway (y 19.00 flat), 0 obstacle hits, 0 barriers, 0
  wheel-line gaps, 0 height mismatches, 0.00 m sink, 0 off-road, no slots;
  289/289 void rays hit (238 ground at -0.35 m, 7 base floor at -0.38 m, 3 low
  deck at 4.24 m, 20 expressway deck at 19.0 … 20.44 m, 21 roofs at 38.07 …
  100.28 m), 0 voids, 0 sinks; top 368 / 322,684, overview 408 / 380,638. The
  3 clear sightline points from 409 stations are the open road corridor and
  the seam ground seen along the deck; the stills show the canyon, parapet and
  lit skyline, not a bare plain. The frontage wall at deck height, the port
  roofs and the 7 glows carry the visual gate. The 31-sector regression is
  PASS; the 47-seam stitch is 7,285/7,285 covered, 0 voids, 0 sinks; FR-003
  9,037/9,037 solids, 214/214 colliders. Its other edges face unbuilt
  I07/J08/I09.
- I09 is accepted as the tour deck climbing through the east end of the dense
  block: no source change, two seams (`x@1600 H09/I09`, `z@-960 I08/I09`). 162
  stations on the Grand Tokyo Tour (y 6.87 … 10.88), 0 obstacle hits, 0
  barriers, 0 wheel-line gaps, 0 height mismatches, 0.00 m sink, 0 off-road,
  no slots; 289/289 void rays hit (234 ground at -0.35 m, 16 base floor at
  -0.38 m, 15 deck at 7.11 … 9.99 m, 3 crown at 10.21 … 10.67 m, 21 roofs at
  26.30 … 99.67 m), 0 voids, 0 sinks; top 273 / 269,102, overview 402 /
  381,874. The sightline audit from 219 stations finds 0 visible / 0 clear:
  continuous frontage encloses the deck. The deck canyon (road-6 and
  street-forward/back) is the densest frontage in the accepted set and carries
  the visual gate; the 8 glows are deck/street lights. The 32-sector
  regression is PASS; the 49-seam stitch is 7,595/7,595 covered, 0 voids,
  0 sinks; FR-003 9,037/9,037 solids, 214/214 colliders. Its other edges face
  unbuilt I10/J09.
- I07 is accepted as the tour deck along the northern edge of the block: no
  source change, two seams (`x@1600 H07/I07`, `z@-1280 I07/I08`). 158 stations
  on the Grand Tokyo Tour (y 14.70 … 16.85), 0 obstacle hits, 0 barriers, 0
  wheel-line gaps, 0 height mismatches, 0.00 m sink, 0 off-road, no slots;
  289/289 void rays hit (153 ground at -0.35 m, 102 Tokyo city floor at
  -0.38 m, 2 low deck at 4.24 m, 17 tour deck at 14.83 … 16.74 m, 15 roofs at
  33.90 … 108.58 m), 0 voids, 0 sinks; top 301 / 288,846, overview 298 /
  320,040. The 102 base-floor cells are one contiguous port apron behind the
  unbroken north frontage - the accepted outer-edge backdrop (H08/C08/C09
  precedent); the sightline audit from 326 stations finds 23 clear, all the
  apron seen from a taller J07 deck 233 m east, and 0 from any I07 station.
  Re-check when J07 is accepted. The deck canyon and 7 glows carry the visual
  gate. The 33-sector regression is PASS; the 51-seam stitch is 7,905/7,905
  covered, 0 voids, 0 sinks; FR-003 9,037/9,037 solids, 214/214 colliders. Its
  other edges face unbuilt I06 (backdrop) and J07.
- J07 is accepted as the northeast expressway/highway frontier after the
  hairpin repair: 14 m radius, 3.687 m bisector offset, exact 285.047 m dense
  length, 27.73 m self-clearance. 315 stations on two roads (277 tour, 38
  expressway), 0 obstacle hits, 0 barriers, 0 wheel-line gaps, 0 height
  mismatches, 0 junction overlaps, 0.00 m sink, 0 off-road, no slots;
  289/289 void rays hit (201 ground at -0.35 m, 30 base floor at -0.38 m,
  22 tour deck at 17.57-26.38 m, 3 shoulders/markings, roofs to 78.65 m),
  0 voids, 0 sinks; top 302 / 286,048, overview 334 / 345,570. The sightline
  audit from 299 stations finds 2 visible / 2 clear, both the port apron seen
  from the tour deck west of the hairpin, and 0 J07 interior targets; the
  continuous north frontage and subdivided parapet close the sector. FR-003
  9,036/9,036 solids, 8,754 self, 282 masked, 214/214 colliders; 1,164/1,164
  footprints and 19/19 aprons. The 34-sector regression is PASS; the 52-seam
  stitch is 8,060/8,060 covered, 0 voids, 0 sinks; stitched plates 2,403 /
  1,296,128 top and 3,744 / 1,806,600 overview. The provisional J07 baseline
  row was refreshed to the final hairpin build (documented in
  `baseline-provenance.md`); all other frozen rows are unchanged.
- Z01 is accepted as the first ten-zone batch: K07, L07, J08, K08, L08, J09,
  K09 (active) and L09, J10, K10, L10 (backdrops). All 11 passed their own
  sector survey, void probe (289/289 each), sightline and solid probe; the
  zone measures 1,194 station samples, 328 sector-owned solids, 0 structure /
  void / placement / FR-003 failures. The sightline clear points are the
  covered -0.35 m ground plane or the -0.38 m outer apron; the four backdrop
  members are the accepted `Tokyo city floor` edge treatment, and L10's
  0-station result is documented (nearest road 525 m, outside the 300 m
  sampling radius). The 45-sector regression is PASS; the 71-seam stitch is
  11,005/11,005 covered, 0 voids, 0 sinks; stitched plates 2,403 / 1,296,128
  top and 3,744 / 1,806,600 overview. Evidence in `zones/Z01/` (contact.jpg,
  rollup.md, acceptance.md) and each member's `verdict.md`. No `src/` change.
- Z03 and Z04 are accepted as the north-central active and northeast backdrop
  belts: 42 sectors, 1,479 + 514 station samples, 6,936 + 5,202 void rays,
  0 voids / 0 sinks, 399 + 154 owned solids. The merged 117-sector regression
  `compare` is overall PASS; the 117-sector stitch is 202 seams x
  31,310/31,310 covered, 0 voids, 0 sinks (plates unchanged at 2,403 /
  1,296,128 top and 3,742 / 1,805,928 overview, recorded in
  `stitch-probe.md`). F02/G02 were re-probed at `cc22e54` after the render-only
  tunnel fixes; no collider or road change.
- Z05 is accepted as the east waterfront approach: M01, N01, M02, N02, M03,
  N03, M04, N04, M05, N05, M06, N06 (7 active, 5 backdrop). 843 station
  samples, 424 barrier samples, 3,468/3,468 void rays, 0 voids / 0 sinks,
  254/254 owned solids, 1,227 sightline stations (3 visible / 2 clear).
  Merged onto the Z09 acceptance branch (`c099191`, 0 `src/` changes in
  `c62913b`) to form the unified 221-sector baseline before Z10 (`REGRESSION_MODE=compare`
  **overall PASS** for 221 sectors; unified stitch **406 seams · 62,930 / 62,930**
  covered, 0 voids / 0 sinks, including Z05↔Z08 boundary seams `M06/M07` and `N06/N07`).
- Z10 is accepted as the final zone (South central active belt): `I13`, `F14`–`I17`
  (12 active, 5 backdrop, 0 water). 1,450 station samples, 494 parapet barrier
  samples (0 misses), 18 harbourside parking slots (0 blocked, 0.00 m max gap),
  4,913/4,913 void rays, 0 voids / 0 sinks, 451/451 Z10 owned solids, 9,036/9,036
  map-wide solids, 3,813 sightline stations (282 visible / 154 clear). At clean
  unified 221-sector baseline `33aac60` (`0` `src/` edits), the full-map
  **238-sector** `REGRESSION_MODE=compare` run is **overall PASS** (`+0.0%` on Z10),
  and `stitch-probe.cjs` closes the entire `14 × 17` grid at **445 seams · 68,975/68,975
  covered · 0 voids · 0 sinks** (`y -1.41..111.9`).
- **Map complete: 238 / 238 sectors accepted (`0` remaining).**

## Ten acceptance zones (batching layer, not a runtime change)

The runtime grid stays at 320 m with all 238 sector IDs and the existing
budgets. `src/world/tokyoZones.js` groups the 204 sectors that were remaining
at the start of the zone pass into ten contiguous acceptance zones for
one-boot batch audits; a zone passes only when every member sector passes all
four gates with its own evidence. **Z01–Z10 are all accepted (238 accepted / 0 remain).**

| Zone | Rectangle | Remaining | Active | Water | Backdrop | Role |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| Z01 | J7-L10 | 0 | 0 | 0 | 0 | ACCEPTED 2026-12-04: 11 sectors, 71-seam stitch |
| Z02 | A1-E6 | 0 | 0 | 0 | 0 | ACCEPTED 2026-12-04: 30 sectors, 120-seam stitch |
| Z03 | F1-I6 | 0 | 0 | 0 | 0 | ACCEPTED 2026-12-04 (merged 2026-12-05): 24 sectors |
| Z04 | J1-L6 | 0 | 0 | 0 | 0 | ACCEPTED 2026-12-04 (merged 2026-12-05): 18 sectors |
| Z05 | M1-N6 | 0 | 0 | 0 | 0 | ACCEPTED 2026-12-05: 12 sectors, 22-seam stitch (merged into Z09/Z10 baseline) |
| Z06 | A7-G8 + A9-B12 | 0 | 0 | 0 | 0 | ACCEPTED 2026-12-05: 21 sectors |
| Z07 | I10-I12 + J11-L17 | 0 | 0 | 0 | 0 | ACCEPTED 2026-12-05: 24 sectors, 294-seam stitch |
| Z08 | M7-N17 | 0 | 0 | 0 | 0 | ACCEPTED 2026-12-05: 22 sectors, 336-seam stitch |
| Z09 | A13-E17 | 0 | 0 | 0 | 0 | ACCEPTED 2026-12-05: 25 sectors, 382-seam stitch |
| Z10 | F13-I17 | 0 | 0 | 0 | 0 | ACCEPTED 2026-12-05: 17 sectors, 445-seam full-map stitch |

The pilot was `Z01` (including the accepted J07 anchor): one browser boot,
three stills per sector, contact sheets, automated placement/void/FR-003/perf
gates, per-sector verdict drafts and a zone rollup. It is now accepted; its
`zones/Z01/acceptance.md` records the zone gate and links the 11 verdicts. No
zone may mark a sector accepted until its own `survey.json`, void grid,
sightline and solid probe are current. Z03+Z04 add 82 seams to the 120-seam
Z02 union (202 seams / 31,310 rays / 0 voids / 0 sinks at the 117-sector
state). Z06 adds 48 Z06-connected seams to reach **250 seams / 38,750 rays / 0 voids / 0 sinks** at the 138-sector state (`d332b69` on `feat/tokyo-z06`: render-only `RoadView` split-tile horizon cull resolving Z06 Gate 4 `A11`/`B11` triangle overflows with 0/117 regression impact). Z07 (24 sectors: `I10-I12`, `J11-L17`; 13 active, 11 backdrop, 0 water; `zones/Z07/acceptance.md`) adds 44 Z07-connected seams at clean base `87ceb7c` (`0` source edits, peak `680 / 644,978` on `J15 overview`, `779/779` Z07 FR-003 solids, `9,036/9,036` map-wide, 162-sector regression **PASS**) to reach **294 seams / 45,570 rays / 0 voids / 0 sinks**. Z08 (22 sectors: `M07-N17`; 1 active `M07`, 12 water `M11-N16`, 9 backdrop; `zones/Z08/acceptance.md`) adds 42 Z08-connected seams (`6,510/6,510` covered, `0` voids, `0` sinks) to reach **336 seams / 52,080 rays / 0 voids / 0 sinks** at the 184-sector state, with render-only open-bay `Tokyo city floor` cutout (`x >= 2880, z -320..1600`), extended `open` sea geometry (`x 2825..4525`) with world-space UVs in `TokyoCity.js`, `g.scenery.sea` added to `stitch-probe.cjs`, full re-probe of bay-adjacent `L11`-`L16` (`-0.0%` delta, `0` voids), peak `375 / 571,373` on `N17 overview`, `9,036/9,036` map-wide solids, and 184-sector regression **PASS**. Z09 (25 sectors: `A13-E17`; 9 active `A13-C14`, `E14`, `D15-E15`, 16 backdrop, 0 water; `zones/Z09/acceptance.md`) adds 46 Z09-connected seams (`5` north `A12/A13..E12/E13`, `1` east `E13/F13`, `40` internal = `7,130/7,130` covered, `0` voids, `0` sinks) at clean `feat/tokyo-z08` base `a296d65` (`0` source edits, `1,230` road stations, `18` parking slots, `7,225/7,225` void rays, `1,093/1,093` Z09 FR-003 solids, `9,036/9,036` map-wide solids, peak `510 / 504,347` on `B13 edge-s`, 209-sector regression **PASS**) to reach **382 seams / 59,210 rays / 0 voids / 0 sinks** (`E14/F14..E17/F17` east seams defer to Z10). Merging Z05 (`M01-N06`: 16 internal + 6 west seams + 2 Z05↔Z08 south seams `M06/M07` and `N06/N07`) brings the unified pre-Z10 accepted baseline to **221 sectors (Z01–Z09)** with **406 seams · 62,930 / 62,930 rays covered · 0 voids · 0 sinks**. Z10 (`I13`, `F14`–`I17`) adds the final 39 seams (`4` north Core, `1` west Core, `5` east Z07, `4` west Z09, `25` internal = `6,045/6,045` covered, `0` voids, `0` sinks) at `33aac60` (`0` source edits, peak `559 / 509,959` on `G14 overview` and `581,983 / 530` on `I15 overview`, `451/451` Z10 FR-003 solids, `9,036/9,036` map-wide, 238-sector regression **PASS**), closing the complete `14 × 17` Tokyo map at **238 / 238 accepted sectors (`0` remaining)** and **445 seams · 68,975 / 68,975 rays covered · 0 voids · 0 sinks**.

## Tunnel approaches and portals (2026-12-06)

Both expressway tunnels (`x` 5913-6183 and 8512-8974) and the Grand Tokyo Tour
tunnel (`x` 6115-6399 and 7655-8185) carried cars under the city plate, but the
descent was capped by the plate itself. The city base floor sits at
`CITY_PLATE = -0.38` while the bore ceiling stayed at `TUNNEL_ROOF = 6.405`
above the deck, so between the plate crossing and roof clearance the tube
poked through the plate (a black mound over the road) and, where the plate won,
the road surface and the car sank below it: the "submerge then pop" seen at
both mouths. Artifact, not collision: the road profile and `circuit` are
unchanged, only the render was wrong.

The fix is render-only and lives entirely in `src/render/TokyoCity.js`:

- `tunnelInfo()` returns each portal's deck height `f.y` and a `face`, plus
  the open-cut spans, so both ends are driven independently.
- `buildGround()` cuts the plate along each approach as a ribbon sampled every
  **12 m** (was 3 m). The retaining-wall chords are 9 m and the sharpest
  approach curve is R 311 m (0.06 m sagitta), so the 0.7 m wall swallows the
  cut rim; the plate is one global mesh, and a finer rim would inflate the
  top-view triangle count of every sector. Rays at `s` 6000/8565/8700/8900/
  6300/7700/8000 return `base: []` with first hit `y = -14`, so the plate is
  genuinely open over the cuts (`baseTris` 585).
- `buildStreets()` splits each tunnel into a covered bore, kept only where the
  ceiling is below the plate, and an open cut: hoarding walls both sides down
  to grade, road ribbon, shoulders and verge from `RoadView` covering the
  trench floor. Deep stations keep the wall-bracket lamps at the 54 m rhythm;
  shallow cuts mount the same fixtures on the parapet/coping so their pools
  stay over the road instead of falling below `y = -1.8`.
- `buildTunnelPortals()` puts a headwall at all four mouths: piers, lintel,
  cornice, hazard band from `portalHazardTexture()`, district name sign and a
  lit collar. Opening half-width is `roadWidth + 1.27` while the bore walls
  sit at `roadWidth + 1.6`, so the small cut-to-bore step hides behind the
  piers; the lintel bottom is at `openTop` and covers the roof edge.

Re-probed with the portal harness at `x-entry-face`, `x-fwd-5950/6050/6120`,
`x-exit-8565`, `x-rev-8600/8880/8450`, `t-entry-face`, `t-fwd-6230/6300/6370`,
`t-exit-face` and `t-rev-7950/8150`: no submerge, no pop, car and road stay on
the surface, and `t-cut-top`/`x-cut-top` show the parapet lamps and pools.

Gate: every sector re-rendered against the frozen baseline, verdict taken with
`REGRESSION_MODE=compare` (data from the full re-survey) -- **Overall PASS,
238/238**, FR-003 PASS (`9,036/9,036` solids indexed, bucketed and answering).
Only the intended deltas move: `A01 overview 7,164 -> 7,411` (**+3.4%**, from
the shared plate's hole triangulation, +262 triangles on that one mesh, inside
the +5% ceiling), `C08` glows `5 -> 17`, `D09` glows `48 -> 54`, instances up
in the cut sectors and no glows dropped anywhere. No threshold, ceiling or
baseline value was touched and `accepted-baseline.json` is unchanged.

The temporary probe harnesses used here (`_probe_*.mjs`, `_probe_rays.cjs`,
`portal-capture.cjs`, `artifacts/tokyo/_probe/`) were deleted before the
commit; the accepted evidence is the usual `sectors/*/survey.json|md` + stills.
