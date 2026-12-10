// Paper Vale's own pieces: outlines and prints in the brief's palette (docs/paper-vale.md), built with the vendored
// papercraft kit (src/vendor/papercraft). Every recipe returns a THREE.Group standing on y = 0, facing +Z, its fold
// line on the X axis, in metres (the car is ~4.5 m long). Linked folds (crossed halves, box walls, roofs) are driven
// by `group.userData.follow(p)`; PaperScene prints each recipe once and instances it.
//
// PAPER SPEC (from the brief)
//   STOCK    matte cardstock, quiet fibre (kit paperTextures, cream #f4ecd8)
//   PALETTE  ground #d9d3a4 / #b9b682; foliage sage #8fa35a, moss #5d7a3c, olive #46602f; warm ochre #d99a3e,
//            rust #c4622d; roofs brick #b4483a, slate (sky-blue #6f9cb8 toward ink); cream #f1e4c4; shutters
//            #6f9cb8; ink #3a291c; leak #8a6a3a; haze #f3e2c2
//   SIZES    trees 7-11 m, pines 9-13 m, bushes ~2 m tall, cottages 8 x 6.5 m, windmill ~18 m + 9 m sails
//   CARD     thickness ~1.3 % of the piece height (0.035-0.16 m), cut edge ~1.1 %, ~300 px per print
import * as THREE from 'three';
import { makeCard, crossCard, boxFold, fanCard } from '../vendor/papercraft/paperkit-3d.js';
import { shape as P2, rng, mix, shade, rgba, fillLeaf, motif, drawnPiece, draw2 } from '../vendor/papercraft/paperkit-2d.js';
import { shape as C, paintTree, paintPine, paintBush, paintRock, paintHill, paintHouse, paintWall, paintRoof, critter } from '../vendor/papercraft/countryside.js';

export const PAL = Object.freeze({
  groundLight: '#d9d3a4',
  groundDark: '#b9b682',
  sage: '#8fa35a',
  moss: '#5d7a3c',
  olive: '#46602f',
  ochre: '#d99a3e',
  rust: '#c4622d',
  brick: '#b4483a',
  cream: '#f1e4c4',
  sky: '#6f9cb8',
  ink: '#2e2016',
  leak: '#8a6a3a',
  haze: '#f3e2c2',
  // derived
  bark: '#6e4a2c',
  stone: '#b7a88b',
  slate: '#557489',
  straw: '#e3b558',
  wool: '#f4ecd6',
  water: '#7ea7a0',
  pane: '#f4c464',
  timber: '#7a5434',
});

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** Ramer-Douglas-Peucker on a closed outline (traced outlines carry hundreds of points; instanced by the hundred,
 *  every point is two triangles of card side). tol in metres. */
export function simplifyOutline(pts, tol) {
  if (pts.length < 8) return pts;
  const keep = new Uint8Array(pts.length);
  // split the loop at its two most distant points
  let a = 0, b = 0, best = -1;
  for (let i = 0; i < pts.length; i++) { const d = (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2; if (d > best) { best = d; b = i; } }
  const rdp = (i0, i1) => {
    const [x0, y0] = pts[i0 % pts.length], [x1, y1] = pts[i1 % pts.length];
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1e-9;
    let far = -1, fd = 0;
    for (let i = i0 + 1; i < i1; i++) {
      const [x, y] = pts[i % pts.length];
      const d = Math.abs((x - x0) * dy - (y - y0) * dx) / L;
      if (d > fd) { fd = d; far = i; }
    }
    if (far >= 0 && fd > tol) { keep[far % pts.length] = 1; rdp(i0, far); rdp(far, i1); }
  };
  keep[a] = keep[b] = 1;
  rdp(a, b); rdp(b, pts.length + a);
  return pts.filter((_, i) => keep[i]);
}

/** Card options scaled to a piece of height h and largest side maxDim (metres): thickness, cut edge, print density. */
export function cardOpts(paper, h, maxDim = h, extra = {}) {
  return {
    paper,
    thickness: clamp(h * 0.013, 0.035, 0.16),
    edgeWidth: clamp(h * 0.011, 0.025, 0.14),
    pxPerUnit: clamp(330 / maxDim, 8, 170),
    contact: { amount: 0.16, height: clamp(h * 0.07, 0.08, 0.7), color: '#5a3a18' },
    ...extra,
  };
}

/** A group with one follow() that drives every linked structure in it. */
function compose(children, follows = []) {
  const g = new THREE.Group();
  for (const c of children) g.add(c);
  const list = follows.filter(Boolean);
  if (list.length) g.userData.follow = (p) => { for (const f of list) f(p); };
  return g;
}

// ---------------------------------------------------------------------------------------------------------------
// trees
// ---------------------------------------------------------------------------------------------------------------

/** Folk broadleaf outline: a lobed crown on a tapered trunk, base on y = 0 (n kept low: it is instanced by the thousand). */
function treeOutline(seed, { w, h, canopy = 0.68, lobes = 7, trunk = 0.13, depth = 0.14 }) {
  const r = rng(seed);
  const rx = w / 2, ry = (h * canopy) / 2, cy = h - ry;
  return simplifyOutline(P2.radial(r, { cx: 0, cy, rx, ry, lobes, depth, wobble: 0.04, n: 44, stalk: { w: w * trunk, base: 0 } }), h * 0.007);
}

/** Apples (or blossom) over a printed crown: fat dots with a pale fleck, one cut layer. */
function paintFruit(base, { color, count = 9, size = 0.05, fleck = PAL.cream, canopy = 0.68 }) {
  return (P) => {
    base(P);
    const { box, r } = P, cy0 = box.y0 + box.h * (1 - canopy), cx = (box.x0 + box.x1) / 2;
    const rx = box.w * 0.4, ry = (box.y1 - cy0) * 0.4, cy = cy0 + (box.y1 - cy0) * 0.52, rad = box.w * size;
    const spots = [];
    for (let guard = 0; spots.length < count && guard < 400; guard++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r());
      const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
      if (spots.some(([sx, sy]) => Math.hypot(sx - x, sy - y) < rad * 2.6)) continue;
      spots.push([x, y]);
    }
    P.layer((g) => { for (const [x, y] of spots) { g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill(); } }, color, { lip: 0.8, depth: 0.7 });
    P.draw((g) => { g.fillStyle = rgba(fleck, 0.8); for (const [x, y] of spots) { g.beginPath(); g.arc(x - rad * 0.35, y + rad * 0.35, rad * 0.28, 0, Math.PI * 2); g.fill(); } });
  };
}

const TREE_COLOURS = {
  sage: { leaf: PAL.sage, trunk: PAL.bark, accents: [PAL.olive, PAL.ochre], berry: PAL.brick },
  moss: { leaf: PAL.moss, trunk: '#5e3f26', accents: ['#a9bd6a', PAL.ochre], berry: PAL.cream },
  ochre: { leaf: PAL.ochre, trunk: '#6a3f24', accents: [PAL.rust, PAL.olive] },
  poplar: { leaf: '#6f8a44', trunk: PAL.bark, accents: [PAL.ochre, '#a9bd6a'], berry: PAL.cream },
  orchard: { leaf: '#7f9a4c', trunk: '#6a4428', accents: [PAL.olive, '#a9bd6a'] },
  pear: { leaf: PAL.moss, trunk: '#5e3f26', accents: ['#a9bd6a', PAL.olive] },
};

/** Slotted folk tree (a full cross: both planes printed from one print). */
export function folkTree(paper, { colour = 'sage', w = 7, h = 9.5, canopy = 0.68, lobes = 7, seed = 11, fruit = null } = {}) {
  const pts = treeOutline(seed, { w, h, canopy, lobes });
  let paint = paintTree(TREE_COLOURS[colour], { trunkTop: 1 - canopy, leaves: 20, branches: 5 });
  if (fruit) paint = paintFruit(paint, { ...fruit, canopy });
  return crossCard(pts, { ...cardOpts(paper, h, Math.max(w, h)), paint, seed });
}

/** Tiered pine (cross). */
export function tieredPine(paper, { leaf = PAL.olive, w = 5.6, h = 11.5, tiers = 4, seed = 21 } = {}) {
  const pts = C.pine(rng(seed), { w, h, tiers });
  return crossCard(pts, { ...cardOpts(paper, h, h), paint: paintPine({ leaf, trunk: PAL.bark }, { tiers }), seed });
}

// ---------------------------------------------------------------------------------------------------------------
// low pieces
// ---------------------------------------------------------------------------------------------------------------

/** Banded hedge bush: a fan pair (the front card and a darker mirrored one behind). */
export function hedgeBush(paper, { leaf = PAL.sage, inner = null, accents = [PAL.rust, PAL.cream], bands = 1, flowers = true, w = 4.6, h = 2.3, seed = 31 } = {}) {
  const pts = simplifyOutline(P2.mound(rng(seed), { w, h, lobes: 6, depth: 0.16, n: 40 }), h * 0.012);
  const paint = paintBush({ leaf, inner: inner || mix(leaf, PAL.cream, 0.45), accents, grass: '#7d8f4f' }, { bands, flowers });
  return fanCard(pts, { ...cardOpts(paper, h, w), paint, seed, rear: { tone: 0.84, scale: 1.12 } });
}

/** Faceted rock: a folded card with a darker facet band and a moss cap, a half cross behind for volume. */
export function facetRock(paper, { w = 3.4, h = 2.3, seed = 41, moss = true } = {}) {
  const r = rng(seed), j = () => 0.9 + r() * 0.2;
  const pts = [[-w / 2, 0], [w / 2, 0], [w * 0.46 * j(), h * 0.38 * j()], [w * 0.24 * j(), h * 0.86], [-w * 0.06 * j(), h],
    [-w * 0.34 * j(), h * 0.78 * j()], [-w * 0.48, h * 0.32 * j()]];
  return crossCard(pts, { ...cardOpts(paper, h, w), back: 'kraft', halves: 'back', angle: 80, paint: paintRock({ stone: PAL.stone, moss: PAL.sage }, { moss }), seed,
    second: { scale: 0.86 } });
}

/** A cream picket fence strip, its rails printed across the pickets, grass at the foot. */
export function picketFence(paper, { w = 6, h = 1.35, pickets = 9, seed = 51 } = {}) {
  const pts = C.fence({ w, h, pickets, railH: 0.34 });
  const wood = '#eadbb6';
  const paint = (P) => {
    const { box, r } = P;
    P.gradient(shade(wood, 0.08), shade(wood, -0.1), 0.4); P.felt(0.8);
    P.layer((g) => { g.fillRect(box.x0 - 1, box.h * 0.5, box.w + 2, box.h * 0.14); g.fillRect(box.x0 - 1, box.h * 0.12, box.w + 2, box.h * 0.12); }, shade(wood, -0.16), { lip: 0.7, depth: 0.6 });
    P.draw((g) => {
      g.fillStyle = rgba(PAL.ink, 0.55);
      const pw = w / (pickets * 1.6 - 0.6), gap = pw * 0.6;
      for (let i = 0; i < pickets; i++) { const x = -w / 2 + i * (pw + gap) + pw / 2; for (const y of [0.57, 0.18]) { g.beginPath(); g.arc(x, box.h * y, pw * 0.09, 0, Math.PI * 2); g.fill(); } }
    });
    P.layer((g) => {
      for (let i = 0; i < 16; i++) { const x = box.x0 + box.w * (i + 0.5) / 16 + (r() - 0.5) * 0.2; g.fillStyle = i % 3 ? PAL.sage : PAL.moss; fillLeaf(g, x, -0.03, h * (0.24 + r() * 0.12), Math.PI / 2 + (r() - 0.5) * 0.9, 0.22); }
    }, PAL.sage, { lip: 0.6, depth: 0.5 });
    P.innerShade(shade(wood, -0.6), { alpha: 0.3, blurPx: 6 });
  };
  return makeCard(pts, { ...cardOpts(paper, h, w, { pxPerUnit: 52 }), paint, seed, back: 'mirror' });
}

/** Haystack: a straw bell crossed, rope bands in rust, straw ticks. */
export function haystack(paper, { w = 3.6, h = 3.1, seed = 61 } = {}) {
  const pts = P2.mound(rng(seed), { w, h, lobes: 3, depth: 0.05, n: 36 });
  const paint = (P) => {
    const { box, r } = P;
    P.gradient(shade(PAL.straw, 0.12), shade(PAL.ochre, -0.08), 0.5); P.felt(1);
    for (const [y0, k] of [[0.18, 0.06], [0.46, 0.08], [0.72, -0.04]]) {
      P.layer((g) => { g.beginPath(); g.moveTo(box.x0 - 1, box.h * y0); for (let i = 0; i <= 10; i++) g.lineTo(box.x0 + box.w * i / 10, box.h * (y0 + 0.13) + Math.sin(i * 1.7 + y0 * 9) * box.h * 0.012); g.lineTo(box.x1 + 1, box.h * y0); g.closePath(); g.fill(); }, shade(PAL.straw, k), { lip: 0.8, depth: 0.7, rim: 0.5 });
    }
    P.marks('tick', { color: shade(PAL.ochre, -0.42), alpha: 0.45, size: 0.06, density: 0.7 });
    P.layer((g) => { g.fillRect(box.x0 - 1, box.h * 0.38, box.w + 2, box.h * 0.05); g.fillRect(box.x0 - 1, box.h * 0.64, box.w + 2, box.h * 0.045); }, PAL.rust, { lip: 0.6, depth: 0.6 });
    P.innerShade(shade(PAL.ochre, -0.6), { alpha: 0.32, blurPx: 8 });
    void r;
  };
  return crossCard(pts, { ...cardOpts(paper, h, w), paint, seed });
}

/** Sheep (layered paper doll from the kit's critter recipe, in this map's wool and ink), with a cream back. */
export function sheep(paper, { h = 1.55, seed = 71 } = {}) {
  const [raw, paint] = critter.sheep(h, { wool: PAL.wool, skin: '#4a3322' });
  const pts = simplifyOutline(raw, h * 0.012);
  const back = (P) => { P.gradient(PAL.wool, shade(PAL.wool, -0.12), 0.4); P.felt(1); P.innerShade('#5a3a20', { alpha: 0.3, blurPx: 6 }); };
  return makeCard(pts, { ...cardOpts(paper, h, h * 1.2, { pxPerUnit: 120 }), paint, seed, back });
}

/** Clump of toadstools: rust and brick caps with cream spots on cream stems (one cut). */
export function mushrooms(paper, { h = 1.5, seed = 81 } = {}) {
  const s = h;
  const [pts, paint] = drawnPiece((g, ink) => {
    const one = (x, sc, cap) => {
      g.fillStyle = ink(PAL.cream); draw2.rect(g, x - 0.09 * s * sc, 0, 0.18 * s * sc, 0.62 * s * sc, 0.05 * s * sc);
      g.fillStyle = ink(shade(PAL.cream, -0.18)); draw2.rect(g, x - 0.3 * s * sc, 0.52 * s * sc, 0.6 * s * sc, 0.1 * s * sc, 0.04 * s * sc);
      g.fillStyle = ink(cap); draw2.ell(g, x, 0.62 * s * sc, 0.36 * s * sc, 0.3 * s * sc); draw2.rect(g, x - 0.36 * s * sc, 0.52 * s * sc, 0.72 * s * sc, 0.12 * s * sc, 0.05 * s * sc);
      g.fillStyle = ink(PAL.cream, 'print');
      for (const [dx, dy, rr] of [[-0.16, 0.75, 0.06], [0.08, 0.84, 0.07], [0.2, 0.68, 0.05], [-0.02, 0.66, 0.045]]) draw2.ell(g, x + dx * s * sc, dy * s * sc, rr * s * sc, rr * s * sc);
    };
    one(-0.36 * s, 0.62, PAL.brick);
    one(0.06 * s, 1, PAL.rust);
    one(0.42 * s, 0.5, PAL.ochre);
    g.fillStyle = ink(PAL.sage);
    draw2.rect(g, -0.62 * s, 0, 1.24 * s, 0.07 * s, 0.03 * s); // a turf strip: the clump is one cut
    for (const [x, a] of [[-0.52, 1.9], [-0.2, 1.3], [0.28, 1.75], [0.58, 1.2]]) { g.beginPath(); fillLeaf(g, x * s, 0, 0.26 * s, a, 0.22); }
  }, { w: 1.6 * h, h: 1.15 * h, res: 90, name: 'mushrooms' });
  const back = (P) => { P.fill(mix(PAL.cream, PAL.rust, 0.25)); P.felt(1); };
  return makeCard(simplifyOutline(pts, h * 0.012), { ...cardOpts(paper, h, h * 1.5, { pxPerUnit: 150 }), paint, seed, back });
}

/** Meadow flower clump: fat grass blades, cream and sky-blue five-petal flowers with ochre centres. */
export function flowerClump(paper, { w = 2.2, h = 1.3, seed = 91, petals = [PAL.cream, PAL.sky, PAL.ochre] } = {}) {
  const pts = simplifyOutline(P2.mound(rng(seed), { w, h, lobes: 5, depth: 0.32, n: 40 }), h * 0.012);
  const paint = (P) => {
    const { box, r } = P, cx = (box.x0 + box.x1) / 2;
    P.gradient(shade(PAL.moss, 0.1), shade(PAL.olive, -0.05), 0.3); P.felt(1);
    P.layer((g) => {
      for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9 - 0.5; g.fillStyle = i % 2 ? PAL.sage : '#a3b469'; fillLeaf(g, cx + u * box.w * 0.85, -0.02, box.h * (0.6 + r() * 0.3), Math.PI / 2 - u * 1.5 + (r() - 0.5) * 0.3, 0.2); }
    }, PAL.sage, { lip: 0.8, depth: 0.6 });
    const fl = [];
    for (let i = 0; i < 6; i++) fl.push([cx + box.w * 0.72 * ((i + 0.5) / 6 - 0.5) + (r() - 0.5) * 0.15, box.y0 + box.h * (0.45 + r() * 0.35), box.h * (0.11 + r() * 0.04), petals[i % petals.length]]);
    P.layer((g) => { for (const [x, y, rad, c] of fl) { g.fillStyle = c; motif.flower(g, x, y, rad, null, null); } }, PAL.cream, { lip: 0.6, depth: 0.55 });
    P.draw((g) => { for (const [x, y, rad] of fl) { g.fillStyle = PAL.ochre; g.beginPath(); g.arc(x, y, rad * 0.32, 0, Math.PI * 2); g.fill(); } });
    P.innerShade(shade(PAL.olive, -0.5), { alpha: 0.3, blurPx: 6 });
  };
  return makeCard(pts, { ...cardOpts(paper, h, w, { pxPerUnit: 110 }), paint, seed, back: 'mirror' });
}

/** Grass tuft: a fan of fat blades in two greens with one ochre seed head. */
export function grassTuft(paper, { w = 1.6, h = 1.1, seed = 95 } = {}) {
  const pts = simplifyOutline(P2.mound(rng(seed), { w, h, lobes: 7, depth: 0.5, n: 36 }), h * 0.012);
  const paint = (P) => {
    const { box, r } = P, cx = (box.x0 + box.x1) / 2;
    P.gradient('#a3b469', shade(PAL.moss, -0.05), 0); P.felt(1);
    P.layer((g) => { for (let i = 0; i < 7; i++) { const u = (i + 0.5) / 7 - 0.5; g.fillStyle = i % 2 ? PAL.moss : PAL.sage; fillLeaf(g, cx + u * box.w * 0.7, -0.02, box.h * (0.7 + r() * 0.3), Math.PI / 2 - u * 1.3, 0.2); } }, PAL.sage, { lip: 0.8, depth: 0.5 });
    P.layer((g) => { g.beginPath(); g.ellipse(cx + box.w * 0.12, box.h * 0.78, box.w * 0.06, box.h * 0.12, -0.3, 0, Math.PI * 2); g.fill(); }, PAL.ochre, { lip: 0.6, depth: 0.5 });
    P.innerShade(shade(PAL.olive, -0.5), { alpha: 0.28, blurPx: 5 });
  };
  return makeCard(pts, { ...cardOpts(paper, h, w, { pxPerUnit: 120 }), paint, seed, back: 'mirror' });
}

/** Reeds for the pond rim: fat blades and rust cattails, a fan pair. */
export function reeds(paper, { w = 2.4, h = 2.6, seed = 99 } = {}) {
  const [pts, paint] = drawnPiece((g, ink) => {
    g.fillStyle = ink(PAL.moss);
    for (const [x, a, L] of [[-0.8, 1.85, 0.75], [-0.45, 1.68, 0.95], [-0.1, 1.55, 0.8], [0.25, 1.4, 0.9], [0.6, 1.3, 0.7], [0.05, 1.62, 1.0]]) { g.beginPath(); fillLeaf(g, x * w * 0.45, 0, L * h * 0.92, a, 0.13); }
    g.fillStyle = ink(PAL.sage);
    for (const [x, a, L] of [[-0.6, 1.75, 0.6], [0.4, 1.45, 0.62], [-0.25, 1.6, 0.55]]) { g.beginPath(); fillLeaf(g, x * w * 0.45, 0, L * h, a, 0.15); }
    draw2.rect(g, -0.42 * w, 0, 0.84 * w, 0.12, 0.05);
    // cattail stems, so the heads are one card with the blades
    draw2.rect(g, -0.18 * w - 0.035, 0, 0.07, h * 0.9, 0.03); draw2.rect(g, 0.16 * w - 0.035, 0, 0.07, h * 0.96, 0.03);
    g.fillStyle = ink(PAL.rust);
    draw2.rect(g, -0.18 * w - 0.07, h * 0.62, 0.15, h * 0.24, 0.07); draw2.rect(g, 0.16 * w - 0.07, h * 0.7, 0.15, h * 0.22, 0.07);
  }, { w: w * 1.5, h: h * 1.1, res: 60, name: 'reeds' });
  return fanCard(simplifyOutline(pts, 0.03), { ...cardOpts(paper, h, h, { pxPerUnit: 110 }), paint, seed, back: 'mirror', rear: { tone: 0.82, scale: 1.1 } });
}

// ---------------------------------------------------------------------------------------------------------------
// buildings
// ---------------------------------------------------------------------------------------------------------------

/** A back wall flap for a boxFold (the kit's box has none): hinged on the right gable's far edge, it swings in to
 *  close the box as the gables open, and lies flat in line with the folded gable. */
function addBackWall(box, { w, d, wallH, thickness, card }) {
  const right = box.userData.parts.right;
  const pivot = new THREE.Group();
  pivot.position.set(d, 0, 0);
  const holder = new THREE.Group();
  holder.position.set(0, 0, -thickness * 1.2); // the wall spans x 0..w from the hinge across the back, facing out
  holder.add(card);
  pivot.add(holder);
  right.children[0].add(pivot);
  const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  return (p) => { pivot.rotation.y = (Math.PI / 2) * sm(0.1, 0.6, p); };
}

const COTTAGES = {
  brick: { wall: PAL.cream, roof: PAL.brick, window: PAL.pane, door: PAL.sky, trim: PAL.sky, frame: '#6b4228', ink: PAL.ink },
  slate: { wall: '#ead29c', roof: PAL.slate, window: PAL.pane, door: PAL.rust, trim: PAL.moss, frame: '#5e3a22', ink: PAL.ink },
};

/** Cottage: a box fold (front, gables, two roof slopes) + a back flap + a brick chimney on the ridge. */
export function cottage(paper, { variant = 'brick', w = 8, d = 6.5, wallH = 4.2, roofH = 3.3, seed = 101 } = {}) {
  const c = COTTAGES[variant];
  const thickness = 0.12, edgeWidth = 0.1, print = { pxPerUnit: 42 };
  const box = boxFold({ w, d, wallH, roofH, overhang: 0.5, paper, seed, thickness, edgeWidth, print,
    paints: { front: paintHouse(c, { wallH, windows: 2 }), gable: paintWall(c, { windows: 1, wallH }), roof: paintRoof(c, { rows: 6 }) } });
  const back = makeCard(P2.rect(w, wallH).map(([x, y]) => [x + w / 2, y]), { paper, thickness, edgeWidth, pxPerUnit: 36, seed: seed + 17, paint: paintWall(c, { windows: 2, wallH }),
    folds: ['bottom', 'left', 'right'] });
  const backFollow = addBackWall(box, { w, d, wallH, thickness, card: back });
  // chimney on the ridge frame (rides the roof, upright)
  const chim = makeCard(P2.rect(0.9, 2.0).map(([x, y]) => [x, y - 0.7]), { paper, thickness, edgeWidth: 0.06, pxPerUnit: 60, seed: seed + 23, folds: [],
    paint: (P) => { P.gradient(shade(PAL.brick, 0.1), shade(PAL.brick, -0.12), 0.3); P.felt(1); P.marks('brick', { color: shade(PAL.brick, -0.45), alpha: 0.5, size: 0.12 }); P.layer((g) => g.fillRect(P.box.x0 - 1, P.box.y1 - 0.25, P.box.w + 2, 0.3), shade(PAL.brick, -0.25), { lip: 0.8 }); } });
  chim.position.set(w * 0.24, 0, -0.1);
  box.userData.ridge.add(chim);
  const follow = box.userData.follow;
  box.userData.follow = (p) => { follow(p); backFollow(p); };
  box.userData.follow(1);
  return box;
}

/** The windmill: a tall box-fold tower (plaster and stone, a door, small windows, rust shingle roof) with a back
 *  flap, and four lattice sails on a hub in front of the front wall (userData.sails: the spinning part). */
export function windmill(paper, { w = 5.6, d = 5.6, wallH = 12, roofH = 4.2, seed = 131 } = {}) {
  const thickness = 0.14, edgeWidth = 0.12, print = { pxPerUnit: 26 };
  const plaster = PAL.cream;
  const wall = (door, windows) => (P) => {
    const { box, r } = P;
    P.gradient(shade(plaster, 0.06), shade(plaster, -0.12), 0.4); P.felt(0.9);
    P.marks('brick', { color: shade(PAL.stone, -0.35), alpha: 0.22, size: 0.09, region: { ...box, y1: Math.min(box.y1, wallH * 0.3) } });
    P.layer((g) => { g.fillRect(box.x0 - 1, -1, box.w + 2, wallH * 0.09 + 1); g.fillRect(box.x0 - 1, wallH * 0.62, box.w + 2, wallH * 0.035); g.fillRect(box.x0 - 1, wallH * 0.9, box.w + 2, wallH * 0.04); }, PAL.stone, { lip: 0.8, depth: 0.8 });
    for (let i = 0; i < windows; i++) {
      const y = wallH * (0.36 + i * 0.32), ww = box.w * 0.18, wh = ww * 1.3, x = (box.x0 + box.x1) / 2 + (i % 2 ? box.w * 0.12 : -box.w * 0.08);
      P.layer((g) => { g.fillRect(x - ww / 2 - 0.12, y - 0.12, ww + 0.24, wh + 0.24); }, '#6b4228', { lip: 0.8, depth: 0.7 });
      P.draw((g) => { g.fillStyle = PAL.pane; g.fillRect(x - ww / 2, y, ww, wh); g.fillStyle = '#6b4228'; g.fillRect(x - 0.05, y, 0.1, wh); g.fillRect(x - ww / 2, y + wh / 2 - 0.05, ww, 0.1); });
      P.glow((gc) => { gc.fillRect(x - ww / 2, y, ww, wh); });
    }
    if (door) {
      const dw = box.w * 0.28, dh = wallH * 0.22, dx = (box.x0 + box.x1) / 2;
      P.layer((g) => { g.beginPath(); g.moveTo(dx - dw / 2, -1); g.lineTo(dx - dw / 2, dh - dw / 2); g.arc(dx, dh - dw / 2, dw / 2, Math.PI, 0, true); g.lineTo(dx + dw / 2, -1); g.closePath(); g.fill(); }, PAL.sky, { rim: 0.9, lip: 0.6 });
      P.draw((g) => { g.strokeStyle = rgba(shade(PAL.sky, -0.5), 0.6); g.lineWidth = 0.08; for (const f of [-0.2, 0, 0.2]) { g.beginPath(); g.moveTo(dx + f * dw, 0); g.lineTo(dx + f * dw, dh - dw * 0.2); g.stroke(); } });
    }
    P.layer((g) => { for (let k = 0; k < 6; k++) { const x = box.x0 + box.w * (k % 2 ? 0.08 : 0.9) + (r() - 0.5) * 0.3; fillLeaf(g, x, -0.05, 1.2 + r() * 0.6, Math.PI / 2 + (r() - 0.5) * 0.7, 0.2); } }, PAL.sage, { lip: 0.6 });
    P.innerShade(shade(plaster, -0.6), { alpha: 0.3, blurPx: 10 });
  };
  const box = boxFold({ w, d, wallH, roofH, overhang: 0.45, paper, seed, thickness, edgeWidth, print,
    paints: { front: wall(true, 2), gable: wall(false, 1), roof: paintRoof({ roof: PAL.rust }, { rows: 7 }) } });
  const back = makeCard(P2.rect(w, wallH).map(([x, y]) => [x + w / 2, y]), { paper, thickness, edgeWidth, pxPerUnit: 22, seed: seed + 17, paint: wall(false, 1), folds: ['bottom', 'left', 'right'] });
  const backFollow = addBackWall(box, { w, d, wallH, thickness, card: back });
  const follow = box.userData.follow;
  box.userData.follow = (p) => { follow(p); backFollow(p); };
  box.userData.follow(1);

  // sails: four lattice blades round a hub, standing 0.6 m proud of the front wall
  const hubY = wallH * 0.86, R = 9.2;
  const sails = new THREE.Group();
  sails.position.set(0, hubY, 0.65);
  const bladePts = [[-0.22, 0.4], [0.22, 0.4], [0.22, 1.9], [1.9, 2.3], [1.9, R], [-0.22, R]];
  const bladePaint = (P) => {
    const { box: b } = P;
    P.fill(shade(PAL.cream, -0.04)); P.felt(0.8);
    P.layer((g) => { g.fillRect(0.22, 2.2, 1.7, R - 2.2); }, PAL.cream, { lip: 0.8, depth: 0.8, rim: 0.4 });
    P.layer((g) => {
      for (let y = 2.3; y <= R; y += 0.95) g.fillRect(0.2, y - 0.07, 1.72, 0.14);
      g.fillRect(1.0, 2.2, 0.14, R - 2.2); g.fillRect(1.78, 2.2, 0.14, R - 2.2);
    }, PAL.timber, { lip: 0.6, depth: 0.6 });
    P.layer((g) => g.fillRect(-0.24, b.y0 - 1, 0.46, b.h + 2), shade(PAL.rust, -0.1), { lip: 0.8, depth: 0.8 });
    P.innerShade(shade(PAL.timber, -0.5), { alpha: 0.3, blurPx: 6 });
  };
  const bladeMats = makeCard(bladePts, { paper, thickness: 0.1, edgeWidth: 0.08, pxPerUnit: 34, seed: seed + 41, paint: bladePaint, back: 'mirror', folds: [] });
  for (let k = 0; k < 4; k++) {
    const blade = k === 0 ? bladeMats : makeCard(bladePts, { thickness: 0.1, materials: bladeMats.material, folds: [] });
    blade.rotation.z = (k * Math.PI) / 2;
    blade.position.z = (k % 2) * 0.12; // alternate blades a hair apart: no z-fight where they cross the hub
    sails.add(blade);
  }
  const hub = makeCard(P2.radial(rng(seed + 3), { rx: 0.75, ry: 0.75, cy: 0, lobes: 8, depth: 0.08, n: 24 }), { paper, thickness: 0.12, edgeWidth: 0.06, pxPerUnit: 80, seed: seed + 51, folds: [],
    paint: (P) => { P.gradient(shade(PAL.rust, 0.1), shade(PAL.rust, -0.15), 0.4); P.felt(1); P.layer((g) => { g.beginPath(); g.arc(0, 0, 0.3, 0, Math.PI * 2); g.fill(); }, PAL.ochre, { lip: 0.8 }); } });
  hub.position.z = 0.3;
  sails.add(hub);
  box.add(sails);
  box.userData.sails = { group: sails, center: new THREE.Vector3(0, hubY, 0.65) };
  return box;
}

// ---------------------------------------------------------------------------------------------------------------
// landmarks, backdrop, sky
// ---------------------------------------------------------------------------------------------------------------

/** Backdrop hill tones, nearest (darkest, most saturated) to farthest (palest, closest to the haze): four value steps
 *  ~12 % apart, so the rings read as layered card rather than fog. */
const HILL_TONES = Object.freeze(['#76894a', '#93a263', '#b6b883', '#d6cfa8']);

/** A backdrop hill sail (one of four value steps, 0 = nearest and darkest). Huge, coarse print, no back. */
export function hillSail(paper, { step = 0, w = 460, h = 150, seed = 151 } = {}) {
  const pts = P2.hill(rng(seed), { w, h, bumps: 1 + (step % 2), n: 56 });
  const ground = HILL_TONES[step];
  const paint = paintHill({ ground, accent: step < 2 ? shade(PAL.olive, step * 0.15) : null });
  return makeCard(pts, { paper, thickness: 1.2, edgeWidth: 1.6, pxPerUnit: 520 / w, seed, paint, back: false, contact: null, effects: 1 });
}

/** A card cloud: cream two-tone, a paler puff layer, a soft warm under-shade. */
export function cloud(paper, { w = 130, h = 42, seed = 161 } = {}) {
  const r = rng(seed);
  const pts = P2.cloud(r, { w, h, puffs: 5, n: 44 });
  const paint = (P) => {
    const { box, r: pr } = P;
    P.gradient('#fbf4e4', shade(PAL.haze, -0.06), 0); P.felt(0.6);
    const inner = P2.cloud(pr, { w: box.w * 0.62, h: box.h * 0.6, puffs: 4, n: 40 }).map(([x, y]) => [x + (pr() - 0.5) * box.w * 0.1, y + box.h * 0.18]);
    P.layer(inner, '#fffaf0', { lip: 0.6, rim: 0.4, depth: 0.8, shadow: 0.6 });
    P.innerShade('#c9a77a', { alpha: 0.35, blurPx: 14, dy: -0.06 });
  };
  return makeCard(pts, { paper, thickness: 0.6, edgeWidth: 0.9, pxPerUnit: 300 / w, seed, paint, back: 'mirror', contact: null });
}

/** The pond's print: water with a warm shallow band, ripple slivers and lily pads, on a lobed outline (shape units:
 *  metres, centred on 0). Returned as { pts, paint } for PaperScene to drape on the meadow. */
export function pondPrint({ rx = 24, rz = 17, seed = 171 } = {}) {
  const r = rng(seed);
  const pts = P2.radial(r, { rx, ry: rz, lobes: 5, depth: 0.12, wobble: 0.05, n: 72 });
  const paint = (P) => {
    const { box, r: pr } = P;
    P.gradient(shade(PAL.water, 0.06), shade(PAL.water, -0.1), 0.5); P.felt(0.7);
    const innerPts = pts.map(([x, y]) => [x * 0.82, y * 0.78]);
    P.layer(innerPts, shade(PAL.water, -0.12), { lip: 0.5, shadow: 0.8, depth: 3 });
    const deep = pts.map(([x, y]) => [x * 0.5 + rx * 0.08, y * 0.45]);
    P.layer(deep, shade(PAL.water, -0.24), { lip: 0.4, shadow: 0.6, depth: 3 });
    P.draw((g) => {
      g.fillStyle = rgba('#e9f1e6', 0.55);
      for (let i = 0; i < 26; i++) { const a = pr() * Math.PI * 2, d = Math.sqrt(pr()) * 0.75, x = Math.cos(a) * rx * d, y = Math.sin(a) * rz * d, L = 1.4 + pr() * 1.6; g.beginPath(); g.ellipse(x, y, L, 0.18, 0, 0, Math.PI * 2); g.fill(); }
    });
    P.layer((g) => {
      for (let i = 0; i < 9; i++) {
        const a = pr() * Math.PI * 2, d = 0.45 + pr() * 0.4, x = Math.cos(a) * rx * d, y = Math.sin(a) * rz * d, rad = 0.8 + pr() * 0.6, n0 = pr() * 6;
        g.fillStyle = i % 3 ? PAL.sage : PAL.moss; g.beginPath(); g.moveTo(x, y); g.arc(x, y, rad, n0 + 0.5, n0 + Math.PI * 2 - 0.2); g.closePath(); g.fill();
        if (i % 3 === 0) { g.fillStyle = PAL.cream; motif.flower(g, x + rad * 0.2, y + rad * 0.1, rad * 0.45, null, null); }
      }
    }, PAL.sage, { lip: 0.8, depth: 1.5 });
    P.innerShade(shade(PAL.water, -0.6), { alpha: 0.3, blurPx: 10 });
    void box;
  };
  return { pts, paint };
}
