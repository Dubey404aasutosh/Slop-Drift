// Funnel events and client errors, batched and sent to the Worker (POST /api/event), which stores them in D1
// (server/queries/funnel.sql). A batch goes out when the tab hides, on a finish, and on the first crash, so a
// session costs a handful of requests against the free-tier budget. Every event name must be listed in
// EVENT_NAMES (server/src/validate.js) or the server drops it; tests/net.test.mjs checks that.
import { fallbackStorage, normalizeHost } from './identity.js';

const MAX_EVENTS = 40;
const URGENT = new Set(['finish', 'boot_failed']);
/** The live site. Preview deployments (slop-drift-<hash>.vercel.app) are not, so they stay out of the funnel. */
const PRODUCTION_HOST = /(^|\.)slopdrift\.xyz$|^slop-drift\.vercel\.app$/i;
/** Browser noise that is not a crash (it fires whenever layout settles over two frames). */
const BENIGN_ERROR = /^ResizeObserver loop/;
const build = typeof __CRAZYGAMES_BUILD__ !== 'undefined' && __CRAZYGAMES_BUILD__ ? 'crazygames' : 'web';

export function isProductionHost(hostname) {
  return PRODUCTION_HOST.test(String(hostname || ''));
}

/**
 * Only real players count: the production site, the CrazyGames build (its hosts vary), and local dev.
 * Automated browsers (Vercel's deployment checks, Lighthouse, crawlers) set navigator.webdriver and are skipped.
 */
export function telemetryAllowed(hostname, { crazyBuild = build === 'crazygames', webdriver = false } = {}) {
  if (webdriver) return false;
  return crazyBuild || isProductionHost(hostname) || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(String(hostname || ''));
}

const page = globalThis.location?.hostname;
let host = page === undefined || telemetryAllowed(page, { webdriver: Boolean(globalThis.navigator?.webdriver) })
  ? normalizeHost(import.meta.env?.VITE_API_HOST || '')
  : '';
const queue = [];
let dropped = 0;
let errorsSent = 0;
let run = null;

const randomId = () => Math.random().toString(36).slice(2, 10).padEnd(8, '0');
function persistedId(getStore, key) {
  try {
    const store = getStore();
    let id = store?.getItem(key);
    if (!/^[a-z0-9]{8}$/.test(id || '')) { id = randomId(); store?.setItem(key, id); }
    return id;
  } catch {
    return randomId(); // storage blocked (sandboxed iframe, private mode)
  }
}
/** One per browser profile (localStorage): lets returning players be counted. */
const client = persistedId(fallbackStorage, 'slop-drift-client');
/** One per tab (sessionStorage): survives a reload, so map switches (which reload) stay one session. */
const session = persistedId(() => globalThis.sessionStorage, 'slop-drift-session');

/** For tests, and a future privacy opt-out: '' turns telemetry off. */
export function setTelemetryHost(value) {
  host = normalizeHost(value || '');
}

/** Tag the events that follow with a fresh run id, until endRun(). */
export function startRun() {
  run = randomId();
  return run;
}
export function endRun() {
  run = null;
}

/** Drop query strings and fragments: they are where tokens hide in URLs and stack traces. */
export function stripQuery(text) {
  return String(text ?? '').replace(/[?#][^\s:)'"]*/g, '');
}

export function track(name, props = {}) {
  if (!host) return;
  if (queue.length >= MAX_EVENTS) { dropped += 1; return; }
  try { JSON.stringify(props); } catch { props = { badProps: true }; } // a cycle or BigInt must not poison the batch
  queue.push({ ...props, name, ts: Date.now(), t: Math.round(globalThis.performance?.now?.() ?? 0), ...(run ? { run } : {}) });
  if (URGENT.has(name) || (name === 'error' && errorsSent++ === 0)) flush();
}

export function flush() {
  if (!host || !queue.length) return;
  try {
    const events = queue.splice(0);
    const body = JSON.stringify({ client, session, build, dropped, events });
    dropped = 0;
    const url = `${host}/api/event`;
    // text/plain keeps it a "simple" request: no CORS preflight.
    if (!globalThis.navigator?.sendBeacon?.(url, new Blob([body], { type: 'text/plain' }))) {
      fetch(url, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
    }
  } catch { /* telemetry must never break the game */ }
}

export function installTelemetry() {
  if (!host || typeof window === 'undefined') return;
  try {
    const store = fallbackStorage();
    const returning = store?.getItem('slop-drift-seen') === '1';
    store?.setItem('slop-drift-seen', '1');
    track('session', {
      returning, origin: location.hostname, mobile: matchMedia('(pointer: coarse)').matches, w: innerWidth, h: innerHeight,
      lang: navigator.language, referrer: document.referrer ? new URL(document.referrer).hostname : '',
    });
    window.addEventListener('error', (e) => !BENIGN_ERROR.test(e.message) && track('error', {
      message: stripQuery(e.message).slice(0, 300), src: `${stripQuery(e.filename)}:${e.lineno}:${e.colno}`.slice(-200),
    }));
    window.addEventListener('unhandledrejection', (e) => track('error', {
      message: stripQuery(e.reason?.stack || e.reason).slice(0, 300), unhandled: true,
    }));
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
    window.addEventListener('pagehide', flush);
  } catch { /* never block the game from starting */ }
}
