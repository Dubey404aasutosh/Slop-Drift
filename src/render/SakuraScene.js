// Sakura Touge scenery: the whole set is generated in code around the built lap. Vermilion torii
// over the start straight, a five-storey pagoda above the hairpins, stone toro lanterns every 25 m,
// rally chevrons and tyre walls, a timber start bridge and grandstand, sakura orchards, drifting
// petals, canopy light shafts and Mount Fuji on the northern horizon.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createRandom } from '../world/noise.js';
import { shaftMaterial } from './junglePlants.js';

const PALETTE = Object.freeze({
  petal: 0xf4b6c2,
  rose: 0xd97b93,
  blush: 0xffd7de,
  vermilion: 0xc82829,
  amber: 0xffb347,
  cobalt: 0x2b4c7e,
  bark: 0x4a3230,
  stone: 0x8a8478,
  timber: 0x6b4a33,
  roof: 0x2a2530,
  rubber: 0x1a1a1c,
  concrete: 0x9a958c,
  plaster: 0xe9e2d3,
  paper: 0xf6e8c8,
  indigo: 0x27364f,
  wood: 0x3b2a22,
});

const UP = new THREE.Vector3(0, 1, 0);
const scratchMatrix = new THREE.Matrix4();
const scratchPosition = new THREE.Vector3();
const scratchQuaternion = new THREE.Quaternion();
const scratchScale = new THREE.Vector3();
const scratchColor = new THREE.Color();

/** Yaw that turns a prop's local +X axis onto the road's right vector (rx, rz). */
function alongYaw(rx, rz) {
  return Math.atan2(-rz, rx);
}

/** Yaw that turns a prop's local -Z axis onto (dx, dz). */
function faceYaw(dx, dz) {
  return Math.atan2(-dx, -dz);
}

/** Collects geometry per material and merges each bucket into one mesh. */
class Kit {
  constructor() {
    this.parts = new Map();
  }

  add(geometry, material, x = 0, y = 0, z = 0, ry = 0) {
    if (x || y || z || ry) {
      scratchMatrix.compose(scratchPosition.set(x, y, z), scratchQuaternion.setFromAxisAngle(UP, ry), scratchScale.set(1, 1, 1));
      geometry.applyMatrix4(scratchMatrix);
    }
    let list = this.parts.get(material);
    if (!list) this.parts.set(material, list = []);
    list.push(geometry);
    return this;
  }

  box(w, h, d, material, x, y, z, ry = 0) {
    return this.add(new THREE.BoxGeometry(w, h, d), material, x, y, z, ry);
  }

  cylinder(rTop, rBottom, h, segments, material, x, y, z, ry = 0) {
    return this.add(new THREE.CylinderGeometry(rTop, rBottom, h, segments), material, x, y, z, ry);
  }

  /** Merged geometries, one per material: [{ material, geometry }]. */
  merge() {
    const out = [];
    for (const [material, list] of this.parts) {
      const geometry = mergeGeometries(list, false);
      for (const part of list) part.dispose();
      out.push({ material, geometry });
    }
    this.parts.clear();
    return out;
  }

  /** Move every part of another kit into this one, transformed by `matrix`. */
  absorb(other, matrix) {
    for (const [material, list] of other.parts) {
      let bucket = this.parts.get(material);
      if (!bucket) this.parts.set(material, bucket = []);
      for (const geometry of list) {
        geometry.applyMatrix4(matrix);
        bucket.push(geometry);
      }
    }
    other.parts.clear();
    return this;
  }
}

export class SakuraScene {
  constructor({ world, quality }) {
    this.world = world;
    this.group = new THREE.Group();
    this.group.name = 'Sakura Touge';
    this.disposables = [];
    this.anisotropy = Math.max(1, Math.min(8, quality?.anisotropy ?? 4));
    this.trees = quality?.trees ?? 1;
    this.shadows = !quality || (quality.shadowMapSize ?? 0) > 0;
    this.random = createRandom(world.config.seed + 7);
    this.road = world.roads[0];
    this.marks = world.sakura.marks;
    this.time = 0;
    this.night = false;

    this.materials = this.makeMaterials();
    this.clearings = [];
    this.obstacles = [];
    this.buildBackdrop();
    this.buildVillage();
    this.buildShrine();
    this.buildTempleGate();
    this.buildPagoda();
    this.buildGrandstand();
    this.buildStartBridge();
    this.buildOrchard();
    this.buildTorii();
    this.buildLanterns();
    this.buildChevrons();
    this.buildTyreWalls();
    this.buildShafts();
    this.buildPetalLitter();
    this.buildPetals();
    // Everything solid the scene placed, so the car cannot drive through a trunk or a temple.
    this.world.setObstacles?.(this.obstacles);
  }

  track(resource) {
    this.disposables.push(resource);
    return resource;
  }

  frameAt(s, out = {}) {
    return this.road.frameAt(s, out);
  }

  groundAt(x, z, reference = 0) {
    const ground = {};
    this.world.sampleGround(x, z, ground, reference);
    return ground;
  }

  makeMaterials() {
    const standard = (options) => this.track(new THREE.MeshStandardMaterial(options));
    return {
      bark: standard({ color: PALETTE.bark, roughness: 0.94, metalness: 0 }),
      blossom: standard({ color: 0xffffff, roughness: 0.82, metalness: 0, flatShading: true }),
      vermilion: standard({ color: PALETTE.vermilion, roughness: 0.58, metalness: 0.05 }),
      stone: standard({ color: PALETTE.stone, roughness: 0.95, metalness: 0 }),
      timber: standard({ color: PALETTE.timber, roughness: 0.9, metalness: 0 }),
      roof: standard({ color: PALETTE.roof, roughness: 0.72, metalness: 0.08 }),
      gold: standard({ color: PALETTE.amber, roughness: 0.34, metalness: 0.8 }),
      rubber: standard({ color: PALETTE.rubber, roughness: 0.92, metalness: 0 }),
      concrete: standard({ color: PALETTE.concrete, roughness: 0.9, metalness: 0 }),
      seat: standard({ color: PALETTE.cobalt, roughness: 0.8, metalness: 0 }),
      plaster: standard({ color: PALETTE.plaster, roughness: 0.92, metalness: 0 }),
      paper: standard({ color: PALETTE.paper, roughness: 0.85, emissive: PALETTE.amber, emissiveIntensity: 0.22 }),
      indigo: standard({ color: PALETTE.indigo, roughness: 0.9, metalness: 0 }),
      wood: standard({ color: PALETTE.wood, roughness: 0.85, metalness: 0 }),
      lantern: this.track(new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false })),
    };
  }

  /** One instanced mesh from [{ x, y, z, yaw, scale, color }] placements. */
  instance(source, material, placements, { cast = false, receive = true, name = 'instance' } = {}) {
    if (!placements.length) return null;
    const mesh = new THREE.InstancedMesh(source, material, placements.length);
    mesh.name = name;
    placements.forEach((place, index) => {
      scratchQuaternion.setFromAxisAngle(UP, place.yaw || 0);
      scratchPosition.set(place.x, place.y, place.z);
      const scale = place.scale ?? 1;
      scratchScale.set(place.sx ?? scale, place.sy ?? scale, place.sz ?? scale);
      mesh.setMatrixAt(index, scratchMatrix.compose(scratchPosition, scratchQuaternion, scratchScale));
      if (place.color !== undefined) mesh.setColorAt(index, scratchColor.setHex(place.color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    mesh.castShadow = cast && this.shadows;
    mesh.receiveShadow = receive && this.shadows;
    this.group.add(mesh);
    return mesh;
  }

  // ------------------------------------------------------------------ backdrop

  buildBackdrop() {
    const fuji = this.world.sakura.fuji;
    const width = fuji.width;
    const height = fuji.height;
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const silhouette = () => {
      ctx.beginPath();
      ctx.moveTo(-20, 512);
      ctx.bezierCurveTo(190, 440, 380, 275, 462, 158);
      ctx.quadraticCurveTo(512, 108, 562, 158);
      ctx.bezierCurveTo(644, 275, 834, 440, 1044, 512);
      ctx.closePath();
      ctx.fill();
    };
    const body = ctx.createLinearGradient(0, 110, 0, 512);
    body.addColorStop(0, '#f6e7ee');
    body.addColorStop(0.3, '#dcc4d6');
    body.addColorStop(0.66, '#9c93b0');
    body.addColorStop(1, '#77839f');
    ctx.fillStyle = body;
    silhouette();
    // Snow cap with ravines running down the flanks.
    ctx.save();
    ctx.clip();
    const snow = ctx.createLinearGradient(0, 105, 0, 330);
    snow.addColorStop(0, '#fffafc');
    snow.addColorStop(0.55, '#f2e2ec');
    snow.addColorStop(1, 'rgba(242,226,236,0)');
    ctx.fillStyle = snow;
    ctx.fillRect(380, 90, 320, 260);
    ctx.globalAlpha = 0.5;
    for (let k = 0; k < 12; k++) {
      const x = 430 + k * 15;
      ctx.strokeStyle = '#b9a9c4';
      ctx.lineWidth = 2 + (k % 3);
      ctx.beginPath();
      ctx.moveTo(x, 190 + (k % 4) * 12);
      ctx.lineTo(x + (k - 6) * 5, 300 + (k % 5) * 18);
      ctx.stroke();
    }
    ctx.restore();
    const texture = this.track(new THREE.CanvasTexture(canvas));
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = this.anisotropy;
    const material = this.track(new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, fog: false, toneMapped: false }));
    const plane = new THREE.Mesh(this.track(new THREE.PlaneGeometry(width, height)), material);
    plane.name = 'Mount Fuji';
    plane.position.set(fuji.x, fuji.y, fuji.z);
    plane.renderOrder = -5;
    this.group.add(plane);
  }

  // ------------------------------------------------------------------ village and shrines

  /** A roadside site at chainage `s`, `lateral` metres right of the centreline, facing the road. */
  site(s, lateral) {
    const frame = this.frameAt(s, {});
    const x = frame.x + frame.rx * lateral;
    const z = frame.z + frame.rz * lateral;
    const y = this.world.grid.heightAt(x, z);
    return { x, y, z, yaw: faceYaw(frame.x - x, frame.z - z), frame };
  }

  /** Keep trees out of a footprint. */
  clearing(x, z, radius) {
    this.clearings.push({ x, z, radius });
  }

  /** A solid prop the car should hit: a circle in plan. */
  solid(x, z, radius) {
    this.obstacles.push(x, z, radius);
  }

  /** Lowest ground under a footprint, so a building is never left floating on a slope. */
  footing(site, width, depth) {
    const cos = Math.cos(site.yaw);
    const sin = Math.sin(site.yaw);
    let low = site.y;
    for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const lx = u * width / 2;
      const lz = v * depth / 2;
      low = Math.min(low, this.world.grid.heightAt(site.x + lx * cos + lz * sin, site.z - lx * sin + lz * cos));
    }
    return low;
  }

  /** A gabled roof: two pitched slabs meeting at a ridge along local X, eaves at `eaveY`. */
  gable(kit, material, width, depth, eaveY, pitch = 0.5, overhang = 1.3, cx = 0, cz = 0) {
    const slope = depth / 2 / Math.cos(pitch) + overhang;
    const ridgeY = eaveY + (depth / 2) * Math.tan(pitch);
    for (const dir of [-1, 1]) {
      const slab = new THREE.BoxGeometry(width, 0.24, slope);
      slab.rotateX(dir * pitch);
      kit.add(slab, material, cx, ridgeY - (slope / 2) * Math.sin(pitch), cz + dir * (slope / 2) * Math.cos(pitch));
    }
    kit.box(width + 0.4, 0.32, 0.5, material, cx, ridgeY + 0.08, cz);
    return ridgeY;
  }

  /** Merge a local kit into the shared village kit at a site. */
  place(kit, local, site, width = 12, depth = 10, { sink = 0.25 } = {}) {
    const y = this.footing(site, width, depth) - sink;
    kit.absorb(local, new THREE.Matrix4().makeTranslation(site.x, y, site.z).multiply(new THREE.Matrix4().makeRotationY(site.yaw)));
  }

  /** A timber townhouse: stone plinth, plaster walls, dark frame, tiled gable, noren and chochin. */
  machiya(kit, site, { width = 9, depth = 7, storeys = 2, lanterns = true } = {}) {
    const local = new Kit();
    const { plaster, timber, roof, stone, wood, indigo, paper } = this.materials;
    const w = width;
    const d = depth;
    local.box(w + 0.7, 1.1, d + 0.7, stone, 0, 0.35, 0);
    local.box(w, 3.1, d, plaster, 0, 2.25, 0);
    for (const x of [-w / 2 + 0.3, 0, w / 2 - 0.3]) local.box(0.3, 3.2, 0.3, timber, x, 2.2, -d / 2 - 0.05);
    local.box(w + 0.4, 0.34, 0.42, timber, 0, 3.85, -d / 2 - 0.02);
    local.box(2.5, 2.5, 0.18, wood, 0, 1.6, -d / 2 - 0.12);
    local.box(2.1, 0.8, 0.08, indigo, 0, 2.4, -d / 2 - 0.24);
    let eave = 4.3;
    if (storeys > 1) {
      local.box(w * 0.95, 2.6, d * 0.9, plaster, 0, 5.3, 0.15);
      local.box(w * 0.82, 1.1, 0.14, wood, 0, 5.35, -d / 2 + 0.05);
      for (let x = -w * 0.4; x <= w * 0.4; x += 0.75) local.box(0.1, 1.15, 0.16, timber, x, 5.35, -d / 2 - 0.02);
      eave = 6.75;
    }
    this.gable(local, roof, w + 1.6, d + 0.8, eave, 0.52, 1.5);
    if (lanterns) for (const x of [-w / 2 + 1.1, w / 2 - 1.1]) local.box(0.42, 0.6, 0.42, paper, x, eave - 0.65, -d / 2 - 0.5);
    this.place(kit, local, site, w + 2, d + 2);
    this.clearing(site.x, site.z, Math.max(w, d) * 0.95);
    this.solid(site.x, site.z, Math.max(w, d) * 0.44);
  }

  /** The village on either side of the start straight, plus a storehouse and a tea house. */
  buildVillage() {
    const kit = new Kit();
    this.machiya(kit, this.site(70, 31), { width: 8, depth: 6.5, storeys: 1 });
    this.machiya(kit, this.site(140, 41), { width: 10, depth: 7.5 });
    this.machiya(kit, this.site(176, 37), { width: 8.5, depth: 7 });
    this.machiya(kit, this.site(252, -33), { width: 9.5, depth: 7 });
    this.machiya(kit, this.site(292, -31), { width: 8, depth: 6.5, storeys: 1 });
    this.machiya(kit, this.site(334, -37), { width: 10.5, depth: 7.5 });
    this.machiya(kit, this.site(370, -34), { width: 8, depth: 6, storeys: 1 }); // tea house by the shrine path
    for (const { material, geometry } of kit.merge()) {
      this.track(geometry);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.name = 'Village';
      mesh.castShadow = this.shadows;
      mesh.receiveShadow = this.shadows;
      this.group.add(mesh);
    }
  }

  /** A hillside shrine: stone platform, vermilion hall, big gabled roof, temizuya, komainu, shimenawa. */
  buildShrine() {
    const site = this.site(398, -58);
    const kit = new Kit();
    const { vermilion, roof, stone, gold, plaster, timber, paper } = this.materials;
    kit.box(20, 1.6, 15, stone, 0, 0.8, 0);
    for (let step = 0; step < 4; step += 1) kit.box(7, 0.4, 1.2, stone, 0, 0.2 + step * 0.4, -7.8 - step * 1.1);
    kit.box(12.6, 0.4, 9.4, timber, 0, 1.8, 0.4);
    kit.box(11, 3.6, 8, plaster, 0, 3.4, 0.6);
    for (const x of [-5.4, -1.8, 1.8, 5.4]) kit.cylinder(0.28, 0.3, 4.0, 8, vermilion, x, 3.4, -3.6);
    for (const x of [-5.4, 5.4]) kit.cylinder(0.28, 0.3, 4.0, 8, vermilion, x, 3.4, 3.4);
    kit.box(13, 0.26, 0.26, vermilion, 0, 5.2, -4.4);
    kit.box(13, 0.26, 0.26, vermilion, 0, 2.1, -4.4);
    for (let k = 0; k < 6; k += 1) kit.box(0.12, 1.0, 0.12, vermilion, -6 + k * 2.4, 2.55, -4.4);
    this.gable(kit, roof, 15.5, 11.5, 5.6, 0.56, 2.4);
    kit.box(3.2, 0.16, 0.16, gold, 0, 8.6, 0);
    // Shimenawa rope with paper shide, and the bell.
    const rope = new THREE.CylinderGeometry(0.22, 0.22, 9.4, 8);
    rope.rotateZ(Math.PI / 2);
    kit.add(rope, timber, 0, 4.5, -4.55);
    for (let k = -2; k <= 2; k += 1) kit.box(0.3, 0.7, 0.1, paper, k * 1.8, 3.9, -4.55);
    kit.add(new THREE.SphereGeometry(0.4, 8, 6), gold, 0, 3.6, -4.6);
    // Temizuya: four posts, a small roof, a water basin.
    for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) kit.box(0.24, 2.6, 0.24, vermilion, 9.5 + x, 1.3, -11 + z);
    this.gable(kit, roof, 5.4, 5.4, 2.7, 0.5, 0.8, 9.5, -11);
    kit.box(3.2, 0.8, 2.2, stone, 9.5, 0.9, -11);
    // Komainu guardians on their plinths.
    for (const side of [-1, 1]) {
      kit.box(1.3, 1.2, 1.3, stone, side * 6.4, 0.6, -9.4);
      kit.add(new THREE.SphereGeometry(0.62, 8, 6), stone, side * 6.4, 1.9, -9.4);
      kit.box(0.5, 0.5, 0.8, stone, side * 6.4, 1.5, -9.9);
    }
    // Two stone lanterns flanking the steps.
    for (const side of [-1, 1]) {
      kit.box(0.8, 0.24, 0.8, stone, side * 4.2, 0.12, -6.6);
      kit.cylinder(0.16, 0.22, 1.1, 6, stone, side * 4.2, 0.79, -6.6);
      kit.box(0.55, 0.44, 0.55, stone, side * 4.2, 1.56, -6.6);
      kit.add(new THREE.ConeGeometry(0.5, 0.3, 4), stone, side * 4.2, 1.93, -6.6, Math.PI / 4);
    }
    const y = this.footing(site, 20, 15) - 0.4;
    for (const { material, geometry } of kit.merge()) {
      geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(site.x, y, site.z).multiply(new THREE.Matrix4().makeRotationY(site.yaw)));
      this.track(geometry);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.name = 'Hillside shrine';
      mesh.castShadow = this.shadows;
      mesh.receiveShadow = this.shadows;
      this.group.add(mesh);
    }
    this.clearing(site.x, site.z, 22);
    this.solid(site.x, site.z, 9.5);
    // The shrine's own torii stands between it and the road.
    const gate = this.site(398, -32);
    (this.extraTorii ??= []).push({ x: gate.x, y: gate.y, z: gate.z, yaw: gate.yaw, scale: 1.35 });
  }

  /** A two-storey temple gate (sanmon) with white walls, vermilion pillars and a wide tiled roof. */
  buildTempleGate() {
    const site = this.site(240, 55);
    const kit = new Kit();
    const { vermilion, roof, stone, plaster, timber, gold } = this.materials;
    kit.box(16, 1.1, 10, stone, 0, 0.55, 0);
    for (const x of [-5.6, -1.9, 1.9, 5.6]) for (const z of [-3.2, 3.2]) kit.cylinder(0.34, 0.4, 5.2, 8, vermilion, x, 3.7, z);
    kit.box(13, 0.4, 7.4, timber, 0, 5.0, 0);
    kit.box(11.4, 1.8, 6.6, plaster, 0, 6.1, 0);
    kit.box(4.2, 2.6, 0.4, timber, 0, 3.4, -3.4);
    kit.box(12.6, 0.3, 0.3, vermilion, 0, 3.7, -3.5);
    kit.box(13.2, 0.22, 0.22, vermilion, 0, 5.35, -3.6);
    for (let k = -3; k <= 3; k += 1) kit.box(0.14, 0.8, 0.14, vermilion, k * 1.8, 5.0, -3.6);
    this.gable(kit, roof, 19.5, 12.5, 7.2, 0.5, 2.6);
    kit.box(3.4, 1.0, 0.2, gold, 0, 6.4, -3.7);
    const y = this.footing(site, 16, 10) - 0.3;
    for (const { material, geometry } of kit.merge()) {
      geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(site.x, y, site.z).multiply(new THREE.Matrix4().makeRotationY(site.yaw)));
      this.track(geometry);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.name = 'Temple gate';
      mesh.castShadow = this.shadows;
      mesh.receiveShadow = this.shadows;
      this.group.add(mesh);
    }
    this.clearing(site.x, site.z, 16);
    this.solid(site.x, site.z, 8);
  }

  // ------------------------------------------------------------------ trees

  buildOrchard() {
    const road = this.road;
    const random = this.random;
    const grid = this.world.grid;
    const at = {};
    const target = Math.round(1250 * this.trees);
    const placements = [];
    const push = (x, z, scale) => {
      for (const clearing of this.clearings) if (Math.hypot(x - clearing.x, z - clearing.z) < clearing.radius) return;
      const y = grid.heightAt(x, z);
      placements.push({ x, y: y - 0.25, z, yaw: random() * Math.PI * 2, scale });
      if (road.locate(x, z, at) && at.distance < 60) this.obstacles.push(x, z, 0.3 * scale + 0.12);
    };
    // A cherry avenue hugging the lap: dense, near the verge, alternating sides.
    for (let s = 30; s < road.length - 20; s += 13) {
      const frame = road.frameAt(s, {});
      for (const side of [-1, 1]) {
        if (random() < 0.35) continue;
        const lateral = side * (frame.halfWidth + 9 + random() * 26);
        const x = frame.x + frame.rx * lateral;
        const z = frame.z + frame.rz * lateral;
        if (road.locate(x, z, at) && at.distance < at.halfWidth + 5) continue;
        push(x, z, 0.75 + random() * 0.7);
      }
    }
    // Then the mountain forest, thinner away from the road.
    let guard = 0;
    while (placements.length < target && guard++ < target * 25) {
      const x = (random() * 2 - 1) * (grid.half - 24);
      const z = (random() * 2 - 1) * (grid.half - 24);
      const nearRoad = road.locate(x, z, at);
      if (nearRoad && at.distance < at.halfWidth + 6) continue;
      if (Math.hypot(x - this.world.sakura.pagoda.x, z - this.world.sakura.pagoda.z) < 26) continue;
      if (random() > (nearRoad ? 0.55 : 0.2)) continue;
      push(x, z, 0.6 + random() * 0.9);
    }

    // A trunk near the road is solid; the rest of the mountain is scenery only.
    this.treePlacements = placements;

    // A trunk and a blossom cloud, both instanced once for the whole orchard.
    const trunk = new THREE.CylinderGeometry(0.16, 0.3, 1, 6).translate(0, 0.5, 0);
    const blobs = [];
    const cloud = [[0, 1.02, 0, 1.5], [-0.7, 0.86, 0.35, 1.1], [0.62, 0.78, -0.4, 1.05], [0.15, 0.7, 0.7, 0.9]];
    for (const [x, y, z, r] of cloud) blobs.push(new THREE.IcosahedronGeometry(r, 0).translate(x, y, z));
    const canopy = mergeGeometries(blobs, false);
    for (const blob of blobs) blob.dispose();
    this.track(trunk);
    this.track(canopy);
    this.instance(trunk, this.materials.bark, placements.map((place) => ({ ...place, sy: 4.6 * place.scale, sx: place.scale, sz: place.scale })), { name: 'Sakura trunks' });
    const blossom = placements.map((place) => ({
      ...place,
      y: place.y + 4.6 * place.scale,
      scale: 2.6 * place.scale,
      color: [PALETTE.petal, PALETTE.rose, PALETTE.blush][Math.floor(this.random() * 3)],
    }));
    this.instance(canopy, this.materials.blossom, blossom, { cast: true, name: 'Sakura blossom' });
  }

  // ------------------------------------------------------------------ torii

  buildTorii() {
    const kit = new Kit();
    const material = this.materials.vermilion;
    kit.cylinder(0.3, 0.38, 8, 8, material, -6.9, 1.3, 0);
    kit.cylinder(0.3, 0.38, 8, 8, material, 6.9, 1.3, 0);
    kit.box(15.4, 0.45, 0.75, material, 0, 5.5, 0);
    kit.box(14.4, 0.3, 0.55, material, 0, 5.05, 0);
    kit.box(12.2, 0.32, 0.5, material, 0, 4.1, 0);
    kit.box(0.95, 0.9, 0.16, material, 0, 4.6, 0.26);
    const [gate] = kit.merge();
    this.track(gate.geometry);
    const placements = [];
    for (let s = 30; s <= this.marks['S1 straight'] - 10; s += 24) {
      const frame = this.frameAt(s, {});
      placements.push({ x: frame.x, y: frame.y, z: frame.z, yaw: alongYaw(frame.rx, frame.rz) });
    }
    for (const gate of this.extraTorii ?? []) placements.push(gate);
    this.instance(gate.geometry, gate.material, placements, { cast: true, name: 'Torii' });
  }

  // ------------------------------------------------------------------ lanterns

  buildLanterns() {
    const stone = new Kit();
    const stoneMaterial = this.materials.stone;
    stone.box(1.0, 0.28, 1.0, stoneMaterial, 0, 0.14, 0);
    stone.cylinder(0.2, 0.28, 1.0, 6, stoneMaterial, 0, 0.78, 0);
    stone.box(0.72, 0.16, 0.72, stoneMaterial, 0, 1.36, 0);
    stone.box(0.56, 0.5, 0.56, stoneMaterial, 0, 1.69, 0);
    stone.add(new THREE.ConeGeometry(0.62, 0.34, 4), stoneMaterial, 0, 2.11, 0, Math.PI / 4);
    stone.box(0.16, 0.2, 0.16, stoneMaterial, 0, 2.36, 0);
    const [lantern] = stone.merge();
    this.track(lantern.geometry);

    const placements = [];
    const glow = [];
    const spacing = 25;
    for (let s = 12, k = 0; s < this.road.length; s += spacing, k += 1) {
      const frame = this.frameAt(s, {});
      const side = k % 2 === 0 ? 1 : -1;
      const lateral = side * (frame.halfWidth + 2.4);
      const x = frame.x + frame.rx * lateral;
      const z = frame.z + frame.rz * lateral;
      const ground = this.groundAt(x, z, frame.y);
      const y = Math.min(frame.y + 0.1, ground.y + 0.1);
      placements.push({ x, y, z, yaw: alongYaw(frame.rx, frame.rz) });
      glow.push({ x, y: y + 1.69, z, yaw: 0, scale: 1 });
    }
    this.instance(lantern.geometry, lantern.material, placements, { cast: true, name: 'Toro lanterns' });
    const box = this.track(new THREE.BoxGeometry(0.4, 0.38, 0.4));
    this.lanternGlow = this.instance(box, this.materials.lantern, glow, { receive: false, name: 'Toro light' });
  }

  // ------------------------------------------------------------------ pagoda

  buildPagoda() {
    const kit = new Kit();
    const { vermilion, roof, stone, gold } = this.materials;
    kit.box(15, 7, 15, stone, 0, -2.7, 0);
    let y = 0.8;
    for (let level = 0; level < 5; level += 1) {
      const width = 9.6 - level * 1.25;
      kit.box(width, 2.9, width, vermilion, 0, y + 1.45, 0);
      kit.box(width + 1.7, 0.22, width + 1.7, roof, 0, y + 0.12, 0);
      kit.add(new THREE.ConeGeometry((width / 2 + 1.9) * Math.SQRT2, 1.5, 4), roof, 0, y + 3.6, 0, Math.PI / 4);
      kit.box(0.34, 0.5, 0.34, gold, 0, y + 4.35, 0);
      y += 4.45;
    }
    kit.cylinder(0.14, 0.2, 3.2, 6, gold, 0, y + 1.4, 0);
    for (let ring = 0; ring < 3; ring += 1) kit.cylinder(0.42 - ring * 0.09, 0.42 - ring * 0.09, 0.16, 8, gold, 0, y + 0.8 + ring * 0.7, 0);
    const place = this.world.sakura.pagoda;
    const y0 = this.world.grid.heightAt(place.x, place.z) - 0.6;
    this.clearing(place.x, place.z, 18);
    this.solid(place.x, place.z, 8);
    const merged = kit.merge();
    const offset = new THREE.Matrix4().makeTranslation(place.x, y0, place.z);
    const yaw = faceYaw(this.road.px[0] - place.x, this.road.pz[0] - place.z);
    for (const part of merged) {
      part.geometry.applyMatrix4(new THREE.Matrix4().makeRotationY(yaw).premultiply(offset));
      this.track(part.geometry);
      const mesh = new THREE.Mesh(part.geometry, part.material);
      mesh.name = 'Five-storey pagoda';
      mesh.castShadow = this.shadows;
      mesh.receiveShadow = this.shadows;
      this.group.add(mesh);
    }
  }

  // ------------------------------------------------------------------ rally furniture

  chevronTexture() {
    if (this.chevronTex) return this.chevronTex;
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#f2c230';
    ctx.fillRect(0, 0, 128, 64);
    ctx.fillStyle = '#1c1a17';
    ctx.strokeStyle = '#1c1a17';
    ctx.lineWidth = 12;
    for (let k = 0; k < 3; k++) {
      const x = 18 + k * 36;
      ctx.beginPath();
      ctx.moveTo(x, 10);
      ctx.lineTo(x + 22, 32);
      ctx.lineTo(x, 54);
      ctx.stroke();
    }
    const texture = this.track(new THREE.CanvasTexture(canvas));
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = this.anisotropy;
    this.chevronTex = texture;
    return texture;
  }

  buildChevrons() {
    const kit = new Kit();
    const board = this.track(new THREE.MeshStandardMaterial({ map: this.chevronTexture(), roughness: 0.6, metalness: 0.05 }));
    const post = this.materials.timber;
    const placements = [];
    for (const key of ['hp1', 'hp2', 'hp3', 'S2 exit']) {
      const from = this.marks[`${key}.from`];
      const to = this.marks[key];
      for (let k = 1; k <= 5; k += 1) {
        const s = from + (to - from) * k / 6;
        const frame = this.frameAt(s, {});
        const side = frame.curvature > 0 ? -1 : 1;
        const lateral = side * (frame.halfWidth + 3.4);
        const x = frame.x + frame.rx * lateral;
        const z = frame.z + frame.rz * lateral;
        const ground = this.groundAt(x, z, frame.y);
        placements.push({ x, y: Math.min(frame.y, ground.y), z, yaw: faceYaw(frame.x - x, frame.z - z) });
      }
    }
    // One board with two legs, merged, then instanced round every corner.
    kit.box(1.7, 0.95, 0.1, board, 0, 1.55, 0);
    kit.box(0.09, 1.3, 0.09, post, -0.55, 0.65, 0);
    kit.box(0.09, 1.3, 0.09, post, 0.55, 0.65, 0);
    const parts = kit.merge();
    const boardPart = parts.find((part) => part.material === board);
    const legPart = parts.find((part) => part.material === post);
    this.track(boardPart.geometry);
    this.track(legPart.geometry);
    this.instance(boardPart.geometry, boardPart.material, placements, { cast: true, name: 'Rally chevrons' });
    this.instance(legPart.geometry, legPart.material, placements, { cast: true, name: 'Chevron posts' });
  }

  buildTyreWalls() {
    const triples = this.world.sakura.tyres;
    const placements = [];
    for (let k = 0; k < triples.length; k += 3) {
      const [x, z] = [triples[k], triples[k + 1]];
      const y = this.world.grid.heightAt(x, z);
      for (let stack = 0; stack < 3; stack += 1) {
        placements.push({ x: x + (this.random() - 0.5) * 0.3, y: y + 0.22 + stack * 0.42, z: z + (this.random() - 0.5) * 0.3,
          yaw: this.random() * Math.PI, scale: 1 - stack * 0.06 });
      }
    }
    const tyre = this.track(new THREE.TorusGeometry(0.62, 0.24, 6, 12).rotateX(Math.PI / 2));
    this.instance(tyre, this.materials.rubber, placements, { cast: true, name: 'Tyre walls' });
  }

  // ------------------------------------------------------------------ start complex

  buildGrandstand() {
    const { concrete, roof, seat, timber } = this.materials;
    const stand = (chainage, side, width, rows) => {
      const kit = new Kit();
      kit.box(width, 9, 13, concrete, 0, -3.7, 0);
      for (let step = 0; step < rows; step += 1) {
        kit.box(width, 0.62, 2.1, concrete, 0, 0.8 + step * 0.62, 5.2 - step * 2.06);
        kit.box(width - 0.6, 0.16, 1.5, seat, 0, 1.2 + step * 0.62, 5.2 - step * 2.06);
      }
      kit.box(width + 0.6, 0.35, 13.4, roof, 0, 0.8 + rows * 0.62 + 1.2, 0);
      for (let k = -1; k <= 1; k += 1) kit.box(0.4, 7.6, 0.4, timber, k * (width / 2 - 2), 4.6, -5.9);
      const frame = this.frameAt(chainage, {});
      const lateral = side * 24;
      const x = frame.x + frame.rx * lateral;
      const z = frame.z + frame.rz * lateral;
      const y = this.world.grid.heightAt(x, z) - 0.3;
      const merged = kit.merge();
      const yaw = faceYaw(frame.x - x, frame.z - z) + Math.PI; // seats look at the road
      const place = new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationY(yaw));
      for (const part of merged) {
        part.geometry.applyMatrix4(place);
        this.track(part.geometry);
        const mesh = new THREE.Mesh(part.geometry, part.material);
        mesh.name = 'Start grandstand';
        mesh.castShadow = this.shadows;
        mesh.receiveShadow = this.shadows;
        this.group.add(mesh);
      }
      this.clearing(x, z, width * 0.8);
      for (let k = -1; k <= 1; k += 1) {
        this.solid(x + frame.rx * 0 + frame.tx * k * width * 0.32, z + frame.tz * k * width * 0.32, 7);
      }
    };
    stand(110, -1, 34, 6); // the main stand on the pit side of the start straight
    stand(205, 1, 22, 4);  // a smaller one opposite
  }

  bannerTexture() {
    if (this.bannerTex) return this.bannerTex;
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#c82829';
    ctx.fillRect(0, 0, 1024, 192);
    ctx.fillStyle = '#f7e6d2';
    ctx.fillRect(10, 10, 1004, 172);
    ctx.fillStyle = '#c82829';
    ctx.fillRect(18, 18, 988, 156);
    ctx.fillStyle = '#fff6ea';
    ctx.font = '700 92px "Hiragino Sans", "Yu Gothic", "Noto Sans JP", sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('桜 峠', 60, 102);
    ctx.font = '700 54px "Chakra Petch", "Saira Condensed", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('SAKURA TOUGE', 964, 100);
    const texture = this.track(new THREE.CanvasTexture(canvas));
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = this.anisotropy;
    this.bannerTex = texture;
    return texture;
  }

  buildStartBridge() {
    const kit = new Kit();
    const { timber, roof, vermilion } = this.materials;
    kit.box(21, 0.5, 3.2, timber, 0, 6.4, 0);
    kit.box(21, 0.18, 0.18, timber, 0, 7.35, 1.5);
    kit.box(21, 0.18, 0.18, timber, 0, 7.35, -1.5);
    for (let k = -4; k <= 4; k += 1) kit.box(0.14, 0.95, 0.14, timber, k * 2.4, 6.95, 1.5);
    for (const side of [-1, 1]) {
      for (const along of [-1, 1]) kit.box(0.55, 9.5, 0.55, timber, side * 9.4, 1.6, along * 1.2);
      kit.box(0.45, 0.4, 3.4, timber, side * 9.4, 6.2, 0);
    }
    // Pitched roof over the walkway.
    kit.box(21.8, 0.24, 2.2, roof, 0, 8.1, 1.05);
    kit.box(21.8, 0.24, 2.2, roof, 0, 8.1, -1.05);
    kit.box(21.8, 0.3, 0.3, vermilion, 0, 8.35, 0);
    const frame = this.frameAt(40, {});
    const y = frame.y;
    for (const part of kit.merge()) {
      part.geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(frame.x, y, frame.z)
        .multiply(new THREE.Matrix4().makeRotationY(alongYaw(frame.rx, frame.rz))));
      this.track(part.geometry);
      const mesh = new THREE.Mesh(part.geometry, part.material);
      mesh.name = 'Start bridge';
      mesh.castShadow = this.shadows;
      mesh.receiveShadow = this.shadows;
      this.group.add(mesh);
    }
    const banner = new THREE.Mesh(this.track(new THREE.PlaneGeometry(13.5, 2.5)),
      this.track(new THREE.MeshBasicMaterial({ map: this.bannerTexture(), side: THREE.DoubleSide, toneMapped: false })));
    banner.name = 'Start banner';
    banner.position.set(frame.x, y + 4.9, frame.z);
    banner.rotation.y = alongYaw(frame.rx, frame.rz);
    this.group.add(banner);
  }

  // ------------------------------------------------------------------ light

  buildShafts() {
    const material = this.track(shaftMaterial());
    const placements = [];
    for (let k = 0; k < 9; k += 1) {
      const s = this.marks.s3a + (this.marks['north sweep'] - this.marks.s3a) * (k / 8);
      const frame = this.frameAt(s, {});
      const lateral = (k % 2 === 0 ? -1 : 1) * (frame.halfWidth + 6);
      placements.push({ x: frame.x + frame.rx * lateral, y: frame.y, z: frame.z + frame.rz * lateral, yaw: alongYaw(frame.rx, frame.rz) });
    }
    for (const place of placements) {
      const shaft = new THREE.Mesh(this.track(new THREE.PlaneGeometry(7, 22)), material);
      shaft.position.set(place.x, place.y + 10, place.z);
      shaft.rotation.y = place.yaw + Math.PI / 2;
      shaft.rotation.z = 0.35;
      shaft.renderOrder = 4;
      this.group.add(shaft);
    }
  }

  // ------------------------------------------------------------------ petals

  /** Fallen blossom carpet: petals drifted into the verges and scattered under every tree. */
  buildPetalLitter() {
    const random = this.random;
    const count = Math.round(11000 * Math.max(0.35, Math.min(1.25, this.trees)));
    const placements = [];
    const colors = [PALETTE.petal, PALETTE.rose, PALETTE.blush, 0xf7d3da];
    const litter = (x, z) => {
      const ground = this.groundAt(x, z);
      placements.push({ x, y: ground.y + 0.035, z, yaw: random() * Math.PI * 2,
        scale: 0.5 + random() * 0.9, color: colors[Math.floor(random() * colors.length)] });
    };
    const trees = this.treePlacements || [];
    const half = Math.floor(count * 0.45);
    for (let k = 0; k < half && trees.length; k += 1) {
      const tree = trees[Math.floor(random() * trees.length)];
      const angle = random() * Math.PI * 2;
      const radius = Math.sqrt(random()) * 3.6 * tree.scale;
      litter(tree.x + Math.cos(angle) * radius, tree.z + Math.sin(angle) * radius);
    }
    for (let k = placements.length; k < count; k += 1) {
      const frame = this.frameAt(random() * this.road.length, {});
      const lateral = (random() * 2 - 1) * (frame.halfWidth + 9);
      litter(frame.x + frame.rx * lateral, frame.z + frame.rz * lateral);
    }
    const geometry = this.track(new THREE.PlaneGeometry(0.34, 0.22).rotateX(-Math.PI / 2));
    const material = this.track(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    this.instance(geometry, material, placements, { receive: true, name: 'Fallen petals' });
  }

  buildPetals() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 32;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(16, 13, 2, 16, 16, 15);
    gradient.addColorStop(0, 'rgba(255,244,247,1)');
    gradient.addColorStop(0.6, 'rgba(244,182,194,1)');
    gradient.addColorStop(1, 'rgba(217,123,147,0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(16, 16, 8, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    const texture = this.track(new THREE.CanvasTexture(canvas));
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = this.track(new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false,
      alphaTest: 0.25, side: THREE.DoubleSide, toneMapped: false }));
    const geometry = this.track(new THREE.PlaneGeometry(0.2, 0.14));
    const count = Math.round(420 * Math.max(0.4, Math.min(1.2, this.trees)));
    this.petals = [];
    for (let k = 0; k < count; k += 1) {
      this.petals.push({ x: (this.random() - 0.5) * 70, y: this.random() * 20, z: (this.random() - 0.5) * 70,
        phase: this.random() * Math.PI * 2, fall: 0.7 + this.random() * 1.1, spin: this.random() * 3 + 1 });
    }
    this.petalMesh = new THREE.InstancedMesh(geometry, material, count);
    this.petalMesh.name = 'Petals';
    this.petalMesh.frustumCulled = false;
    this.petalMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.group.add(this.petalMesh);
    this.petalOrigin = new THREE.Vector3();
    this.carPosition = new THREE.Vector3();
    this.carSpeed = 0;
    this.petalEuler = new THREE.Euler();
  }

  updatePetals(dt, cameraPosition, carPosition) {
    if (!this.petalMesh) return;
    this.time += dt;
    const origin = this.petalOrigin;
    origin.set(cameraPosition.x, cameraPosition.y, cameraPosition.z);
    if (carPosition) {
      const moved = Math.hypot(carPosition.x - this.carPosition.x, carPosition.z - this.carPosition.z);
      const speed = dt > 0 ? moved / dt : 0;
      this.carSpeed += (speed - this.carSpeed) * Math.min(1, dt * 4);
      this.carPosition.set(carPosition.x, carPosition.y, carPosition.z);
    }
    const swirl = Math.min(1, Math.max(0, (this.carSpeed - 8) / 14));
    const wind = 1.6 + swirl * 2.2;
    if (!this.petalsSeeded) {
      this.petalsSeeded = true;
      for (const petal of this.petals) {
        petal.x += origin.x;
        petal.y += origin.y;
        petal.z += origin.z;
      }
    }
    for (let k = 0; k < this.petals.length; k += 1) {
      const petal = this.petals[k];
      petal.y -= petal.fall * dt;
      petal.x += (wind + Math.sin(this.time * 0.9 + petal.phase) * 0.8) * dt;
      petal.z += Math.cos(this.time * 0.7 + petal.phase) * 0.6 * dt;
      // Drift vortex: petals near a fast car are pulled round it and lifted.
      if (swirl > 0) {
        const dx = petal.x - this.carPosition.x;
        const dz = petal.z - this.carPosition.z;
        const distance = Math.hypot(dx, dz);
        if (distance < 13 && distance > 0.4) {
          const angle = dt * (2.2 + swirl * 5) * (1 - distance / 13);
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          petal.x = this.carPosition.x + dx * cos - dz * sin;
          petal.z = this.carPosition.z + dx * sin + dz * cos;
          petal.y += dt * swirl * 2.4;
        }
      }
      // Wrap into a box around the camera.
      if (petal.y < origin.y - 6) petal.y += 22;
      const relX = petal.x - origin.x;
      const relZ = petal.z - origin.z;
      if (relX > 35) petal.x -= 70;
      else if (relX < -35) petal.x += 70;
      if (relZ > 35) petal.z -= 70;
      else if (relZ < -35) petal.z += 70;
      const flutter = Math.sin(this.time * petal.spin + petal.phase);
      scratchQuaternion.setFromEuler(this.petalEuler.set(flutter * 0.9, petal.phase + this.time * petal.spin * 0.4, flutter * 0.6));
      scratchPosition.set(petal.x, petal.y, petal.z);
      scratchScale.setScalar(0.8 + 0.4 * Math.abs(flutter));
      this.petalMesh.setMatrixAt(k, scratchMatrix.compose(scratchPosition, scratchQuaternion, scratchScale));
    }
    this.petalMesh.instanceMatrix.needsUpdate = true;
  }

  // ------------------------------------------------------------------ lifecycle

  setNight(night) {
    if (night === this.night) return;
    this.night = night;
    if (this.materials?.lantern) this.materials.lantern.color.setHex(night ? 0xfff0c8 : 0xffd9a0);
  }

  update(cameraPosition, dt = 0, night = false, carPosition = null) {
    this.setNight(Boolean(night));
    this.updatePetals(dt, cameraPosition, carPosition);
  }

  dispose() {
    for (const item of this.disposables) item.dispose?.();
    this.disposables.length = 0;
    this.group.removeFromParent();
  }
}
