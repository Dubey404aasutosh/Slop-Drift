# H13 — bay / port — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 473 stations probed on road 3 (Tokyo Bay Run, 177 in-sector), road 9 (District link, 160) and road 0 (Tokyo Midnight Circuit, 136), each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 20 same-height junction overlaps (11 on the Bay Run, 9 on the District link) are sampled at a 0.00 m height gap: they are shared corridor mouths where the link and the circuit merge, not steps or z-fighting. The only junction within 45 m is Circuit × Bay Run at (1383.03, 455.45), 62 m from the sector centre.
- 17 parking slots probed (9 points each, stations 3127–3863 m): **every one** seats with a 0.00 m ground gap — no apron artefact in this sector.
- Placement audit: `roadIntrusions 0`, `sectorIntrusions 0`, `cornerAprons 17/19` (map-wide; neither dropped apron is in H13), `physicalCount === solidCount === 8917`. Map-wide FR-003: 8,917/8,917 indexed solids answer inside their collision bucket, and all 214 props that declare `collides` own an answering solid. No skipped or malformed meshes; `node tests/tokyo.test.mjs`, `node tests/tokyo-sectors.test.mjs`, `node tests/tokyo-placement.test.mjs` and `npm run build` pass.

## 2 · Void

- 12 JPEGs reviewed (11 survey stills + the unlabelled plan-base plate): top/plan/clay/overview diagnostics, road stills at 3701 m (Bay Run), 389 m (District link) and 3250 m (Circuit), and four street panoramas.
- A 17 × 17 downward raycast grid over the sector interior (19 m inset, 289 points, x 1299…1581 / z 339…621, cast from y 300 against visible non-sky meshes) hit a solid surface at **every** point — 0 no-hit cells.
- Surface heights split cleanly: **157 cells on the bay** at y −1.37 (`Tokyo Bay sheen`, `#5d7f96` — the water plane 1.37 m below the quay), **40 on the road deck** at 0.00–0.03, **13 on pavement** at 0.16, **14 on the exposed base city floor** at −0.38 (`0x232830`), **51 on low instanced kerb/waterfront bands** at −0.35…0.12, and **14 on structures** from 0.76 m to 72.65 m (canopies and building roofs). Range −1.37…72.65 m. Nothing sits below the −1.5 m sink bar, so the bay reads as water, not a hole, and no cell falls through the world.
- The probe was corrected on 2026-12-02 to refresh the city-batch 650 m tile cull around the sector centre before casting (`Game.js` culls by camera position). The earlier run left H13's batch tiles hidden and answered every cell with the base floor or water; the "no void" result is unchanged, and the corrected run also proves the sector's own buildings and pavement are present above the deck.
- The Bay Run stays on continuous ground for its full in-sector length and both junction mouths are sealed; no driveable or visible void on any carriageway or on the quay.

## 3 · Visual quality

- The bay-front drive reads correctly: wet asphalt with a readable specular break-up, dual-yellow centreline and white lane dashes, kerbs and tactile paving, guardrails on the quay edge, and a lamp pool on the right-hand pavement. Neon frontage (Hoshino, Tsukikage, konbini interiors, blade signs and lit windows) sits at the kerb with no stretching or z-fighting.
- The view across the water carries the full downtown skyline with red aviation lights, a lit cargo/meet apron on the left and barges moored along the quay. `top`/`plan` show the water as one continuous mass with the quay edge intact; `clay` shows no missing or broken mesh under the bay.
- No structural placement error found: no tree, lamp, signal or bollard in a carriageway, no prop floating, no geometry crossing the road, and the two dropped corner aprons do not appear in this sector.
- Accepted polish candidates, deferred to the Phase 2 night-realism pass rather than fixed here: the bay is very dark with faint horizontal streaking; barges read as flat dark slabs at close range; the overview shows faint concentric sky arcs. None of these is a structural or void defect.

## 4 · Performance

Fixed-pose comparison, all twelve surveys on the post-placement build at identical settings (High, 1280×720, pixel ratio 1, night preset):

| Sector | top draws | top tris | overview draws | overview tris |
| --- | ---: | ---: | ---: | ---: |
| C10 | 547 | 465,826 | 475 | 449,802 |
| C11 | 660 | 557,240 | 585 | 497,334 |
| D11 | 503 | 476,420 | 486 | 443,138 |
| D12 | 397 | 376,908 | 525 | 479,540 |
| C12 | 440 | 487,388 | 558 | 493,130 |
| D10 | 383 | 408,066 | 515 | 475,786 |
| E10 | 377 | 373,714 | 443 | 429,758 |
| E12 | 321 | 318,080 | 376 | 402,910 |
| F12 | 259 | 298,868 | 422 | 467,830 |
| F13 | 449 | 378,204 | 498 | 485,998 |
| G13 | 472 | 394,148 | 604 | 550,098 |
| **H13** | **280** | **323,214** | **534** | **540,984** |

- H13 is the **lightest top pose of the twelve** (280 draws / 323,214 tris) and mid-pack in the overview (534 / 540,984), below the G13 and C11 peaks. Water replaces building mass across most of the sector, which is why the top pose is cheap while the overview still carries the skyline.
- Content: 2,275 instances / 144 solids (12 crossing) / 33 glows / 17 slots → 8 city tiles (7 shared) = 121 instanced meshes / 45,584 triangles. Shared road renderer: 444 meshes / 433,290 triangles — the same whole-map cost carried by every accepted sector.
- Per-view: `clay` 278 / 322,462, `plan` 280 / 323,214, Bay Run 568 / 549,750, District link 166 / 306,796, Circuit 477 / 377,860, street panoramas 166 / 304,934 → 544 / 548,520.
- No sector-specific optimisation was added or removed. No hotspot to fix; merging the shared road renderer remains a global job.

## Changes in this pass

- No H13-specific geometry change. The sector is accepted on the map-wide placement pass: the prop registry and its guards (street lamps, district infill, piers, kiosks, gantries, catenary poles, corner furniture), the measured corner-apron policy (17/19, bounded 1.6 m kerb lap), and the FR-003 collision contract (8,917 indexed solids, 214 declared-collidable props, all answering).
- Evidence produced: `node artifacts/tokyo/sector-survey.cjs H13`, `node artifacts/tokyo/solid-probe.cjs` (map-wide), `node artifacts/tokyo/void-probe.cjs H13` (289 rays, 0 voids, 0 sinks), `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (eleven accepted sectors, overall PASS).
- H13 is the twelfth accepted sector. It joins the stitched set for the Phase 4 global regression.
