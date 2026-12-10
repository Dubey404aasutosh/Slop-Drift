// Paper Vale v2 layout: the set pieces round the lap and the patchwork's dressing. Every function takes the
// PaperScene and places pieces through its tryPlace / placeRaw (solid pieces always become collision obstacles, at
// one fixed density: identical at every quality), groups them into pop-up clusters, and notes the night's light
// pools (scene.glowSpots), fireflies (scene.fireflySpots) and ground ribbons (scene.ribbonList).
//
//   village green   a church with a spire, the well, market stalls, benches, a post box, a fingerpost and a big tree
//                   on the west side of the start straight; bunting with paper lanterns strung across the street
//   farmstead       outside the mill bend, closing the view up the village street: farmhouse, barn, silo, tractor,
//                   bales, crates, a washing line and a picket-fenced yard
//   windmill path   a winding footpath with a fence from the hairpin up to the windmill door
//   pond            ducks, a jetty, a rowboat, a bench and a lamp; a brook runs through it with a stone footbridge
//   fields          hedgerows and drystone walls along the field borders, hedgerow trees, and each field dressed
//                   by its crop: haystacks and a scarecrow in wheat, bale rows in barley, flocks in pasture,
//                   wildflowers in meadow, cabbage and lavender rows, copses
//   sky             a far hilltop castle, drifting hot-air balloons, wheeling bird flocks
//   lamps           paper-lantern lamp posts along the road: dense through the village, on the outside of corners,
//                   sparse elsewhere
import { createPaperFields } from '../../world/paperFields.js';
import { fieldBorders, borderHash } from './fieldBorders.js';
import { smoothPath } from './ribbons.js';

const ROAD_GAP = 3.7;
const LEADS = ['treeSage', 'treeMoss', 'treeOchre', 'treePoplar', 'pineOlive', 'pineMoss', 'treeSage', 'treeMoss'];

const frame = (sc, s) => sc.road.frameAt(((s % sc.road.length) + sc.road.length) % sc.road.length, {});
const at = (sc, s, lateral) => { const f = frame(sc, s); return { x: f.x + f.rx * lateral, z: f.z + f.rz * lateral, f }; };
/** Yaw turning a card's face (+Z) toward the direction (dx, dz). */
const faceDir = (dx, dz) => Math.atan2(dx, dz);
/** Yaw laying a card's width (+X) along the direction (dx, dz). */
const alongDir = (dx, dz) => Math.atan2(-dz, dx);
/** World point at local (lx along the card's width, lz out of its face) from (x, z) with yaw a. */
const local = (x, z, a, lx, lz) => [x + Math.cos(a) * lx + Math.sin(a) * lz, z - Math.sin(a) * lx + Math.cos(a) * lz];
const H = (sc, x, z) => sc.world.grid.heightAt(x, z);

/** Which way the road bends at s: +1 toward its right, -1 toward its left, 0 on a straight (radius over ~320 m). */
function turnAt(sc, s) {
  const f = frame(sc, s), a = frame(sc, s + 14), b = frame(sc, s - 14);
  const t = ((a.x + b.x) / 2 - f.x) * f.rx + ((a.z + b.z) / 2 - f.z) * f.rz;
  return Math.abs(t) < 0.3 ? 0 : Math.sign(t);
}

/** Obstacle circles along a building's footprint (w wide, d deep behind its front at (x, z), yaw a). */
function footprint(sc, x, z, a, w, d, { lx0 = 0 } = {}) {
  const n = Math.max(1, Math.round(w / d));
  const r = Math.min(d / 2, w / n / 2) * 1.08;
  for (let k = 0; k < n; k++) {
    const [ox, oz] = local(x, z, a, lx0 - w / 2 + (w / n) * (k + 0.5), -d / 2);
    sc.obstacles.push(ox, oz, r);
  }
}

function pool(sc, x, z, r, tint = 0) { sc.glowSpots.push({ halo: false, x, y: H(sc, x, z), z, r, tint }); }
function halo(sc, x, y, z, r, tint = 0) { sc.glowSpots.push({ halo: true, x, y, z, r, tint }); }
function fireflies(sc, x, z, n, spread) {
  for (let i = 0; i < n; i++) {
    const a = sc.random() * Math.PI * 2, d = Math.sqrt(sc.random()) * spread;
    const px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d;
    if (sc.asphaltGap(px, pz, 12) < 1) continue;
    sc.fireflySpots.push(px, H(sc, px, pz), pz);
  }
}

// ---------------------------------------------------------------------------------------------------------------

export function placeVillageSquare(sc) {
  const v = sc.vale.village;
  const from = v.from + 128, to = v.from + 214, s0 = (from + to) / 2;
  sc.square = { from, to };
  const f0 = frame(sc, s0), hw = f0.halfWidth;
  const W = -1; // the west side of the street (left of the driving direction)
  const placed = [];
  const put = (id, s, lat, opts = {}) => {
    const p = at(sc, s, W * (hw + 1.2 + lat));
    const q = sc.tryPlace(id, p.x, p.z, { frame: p.f, s, ...opts, yaw: opts.yaw ?? sc.faceYaw(p.x, p.z, p.f, opts.tilt ?? 0) + (opts.turn ?? 0) });
    if (q) placed.push(q);
    return q;
  };
  // the church at the back of the green, its tower toward the start
  const c = put('church', s0 + 8, 27, { scale: 1, tilt: 0 });
  if (c) {
    footprint(sc, c.x, c.z, c.yaw, 11, 7);
    const [tx, tz] = local(c.x, c.z, c.yaw, -7.05, -0.9);
    sc.obstacles.push(tx, tz, 2.6);
    const [px, pz] = local(c.x, c.z, c.yaw, 1, 5);
    pool(sc, px, pz, 10, 0.3);
    const [hx, hz] = local(c.x, c.z, c.yaw, 2.4, 1.6);
    halo(sc, hx, c.y + 2.6, hz, 1.2, 0.3);
  }
  put('well', s0 - 6, 12.5, { scale: 1 });
  for (const [ds, lat, turn] of [[-30, 5.8, 0], [-21.5, 6.2, 0.1], [22, 5.8, -0.1]]) put('stall', s0 + ds, lat, { scale: 1, turn });
  put('crates', s0 - 25.5, 9.5, { scale: 1 });
  put('bench', s0 - 6, 18.2, { scale: 1, yaw: null });
  put('bench', s0 + 12, 9, { scale: 1, turn: 0.4 });
  put('postBox', from + 3, 3.2, { scale: 1 });
  put('signpost', to - 2, 3.3, { scale: 1, turn: 0.5 });
  put('treeMoss', s0 + 15, 15, { scale: 1.3 });
  put('treeSage', from - 2, 14, { scale: 1.15 });
  for (const [ds, lat, id] of [[-12, 4.5, 'flowers'], [-2, 4.4, 'flowersRed'], [4, 16, 'flowers'], [16, 8.5, 'tuft'], [-16, 15, 'flowersRed'], [30, 9, 'flowers'], [-36, 10, 'tuft']]) put(id, s0 + ds, lat);
  // split into two pop-up groups (the green, then the church)
  if (placed.length) {
    const half = Math.ceil(placed.length / 2);
    sc.addCluster(placed.slice(0, half));
    sc.addCluster(placed.slice(half));
  }
  // street bunting with paper lanterns, strung across the village street on poles
  for (const s of [v.from + 34, v.from + 96, s0 - 40, s0 + 40, v.to - 24]) bunting(sc, s);
}

function bunting(sc, s) {
  const f = frame(sc, s), hw = f.halfWidth;
  const half = hw + 3.5, scale = half / 8.5;
  const lx = f.x - f.rx * half, lz = f.z - f.rz * half, rx = f.x + f.rx * half, rz = f.z + f.rz * half;
  if (sc.asphaltGap(lx, lz, 20) < 2.4 || sc.asphaltGap(rx, rz, 20) < 2.4) return;
  if (!sc.occFree(lx, lz, 0.4, false) || !sc.occFree(rx, rz, 0.4, false)) return;
  const y = Math.min(H(sc, lx, lz), H(sc, rx, rz)) - 0.08;
  const yaw = faceDir(-f.tx, -f.tz); // facing the traffic coming up the street
  const pl = sc.placeRaw('bunting', f.x, y, f.z, yaw, { scale, s });
  sc.obstacles.push(lx, lz, 0.3, rx, rz, 0.3);
  sc.occAdd(lx, lz, 0.5, false); sc.occAdd(rx, rz, 0.5, false);
  sc.addCluster([pl]);
  for (const x of [-5.4, -2.7, 0, 2.7, 5.4]) {
    const ry = 6.3 - (1 - (x / 8.5) ** 2);
    const [hx, hz] = local(f.x, f.z, yaw, x * scale, 0);
    halo(sc, hx, y + (ry - 1.0) * scale, hz, 1.0, 0.15);
  }
  pool(sc, f.x, f.z, 9, 0.15);
}

// ---------------------------------------------------------------------------------------------------------------

export function placeFarmstead(sc) {
  const m = sc.vale.marks, s = (m['mill bend.from'] + m['mill bend']) / 2;
  const f = frame(sc, s);
  const turn = turnAt(sc, s) || 1;
  const ox = -f.rx * turn, oz = -f.rz * turn;          // outward, away from the bend
  const ax = f.x + ox * 74, az = f.z + oz * 74;        // the yard
  const tx = f.tx, tz = f.tz;
  const P = (t, o) => [ax + tx * t + ox * o, az + tz * t + oz * o];
  const towardRoad = faceDir(-ox, -oz);
  const along = alongDir(tx, tz);
  const placed = [], back = [];
  const put = (list, id, t, o, opts = {}) => {
    const [x, z] = P(t, o);
    const q = sc.tryPlace(id, x, z, { frame: f, s, scale: 1, yaw: towardRoad, ...opts });
    if (q) list.push(q);
    return q;
  };
  const house = put(back, 'cottageBrick', -17, 4, { yaw: towardRoad + 0.12 });
  if (house) {
    footprint(sc, house.x, house.z, house.yaw, 8, 6.5);
    const [px, pz] = local(house.x, house.z, house.yaw, 0, 3); pool(sc, px, pz, 7, 0.4);
    const [cx, cz] = local(house.x, house.z, house.yaw, 0, 8); sc.clearings.push({ x: cx, z: cz, r: 6 }); // its front yard stays open
  }
  const barn = put(back, 'barn', 7, 8, { yaw: towardRoad - 0.08 });
  if (barn) {
    footprint(sc, barn.x, barn.z, barn.yaw, 10, 8);
    const [px, pz] = local(barn.x, barn.z, barn.yaw, 0, 3); pool(sc, px, pz, 8, 0.2);
    const [cx, cz] = local(barn.x, barn.z, barn.yaw, 0, 9); sc.clearings.push({ x: cx, z: cz, r: 7.5 }); // the yard before the barn doors
  }
  put(back, 'silo', 20.5, 13);
  put(back, 'silo', 25.5, 16, { scale: 0.85 });
  put(back, 'treeMoss', -31, 16, { yaw: undefined, scale: 1.25 });
  put(back, 'treePoplar', -6, 24, { yaw: undefined, scale: 1.2 });
  put(back, 'treeSage', 34, 22, { yaw: undefined, scale: 1.2 });
  put(back, 'washing', -27, 9, { yaw: towardRoad + 0.35 });
  put(placed, 'tractor', -3, -7, { yaw: along + 0.25 });
  put(placed, 'crates', 3, -3);
  for (let k = 0; k < 4; k++) put(placed, 'bale', -9 + k * 2.3, -15 + (k % 2) * 0.6, { yaw: along + k * 0.4 });
  put(placed, 'haystack', 29, 1, { yaw: undefined });
  put(placed, 'haystack', 33, -6, { yaw: undefined });
  put(placed, 'flowers', -22, -6, { yaw: undefined });
  put(placed, 'tuft', 14, -8, { yaw: undefined });
  // the yard's picket fence, a gate in the middle
  const fence = [];
  for (let t = -33; t <= 33; t += 6.2) {
    if (Math.abs(t) < 4) continue;
    put(fence, 'fence', t, -22, { yaw: along + (Math.sin(t) * 0.04) });
  }
  if (fence.length) sc.addCluster(fence);
  if (placed.length) sc.addCluster(placed);
  if (back.length) sc.addCluster(back);
  sc.farm = { x: ax, z: az };
}

// ---------------------------------------------------------------------------------------------------------------

/** Lamp posts with paper lanterns: every ~22 m through the village (alternating sides), every ~26 m round the
 *  outside of corners, every ~70 m elsewhere. They stand clear of the shoulder; never inside a bend. */
export function placeLamps(sc) {
  const L = sc.road.length, v = sc.vale.village;
  let s = 8, side = 1;
  while (s < L - 6) {
    const turn = turnAt(sc, s);
    const village = s > v.from - 20 && s < v.to + 10;
    const lampSide = turn ? -turn : side;
    let q = null;
    for (const ds of [0, 3, -3, 6, -6, 9]) {
      const f = frame(sc, s + ds);
      const lat = f.halfWidth + 4.45;
      const x = f.x + f.rx * lampSide * lat, z = f.z + f.rz * lampSide * lat;
      q = sc.tryPlace('lamp', x, z, { frame: f, s: s + ds, scale: 1, yaw: sc.faceYaw(x, z, f, 0.12) });
      if (q) break;
    }
    if (q) {
      sc.addCluster([q]);
      const [lx, lz] = local(q.x, q.z, q.yaw, 0.82, 0);
      halo(sc, lx, q.y + 3.45, lz, 1.25, 0);
      const [px, pz] = local(q.x, q.z, q.yaw, 0.82, 1.6);
      pool(sc, px, pz, 7.5, 0);
    }
    if (!turn) side = -side;
    s += village ? 22 : turn ? 26 : 70;
  }
}

// ---------------------------------------------------------------------------------------------------------------

export function placeWindmillPath(sc) {
  const mill = sc.kinds.get('windmill').placements[0];
  if (!mill) return;
  const fx = Math.sin(mill.yaw), fz = Math.cos(mill.yaw);
  const door = [mill.x + fx * 2.4, mill.z + fz * 2.4];
  const near = sc.nearestRoad(door[0], door[1]);
  const f = frame(sc, near.s);
  const lat = Math.sign((door[0] - f.x) * f.rx + (door[1] - f.z) * f.rz) || -1;
  const start = [f.x + f.rx * lat * (f.halfWidth + 2.2), f.z + f.rz * lat * (f.halfWidth + 2.2)];
  const dx = door[0] - start[0], dz = door[1] - start[1], len = Math.hypot(dx, dz);
  const px = -dz / len, pz = dx / len;
  const ctrl = [0, 0.22, 0.48, 0.74, 1].map((t, k) => {
    const w = [0, 5.5, -5, 3.5, 0][k];
    return [start[0] + dx * t + px * w, start[1] + dz * t + pz * w];
  });
  const pts = smoothPath(ctrl, 2).filter(([x, z], i) => i === 0 || sc.asphaltGap(x, z, 20) > 1.5);
  sc.ribbonList.push({ pts, width: 2.4, kind: 'path', lift: 0.1 });
  for (let i = 0; i < pts.length; i += 3) sc.clearings.push({ x: pts[i][0], z: pts[i][1], r: 1.6 });
  // a fence along the path's left, flowers along its right, a fingerpost where it leaves the road
  const placed = [];
  let acc = 0;
  for (let i = 1; i < pts.length - 2; i++) {
    acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (acc < 6.3) continue;
    acc = 0;
    const tx = pts[i + 1][0] - pts[i - 1][0], tz = pts[i + 1][1] - pts[i - 1][1], tl = Math.hypot(tx, tz);
    const nx = -tz / tl, nz = tx / tl;
    const q = sc.tryPlace('fence', pts[i][0] + nx * 2.1, pts[i][1] + nz * 2.1, { frame: f, s: near.s, scale: 1, yaw: alongDir(tx, tz) + Math.PI, ignoreClearing: true });
    if (q) placed.push(q);
    if (sc.random() < 0.55) {
      const r = sc.tryPlace(sc.random() < 0.5 ? 'flowers' : 'flowersRed', pts[i][0] - nx * 2.6, pts[i][1] - nz * 2.6, { frame: f, s: near.s });
      if (r) placed.push(r);
    }
  }
  const sx = start[0] + f.tx * 3 + f.rx * lat * 1.2, sz = start[1] + f.tz * 3 + f.rz * lat * 1.2;
  const sp = sc.tryPlace('signpost', sx, sz, { frame: f, s: near.s, scale: 1, ignoreClearing: true });
  if (sp) placed.push(sp);
  const b = sc.tryPlace('bench', door[0] + fx * 4 - fz * 5, door[1] + fz * 4 + fx * 5, { frame: f, s: near.s, scale: 1, yaw: mill.yaw + 0.4, ignoreClearing: true });
  if (b) placed.push(b);
  if (placed.length) sc.addCluster(placed);
  pool(sc, door[0], door[1], 6, 0.4);
  fireflies(sc, (start[0] + door[0]) / 2, (start[1] + door[1]) / 2, 50, 26);
}

// ---------------------------------------------------------------------------------------------------------------

function pondLocal(sc, lx, lz) {
  const p = sc.pondSpec, ca = Math.cos(p.angle), sa = Math.sin(p.angle);
  return [p.x + lx * ca - lz * sa, p.z + lx * sa + lz * ca];
}

export function placePondLife(sc) {
  const p = sc.pondSpec;
  if (!p) return;
  const near = sc.nearestRoad(p.x, p.z);
  const f = frame(sc, near.s);
  let dx = f.x - p.x, dz = f.z - p.z;
  const dl = Math.hypot(dx, dz); dx /= dl; dz /= dl;
  const ca = Math.cos(p.angle), sa = Math.sin(p.angle);
  const lx = dx * ca + dz * sa, lz = -dx * sa + dz * ca;
  const rho = 1 / Math.hypot(lx / p.rx, lz / p.rz);
  const sideX = -dz, sideZ = dx;
  const bank = [p.x + dx * rho * 0.9, p.z + dz * rho * 0.9];
  const placed = [];
  const wet = (x, z) => H(sc, x, z) < p.level - 0.05;
  const water = (x, z) => Math.min(p.level, H(sc, x, z)) + 0.14;
  // the jetty runs in from the low end of the pond along its long axis, seen side-on from the road; the rowboat is
  // moored beside its end
  const end = (H(sc, ...pondLocal(sc, -p.rx, 0)) <= H(sc, ...pondLocal(sc, p.rx, 0))) ? -1 : 1;
  const ix = -end * Math.cos(p.angle), iz = -end * Math.sin(p.angle); // inward, along the long axis
  const [jx, jz] = pondLocal(sc, end * p.rx * 0.93, -p.rz * 0.12);
  const jy = Math.min(water(jx, jz), water(jx + ix * 9, jz + iz * 9)) - 0.12;
  placed.push(sc.placeRaw('jetty', jx, jy, jz, faceDir(-ix, -iz), { s: near.s }));
  const bx = jx + ix * 7.4 - dx * 2.4, bz = jz + iz * 7.4 - dz * 2.4;
  placed.push(sc.placeRaw('rowboat', bx, water(bx, bz) - 0.18, bz, faceDir(ix, iz) + 0.35, { s: near.s }));
  const ducks = [];
  for (let k = 0; k < 9; k++) {
    const a = sc.random() * Math.PI * 2, d = 0.2 + sc.random() * 0.45;
    const [x, z] = pondLocal(sc, Math.cos(a) * p.rx * d, Math.sin(a) * p.rz * d);
    if (!wet(x, z) || Math.hypot(x - (jx + ix * 4.5), z - (jz + iz * 4.5)) < 6) continue;
    ducks.push(sc.placeRaw('duck', x, water(x, z) - 0.17, z, sc.random() * Math.PI * 2, { s: near.s, scale: 0.9 + sc.random() * 0.25 }));
  }
  const bench = sc.tryPlace('bench', jx - ix * 3.2 - dx * 4.5, jz - iz * 3.2 - dz * 4.5, { frame: f, s: near.s, scale: 1, yaw: faceDir(ix, iz), ignoreClearing: true });
  if (bench) placed.push(bench);
  const lamp = sc.tryPlace('lamp', jx - ix * 1.4 + dx * 1.8, jz - iz * 1.4 + dz * 1.8, { frame: f, s: near.s, scale: 1, yaw: faceDir(dx, dz), ignoreClearing: true });
  if (lamp) {
    placed.push(lamp);
    const [hx, hz] = local(lamp.x, lamp.z, lamp.yaw, 0.82, 0);
    halo(sc, hx, lamp.y + 3.45, hz, 1.25, 0);
    pool(sc, hx, hz, 7, 0);
  }
  sc.addCluster(placed);
  if (ducks.length) sc.addCluster(ducks);
  for (let i = 0; i < 170; i++) {
    const a = sc.random() * Math.PI * 2, d = 0.3 + sc.random() * 0.9;
    const [x, z] = pondLocal(sc, Math.cos(a) * (p.rx + 3) * d, Math.sin(a) * (p.rz + 3) * d);
    sc.fireflySpots.push(x, H(sc, x, z) + 0.1, z);
  }
}

/** A brook through the pond: in from the west under a stone footbridge, out to the east. Kept well off the road. */
export function placeBrook(sc) {
  const p = sc.pondSpec;
  if (!p) return;
  const lim = sc.world.grid.half - 15;
  const clampPt = ([x, z]) => [Math.max(-lim, Math.min(lim, x)), Math.max(-lim, Math.min(lim, z))];
  const inflow = [[-385, 87], [-285, 47], [-205, 77], [-125, 27], [-65, 12], [-14, 2]].map(([x, z]) => clampPt([p.x + x, p.z + z]));
  const outflow = [[12, 6], [65, 47], [125, 87], [195, 77], [275, 127]].map(([x, z]) => clampPt([p.x + x, p.z + z]));
  const placed = [];
  for (const ctrl of [inflow, outflow]) {
    let pts = smoothPath(ctrl, 2.5);
    // never near the road: cut the brook where it would come within 18 m of the asphalt
    const ok = pts.map(([x, z]) => sc.asphaltGap(x, z, 40) > 18);
    pts = ctrl === inflow ? pts.slice(Math.max(0, ok.lastIndexOf(false) + 1)) : pts.slice(0, ok.indexOf(false) < 0 ? pts.length : ok.indexOf(false));
    if (pts.length < 4) continue;
    sc.ribbonList.push({ pts, width: 4.2, kind: 'brook', lift: 0.08 });
    for (let i = 0; i < pts.length; i += 2) sc.clearings.push({ x: pts[i][0], z: pts[i][1], r: 2.6 });
    let side = 1;
    for (let i = 4; i < pts.length - 2; i += 4) {
      const tx = pts[i + 1][0] - pts[i - 1][0], tz = pts[i + 1][1] - pts[i - 1][1], tl = Math.hypot(tx, tz);
      const nx = -tz / tl, nz = tx / tl;
      side = -side;
      const q = sc.tryPlace('reeds', pts[i][0] + nx * side * 2.3, pts[i][1] + nz * side * 2.3, { frame: frame(sc, sc.nearestRoad(pts[i][0], pts[i][1]).s), ignoreClearing: true });
      if (q) placed.push(q);
      if (i % 12 === 0) {
        const t = sc.tryPlace(sc.random() < 0.5 ? 'treePoplar' : 'treeMoss', pts[i][0] - nx * side * 7, pts[i][1] - nz * side * 7, { frame: frame(sc, sc.nearestRoad(pts[i][0], pts[i][1]).s) });
        if (t) placed.push(t);
      }
      if (i % 8 === 0) fireflies(sc, pts[i][0], pts[i][1], 6, 6);
      if (placed.length >= 7) { sc.addCluster(placed.splice(0)); }
    }
    if (ctrl === inflow) {
      // the footbridge where the old field path crosses, with the path either side
      const i = Math.round(pts.length * 0.42);
      const tx = pts[i + 1][0] - pts[i - 1][0], tz = pts[i + 1][1] - pts[i - 1][1], tl = Math.hypot(tx, tz);
      const nx = -tz / tl, nz = tx / tl;
      const [x, z] = pts[i];
      const y = Math.min(H(sc, x + nx * 4, z + nz * 4), H(sc, x - nx * 4, z - nz * 4)) - 0.06;
      placed.push(sc.placeRaw('footbridge', x, y, z, faceDir(tx, tz), { occ: 3 }));
      for (const sgn of [1, -1]) {
        const ex = x + nx * sgn * 4.2, ez = z + nz * sgn * 4.2;
        const path = smoothPath([[ex, ez], [ex + nx * sgn * 14 + tx / tl * 4, ez + nz * sgn * 14 + tz / tl * 4], [ex + nx * sgn * 30 - tx / tl * 3, ez + nz * sgn * 30 - tz / tl * 3], [ex + nx * sgn * 46, ez + nz * sgn * 46]], 2)
          .filter(([px, pz]) => sc.asphaltGap(px, pz, 30) > 4);
        if (path.length > 2) sc.ribbonList.push({ pts: path, width: 1.8, kind: 'path', lift: 0.09 });
        for (let k = 0; k < path.length; k += 3) sc.clearings.push({ x: path[k][0], z: path[k][1], r: 1.2 });
      }
      sc.brookBridge = { x, z };
    }
  }
  if (placed.length) sc.addCluster(placed);
}

// ---------------------------------------------------------------------------------------------------------------

/** Two drystone walls parallel to the road along the sheep pasture, behind the picket fences. */
export function placePastureWalls(sc) {
  const p = sc.vale.pasture;
  for (const side of [-1, 1]) {
    let run = [], k = 0;
    for (let s = p.from + 14; s < p.to - 10; s += 6.15, k++) {
      if (k % 9 === 4) continue; // a field gate
      const f = frame(sc, s);
      const lat = side * (f.halfWidth + 1.2 + 21 + Math.sin(s * 0.013) * 3);
      const x = f.x + f.rx * lat, z = f.z + f.rz * lat;
      const q = wallAt(sc, x, z, f.tx, f.tz, f, s);
      if (q) run.push(q);
      if (run.length >= 6) { sc.addCluster(run); run = []; }
    }
    if (run.length) sc.addCluster(run);
  }
}

/** One drystone wall segment centred on (x, z), its length along (tx, tz), facing the road. Solid. */
function wallAt(sc, x, z, tx, tz, f, s) {
  const tl = Math.hypot(tx, tz); tx /= tl; tz /= tl;
  const ends = [[x - tx * 3, z - tz * 3], [x, z], [x + tx * 3, z + tz * 3]];
  for (const [ex, ez] of ends) if (sc.asphaltGap(ex, ez, 30) < ROAD_GAP + 1) return null;
  if (sc.inClearing(x, z, 2.2)) return null;
  for (const [ex, ez] of ends) if (!sc.occFree(ex, ez, 0.9, false)) return null;
  let yaw = alongDir(tx, tz);
  if (Math.sin(yaw) * (f.x - x) + Math.cos(yaw) * (f.z - z) < 0) yaw += Math.PI;
  const y = Math.min(...ends.map(([ex, ez]) => H(sc, ex, ez))) - 0.05;
  const q = sc.placeRaw('wall', x, y, z, yaw, { s });
  for (const [ex, ez] of ends) { sc.obstacles.push(ex, ez, 0.62); sc.occAdd(ex, ez, 1.0, false); }
  return q;
}

/** Hedgerows and drystone walls along the patchwork's field borders near the road, with hedgerow trees. */
export function placeFieldBorders(sc) {
  sc.fields = sc.fields || createPaperFields(sc.vale.seed);
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (let i = 0; i < sc.roadN; i++) { x0 = Math.min(x0, sc.rsx[i]); x1 = Math.max(x1, sc.rsx[i]); z0 = Math.min(z0, sc.rsz[i]); z1 = Math.max(z1, sc.rsz[i]); }
  const pad = 150, lim = sc.world.grid.half - 10;
  const borders = fieldBorders(sc.fields, Math.max(-lim, x0 - pad), Math.max(-lim, z0 - pad), Math.min(lim, x1 + pad), Math.min(lim, z1 + pad));
  for (const b of borders) {
    const crops = [b.a.crop, b.b.crop];
    if (crops.includes('copse')) continue;
    const h = borderHash(b.a, b.b, 7);
    const pasture = crops.includes('pasture');
    const type = pasture ? (h < 0.55 ? 'wall' : h < 0.9 ? 'hedge' : null) : (h < 0.62 ? 'hedge' : h < 0.72 ? 'wall' : null);
    if (!type) continue;
    const dx = b.bx - b.ax, dz = b.bz - b.az, L = Math.hypot(dx, dz);
    const seg = type === 'wall' ? 6.1 : 7.0;
    const n = Math.floor(L / seg);
    if (n < 1) continue;
    const tx = dx / L, tz = dz / L;
    const gate = Math.floor(borderHash(b.a, b.b, 11) * n);
    let run = [], since = 0;
    for (let k = 0; k < n; k++) {
      const t = (L - n * seg) / 2 + seg * (k + 0.5);
      const x = b.ax + tx * t, z = b.az + tz * t;
      if (Math.abs(x) > lim || Math.abs(z) > lim) continue;
      const gap = sc.asphaltGap(x, z, 160);
      if (gap > 150 || (n > 2 && k === gate)) { since = 0; continue; }
      const near = gap < 50 ? sc.nearestRoad(x, z) : null;
      const f = frame(sc, near ? near.s : 0);
      if (type === 'wall') {
        const q = wallAt(sc, x, z, tx, tz, near ? f : { x: x + tz, z: z - tx }, near?.s ?? 0);
        if (q) run.push(q);
      } else {
        // a hedgerow tree every ~40 m or so
        since += seg;
        if (since > 35 && sc.random() < 0.45) {
          const tq = sc.tryPlace(sc.pick(LEADS, new Set()), x, z, { frame: near ? f : { x: x + tz * 10, z: z - tx * 10, tx, tz }, s: near?.s ?? null, tilt: 0.2 });
          if (tq) { run.push(tq); since = 0; continue; }
        }
        const ends = [[x - tx * 3.3, z - tz * 3.3], [x, z], [x + tx * 3.3, z + tz * 3.3]];
        if (ends.some(([ex, ez]) => sc.asphaltGap(ex, ez, 30) < ROAD_GAP + 1.5)) continue;
        if (sc.inClearing(x, z, 2.5) || ends.some(([ex, ez]) => !sc.occFree(ex, ez, 0.8, false))) continue;
        if (gap < 44 && sc.insideBend(x, z, 3)) continue;
        let yaw = alongDir(tx, tz);
        if (near && Math.sin(yaw) * (f.x - x) + Math.cos(yaw) * (f.z - z) < 0) yaw += Math.PI;
        const y = Math.min(...ends.map(([ex, ez]) => H(sc, ex, ez))) - 0.06;
        const q = sc.placeRaw('hedgerow', x, y, z, yaw + (sc.random() - 0.5) * 0.04, { s: near?.s ?? null, scale: 0.95 + sc.random() * 0.12 });
        for (const [ex, ez] of ends) sc.occAdd(ex, ez, 1.0, false);
        run.push(q);
      }
      if (run.length >= 6) { sc.addCluster(run); run = []; }
    }
    if (run.length) sc.addCluster(run);
  }
}

/** A point inside field `site`, at least `margin` m from its border (null if none found). */
function pointIn(sc, site, margin, spread = 0.38) {
  const out = {};
  for (let t = 0; t < 10; t++) {
    const x = site.x + (sc.random() - 0.5) * 2 * spread * sc.fields.cell, z = site.z + (sc.random() - 0.5) * 2 * spread * sc.fields.cell;
    sc.fields.sample(x, z, out);
    if (out.site === site && out.edge > margin) return [x, z];
  }
  return null;
}

/** Dress each field near the road by its crop. */
export function placeFieldFill(sc) {
  sc.fields = sc.fields || createPaperFields(sc.vale.seed);
  const c = sc.fields.cell, lim = sc.world.grid.half - 12;
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (let i = 0; i < sc.roadN; i++) { x0 = Math.min(x0, sc.rsx[i]); x1 = Math.max(x1, sc.rsx[i]); z0 = Math.min(z0, sc.rsz[i]); z1 = Math.max(z1, sc.rsz[i]); }
  const out = {};
  for (let j = Math.floor((z0 - 330) / c); j <= Math.floor((z1 + 330) / c); j++) {
    for (let i = Math.floor((x0 - 330) / c); i <= Math.floor((x1 + 330) / c); i++) {
      const site = sc.fields.siteAt(i, j);
      if (Math.abs(site.x) > lim || Math.abs(site.z) > lim) continue;
      const near = sc.nearestRoad(site.x, site.z);
      const d = near.d;
      const f = frame(sc, near.s);
      const opt = { frame: f, s: near.s };
      const placed = [];
      const tryAt = (id, x, z, o = {}) => { const q = sc.tryPlace(id, x, z, { ...opt, ...o }); if (q) placed.push(q); return q; };
      const ux = Math.cos(site.angle), uz = Math.sin(site.angle);
      if (site.crop === 'wheat' && d < 250) {
        for (let k = 0, n = 2 + Math.floor(sc.random() * 3); k < n; k++) { const p = pointIn(sc, site, 4); if (p) tryAt('haystack', p[0], p[1]); }
        if (d < 200 && sc.random() < 0.45) { const p = pointIn(sc, site, 6, 0.25); if (p) tryAt('scarecrow', p[0], p[1], { scale: 1 }); }
      } else if (site.crop === 'barley' && d < 250) {
        const p = pointIn(sc, site, 10, 0.25);
        if (p) for (let k = -2; k <= 2; k++) tryAt('bale', p[0] + ux * k * 3.4, p[1] + uz * k * 3.4, { scale: 1, yaw: sc.random() * Math.PI });
      } else if (site.crop === 'pasture' && d < 270) {
        for (let fl = 0, nf = d < 140 ? 2 : 1; fl < nf; fl++) {
          const p = pointIn(sc, site, 6);
          if (!p) continue;
          for (let k = 0, n = 3 + Math.floor(sc.random() * 5); k < n; k++) { const a = sc.random() * 6.28, r = 1.5 + sc.random() * 6; tryAt('sheep', p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r); }
          if (sc.random() < 0.4) tryAt(sc.random() < 0.5 ? 'treeSage' : 'treeMoss', p[0] + 9, p[1] - 4);
        }
        if (d < 150) fireflies(sc, site.x, site.z, 14, c * 0.3);
      } else if (site.crop === 'meadow' && d < 210) {
        for (let k = 0, n = 4 + Math.floor(sc.random() * 5); k < n; k++) {
          const p = pointIn(sc, site, 2.5);
          if (!p) continue;
          tryAt(sc.random() < 0.5 ? 'flowers' : 'flowersRed', p[0], p[1]);
          if (sc.random() < 0.6) tryAt(sc.random() < 0.5 ? 'tuft' : 'flowers', p[0] + 2.2, p[1] + 1.2);
        }
        if (d < 160) fireflies(sc, site.x, site.z, 30, c * 0.35);
      } else if ((site.crop === 'cabbage' || site.crop === 'lavender') && d < 220) {
        const id = site.crop === 'cabbage' ? 'cabbages' : 'lavender', gap = site.crop === 'cabbage' ? 1.9 : 2.5;
        const p = pointIn(sc, site, 12, 0.2);
        if (p) {
          const yaw = alongDir(ux, uz), rows = site.crop === 'cabbage' ? 6 : 5;
          for (let r = -rows; r <= rows; r++) {
            const row = [];
            for (let m = -3; m <= 3; m++) {
              const x = p[0] - uz * r * gap + ux * m * 4.15, z = p[1] + ux * r * gap + uz * m * 4.15;
              sc.fields.sample(x, z, out);
              if (out.site !== site || out.edge < 2) continue;
              if (sc.asphaltGap(x, z, 20) < ROAD_GAP + 1 || sc.inClearing(x, z, 1) || !sc.occFree(x, z, 0.5, false)) continue;
              row.push(sc.placeRaw(id, x, H(sc, x, z) - 0.03, z, yaw, { s: near.s }));
            }
            if (row.length) sc.addCluster(row);
          }
        }
      } else if (site.crop === 'copse' && d < 330 && d > 20) {
        for (let k = 0, n = 5 + Math.floor(sc.random() * 6); k < n; k++) {
          const p = pointIn(sc, site, 4, 0.34);
          if (p) tryAt(sc.pick(LEADS, new Set()), p[0], p[1], { scale: 1 + sc.random() * 0.35, tilt: 0.3 });
          if (placed.length >= 6) sc.addCluster(placed.splice(0));
        }
        for (let k = 0; k < 2; k++) { const p = pointIn(sc, site, 2); if (p) tryAt(sc.random() < 0.5 ? 'bushMoss' : 'mushrooms', p[0], p[1]); }
      }
      if (placed.length) sc.addCluster(placed);
    }
  }
}

// ---------------------------------------------------------------------------------------------------------------

/** The far hilltop castle, drifting hot-air balloons and wheeling bird flocks. */
export function placeSky(sc) {
  const c = sc.backdropCenter;
  const castle = sc.kinds.get('castle');
  for (const [ang, R, scale] of [[0.78, 820, 1], [-Math.PI / 2 - 0.42, 850, 0.8]]) {
    const x = c.x + Math.cos(ang) * R, z = c.z + Math.sin(ang) * R;
    castle.placements.push({ x, y: -20, z, yaw: Math.atan2(c.x - x, c.z - z), scale, lean: 0, flat: 0, lift: 0, s: ang, kind: 'castle' });
  }
  const balloons = sc.kinds.get('balloon');
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 + sc.random() * 0.6, R = 260 + sc.random() * 330, alt = 120 + sc.random() * 90;
    balloons.placements.push({ x: c.x + Math.cos(a) * R, y: alt, z: c.z + Math.sin(a) * R, yaw: a, scale: 0.85 + sc.random() * 0.35, lean: 0, flat: 0, lift: 0, s: k, kind: 'balloon',
      a, R, alt, speed: (0.45 + sc.random() * 0.5) / R * (k % 2 ? 1 : -1), bob: sc.random() * 6, spinYaw: true });
  }
  sc.flocks = [
    { x: c.x + 120, z: c.z - 90, R: 380, alt: 150, speed: 0.045, phase: 0, n: 9 },
    { x: c.x - 220, z: c.z + 160, R: 300, alt: 115, speed: -0.058, phase: 2.2, n: 7 },
    { x: c.x + 40, z: c.z + 30, R: 540, alt: 185, speed: 0.032, phase: 4.1, n: 11 },
  ];
}
