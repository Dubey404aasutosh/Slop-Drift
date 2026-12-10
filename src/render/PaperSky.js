import * as THREE from 'three';

// Paper Vale's sky (this map only; Atmosphere hides the shared Preetham dome here). One camera-following dome, one
// draw call: a printed-paper backdrop with soft cut-card strata stepping up from the horizon, a cut-paper sun disc
// (day, dusk), a paper moon with printed craters (night) and pin-prick stars that twinkle in the shader. The scenery's
// card hills and clouds stand in front of it. Colours are authored as they should look on screen (the dome is not
// tone mapped); the horizon takes the fog's on-screen colour (displayFogColor) so the haze melts into the sky.
//
// Changing the look is a uniform crossfade (CPU lerp of a dozen values for ~0.6 s), never a rebuild.

const LOOKS = Object.freeze({
  // Warm late morning: blue-grey paper overhead fading to the cream haze.
  day: Object.freeze({
    zenith: 0x7f9dbb, mid: 0xaabdcc, high: 0x90abc6, glow: 0xfff0d6, glowAmount: 0.35,
    strata: 0xf7ecd8, strataAmount: 0.4, shadow: 0.07, grain: 0.13,
    sun: 0xfff3d2, sunRim: 0xf2c97c, sunAmount: 1, sunSize: 0.052, sunHalo: 0.32,
    moonAmount: 0, starAmount: 0, wisp: 0xfffaf0, wispAmount: 0.4, bands: 0,
  }),
  // Dusk: slate overhead, lilac through the middle, peach at the horizon, a low amber-rose sun among the strata.
  sunset: Object.freeze({
    zenith: 0x4c5680, mid: 0xdc9c9c, high: 0x9a86ac, glow: 0xffb070, glowAmount: 0.8,
    strata: 0xeaa8a2, strataAmount: 0.5, shadow: 0.12, grain: 0.14,
    sun: 0xffd29a, sunRim: 0xf07a4e, sunAmount: 1, sunSize: 0.06, sunHalo: 0.55,
    moonAmount: 0, starAmount: 0.22, wisp: 0xffd6ae, wispAmount: 0.45, bands: 1,
  }),
  // Night: deep indigo card, near-black overhead, a faint warm glow left on the horizon, the moon and the stars.
  night: Object.freeze({
    zenith: 0x070a1a, mid: 0x1c2550, high: 0x111735, glow: 0x8a5a4a, glowAmount: 0.4,
    strata: 0x2a3263, strataAmount: 0.5, shadow: 0.22, grain: 0.18,
    sun: 0xfff3d2, sunRim: 0xf2c97c, sunAmount: 0, sunSize: 0.05, sunHalo: 0,
    moonAmount: 1, starAmount: 1, wisp: 0x39436e, wispAmount: 0.32, bands: 0,
  }),
});

const COLOR_KEYS = ['zenith', 'mid', 'high', 'glow', 'strata', 'sun', 'sunRim', 'horizon', 'below', 'wisp'];
const SCALAR_KEYS = ['glowAmount', 'strataAmount', 'shadow', 'grain', 'sunAmount', 'sunSize', 'sunHalo', 'moonAmount', 'starAmount', 'wispAmount', 'bands'];

/** The look the sky and the lights use for a time of day on this map (dawn renders the dusk look). */
export function paperLookKey(name) {
  return name === 'night' ? 'night' : name === 'sunset' || name === 'dawn' ? 'sunset' : 'day';
}

// three's ACES filmic curve (tonemapping_pars_fragment), so the sky's horizon can take the fog's on-screen colour.
function acesChannelFit(v) {
  return (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081);
}
/** Linear fog colour → the linear value of what ACES shows on screen at this exposure (written into `out`). */
export function displayFogColor(color, exposure, out = new THREE.Color()) {
  const k = exposure / 0.6;
  const r = color.r * k, g = color.g * k, b = color.b * k;
  const ir = acesChannelFit(0.59719 * r + 0.35458 * g + 0.04823 * b);
  const ig = acesChannelFit(0.07600 * r + 0.90834 * g + 0.01566 * b);
  const ib = acesChannelFit(0.02840 * r + 0.13383 * g + 0.83777 * b);
  const clamp = (v) => Math.min(1, Math.max(0, v));
  return out.setRGB(
    clamp(1.60475 * ir - 0.53108 * ig - 0.07367 * ib),
    clamp(-0.10208 * ir + 1.10813 * ig - 0.00605 * ib),
    clamp(-0.00327 * ir - 0.07276 * ig + 1.07602 * ib),
  );
}

/**
 * Tileable 256² paper stock: R fine fibre + speckle, G soft mottling, B long fibres (each centred on 0.5).
 * Deterministic, made once, no DOM.
 */
function makeGrainTexture(size = 256) {
  let state = 0x51a7e3;
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const n = size * size;
  const fine = new Float32Array(n);
  const mottle = new Float32Array(n);
  const long = new Float32Array(n);
  const wrap = (v) => ((v % size) + size) % size;
  for (let i = 0; i < n; i += 1) fine[i] = (random() - 0.5) * 0.5;
  const strokes = (buffer, count, minLen, maxLen, weight) => {
    for (let k = 0; k < count; k += 1) {
      const x0 = random() * size;
      const y0 = random() * size;
      const angle = random() * Math.PI;
      const length = minLen + random() * (maxLen - minLen);
      const w = (random() < 0.55 ? 1 : -1) * weight * (0.5 + random());
      const bend = (random() - 0.5) * 0.04;
      let a = angle;
      let x = x0;
      let y = y0;
      for (let s = 0; s < length; s += 1) {
        const fade = Math.sin((s / length) * Math.PI);
        buffer[wrap(Math.round(y)) * size + wrap(Math.round(x))] += w * fade;
        a += bend;
        x += Math.cos(a);
        y += Math.sin(a);
      }
    }
  };
  strokes(fine, 1400, 4, 16, 0.55);
  strokes(long, 260, 24, 70, 0.6);
  // Soft mottling: tileable value noise at two periods.
  for (const [cells, amp] of [[8, 0.6], [16, 0.35], [32, 0.2]]) {
    const lattice = new Float32Array(cells * cells);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = random() - 0.5;
    const step = size / cells;
    for (let y = 0; y < size; y += 1) {
      const gy = y / step;
      const iy = Math.floor(gy);
      const fy = gy - iy;
      const sy = fy * fy * (3 - 2 * fy);
      for (let x = 0; x < size; x += 1) {
        const gx = x / step;
        const ix = Math.floor(gx);
        const fx = gx - ix;
        const sx = fx * fx * (3 - 2 * fx);
        const at = (cx, cy) => lattice[(cy % cells) * cells + (cx % cells)];
        const top = at(ix, iy) + (at(ix + 1, iy) - at(ix, iy)) * sx;
        const bottom = at(ix, iy + 1) + (at(ix + 1, iy + 1) - at(ix, iy + 1)) * sx;
        mottle[y * size + x] += (top + (bottom - top) * sy) * amp;
      }
    }
  }
  const data = new Uint8Array(n * 4);
  const byte = (v) => Math.max(0, Math.min(255, Math.round(128 + v * 255)));
  for (let i = 0; i < n; i += 1) {
    data[i * 4] = byte(fine[i] * 0.5);
    data[i * 4 + 1] = byte(mottle[i] * 0.55);
    data[i * 4 + 2] = byte(long[i] * 0.5);
    data[i * 4 + 3] = 255;
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.colorSpace = THREE.NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const VERTEX = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position.z = gl_Position.w; // on the far plane: drawn after the scene, only where nothing else is
  }
`;

const FRAGMENT = /* glsl */`
  uniform vec3 uZenith, uMid, uHigh, uHorizon, uBelow, uGlow, uStrata, uSun, uSunRim, uWisp;
  uniform float uGlowAmount, uStrataAmount, uShadow, uGrain, uSunAmount, uSunSize, uSunHalo, uMoonAmount, uStarAmount;
  uniform float uWispAmount, uBands;
  // Sky motion runs on uTime (seconds, wrapping every hour): every drift, wheel and sway below turns a whole number of
  // times per hour (TURN = one turn per hour), so the wrap is seamless.
  const float TURN = 6.2831853 / 3600.0;
  uniform vec3 uSunDir, uMoonDir;
  uniform float uTime;
  uniform sampler2D uGrainMap;
  varying vec3 vDir;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  // A hand-cut edge running round the horizon: smooth and periodic in azimuth.
  float cutWave(float a, float seed) {
    return sin(a * 5.0 + seed) * 0.42 + sin(a * 11.0 + seed * 2.3) * 0.3 + sin(a * 23.0 + seed * 4.1) * 0.18 + sin(a * 53.0 + seed * 1.7) * 0.06;
  }
  vec3 gradientAt(float h) {
    float up = max(h, 0.0);
    vec3 c = mix(uHorizon, uMid, smoothstep(0.0, 0.2, up));
    c = mix(c, uHigh, smoothstep(0.16, 0.42, up));
    c = mix(c, uZenith, smoothstep(0.38, 0.85, up));
    return mix(c, uBelow, smoothstep(0.0, -0.06, h));
  }
  // Disc coordinates around a direction: |p| = 1 on the rim.
  vec2 discCoords(vec3 d, vec3 centre, float size) {
    vec3 t1 = normalize(cross(centre, vec3(0.0, 1.0, 0.0)));
    vec3 t2 = cross(t1, centre);
    return vec2(dot(d, t1), dot(d, t2)) / size;
  }
  float rimWobble(vec2 p, float seed) {
    float th = atan(p.y, p.x);
    return 1.0 + 0.022 * sin(th * 6.0 + seed) + 0.012 * sin(th * 11.0 + seed * 2.1) + 0.006 * sin(th * 23.0 + seed * 0.7);
  }
  float crater(vec2 p, vec2 c, float r, out float rim) {
    float d = length(p - c) / r;
    float aa = fwidth(d) * 1.2;
    rim = smoothstep(0.74 - aa, 0.8, d) * (1.0 - smoothstep(1.0 - aa, 1.0 + aa, d));
    return 1.0 - smoothstep(1.0 - aa, 1.0 + aa, d);
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    float az = atan(d.x, -d.z);

    // Paper stock, mapped three ways so there is no seam or pole.
    vec3 w = pow(abs(d), vec3(4.0));
    w /= (w.x + w.y + w.z);
    vec3 fine = texture2D(uGrainMap, d.zy * 3.1).rgb * w.x + texture2D(uGrainMap, d.xz * 3.1).rgb * w.y + texture2D(uGrainMap, d.xy * 3.1).rgb * w.z;
    float mottle = texture2D(uGrainMap, d.xz * 0.55 + d.y * 0.37).g - 0.5;
    float grain = (fine.r - 0.5) * 1.2 + (fine.b - 0.5) * 0.9 + mottle * 0.8;

    vec3 sky = gradientAt(h);

    // A warm bloom of light along the horizon under the sun (or the village glow at night).
    vec2 dirFlat = d.xz / max(length(d.xz), 1e-4);
    vec2 sunFlat = uSunDir.xz / max(length(uSunDir.xz), 1e-4);
    float toward = 0.5 + 0.5 * dot(dirFlat, sunFlat);
    float glowShape = exp(-max(h, 0.0) * 6.5) * smoothstep(-0.04, 0.02, h);
    sky = mix(sky, uGlow, uGlowAmount * glowShape * (0.35 + 0.65 * toward * toward));

    // Dusk: soft warm light bands sliding slowly along the horizon.
    if (uBands > 0.001) {
      float sweep = sin(az * 4.0 - uTime * TURN * 20.0 + 1.6 * sin(az * 1.3 + uTime * TURN * 9.0));
      float band = smoothstep(0.2, 1.0, sweep) * exp(-max(h, 0.0) * 4.5) * smoothstep(0.0, 0.06, h);
      sky = mix(sky, uGlow * 1.08, uBands * 0.24 * band * (0.4 + 0.6 * toward));
    }

    // Pin-prick stars on a cube grid; each pricked hole lets warm white light through and twinkles.
    if (uStarAmount > 0.001 && h > 0.0) {
      // The sky wheels slowly about a pole 50 degrees up in the north (-Z): one turn an hour, about 6 degrees a minute.
      const vec3 pole = vec3(0.0, 0.766, -0.643);
      float wheel = uTime * TURN;
      vec3 sd = d * cos(wheel) + cross(pole, d) * sin(wheel) + pole * dot(pole, d) * (1.0 - cos(wheel));
      vec3 a = abs(sd);
      vec2 uv;
      float face;
      if (a.x > a.y && a.x > a.z) { uv = sd.zy / a.x; face = sd.x > 0.0 ? 1.0 : 2.0; }
      else if (a.y > a.z) { uv = sd.xz / a.y; face = sd.y > 0.0 ? 3.0 : 6.0; }
      else { uv = sd.xy / a.z; face = sd.z > 0.0 ? 4.0 : 5.0; }
      vec2 g = uv * 46.0;
      vec2 cell = floor(g);
      vec2 f = g - cell;
      vec2 seed = cell + face * 113.7;
      float pick = hash12(seed);
      if (pick > 0.66) {
        vec2 at = 0.2 + 0.6 * vec2(hash12(seed + 17.3), hash12(seed + 41.9));
        vec2 pw = fwidth(g);
        float px = length((f - at) / max(pw, vec2(1e-5)));
        float bright = pow(hash12(seed + 5.1), 3.0);
        float size = 0.5 + 0.75 * bright;
        float tw = 0.6 + 0.4 * sin(uTime * (1.3 + 3.1 * hash12(seed + 9.7)) + 6.283 * hash12(seed + 3.3));
        float core = exp(-px * px / (size * size)) + 0.14 * bright * exp(-px * px / (5.0 * size * size));
        float fadeLow = smoothstep(0.03, 0.22, h);
        float dusk = mix(1.0, smoothstep(0.35, 0.8, h), step(uStarAmount, 0.6));
        vec3 tint = mix(vec3(1.0, 0.93, 0.8), vec3(0.82, 0.88, 1.0), hash12(seed + 77.1));
        sky += tint * core * (0.35 + 0.95 * bright) * tw * fadeLow * dusk * uStarAmount;
      }
    }

    // Cut-paper sun: a flat disc pinned to the back sheet, a deeper rim, printed rings, a soft drop shadow and halo.
    if (uSunAmount > 0.001 && dot(d, uSunDir) > 0.0) {
      vec2 p = discCoords(d, uSunDir, uSunSize);
      float r = length(p);
      float edge = rimWobble(p, 1.3);
      float aa = fwidth(r) * 1.2;
      float shimmer = 1.0 + 0.1 * sin(atan(p.y, p.x) * 6.0 + uTime * TURN * 140.0) * sin(uTime * TURN * 53.0 + r * 2.0);
      float halo = exp(-max(r - 1.0, 0.0) * 1.1) * shimmer;
      sky += uSun * uSunHalo * halo * 0.35 * uSunAmount;
      sky = mix(sky, uSun, uSunHalo * 0.25 * exp(-max(r - 1.0, 0.0) * 3.0) * uSunAmount);
      float rs = length(p - vec2(0.05, -0.09));
      float drop = 1.0 - smoothstep(edge - 0.02, edge + 0.22, rs);
      float disc = 1.0 - smoothstep(edge - aa, edge + aa, r);
      sky *= 1.0 - drop * (1.0 - disc) * 0.22 * uSunAmount;
      float rings = 0.04 * step(0.5, fract(r * 3.5 + 0.25)) * smoothstep(0.0, 0.2, r);
      vec3 face = mix(uSun, uSunRim, smoothstep(0.55, 1.0, r) * 0.55) * (1.0 - rings);
      float lip = smoothstep(edge - 0.09 - aa, edge - 0.09, r) * (1.0 - smoothstep(edge - 0.05, edge - 0.05 + aa, r));
      face = mix(face, uSunRim, lip * 0.5);
      sky = mix(sky, face, disc * uSunAmount);
    }

    // Paper moon: a cut disc with printed shading, craters and a cut edge, and a cool halo.
    if (uMoonAmount > 0.001 && dot(d, uMoonDir) > 0.0) {
      float size = 0.058;
      vec2 p = discCoords(d, uMoonDir, size);
      float r = length(p);
      float edge = rimWobble(p, 4.2);
      float aa = fwidth(r) * 1.2;
      float shimmer = 1.0 + 0.12 * sin(atan(p.y, p.x) * 5.0 - uTime * TURN * 90.0) * sin(uTime * TURN * 37.0 + r * 1.5);
      sky += vec3(0.4, 0.5, 0.78) * 0.16 * exp(-max(r - 1.0, 0.0) * 1.2) * shimmer * uMoonAmount;
      float rs = length(p - vec2(0.06, -0.08));
      float drop = 1.0 - smoothstep(edge - 0.02, edge + 0.25, rs);
      float disc = 1.0 - smoothstep(edge - aa, edge + aa, r);
      sky *= 1.0 - drop * (1.0 - disc) * 0.45 * uMoonAmount;
      vec3 face = vec3(0.78, 0.8, 0.79);
      // printed shading toward the lower right, in halftone-ish steps
      float shade = clamp(dot(p, normalize(vec2(0.7, -0.6))) * 0.5 + 0.35, 0.0, 1.0);
      face *= 1.0 - 0.16 * floor(shade * 3.0) / 3.0;
      float rim;
      float cr = crater(p, vec2(-0.32, 0.28), 0.26, rim); face = mix(face, face * 0.74, cr); face = mix(face, vec3(0.48, 0.5, 0.56), rim * 0.55);
      cr = crater(p, vec2(0.3, 0.38), 0.15, rim); face = mix(face, face * 0.76, cr); face = mix(face, vec3(0.48, 0.5, 0.56), rim * 0.5);
      cr = crater(p, vec2(0.12, -0.36), 0.21, rim); face = mix(face, face * 0.75, cr); face = mix(face, vec3(0.48, 0.5, 0.56), rim * 0.5);
      cr = crater(p, vec2(-0.45, -0.18), 0.11, rim); face = mix(face, face * 0.78, cr); face = mix(face, vec3(0.48, 0.5, 0.56), rim * 0.45);
      cr = crater(p, vec2(0.52, -0.05), 0.09, rim); face = mix(face, face * 0.78, cr); face = mix(face, vec3(0.48, 0.5, 0.56), rim * 0.45);
      float lip = smoothstep(edge - 0.07 - aa, edge - 0.07, r) * (1.0 - smoothstep(edge - 0.035, edge - 0.035 + aa, r));
      face = mix(face, vec3(0.7, 0.72, 0.78), lip * 0.6);
      face *= 1.0 + (fine.r - 0.5) * 0.25;
      sky = mix(sky, face, disc * uMoonAmount);
    }

    // Thin printed cloud wisps on a sheet overhead, drifting with the wind: the same drift on that sheet reads slower
    // toward the horizon (parallax). Two layers, the higher one finer and quicker; cut edges get a faint ink line.
    if (uWispAmount > 0.001 && h > 0.02) {
      vec2 q = d.xz / (h + 0.12);
      vec2 drift = vec2(1.0, 0.0) * (uTime / 3600.0);
      float n1 = texture2D(uGrainMap, vec2(q.x * 0.06, q.y * 0.55) - drift).g;
      float n2 = texture2D(uGrainMap, vec2(q.x * 0.11, q.y * 0.9) + vec2(0.37, 0.61) - 2.0 * drift).g;
      float v = n1 * 0.62 + n2 * 0.38 + (fine.b - 0.5) * 0.06;
      float aa = max(fwidth(v), 1e-4);
      float body = smoothstep(0.605 - aa, 0.605 + aa, v);
      float ink = body * (1.0 - smoothstep(0.605 + aa, 0.62 + 2.0 * aa, v));
      float reach = smoothstep(0.04, 0.14, h) * (1.0 - smoothstep(0.5, 0.85, h));
      float core = smoothstep(0.605, 0.69, v);
      vec3 wisp = mix(uWisp * 0.93, uWisp, core);
      sky = mix(sky, wisp, body * reach * uWispAmount * (0.55 + 0.45 * core));
      sky *= 1.0 - ink * reach * uWispAmount * 0.12;
    }

    // Stacked card strata along the horizon: each a flat card cut along its top, nearer ones lower and in front,
    // each casting a soft shadow onto the layer behind and catching a thin light rim on its cut edge.
    const float E0 = 0.165;
    const float E1 = 0.115;
    const float E2 = 0.072;
    const float E3 = 0.036;
    for (int i = 0; i < 4; i += 1) {
      float fi = float(i);
      float base = i == 0 ? E0 : i == 1 ? E1 : i == 2 ? E2 : E3;
      float amp = 0.024 - fi * 0.004;
      // ...breathing very slightly: a rise and fall of a few metres-worth and a little sway, each layer in its own time.
      float breathe = 0.0022 * sin(uTime * TURN * (31.0 + 7.0 * fi) + fi * 1.9);
      float sway = 0.012 * sin(uTime * TURN * (11.0 + 3.0 * fi) + fi * 2.3);
      float e = base + breathe + amp * cutWave(az + fi * 1.7 + sway, fi * 2.9 + 0.6);
      float dist = h - e;
      float aa = fwidth(h) * 1.0;
      sky *= 1.0 - uShadow * exp(-max(dist, 0.0) / 0.012) * step(0.0, dist);
      float inside = 1.0 - smoothstep(-aa, aa, dist);
      vec3 card = mix(gradientAt(e - 0.012), uStrata, uStrataAmount * (0.35 + 0.65 * (fi + 1.0) / 4.0) * 0.55);
      card = mix(card, uGlow, uGlowAmount * glowShape * (0.35 + 0.65 * toward * toward) * 0.8);
      float lit = smoothstep(-0.006, -0.0015, dist);
      card *= 1.0 + 0.06 * lit;
      sky = mix(sky, card, inside);
    }
    // ...and the farthest strata settle into the haze below the horizon.
    sky = mix(sky, uBelow, smoothstep(0.0, -0.05, h));

    sky *= 1.0 + grain * uGrain;
    gl_FragColor = vec4(max(sky, vec3(0.0)), 1.0);
    #include <colorspace_fragment>
  }
`;

function makeUniforms(grain) {
  const uniforms = {
    uSunDir: { value: new THREE.Vector3(0, 0.4, -1).normalize() },
    uMoonDir: { value: new THREE.Vector3(0, 0.4, -1).normalize() },
    uTime: { value: 0 },
    uGrainMap: { value: grain },
  };
  for (const key of COLOR_KEYS) uniforms[`u${key[0].toUpperCase()}${key.slice(1)}`] = { value: new THREE.Color() };
  for (const key of SCALAR_KEYS) uniforms[`u${key[0].toUpperCase()}${key.slice(1)}`] = { value: 0 };
  return uniforms;
}

function makeMaterial(uniforms) {
  return new THREE.ShaderMaterial({
    name: 'PaperSky',
    uniforms,
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: true,
    fog: false,
    toneMapped: false,
  });
}

/** A resolved look: colours (linear, as Color) and scalars, plus the sun/moon directions. */
function makeState() {
  const state = { sunDir: new THREE.Vector3(), moonDir: new THREE.Vector3() };
  for (const key of COLOR_KEYS) state[key] = new THREE.Color();
  for (const key of SCALAR_KEYS) state[key] = 0;
  return state;
}

export class PaperSky {
  constructor() {
    this.grain = makeGrainTexture();
    this.geometry = new THREE.SphereGeometry(1, 48, 24);
    this.uniforms = makeUniforms(this.grain);
    this.material = makeMaterial(this.uniforms);
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.name = 'PaperSky';
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1000;
    this.mesh.matrixAutoUpdate = true;
    this.from = makeState();
    this.to = makeState();
    this.current = makeState();
    this.fade = 1;
    this.fadeSeconds = 0.6;
    this.key = '';
    this.probe = null;
  }

  /**
   * Resolve a look into `state`. `fogDisplay` is the haze colour as shown on screen (linear values); the sky's
   * horizon and the dome below it take that colour.
   */
  resolve(key, fogDisplay, sunDir, moonDir, state) {
    const look = LOOKS[paperLookKey(key)];
    for (const name of COLOR_KEYS) if (look[name] !== undefined) state[name].setHex(look[name]);
    for (const name of SCALAR_KEYS) state[name] = look[name];
    state.horizon.copy(fogDisplay);
    state.below.copy(fogDisplay).multiplyScalar(0.96);
    state.sunDir.copy(sunDir).normalize();
    state.moonDir.copy(moonDir).normalize();
    return state;
  }

  /**
   * Switch the look. `instant` skips the crossfade (first look, or while nothing has been shown yet).
   * @param {string} key  'day' | 'sunset' | 'night' | 'dawn'
   * @param {{fogDisplay: THREE.Color, sunDir: THREE.Vector3, moonDir: THREE.Vector3, instant?: boolean}} options
   */
  setLook(key, { fogDisplay, sunDir, moonDir, instant = false }) {
    this.key = paperLookKey(key);
    if (instant || !this.shown) {
      this.resolve(this.key, fogDisplay, sunDir, moonDir, this.to);
      this.copyState(this.to, this.current);
      this.fade = 1;
      this.write(this.current, this.uniforms);
      return;
    }
    this.copyState(this.current, this.from); // from wherever a running fade has got to
    this.resolve(this.key, fogDisplay, sunDir, moonDir, this.to);
    this.fade = 0;
  }

  copyState(source, target) {
    for (const key of COLOR_KEYS) target[key].copy(source[key]);
    for (const key of SCALAR_KEYS) target[key] = source[key];
    target.sunDir.copy(source.sunDir);
    target.moonDir.copy(source.moonDir);
  }

  write(state, uniforms) {
    for (const key of COLOR_KEYS) uniforms[`u${key[0].toUpperCase()}${key.slice(1)}`].value.copy(state[key]);
    for (const key of SCALAR_KEYS) uniforms[`u${key[0].toUpperCase()}${key.slice(1)}`].value = state[key];
    uniforms.uSunDir.value.copy(state.sunDir);
    uniforms.uMoonDir.value.copy(state.moonDir);
  }

  /** 0..1 progress of the current crossfade (1 when settled). */
  get settled() {
    return this.fade >= 1;
  }

  /** Eased crossfade weight; Atmosphere fades its lights with the same curve. */
  get blend() {
    const t = Math.min(1, Math.max(0, this.fade));
    return t * t * (3 - 2 * t);
  }

  /**
   * @param {THREE.Camera} camera
   * @param {number} realDt  wall-clock seconds (keeps fading and twinkling while the game is paused)
   */
  update(camera, realDt = 0) {
    this.shown = true;
    this.uniforms.uTime.value = (this.uniforms.uTime.value + realDt) % 3600;
    if (this.fade < 1) {
      this.fade = Math.min(1, this.fade + realDt / this.fadeSeconds);
      const k = this.blend;
      const c = this.current;
      for (const key of COLOR_KEYS) c[key].copy(this.from[key]).lerp(this.to[key], k);
      for (const key of SCALAR_KEYS) c[key] = this.from[key] + (this.to[key] - this.from[key]) * k;
      c.sunDir.copy(this.from.sunDir).lerp(this.to.sunDir, k).normalize();
      c.moonDir.copy(this.from.moonDir).lerp(this.to.moonDir, k).normalize();
      this.write(c, this.uniforms);
    }
    const far = camera.far || 6000;
    this.mesh.position.copy(camera.position);
    this.mesh.scale.setScalar(far * 0.5);
  }

  /**
   * A dome showing a look exactly (no fade), for the reflection/ambient environment. Shares the grain texture.
   * @returns {THREE.Mesh}
   */
  probeFor(key, options) {
    if (!this.probe) {
      this.probeUniforms = makeUniforms(this.grain);
      this.probe = new THREE.Mesh(this.geometry, makeMaterial(this.probeUniforms));
      this.probe.frustumCulled = false;
      this.probe.scale.setScalar(1000);
      this.probeState = makeState();
    }
    this.write(this.resolve(key, options.fogDisplay, options.sunDir, options.moonDir, this.probeState), this.probeUniforms);
    return this.probe;
  }

  dispose() {
    this.mesh.removeFromParent();
    this.probe?.removeFromParent();
    this.geometry.dispose();
    this.material.dispose();
    this.probe?.material.dispose();
    this.grain.dispose();
  }
}

export const PAPER_SKY_LOOKS = LOOKS;
