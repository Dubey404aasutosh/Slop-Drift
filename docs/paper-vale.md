# Paper Vale: brief

A ninth map. The road, physics, cars, modes, HUD and progression are exactly the game's own; only the world around the
road is new. It is a storybook countryside made the way a pop-up book is made: printed card pieces with thin cut edges,
standing up from a printed paper ground on hinges, lit by one warm low sun with soft shadows tinted by the world.

The craft comes from the papercraft skill (github.com/xikhar/papercraft, MIT). Its plumbing (paper material, cards with
thickness, layered prints, cross and box folds, springs) is vendored unchanged in `src/vendor/papercraft/`; the pieces,
palette and layout below are this map's own.

## What does not change

- `src/vehicle/` and the player's car: the same models, physics, tyres, drift scoring and damage.
- Race rules, ghosts, traffic, leaderboards and the career all work as on every other map.
- The chase, far, hood and cockpit cameras are unchanged.

## World

| | |
| --- | --- |
| Map id | `paper` |
| Label | Paper Vale |
| Lap | About 2.5 km, closed, rolling: a village straight, a mill bend, orchard esses, a climb to a windmill hairpin, a sheep-pasture crest and a long descent past a pond back into the village |
| Grades | Gentle (under 7 %); about 35 m from the pond up to the windmill. The ground stays mostly flat, as the style asks: height reads from layered card hills, not sculpted terrain |
| Unlock | Level 1, free (like Sakura Touge) |
| Time of day | Fixed to a warm late-afternoon light |

## Paper spec

```text
STOCK      matte cardstock, quiet fibre; ground is one big printed sheet
PALETTE    ground light #d9d3a4, ground dark #b9b682 (pale, muted: the pieces carry the colour)
           lead family (foliage)  sage #8fa35a, moss #5d7a3c, olive #46602f
           warm family            ochre #d99a3e, rust #c4622d
           roofs / accents        brick #b4483a, cream #f1e4c4, sky-blue shutters #6f9cb8
           ink #3a291c, shadow tint (leak) #8a6a3a, haze #f3e2c2
LIGHT      key warm #ffd9a8 from the west-south-west, about 35 deg up; soft fill; shadows leak warm amber, never grey
ROAD       printed onto the sheet: a grey-kraft card strip with cream dashed centre line and cream edge lines
PIECES     folk broadleaf trees (crossed cards, 3 colourways), tiered pines (crossed), banded hedge bushes (fan pairs),
           faceted rocks, picket fences, cottages (box folds with printed roofs and lit windows), a windmill
           (box-fold tower + turning card sails), sheep, haystacks, mushrooms, a start/finish banner,
           far backdrop: 3-4 rings of layered hill sails stepping in value, and card clouds
DENSITY    dense, chunky groups of 4-8 different pieces beside the road; at most ~3 identical props side by side
MOTION     pieces start folded flat on the page and spring up on their hinge (8-15 % overshoot, settle in ~1 s) when
           the car first comes within ~170 m; they stay up. Windmill sails turn slowly
LENS       normal chase cameras unchanged; an extra Diorama Cam looks down from high with a long lens
```

## Files

- `src/world/Paper.js`: the lap program and the terrain.
- `src/render/PaperScene.js`: every paper piece, instanced, with the pop-up.
- `src/render/paperPrints.js`: this map's piece outlines and prints.
- `src/vendor/papercraft/`: the vendored kit (MIT, licence kept).
- Small hooks in `maps.js`, `World.js`, `Game.js`, `config.js`, `catalog.js`, `Atmosphere.js`, `RoadView.js`,
  `terrainMaterial.js`, `TerrainView.js`, `CameraRig.js`.
