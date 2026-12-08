# J07 - expressway / highway - acceptance

Verdict: **pass** (2026-12-03, High, 1280x720).

## 1 - Structure, physics, collision

- 2 roads / **315 stations in-sector**: Grand Tokyo Tour (277 stations, elevated
  y 17.1-26.4) and Metropolitan Expressway (38 stations): **0 obstacle hits -
  0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the
  sweep - 0 centreline height mismatches - 0 same-height junction overlaps -
  0.00 m max sink - 0 off-road samples**.
- Barrier edges: road 6, 139 raised stations, asphalt edge 8 m, shoulder rail
  9.05-9.30 m, 0 entrance openings, 0 gaps; road 2, 19 raised stations,
  asphalt edge 8.5 m, shoulder rail 9.55 m, 0 openings, 0 gaps.
- The hairpin at the east end is the repaired geometry: 14 m radius, 3.687 m
  bisector offset, exact 285.047 m dense length and 27.73 m self-clearance.
  The length-preserving cap joins cleanly; no cusp, no kinked rail and no
  overlap with the return leg. No parking slots in-sector and no terminal road
  ends.
- Placement audit: **1,164/1,164** registered footprints physically present,
  **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks;
  **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **9,036/9,036** indexed solids present in their collision
  bucket, 8,754 answer as themselves, 282 masked by a neighbour at the same
  depth, **0 no answer**; **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300):
  **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range
  **-0.38 to 78.65 m**.
- 30 cells answer on the -0.38 m **Tokyo city floor** (the port apron behind
  the north frontage), 201 on the -0.35 m ground plane, 22 on the elevated
  tour deck at 17.57-26.38 m, 3 on shoulders/markings, and the remainder on
  building roofs and deck structures up to 78.65 m. No missing ground tile,
  no z-fighting and no visible hole in the 11 survey stills, the 2 sight
  stills or the 4 edge stills.
- The 30 base-floor cells form one contiguous apron at the map's north edge,
  the same designed `Tokyo city floor` (#232830) backdrop accepted for
  I07/H08/C08/C09. It is solid at -0.38 m, not a driveable or visible void.

## 3 - Visual quality

- 11 survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`,
  `road-6-10334`, `road-6-10879`, `road-2-1708`,
  `street-forward/back/left/right`) plus `views/edge-n/s/e/w.jpg` and
  `views/sight-1/2.jpg` reviewed.
- `top`/`plan` show the repaired hairpin looping over the diagonal Grand Tokyo
  Tour, the expressway crossing at grade and the port apron behind the north
  frontage. `overview` reads the apron as a dark plane in front of the far-shore
  skyline - a deliberate edge-of-map backdrop, not a hole.
- `road-6-10334` and `street-forward` show continuous parapets on both deck
  edges, clean matte asphalt, lane markings and expansion joints, dense lit
  frontage and signage on both sides. The 7-8 parapet pieces per 9 m span have
  the +0.15 m overlap, so the inner/outer chord break is not visible; the rail
  line stays continuous through the hairpin and the junction.
- No clipping, floating prop, prop in a carriageway, or building intersecting
  the deck. The 13 glows are deck/street lights; no missing or floating
  fixture.
- Sightline audit from **299 road stations** (range 0-299.6 m) to the 36-point,
  24 m-inset floor grid finds **2 visible / 2 clear** - both the port apron,
  from tour stations at (2147.96, 23.79, -1454.79) and
  (2141.69, 24.00, -1442.08) looking west. **No J07-owned interior target is
  seen**; the continuous north frontage and parapet close the sector. The two
  apron hits are the same accepted outer-edge backdrop recorded in I07.

## 4 - Performance

Fixed-pose comparison against the accepted neighbours at identical survey
settings:

| View | J07 | baseline | delta |
| --- | --- | --- | --- |
| top | **302 / 286,048** | 308 / 286,552 | -1.9% / -0.2% |
| overview | **334 / 345,570** | 339 / 345,952 | -1.5% / -0.1% |
| street-right | **567 / 525,714** | 562 / 521,976 | +0.9% / +0.7% |

- J07's own stills: top 302 / 286,048, clay 300 / 285,296, plan 302 / 286,048,
  overview 334 / 345,570, road-6 304 / 280,850 and 304 / 290,788,
  road-2 241 / 274,086, street 127-567 / 261,296-525,714. The counts sit
  inside the accepted tour/highway band; the sector adds no new draw bucket.
- Regression: the **34-sector** `REGRESSION_MODE=compare` run is **overall
  PASS** (top/overview within +/-5%, structure, content, collision). The only
  red row before the lens pin was C12, and that was a harness artifact: the
  accepted baselines were captured at the 44-degree cinematic lens while the
  survey had started inheriting the 62-degree gameplay lens. `tests/autopilot.js`
  now pins `SURVEY_FOV = 44`; gameplay FOV is unchanged.
- Stitch: the 34-sector probe measures **52 seams x 8,060/8,060 rays covered x
  0 voids x 0 sinks** (y -1.37 to 111.63). The new seam is `x@1920 I07/J07`
  (155/155, y -0.38 to 86.00). Stitched plates are **2,403 / 1,296,128**
  (top) and **3,744 / 1,806,600** (overview).
- No sector-specific optimisation was added or removed; the shared tile cull,
  instancing and three-light glow pool are unchanged.

## Changes in this pass

- `src/world/Tokyo.js`: length-preserving hairpin cap at the east end of the
  Grand Tokyo Tour (14 m radius, 3.687 m bisector offset, 285.047 m dense
  length, 27.73 m self-clearance).
- `src/render/TokyoCity.js`: parapet subdivision at ~1.2 m centreline spacing
  (inner 5 m / outer 23 m offset chord, 7-8 pieces per 9 m span, +0.15 m
  overlap), removing the visible chord break without changing the barrier
  collision line.
- `tests/autopilot.js`: survey stills pinned to `SURVEY_FOV = 44`, the lens the
  accepted baselines were captured with.
- Harness: `node artifacts/tokyo/sector-survey.cjs J07` -> 11 stills +
  `survey.json`/`survey.md`; `void-probe.cjs J07` -> 289/289, 0 voids,
  0 sinks; `sector-sightline.cjs J07` -> 299 stations / 36 targets / 2 visible
  / 2 clear, `views/sightline.json` + 2 sight + 4 edge stills;
  `solid-probe.cjs` -> 9,036/9,036 and 214/214.
- Regression: the provisional J07 baseline row was refreshed from the final
  hairpin build (1,373 instances / 88 solids / 13 glows, 1,164 registered
  footprints, 9,036 indexed solids, 19 corner aprons, overview 334 / 345,570).
  Only the J07 key changed; every other frozen entry is byte-identical.
  Documented in `artifacts/tokyo/baseline-provenance.md`.
- Stitch: the 34-sector probe adds the `x@1920 I07/J07` seam and refreshes the
  stitched plates.
