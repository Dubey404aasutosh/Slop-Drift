// Sakura Touge: `node tests/sakura.test.mjs` (exit code 1 on failure).
// The code-authored 3.8 km mountain lap closes on itself, climbs 120 m, keeps drivable grades and
// hairpins, turns gravel in the canopy cut, and a car dropped at the start settles on the road.
import { World } from '../src/world/World.js';
import { MAPS } from '../src/world/maps.js';
import { Vehicle } from '../src/vehicle/Vehicle.js';
import { CONFIG, SURFACE, modesForWorld } from '../src/config.js';

let failures = 0;
let passes = 0;
function check(name, ok, detail = '') {
  if (ok) passes++;
  else failures++;
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? `  (${detail})` : ''}`);
}

const map = MAPS.sakura;
check('sakura is registered as a playable map', Boolean(map) && map.routes.includes('loop'));
const world = new World(map.config);
await world.build();
const road = world.roads[0];

check('one closed mountain lap, 3.6-4.0 km', world.roads.length === 1 && road.closed && road.length > 3600 && road.length < 4000,
  `${Math.round(road.length)} m`);
const closure = Math.hypot(road.px[0] - road.px[road.count - 1], road.pz[0] - road.pz[road.count - 1]);
check('the lap closes on itself', closure < 2.5, `${closure.toFixed(2)} m gap`);
check('loop route with checkpoints', world.routes.loop?.checkpoints.length >= 6, `${world.routes.loop?.checkpoints.length}`);
check('sprint, circuit, drift and roam are offered', ['sprint', 'circuit', 'drift', 'roam'].every((id) => modesForWorld(world).some((m) => m.id === id)));

let low = Infinity;
let high = -Infinity;
let maxGrade = 0;
let tightest = Infinity;
for (let i = 0; i < road.count; i++) {
  low = Math.min(low, road.py[i]);
  high = Math.max(high, road.py[i]);
  maxGrade = Math.max(maxGrade, Math.abs(road.grade[i]));
  tightest = Math.min(tightest, 1 / Math.max(1e-6, Math.abs(road.curvature[i])));
}
check('the lap climbs and drops 120 m', Math.abs(high - low - 120) < 3, `${(high - low).toFixed(1)} m, ${low.toFixed(0)}-${high.toFixed(0)} m`);
check('grades stay drivable', maxGrade < 0.12, `${(maxGrade * 100).toFixed(1)} %`);
check('tightest corner is a banked hairpin (radius 15-35 m)', tightest > 15 && tightest < 35, `${tightest.toFixed(1)} m`);

// The road fits inside the terrain grid with room for the mountain around it.
let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
for (let i = 0; i < road.count; i++) {
  minX = Math.min(minX, road.px[i]); maxX = Math.max(maxX, road.px[i]);
  minZ = Math.min(minZ, road.pz[i]); maxZ = Math.max(maxZ, road.pz[i]);
}
const half = world.grid.half;
check('the lap sits inside the terrain grid with margin', minX > -half + 60 && maxX < half - 60 && minZ > -half + 60 && maxZ < half - 60,
  `x ${minX.toFixed(0)}..${maxX.toFixed(0)}, z ${minZ.toFixed(0)}..${maxZ.toFixed(0)} of +/-${half}`);

// No part of the lap runs on top of another part (stacked hairpin legs stay a road width apart).
const at = {};
let stacked = 0;
let closest = Infinity;
for (let i = 0; i < road.count; i += 4) {
  for (let j = 0; j < road.count; j += 4) {
    const gap = Math.min(Math.abs(i - j), road.count - Math.abs(i - j)) * road.spacing;
    if (gap < 120) continue;
    const d = Math.hypot(road.px[i] - road.px[j], road.pz[i] - road.pz[j]);
    if (d < closest) closest = d;
    if (d < 20) stacked++;
  }
}
check('separate parts of the lap keep their distance', stacked === 0, `closest ${closest.toFixed(0)} m`);

// Road and terrain agree: asphalt under the centreline, terrain never pokes through.
const ground = {};
let offRoad = 0;
let maxGap = 0;
let poke = 0;
const [g0, g1] = world.gravel;
for (let i = 0; i < road.count; i += 2) {
  const s = i * road.spacing;
  world.sampleGround(road.px[i], road.pz[i], ground);
  if (ground.surface !== SURFACE.ASPHALT && !(s >= g0 && s <= g1)) offRoad++;
  maxGap = Math.max(maxGap, Math.abs(ground.y - road.py[i]));
  for (const lateral of [-0.8, 0, 0.8]) {
    const x = road.px[i] + road.rx[i] * road.halfWidth[i] * lateral;
    const z = road.pz[i] + road.rz[i] * road.halfWidth[i] * lateral;
    world.sampleGround(x, z, ground);
    if (world.grid.heightAt(x, z) > ground.y + 0.25) poke++;
  }
}
check('centreline is asphalt everywhere off the gravel cut', offRoad === 0, `${offRoad} samples off`);
check('surface matches the road profile', maxGap < 0.35, `max gap ${maxGap.toFixed(2)} m`);
check('terrain stays below the asphalt', poke === 0, `${poke} points`);

// Gravel in the canopy cut, tarmac either side.
const surfaceAt = (s) => { const f = road.frameAt(s, {}); world.sampleGround(f.x, f.z, ground, f.y); return ground.surface; };
check('gravel sector of 250-450 m', g1 - g0 > 250 && g1 - g0 < 450 && surfaceAt((g0 + g1) / 2) === SURFACE.GRAVEL
  && surfaceAt(g0 - 40) === SURFACE.ASPHALT && surfaceAt(g1 + 40) === SURFACE.ASPHALT, `${Math.round(g1 - g0)} m`);

// Tyre walls: solid, off the asphalt, and never narrowing the road to less than a 3 m lane.
const hit = {};
let solid = 0;
let narrow = 0;
for (let k = 0; k < world.staticObstacles.length; k += 3) {
  const [x, z, r] = [world.staticObstacles[k], world.staticObstacles[k + 1], world.staticObstacles[k + 2]];
  world.collideObstacle(x, 0.5, z + r * 0.5, 0.8, hit);
  if (hit.hit) solid++;
  road.locate(x, z, at);
  const lane = Math.max(at.halfWidth - (at.lateral + r), at.halfWidth + (at.lateral - r));
  if (lane < 3) narrow++;
}
check('tyre walls are solid with a 3 m lane past each', world.staticObstacles.length >= 12 && solid === world.staticObstacles.length / 3 && narrow === 0,
  `${world.staticObstacles.length / 3} stacks, ${solid} solid, ${narrow} too tight`);

// Sector names for the minimap and the scenery.
check('sector labels exported', world.labels.length >= 6 && world.getMapData().labels.length === world.labels.length, `${world.labels.length}`);

// Drop a car at the start; it settles on the road with all four wheels down.
const car = new Vehicle({ world });
const spawn = world.getSpawn('loop', world.routes.loop.startS);
car.teleport(spawn);
let state;
for (let i = 0; i < Math.round(2 / CONFIG.physics.fixedDt); i++) state = car.step(CONFIG.physics.fixedDt, { throttle: 0, brake: 0, steer: 0, handbrake: false, boost: false, shift: 0 });
check('a car at the start settles on four wheels', state.wheelsOnGround === 4 && Math.abs(car.position.y - spawn.position.y) < 0.6, `y ${car.position.y.toFixed(2)} vs road ${spawn.position.y.toFixed(2)}`);

// Drive a full lap on autopilot-ish throttle along the centreline: nothing launches the car.
let airborne = 0;
let maxAir = 0;
for (let s = 40; s < 40 + road.length; s += 60) {
  const f = road.frameAt(s, {});
  car.teleport(world.getSpawn('loop', s));
  car.velocity.set(f.tx * 22, 0, f.tz * 22);
  for (let i = 0; i < Math.round(1.5 / CONFIG.physics.fixedDt); i++) {
    const st = car.step(CONFIG.physics.fixedDt, { throttle: 0.35, brake: 0, steer: 0, handbrake: false, boost: false, shift: 0 });
    airborne = st.wheelsOnGround === 0 ? airborne + CONFIG.physics.fixedDt : 0;
    maxAir = Math.max(maxAir, airborne);
  }
}
check('no point on the lap launches the car at 80 km/h', maxAir < 0.4, `airtime ${maxAir.toFixed(2)} s`);

console.log(`\n${passes} passed, ${failures} failed`);
if (failures > 0) process.exit(1);
