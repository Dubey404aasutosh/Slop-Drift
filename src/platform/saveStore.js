// The one place saved progress lives (career, settings, records, ghosts, tutorials, map journals, tokens).
//
// CrazyGames build: the CrazyGames SDK data module is the only save. Nothing is written to localStorage;
// a save left there by an older build is moved into the data module once and then deleted. Writes land in
// an in-memory cache and reach the SDK in batches: at most once every 30 s during a race (plus once when the
// race ends), a few seconds after a change in the menus, and whenever the tab is hidden or closed.
// Before the SDK is ready (or where it is disabled) progress is kept for this session only.
//
// Web build (slopdrift.xyz / Vercel, no CrazyGames SDK): plain localStorage, as before.

import { mergeLesson, mergeProfiles, mergeRecords, mergeSettings } from './progressStorage.js';

const IS_CRAZY_BUILD = typeof __CRAZYGAMES_BUILD__ !== 'undefined' && __CRAZYGAMES_BUILD__;

/** Longest gap between SDK writes while a race is running. */
export const RACE_FLUSH_MS = 30000;
/** Delay before menu changes (purchases, settings) reach the SDK; changes inside it share one write. */
const MENU_FLUSH_MS = 4000;
/** The career is written first in every batch: it matters most if the account save is ever full. */
const FIRST_KEY = 'slop-drift-profile-v1';

/** Keys an older build may have kept in localStorage; all of the game's keys start with this. */
const LEGACY_PREFIX = 'slop';
/**
 * Old local keys that are deleted but not copied into the account: the offline leaderboard and its replays,
 * personal-best replays (large; the account keeps its own, within a size budget) and analytics ids.
 */
const NOT_MIGRATED = /^slop-drift-(local-(board|ghost)|ghost-v1:|ghost-index|client$|seen$)/;
/** Two differing copies of these are merged on migration rather than the account copy simply winning. */
const MERGERS = {
  'slop-drift-profile-v1': mergeProfiles,
  'slop-drift-records-v1': mergeRecords,
  'slop-drift-settings-v2': mergeSettings,
  'slopdrift.lesson': mergeLesson,
};

let cloudOnly = IS_CRAZY_BUILD;
let cloud = null;
/** key -> string, or null for a removed key. Only used while cloudOnly. */
const cache = new Map();
const dirty = new Set();
let racing = false;
let lastFlush = 0;
let timer = null;
let flushCount = 0;
let listenersBound = false;
/** Set after an account switch: nothing more is written until the page reloads with the new account. */
let suspended = false;
/** Called when the data module is full (1 MB); frees space (oldest replays) and returns whether it did. */
let onFull = null;

function localStore() {
  if (cloudOnly) return null;
  try { return globalThis.localStorage || null; } catch { return null; }
}

function readCloud(key) {
  try {
    const value = cloud?.getItem(key);
    return typeof value === 'string' ? value : null;
  } catch {
    return null;
  }
}

/** 'ok', 'full' (the SDK's 1 MB data limit) or 'error'. */
function writeCloud(key, value) {
  try {
    if (value == null) {
      if (typeof cloud.removeItem === 'function') cloud.removeItem(key);
      else cloud.setItem(key, '');
    } else {
      cloud.setItem(key, value);
    }
    return 'ok';
  } catch (error) {
    return /limit/i.test(String(error?.code || error?.message || error)) ? 'full' : 'error';
  }
}

function schedule() {
  if (!cloud || timer || suspended) return;
  const wait = racing ? Math.max(0, lastFlush + RACE_FLUSH_MS - Date.now()) : MENU_FLUSH_MS;
  timer = setTimeout(flushSaves, wait);
}

function bindPageListeners() {
  if (listenersBound || typeof window === 'undefined') return;
  listenersBound = true;
  // The last chance to save: a closed tab or a hidden one (mobile browsers may never come back to it).
  window.addEventListener('pagehide', flushSaves);
  globalThis.document?.addEventListener?.('visibilitychange', () => {
    if (globalThis.document.visibilityState === 'hidden') flushSaves();
  });
}

/** Storage-shaped facade every save goes through. getItem/setItem/removeItem never throw. */
export const saveStore = Object.freeze({
  getItem(key) {
    key = String(key);
    if (cloudOnly) {
      if (cache.has(key)) return cache.get(key);
      if (!cloud) return null;
      const value = readCloud(key);
      cache.set(key, value);
      return value;
    }
    try { return localStore()?.getItem(key) ?? null; } catch { return null; }
  },
  /** Returns whether the value was kept (false: no storage, or it is full or blocked). */
  setItem(key, value) {
    key = String(key);
    value = String(value);
    if (cloudOnly) {
      if (suspended) return true;
      if (cache.get(key) === value && !dirty.has(key) && cloud) return true;
      cache.set(key, value);
      dirty.add(key);
      schedule();
      return true;
    }
    const store = localStore();
    if (!store) return false;
    try {
      store.setItem(key, value);
      return true;
    } catch {
      return false; // full or blocked
    }
  },
  removeItem(key) {
    key = String(key);
    if (cloudOnly) {
      if (suspended || (cache.has(key) && cache.get(key) === null)) return;
      cache.set(key, null);
      dirty.add(key);
      schedule();
      return;
    }
    try { localStore()?.removeItem(key); } catch { /* ignore */ }
  },
});

/** Whether saves go to the CrazyGames data module (true) or localStorage (false). */
export function savesAreCloudOnly() {
  return cloudOnly;
}

/** Whether the CrazyGames data module is attached and receiving saves. */
export function cloudSaveAttached() {
  return Boolean(cloud);
}

/**
 * Point saves at the CrazyGames SDK data module. Call once the SDK is up. Values written before that
 * (only when init was slow) lose to the account's own copy; keys the account lacks are uploaded.
 * Returns true when the store is (now) attached.
 */
export function attachCloudSave(data) {
  if (!cloudOnly || !data || typeof data.getItem !== 'function' || typeof data.setItem !== 'function') return false;
  if (cloud === data) return true;
  cloud = data;
  bindPageListeners();
  for (const key of [...cache.keys()]) {
    if (dirty.has(key) && readCloud(key) == null) continue; // new to this account: upload it
    cache.delete(key);
    dirty.delete(key);
  }
  migrateLocalSaves();
  flushSaves();
  return true;
}

/**
 * The account behind the data module changed (a mid-session login): read everything again from it. Pending
 * changes are merged into the account's copy where a merge exists (career, records, settings, tutorial);
 * otherwise the account's copy wins, and keys it lacks are uploaded.
 */
export function reloadCloudSave() {
  if (!cloud) return;
  for (const key of [...cache.keys()]) {
    const pending = dirty.has(key) ? cache.get(key) : null;
    cache.delete(key);
    dirty.delete(key);
    if (pending == null) continue;
    const remote = readCloud(key);
    const next = remote == null ? pending : MERGERS[key] && remote !== pending ? MERGERS[key](remote, pending) : remote;
    if (next !== remote) {
      cache.set(key, next);
      dirty.add(key);
    }
  }
  flushSaves();
}

/** Whether the data module really stores values (it throws when Progress Save is off for the game). */
function cloudWorks() {
  const probe = 'slop-drift-probe';
  if (readCloud(probe) === '1') return true;
  if (writeCloud(probe, '1') !== 'ok') return false;
  return readCloud(probe) === '1';
}

/**
 * Move an older build's localStorage save into the data module, then delete it from the browser. A local
 * copy is deleted only once the account's copy has been written and reads back, so a data module that
 * fails (Progress Save off, full) never costs the player their old save.
 */
function migrateLocalSaves() {
  let local = null;
  try { local = globalThis.localStorage || null; } catch { local = null; }
  if (!local) return;
  const keys = [];
  try {
    for (let i = 0; i < local.length; i += 1) {
      const key = local.key(i);
      if (key && key.startsWith(LEGACY_PREFIX)) keys.push(key);
    }
  } catch {
    return;
  }
  if (!keys.length || !cloudWorks()) return;
  const copied = [];
  for (const key of keys) {
    let value = null;
    try { value = local.getItem(key); } catch { value = null; }
    if (value == null || NOT_MIGRATED.test(key)) continue;
    const current = saveStore.getItem(key);
    const next = current == null ? value : MERGERS[key] && current !== value ? MERGERS[key](current, value) : current;
    if (next !== current) saveStore.setItem(key, next);
    copied.push(key);
  }
  flushSaves();
  for (const key of keys) {
    if (copied.includes(key) && (dirty.has(key) || readCloud(key) !== cache.get(key))) continue; // not saved yet: keep it
    try { local.removeItem(key); } catch { /* ignore */ }
  }
}

/**
 * Write every pending change to the data module now (race end, tab hidden). Removals go first, then the
 * career; a write that fails stays pending. When the account save is full, the oldest replays make room.
 */
export function flushSaves() {
  clearTimeout(timer);
  timer = null;
  if (!cloud || !dirty.size || suspended) return;
  const order = [...dirty].sort((a, b) => rank(a) - rank(b));
  let full = false;
  for (const key of order) {
    const result = writeCloud(key, cache.get(key) ?? null);
    if (result === 'ok') dirty.delete(key);
    else if (result === 'full') full = true;
  }
  if (full && onFull?.()) {
    for (const key of [...dirty].sort((a, b) => rank(a) - rank(b))) {
      if (writeCloud(key, cache.get(key) ?? null) === 'ok') dirty.delete(key);
    }
  }
  lastFlush = Date.now();
  flushCount += 1;
  // A failed write stays dirty and goes with the next batch; no retry loop of its own (no write spam).
}

function rank(key) {
  if (cache.get(key) == null) return 0; // removals free space first
  return key === FIRST_KEY ? 1 : 2;
}

/** Register what frees space when the account save is full (src/ghost/ghostStore.js drops old replays). */
export function onSaveFull(handler) {
  onFull = typeof handler === 'function' ? handler : null;
}

/**
 * The CrazyGames account changed (login, logout, or a different account). For a login the session's
 * progress is merged into the account first (merge: true); after a logout nothing is carried over. Then
 * nothing more is written: the page reloads so every system reads the new account's save from scratch.
 */
export function suspendForAccountChange({ merge = false } = {}) {
  if (!cloudOnly || suspended) return;
  if (merge) reloadCloudSave();
  suspended = true;
  clearTimeout(timer);
  timer = null;
  cache.clear();
  dirty.clear();
}

/**
 * A race starts (true) or ends (false). While racing, the data module is written at most every 30 s;
 * starting a race flushes the menu's pending changes and ending one flushes the race's.
 */
export function setRacing(on) {
  const next = Boolean(on);
  if (next === racing) return;
  racing = next;
  flushSaves();
  // The 30 s clock starts with the race, even when there was nothing to flush.
  if (racing) lastFlush = Date.now();
}

/** For tests: switch modes and forget all state. */
export function resetSaveStoreForTests({ cloudOnly: only = false } = {}) {
  clearTimeout(timer);
  timer = null;
  cloudOnly = only;
  cloud = null;
  cache.clear();
  dirty.clear();
  racing = false;
  lastFlush = 0;
  flushCount = 0;
  suspended = false;
  onFull = null;
}

/** For tests: how many batched writes reached the data module. */
export function saveFlushCount() {
  return flushCount;
}
