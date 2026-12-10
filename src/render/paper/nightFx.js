// Paper Vale v2 light effects, each ONE draw call and GPU-animated (no per-frame CPU work beyond a uniform):
//  - GlowDecals: warm light pools faked on the ground under lanterns and in front of lit windows (flat additive quads
//    tilted to the ground), plus soft halos round the lanterns (camera-facing additive quads). Hidden by day.
//  - Fireflies: blinking, wandering points over meadows, the pond and the orchard; they fade out past ~120 m from the
//    camera, so only the ones near it cost fill. Night only.
//  - Birds: little ink V flocks wheeling slowly far over the vale, wings flapping in the vertex shader. Day and dusk.
import * as THREE from 'three';

const scratchM = new THREE.Matrix4();
const scratchQ = new THREE.Quaternion();
const scratchP = new THREE.Vector3();
const scratchS = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

export class GlowDecals {
  constructor(max = 2048) {
    this.max = max;
    this.count = 0;
    const geo = new THREE.PlaneGeometry(2, 2);
    this.mode = new Float32Array(max);
    this.seed = new Float32Array(max);
    this.tint = new Float32Array(max);
    geo.setAttribute('aMode', new THREE.InstancedBufferAttribute(this.mode, 1));
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(this.seed, 1));
    geo.setAttribute('aTint', new THREE.InstancedBufferAttribute(this.tint, 1));
    this.uniforms = {
      uTime: { value: 0 },
      uLevel: { value: 0 },
      uHalo: { value: 1 },
      uWarm: { value: new THREE.Color('#ffb257') },
      uCool: { value: new THREE.Color('#ffd89a') },
    };
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */`
        attribute float aMode;
        attribute float aSeed;
        attribute float aTint;
        uniform float uTime;
        uniform float uLevel;
        uniform float uHalo;
        varying vec2 vUv;
        varying float vFade;
        varying float vMode;
        varying float vTint;
        void main() {
          vUv = position.xy * 0.5;
          vMode = aMode;
          vTint = aTint;
          float flick = 0.9 + 0.1 * sin(uTime * 6.3 + aSeed * 13.0) * sin(uTime * 2.7 + aSeed * 5.0);
          vec4 mv;
          if (aMode < 0.5) {
            mv = viewMatrix * modelMatrix * instanceMatrix * vec4(position.x, 0.0, -position.y, 1.0); // face up (Rx(-90deg) of the plane)
          } else {
            float s = length(instanceMatrix[0].xyz);
            mv = viewMatrix * modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            mv.xy += position.xy * s;
            mv.z += s * 0.6; // nudged toward the camera: the halo sits in front of its lantern card
          }
          vFade = flick * uLevel * (aMode < 0.5 ? 1.0 : uHalo) * (1.0 - smoothstep(150.0, 200.0, -mv.z)); // only within ~200 m
          gl_Position = projectionMatrix * mv;
          if (vFade <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uWarm;
        uniform vec3 uCool;
        varying vec2 vUv;
        varying float vFade;
        varying float vMode;
        varying float vTint;
        void main() {
          float r = length(vUv) * 2.0;
          float a = vMode < 0.5 ? pow(max(0.0, 1.0 - r), 1.8) * 0.55 : exp(-r * r * 5.5) * 0.9;
          vec3 c = mix(uWarm, uCool, vTint) * a * vFade;
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.InstancedMesh(geo, this.material, max);
    this.mesh.name = 'paper:glow';
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.mesh.visible = false;
    this.geometry = geo;
  }

  /** A ground pool of radius r at (x, y, z), lying on a ground with normal (nx, ny, nz). */
  pool(x, y, z, r, nx = 0, ny = 1, nz = 0, tint = 0) {
    if (this.count >= this.max) return;
    scratchQ.setFromUnitVectors(UP, scratchP.set(nx, ny, nz).normalize());
    scratchM.compose(scratchP.set(x, y, z), scratchQ, scratchS.set(r, 1, r));
    this.write(0, tint);
  }

  /** A camera-facing halo of radius r centred on (x, y, z). */
  halo(x, y, z, r, tint = 0) {
    if (this.count >= this.max) return;
    scratchM.compose(scratchP.set(x, y, z), scratchQ.identity(), scratchS.set(r, r, r));
    this.write(1, tint);
  }

  write(mode, tint) {
    const i = this.count++;
    this.mesh.setMatrixAt(i, scratchM);
    this.mode[i] = mode;
    this.seed[i] = (i * 0.618034) % 1;
    this.tint[i] = tint;
  }

  finish() {
    this.mesh.count = this.count;
    this.mesh.instanceMatrix.needsUpdate = true;
    for (const name of ['aMode', 'aSeed', 'aTint']) this.geometry.attributes[name].needsUpdate = true;
  }

  setLevel(level, halo = 1) {
    this.uniforms.uLevel.value = level;
    this.uniforms.uHalo.value = halo;
    this.mesh.visible = level > 0 && this.count > 0;
  }

  dispose() { this.geometry.dispose(); this.material.dispose(); this.mesh.dispose(); }
}

export class Fireflies {
  /** spots: flat [x, y, z, ...] world positions (ground level); at most `max` of them are kept, evenly spread. */
  constructor(spots, max = Infinity) {
    const all = spots.length / 3, n = Math.min(all, max), K = 5;
    // ordered in K interleaved passes so any first share of them (setCount on lower quality) is still spread out
    const pos = new Float32Array(n * 3);
    let o = 0;
    for (let r = 0; r < K; r++) {
      for (let j = r; j < n; j += K) {
        const a = Math.floor((j * all) / n) * 3;
        pos[o++] = spots[a]; pos[o++] = spots[a + 1]; pos[o++] = spots[a + 2];
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const seed = new Float32Array(n);
    for (let i = 0; i < n; i++) seed[i] = ((i * 0.7548776662) % 1) * 7.3 + ((i * 0.56984) % 1);
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    this.uniforms = { uTime: { value: 0 }, uLevel: { value: 0 }, uScale: { value: 400 }, uColor: { value: new THREE.Color('#e9ff8c') } };
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */`
        attribute float aSeed;
        uniform float uTime;
        uniform float uLevel;
        uniform float uScale;
        varying float vA;
        void main() {
          vec3 p = position;
          float t = uTime * 0.32 + aSeed * 31.0;
          p.x += sin(t * 1.3 + aSeed * 7.0) * 1.5 + sin(t * 0.37 + aSeed) * 2.4;
          p.z += cos(t * 1.1 + aSeed * 3.0) * 1.5 + cos(t * 0.29 + aSeed * 2.0) * 2.4;
          p.y += 0.7 + sin(t * 0.9 + aSeed * 11.0) * 0.55;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float d = -mv.z;
          float blink = smoothstep(0.25, 0.95, sin(uTime * (1.1 + fract(aSeed * 7.0) * 1.6) + aSeed * 40.0) * 0.5 + 0.5);
          float near = 1.0 - smoothstep(70.0, 125.0, d);
          vA = blink * near * uLevel;
          gl_PointSize = vA > 0.002 ? clamp(uScale * 0.16 / max(d, 0.5), 1.5, 9.0) : 0.0;
          gl_Position = projectionMatrix * mv;
          if (vA <= 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uColor;
        varying float vA;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float r = dot(q, q);
          float a = exp(-r * 3.2) * vA;
          gl_FragColor = vec4(uColor * a * 2.2, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.points = new THREE.Points(geo, this.material);
    this.points.name = 'paper:fireflies';
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
    this.points.visible = false;
    this.geometry = geo;
    this.max = n;
    this.count = n;
  }

  /** Draw only the first n (lower quality). */
  setCount(n) {
    this.count = Math.max(0, Math.min(this.max, Math.round(n)));
    this.geometry.setDrawRange(0, this.count);
    this.points.visible = this.uniforms.uLevel.value > 0 && this.count > 0;
  }

  setLevel(level) {
    this.uniforms.uLevel.value = level;
    this.points.visible = level > 0 && this.count > 0;
  }

  dispose() { this.geometry.dispose(); this.material.dispose(); }
}

export class Birds {
  /** flocks: [{ x, z, R, alt, speed, phase, n }] : each flock wheels round (x, z) at radius R. */
  constructor(flocks) {
    const tip = 0.75;
    const base = new THREE.BufferGeometry();
    base.setAttribute('position', new THREE.Float32BufferAttribute([
      0, 0, 0.22, -tip, 0.05, -0.12, -0.12, 0, -0.18,
      0, 0, 0.22, 0.12, 0, -0.18, tip, 0.05, -0.12,
      0, 0, 0.22, -0.12, 0, -0.18, 0.12, 0, -0.18,
    ], 3));
    const n = flocks.reduce((s, f) => s + f.n, 0);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = null;
    geo.setAttribute('position', base.attributes.position);
    const fl = new Float32Array(n * 4), misc = new Float32Array(n * 4), bird = new Float32Array(n * 4);
    let k = 0;
    flocks.forEach((f, fi) => {
      for (let b = 0; b < f.n; b++, k++) {
        fl.set([f.x, f.z, f.R, f.alt], k * 4);
        misc.set([f.speed, f.phase, fi, 0], k * 4);
        const row = Math.ceil(b / 2), side = b % 2 ? 1 : -1;
        bird.set([side * row * 1.6 + Math.sin(b * 2.1) * 0.6, Math.sin(b * 1.7) * 0.8, -row * 1.9 + Math.cos(b * 1.3) * 0.5, (b * 0.37) % 1], k * 4);
      }
    });
    geo.setAttribute('aFlock', new THREE.InstancedBufferAttribute(fl, 4));
    geo.setAttribute('aMisc', new THREE.InstancedBufferAttribute(misc, 4));
    geo.setAttribute('aBird', new THREE.InstancedBufferAttribute(bird, 4));
    geo.instanceCount = n;
    base.dispose();
    this.uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uTime: { value: 0 }, uColor: { value: new THREE.Color('#3a291c') } }]);
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      fog: true,
      side: THREE.DoubleSide,
      vertexShader: /* glsl */`
        attribute vec4 aFlock;
        attribute vec4 aMisc;
        attribute vec4 aBird;
        uniform float uTime;
        #include <fog_pars_vertex>
        void main() {
          float ang = aMisc.x * uTime + aMisc.y;
          float dir = sign(aMisc.x);
          vec3 centre = vec3(aFlock.x + cos(ang) * aFlock.z, aFlock.w + sin(uTime * 0.13 + aMisc.y) * 8.0, aFlock.y + sin(ang) * aFlock.z);
          vec3 fwd = normalize(vec3(-sin(ang), 0.0, cos(ang))) * dir;
          vec3 right = vec3(fwd.z, 0.0, -fwd.x);
          float flap = sin(uTime * 8.5 + aBird.w * 6.2832);
          vec3 lp = position * 2.2;
          lp.y += abs(lp.x) * flap * 0.55;
          vec3 wp = centre + right * aBird.x + vec3(0.0, aBird.y, 0.0) + fwd * aBird.z;
          wp += right * lp.x + vec3(0.0, lp.y, 0.0) + fwd * lp.z;
          vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uColor;
        #include <fog_pars_fragment>
        void main() {
          gl_FragColor = vec4(uColor, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.name = 'paper:birds';
    this.mesh.frustumCulled = false;
    this.geometry = geo;
  }

  setVisible(v) { this.mesh.visible = v; }

  dispose() { this.geometry.dispose(); this.material.dispose(); }
}
