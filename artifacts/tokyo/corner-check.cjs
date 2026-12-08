// Object-level check of the F13 corner: are the sliced pavement pieces in the
// scene, and what does a downward ray actually hit first?
//
// Usage: node artifacts/tokyo/corner-check.cjs
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const QUALITY = 'High';
const WIDTH = 1280, HEIGHT = 720;
const AT = { x: 901.02, z: 486.85 };

const cache = path.resolve('node_modules/.cache');
fs.mkdirSync(cache, { recursive: true });
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader',
  '--no-first-run', '--disable-background-networking', '--remote-debugging-pipe',
  `--window-size=${WIDTH},${HEIGHT}`,
  '--user-data-dir=' + fs.mkdtempSync(path.join(cache, 'tokyo-corner-check-')), 'about:blank',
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

  const data = await evaluate(`(()=>{
    const [cx,cz]=[${AT.x},${AT.z}];
    const near=g.world.tokyoPavements.filter(p=>Math.hypot(p.x-cx,p.z-cz)<20)
      .map(p=>({x:+p.x.toFixed(2),z:+p.z.toFixed(2),hl:p.hl,hw:p.hw,y:+p.y.toFixed(3)}));
    const targets=[];g.scene.traverse(o=>{if(o.isMesh||o.isInstancedMesh)targets.push(o)});
    const sky=new Set([g.scenery.skyDome,g.scenery.skyGlow,g.scenery.horizon].filter(Boolean));
    const visible=(o)=>{for(let q=o;q;q=q.parent)if(q.visible===false)return false;return true};
    const ray=new T.Raycaster();ray.far=200;
    const down=new T.Vector3(0,-1,0);
    const name=(o)=>o.name||o.parent?.name||o.type;
    const look=(x,z)=>{
      ray.set(new T.Vector3(x,60,z),down);
      return ray.intersectObjects(targets,false).filter(h=>!sky.has(h.object)&&(h.object.renderOrder??0)>-1000&&visible(h.object))
        .slice(0,4).map(h=>({y:+h.point.y.toFixed(3),obj:name(h.object),geo:h.object.geometry?.type,
          mat:(h.object.material?.name||h.object.material?.type||''),
          pav:h.object.material===g.scenery.pavement,ro:h.object.renderOrder??0,dist:+h.distance.toFixed(1)}));
    };
    const picks={};
    for(const [tag,dx,dz] of [['centre',0,0],['e',1.4,0],['n',0,1.4],['w',-1.4,0],['s',0,-1.4],
      ['ne',1.0,1.0],['nw',-1.0,1.0],['sw',-1.0,-1.0],['se',1.0,-1.0],['outer-e',2.4,0],['outer-w',-2.4,0]])
      picks[tag]=look(cx+dx,cz+dz);
    // Batch bins vs built instance meshes: a bin that grew after flush() will
    // hold the slices as items but the mesh count will not include them.
    const batch=[];
    for(const [key,bin] of g.scenery.kit.bins){
      if(bin.mat!==g.scenery.pavement)continue;
      let nearBin=0;
      for(const [m] of bin.items) if(Math.hypot(m.elements[12]-cx,m.elements[14]-cz)<4)nearBin+=1;
      if(nearBin)batch.push({kind:'bin',key,nearBin,total:bin.items.length,shape:bin.shape});
    }
    const mm=new T.Matrix4();
    g.scene.traverse((o)=>{
      if(!o.isInstancedMesh||o.material!==g.scenery.pavement)return;
      let nearMesh=0;
      for(let i=0;i<o.count;i++){o.getMatrixAt(i,mm);if(Math.hypot(mm.elements[12]-cx,mm.elements[14]-cz)<4)nearMesh+=1;}
      if(nearMesh)batch.push({kind:'mesh',geo:o.geometry?.type,count:o.count,nearMesh,visible:o.visible,
        parent:o.parent?.name,parentVisible:o.parent?.visible,
        sphere:o.boundingSphere?{r:+o.boundingSphere.radius.toFixed(1),x:+o.boundingSphere.center.x.toFixed(0),z:+o.boundingSphere.center.z.toFixed(0)}:null});
    });
    const n=21,step=.5,surf=[];
    for(let iz=0;iz<n;iz++){
      const row=[];
      for(let ix=0;ix<n;ix++){
        const h=look(cx+(ix-(n-1)/2)*step,cz+(iz-(n-1)/2)*step)[0];
        row.push(h?h.y:null);
      }
      surf.push(row);
    }
    p.look([cx,26,cz+.01],[cx,0,cz]);
    return {near,picks,batch,surf,plate:g.canvas.toDataURL('image/jpeg',.94)};
  })()`);

  fs.writeFileSync(path.join(__dirname, 'corner-check-top.jpg'), Buffer.from(data.plate.split(',')[1], 'base64'));
  console.log('pavement records within 20 m: ' + data.near.length);
  console.log(JSON.stringify(data.near.slice(0, 30)));
  console.log('\nbatch bins / meshes near corner:');
  console.log(JSON.stringify(data.batch, null, 2));
  console.log('\npicks:');
  for (const [tag, hits] of Object.entries(data.picks)) {
    console.log(`  ${tag.padEnd(8)} ${hits.map((h) => `${h.y}${h.pav ? '*' : ''} ${h.obj}/${h.mat}`).join(' | ') || 'NO HIT'}`);
  }
  console.log('\n0.5 m surface grid (rows +z to -z):');
  for (let iz = data.surf.length - 1; iz >= 0; iz -= 1) {
    console.log('  ' + data.surf[iz].map((y) => y == null ? '?' : y < -0.2 ? 'X' : y < 0.08 ? '.' : y < 0.3 ? '+' : '#').join(''));
  }
  fs.writeFileSync(path.join(__dirname, 'corner-check.json'), JSON.stringify({ at: AT, ...data, plate: undefined }, null, 2));
})()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => { try { chrome.kill(); } catch {} try { server?.close(); } catch {} });
