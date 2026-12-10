// Paper Vale v2 pieces: the set pieces, farm, pond, field and night props (church, well, market stalls, bunting with
// paper lanterns, lamp posts, barn, silo, tractor, bales, ducks, jetty, rowboat, ladders, crates, hedgerows, drystone
// walls, scarecrow, footbridge, a far hilltop castle and hot-air balloons). Same conventions as paperPrints.js: every
// recipe returns a THREE.Group standing on y = 0, facing +Z, in metres, printed with the vendored papercraft kit.
//
// These pieces are RIGID: none sets userData.follow, so PaperScene flattens each into ONE part (one draw call for the
// whole kind, however many cards it is cut from) and pops it up by rising out of the page (spec.pop 'rise') or on its
// base hinge. Box and prism folds are built opened (they call follow(1) themselves) and then kept as they are.
import * as THREE from 'three';
import { makeCard, boxFold, prismFold } from '../../vendor/papercraft/paperkit-3d.js';
import { shape as P2, rng, shade, mix, rgba, fillLeaf, motif, drawnPiece } from '../../vendor/papercraft/paperkit-2d.js';
import { paintRoof, paintWood, critter } from '../../vendor/papercraft/countryside.js';
import { PAL, cardOpts, simplifyOutline } from '../paperPrints.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const STONE = '#cfc3a4';
const BARN = '#a8452f';
const IRON = '#3e4038';
const LANTERN = '#f3d08a';

/** One drawn silhouette, cut and printed (drawnPiece), as a card. glow(gc) marks lit parts in shape units. */
function drawnCard(paper, draw, { w, h, res = 28, glow = null, back = 'mirror', seed = 1, ppu = null, effects = 1, name = '', contact = true } = {}) {
  const [raw, paint] = drawnPiece(draw, { w, h, res, name });
  const pts = simplifyOutline(raw, Math.max(w, h) * 0.004);
  const p2 = glow ? (P) => { paint(P); P.glow(glow); } : paint;
  const opts = cardOpts(paper, h, Math.max(w, h), { pxPerUnit: ppu ?? clamp(260 / Math.max(w, h), 6, 110) });
  if (!contact) opts.contact = null;
  return makeCard(pts, { ...opts, paint: p2, seed, back, effects });
}

/** A path made of many sub-shapes, filled once (one cut layer: cheaper prints than one layer per shape). */
function many(g, list) {
  g.beginPath();
  for (const f of list) f(g);
  g.fill();
}
const ell = (x, y, rx, ry, rot = 0) => (g) => { g.moveTo(x + rx * Math.cos(rot), y + rx * Math.sin(rot)); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); };
const rect = (x, y, w, h) => (g) => { g.rect(x, y, w, h); };
const poly = (pts) => (g) => { pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };

function group(...children) {
  const g = new THREE.Group();
  for (const c of children) g.add(c);
  return g;
}

/** Two cards crossed at 90 degrees (rigid): reads from every side. b defaults to a re-cut of a's print. */
function crossed(a, b) {
  b.rotation.y = Math.PI / 2;
  return group(a, b);
}

// ---------------------------------------------------------------------------------------------------------------
// prints shared by the buildings
// ---------------------------------------------------------------------------------------------------------------

function stoneWall(P, base, { courses = 10, alpha = 0.22 } = {}) {
  const { box } = P;
  P.gradient(shade(base, 0.06), shade(base, -0.12), 0.4); P.felt(0.9);
  P.marks('brick', { color: shade(base, -0.4), alpha, size: Math.max(0.03, 1 / courses) * 0.5 });
  P.layer((g) => g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, box.h * 0.07 + 1), shade(base, -0.2), { lip: 0.8, depth: 0.8 });
}

/** Gothic lancet windows with leaded panes in warm glass; lit at night. */
function lancets(P, xs, y, ww, wh, { glass = '#e9b95a', frame = '#6b4a30' } = {}) {
  const arch = (g, x, yy, w, h) => { g.moveTo(x - w / 2, yy); g.lineTo(x - w / 2, yy + h - w / 2); g.arc(x, yy + h - w / 2, w / 2, Math.PI, 0, true); g.lineTo(x + w / 2, yy); g.closePath(); };
  P.layer((g) => { g.beginPath(); for (const x of xs) arch(g, x, y - 0.12, ww + 0.24, wh + 0.24); g.fill(); }, frame, { lip: 0.8, depth: 0.7 });
  P.draw((g) => {
    for (const x of xs) {
      g.fillStyle = glass; g.beginPath(); arch(g, x, y, ww, wh); g.fill();
      g.fillStyle = rgba('#c4622d', 0.55); g.beginPath(); arch(g, x, y + wh * 0.55, ww * 0.5, wh * 0.4); g.fill();
      g.strokeStyle = rgba(frame, 0.8); g.lineWidth = 0.05;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + wh); for (let k = 1; k < 4; k++) { g.moveTo(x - ww / 2, y + wh * k / 4.5); g.lineTo(x + ww / 2, y + wh * k / 4.5); } g.stroke();
    }
  });
  P.glow((gc) => { gc.beginPath(); for (const x of xs) arch(gc, x, y, ww, wh); gc.fill(); });
}

function rose(P, x, y, rad, { glass = '#e9b95a', frame = '#6b4a30' } = {}) {
  P.layer((g) => { g.beginPath(); g.arc(x, y, rad + 0.14, 0, Math.PI * 2); g.fill(); }, frame, { lip: 0.8 });
  P.draw((g) => {
    g.fillStyle = glass; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#c4622d'; motif.flower(g, x, y, rad * 0.8, null, null);
    g.fillStyle = '#6f9cb8'; g.beginPath(); g.arc(x, y, rad * 0.25, 0, Math.PI * 2); g.fill();
  });
  P.glow((gc) => { gc.beginPath(); gc.arc(x, y, rad, 0, Math.PI * 2); gc.fill(); });
}

/** Paper lantern: a ribbed round lantern, ochre cream, brick caps; the body is lit. */
function lanternShape(g, x, y, rx, ry, ink, color = LANTERN) {
  g.fillStyle = ink(IRON); g.fillRect(x - rx * 0.45, y + ry * 0.82, rx * 0.9, ry * 0.32); g.fillRect(x - rx * 0.45, y - ry * 1.12, rx * 0.9, ry * 0.3);
  g.fillStyle = ink(color); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = ink(shade(color, -0.25), 'print');
  for (const f of [-0.55, 0, 0.55]) { g.beginPath(); g.ellipse(x + f * rx, y, rx * 0.06, ry * 0.92, 0, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = ink(PAL.brick, 'print'); g.fillRect(x - rx * 0.98, y - ry * 0.12, rx * 1.96, ry * 0.24);
}

// ---------------------------------------------------------------------------------------------------------------
// village
// ---------------------------------------------------------------------------------------------------------------

/** The parish church: a stone nave (box fold) with lancet windows and a rose window, a square tower with a slate
 *  spire and a gilt cross, a back wall. ~18 m to the cross. */
export function church(paper, { seed = 201 } = {}) {
  const w = 11, d = 7, wallH = 5.4, roofH = 3.8, th = 0.14;
  const front = (P) => { stoneWall(P, STONE); lancets(P, [-3.4, -1.1, 1.2, 3.5].map((x) => x), 1.7, 0.95, 2.6); P.innerShade(shade(STONE, -0.6), { alpha: 0.3, blurPx: 10 }); };
  const gable = (P) => { const cx = (P.box.x0 + P.box.x1) / 2; stoneWall(P, STONE); rose(P, cx, wallH + 0.7, 0.9); lancets(P, [cx - 1.7, cx + 1.7], 1.6, 0.7, 2.2); P.innerShade(shade(STONE, -0.6), { alpha: 0.3, blurPx: 10 }); };
  const nave = boxFold({ w, d, wallH, roofH, overhang: 0.45, paper, seed, thickness: th, edgeWidth: 0.1, print: { pxPerUnit: 17 },
    paints: { front, gable, roof: paintRoof({ roof: PAL.slate }, { rows: 6 }) } });
  const back = makeCard(P2.rect(w, wallH), { paper, thickness: th, edgeWidth: 0.1, pxPerUnit: 14, seed: seed + 9, folds: ['bottom'], effects: 0,
    paint: (P) => { stoneWall(P, STONE); lancets(P, [-2.5, 0, 2.5], 1.7, 0.8, 2.3); } });
  back.position.z = -d + th; back.rotation.y = Math.PI;
  // the tower: a square prism with belfry louvres and a clock, a pyramid spire
  const towerW = 3.6, towerH = 10.5;
  const towerWall = (P) => {
    const { box } = P, cx = (box.x0 + box.x1) / 2;
    stoneWall(P, shade(STONE, -0.04), { courses: 14 });
    P.layer((g) => { g.fillRect(box.x0 - 1, towerH * 0.62, box.w + 2, 0.22); g.fillRect(box.x0 - 1, towerH - 0.5, box.w + 2, 0.5); }, shade(STONE, -0.18), { lip: 0.8 });
    P.layer((g) => { g.beginPath(); g.moveTo(cx - 0.55, towerH * 0.68); g.lineTo(cx - 0.55, towerH * 0.84); g.arc(cx, towerH * 0.84, 0.55, Math.PI, 0, true); g.lineTo(cx + 0.55, towerH * 0.68); g.closePath(); g.fill(); }, '#4a3a2c', { lip: 0.6 });
    P.draw((g) => { g.fillStyle = rgba('#d8c7a0', 0.7); for (let k = 0; k < 4; k++) g.fillRect(cx - 0.5, towerH * 0.69 + k * 0.32, 1.0, 0.09); });
    P.layer((g) => { g.beginPath(); g.arc(cx, towerH * 0.5, 0.62, 0, Math.PI * 2); g.fill(); }, PAL.cream, { lip: 0.8, rim: 0.5 });
    P.draw((g) => { g.strokeStyle = PAL.ink; g.lineWidth = 0.07; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, towerH * 0.5); g.lineTo(cx, towerH * 0.5 + 0.42); g.moveTo(cx, towerH * 0.5); g.lineTo(cx + 0.3, towerH * 0.5 - 0.12); g.stroke(); g.fillStyle = PAL.ochre; g.beginPath(); g.arc(cx, towerH * 0.5, 0.08, 0, Math.PI * 2); g.fill(); });
    lancets(P, [cx], 1.2, 0.6, 1.8);
    P.innerShade(shade(STONE, -0.6), { alpha: 0.3, blurPx: 10 });
  };
  const spire = (P) => { P.gradient(shade(PAL.slate, 0.1), shade(PAL.slate, -0.15), 0); P.felt(0.8); P.marks('scale', { color: shade(PAL.slate, -0.12), alpha: 0.6, size: 0.12 }); P.innerShade(shade(PAL.slate, -0.6), { alpha: 0.3, blurPx: 8 }); };
  const s2 = towerW / 2;
  const tower = prismFold([[-s2, 0], [s2, 0], [s2, -towerW], [-s2, -towerW]], { h: towerH, roof: 'pyramid', roofH: 7.2, paper, seed: seed + 31, thickness: th, edgeWidth: 0.1,
    print: { pxPerUnit: 15 }, paints: { wall: towerWall, roof: spire } });
  tower.position.set(-w / 2 - s2 + 0.25, 0, 0.9);
  const cross = makeCard([[-0.09, 0], [0.09, 0], [0.09, 0.75], [0.4, 0.75], [0.4, 0.95], [0.09, 0.95], [0.09, 1.3], [-0.09, 1.3], [-0.09, 0.95], [-0.4, 0.95], [-0.4, 0.75], [-0.09, 0.75]],
    { paper, thickness: 0.06, edgeWidth: 0.03, pxPerUnit: 60, seed: seed + 41, folds: [], back: 'mirror', contact: null, paint: (P) => { P.gradient('#f0c060', '#b8862c', 0.3); P.felt(0.5); } });
  cross.position.set(tower.position.x, towerH + 7.15, tower.position.z - s2);
  // a timber porch on the nave front
  const porch = drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(PAL.timber); g.fillRect(-1.1, 0, 0.22, 2.4); g.fillRect(0.88, 0, 0.22, 2.4);
    g.fillStyle = ink(PAL.brick); g.beginPath(); g.moveTo(-1.5, 2.3); g.lineTo(0, 3.4); g.lineTo(1.5, 2.3); g.closePath(); g.fill();
    g.fillStyle = ink(PAL.timber); g.fillRect(-1.2, 2.2, 2.4, 0.22);
    g.fillStyle = ink(PAL.cream, 'print'); g.beginPath(); g.moveTo(-0.8, 2.5); g.lineTo(0, 3.05); g.lineTo(0.8, 2.5); g.closePath(); g.fill();
  }, { w: 3.2, h: 3.5, res: 26, seed: seed + 51, name: 'porch' });
  porch.position.set(2.4, 0, 1.4);
  const g = group(nave, back, tower, cross, porch);
  return g;
}

/** The village well: a round stone kerb (prism), timber posts, a little tiled roof, a crank and a bucket. */
export function well(paper, { seed = 221 } = {}) {
  const kerb = prismFold(P2.ngon(8, 1.05), { h: 0.85, roof: 'none', paper, seed, thickness: 0.08, edgeWidth: 0.06, print: { pxPerUnit: 40 }, center: true,
    paints: { wall: (P) => { stoneWall(P, STONE, { courses: 4, alpha: 0.35 }); P.innerShade('#5a4630', { alpha: 0.3, blurPx: 6 }); } } });
  const frame = drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(PAL.timber); g.fillRect(-1.0, 0.5, 0.18, 2.1); g.fillRect(0.82, 0.5, 0.18, 2.1);
    g.fillStyle = ink(PAL.brick); g.beginPath(); g.moveTo(-1.45, 2.4); g.lineTo(0, 3.15); g.lineTo(1.45, 2.4); g.lineTo(1.3, 2.25); g.lineTo(-1.3, 2.25); g.closePath(); g.fill();
    g.fillStyle = ink(IRON); g.fillRect(-0.95, 1.95, 1.9, 0.09); g.fillRect(0.95, 1.65, 0.08, 0.38); g.fillRect(0.95, 1.65, 0.3, 0.08);
    g.fillStyle = ink(shade(PAL.timber, 0.15)); g.fillRect(-0.03, 1.2, 0.06, 0.78);
    g.fillStyle = ink(PAL.sky); g.beginPath(); g.moveTo(-0.24, 1.25); g.lineTo(0.24, 1.25); g.lineTo(0.18, 0.92); g.lineTo(-0.18, 0.92); g.closePath(); g.fill();
    g.fillStyle = ink(shade(PAL.brick, -0.2), 'print'); for (let k = 0; k < 3; k++) g.fillRect(-1.2 + k * 0.05, 2.38 + k * 0.22, 2.4 - k * 0.6, 0.04);
  }, { w: 3.1, h: 3.3, res: 30, seed: seed + 3, name: 'well' });
  const roof = drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(PAL.brick); g.beginPath(); g.moveTo(-0.9, 2.3); g.lineTo(0.9, 2.3); g.lineTo(0.9, 2.45); g.lineTo(0, 3.1); g.lineTo(-0.9, 2.45); g.closePath(); g.fill();
    g.fillStyle = ink(shade(PAL.brick, -0.25), 'print'); g.fillRect(-0.8, 2.5, 1.6, 0.05);
  }, { w: 2, h: 3.2, res: 30, seed: seed + 5, name: 'well-roof' });
  roof.rotation.y = Math.PI / 2;
  return group(kerb, frame, roof);
}

/** Market stall: a gingham-clothed table heaped with apples, cabbages and loaves under a striped scalloped awning. */
export function stall(paper, { seed = 231, stripe = PAL.brick } = {}) {
  const front = drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(PAL.timber); g.fillRect(-1.6, 0, 0.14, 2.6); g.fillRect(1.46, 0, 0.14, 2.6);
    g.fillStyle = ink(PAL.cream); g.fillRect(-1.5, 0.1, 3.0, 0.9);
    g.fillStyle = ink(rgba(stripe, 0.85), 'print');
    for (let k = 0; k < 8; k++) g.fillRect(-1.5 + k * 0.38, 0.1, 0.17, 0.9);
    for (let k = 0; k < 3; k++) g.fillRect(-1.5, 0.2 + k * 0.3, 3.0, 0.12);
    g.fillStyle = ink('#b8352a'); many(g, [-1.15, -0.9, -1.02, -0.78].map((x, i) => ell(x, 1.12 + (i > 1 ? 0.18 : 0), 0.15, 0.14)));
    g.fillStyle = ink('#9fbf6a'); many(g, [ell(-0.25, 1.2, 0.28, 0.24), ell(0.18, 1.18, 0.24, 0.21)]);
    g.fillStyle = ink(PAL.ochre); many(g, [ell(0.85, 1.12, 0.34, 0.16), ell(1.15, 1.26, 0.28, 0.13, 0.3)]);
    g.fillStyle = ink(stripe); g.beginPath(); g.moveTo(-1.8, 2.45);
    for (let k = 0; k <= 9; k++) { const x = -1.8 + k * 0.4; g.arc(x + 0.2, 2.45, 0.2, Math.PI, 0, true); }
    g.lineTo(1.8, 2.9); g.lineTo(-1.8, 2.9); g.closePath(); g.fill();
    g.fillStyle = ink(PAL.cream, 'print'); for (let k = 0; k < 9; k += 2) g.fillRect(-1.8 + k * 0.4, 2.3, 0.4, 0.6);
  }, { w: 3.8, h: 3.0, res: 30, seed, name: 'stall' });
  const awning = makeCard(P2.rect(3.6, 1.5), { paper, thickness: 0.05, edgeWidth: 0.04, pxPerUnit: 50, seed: seed + 3, folds: [], back: 'mirror', contact: null,
    paint: (P) => { const { box } = P; P.fill(PAL.cream); P.felt(0.6); P.layer((g) => { for (let k = 0; k < 9; k += 2) g.fillRect(box.x0 + k * 0.4, box.y0 - 1, 0.4, box.h + 2); }, stripe, { lip: 0.5 }); P.innerShade('#6a4020', { alpha: 0.25, blurPx: 6 }); } });
  awning.position.set(0, 2.88, 0);
  awning.rotation.x = -1.0;
  return group(front, awning);
}

/** Street bunting with paper lanterns: two poles either side of the road, a sagging rope of pennants and lanterns.
 *  span = pole to pole (m). The lanterns glow after dark. */
export function bunting(paper, { span = 17, h = 6.8, seed = 241 } = {}) {
  const half = span / 2, top = h - 0.5, sag = 1.0;
  const ry = (x) => top - sag * (1 - (x / half) ** 2);
  const colors = [PAL.brick, PAL.ochre, PAL.sky, PAL.cream, PAL.sage];
  const lanterns = [-5.4, -2.7, 0, 2.7, 5.4].map((x) => [x, ry(x) - 0.62]);
  const draw = (g, ink) => {
    g.fillStyle = ink(PAL.timber); g.fillRect(-half - 0.12, 0, 0.24, h); g.fillRect(half - 0.12, 0, 0.24, h);
    g.fillStyle = ink(PAL.ochre); many(g, [ell(-half, h + 0.06, 0.2, 0.2), ell(half, h + 0.06, 0.2, 0.2)]);
    g.fillStyle = ink('#6b4a30');
    g.beginPath();
    for (let i = 0; i <= 40; i++) { const x = -half + (span * i) / 40; (i ? g.lineTo : g.moveTo).call(g, x, ry(x) + 0.06); }
    for (let i = 40; i >= 0; i--) { const x = -half + (span * i) / 40; g.lineTo(x, ry(x) - 0.06); }
    g.closePath(); g.fill();
    colors.forEach((c, ci) => {
      g.fillStyle = ink(c);
      g.beginPath();
      for (let x = -half + 0.7 + ci * 0.72, k = 0; x < half - 0.6; x += 0.72 * colors.length, k++) {
        if (lanterns.some(([lx]) => Math.abs(lx - x) < 0.5)) continue;
        const y = ry(x);
        g.moveTo(x - 0.3, y + 0.02); g.lineTo(x + 0.3, ry(x + 0.3) + 0.02); g.lineTo(x + 0.02, y - 0.72); g.closePath();
      }
      g.fill();
    });
    g.fillStyle = ink(IRON); g.beginPath(); for (const [x, y] of lanterns) g.rect(x - 0.05, y - 0.1, 0.1, ry(x) - y + 0.1); g.fill();
    for (const [x, y] of lanterns) lanternShape(g, x, y - 0.38, 0.3, 0.36, ink);
  };
  const card = drawnCard(paper, draw, { w: span + 1, h: h + 0.4, res: 20, seed, name: 'bunting', ppu: 18,
    glow: (gc) => { gc.beginPath(); for (const [x, y] of lanterns) { gc.moveTo(x + 0.3, y - 0.38); gc.ellipse(x, y - 0.38, 0.3, 0.36, 0, 0, Math.PI * 2); } gc.fill(); } });
  return group(card);
}

/** Lamp post with a paper lantern on a crook (lit after dark), a little lantern card crossed through its lantern. */
export function lampPost(paper, { h = 4.8, seed = 251 } = {}) {
  const lx = 0.82, ly = h - 1.35;
  const post = drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(IRON); g.fillRect(-0.24, 0, 0.48, 0.45); g.fillRect(-0.09, 0, 0.18, h - 0.2);
    g.beginPath(); g.moveTo(-0.09, h - 0.35); g.quadraticCurveTo(0.1, h + 0.05, lx + 0.05, h - 0.42); g.lineTo(lx + 0.05, h - 0.58); g.quadraticCurveTo(0.12, h - 0.18, 0.09, h - 0.55); g.closePath(); g.fill();
    g.fillRect(lx - 0.04, ly + 0.3, 0.08, h - 0.45 - ly - 0.3);
    g.fillStyle = ink(PAL.ochre); many(g, [ell(0, h - 0.12, 0.13, 0.13)]);
    lanternShape(g, lx, ly, 0.34, 0.42, ink);
  }, { w: 2.4, h: h + 0.2, res: 34, seed, name: 'lamp', glow: (gc) => { gc.beginPath(); gc.ellipse(lx, ly, 0.34, 0.42, 0, 0, Math.PI * 2); gc.fill(); } });
  const lantern = drawnCard(paper, (g, ink) => lanternShape(g, 0, 0.6, 0.34, 0.42, ink), { w: 0.9, h: 1.3, res: 60, seed: seed + 3, name: 'lantern', contact: false,
    glow: (gc) => { gc.beginPath(); gc.ellipse(0, 0.6, 0.34, 0.42, 0, 0, Math.PI * 2); gc.fill(); } });
  lantern.rotation.y = Math.PI / 2; lantern.position.set(lx, ly - 0.6, 0);
  return group(post, lantern);
}

/** Red pillar post box (two crossed cards). */
export function postBox(paper, { seed = 261 } = {}) {
  const draw = (g, ink) => {
    g.fillStyle = ink(IRON); g.fillRect(-0.34, 0, 0.68, 0.16);
    g.fillStyle = ink('#b8352a'); g.fillRect(-0.28, 0.12, 0.56, 1.1); g.beginPath(); g.ellipse(0, 1.2, 0.34, 0.2, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = ink(shade('#b8352a', -0.2)); g.fillRect(-0.36, 1.08, 0.72, 0.12);
    g.fillStyle = ink(IRON, 'print'); g.fillRect(-0.16, 0.92, 0.32, 0.05);
    g.fillStyle = ink(PAL.cream, 'print'); g.fillRect(-0.12, 0.58, 0.24, 0.18);
  };
  return crossed(drawnCard(paper, draw, { w: 0.9, h: 1.5, res: 60, seed, name: 'postbox' }), drawnCard(paper, draw, { w: 0.9, h: 1.5, res: 60, seed: seed + 1, name: 'postbox' }));
}

/** Fingerpost: a cream post with three arms (ink lettering strokes). */
export function signpost(paper, { seed = 271 } = {}) {
  return drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(PAL.cream); g.fillRect(-0.08, 0, 0.16, 2.6);
    g.fillStyle = ink(PAL.ochre); many(g, [ell(0, 2.62, 0.11, 0.11)]);
    g.fillStyle = ink(PAL.cream);
    g.beginPath();
    for (const [y, dir, L] of [[2.25, 1, 0.95], [1.92, -1, 0.85], [1.6, 1, 0.75]]) {
      const x0 = dir > 0 ? -0.05 : 0.05, x1 = x0 + dir * L;
      g.moveTo(x0, y - 0.12); g.lineTo(x1, y - 0.12); g.lineTo(x1 + dir * 0.16, y); g.lineTo(x1, y + 0.12); g.lineTo(x0, y + 0.12); g.closePath();
    }
    g.fill();
    g.fillStyle = ink(PAL.ink, 'print');
    for (const [y, dir, L] of [[2.25, 1, 0.95], [1.92, -1, 0.85], [1.6, 1, 0.75]]) for (let k = 0; k < 4; k++) g.fillRect(dir > 0 ? 0.08 + k * L * 0.2 : -0.08 - (k + 1) * L * 0.2, y - 0.03, L * 0.14, 0.06);
  }, { w: 2.2, h: 2.8, res: 40, seed, name: 'signpost' });
}

/** Park bench: slatted timber seat and back on iron ends. */
export function bench(paper, { seed = 281 } = {}) {
  return drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(IRON); g.fillRect(-0.9, 0, 0.12, 0.95); g.fillRect(0.78, 0, 0.12, 0.95);
    g.fillStyle = ink(PAL.timber); g.beginPath(); for (const y of [0.42, 0.68, 0.84]) g.rect(-1.0, y, 2.0, 0.12); g.fill();
    g.fillStyle = ink(IRON); g.beginPath(); g.rect(-1.0, 0.4, 2.0, 0.04); g.fill();
  }, { w: 2.2, h: 1.0, res: 50, seed, name: 'bench' });
}

/** Washing line: two T posts, a line of shirts, a sheet, socks and a dress in the village palette. */
export function washingLine(paper, { seed = 291 } = {}) {
  const half = 3.2, top = 2.15;
  const ly = (x) => top - 0.18 * (1 - (x / half) ** 2);
  return drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(PAL.timber); g.beginPath(); g.rect(-half - 0.06, 0, 0.12, top + 0.15); g.rect(half - 0.06, 0, 0.12, top + 0.15); g.rect(-half - 0.4, top, 0.8, 0.09); g.rect(half - 0.4, top, 0.8, 0.09); g.fill();
    g.fillStyle = ink('#6b4a30'); g.beginPath();
    for (let i = 0; i <= 30; i++) { const x = -half + (2 * half * i) / 30; (i ? g.lineTo : g.moveTo).call(g, x, ly(x) + 0.025); }
    for (let i = 30; i >= 0; i--) { const x = -half + (2 * half * i) / 30; g.lineTo(x, ly(x) - 0.025); }
    g.closePath(); g.fill();
    const shirt = (x, c) => { const y = ly(x); g.fillStyle = ink(c); g.beginPath(); g.moveTo(x - 0.42, y); g.lineTo(x + 0.42, y); g.lineTo(x + 0.62, y - 0.3); g.lineTo(x + 0.3, y - 0.4); g.lineTo(x + 0.3, y - 0.95); g.lineTo(x - 0.3, y - 0.95); g.lineTo(x - 0.3, y - 0.4); g.lineTo(x - 0.62, y - 0.3); g.closePath(); g.fill(); };
    shirt(-2.3, PAL.sky);
    g.fillStyle = ink(PAL.cream); g.beginPath(); g.moveTo(-1.45, ly(-1.45)); g.lineTo(-0.25, ly(-0.25)); g.lineTo(-0.25, ly(-0.25) - 1.15); g.lineTo(-1.45, ly(-1.45) - 1.2); g.closePath(); g.fill();
    g.fillStyle = ink(PAL.brick, 'print'); for (let k = 0; k < 4; k++) g.fillRect(-1.45, ly(-0.8) - 0.25 - k * 0.24, 1.2, 0.05);
    g.fillStyle = ink(PAL.brick); g.beginPath(); g.moveTo(0.2, ly(0.2)); g.lineTo(0.7, ly(0.7)); g.lineTo(0.95, ly(0.45) - 1.0); g.lineTo(-0.05, ly(0.45) - 1.0); g.closePath(); g.fill();
    g.fillStyle = ink(PAL.ochre); g.beginPath(); g.rect(1.2, ly(1.4) - 0.55, 0.16, 0.55); g.rect(1.5, ly(1.6) - 0.5, 0.16, 0.5); g.fill();
    shirt(2.35, PAL.sage);
  }, { w: 7.6, h: 2.5, res: 30, seed, name: 'washing' });
}

// ---------------------------------------------------------------------------------------------------------------
// farm
// ---------------------------------------------------------------------------------------------------------------

/** Barn: barn-red vertical planks, big cream-framed doors with cross braces, a hayloft door, a weathered roof. */
export function barn(paper, { seed = 301 } = {}) {
  const w = 10, d = 8, wallH = 5, roofH = 4.4;
  const planks = paintWood({ wood: BARN }, { planks: 14, vertical: true });
  const front = (P) => {
    planks(P);
    const { box } = P, cx = (box.x0 + box.x1) / 2;
    P.layer((g) => { g.fillRect(cx - 2.1, 0, 4.2, 3.9); }, PAL.cream, { lip: 0.8, rim: 0.4 });
    P.layer((g) => { g.fillRect(cx - 1.9, 0, 1.85, 3.7); g.fillRect(cx + 0.05, 0, 1.85, 3.7); }, shade(BARN, -0.08), { lip: 0.6 });
    P.draw((g) => {
      g.strokeStyle = PAL.cream; g.lineWidth = 0.16; g.lineCap = 'square';
      for (const s of [-1, 1]) { const x0 = cx + s * 0.05, x1 = cx + s * 1.9; g.beginPath(); g.moveTo(x0, 0.1); g.lineTo(x1, 3.6); g.moveTo(x1, 0.1); g.lineTo(x0, 3.6); g.moveTo(x0, 1.85); g.lineTo(x1, 1.85); g.stroke(); }
    });
    for (const x of [cx - 3.6, cx + 3.6]) {
      P.layer((g) => g.fillRect(x - 0.55, 2.4, 1.1, 1.0), PAL.cream, { lip: 0.8 });
      P.draw((g) => { g.fillStyle = PAL.pane; g.fillRect(x - 0.42, 2.52, 0.84, 0.76); g.fillStyle = PAL.cream; g.fillRect(x - 0.04, 2.52, 0.08, 0.76); });
      P.glow((gc) => gc.fillRect(x - 0.42, 2.52, 0.84, 0.76));
    }
    P.innerShade(shade(BARN, -0.6), { alpha: 0.32, blurPx: 10 });
  };
  const gable = (P) => {
    planks(P);
    const { box } = P, cx = (box.x0 + box.x1) / 2;
    P.layer((g) => g.fillRect(cx - 0.8, wallH + 0.6, 1.6, 1.7), PAL.cream, { lip: 0.8, rim: 0.4 });
    P.layer((g) => g.fillRect(cx - 0.62, wallH + 0.75, 1.24, 1.4), '#5a3020', { lip: 0.5 });
    P.draw((g) => { g.fillStyle = PAL.straw; g.beginPath(); g.moveTo(cx - 0.62, wallH + 0.75); g.lineTo(cx + 0.62, wallH + 0.75); g.lineTo(cx + 0.3, wallH + 1.25); g.lineTo(cx - 0.4, wallH + 1.1); g.closePath(); g.fill(); });
    P.innerShade(shade(BARN, -0.6), { alpha: 0.32, blurPx: 10 });
  };
  const roof = paintRoof({ roof: '#6f7564' }, { rows: 7 });
  const box = boxFold({ w, d, wallH, roofH, overhang: 0.5, paper, seed, thickness: 0.14, edgeWidth: 0.1, print: { pxPerUnit: 16 }, paints: { front, gable, roof } });
  const back = makeCard(P2.rect(w, wallH), { paper, thickness: 0.14, edgeWidth: 0.1, pxPerUnit: 12, seed: seed + 9, folds: ['bottom'], effects: 0, paint: planks });
  back.position.z = -d + 0.14; back.rotation.y = Math.PI;
  return group(box, back);
}

/** Grain silo: a ten-sided pale metal drum with bands, rivets and a ladder, a cone cap. */
export function silo(paper, { seed = 311 } = {}) {
  const metal = '#d6d1bf';
  const wall = (P) => {
    const { box } = P;
    P.gradient(shade(metal, 0.08), shade(metal, -0.12), 0.3); P.felt(0.8);
    P.layer((g) => { for (let y = 1.2; y < box.y1; y += 1.6) g.fillRect(box.x0 - 1, y, box.w + 2, 0.14); }, shade(metal, -0.18), { lip: 0.6 });
    P.marks('rivet', { color: shade(metal, -0.4), alpha: 0.4, size: 0.4, units: true });
    P.innerShade(shade(metal, -0.6), { alpha: 0.25, blurPx: 8 });
  };
  const ladder = (P) => {
    wall(P);
    const { box } = P, cx = (box.x0 + box.x1) / 2;
    P.layer((g) => { g.fillRect(cx - 0.32, 0.6, 0.07, box.y1 - 0.6); g.fillRect(cx + 0.25, 0.6, 0.07, box.y1 - 0.6); for (let y = 0.9; y < box.y1; y += 0.42) g.fillRect(cx - 0.32, y, 0.64, 0.06); }, IRON, { lip: 0.5, shadow: 0.8 });
  };
  const cap = (P) => { P.gradient(shade('#8f948a', 0.1), shade('#8f948a', -0.15), 0); P.felt(0.6); P.marks('stripe', { color: shade('#8f948a', -0.2), alpha: 0.4, size: 0.08 }); };
  const s = prismFold(P2.ngon(10, 2.2), { h: 9.6, roof: 'pyramid', roofH: 2.4, paper, seed, thickness: 0.1, edgeWidth: 0.08, print: { pxPerUnit: 16, effects: 1 },
    paints: { wall: [ladder, wall, wall, wall, wall, wall, wall, wall, wall, wall], roof: cap } });
  return group(s);
}

/** Little red tractor, side on (a mirrored card: it reads from both sides). */
export function tractor(paper, { seed = 321 } = {}) {
  return drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(IRON); many(g, [ell(-0.95, 0.85, 0.85, 0.85), ell(1.25, 0.5, 0.5, 0.5)]);
    g.fillStyle = ink('#c0412f'); g.beginPath(); g.rect(-0.4, 0.9, 2.2, 0.85); g.rect(-1.5, 0.95, 1.2, 0.5); g.fill();
    g.fillStyle = ink(IRON); g.beginPath(); g.rect(-1.5, 1.4, 0.08, 1.25); g.rect(-0.38, 1.7, 0.08, 0.95); g.rect(-1.62, 2.58, 1.36, 0.14); g.rect(1.2, 1.7, 0.1, 0.75); g.fill();
    g.fillStyle = ink(PAL.sky, 'print'); g.fillRect(-1.38, 1.55, 0.96, 0.96);
    g.fillStyle = ink(PAL.ochre); many(g, [ell(-0.95, 0.85, 0.42, 0.42), ell(1.25, 0.5, 0.24, 0.24)]);
    g.fillStyle = ink(IRON, 'print'); many(g, [ell(-0.95, 0.85, 0.12, 0.12), ell(1.25, 0.5, 0.08, 0.08)]);
    g.fillStyle = ink(PAL.cream, 'print'); g.fillRect(0.1, 1.25, 1.5, 0.08); g.fillRect(1.55, 1.05, 0.16, 0.3);
    g.fillStyle = ink(shade(IRON, 0.2), 'print'); for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; g.fillRect(-0.95 + Math.cos(a) * 0.78 - 0.05, 0.85 + Math.sin(a) * 0.78 - 0.05, 0.1, 0.1); }
  }, { w: 4.0, h: 2.9, res: 36, seed, name: 'tractor' });
}

/** Round hay bale: a straw disc with a printed spiral, crossed with its side (a rounded block). */
export function roundBale(paper, { seed = 331 } = {}) {
  const r = 0.8;
  const face = drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(PAL.straw); g.beginPath(); g.arc(0, r, r, 0, Math.PI * 2); g.rect(-r * 0.7, 0, r * 1.4, r); g.fill();
    g.strokeStyle = shade(PAL.ochre, -0.25); g.lineWidth = 0.05; g.beginPath();
    for (let t = 0; t < 22; t++) { const a = t * 0.55, rr = 0.04 + t * 0.034; (t ? g.lineTo : g.moveTo).call(g, Math.cos(a) * rr, r + Math.sin(a) * rr); }
    g.stroke();
  }, { w: 1.8, h: 1.7, res: 50, seed, name: 'bale' });
  const side = drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(PAL.straw); g.beginPath(); g.moveTo(-0.6, 0); g.lineTo(0.6, 0); g.lineTo(0.6, r * 1.5); g.quadraticCurveTo(0.6, r * 2, 0, r * 2); g.quadraticCurveTo(-0.6, r * 2, -0.6, r * 1.5); g.closePath(); g.fill();
    g.fillStyle = ink(PAL.rust, 'print'); g.fillRect(-0.6, r * 0.65, 1.2, 0.06); g.fillRect(-0.6, r * 1.3, 1.2, 0.06);
  }, { w: 1.4, h: 1.7, res: 50, seed: seed + 1, name: 'bale-side' });
  return crossed(face, side);
}

/** Scarecrow: patched sky-blue coat on a cross, burlap head, straw hat and straw cuffs, a crow on one arm. */
export function scarecrow(paper, { seed = 341 } = {}) {
  return drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(PAL.timber); g.beginPath(); g.rect(-0.07, 0, 0.14, 2.5); g.rect(-0.95, 1.9, 1.9, 0.12); g.fill();
    g.fillStyle = ink(PAL.straw); g.beginPath(); g.moveTo(-1.05, 1.86); g.lineTo(-0.82, 2.1); g.lineTo(-0.82, 1.8); g.closePath(); g.moveTo(1.05, 1.86); g.lineTo(0.82, 2.1); g.lineTo(0.82, 1.8); g.closePath(); g.moveTo(-0.3, 1.15); g.lineTo(0.3, 1.15); g.lineTo(0.2, 0.95); g.lineTo(0, 1.1); g.lineTo(-0.2, 0.95); g.closePath(); g.fill();
    g.fillStyle = ink(PAL.sky); g.beginPath(); g.moveTo(-0.85, 1.85); g.lineTo(0.85, 1.85); g.lineTo(0.85, 2.08); g.lineTo(0.3, 2.12); g.lineTo(0.34, 1.15); g.lineTo(-0.34, 1.15); g.lineTo(-0.3, 2.12); g.lineTo(-0.85, 2.08); g.closePath(); g.fill();
    g.fillStyle = ink(PAL.ochre); g.fillRect(-0.14, 1.6, 0.26, 0.24);
    g.fillStyle = ink(PAL.brick); g.fillRect(0.4, 1.9, 0.26, 0.16);
    g.fillStyle = ink('#d8c49a'); many(g, [ell(0, 2.35, 0.24, 0.27)]);
    g.fillStyle = ink(PAL.ochre); g.beginPath(); g.ellipse(0, 2.55, 0.48, 0.08, 0, 0, Math.PI * 2); g.rect(-0.22, 2.55, 0.44, 0.3); g.fill();
    g.fillStyle = ink(PAL.ink, 'print'); many(g, [ell(-0.08, 2.38, 0.03, 0.03), ell(0.09, 2.38, 0.03, 0.03)]); g.fillRect(-0.1, 2.24, 0.2, 0.025);
    g.fillStyle = ink('#2c2622'); g.beginPath(); g.ellipse(0.72, 2.18, 0.16, 0.09, -0.2, 0, Math.PI * 2); g.moveTo(0.86, 2.24); g.arc(0.86, 2.26, 0.07, 0, Math.PI * 2); g.moveTo(0.92, 2.27); g.lineTo(1.02, 2.24); g.lineTo(0.92, 2.22); g.moveTo(0.58, 2.2); g.lineTo(0.48, 2.28); g.lineTo(0.5, 2.15); g.fill();
  }, { w: 2.3, h: 2.9, res: 40, seed, name: 'scarecrow' });
}

// ---------------------------------------------------------------------------------------------------------------
// pond
// ---------------------------------------------------------------------------------------------------------------

export function duck(paper, { seed = 351 } = {}) {
  const h = 0.7;
  const [raw, paint] = critter.duck(h, { body: '#c9a06a', head: '#2f6a4a', bill: PAL.ochre });
  return makeCard(simplifyOutline(raw, h * 0.012), { ...cardOpts(paper, h, h * 1.5, { pxPerUnit: 120 }), paint, seed, back: 'mirror', contact: null });
}

/** Timber jetty: a plank deck on posts running 9 m back from its front (shore) edge over the water. */
export function jetty(paper, { seed = 361, len = 9, w = 1.9, deckY = 0.55 } = {}) {
  const wood = '#b48a5a';
  const deck = makeCard(P2.rect(w, len), { paper, thickness: 0.08, edgeWidth: 0.06, pxPerUnit: 30, seed, folds: [], back: false, contact: null, paint: paintWood({ wood }, { planks: 14 }) });
  deck.rotation.x = -Math.PI / 2; deck.position.y = deckY;
  const sides = [-1, 1].map((s, i) => {
    const c = drawnCard(paper, (g, ink) => {
      g.fillStyle = ink(shade(wood, -0.2)); g.beginPath(); g.rect(-len / 2, deckY - 0.18, len, 0.18);
      for (let k = 0; k <= 4; k++) g.rect(-len / 2 + 0.05 + (k * (len - 0.3)) / 4, 0, 0.2, deckY + 0.35);
      g.fill();
    }, { w: len + 0.4, h: 1.0, res: 30, seed: seed + 3 + i, name: 'jetty-side' });
    c.rotation.y = Math.PI / 2; c.position.set(s * (w / 2 - 0.08), 0, -len / 2);
    return c;
  });
  const post = drawnCard(paper, (g, ink) => { g.fillStyle = ink(shade(wood, -0.25)); g.beginPath(); g.rect(-0.12, 0, 0.24, 1.2); g.fill(); g.fillStyle = ink(PAL.cream, 'print'); g.fillRect(-0.12, 0.9, 0.24, 0.06); },
    { w: 0.4, h: 1.25, res: 60, seed: seed + 9, name: 'mooring' });
  post.position.set(w / 2 - 0.1, 0, -len + 0.3);
  return group(deck, ...sides, post);
}

/** Rowboat: two hull sides and a thwart, sky-blue with a cream gunwale. */
export function rowboat(paper, { seed = 371 } = {}) {
  const hull = (s) => drawnCard(paper, (g, ink) => {
    g.fillStyle = ink(PAL.sky); g.beginPath(); g.moveTo(-1.75, 0.62); g.quadraticCurveTo(-1.2, 0.02, 0, 0.0); g.quadraticCurveTo(1.3, 0.02, 1.85, 0.7); g.lineTo(1.7, 0.78); g.lineTo(-1.6, 0.72); g.closePath(); g.fill();
    g.fillStyle = ink(PAL.cream); g.beginPath(); g.moveTo(-1.75, 0.62); g.lineTo(1.85, 0.7); g.lineTo(1.7, 0.8); g.lineTo(-1.62, 0.74); g.closePath(); g.fill();
    g.fillStyle = ink(shade(PAL.sky, -0.25), 'print'); g.fillRect(-1.2, 0.3, 2.5, 0.04);
  }, { w: 3.9, h: 0.9, res: 40, seed: seed + s, name: 'boat' });
  const a = hull(0), b = hull(1);
  a.position.z = 0.42; b.position.z = -0.42;
  const seat = makeCard(P2.rect(0.9, 0.3), { paper, thickness: 0.05, edgeWidth: 0.03, pxPerUnit: 60, seed: seed + 5, folds: [], back: false, contact: null, paint: paintWood({ wood: '#c9a274' }, { planks: 2 }) });
  seat.rotation.set(-Math.PI / 2, 0, Math.PI / 2); seat.position.set(0.1, 0.5, 0);
  const oar = makeCard([[-1.4, -0.03], [0.9, -0.03], [1.0, -0.1], [1.4, -0.1], [1.4, 0.1], [1.0, 0.1], [0.9, 0.03], [-1.4, 0.03]], { paper, thickness: 0.04, edgeWidth: 0.02, pxPerUnit: 60, seed: seed + 7, folds: [], back: false, contact: null,
    paint: (P) => { P.fill('#c9a274'); P.felt(0.5); } });
  oar.rotation.set(-Math.PI / 2, 0, 0.35); oar.position.set(0, 0.56, 0);
  return group(a, b, seat, oar);
}

// ---------------------------------------------------------------------------------------------------------------
// orchard, fields
// ---------------------------------------------------------------------------------------------------------------

/** Orchard ladder, leaning back (toward -Z) against whatever stands behind it. */
export function ladder(paper, { seed = 381 } = {}) {
  const c = drawnCard(paper, (g, ink) => {
    g.fillStyle = ink('#c49a62'); g.beginPath();
    g.moveTo(-0.46, 0); g.lineTo(-0.36, 0); g.lineTo(-0.2, 4.0); g.lineTo(-0.3, 4.0); g.closePath();
    g.moveTo(0.46, 0); g.lineTo(0.36, 0); g.lineTo(0.2, 4.0); g.lineTo(0.3, 4.0); g.closePath();
    for (let k = 0; k < 9; k++) { const y = 0.35 + k * 0.42, hw = 0.4 - y * 0.04; g.rect(-hw, y, hw * 2, 0.07); }
    g.fill();
  }, { w: 1.1, h: 4.1, res: 40, seed, name: 'ladder' });
  c.rotation.x = -0.32;
  return group(c);
}

/** A stack of apple crates heaped with apples (two crossed cards). */
export function crates(paper, { seed = 391 } = {}) {
  const draw = (g, ink) => {
    g.fillStyle = ink('#c49a62'); g.beginPath(); g.rect(-0.85, 0, 0.8, 0.5); g.rect(0.05, 0, 0.8, 0.5); g.rect(-0.42, 0.5, 0.8, 0.5); g.fill();
    g.fillStyle = ink('#b8352a'); many(g, [-0.3, -0.1, 0.1, 0.25, -0.2, 0.05].map((x, i) => ell(x, 1.04 + (i > 3 ? 0.12 : 0), 0.1, 0.1)));
    g.fillStyle = ink(shade('#c49a62', -0.3), 'print'); for (const [x, y] of [[-0.85, 0], [0.05, 0], [-0.42, 0.5]]) { g.fillRect(x, y + 0.2, 0.8, 0.04); g.fillRect(x + 0.05, y + 0.42, 0.7, 0.03); }
  };
  return crossed(drawnCard(paper, draw, { w: 1.9, h: 1.3, res: 50, seed, name: 'crates' }), drawnCard(paper, draw, { w: 1.9, h: 1.3, res: 50, seed: seed + 1, name: 'crates' }));
}

/** Hedgerow segment: a long banded hedge with hawthorn blossom, a darker fan card behind it for depth. */
export function hedgerow(paper, { w = 7.2, h = 1.7, seed = 401 } = {}) {
  const pts = simplifyOutline(P2.mound(rng(seed), { w, h, lobes: 14, depth: 0.14, n: 60 }), h * 0.02);
  const leaf = PAL.moss;
  const paint = (P) => {
    const { box, r } = P;
    P.gradient(shade(leaf, 0.14), shade(PAL.olive, -0.04), 0.2); P.felt(1);
    P.layer((g) => { for (let i = 0; i < 26; i++) { g.fillStyle = i % 3 ? PAL.sage : '#a9bd6a'; fillLeaf(g, box.x0 + box.w * r(), box.h * (0.35 + r() * 0.5), 0.55, r() * 6, 0.32); } }, PAL.sage, { lip: 0.7, depth: 0.6 });
    P.draw((g) => { g.fillStyle = rgba(PAL.cream, 0.9); for (let i = 0; i < 18; i++) { motif.flower(g, box.x0 + box.w * r(), box.h * (0.45 + r() * 0.45), 0.09, null, null); } });
    P.layer((g) => { for (let i = 0; i < 30; i++) { g.fillStyle = i % 2 ? PAL.sage : PAL.moss; fillLeaf(g, box.x0 + box.w * (i + 0.5) / 30, -0.03, 0.45 + r() * 0.2, Math.PI / 2 + (r() - 0.5) * 0.8, 0.22); } }, PAL.sage, { lip: 0.6, depth: 0.5 });
    P.innerShade(shade(PAL.olive, -0.5), { alpha: 0.35, blurPx: 8 });
  };
  const opts = { ...cardOpts(paper, h, w, { pxPerUnit: 34 }), paint, seed, back: 'mirror' };
  const front = makeCard(pts, opts);
  const rear = makeCard(pts.map(([x, y]) => [-x * 1.04, y * 1.12]).reverse(), { ...opts, seed: seed + 7 });
  for (const m of [].concat(rear.material)) if (m.color) m.color.multiplyScalar(0.82);
  rear.position.set(0.6, 0, -0.55);
  return group(rear, front);
}

/** Drystone wall segment: irregular stones under a row of upright cope stones, and its top as a lying strip. */
export function drystoneWall(paper, { w = 6.2, h = 1.05, seed = 411 } = {}) {
  const r = rng(seed);
  const top = [];
  for (let x = w / 2; x >= -w / 2 - 1e-6; x -= 0.31) top.push([x, h - 0.12 + (r() - 0.5) * 0.08], [x - 0.14, h + (r() - 0.5) * 0.06]);
  const pts = [[-w / 2, 0], [w / 2, 0], ...top.filter(([x]) => x >= -w / 2 && x <= w / 2)];
  const base = '#bdb196';
  const paint = (P) => {
    const { box, r: pr } = P;
    P.gradient(shade(base, 0.06), shade(base, -0.14), 0.3); P.felt(0.9);
    P.layer((g) => {
      for (let row = 0; row < 4; row++) for (let x = box.x0 - 0.2 + (row % 2) * 0.22; x < box.x1; x += 0.36 + pr() * 0.2) {
        g.fillStyle = [shade(base, 0.1), shade(base, -0.06), '#c9c0a8', '#a99d84'][Math.floor(pr() * 4)];
        g.beginPath(); g.ellipse(x, 0.12 + row * 0.22, 0.2 + pr() * 0.06, 0.09 + pr() * 0.03, (pr() - 0.5) * 0.4, 0, Math.PI * 2); g.fill();
      }
    }, base, { lip: 0.7, depth: 0.55, shade: 0.8 });
    P.marks('dab', { color: PAL.sage, alpha: 0.5, size: 0.12, density: 0.25, region: { ...box, y1: 0.35 } });
    P.innerShade('#4a3a26', { alpha: 0.32, blurPx: 6 });
  };
  const face = makeCard(pts, { ...cardOpts(paper, h, w, { pxPerUnit: 40 }), paint, seed, back: 'mirror' });
  const cap = makeCard(P2.rect(w, 0.6).map(([x, y]) => [x, y - 0.3]), { paper, thickness: 0.05, edgeWidth: 0.03, pxPerUnit: 20, seed: seed + 3, folds: [], back: false, contact: null, effects: 0,
    paint: (P) => { P.gradient(shade(base, 0.1), shade(base, -0.05), 0); P.felt(0.8); P.marks('dab', { color: shade(base, -0.25), alpha: 0.6, size: 0.25, density: 0.8 }); } });
  cap.rotation.x = -Math.PI / 2; cap.position.set(0, h - 0.06, -0.3);
  const back = makeCard(pts.map(([x, y]) => [-x, y]).reverse(), { ...cardOpts(paper, h, w, { pxPerUnit: 20 }), paint, seed: seed + 5, back: false, effects: 0 });
  back.rotation.y = Math.PI; back.position.z = -0.6;
  return group(face, back, cap);
}

/** A row of cabbages (four heads on a soil strip). */
export function cabbageRow(paper, { seed = 421 } = {}) {
  return drawnCard(paper, (g, ink) => {
    g.fillStyle = ink('#7a5a3a'); g.fillRect(-2.0, 0, 4.0, 0.08);
    for (let k = 0; k < 4; k++) {
      const x = -1.5 + k;
      g.fillStyle = ink('#6f9a55'); g.beginPath(); g.ellipse(x, 0.3, 0.46, 0.3, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = ink('#a9c77a'); g.beginPath(); g.ellipse(x, 0.38, 0.28, 0.24, 0, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = ink('#557a44', 'print'); for (let k = 0; k < 4; k++) { g.fillRect(-1.5 + k - 0.01, 0.15, 0.02, 0.35); }
  }, { w: 4.2, h: 0.75, res: 40, seed, name: 'cabbages' });
}

/** A row of lavender bushes. */
export function lavenderRow(paper, { seed = 431 } = {}) {
  return drawnCard(paper, (g, ink) => {
    g.fillStyle = ink('#6f7f4a'); g.beginPath(); for (let k = 0; k < 4; k++) g.ellipse(-1.5 + k, 0.28, 0.48, 0.28, 0, 0, Math.PI * 2); g.rect(-2, 0, 4, 0.2); g.fill();
    g.fillStyle = ink('#8d7bb0'); g.beginPath();
    for (let k = 0; k < 4; k++) for (let s = -3; s <= 3; s++) { const x = -1.5 + k + s * 0.1, a = s * 0.12; g.ellipse(x + Math.sin(a) * 0.25, 0.62 - Math.abs(s) * 0.07, 0.055, 0.2, a, 0, Math.PI * 2); }
    g.fill();
  }, { w: 4.2, h: 0.95, res: 40, seed, name: 'lavender' });
}

/** Stone footbridge: two arched parapet sides and a deck strip. Spans 8 m. */
export function footbridge(paper, { seed = 441, span = 8, width = 2.2 } = {}) {
  const hs = span / 2, deck = 1.5, arch = 1.15;
  const outline = [[-hs, 0], [-hs * 0.55, 0]];
  for (let k = 1; k < 12; k++) { const t = k / 12, x = -hs * 0.55 + t * hs * 1.1; outline.push([x, arch * Math.sin(Math.PI * t)]); }
  outline.push([hs * 0.55, 0], [hs, 0], [hs, deck - 0.4], [hs * 0.5, deck + 0.45], [0, deck + 0.55], [-hs * 0.5, deck + 0.45], [-hs, deck - 0.4]);
  const side = (s) => {
    const c = makeCard(outline, { ...cardOpts(paper, 2, span, { pxPerUnit: 36 }), seed: seed + s, back: false,
      paint: (P) => { stoneWall(P, '#c8bc9e', { courses: 8, alpha: 0.4 }); P.marks('dab', { color: PAL.sage, alpha: 0.55, size: 0.1, density: 0.3 }); P.innerShade('#4a3a26', { alpha: 0.35, blurPx: 8 }); } });
    c.position.z = s ? -width / 2 : width / 2;
    if (s) c.rotation.y = Math.PI;
    return c;
  };
  // the walkway: five flat plank strips following the hump of the parapet tops, between the two sides
  const top = (x) => (Math.abs(x) <= hs * 0.5 ? deck + 0.45 + 0.1 * (1 - Math.abs(x) / (hs * 0.5)) : deck - 0.4 + (0.85 * (hs - Math.abs(x))) / (hs * 0.5)) - 0.32;
  const xs = [-hs, -hs * 0.5, -hs * 0.15, hs * 0.15, hs * 0.5, hs];
  const planks = [];
  for (let k = 0; k < 5; k++) {
    const x0 = xs[k], x1 = xs[k + 1], y0 = top(x0), y1 = top(x1), len = Math.hypot(x1 - x0, y1 - y0);
    const d = makeCard(P2.rect(len + 0.06, width - 0.1), { paper, thickness: 0.05, edgeWidth: 0.03, pxPerUnit: 24, seed: seed + 7 + k, folds: [], back: false, contact: null, effects: 0,
      paint: paintWood({ wood: '#a98a62' }, { planks: 6 }) });
    d.rotation.set(-Math.PI / 2, 0, Math.atan2(y1 - y0, x1 - x0), 'ZXY'); // laid flat, then tilted up the hump
    d.position.set((x0 + x1) / 2, (y0 + y1) / 2, (width - 0.1) / 2);
    planks.push(d);
  }
  return group(side(0), side(1), ...planks);
}

// ---------------------------------------------------------------------------------------------------------------
// backdrop, sky
// ---------------------------------------------------------------------------------------------------------------

/** Far hilltop castle on its own mound: towers, crenellations, a pennant; tiny lit windows. One huge card. */
export function castle(paper, { seed = 451, w = 150, h = 92 } = {}) {
  const wins = [];
  const draw = (g, ink) => {
    g.fillStyle = ink('#8f9f6c'); g.beginPath(); g.moveTo(-w / 2, 0); g.bezierCurveTo(-w * 0.32, 30, -w * 0.15, 40, 0, 40); g.bezierCurveTo(w * 0.18, 40, w * 0.32, 28, w / 2, 0); g.closePath(); g.fill();
    const stone = '#cbc3a8';
    g.fillStyle = ink(stone);
    g.beginPath();
    g.rect(-24, 36, 48, 20);
    for (let x = -24; x < 24; x += 4) g.rect(x, 56, 2.2, 2.2);
    for (const [x, tw, th] of [[-26, 9, 34], [17, 9, 32], [-6, 13, 46]]) {
      g.rect(x, 36, tw, th);
      for (let k = 0; k < 3; k++) g.rect(x + k * tw / 2.6, 36 + th, tw / 5, 2.4);
      wins.push([x + tw / 2, 36 + th * 0.62]);
    }
    g.fill();
    g.fillStyle = ink(PAL.slate); g.beginPath(); g.moveTo(-7, 82); g.lineTo(0.5, 92 - 1); g.lineTo(8, 82); g.closePath(); g.fill();
    g.fillStyle = ink(PAL.brick); g.beginPath(); g.rect(0.2, 88, 0.6, 3); g.moveTo(0.8, 91); g.lineTo(6, 89.6); g.lineTo(0.8, 88.4); g.fill();
    g.fillStyle = ink(shade(stone, -0.4), 'print'); g.beginPath(); g.moveTo(-3.5, 36); g.lineTo(-3.5, 42); g.arc(0, 42, 3.5, Math.PI, 0, true); g.lineTo(3.5, 36); g.fill();
    for (const [x, y] of wins) { g.fillStyle = ink('#f0c060', 'print'); g.fillRect(x - 0.8, y, 1.6, 2.6); }
  };
  const [raw, paint] = drawnPiece(draw, { w: w + 4, h: h + 4, res: 2.4, name: 'castle' });
  return makeCard(simplifyOutline(raw, 0.6), { paper, thickness: 0.8, edgeWidth: 1.0, pxPerUnit: 5, seed, back: false, contact: null, effects: 0,
    paint: (P) => { paint(P); P.glow((gc) => { for (const [x, y] of wins) gc.fillRect(x - 0.8, y, 1.6, 2.6); }); } });
}

/** Hot-air balloon: a gored envelope in the palette's stripes, ropes and a wicker basket, a burner that glows after
 *  dark. Two crossed cards. ~19 m tall. */
export function balloon(paper, { seed = 461, stripes = [PAL.brick, PAL.cream, PAL.ochre, PAL.sky] } = {}) {
  const cy = 12.6, rx = 6, ry = 6.6;
  const draw = (g, ink) => {
    g.fillStyle = ink('#b48a5a'); g.fillRect(-0.85, 0, 1.7, 1.3);
    g.fillStyle = ink('#6b4a30'); g.beginPath(); g.moveTo(-0.85, 1.2); g.lineTo(-1.3, 6.6); g.lineTo(-1.0, 6.6); g.lineTo(-0.6, 1.2); g.closePath(); g.moveTo(0.85, 1.2); g.lineTo(1.3, 6.6); g.lineTo(1.0, 6.6); g.lineTo(0.6, 1.2); g.closePath(); g.fill();
    g.fillStyle = ink(stripes[0]); g.beginPath(); g.ellipse(0, cy, rx, ry, 0, 0, Math.PI * 2); g.moveTo(-rx * 0.72, cy - ry * 0.7); g.quadraticCurveTo(-1.6, 7.5, -1.3, 6.4); g.lineTo(1.3, 6.4); g.quadraticCurveTo(1.6, 7.5, rx * 0.72, cy - ry * 0.7); g.closePath(); g.fill();
    g.fillStyle = ink(stripes[1], 'print');
    for (const f of [-0.62, 0, 0.62]) { g.beginPath(); g.ellipse(f * rx * 0.85, cy, rx * 0.16 * (1 - Math.abs(f) * 0.4), ry * 0.98, 0, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = ink(stripes[2], 'print'); g.fillRect(-rx, cy + ry * 0.35, rx * 2, 0.9); g.fillRect(-rx, cy - ry * 0.4, rx * 2, 0.7);
    g.fillStyle = ink(stripes[3], 'print'); for (const f of [-0.31, 0.31]) { g.beginPath(); g.ellipse(f * rx * 0.85, cy, rx * 0.07, ry * 0.95, 0, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = ink(IRON); g.fillRect(-1.35, 6.3, 2.7, 0.3);
  };
  const glow = (gc) => { gc.beginPath(); gc.ellipse(0, 5.9, 0.5, 0.45, 0, 0, Math.PI * 2); gc.fill(); gc.fillRect(-0.85, 0.85, 1.7, 0.45); };
  const draw2 = (g, ink) => { draw(g, ink); g.fillStyle = ink('#ffd27a', 'print'); g.beginPath(); g.ellipse(0, 5.9, 0.5, 0.45, 0, 0, Math.PI * 2); g.fill(); };
  const a = drawnCard(paper, draw2, { w: rx * 2 + 1, h: cy + ry + 0.6, res: 10, seed, name: 'balloon', ppu: 11, glow, contact: false });
  const b = drawnCard(paper, draw2, { w: rx * 2 + 1, h: cy + ry + 0.6, res: 10, seed: seed + 1, name: 'balloon', ppu: 8, glow, contact: false, effects: 0 });
  return crossed(a, b);
}
