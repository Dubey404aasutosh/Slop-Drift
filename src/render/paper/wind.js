// PaperRazzi wind: a gusty breeze through the vale and the car's wake, both in the vertex shader of the paper cards
// (and their shadow depth pass), driven by one shared uniforms object updated once a frame. No per-instance CPU work.
//
//  - sway    each piece leans downwind, more toward its top (height^2 within the piece), with gust waves travelling
//            downwind across the land and a per-instance phase (hashed from its position)
//  - flutter cards that hang (bunting, washing) ripple along their width, pinned at their posts
//  - wake    pieces within ~14 m of where the car passed in the last ~1.2 s bend away from its line and spring back
//            (a damped wobble of the time since each trail point), scaled by the car's speed
// A folded (flat) piece does not move: everything is weighted by how upright the instance stands.
//
// The JS functions below mirror the GLSL (tests/paper.test.mjs checks them); keep the two in step.
import * as THREE from 'three';

/** Per time of day: breeze strength (sway multiplier) and gust depth. Calmer at night. */
export const WIND_LOOKS = Object.freeze({
  day: Object.freeze({ strength: 1, gust: 0.6 }),
  sunset: Object.freeze({ strength: 0.8, gust: 0.5 }),
  night: Object.freeze({ strength: 0.45, gust: 0.3 }),
});

// Per kind: sway (m at the top of the piece at full breeze), flutter (m, hanging cards), wake (m at the top when a
// fast car brushes past), halfW (m: flutter pinned at +-halfW, 0 = unpinned). Kinds not listed (buildings, walls,
// rocks, sheep, hills, ...) are not touched (and keep their plain shader).
export const WIND_KINDS = Object.freeze({
  treeSage: { sway: 0.3, wake: 0.12 }, treeMoss: { sway: 0.3, wake: 0.12 }, treeOchre: { sway: 0.3, wake: 0.12 },
  treePoplar: { sway: 0.4, wake: 0.12 }, pineOlive: { sway: 0.2, wake: 0.08 }, pineMoss: { sway: 0.2, wake: 0.08 },
  orchardTree: { sway: 0.22, wake: 0.1 }, orchardPear: { sway: 0.22, wake: 0.1 },
  bushSage: { sway: 0.08, wake: 0.42 }, bushMoss: { sway: 0.08, wake: 0.42 }, bushRust: { sway: 0.08, wake: 0.42 },
  flowers: { sway: 0.09, wake: 0.4 }, flowersRed: { sway: 0.09, wake: 0.4 }, tuft: { sway: 0.11, wake: 0.42 },
  reeds: { sway: 0.2, wake: 0.26 }, lavender: { sway: 0.05, wake: 0.14 }, cabbages: { sway: 0.015, wake: 0.05 },
  hedgerow: { sway: 0.06, wake: 0.18 }, scarecrow: { sway: 0.05, wake: 0.08 },
  bunting: { sway: 0, flutter: 0.2, wake: 0.22, halfW: 8.5 }, washing: { sway: 0.03, flutter: 0.14, wake: 0.14, halfW: 3.7 },
  lamp: { sway: 0.05, wake: 0.09 }, balloon: { sway: 0.35, wake: 0 },
});

export const TRAIL_SPACING = 0.15;   // s between wake trail points
export const WAKE_INNER = 4.5;       // m: full push within (the verge starts ~9 m off the centreline)
export const WAKE_RADIUS = 14;       // m: none beyond
export const WAKE_DECAY = 2.2;       // 1/s
export const WAKE_FREQ = 11;         // rad/s

/** Gust factor in [0.1, 1] at ground point (x, z), time t, for wind direction (dx, dz) (unit): waves travel downwind. */
export function gustAt(x, z, t, dx, dz) {
  const wave = (x * dx + z * dz) * 0.045 - t * 1.7;
  return 0.55 + 0.45 * Math.sin(wave) * Math.sin(wave * 0.37 + 1.3);
}
/** Gust waves travel downwind at this speed (m/s). */
export const GUST_SPEED = 1.7 / 0.045;

/** The damped spring of the wake: a piece the car passed `age` seconds ago (1 at age 0, decays to ~0 by ~1.5 s). */
export function wakeWobble(age, phase = 0) {
  return Math.exp(-age * WAKE_DECAY) * Math.cos(age * WAKE_FREQ + phase);
}

/** Wake strength factor for a piece `dist` m from a trail point of a car at `speed` m/s (0 beyond WAKE_RADIUS). */
export function wakeReach(dist, speed) {
  const t = Math.min(1, Math.max(0, (dist - WAKE_INNER) / (WAKE_RADIUS - WAKE_INNER)));
  const near = 1 - t * t * (3 - 2 * t);
  return near * Math.min(1.5, Math.max(0, speed / 30));
}

/** Height weight within a piece: 0 at its foot, 1 at its top (quadratic, so the trunk stays put). */
export function heightWeight(y, h) {
  const k = Math.min(1.3, Math.max(0, y / h));
  return k * k;
}

/** Upright weight of an instance from its up axis' world y component (unit): folded pieces (flat) do not move. */
export function uprightWeight(upY) {
  const t = Math.min(1, Math.max(0, (upY - 0.55) / (0.92 - 0.55)));
  return t * t * (3 - 2 * t);
}

/**
 * The car's recent path for the wake: `n` points `TRAIL_SPACING` s apart, each vec4(x, z, age, speed), newest first.
 * Only the first `active` points are fed (Low quality uses fewer); the rest stay far away. update() is O(n) per frame
 * (a fixed handful of uniforms), no allocation.
 */
export class WakeTrail {
  constructor(n = 8) {
    this.n = n;
    this.active = n;
    this.points = Array.from({ length: n }, () => new THREE.Vector4(1e6, 1e6, 99, 0));
    this.sinceDrop = TRAIL_SPACING;
  }

  /** Advance by dt and note the car at (x, z) moving at `speed` m/s (call every frame; dt 0 is fine). */
  update(dt, x, z, speed) {
    this.sinceDrop += dt;
    const pts = this.points;
    for (let k = 0; k < this.active; k++) pts[k].z += dt;
    if (this.sinceDrop >= TRAIL_SPACING) {
      this.sinceDrop = 0;
      // shift: the oldest drops off, the newest slot becomes the car's position now
      const m = this.active, last = pts[m - 1];
      for (let k = m - 1; k > 0; k--) pts[k] = pts[k - 1];
      pts[0] = last;
      last.set(x, z, 0, speed);
    }
  }

  setActive(m) {
    this.active = Math.max(1, Math.min(this.n, m));
    for (let k = this.active; k < this.n; k++) this.points[k].set(1e6, 1e6, 99, 0);
  }

  /** Forget the trail (teleports, resets). */
  clear() {
    for (const p of this.points) p.set(1e6, 1e6, 99, 0);
    this.sinceDrop = TRAIL_SPACING;
  }
}

/** The wind's direction (unit x, z) at time t: veers slowly through about +-40 degrees. */
export function windDir(t, out = { x: 0, z: 0 }) {
  const a = 0.6 + 0.42 * Math.sin(t * 0.013) + 0.12 * Math.sin(t * 0.051 + 1.1);
  out.x = Math.cos(a); out.z = Math.sin(a);
  return out;
}

/** The shared uniforms every wind material and its depth twin read (update their values, never replace them). */
export function windUniforms(trail) {
  return {
    uWTime: { value: 0 },
    uWind: { value: new THREE.Vector4(0.82, 0.57, 1, 0.6) }, // dir x, dir z, strength, gust
    uTrail: { value: trail.points },
  };
}

const GLSL_PARS = /* glsl */`
uniform float uWTime;
uniform vec4 uWind;
uniform vec4 uWKind;   // sway, flutter, wake, height of the piece
uniform float uWHalfW;
uniform vec4 uTrail[WIND_TRAIL];
float paperWindHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 paperWindOffset(vec3 local) {
#ifdef USE_INSTANCING
  mat4 M = instanceMatrix;
#else
  mat4 M = mat4(1.0);
#endif
  vec3 base = M[3].xyz;
  float s2 = max(dot(M[1].xyz, M[1].xyz), 1e-6);
  float upY = M[1].y / sqrt(s2);
  float upright = smoothstep(0.55, 0.92, upY);
  if (upright <= 0.0) return vec3(0.0);
  float k = clamp(local.y / uWKind.w, 0.0, 1.3);
  float hw = k * k;
  float ph = paperWindHash(floor(base.xz * 4.0)) * 6.2832;
  vec2 dir = uWind.xy;
  float wave = dot(base.xz, dir) * 0.045 - uWTime * 1.7;
  float gust = 0.55 + 0.45 * sin(wave) * sin(wave * 0.37 + 1.3);
  float sway = uWind.z * ((0.35 + uWind.w * gust) * (0.75 + 0.25 * sin(uWTime * 1.9 + ph)) + 0.12 * sin(uWTime * 3.1 + ph * 1.7));
  vec3 off = vec3(dir.x, 0.0, dir.y) * (uWKind.x * hw * sway);
  off.xz += vec2(-dir.y, dir.x) * (uWKind.x * hw * 0.25 * uWind.z * sin(uWTime * 2.3 + ph * 2.0));
  // a card hung between posts (bunting, washing) is pinned at them: the posts stand still
  float pin = uWHalfW > 0.0 ? 1.0 - smoothstep(0.72, 1.0, abs(local.x) / uWHalfW) : 1.0;
  // Medium and Low (WIND_LOW): sway only, no card flutter and no car wake (the trail loop is the costly part)
#ifndef WIND_LOW
  if (uWKind.y > 0.0) {
    float rip = sin(uWTime * 6.5 + local.x * 1.7 + ph) * (0.5 + 0.5 * gust) * (0.4 + 0.6 * uWind.z);
    off += (M[2].xyz / sqrt(max(dot(M[2].xyz, M[2].xyz), 1e-6))) * (uWKind.y * rip * pin);
  }
  if (uWKind.z > 0.0) {
    float wk = uWKind.z * pin;
    for (int i = 0; i < WIND_TRAIL; i++) {
      vec4 tr = uTrail[i];
      vec2 d = base.xz - tr.xy;
      float dist = length(d);
      float near = 1.0 - smoothstep(${WAKE_INNER.toFixed(1)}, ${WAKE_RADIUS.toFixed(1)}, dist);
      if (near <= 0.0) continue;
      float wob = exp(-tr.z * ${WAKE_DECAY.toFixed(2)}) * cos(tr.z * ${WAKE_FREQ.toFixed(1)} + ph);
      off.xz += (d / max(dist, 0.5)) * (wk * near * clamp(tr.w / 30.0, 0.0, 1.5) * wob * 0.5 * k);
      off.y += wk * near * clamp(tr.w / 30.0, 0.0, 1.5) * abs(wob) * 0.12 * k;
    }
  }
#endif
  off *= upright;
  // world offset -> the instance's object space (orthogonal columns, maybe scaled apart: a rising piece stretches y)
  return vec3(dot(M[0].xyz, off) / max(dot(M[0].xyz, M[0].xyz), 1e-6), dot(M[1].xyz, off) / s2, dot(M[2].xyz, off) / max(dot(M[2].xyz, M[2].xyz), 1e-6));
}
`;

function inject(shader, shared, own, { trail, low }) {
  Object.assign(shader.uniforms, shared, own);
  shader.vertexShader = `#define WIND_TRAIL ${trail}\n${low ? '#define WIND_LOW\n' : ''}` + shader.vertexShader
    .replace('#include <common>', `#include <common>\n${GLSL_PARS}`)
    .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += paperWindOffset(transformed);');
}

/**
 * Make a paper card material (and a shadow depth material for its meshes) sway with the wind. `shared` is the
 * windUniforms() object; `params` a WIND_KINDS entry; `h` the piece's height. Returns { depth, own }: the depth
 * material to set as every mesh's customDepthMaterial and the kind's own uniforms.
 */
export function windify(material, shared, params, h, opts) {
  const own = {
    uWKind: { value: new THREE.Vector4(params.sway || 0, params.flutter || 0, params.wake || 0, Math.max(0.3, h)) },
    uWHalfW: { value: params.halfW || 0 },
  };
  const base = material.onBeforeCompile;
  const baseKey = material.customProgramCacheKey;
  const key = `wind-${opts.trail}-${opts.low ? 'low' : 'high'}`;
  material.onBeforeCompile = (shader, renderer) => { base?.call(material, shader, renderer); inject(shader, shared, own, opts); };
  material.customProgramCacheKey = () => `${baseKey ? baseKey.call(material) : ''}-${key}`;
  const depth = new THREE.MeshDepthMaterial();
  depth.onBeforeCompile = (shader) => inject(shader, shared, own, opts);
  depth.customProgramCacheKey = () => `paper-depth-${key}`;
  return { depth, own };
}
