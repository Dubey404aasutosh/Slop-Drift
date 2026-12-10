# PaperRazzi: brief

This map was called Paper Vale until v3; it is now **PaperRazzi**, the map new players start on. The internal
map id stays `paper` (saves, track keys such as `paper.sprint`, medal records and server route gates use it), and
code comments may still say Paper Vale.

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
| Label | PaperRazzi (was Paper Vale) |
| Lap | About 2.5 km, closed, rolling: a village straight, a mill bend, orchard esses, a climb to a windmill hairpin, a sheep-pasture crest and a long descent past a pond back into the village |
| Grades | Gentle (under 7 %); about 35 m from the pond up to the windmill. The ground stays mostly flat, as the style asks: height reads from layered card hills, not sculpted terrain |
| Unlock | Level 1, free (like Sakura Touge) |
| Time of day | The player's pick: Day, Dusk or Night (v2), switchable while driving (v3) |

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

## v2: three looks, a richer vale, and a performance budget

- **Time of day.** Paper Vale follows the player's Time of day setting: Day, Dusk (`sunset`; `dawn` shows Dusk too)
  and Night. Each look has its own light, fog and bloom (`PAPER_OVERRIDES` in Atmosphere.js) and a paper sky dome
  (src/render/PaperSky.js: card strata, cut-paper sun, printed moon, twinkling stars). Switching crossfades in 0.6 s
  with no rebuild; Game calls `setTimeOfDay(name)` on the scenery, terrain and road.
- **Patchwork.** src/world/paperFields.js lays out the fields once; the ground shader prints them (crop rows, cut
  borders, verges, village green, pond bank) and the scenery runs hedgerows and drystone walls along the same borders.
- **Set pieces.** Village square (church, stalls, lantern bunting), farmstead, windmill path, pond jetty, brook with
  a stone footbridge, crop-dressed fields, hilltop castles, balloons and birds (src/render/paper/).
- **Night.** Lantern posts, warm light pools on the road, lit windows and fireflies: emissive and additive draws, no
  real-time lights.
- **Budget.** At High with every piece standing: about 1.0M triangles and under 220 draw calls per frame (v2 before
  the pass: 3.6M). Small decor is drawn only within a per-kind distance (scaled by quality), shadows only near the
  camera, and standing multi-part pieces draw as one merged shape. Obstacles are identical at every quality.

## v3: PaperRazzi

- **Name and default.** The map is PaperRazzi in every menu, loading screen, toast and the README. `DEFAULT_MAP` in
  src/world/maps.js is `paper`, so a fresh profile (no saved settings) starts here and the map picker lists it first;
  a player who saved another map keeps it.
- **Day / Dusk / Night while driving.** A sun / dusk / moon button sits beside the camera, pause and fullscreen
  buttons (and in the pause menu); `L` does the same. It cycles Day → Dusk → Night → Day, writes the normal Time of
  day setting (Settings and the garage stay in sync), toasts the look and uses the 0.6 s crossfade. PaperRazzi only.
- **Daily challenge.** The daily can ask for Dusk or Night on PaperRazzi; that run starts in the asked look and the
  player's own look comes back in the menu. Stage defaults still never change the player's look.
- **Sky motion.** PaperSky stays one draw: thin printed cloud wisps drift (slower toward the horizon), the card
  strata breathe very slightly, the stars wheel slowly and twinkle, the sun and moon halos shimmer, and at dusk soft
  warm light bands slide along the horizon. Everything runs on one time uniform.


### Motion

- **Wind** (src/render/paper/wind.js): a vertex-shader breeze on the paper cards. Pieces lean downwind, more at the
  top, with gust waves rolling across the vale and the wind direction slowly veering. Trees, bushes, flowers,
  grass, reeds, crop rows, hedgerows, bunting, washing and lanterns move; buildings, walls, rocks and sheep do
  not. Folded pieces stay still, and shadows follow the sway. Calmer at dusk, calmest at night.
- **Car wake:** the car's last 1.2 s of path is one uniform array; cards within a few metres of it bend away and
  spring back, scaled by speed.
- **Petals** (src/render/paper/petals.js): one Points draw of up to 400 paper leaves and petals around the camera,
  thickening with speed and tinted per look.
- **Cost:** one extra draw (the petals) and a few uniform writes per frame; no per-instance CPU work. Low quality
  drops the card flutter, shortens the wake trail and shows 150 petals.
