import { Game } from './core/Game.js';
import { CrazyGamesPlatform } from './platform/CrazyGames.js';
import { attachCloudSave } from './platform/saveStore.js';
import { installTelemetry, isProductionHost, track } from './net/telemetry.js';

installTelemetry();
const host = typeof window !== 'undefined' ? window.location.hostname : '';
const isCrazyBuild = typeof __CRAZYGAMES_BUILD__ !== 'undefined' && __CRAZYGAMES_BUILD__;
// Production hosts only: preview deployments (slop-drift-<hash>.vercel.app) must not count as real page views.
if (!isCrazyBuild && isProductionHost(host)) {
  import('@vercel/analytics').then(({ inject }) => inject()).catch(() => {});
}

const root = document.querySelector('#app');

/**
 * CrazyGames: the SDK's data module is the only save, so start the SDK before anything reads progress and
 * attach the save to it. A slow SDK doesn't hold the game back: after a few seconds the game boots on a
 * session-only save and Game.useCloudSave merges into the account's save once the SDK arrives.
 */
async function startPlatform() {
  const platform = new CrazyGamesPlatform();
  if (!isCrazyBuild) return platform;
  platform.loadingStart();
  const ready = platform.init().then(() => attachCloudSave(platform.dataStorage)).catch(() => {});
  await Promise.race([ready, new Promise((resolve) => setTimeout(resolve, 4000))]);
  return platform;
}

const removeBootLoader = () => document.querySelector('#boot-loader')?.remove();

startPlatform().then((platform) => {
  const game = new Game(root, { platform });
  removeBootLoader(); // the game's own loading screen is up now
  // Handy for debugging from the console; nothing in the game reads it.
  globalThis.__SLOP_DRIFT__ = game;
  return game.init();
}).catch((error) => {
  console.error(error);
  removeBootLoader();
  track('boot_failed', { message: String(error?.message || error).slice(0, 300) });
  const failure = document.createElement('section');
  failure.className = 'fatal-error';
  const title = document.createElement('h2');
  title.textContent = 'Slop-Drift could not start';
  const detail = document.createElement('p');
  detail.textContent = String(error?.message || error);
  failure.append(title, detail);
  if (/webgl|graphics context/i.test(detail.textContent)) {
    const hint = document.createElement('p');
    hint.textContent = 'The game needs WebGL 2. Try a current desktop browser with hardware acceleration enabled.';
    failure.appendChild(hint);
  }
  root.appendChild(failure);
});
