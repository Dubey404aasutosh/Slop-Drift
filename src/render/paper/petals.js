// PaperRazzi speed feel: paper leaves and petals tumbling on the breeze round the camera (one Points draw). Each one is
// anchored in the world and wraps round a box that follows the camera, so at speed they stream past; near the car
// they are lifted and swirled by its wake. Everything moves in the vertex shader; per frame the CPU sets a handful of
// uniforms. A light accent: none when slow or at night, more of them the faster the car goes.
import * as THREE from 'three';

/** Per look: three paper colours, brightness, level (share shown at speed) and the share still shown when parked. */
export const PETAL_LOOKS = Object.freeze({
  day: Object.freeze({ colors: ['#93ad5e', '#dca23c', '#f4ead0'], shade: 1, level: 1, idle: 0 }),
  sunset: Object.freeze({ colors: ['#f29a62', '#e0645a', '#ffd08a'], shade: 0.9, level: 0.7, idle: 0 }),
  // night: none (the fireflies are the night's accent)
  night: Object.freeze({ colors: ['#8d9bd0', '#b9c4ea', '#6f7fae'], shade: 0.34, level: 0, idle: 0 }),
});

export const PETAL_BOX = Object.freeze({ x: 48, y: 10, z: 48 });

/** Share of the petals shown for a car at `speed` m/s under a look ({ level, idle }): 0..level, from ~15 m/s, full by ~35. */
export function petalLevel(look, speed) {
  const t = Math.min(1, Math.max(0, (speed - 15) / 20));
  const s = t * t * (3 - 2 * t);
  return look.level * (look.idle + (1 - look.idle) * s);
}

export class Petals {
  /** max: particles in the buffer; shared: the wind uniforms (uWTime, uWind) to drift with. */
  constructor(max, shared) {
    const seed = new Float32Array(max * 4);
    for (let i = 0; i < max * 4; i++) { const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453; seed[i] = v - Math.floor(v); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(max * 3), 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9);
    this.uniforms = {
      uWTime: shared.uWTime,
      uWind: shared.uWind,
      uCam: { value: new THREE.Vector3() },
      uCar: { value: new THREE.Vector4(1e6, 0, 1e6, 0) },
      uLevel: { value: 0 },
      uScale: { value: 400 },
      uShade: { value: 1 },
      uColA: { value: new THREE.Color() }, uColB: { value: new THREE.Color() }, uColC: { value: new THREE.Color() },
    };
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: /* glsl */`
        attribute vec4 aSeed;
        uniform float uWTime;
        uniform vec4 uWind;
        uniform vec3 uCam;
        uniform vec4 uCar;
        uniform float uLevel;
        uniform float uScale;
        varying vec3 vSpin;   // rotation, tumble (width), colour pick
        void main() {
          vec3 box = vec3(${PETAL_BOX.x.toFixed(1)}, ${PETAL_BOX.y.toFixed(1)}, ${PETAL_BOX.z.toFixed(1)});
          float t = uWTime;
          float ph = aSeed.w * 40.0;
          vec3 p = aSeed.xyz * box;
          p.xz += uWind.xy * t * (1.5 + 3.5 * uWind.z) * (0.6 + 0.8 * fract(aSeed.w * 3.7));
          p.y -= t * (0.35 + 0.6 * fract(aSeed.w * 7.3));
          p.x += sin(t * 1.3 + ph) * 1.1 + sin(t * 0.41 + ph * 2.0) * 1.6;
          p.z += cos(t * 1.1 + ph * 1.3) * 1.1;
          p.y += sin(t * 2.1 + ph) * 0.45;
          // wrap round the camera
          vec3 lo = uCam - box * vec3(0.5, 0.32, 0.5);
          p = lo + mod(p - lo, box);
          // the car's wake lifts and swirls the ones close to it
          vec2 dc = p.xz - uCar.xz;
          float dl = length(dc);
          float kick = (1.0 - smoothstep(1.0, 6.0, dl)) * clamp(uCar.w / 30.0, 0.0, 0.8);
          p.y += kick * (0.5 + 0.6 * (0.5 + 0.5 * sin(t * 4.0 + ph)));
          p.xz += vec2(-dc.y, dc.x) / max(dl, 0.5) * kick * 0.7 * sign(fract(aSeed.w * 11.0) - 0.5);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float d = -mv.z;
          vec3 q = (p - lo) / box;
          float edge = smoothstep(0.0, 0.08, q.y) * (1.0 - smoothstep(0.85, 1.0, q.y));
          float show = step(fract(aSeed.w * 13.0), uLevel) * edge * smoothstep(3.0, 7.0, d) * (1.0 - smoothstep(15.0, 23.0, d)); // none in the last metres before the lens
          float size = (0.14 + 0.12 * fract(aSeed.w * 17.0)) * show;
          gl_PointSize = size > 0.004 ? clamp(uScale * size * 1.3 / max(d, 0.5), 0.0, 24.0) : 0.0; // small: 1.3 (was 2.0), at most 24 px
          gl_Position = projectionMatrix * mv;
          if (size <= 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          vSpin = vec3(t * (1.2 + 2.5 * aSeed.y) + ph, cos(t * (1.6 + 2.0 * aSeed.z) + ph), fract(aSeed.w * 5.0));
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uColA;
        uniform vec3 uColB;
        uniform vec3 uColC;
        uniform float uShade;
        varying vec3 vSpin;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float c = cos(vSpin.x), s = sin(vSpin.x);
          q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
          float w = 0.5 * max(0.12, abs(vSpin.y));
          if (abs(q.x) > w * (1.0 - q.y * q.y)) discard;
          vec3 col = vSpin.z < 0.34 ? uColA : vSpin.z < 0.67 ? uColB : uColC;
          // a folded card: one half catches the light, the other is in its own shade
          float fold = (q.x * sign(vSpin.y)) > 0.0 ? 1.0 : 0.78;
          gl_FragColor = vec4(col * uShade * fold * (0.85 + 0.15 * abs(vSpin.y)), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.points = new THREE.Points(geo, this.material);
    this.points.name = 'paper:petals';
    this.points.frustumCulled = false;
    this.geometry = geo;
    this.max = max;
    this.setCount(max);
    this.look = PETAL_LOOKS.day;
    this.setLook('day');
  }

  setCount(n) {
    this.count = Math.max(0, Math.min(this.max, Math.round(n)));
    this.geometry.setDrawRange(0, this.count);
    this.points.visible = this.count > 0 && this.look?.level > 0;
  }

  setLook(name) {
    const L = PETAL_LOOKS[name] || PETAL_LOOKS.day;
    this.look = L;
    this.uniforms.uColA.value.set(L.colors[0]);
    this.uniforms.uColB.value.set(L.colors[1]);
    this.uniforms.uColC.value.set(L.colors[2]);
    this.uniforms.uShade.value = L.shade;
    this.points.visible = this.count > 0 && L.level > 0;
  }

  /** Per frame: camera, car (x, y, z) and its speed (m/s); scale = pixels per unit at distance 1. */
  update(camera, car, speed, scale) {
    this.uniforms.uCam.value.copy(camera);
    if (car) this.uniforms.uCar.value.set(car.x, car.y, car.z, speed);
    this.uniforms.uLevel.value = petalLevel(this.look, speed);
    if (scale) this.uniforms.uScale.value = scale;
  }

  dispose() { this.geometry.dispose(); this.material.dispose(); }
}
