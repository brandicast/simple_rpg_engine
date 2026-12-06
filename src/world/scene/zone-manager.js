/**
 * 台北分區動態按需載入／卸載管理器（Lazy Chunk + LRU 記憶體回收 + 分區碰撞自動清理）
 */
import { removeZoneCollision } from '../../core/collision.js';
import { ZONES_MANIFEST, distanceToBbox, getZoneMeta } from './data/zones-manifest.js';
import { buildZoneGroup } from './zone-builder.js';

const ZONE_LOADERS = {
  daan: () => import('./data/zones/daan.json'),
  ntut: () => import('./data/zones/ntut.json'),
  'taipei-station': () => import('./data/zones/taipei-station.json'),
  'taipei-zoo': () => import('./data/zones/taipei-zoo.json'),
  'xiuming-dacheng': () => import('./data/zones/xiuming-dacheng.json'),
  nccu: () => import('./data/zones/nccu.json'),
  'nccu-ahs': () => import('./data/zones/nccu-ahs.json'),
  'nccu-es': () => import('./data/zones/nccu-es.json'),
  'taichung-hsr': () => import('./data/zones/taichung-hsr.json'),
  tunghai: () => import('./data/zones/tunghai.json'),
  'kaohsiung-hsr': () => import('./data/zones/kaohsiung-hsr.json'),
  npust: () => import('./data/zones/npust.json'),
};

const LOAD_MARGIN = 260;
const UNLOAD_MARGIN = 780;
const MAX_LOADED_ZONES = 4;

const loadedZones = new Map(); // zoneId -> { id, meta, data, built, lastUsed }
const inflightLoads = new Map(); // zoneId -> Promise
let cachedReplacedOsmIds = new Set();
let streamSeq = 0;

export function setZoneReplacedOsmIds(ids) {
  cachedReplacedOsmIds = ids instanceof Set ? ids : new Set(ids || []);
}

function unloadZone(zoneId) {
  const entry = loadedZones.get(zoneId);
  if (!entry) return;
  entry.built?.dispose?.();
  removeZoneCollision(zoneId);
  loadedZones.delete(zoneId);
}

function evictFarZones(px, pz, protectedIds = new Set()) {
  const safeProtected = new Set(protectedIds);
  for (const [id, entry] of loadedZones.entries()) {
    if (distanceToBbox(px, pz, entry.meta.bbox) <= 0.5) {
      safeProtected.add(id);
    }
  }

  for (const [id, entry] of loadedZones.entries()) {
    if (safeProtected.has(id)) continue;
    const dist = distanceToBbox(px, pz, entry.meta.bbox);
    if (dist > UNLOAD_MARGIN) {
      unloadZone(id);
    }
  }

  while (loadedZones.size > MAX_LOADED_ZONES) {
    let victimId = null;
    let farthestDist = -Infinity;
    let oldestTime = Infinity;
    for (const [id, entry] of loadedZones.entries()) {
      if (safeProtected.has(id)) continue;
      const dist = distanceToBbox(px, pz, entry.meta.bbox);
      if (dist > farthestDist + 0.5 || (Math.abs(dist - farthestDist) <= 0.5 && entry.lastUsed < oldestTime)) {
        farthestDist = dist;
        oldestTime = entry.lastUsed;
        victimId = id;
      }
    }
    if (!victimId) break;
    unloadZone(victimId);
  }
}

export async function loadZoneById(
  zoneId,
  { replacedOsmIds = cachedReplacedOsmIds, anchorPos = null, skipEvict = false } = {}
) {
  const existing = loadedZones.get(zoneId);
  if (existing) {
    existing.lastUsed = performance.now();
    return existing;
  }
  if (inflightLoads.has(zoneId)) {
    return inflightLoads.get(zoneId);
  }

  const meta = getZoneMeta(zoneId);
  const loader = ZONE_LOADERS[zoneId];
  if (!meta || !loader) return null;

  const task = (async () => {
    const mod = await loader();
    const data = mod?.default || mod;
    const built = buildZoneGroup(data, { replacedOsmIds });
    const entry = {
      id: zoneId,
      meta,
      data,
      built,
      lastUsed: performance.now(),
    };
    loadedZones.set(zoneId, entry);
    if (!skipEvict) {
      const [ax, az] = anchorPos || meta.center;
      evictFarZones(ax, az, new Set([zoneId]));
    }
    return entry;
  })();

  inflightLoads.set(zoneId, task);
  try {
    return await task;
  } finally {
    inflightLoads.delete(zoneId);
  }
}

export async function ensureZonesNear(x, z, opts = {}) {
  const seq = ++streamSeq;
  const targets = [];
  for (const meta of ZONES_MANIFEST) {
    const d = distanceToBbox(x, z, meta.bbox);
    if (d <= LOAD_MARGIN) {
      targets.push({ meta, d });
    }
  }
  targets.sort((a, b) => a.d - b.d);
  const selected = targets.slice(0, MAX_LOADED_ZONES);
  for (const { meta } of selected) {
    const existing = loadedZones.get(meta.id);
    if (existing) existing.lastUsed = performance.now();
  }

  if (selected.length > 0) {
    await Promise.all(
      selected.map(({ meta }) => loadZoneById(meta.id, { ...opts, anchorPos: [x, z], skipEvict: true }))
    );
  }

  if (seq !== streamSeq) {
    return getLoadedZoneIds();
  }

  evictFarZones(x, z, new Set(selected.map(({ meta }) => meta.id)));
  return getLoadedZoneIds();
}

export function getLoadedZones() {
  return [...loadedZones.values()];
}

export function getLoadedZoneIds() {
  return [...loadedZones.keys()];
}

export function getLoadedZoneInteractions() {
  const out = [];
  for (const entry of loadedZones.values()) {
    const items = entry.built?.interactions;
    if (Array.isArray(items) && items.length > 0) {
      for (const item of items) out.push(item);
    }
  }
  return out;
}

export function getActiveZoneData(x, z) {
  let best = null;
  let bestDist = Infinity;
  for (const entry of loadedZones.values()) {
    const d = distanceToBbox(x, z, entry.meta.bbox);
    if (d < bestDist) {
      bestDist = d;
      best = entry.data;
    }
  }
  return best;
}
