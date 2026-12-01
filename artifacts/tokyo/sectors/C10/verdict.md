# C10 — Midnight Parkade (north cell) / parkade — acceptance

Verdict: **pass** (2026-12-01, High, 1280×720).

## 1 · Structure, physics, collision

- 286 stations probed on road 4 across its nine in-sector spans, each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 centreline height mismatches · 0 junction overlaps · 0.00 m max sink · 0 off-road.
- The only dead end in C10 is the top of the helix (s 2262.2, P8, y 33.6). The full carriageway was probed separately: **5/5 laterals blocked** by the 18 m end wall at x −219.88, z −340.98, with 1.5 m probe depth. Sealed.
- 126 raised stations: asphalt edge **8.10 m**; barrier collider at **9.30–9.55 m**, parapet inset 1.185 m → inner face 9.285 m; **0 openings, 0 gaps**.
- 25 parking slots probed at 9 points each: **0 blocked, 0 ground gaps**; slots span 96.6–2249.4 m along the deck.
- No junction overlaps: C10 contains only the enclosed helix and no street meets it inside the cell.
- After the terminal-end probe was added to the harness, the accepted C11 sector was re-run and remains clean: 1,295 stations, 0 obstacle / barrier / wheel-line defects, 86 slots, and its 18 m start wall hit at 5/5 laterals.

## 2 · Void

- `top`, `plan`, `clay` and `overview` checked against the 320 m sector box.
- The large dark rectangle in `top` (x −240…0, reaching north of z −480) is a **solid backdrop roof**. The `clay` pass renders the same footprint as a raised grey mass, not a hole. No visible or driveable void inside C10.
- Road 4 is the only playable surface, and it is fully enclosed: every deck has the concrete parapet on both sides, the top of the helix is sealed by the end wall, and the ramp mouth into C11 is the sole opening.
- The unlit forecourt north of the garage is continuous backdrop floor, not a hole; it is dark only because it is outside the lit playable route, and no road reaches it.

## 3 · Visual quality

- 26 JPEGs (25 captures + the plan plate) reviewed: 9 parkade decks, 2 cross-deck views, the ramp gate, the sealed end wall, 8 road-level stills, and `top` / `plan` / `clay` / `overview`.
- The terminal still shows the top deck closed by a clean concrete wall with five orange plaques and the city skyline beyond; no gap at either parapet.
- Segmented exterior parapets, fire-alarm plaques, pillar lights and stepped ramp walls read as intentional parkade dressing at 2× crop. No z-fighting, floating props, stretched textures or seam gaps.
- Deck concrete is flat-tinted shared material. Deliberate deferral to the global material pass so both halves of the parkade (C10/C11) stay consistent; adding a mapped material here would add draw calls to a secondary space.
- Parking bay paint stays inside the deck; no black or bright lane-marking artifacts.

## 4 · Performance

Identical fixed survey poses (same harness, same quality):

| View | C10 | C11 (accepted) |
| --- | --- | --- |
| top | 547 / 465,950 | 658 / 557,596 |
| overview | 475 / 449,914 | 584 / 497,610 |

- C10 content: 1,471 instances / 24 solids (14 crossing) / 13 glows / 25 slots → 22 city tiles (20 shared) = 255 instanced meshes / 120,130 tris.
- Road meshes intersecting the sector: 444 / 433,290 tris — 78% of all road + tile triangles in the cell. The rest is 120k triangles of instanced city detail.
- No sector-specific optimisation is warranted. C10 is cheaper than the accepted C11 at both fixed poses, has no street network of its own, and most of its cost is the shared parkade ribbon plus 20 shared tiles. Re-batching the road renderer is a global pass, not a C10 change.
- No game or render code was changed for C10 in this pass; it is verified against the C11 fixes without altering content.

## Changes in this pass

- No game or render code changed for C10; the verified build carries the C11 fixes:
  - `src/world/World.js` — barrier collider honours `railInset`.
  - `src/world/Tokyo.js` — `garage.railInset = 1.185`.
  - `src/render/RoadView.js` — no generic rail on road 4.
  - `src/render/TokyoCity.js` — parking slots stay 6 m inside the deck ends.
  - `tests/tokyo.test.mjs` — parapet collider regression.
- `artifacts/tokyo/sector-survey.cjs` — terminal-end probe + still (5 laterals, 1.5 m deep) and junction-end skip for open roads.
- Harness run: `node artifacts/tokyo/sector-survey.cjs C10` → 25 stills + `survey.json` + `survey.md` (generated 2026-12-01T16:43:31Z).
