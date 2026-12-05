// Night-realism tuning harness: capture the same three street poses and the
// Shibuya crossing under a set of night-material variants, with pixel stats.
//
// Usage: node artifacts/tokyo/night-tune.cjs
//
// Variants are applied live to the running city (TokyoCity keeps every material
// it creates in `materials`), so before/after frames differ by one change only.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const QUALITY = 'High';
const WIDTH = 1280, HEIGHT = 720;
const SECTORS = ['C11', 'F13', 'H13'];

const cache = path.resolve('node_modules/.cache');
fs.mkdirSync(cache, { recursive: true });
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader',
  '--no-first-run', '--disable-background-networking', '--remote-debugging-pipe',
  `--window-size=${WIDTH},${HEIGHT}`,
  '--user-data-dir=' + fs.mkdtempSync(path.join(cache, 'tokyo-night-')), 'about:blank',
], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'], windowsHide: true });

let server, sessionId, seq = 0, buf = '';
const pending = new Map();
function send(method, params = {}, session = sessionId) {
  return new Promise((resolve, reject) => {
    pending.set(++seq, { resolve, reject });
    chrome.stdio[3].write(JSON.stringify({ id: seq, method, params, sessionId: session }) + '\0');
  });
}
chrome.stdio[4].on('data', (chunk) => {
  buf += chunk; let i;
  while ((i = buf.indexOf('\0')) >= 0) {
    const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1);
    if (m.id) { const c = pending.get(m.id); pending.delete(m.id); m.error ? c.reject(m.error) : c.resolve(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') console.error(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  }
});
async function evaluate(expression) {
  const r = await send('Runtime.evaluate', { expression, userGesture: true, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Live material variants. Each name is applied from a clean base, then every
// pose is captured in the same synchronous task as its exposure value.
const VARIANTS = ['prod'];

(async () => {
  server = await (await import('vite')).createServer({ server: { host: '127.0.0.1', port: 0, hmr: false, watch: null } });
  await server.listen();
  const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
  const { targetInfos } = await send('Target.getTargets');
  sessionId = (await send('Target.attachToTarget', { targetId: targetInfos.find((t) => t.type === 'page').targetId, flatten: true })).sessionId;
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
  await send('Network.setBlockedURLs', { urls: ['https://*', 'wss://*'] });
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source: `localStorage.setItem('slop-drift-settings-v2', JSON.stringify({map:'tokyo',quality:'${QUALITY}',startGate:false,timeOfDay:'night'}))`,
  });
  await send('Page.navigate', { url: origin });
  for (let i = 0; i < 260; i += 1) {
    await wait(500);
    const s = await evaluate('document.querySelector(".fatal-error")?.innerText || globalThis.__SLOP_DRIFT__?.state');
    if (s === 'menu') break;
    if (s && s !== 'loading') throw new Error(s);
  }
  await evaluate(`(async()=>{ window.T=await import('/node_modules/.vite/deps/three.js'); window.p=await import('/tests/autopilot.js'); window.g=await p.ready(); p.attach(); g.hud.loadingActive=false; return true; })()`);

  // Install the variant plumbing once. It records every material's original
  // emissive state, can build a luminance-keyed emissive copy of an albedo, and
  // re-applies the mask before every frame (the city rotates ad textures).
  await evaluate(`(()=>{
    const T = window.T;
    const city = g.scenery;
    const originals = [];
    for (const m of city.materials) {
      if (!m.emissiveMap) continue;
      originals.push({ m, intensity: m.emissiveIntensity, map: m.emissiveMap, office: Math.abs(m.emissiveIntensity - .68) < .01 });
    }
    const masks = new Map();
    function masked(tex, lo, hi) {
      const key = tex.uuid + ':' + lo + ':' + hi;
      if (masks.has(key)) return masks.get(key);
      const img = tex.image;
      if (!img || !img.width) return null;
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, c.width, c.height); const d = data.data;
      for (let i = 0; i < d.length; i += 4) {
        const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
        let t = Math.min(1, Math.max(0, (l - lo) / (hi - lo)));
        t = t * t * (3 - 2 * t);
        d[i] *= t; d[i + 1] *= t; d[i + 2] *= t;
      }
      ctx.putImageData(data, 0, 0);
      const out = new T.CanvasTexture(c);
      out.colorSpace = tex.colorSpace; out.wrapS = tex.wrapS; out.wrapT = tex.wrapT;
      out.anisotropy = tex.anisotropy; out.needsUpdate = true;
      masks.set(key, out);
      return out;
    }
    const puddle = city.puddle;
    window.__nt = {
      set(name) {
        // 'prod' captures the build exactly as it ships: no live overrides.
        if (name === 'prod') return;
        for (const o of originals) { o.m.emissiveMap = o.map; o.m.emissiveIntensity = o.intensity; }
        puddle.opacity = .5; puddle.roughness = .28; puddle.envMapIntensity = 1.0;
        puddle.metalness = .12; puddle.color.setHex(0x0d141d);
        puddle.emissive.setHex(0x000000); puddle.emissiveIntensity = 0;
        const mask = name.includes('mask');
        if (mask) {
          for (const o of originals) {
            const src = o.map.image ? o.map : (o.m.emissiveMap || o.map);
            const lo = o.office ? .24 : .20, hi = o.office ? .62 : .58;
            const mt = masked(src, lo, hi);
            if (!mt) continue;
            o.m.emissiveMap = mt;
            const strong = name.includes('mask-strong');
            o.m.emissiveIntensity = strong ? (o.office ? 1.05 : 1.25) : (o.office ? .75 : .95);
          }
        }
        if (name.includes('puddle-silver')) {
          puddle.opacity = .5; puddle.roughness = .06; puddle.metalness = .85; puddle.envMapIntensity = 1.6; puddle.color.setHex(0x7f93a8);
        }
        if (name.includes('puddle-steel')) {
          puddle.opacity = .6; puddle.roughness = .12; puddle.metalness = 1.0; puddle.envMapIntensity = 2.2; puddle.color.setHex(0x39485a);
        }
        if (name.includes('puddle-fresnel')) {
          puddle.opacity = .7; puddle.roughness = .04; puddle.metalness = .0; puddle.envMapIntensity = 8.0;
        }
        if (name.includes('debug-red')) {
          puddle.color.setHex(0xff0000); puddle.emissive.setHex(0xff0000); puddle.emissiveIntensity = 2;
          puddle.opacity = 1; puddle.roughness = 1; puddle.metalness = 0;
        }
        if (city.advertTextures) {
          // Re-mask the ad materials after the city's own ad rotation.
          for (let i = 0; i < 4; i++) {
            const m = city.skin['ad' + i];
            if (!m) continue;
            if (!mask) { m.emissiveMap = m.map; m.emissiveIntensity = .85; continue; }
            const mt = masked(m.map, .20, .58);
            if (mt) { m.emissiveMap = mt; m.emissiveIntensity = name.includes('mask-strong') ? 1.25 : .95; }
          }
        }
      },
    };
    return { materials: originals.length, puddle: !!puddle };
  })()`);

  const prodState = await evaluate(`(()=>{
    const c = g.scenery;
    return {
      exposure: g.atmosphere.preset.exposure,
      masks: Object.keys(c.emissiveMasks || {}),
      masked: Object.entries(c.skin).filter(([k, m]) => !k.startsWith('ad') && m.emissiveMap !== m.map).map(([k]) => k),
      intensities: Object.fromEntries(Object.entries(c.skin).map(([k, m]) => [k, +m.emissiveIntensity.toFixed(2)])),
    };
  })()`);
  console.log('prod state', JSON.stringify(prodState));

  // Same vantage rule as the sector survey: the midpoint of the road span
  // nearest the sector centre, looking 210 m along the road at 2.1 m eye height.
  const vantages = {};
  for (const id of SECTORS) {
    vantages[id] = await evaluate(`(()=>{
      const record = g.scenery.sectorMap.sectors.find(s => s.id === '${id}');
      let best = null;
      for (const road of record.roads) {
        if (road.id === 4 || road.id === 5) continue;
        for (const [a, b] of road.spans) {
          const s = (a + b) / 2;
          const f = g.world.roads[road.id].frameAt(s, {});
          const d = Math.hypot(f.x - record.center.x, f.z - record.center.z);
          if (!best || d < best.d) best = { roadId: road.id, s, d, f: { x: f.x, y: f.y, z: f.z, tx: f.tx, tz: f.tz } };
        }
      }
      return best;
    })()`);
  }

  // Find a puddle that the city actually built, using the same placement
  // predicate, so the before/after is over a real sheet of water.
  const puddleSpots = await evaluate(`(()=>{
    const spots = [];
    for (const r of g.world.roads) {
      for (let s = 104; s < r.length - 40; s += 79) {
        const f = r.frameAt(s, {});
        if (Math.abs(f.y) > 1.4) continue;
        const side = Math.floor(s / 79) % 2 ? 1 : -1;
        const off = side * (r.halfWidth[0] * .48 + (s % 5) * .4);
        if (!g.scenery.clearsRoads(f, off, 6.6, 3.2, .12, r)) continue;
        spots.push({ roadId: r.id, s, off, f: { x: f.x, y: f.y, z: f.z, tx: f.tx, tz: f.tz, rx: f.rx, rz: f.rz } });
      }
    }
    return spots;
  })()`);
  console.log('accepted puddles', puddleSpots.length, puddleSpots.slice(0, 6).map((p) => `${p.roadId}@${p.s}`).join(' '));
  const puddle = puddleSpots.find((p) => p.roadId === 0 || p.roadId === 1) || puddleSpots[0];
  // Confirm the instances the predicate promises are actually in the scene.
  const puddleInstances = await evaluate(`(()=>{
    const out = [];
    g.scenery.group.traverse((o) => {
      if (!o.isInstancedMesh || o.material !== g.scenery.puddle) return;
      const e = o.instanceMatrix.array;
      for (let i = 0; i < o.count; i++) out.push([+e[i * 16 + 12].toFixed(1), +e[i * 16 + 13].toFixed(2), +e[i * 16 + 14].toFixed(1)]);
    });
    return out;
  })()`);
  console.log('puddle instances', puddleInstances.length, puddleInstances.slice(0, 5));

  const inst = puddleInstances[0];
  const poses = [
    ...SECTORS.map((id) => {
      const v = vantages[id];
      return {
        name: `${id.toLowerCase()}-street`,
        expr: `p.look([${v.f.x}, ${v.f.y + 2.1}, ${v.f.z}], [${v.f.x + v.f.tx * 210}, ${v.f.y + 9}, ${v.f.z + v.f.tz * 210}])`,
      };
    }),
    ...(inst ? [
      { name: 'puddle-close', expr: `p.look([${inst[0] + 5}, ${inst[1] + 4}, ${inst[2] + 5}], [${inst[0]}, ${inst[1]}, ${inst[2]}])` },
      { name: 'puddle-eye', expr: `p.look([${inst[0] + 12}, ${inst[1] + 1.5}, ${inst[2] + 12}], [${inst[0]}, ${inst[1]}, ${inst[2]}])` },
    ] : []),
  ];

  const report = [];
  for (const variant of VARIANTS) {
    await evaluate(`window.__nt.set(${JSON.stringify(variant)})`);
    const exposureMatch = /-expo(\d+)$/.exec(variant);
    const exposure = exposureMatch ? '.' + exposureMatch[1] : 'g.atmosphere.preset.exposure';
    for (const pose of poses) {
      const out = await evaluate(`(()=>{
        window.__nt.set(${JSON.stringify(variant)});
        g.renderer.toneMappingExposure = ${exposure};
        const info = ${pose.expr};
        const src = g.canvas;
        const c = document.createElement('canvas'); c.width = 320; c.height = 180;
        const ctx = c.getContext('2d'); ctx.drawImage(src, 0, 0, 320, 180);
        const d = ctx.getImageData(0, 0, 320, 180).data;
        let sum = 0, sum2 = 0, clip = 0, black = 0;
        const hist = new Array(8).fill(0);
        for (let i = 0; i < d.length; i += 4) {
          const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
          sum += l; sum2 += l * l;
          if (l > 0.96) clip++;
          if (l < 0.02) black++;
          hist[Math.min(7, Math.floor(l * 8))]++;
        }
        const n = 320 * 180, mean = sum / n;
        let acc = 0, p95 = 0;
        for (let b = 0; b < 8; b++) { acc += hist[b]; if (!p95 && acc >= n * 0.95) p95 = (b + 1) / 8; }
        return {
          data: g.canvas.toDataURL('image/jpeg', 0.92),
          stats: { mean: +mean.toFixed(3), std: +Math.sqrt(sum2 / n - mean * mean).toFixed(3), p95, clip: +(clip / n).toFixed(3), black: +(black / n).toFixed(3), calls: info.calls, tris: info.triangles },
        };
      })()`);
      const file = `night-${variant}-${pose.name}.jpg`;
      fs.writeFileSync(path.join(__dirname, file), Buffer.from(out.data.split(',')[1], 'base64'));
      report.push({ variant, pose: pose.name, ...out.stats, file });
      console.log(variant, pose.name, JSON.stringify(out.stats));
    }
  }
  fs.writeFileSync(path.join(__dirname, 'night-tune.json'), JSON.stringify({ vantages, report }, null, 2));
})()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => { try { chrome.kill(); } catch {} try { server?.close(); } catch {} });
