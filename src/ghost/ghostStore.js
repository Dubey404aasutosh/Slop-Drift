// Personal-best ghost per track, in the save store (CrazyGames data module, or localStorage on the web). Never throws: storage may be missing, full or blocked.
// `modeId` below is a track key (src/meta/trackKey.js): the bare mode id on Alpine, 'mussoorie.climb'
// and so on elsewhere. A stored ghost's own modeId must match it, so ghosts never cross maps.
import { decodeGhost, encodeGhost } from './ghostCodec.js';
import { onSaveFull, saveStore, savesAreCloudOnly } from '../platform/saveStore.js';

/**
 * CrazyGames save (1 MB per player): replays for the most recently improved tracks only, kept under a byte
 * budget so the career, records and settings always have room. Oldest replays go first.
 */
const CLOUD_GHOST_LIMIT = 12;
const CLOUD_GHOST_BUDGET = 350_000;
const GHOST_INDEX_KEY = 'slop-drift-ghost-index';

function readIndex() {
  let index = [];
  try { index = JSON.parse(saveStore.getItem(GHOST_INDEX_KEY) || '[]'); } catch { index = []; }
  return Array.isArray(index) ? index.filter((k) => typeof k === 'string') : [];
}

function rememberGhost(key) {
  if (!savesAreCloudOnly()) return;
  let index = readIndex().filter((k) => k !== key).concat(key);
  const size = (k) => (saveStore.getItem(k) || '').length;
  let total = index.reduce((sum, k) => sum + size(k), 0);
  while (index.length > 1 && (index.length > CLOUD_GHOST_LIMIT || total > CLOUD_GHOST_BUDGET)) {
    const oldest = index.shift();
    total -= size(oldest);
    saveStore.removeItem(oldest);
  }
  saveStore.setItem(GHOST_INDEX_KEY, JSON.stringify(index));
}

/** The account save is full: drop the oldest replay. Returns whether anything was freed. */
function dropOldestGhost() {
  const index = readIndex();
  if (!index.length) return false;
  saveStore.removeItem(index.shift());
  saveStore.setItem(GHOST_INDEX_KEY, JSON.stringify(index));
  return true;
}
onSaveFull(dropOldestGhost);

export const GHOST_KEY_PREFIX = 'slop-drift-ghost-v1:';

function storage() {
  return saveStore;
}

export function ghostKey(modeId) {
  return GHOST_KEY_PREFIX + String(modeId ?? '');
}

/**
 * @param {string} modeId  Track key.
 * @param {import('../core/contracts.js').GhostData|string} ghost  GhostData, or an already encoded string.
 * @returns {boolean} true when stored (false on quota errors, missing storage or an invalid ghost).
 */
export function saveLocalGhost(modeId, ghost) {
  const store = storage();
  if (!store) return false;
  try {
    const encoded = typeof ghost === 'string' ? (decodeGhost(ghost) ? ghost : null) : encodeGhost(ghost);
    if (!encoded) return false;
    if (!store.setItem(ghostKey(modeId), encoded)) return false;
    rememberGhost(ghostKey(modeId));
    return true;
  } catch {
    return false;
  }
}

/** @returns {import('../core/contracts.js').GhostData|null} */
export function loadLocalGhost(modeId) {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(ghostKey(modeId));
    if (!raw) return null;
    const ghost = decodeGhost(raw);
    if (!ghost) return null;
    if (ghost.modeId && modeId != null && ghost.modeId !== String(modeId)) return null;
    return ghost;
  } catch {
    return null;
  }
}

/** @returns {boolean} */
export function clearLocalGhost(modeId) {
  const store = storage();
  if (!store) return false;
  try {
    store.removeItem(ghostKey(modeId));
    return true;
  } catch {
    return false;
  }
}
