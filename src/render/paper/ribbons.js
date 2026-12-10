// Paper Vale v2 ground ribbons: the brook and the footpaths, printed strips of torn paper laid on the meadow (one
// mesh, one draw call, one small atlas: the brook in the top half, the path in the bottom half, each tiling along
// its length). Edges are torn: the print's alpha is cut with a jittered fibrous fringe and the material alpha-tests it.
import * as THREE from 'three';
import { paperMaterial } from '../../vendor/papercraft/paperkit-3d.js';
import { rng, shade, rgba } from '../../vendor/papercraft/paperkit-2d.js';
import { PAL } from '../paperPrints.js';

const TILE = 24; // metres of ribbon per texture repeat
const W = 512, H = 256;

/** Catmull-Rom through control points [[x, z], ...] at about `step` m. */
export function smoothPath(ctrl, step = 2) {
  const out = [];
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  out.push(ctrl[ctrl.length - 1].slice());
  return out;
}

function printAtlas() {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = rng(181);
  const band = (y0, h, base, paint) => {
    g.save();
    g.beginPath(); g.rect(0, y0, W, h); g.clip();
    g.fillStyle = base; g.fillRect(0, y0, W, h);
    paint(y0, h);
    g.restore();
    // torn edges: clear a jittered fringe top and bottom (alpha cut), with a pale fibre rim inside it
    for (const top of [true, false]) {
      g.save();
      g.beginPath();
      const yEdge = top ? y0 : y0 + h;
      g.moveTo(0, yEdge);
      for (let x = 0; x <= W; x += 4) {
        const j = 9 + 7 * Math.sin(x * 0.045 + (top ? 0 : 2)) * Math.sin(x * 0.013 + (top ? 1 : 4)) + r() * 4;
        g.lineTo(x, top ? y0 + j : y0 + h - j);
      }
      g.lineTo(W, yEdge); g.closePath();
      g.globalCompositeOperation = 'destination-out'; g.fill();
      g.restore();
    }
  };
  // brook (top half): water with a shallow warm band at the banks, ripple slivers, a few lily pads, a cream fibre rim
  band(0, H / 2, PAL.water, (y0, h) => {
    const cy = y0 + h / 2;
    const gr = g.createLinearGradient(0, y0, 0, y0 + h);
    gr.addColorStop(0.12, '#9cbcab'); gr.addColorStop(0.32, PAL.water); gr.addColorStop(0.5, shade(PAL.water, -0.16)); gr.addColorStop(0.68, PAL.water); gr.addColorStop(0.88, '#9cbcab');
    g.fillStyle = gr; g.fillRect(0, y0, W, h);
    g.fillStyle = rgba('#eef4e8', 0.6);
    for (let i = 0; i < 40; i++) { const x = r() * W, y = cy + (r() - 0.5) * h * 0.5, L = 14 + r() * 22; for (const dx of [0, -W, W]) { g.beginPath(); g.ellipse(x + dx, y, L, 1.8, 0, 0, Math.PI * 2); g.fill(); } }
    for (let i = 0; i < 5; i++) {
      const x = r() * W, y = cy + (r() < 0.5 ? -1 : 1) * h * (0.18 + r() * 0.08), rad = 7 + r() * 4, a0 = r() * 6;
      for (const dx of [0, -W, W]) { g.fillStyle = i % 2 ? PAL.sage : PAL.moss; g.beginPath(); g.moveTo(x + dx, y); g.arc(x + dx, y, rad, a0 + 0.5, a0 + Math.PI * 2 - 0.2); g.closePath(); g.fill(); }
    }
    g.fillStyle = rgba('#f4ead2', 0.9); g.fillRect(0, y0 + 9, W, 5); g.fillRect(0, y0 + h - 14, W, 5);
    g.fillStyle = rgba(PAL.moss, 0.55); g.fillRect(0, y0 + 12, W, 4); g.fillRect(0, y0 + h - 16, W, 4);
  });
  // footpath (bottom half): kraft earth, two worn wheel lines, pebbles, grass tufts at the edges
  band(H / 2, H / 2, '#c9a978', (y0, h) => {
    g.fillStyle = rgba(shade('#c9a978', -0.14), 0.7); g.fillRect(0, y0 + h * 0.3, W, h * 0.1); g.fillRect(0, y0 + h * 0.6, W, h * 0.1);
    for (let i = 0; i < 140; i++) {
      const x = r() * W, y = y0 + 14 + r() * (h - 28), rr = 1.5 + r() * 3;
      for (const dx of [0, -W, W]) { g.fillStyle = r() < 0.5 ? '#b49468' : '#e0c99c'; g.beginPath(); g.ellipse(x + dx, y, rr * 1.3, rr, r(), 0, Math.PI * 2); g.fill(); }
    }
    g.fillStyle = PAL.sage;
    for (let i = 0; i < 60; i++) {
      const x = r() * W, top = i % 2, y = top ? y0 + 12 : y0 + h - 12, L = 6 + r() * 8;
      for (const dx of [0, -W, W]) { g.beginPath(); g.moveTo(x + dx - 2, y); g.lineTo(x + dx + (r() - 0.5) * 6, top ? y + L : y - L); g.lineTo(x + dx + 2, y); g.closePath(); g.fill(); }
    }
  });
  return c;
}

/**
 * One mesh for every ribbon. ribbons: [{ pts: [[x, z], ...], width, kind: 'brook' | 'path', lift }]; heightAt(x, z)
 * is the ground. Returns { mesh, dispose }.
 */
export function buildRibbons(ribbons, heightAt, paper, anisotropy = 4) {
  const pos = [], uv = [], idx = [];
  for (const rb of ribbons) {
    const pts = rb.pts, n = pts.length;
    if (n < 2) continue;
    const v0 = rb.kind === 'brook' ? 0.5 : 0, lift = rb.lift ?? 0.1;
    let along = 0;
    const base = pos.length / 3;
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      let tx = b[0] - a[0], tz = b[1] - a[1];
      const L = Math.hypot(tx, tz) || 1; tx /= L; tz /= L;
      if (i) along += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      const w = rb.width * (0.85 + 0.15 * Math.sin(along * 0.11 + n));
      for (const side of [-1, 1]) {
        const x = pts[i][0] - tz * side * w / 2, z = pts[i][1] + tx * side * w / 2;
        pos.push(x, heightAt(x, z) + lift, z);
        uv.push(along / TILE, v0 + (side < 0 ? 0.0 : 0.5));
      }
      if (i) { const k = base + (i - 1) * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  // faces up whatever the strip's turning sense
  const nrm = geo.attributes.normal;
  let up = 0; for (let i = 0; i < nrm.count; i++) up += nrm.getY(i);
  if (up < 0) { for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; } geo.setIndex(idx); geo.computeVertexNormals(); }
  const tex = new THREE.CanvasTexture(printAtlas());
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  const mat = paperMaterial({ map: tex, normalMap: paper.normalMap, normalScale: 0.5, alphaTest: 0.5 });
  mat.polygonOffset = true; mat.polygonOffsetFactor = -2; mat.polygonOffsetUnits = -2;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'paper:ribbons';
  mesh.receiveShadow = true;
  return { mesh, dispose: () => { geo.dispose(); mat.dispose(); tex.dispose(); } };
}
