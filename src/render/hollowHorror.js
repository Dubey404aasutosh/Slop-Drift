import { inDepot } from '../world/hollowDistricts.js';

// Map-wide roadside horror dressing built through instanced batching:
// wax candles with soft glowing flames, anatomical skeletons, jack-o'-lanterns,
// graveyards & open graves, gallows/gibbets with cages, scarecrows, ditched
// wrecks (with dying amber headlights), sunken skiffs, and stalking forest eyes.
const TAU = Math.PI * 2;

export function buildHorrorProps(world, place, random, clear, obstacles, cave) {
  const blocked = (x, z, r) => {
    for (let i = 0; i < obstacles.length; i += 3) {
      const dx = x - obstacles[i], dz = z - obstacles[i + 1];
      if (dx * dx + dz * dz < (r + obstacles[i + 2]) ** 2) return true;
    }
    return false;
  };
  const depot = (x, z) => world.depots.some(d => inDepot(x, z, d, 2));
  const nearSite = (x, z, r = 12) => Object.values(world.sites).some(s => Math.hypot(s.x - x, s.z - z) < r);
  const inCaveSpan = (road, s) => road.id === cave.roadId && s > cave.s0 - 64 && s < cave.s1 + 64;
  const rot = (x, z, yaw, dx, dz) => ({
    x: x + dx * Math.cos(yaw) + dz * Math.sin(yaw),
    z: z - dx * Math.sin(yaw) + dz * Math.cos(yaw),
  });

  function candle(x, z, yaw, y, spill = true) {
    const base = y ?? world.heightAt(x, z);
    const h = .22 + random() * .26;
    place('candle', x, base + h * .5, z, .13, h, .13, yaw);
    place('flame', x, base + h + .14, z, .28, .42, .28, yaw);
    if (spill) place('candleSpill', x, base + .04, z, 2.8, 1, 2.8, yaw);
  }
  function candleCluster(x, z, count, yaw, y) {
    for (let i = 0; i < count; i += 1) {
      const p = rot(x, z, yaw, (random() - .5) * .95, (random() - .5) * .95);
      candle(p.x, p.z, yaw + random() * .8, y, i < 2);
    }
  }
  function skeleton(x, z, yaw) {
    const y = world.heightAt(x, z);
    const at = (dx, dz) => rot(x, z, yaw, dx, dz);
    let p = at(0, .55);
    place('skull', p.x, y + .18, p.z, .34, .38, .3, yaw + .25);
    // Ribcage + spine + pelvis + arms & splayed legs.
    for (let i = 0; i < 4; i += 1) {
      p = at(0, .02 + i * .13);
      place('bone', p.x, y + .14, p.z, .46 - i * .03, .065, .11, yaw);
    }
    p = at(0, -.06);
    place('bone', p.x, y + .11, p.z, .09, .09, .74, yaw);
    p = at(0, -.44);
    place('bone', p.x, y + .13, p.z, .38, .12, .26, yaw);
    for (const side of [-1, 1]) {
      p = at(side * .31, .14);
      place('bone', p.x, y + .1, p.z, .085, .08, .66, yaw + side * .42);
      p = at(side * .19, -.78);
      place('bone', p.x, y + .09, p.z, .11, .08, .76, yaw + side * .22);
    }
  }
  function pumpkin(x, z, yaw, glow) {
    const y = world.heightAt(x, z), s = .88 + random() * .52;
    place('pumpkin', x, y + .24 * s, z, .92 * s, .55 * s, .92 * s, yaw);
    place('stem', x, y + .56 * s, z, .12, .22, .12, yaw);
    if (!glow) return;
    for (const side of [-1, 1]) {
      const p = rot(x, z, yaw, side * .16 * s, .42 * s);
      place('pumpkinFace', p.x, y + .29 * s, p.z, .12 * s, .09 * s, .03, yaw);
    }
    const mouth = rot(x, z, yaw, 0, .42 * s);
    place('pumpkinFace', mouth.x, y + .16 * s, mouth.z, .26 * s, .075 * s, .03, yaw);
    place('candleSpill', x, y + .04, z, 2.8, 1, 2.8, yaw);
  }
  function coffin(x, z, yaw) {
    const y = world.heightAt(x, z);
    place('wood', x, y + .2, z, .95, .4, 2.15, yaw);
    const lid = rot(x, z, yaw, .32, .05);
    place('wood', lid.x, y + .42, lid.z, .92, .08, 2.15, yaw + .14, .44);
    const sk = rot(x, z, yaw, 0, .55);
    place('skull', sk.x, y + .46, sk.z, .3, .34, .28, yaw + .3);
    const cPos = rot(x, z, yaw, -.65, -.6);
    candleCluster(cPos.x, cPos.z, 2, yaw);
  }
  function boneTotem(x, z, yaw) {
    const y = world.heightAt(x, z);
    place('wood', x, y + 1.05, z, .14, 2.1, .14, yaw);
    place('wood', x, y + 1.55, z, .95, .09, .09, yaw + .18, .12);
    place('skull', x, y + 2.18, z, .34, .38, .32, yaw + .25);
    place('crow', x + .35 * Math.cos(yaw), y + 1.62, z - .35 * Math.sin(yaw), .85, .85, .85, yaw);
    const cp = rot(x, z, yaw, 0, .55);
    candleCluster(cp.x, cp.z, 3, yaw);
  }
  function grave(x, z, yaw, cross, open = false) {
    const y = world.heightAt(x, z);
    place('mound', x, y + (open ? .02 : .07), z, 1.15, open ? .09 : .22, 2.2, yaw);
    place('grave', x, y + .62, z, .64, 1.15, .16, yaw + (random() - .5) * .12, (random() - .5) * .08);
    if (cross) {
      place('grave', x, y + 1.28, z, .13, .76, .13, yaw);
      place('grave', x, y + 1.4, z, .54, .12, .13, yaw);
    }
    if (random() < .35) place('crow', x, y + (cross ? 1.5 : 1.24), z, .82, .82, .82, yaw + random() * 2);
    if (open) {
      const p = rot(x, z, yaw, (random() - .5) * .2, .35);
      place('skull', p.x, y + .14, p.z, .28, .32, .26, yaw + .4);
      place('bone', p.x + .25, y + .22, p.z, .08, .44, .08, yaw, .35);
    }
  }
  function scarecrow(x, z, yaw) {
    const y = world.heightAt(x, z);
    place('wood', x, y + 1.25, z, .16, 2.5, .16, yaw);
    place('wood', x, y + 1.78, z, 1.8, .11, .11, yaw);
    place('scareBody', x, y + 1.48, z, .64, .9, .35, yaw);
    place('scareHead', x, y + 2.12, z, .38, .44, .38, yaw);
    place('scareHat', x, y + 2.4, z, .54, .34, .54, yaw);
    place('scareHat', x, y + 2.28, z, .94, .05, .94, yaw);
    // Faint glowing slit eyes in the burlap mask.
    for (const side of [-1, 1]) {
      const ep = rot(x, z, yaw, side * .09, .18);
      place('pumpkinFace', ep.x, y + 2.14, ep.z, .06, .035, .04, yaw);
    }
  }
  function gibbet(x, z, yaw) {
    const y = world.heightAt(x, z);
    // Tall timber gallows arm with iron cage + slumped bones + swaying amber lantern.
    place('wood', x, y + 2.5, z, .24, 5.0, .24, yaw);
    const arm = rot(x, z, yaw, 1.15, 0);
    place('wood', arm.x, y + 4.85, arm.z, 2.5, .22, .22, yaw);
    const brace = rot(x, z, yaw, .55, 0);
    place('wood', brace.x, y + 4.25, brace.z, 1.4, .14, .14, yaw, -.75);
    const drop = rot(x, z, yaw, 2.05, 0);
    place('iron', drop.x, y + 4.1, drop.z, .08, 1.5, .08, yaw);
    // Iron gibbet cage bars around a skeleton inside.
    for (const s of [-.34, .34]) for (const t of [-.34, .34]) {
      const b = rot(drop.x, drop.z, yaw, s, t);
      place('iron', b.x, y + 2.75, b.z, .06, 1.45, .06, yaw);
    }
    place('iron', drop.x, y + 3.45, drop.z, .74, .07, .74, yaw);
    place('iron', drop.x, y + 2.05, drop.z, .74, .07, .74, yaw);
    place('skull', drop.x, y + 3.05, drop.z, .28, .32, .26, yaw + .4);
    place('bone', drop.x, y + 2.55, drop.z, .32, .62, .18, yaw);
    // Perched crow & hanging dim lantern on the inner post.
    place('crow', arm.x, y + 5.0, arm.z, .95, .95, .95, yaw + .4);
    const lp = rot(x, z, yaw, .45, .15);
    place('lamp', lp.x, y + 4.42, lp.z, .26, .34, .26, yaw);
    place('candleSpill', drop.x, y + .04, drop.z, 3.6, 1, 3.6, yaw);
    obstacles.push(x, z, .45);
  }
  function skullCairn(x, z, yaw) {
    const y = world.heightAt(x, z);
    place('rock', x, y + .32, z, .95, .64, .95, yaw);
    place('rock', x, y + .78, z, .62, .48, .62, yaw + .8);
    place('skull', x, y + 1.15, z, .34, .38, .32, yaw);
    candle(x + .45 * Math.cos(yaw), z - .45 * Math.sin(yaw), yaw, y);
  }
  function car(x, z, yaw, roll = 0, dyingLight = false) {
    const y = world.heightAt(x, z);
    place('rust', x, y + .62, z, 1.85, .62, 4.25, yaw, roll);
    place('rust', x, y + 1.06, z, 1.58, .52, 2.1, yaw, roll);
    place('glass', x, y + 1.07, z, 1.62, .34, 1.4, yaw, roll);
    for (const side of [-1, 1]) for (const along of [-1.32, 1.32]) {
      const p = rot(x, z, yaw, side * .94, along);
      place('carWheel', p.x, y + .34, p.z, .28, .68, .68, yaw);
    }
    if (random() < .68) {
      const p = rot(x, z, yaw, -.35, -.1);
      place('skull', p.x, y + 1.08, p.z, .3, .32, .27, yaw + .6);
    }
    if (dyingLight) {
      const hl = rot(x, z, yaw, .6, 2.14);
      place('lamp', hl.x, y + .65, hl.z, .24, .18, .08, yaw);
      const beamSpot = rot(x, z, yaw, 1.4, 7.2);
      place('wreckSpill', beamSpot.x, world.heightAt(beamSpot.x, beamSpot.z) + .05, beamSpot.z, 7.8, 1, 11, yaw);
      const tl = rot(x, z, yaw, -.65, -2.14);
      place('redLamp', tl.x, y + .68, tl.z, .22, .12, .06, yaw);
    } else if (random() < .5) {
      const p = rot(x, z, yaw, 1.3, 1.7);
      candle(p.x, p.z, yaw);
    }
  }

  // 1) Roadside candle clusters (frequent ghost vigils across lonely roads).
  for (const road of world.roads) {
    if (road.id === 9) continue;
    const step = road.id <= 2 ? 26 + random() * 24 : 58 + random() * 52;
    for (let s = 24; s < road.length - 18; s += step) {
      if (inCaveSpan(road, s)) continue;
      const f = road.frameAt(s, {});
      const side = random() < .5 ? -1 : 1;
      const offset = side * (f.halfWidth + 1.35 + random() * 3.8);
      const x = f.x + offset * f.rx, z = f.z + offset * f.rz;
      if (!clear(x, z, .55) || depot(x, z) || blocked(x, z, 1.0)) continue;
      candleCluster(x, z, 2 + Math.floor(random() * 4), Math.atan2(f.tx, f.tz));
    }
  }

  // 2) Skull warning cairns & bone totems on the cave approaches (s0 - 52..s0 and s1..s1 + 52).
  for (const [sBase, dir] of [[cave.s0, -1], [cave.s1, 1]]) {
    for (const d of [14, 28, 44]) {
      const f = world.roads[cave.roadId].frameAt(sBase + dir * d, {});
      const side = d === 28 ? 1 : -1;
      const x = f.x + side * (f.halfWidth + 2.1) * f.rx;
      const z = f.z + side * (f.halfWidth + 2.1) * f.rz;
      if (clear(x, z, .7) && !blocked(x, z, .9)) {
        if (d === 28) boneTotem(x, z, Math.atan2(-dir * f.tx, -dir * f.tz));
        else skullCairn(x, z, Math.atan2(-dir * f.tx, -dir * f.tz));
      }
    }
  }

  // 3) Skeletons, glowing jack-o'-lanterns, bone totems, open coffins & skull cairns.
  for (const road of world.roads.slice(0, 3)) {
    for (let s = 55; s < road.length - 30; s += 64 + random() * 58) {
      if (inCaveSpan(road, s)) continue;
      const f = road.frameAt(s, {});
      const side = random() < .5 ? -1 : 1;
      const offset = side * (f.halfWidth + 1.6 + random() * 5.8);
      const x = f.x + offset * f.rx, z = f.z + offset * f.rz;
      if (!clear(x, z, 1.0) || depot(x, z) || blocked(x, z, 1.4) || nearSite(x, z, 9)) continue;
      const roll = random();
      const yaw = Math.atan2(-side * f.rx, -side * f.rz) + (random() - .5) * .6;
      if (roll < .32) {
        skeleton(x, z, random() * TAU);
        candleCluster(x, z, 2, yaw);
      } else if (roll < .64) {
        pumpkin(x, z, yaw, random() < .86);
        candleCluster(x, z, 2, random() * TAU);
      } else if (roll < .82) {
        boneTotem(x, z, yaw);
      } else {
        skullCairn(x, z, random() * TAU);
      }
    }
  }
  for (const road of world.roads.slice(0, 3)) {
    for (let s = 88; s < road.length - 30; s += 82 + random() * 72) {
      if (inCaveSpan(road, s)) continue;
      const f = road.frameAt(s, {});
      const side = random() < .5 ? -1 : 1;
      const offset = side * (f.halfWidth + 2.0 + random() * 6.5);
      const x = f.x + offset * f.rx, z = f.z + offset * f.rz;
      if (!clear(x, z, 1.15) || depot(x, z) || blocked(x, z, 1.55) || nearSite(x, z, 11)) continue;
      const r = random();
      if (r < .58) pumpkin(x, z, Math.atan2(-side * f.rx, -side * f.rz), true);
      else if (r < .78) coffin(x, z, Math.atan2(f.tx, f.tz) + (random() - .5) * .4);
      else candleCluster(x, z, 3 + Math.floor(random() * 3), random() * TAU);
    }
  }

  // 4) Gallows & hanging iron gibbets at lonely bends and junctions.
  for (const [rid, s, side] of [
    [0, 1220, 1], [0, 2950, -1], [1, 790, 1], [2, 1320, 1],
    [2, 2240, 1], [2, 3550, -1], [2, 4760, -1],
  ]) {
    const f = world.roads[rid].frameAt(s, {});
    const off = side * (f.halfWidth + 4.4);
    const x = f.x + off * f.rx, z = f.z + off * f.rz;
    if (clear(x, z, 1.5) && !depot(x, z) && !blocked(x, z, 1.8) && !nearSite(x, z, 16)) {
      gibbet(x, z, Math.atan2(-side * f.rx, -side * f.rz) + (random() - .5) * .35);
    }
  }

  // 5) Graveyards with iron gates & open graves (church, station, and outer hills).
  const church = world.sites.church;
  for (let i = 0; i < 2; i += 1) {
    const yaw = Math.atan2(church.tx, church.tz);
    const ox = (i - .5) * 20, oz = 9 + i * 7.5;
    const cx = church.x + ox * church.tx + oz * church.rx * Math.sign(church.offset);
    const cz = church.z + ox * church.tz + oz * church.rz * Math.sign(church.offset);
    for (let j = 0; j < 7; j += 1) {
      const p = rot(cx, cz, yaw, (j - 3) * 2.1, (random() - .5) * 3.4);
      if (clear(p.x, p.z, .6)) grave(p.x, p.z, yaw + (random() - .5) * .35, random() < .45, j === 2 && i === 0);
    }
    // Broken cemetery iron fence posts.
    for (const fy of [-3.2, 3.2]) {
      const fp = rot(cx, cz, yaw, -7.2, fy);
      place('iron', fp.x, world.heightAt(fp.x, fp.z) + .9, fp.z, .16, 1.8, .16, yaw);
    }
    candleCluster(cx, cz, 4, yaw);
  }
  const rail = world.sites.rail;
  for (let i = 0; i < 2; i += 1) {
    const yaw = Math.atan2(rail.tx, rail.tz);
    const cx = rail.x + (i - .5) * 34 * rail.tx + (14 + i * 8) * rail.rx * Math.sign(rail.offset);
    const cz = rail.z + (i - .5) * 34 * rail.tz + (14 + i * 8) * rail.rz * Math.sign(rail.offset);
    for (let j = 0; j < 5; j += 1) {
      const p = rot(cx, cz, yaw, (j - 2) * 2.2, (random() - .5) * 4);
      if (clear(p.x, p.z, .6)) grave(p.x, p.z, yaw + (random() - .5) * .4, random() < .35, j === 3 && i === 1);
    }
  }
  for (let i = 0; i < 6; i += 1) {
    const s = 300 + random() * (world.roads[2].length - 600);
    if (inCaveSpan(world.roads[2], s)) continue;
    const f = world.roads[2].frameAt(s, {});
    const side = random() < .5 ? -1 : 1;
    const offset = side * (f.halfWidth + 5.2 + random() * 11);
    const cx = f.x + offset * f.rx, cz = f.z + offset * f.rz;
    if (depot(cx, cz) || nearSite(cx, cz, 20)) continue;
    const yaw = Math.atan2(f.tx, f.tz);
    for (let j = 0; j < 4; j += 1) {
      const p = rot(cx, cz, yaw, (j - 1.5) * 2.1, (random() - .5) * 3);
      if (clear(p.x, p.z, .6) && !blocked(p.x, p.z, .8)) grave(p.x, p.z, yaw, random() < .5, j === 1 && i % 2 === 0);
    }
    if (clear(cx, cz + 2.4, .8) && !blocked(cx, cz + 2.4, 1.0)) coffin(cx, cz + 2.4, yaw + .25);
    candleCluster(cx, cz, 3, yaw);
  }

  // 6) Scarecrows in the fields & ditched abandoned cars (some with dying headlights).
  for (let i = 0; i < 12; i += 1) {
    const road = world.roads[i % 3], s = 180 + random() * (road.length - 360);
    if (inCaveSpan(road, s)) continue;
    const f = road.frameAt(s, {});
    const side = random() < .5 ? -1 : 1;
    const offset = side * (f.halfWidth + 4.8 + random() * 14);
    const x = f.x + offset * f.rx, z = f.z + offset * f.rz;
    if (!clear(x, z, 1.4) || depot(x, z) || blocked(x, z, 1.8) || nearSite(x, z, 15)) continue;
    scarecrow(x, z, Math.atan2(-side * f.rx, -side * f.rz) + (random() - .5) * .5);
    if (random() < .5) candleCluster(x, z, 2, random() * TAU);
  }
  for (let i = 0; i < 7; i += 1) {
    const road = world.roads[i % 3], s = 260 + random() * (road.length - 520);
    if (inCaveSpan(road, s)) continue;
    const f = road.frameAt(s, {});
    const side = random() < .5 ? -1 : 1;
    const offset = side * (f.halfWidth + 3.5 + random() * 5.8);
    const x = f.x + offset * f.rx, z = f.z + offset * f.rz;
    if (!clear(x, z, 1.4) || depot(x, z) || blocked(x, z, 2) || nearSite(x, z, 16)) continue;
    car(x, z, Math.atan2(f.tx, f.tz) + (random() - .5) * .7, random() < .25 ? .7 : 0, i % 3 === 0);
  }

  // 7) Haunted pumpkin patch & abandoned blood-ritual campsite near the station.
  const patch = { x: rail.x + 26 * rail.tx + 24 * rail.rx * Math.sign(rail.offset), z: rail.z + 26 * rail.tz + 24 * rail.rz * Math.sign(rail.offset) };
  for (let i = 0; i < 14; i += 1) {
    const x = patch.x + (random() - .5) * 14, z = patch.z + (random() - .5) * 10;
    if (clear(x, z, .4) && !blocked(x, z, .7)) pumpkin(x, z, random() * TAU, random() < .65);
  }
  candleCluster(patch.x, patch.z, 5, random() * TAU);
  const camp = { x: rail.x - 34 * rail.tx + 26 * rail.rx * Math.sign(rail.offset), z: rail.z - 34 * rail.tz + 26 * rail.rz * Math.sign(rail.offset) };
  const campY = world.heightAt(camp.x, camp.z);
  if (clear(camp.x, camp.z, 3) && !blocked(camp.x, camp.z, 3)) {
    place('scareBody', camp.x, campY + .62, camp.z, 3.2, 1.25, 2.4, random() * TAU);
    place('scareHat', camp.x, campY + 1.26, camp.z, 3.6, .06, 2.8, random() * TAU);
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * TAU;
      place('grave', camp.x + Math.cos(a) * .8, campY + .12, camp.z + Math.sin(a) * .8, .34, .24, .34);
    }
    candleCluster(camp.x, camp.z, 4, random() * TAU);
    skeleton(camp.x + 2.4, camp.z + 1.2, random() * TAU);
  }

  // 8) Haunted Waterfront: pier lanterns & a half-sunk rotting skiff in the creek.
  const wharf = world.sites.wharf;
  if (wharf) {
    const wx = wharf.x - wharf.rx * 20, wz = wharf.z - wharf.rz * 20;
    const wy = world.creek?.y ?? (wharf.y - .5);
    const wyaw = Math.atan2(wharf.tx, wharf.tz);
    place('wood', wx + wharf.tx * 5.2, wy + .05, wz + wharf.tz * 5.2, 1.5, .45, 4.2, wyaw + .25, .28);
    candle(wx + wharf.tx * 4.8, wz + wharf.tz * 4.8, wyaw, wy + .28, true);
    for (const j of [6, 14, 20]) {
      const px = wharf.x - wharf.rx * j + wharf.tx * 1.6;
      const pz = wharf.z - wharf.rz * j + wharf.tz * 1.6;
      place('wood', px, wharf.y + .7, pz, .12, 1.5, .12);
      place('lamp', px, wharf.y + 1.48, pz, .24, .28, .24);
    }
  }

  // 9) Stalking ghostly eyes peering out from dark roadside woods (vanish on approach).
  const forestEyes = [];
  for (const road of world.roads.slice(0, 3)) {
    for (let s = 130; s < road.length - 80; s += 210 + random() * 140) {
      if (inCaveSpan(road, s)) continue;
      const f = road.frameAt(s, {});
      const side = random() < .5 ? -1 : 1;
      const off = side * (f.halfWidth + 7.5 + random() * 6.5);
      const x = f.x + off * f.rx, z = f.z + off * f.rz;
      if (!clear(x, z, 1.5) || depot(x, z) || nearSite(x, z, 22)) continue;
      forestEyes.push({ x, y: world.heightAt(x, z) + 1.3 + random() * .9, z, rx: f.tx, rz: f.tz });
    }
  }
  return forestEyes;
}
