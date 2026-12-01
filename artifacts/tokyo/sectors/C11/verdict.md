# C11 — Shibuya / core — acceptance

Verdict: **pass** (2026-12-01, High, 1280×720).

## 1 · Structure, physics, collision

- 1,295 stations probed on 5 roads, each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 centreline height mismatches · 0.00 m max sink.
- 3 terminal-gate hits in the station sweep plus a dedicated end probe: the deliberate 18 m deck-end barrier at the parkade loop start (`x −242.77, z −238.1`) is blocked at **5/5** laterals across the full carriageway, including both wheel lines. Sealed.
- 29 same-height junction overlaps, all benign (another road owns the same ground height).
- 86 parking slots probed (9 points each), 0 blocked, 0 ground gaps.
- Parkade deck: 370 raised stations, continuous barrier at **9.30–9.55 m** lateral on an 8.10 m asphalt edge; parapet inner face at 9.285 m — collider and visible wall now agree. 0 gaps.
- Regression test: `tests/tokyo.test.mjs` asserts `railInset`, a hit at the parapet and no hit at the asphalt edge.

## 2 · Void

- `top`, `plan`, `clay` and `overview` reviewed against the sector bounds.
- The dark rectangles and wedges in `top` are **solid backdrop roofs with a near-black material**, and they sit outside the sector box in the surrounding backdrop shell. The clay pass renders the same footprints as solid grey, confirming there is no hole under them. Not voids, not missing floor.
- No driveable or visible void inside the sector; city floor is continuous under every block and the parkade deck is fully enclosed by its parapet except at the ramp mouth.

## 3 · Visual quality

- 38 JPEGs (37 captures + the unlabelled plan plate) reviewed: scramble from 5 on-road angles, 4 street panoramas, 9 parkade decks with 2 cross-deck views, the ramp gate, the sealed loop-start wall, road-level stills, and the top/plan/clay/overview diagnostics.
- Neon shopfronts, wet asphalt, mixed facade kit, lit interiors, crosswalk/scramble paint and street furniture all read at street level; no stretching, z-fighting or floating props found.
- The round landmark's red crown is emissive and reads as a thin lit rim from every playable height; it only becomes a disc in the aerial survey. Kept as intended.
- Parkade walls are flat-tinted concrete (shared `concrete` material). Deliberate: adding a mapped material here would add draw calls for a secondary space and change the global concrete look mid-pass; deferred to the global material pass.

## 4 · Performance

Fixed-pose comparison against the Phase 0 baseline:

| View | Baseline calls / tris | Now | Delta |
| --- | --- | --- | --- |
| top | 660 / 584,348 | 658 / 557,596 | −2 / −26,752 |
| overview | 586 / 524,362 | 584 / 497,610 | −2 / −26,752 |
| shibuya-crossing | 763 / 624,062 | 761 / 597,310 | −2 / −26,752 |
| street-right | 641 / 642,832 | 638 / 608,152 | −3 / −34,680 |

The consistent −26,752 triangles / −2 calls is the duplicate parkade guardrail removed by the fix: it was one oversized mesh whose bounding sphere kept it in every frame, even when the parkade was behind the camera. No geometry was added in this pass.

C11 content cost: 7,694 instances / 282 solids / 122 glows → 24 city tiles (19 shared) = 298 instanced meshes / 142,460 tris. Remaining draw-call cost is the shared RoadView renderer (445 road meshes intersect the sector); a whole-map merge belongs to the global optimisation pass, not a single sector.

## Changes in this pass

- `src/world/World.js` — `collideBarrier()` honours a per-road `railInset`.
- `src/world/Tokyo.js` — parkade `garage.railInset = 1.185` (parapet face).
- `src/render/RoadView.js` — skip the generic metal rail on road 4; the concrete parapet is the real edge.
- `src/render/TokyoCity.js` — parking slots must keep their footprint 6 m inside the deck ends.
- `tests/tokyo.test.mjs` — parapet collider regression.
- `artifacts/tokyo/sector-survey.cjs` — corridor-barrier probe, wheel-line ground probe, terminal-end probe and still, on-road scramble cameras, parkade-gate still, fixed labelled-plan plate decode.

Harness run: `node artifacts/tokyo/sector-survey.cjs C11` → 37 stills + `survey.json` + `survey.md` (re-run after the terminal-end probe was added; all structural totals unchanged).
