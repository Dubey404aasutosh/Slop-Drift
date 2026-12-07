// Browser test page for the Sakura Touge map: real terrain, road surface, scenery and atmosphere.
// URL parameters on top of viewer-common's: tod=sunset|day|dawn|night, quality=Low|Medium|High|Ultra.
import * as THREE from 'three';
import { createViewer } from './viewer-common.js';
import { QUALITY_PRESETS } from '../src/config.js';
import { MAPS } from '../src/world/maps.js';
import { Atmosphere } from '../src/render/Atmosphere.js';
import { TerrainView } from '../src/render/TerrainView.js';
import { RoadView } from '../src/render/RoadView.js';
import { SakuraScene } from '../src/render/SakuraScene.js';

const params = new URLSearchParams(location.search);
const info = document.querySelector('#info');
const viewer = await createViewer({ config: MAPS.sakura.config, onProgress: (fraction, label) => { info.textContent = `${Math.round(fraction * 100)}% ${label}`; } });
const { scene, renderer, world, camera } = viewer;
const quality = QUALITY_PRESETS[params.get('quality')] || QUALITY_PRESETS.High;

const terrain = new TerrainView({ world, quality, pause: () => new Promise((resolve) => requestAnimationFrame(resolve)) });
await terrain.ready;
scene.add(terrain.group);

const atmosphere = new Atmosphere({ scene, renderer, world, quality, timeOfDay: params.get('tod') || 'sunset' });
const roads = new RoadView({ world, quality, anisotropy: 4 });
scene.add(roads.group);
const scenery = new SakuraScene({ world, quality });
scene.add(scenery.group);

const focus = new THREE.Vector3();
const forward = new THREE.Vector3();
viewer.onUpdate((dt) => {
  camera.getWorldDirection(forward);
  focus.copy(camera.position).addScaledVector(forward, 16);
  focus.y = world.heightAt(focus.x, focus.z);
  atmosphere.update(dt, camera, focus);
  terrain.update(camera);
  roads.setNight?.(atmosphere.isNight);
  scenery.update(camera.position, dt, atmosphere.isNight, focus);
});

setInterval(() => {
  info.textContent = `${atmosphere.timeOfDay}  fps ${viewer.stats.fps}  x ${camera.position.x.toFixed(0)} y ${camera.position.y.toFixed(0)} z ${camera.position.z.toFixed(0)}\n`
    + `road ${roads.stats.drawCalls} calls ${Math.round(roads.stats.triangles / 1000)}k tris  terrain ${Math.round(terrain.stats.triangles / 1000)}k tris`;
}, 1000);

Object.assign(globalThis.__viewer, { atmosphere, roads, scenery, terrain });
