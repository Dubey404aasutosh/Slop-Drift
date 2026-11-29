// Funnel events and client errors, batched and sent to the Worker (POST /api/event) when the tab hides,
// so a whole session usually costs one request against the free-tier budget. Lands in Workers Logs.
import { normalizeHost, storage } from './identity.js';

const MAX_EVENTS = 40;
const host = normalizeHost(import.meta.env?.VITE_API_HOST || '');
const session = Math.random().toString(36).slice(2, 10);
const queue = [];
let dropped = 0;

export function track(name, props = {}) {
  if (!host) return;
  if (queue.length >= MAX_EVENTS) { dropped += 1; return; }
  queue.push({ name, t: Math.round(performance.now()), ...props });
  if (name === 'error' && queue.filter(e => e.name === 'error').length === 1) flush(); // first crash goes out now
}

export function flush() {
  if (!host || !queue.length) return;
  // text/plain keeps sendBeacon a "simple" request: no CORS preflight.
  const body = JSON.stringify({ session, build: typeof __CRAZYGAMES_BUILD__ !== 'undefined' && __CRAZYGAMES_BUILD__ ? 'crazygames' : 'web', dropped, events: queue.splice(0) });
  try {
    if (!navigator.sendBeacon?.(`${host}/api/event`, new Blob([body], { type: 'text/plain' }))) {
      fetch(`${host}/api/event`, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
    }
  } catch { /* telemetry must never break the game */ }
}

export function installTelemetry() {
  if (!host || typeof window === 'undefined') return;
  const store = storage();
  const returning = store?.getItem('slop-drift-seen') === '1';
  store?.setItem('slop-drift-seen', '1');
  track('session', { returning, mobile: matchMedia('(pointer: coarse)').matches, w: innerWidth, h: innerHeight });
  window.addEventListener('error', (e) => track('error', { message: String(e.message).slice(0, 300), src: `${e.filename}:${e.lineno}:${e.colno}`.slice(-200) }));
  window.addEventListener('unhandledrejection', (e) => track('error', { message: String(e.reason?.stack || e.reason).slice(0, 300), unhandled: true }));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
  window.addEventListener('pagehide', flush);
}
