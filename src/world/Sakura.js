// Sakura Touge: Blossom Circuit. A 3.8 km Japanese mountain touge authored in code: a torii-lined
// start straight, three banked hairpins under a crimson pagoda, a canopy S-curve that turns to
// gravel, and long ridge sweepers back down to the start/finish bridge.
//
// The lap is a program of straights and arcs in plan view, each adding a height change, closed by an
// equal-radius S-bend solved at build time so the loop always meets itself. The terrain is shaped
// around the traced centreline (the mountain field blends into the road's own profile), then carved.
import { lerp, smoothstep } from '../core/math.js';
import { Noise2D } from './noise.js';

const DEG = Math.PI / 180;
const STEP = 2; // metres between traced centreline samples
const INFLUENCE = 80; // metres the road's height reaches into the terrain
const STAMP_STRIDE = 3; // stamp every third sample (6 m) when shaping terrain

/** Where the lap begins: on the approach to the start bridge, heading north (-Z), 25 m up. */
export const SAKURA_START = Object.freeze({ x: -319.5, z: 391.5, heading: 270, height: 25 });

/**
 * The lap as a program. `line` is a length in metres, `arc` a radius with a signed `sweep` in degrees
 * (positive turns right), and `dh` the height change spread evenly over the segment.
 * Sectors: S1 the torii straight, S2 the hairpin stack, S3 the canopy cut, S4 the ridge and return.
 */
export const SAKURA_PROGRAM = Object.freeze([
  Object.freeze({ id: 'S1 straight', line: 430, dh: 17 }),       // start/finish bridge and torii straight
  Object.freeze({ id: 'hp1', arc: 22, sweep: 180, dh: 7 }),       // first banked hairpin
  Object.freeze({ id: 'leg1', line: 136, dh: 14 }),
  Object.freeze({ id: 'hp2', arc: 22, sweep: -180, dh: 7 }),      // second
  Object.freeze({ id: 'leg2', line: 136, dh: 14 }),
  Object.freeze({ id: 'hp3', arc: 22, sweep: 180, dh: 7 }),       // third
  Object.freeze({ id: 'exit leg', line: 80, dh: 8 }),
  Object.freeze({ id: 'S2 exit', arc: 42, sweep: -180, dh: 13 }), // wide climbing U-turn
  Object.freeze({ id: 'approach', line: 40, dh: 4 }),
  Object.freeze({ id: 's3a', arc: 96, sweep: 34, dh: 5 }),        // canopy S-curves
  Object.freeze({ id: 's3b', arc: 96, sweep: -46, dh: 5 }),
  Object.freeze({ id: 's3c', arc: 96, sweep: 46, dh: 5 }),
  Object.freeze({ id: 's3d', arc: 96, sweep: -46, dh: 5 }),
  Object.freeze({ id: 's3e', arc: 96, sweep: 46, dh: 5 }),
  Object.freeze({ id: 's3f', arc: 96, sweep: -34, dh: 4 }),
  Object.freeze({ id: 'north sweep', arc: 145, sweep: 90, dh: -9 }), // summit crest, descending
  Object.freeze({ id: 'east line', line: 84, dh: -3 }),
  Object.freeze({ id: 'NE corner', arc: 140, sweep: 90, dh: -8 }),
  Object.freeze({ id: 'east south', line: 120, dh: -6 }),
  Object.freeze({ id: 'ridge a+', arc: 150, sweep: 26, dh: -4 }),
  Object.freeze({ id: 'ridge a-', arc: 150, sweep: -26, dh: -4 }),
  Object.freeze({ id: 'ridge b', line: 149, dh: -12 }),
  Object.freeze({ id: 'ridge c-', arc: 100, sweep: -20, dh: -2.5 }),
  Object.freeze({ id: 'ridge c+', arc: 100, sweep: 20, dh: -2.5 }),
  Object.freeze({ id: 'line to SE', line: 315, dh: -23 }),
  Object.freeze({ id: 'SE corner', arc: 180, sweep: 90, dh: -12 }),
  Object.freeze({ id: 'south straight', line: 380, dh: -28 }),
  Object.freeze({ id: 'SW corner', arc: 80, sweep: 90, dh: -6 }),
]);

/**
 * Trace the program into a flat [x, z, ...] centreline with a height per sample and the chainage of
 * every named segment. The closing S-bend is solved from where the program actually ends, so the
 * loop meets its start point exactly with the same heading.
 */
export function traceSakura(program = SAKURA_PROGRAM, start = SAKURA_START, step = STEP) {
  let x = start.x;
  let z = start.z;
  let th = start.heading * DEG;
  let s = 0;
  let h = start.height;
  const xs = [x];
  const zs = [z];
  const ss = [0];
  const knots = [{ s: 0, h }];
  const marks = { start: 0 };
  const arc = (radius, sweep) => {
    const dir = Math.sign(sweep);
    const cx = x + radius * Math.cos(th + dir * Math.PI / 2);
    const cz = z + radius * Math.sin(th + dir * Math.PI / 2);
    const a0 = Math.atan2(z - cz, x - cx);
    const count = Math.max(2, Math.ceil(Math.abs(sweep) * radius / step));
    for (let i = 1; i <= count; i += 1) {
      const a = a0 + sweep * i / count;
      x = cx + radius * Math.cos(a);
      z = cz + radius * Math.sin(a);
      th += sweep / count;
      s += Math.abs(sweep) * radius / count;
      xs.push(x);
      zs.push(z);
      ss.push(s);
    }
  };
  for (const segment of program) {
    const from = s;
    if (segment.line) {
      const count = Math.max(1, Math.round(segment.line / step));
      for (let i = 0; i < count; i += 1) {
        x += Math.cos(th) * segment.line / count;
        z += Math.sin(th) * segment.line / count;
        s += segment.line / count;
        xs.push(x);
        zs.push(z);
        ss.push(s);
      }
    } else if (segment.arc) {
      arc(segment.arc, segment.sweep * DEG);
    }
    h += segment.dh;
    knots.push({ s, h });
    marks[segment.id] = s;
    marks[`${segment.id}.from`] = from;
  }
  // Close the loop: an equal-radius S-bend from here to the start point, keeping the heading.
  const lateral = start.x - x;
  const forward = z - start.z;
  if (forward > 1) {
    const turn = 2 * Math.atan2(Math.abs(lateral), forward);
    const radius = forward / (2 * Math.sin(turn));
    const sign = Math.sign(lateral) || 1;
    const before = s;
    arc(radius, sign * turn);
    arc(radius, -sign * turn);
    marks.closure = before;
    marks.closureEnd = s;
  } else {
    marks.closure = s;
    marks.closureEnd = s;
  }
  knots.push({ s, h: start.height });
  // Heights by chainage: linear inside each segment, so every named point lands on its design height.
  const heights = new Float32Array(ss.length);
  let knot = 0;
  for (let i = 0; i < ss.length; i += 1) {
    while (knot < knots.length - 2 && knots[knot + 1].s < ss[i]) knot += 1;
    const a = knots[knot];
    const b = knots[knot + 1];
    const t = b.s > a.s ? Math.min(1, Math.max(0, (ss[i] - a.s) / (b.s - a.s))) : 0;
    heights[i] = lerp(a.h, b.h, t);
  }
  return { xs, zs, heights, marks, length: s, endHeading: th / DEG };
}

/** The lap as buildMapRoads expects it: flat x/z pairs, one height per point, closed. */
export function sakuraLoop() {
  const trace = traceSakura();
  const points = [];
  for (let i = 0; i < trace.xs.length; i += 1) points.push(trace.xs[i], trace.zs[i]);
  return { name: 'loop', closed: true, points, heights: trace.heights, marks: trace.marks, length: trace.length };
}

/**
 * The mountain the road is cut into: a foothill ramp that follows the lap's climb north, a massif
 * behind the summit, a hanging valley inside the loop and a ridge west of the hairpins.
 */
function mountain(x, z) {
  const ramp = 86 - 0.115 * z;
  const massif = 26 * Math.exp(-(((x - 30) / 430) ** 2 + ((z + 380) / 300) ** 2));
  const bowl = -30 * Math.exp(-(((x + 60) / 300) ** 2 + ((z - 120) / 260) ** 2));
  const ridge = 18 * Math.exp(-(((x + 330) / 200) ** 2 + ((z - 120) / 420) ** 2));
  return ramp + massif + bowl + ridge;
}

/**
 * Shape the terrain around the loop: stamp the road's own heights outward with a smooth falloff and
 * blend them over the mountain field, adding fractal detail only away from the corridor. The roadbed
 * itself is pinned later by TerrainGrid.carve.
 */
function shapeTerrain(world) {
  const grid = world.grid;
  const road = world.roads[0];
  const config = world.config;
  const { size, cell, half } = grid;
  const weights = new Float32Array(size * size);
  const sums = new Float32Array(size * size);
  for (let i = 0; i < road.count; i += STAMP_STRIDE) {
    const cx = road.px[i];
    const cz = road.pz[i];
    const ch = road.py[i];
    const ix0 = Math.max(0, Math.floor((cx - INFLUENCE + half) / cell));
    const ix1 = Math.min(size - 1, Math.ceil((cx + INFLUENCE + half) / cell));
    const iz0 = Math.max(0, Math.floor((cz - INFLUENCE + half) / cell));
    const iz1 = Math.min(size - 1, Math.ceil((cz + INFLUENCE + half) / cell));
    for (let iz = iz0; iz <= iz1; iz += 1) {
      const dz = iz * cell - half - cz;
      const row = iz * size;
      for (let ix = ix0; ix <= ix1; ix += 1) {
        const dx = ix * cell - half - cx;
        const d2 = dx * dx + dz * dz;
        if (d2 > INFLUENCE * INFLUENCE) continue;
        const d = Math.sqrt(d2);
        const w = (1 - d / INFLUENCE) ** 2;
        weights[row + ix] += w;
        sums[row + ix] += w * ch;
      }
    }
  }
  const noise = new Noise2D(config.seed);
  const detail = (x, z) => noise.fbm(x / 210, z / 210, 4) * 13 + noise.value(x / 47, z / 47) * 2.2;
  for (let iz = 0; iz < size; iz += 1) {
    const z = grid.coordinate(iz);
    const row = iz * size;
    for (let ix = 0; ix < size; ix += 1) {
      const x = grid.coordinate(ix);
      const i = row + ix;
      const weight = weights[i];
      const t = weight > 0 ? smoothstep(0.22, 0.9, weight) : 0;
      const wild = mountain(x, z) + detail(x, z);
      grid.heights[i] = weight > 0 ? lerp(wild, sums[i] / weight, t) : wild;
    }
  }
  grid.updateRange();
}

/**
 * Guardrails where the touge is exposed: the outside of tight corners and any side whose ground
 * falls away past the carved bench. Runs are grown and short gaps closed so the rail reads continuous.
 */
function bankRails(world) {
  const road = world.roads[0];
  const grid = world.grid;
  const wanted = [new Uint8Array(road.count), new Uint8Array(road.count)];
  for (let i = 0; i < road.count; i += 1) {
    const tight = Math.abs(road.curvature[i]) > 1 / 60;
    for (let side = 0; side < 2; side += 1) {
      const sign = side === 0 ? -1 : 1;
      const x = road.px[i] + road.rx[i] * sign * 40;
      const z = road.pz[i] + road.rz[i] * sign * 40;
      const drop = road.py[i] - grid.heightAt(x, z);
      const outside = tight && (road.curvature[i] > 0 ? side === 0 : side === 1);
      if (drop > 3 || outside) wanted[side][i] = 1;
    }
  }
  const grow = Math.round(9 / road.spacing);
  for (let side = 0; side < 2; side += 1) {
    const flags = side === 0 ? road.railLeft : road.railRight;
    for (let i = 0; i < road.count; i += 1) {
      if (!wanted[side][i]) continue;
      for (let k = -grow; k <= grow; k += 1) {
        const j = ((i + k) % road.count + road.count) % road.count;
        flags[j] = 1;
      }
    }
  }
}

/** Place a tyre wall just outside a corner at chainage `s`, `count` stacks on the outside. */
function tyreWall(world, s, count = 5) {
  const road = world.roads[0];
  const frame = road.frameAt(s, {});
  const side = frame.curvature > 0 ? -1 : 1; // outside of the turn
  const lateral = side * (frame.halfWidth + 4.2);
  const along = road.spacing * 2.2;
  const tyres = [];
  for (let k = 0; k < count; k += 1) {
    const point = road.frameAt(s + (k - (count - 1) / 2) * along, {});
    const x = point.x + point.rx * lateral;
    const z = point.z + point.rz * lateral;
    tyres.push(x, z, 1.9);
  }
  return tyres;
}

/** Build the Sakura Touge world: the lap, its mountain, the gravel cut and the named sectors. */
export async function buildSakura(world, stage) {
  await stage(0.05, 'Surveying the blossom circuit');
  const loop = sakuraLoop();
  world.buildMapRoads({ roads: [loop] });
  const road = world.roads[0];
  const scale = road.length / loop.length;
  const marks = Object.fromEntries(Object.entries(loop.marks).map(([key, value]) => [key, value * scale]));
  marks.length = road.length;

  await stage(0.25, 'Raising the touge');
  shapeTerrain(world);

  await stage(0.5, 'Cutting the roadbed');
  await world.grid.carve(world.roads, [], world.config.road);
  bankRails(world);

  // Loose gravel through the canopy cut, back on tarmac at the summit crest.
  world.gravel = [marks.s3d, marks['north sweep']];

  // Tyre walls on the outside of the three hairpins and the wide S2 exit.
  const tyres = [];
  for (const key of ['hp1', 'hp2', 'hp3', 'S2 exit']) {
    tyres.push(...tyreWall(world, (marks[`${key}.from`] + marks[key]) / 2));
  }
  world.sakura = {
    marks,
    tyres,
    pagoda: { x: -150, z: -20 },
    fuji: { x: 120, y: 120, z: -2900, width: 2600, height: 820 },
    petalSeed: world.config.seed + 31,
  };
  world.staticObstacles = tyres.slice();
  world.setObstacles([]);

  world.buildRoutes();
  const labels = [
    ['Start bridge', marks.start + 40],
    ['Torii straight', marks.start + 220],
    ['Pagoda hairpins', (marks.hp1 + marks.hp2) / 2],
    ['Blossom canopy', (marks.s3a + marks.s3d) / 2],
    ['Summit crest', marks['north sweep']],
    ['Gravel cut', (marks.s3b + marks['north sweep']) / 2],
    ['Ridge sweepers', (marks['ridge a+'] + marks['ridge b']) / 2],
    ['River return', marks['south straight'] + 120],
  ];
  for (const [name, s] of labels) {
    const point = road.frameAt(s, {});
    world.labels.push({ name, x: point.x, z: point.z });
  }
  world.built = true;
  await stage(0.9, 'Planting the cherries');
  return world;
}
