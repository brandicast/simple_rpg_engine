/**
 * 水平碰撞系統：支援室外（含可動態載入／卸載的區域碰撞層）與室內房間獨立碰撞世界
 */
import { state } from './state.js';
import { clampPointToModeledZones } from '../world/scene/data/zones-manifest.js';

const POLY_GRID_CELL = 32;
let polyQueryStamp = 1;

function createLayerBucket() {
  return {
    boxes: [],
    circles: [],
    polygons: [],
    polyGrid: new Map(),
    bbox: [Infinity, -Infinity, Infinity, -Infinity],
    hasBbox: false,
  };
}

function expandLayerBbox(layer, minX, maxX, minZ, maxZ) {
  if (!layer) return;
  if (!layer.hasBbox) {
    layer.bbox[0] = minX;
    layer.bbox[1] = maxX;
    layer.bbox[2] = minZ;
    layer.bbox[3] = maxZ;
    layer.hasBbox = true;
    return;
  }
  if (minX < layer.bbox[0]) layer.bbox[0] = minX;
  if (maxX > layer.bbox[1]) layer.bbox[1] = maxX;
  if (minZ < layer.bbox[2]) layer.bbox[2] = minZ;
  if (maxZ > layer.bbox[3]) layer.bbox[3] = maxZ;
}

function gridKey(gx, gz) {
  return (gx + 131072) * 262144 + (gz + 131072);
}

export function createCollisionWorld(bounds = null) {
  const base = createLayerBucket();
  return {
    ...base,
    zoneLayers: new Map(), // zoneId -> layerBucket
    bounds,
  };
}

const outdoorWorld = createCollisionWorld();
let activeWorld = outdoorWorld;
let activeTargetLayer = outdoorWorld;

export const boxes = outdoorWorld.boxes;
export const circles = outdoorWorld.circles;
export const polygons = outdoorWorld.polygons;

export function getOutdoorCollisionWorld() {
  return outdoorWorld;
}

export function getActiveCollisionWorld() {
  return activeWorld;
}

export function setActiveCollisionWorld(world) {
  activeWorld = world || outdoorWorld;
  activeTargetLayer = activeWorld;
}

export function withCollisionWorld(world, fn) {
  const prevWorld = activeWorld;
  const prevLayer = activeTargetLayer;
  activeWorld = world || outdoorWorld;
  activeTargetLayer = activeWorld;
  try {
    return fn();
  } finally {
    activeWorld = prevWorld;
    activeTargetLayer = prevLayer;
  }
}

export function withZoneCollision(zoneId, fn) {
  let layer = outdoorWorld.zoneLayers.get(zoneId);
  if (!layer) {
    layer = createLayerBucket();
    outdoorWorld.zoneLayers.set(zoneId, layer);
  }
  const prevWorld = activeWorld;
  const prevLayer = activeTargetLayer;
  activeWorld = outdoorWorld;
  activeTargetLayer = layer;
  try {
    return fn();
  } finally {
    activeWorld = prevWorld;
    activeTargetLayer = prevLayer;
  }
}

export function removeZoneCollision(zoneId) {
  outdoorWorld.zoneLayers.delete(zoneId);
}

export function getLoadedCollisionZones() {
  return [...outdoorWorld.zoneLayers.keys()];
}

export function boxC(x0, x1, z0, z1, opts = {}) {
  const minX = Math.min(x0, x1);
  const maxX = Math.max(x0, x1);
  const minZ = Math.min(z0, z1);
  const maxZ = Math.max(z0, z1);
  activeTargetLayer.boxes.push({
    x0: minX,
    x1: maxX,
    z0: minZ,
    z1: maxZ,
    minY: opts.minY ?? 0,
    maxY: opts.maxY ?? 100,
  });
  expandLayerBbox(activeTargetLayer, minX, maxX, minZ, maxZ);
}

export function circC(x, z, r, opts = {}) {
  const entry = {
    x,
    z,
    r,
    ...(opts.minY !== undefined ? { minY: opts.minY } : {}),
    ...(opts.maxY !== undefined ? { maxY: opts.maxY } : {}),
  };
  activeTargetLayer.circles.push(entry);
  expandLayerBbox(activeTargetLayer, x - r, x + r, z - r, z + r);
  return entry;
}

export function removeCircleCollider(world, circleObj) {
  if (!circleObj) return false;
  const target = world || outdoorWorld;
  const idx = target.circles.indexOf(circleObj);
  if (idx !== -1) {
    target.circles.splice(idx, 1);
    return true;
  }
  return false;
}

export function polyC(points, bbox = null) {
  if (!Array.isArray(points) || points.length < 3) return;
  let b = bbox;
  if (!b) {
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const [px, pz] of points) {
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (pz < minZ) minZ = pz;
      if (pz > maxZ) maxZ = pz;
    }
    b = [minX, maxX, minZ, maxZ];
  }
  const entry = { points, bbox: b, stamp: 0 };
  activeTargetLayer.polygons.push(entry);
  expandLayerBbox(activeTargetLayer, b[0], b[1], b[2], b[3]);
  if (activeTargetLayer.polyGrid) {
    const gx0 = Math.floor(b[0] / POLY_GRID_CELL);
    const gx1 = Math.floor(b[1] / POLY_GRID_CELL);
    const gz0 = Math.floor(b[2] / POLY_GRID_CELL);
    const gz1 = Math.floor(b[3] / POLY_GRID_CELL);
    for (let gx = gx0; gx <= gx1; gx++) {
      for (let gz = gz0; gz <= gz1; gz++) {
        const key = gridKey(gx, gz);
        let bucket = activeTargetLayer.polyGrid.get(key);
        if (!bucket) {
          bucket = [];
          activeTargetLayer.polyGrid.set(key, bucket);
        }
        bucket.push(entry);
      }
    }
  }
}

function pointInPoly(px, pz, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0];
    const zi = pts[i][1];
    const xj = pts[j][0];
    const zj = pts[j][1];
    if (zi > pz !== zj > pz && px < ((xj - xi) * (pz - zi)) / (zj - zi + 1e-12) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function resolvePolyEntry(poly, pos, radius) {
  const [minX, maxX, minZ, maxZ] = poly.bbox;
  let px = pos.x;
  let pz = pos.z;
  if (px < minX - radius || px > maxX + radius || pz < minZ - radius || pz > maxZ + radius) {
    return;
  }
  const pts = poly.points;
  let bestDistSq = Infinity;
  let bestCx = px;
  let bestCz = pz;
  for (let i = 0; i < pts.length; i++) {
    const [ax, az] = pts[i];
    const [bx, bz] = pts[(i + 1) % pts.length];
    const abx = bx - ax;
    const abz = bz - az;
    const lenSq = abx * abx + abz * abz;
    const t = lenSq > 1e-8 ? Math.max(0, Math.min(1, ((px - ax) * abx + (pz - az) * abz) / lenSq)) : 0;
    const cx = ax + t * abx;
    const cz = az + t * abz;
    const dx = px - cx;
    const dz = pz - cz;
    const dSq = dx * dx + dz * dz;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestCx = cx;
      bestCz = cz;
    }
  }

  const inside = pointInPoly(px, pz, pts);
  if (inside || bestDistSq < radius * radius) {
    const d = Math.sqrt(bestDistSq) || 0.001;
    const dx = px - bestCx;
    const dz = pz - bestCz;
    if (inside) {
      px = bestCx - (dx / d) * radius;
      pz = bestCz - (dz / d) * radius;
    } else {
      const push = radius - d;
      px += (dx / d) * push;
      pz += (dz / d) * push;
    }
    pos.x = px;
    pos.z = pz;
  }
}

function resolveLayer(layer, statePos, radius, footY) {
  if (!layer.hasBbox) return;
  let { x: px, z: pz } = statePos;
  const [lMinX, lMaxX, lMinZ, lMaxZ] = layer.bbox;
  if (px < lMinX - radius - 2 || px > lMaxX + radius + 2 || pz < lMinZ - radius - 2 || pz > lMaxZ + radius + 2) {
    return;
  }

  for (const b of layer.boxes) {
    if (footY >= b.maxY - 0.15 || footY + 1.4 <= b.minY) continue;
    const cx = Math.max(b.x0, Math.min(px, b.x1));
    const cz = Math.max(b.z0, Math.min(pz, b.z1));
    const dx = px - cx;
    const dz = pz - cz;
    const distSq = dx * dx + dz * dz;
    if (distSq < radius * radius) {
      if (distSq > 1e-6) {
        const d = Math.sqrt(distSq);
        const push = radius - d;
        px += (dx / d) * push;
        pz += (dz / d) * push;
      } else {
        const dl = Math.abs(px - b.x0);
        const dr = Math.abs(b.x1 - px);
        const dt = Math.abs(pz - b.z0);
        const db = Math.abs(b.z1 - pz);
        const m = Math.min(dl, dr, dt, db);
        if (m === dl) px = b.x0 - radius;
        else if (m === dr) px = b.x1 + radius;
        else if (m === dt) pz = b.z0 - radius;
        else pz = b.z1 + radius;
      }
    }
  }

  for (const c of layer.circles) {
    if (c.minY !== undefined && footY + 1.4 <= c.minY) continue;
    if (c.maxY !== undefined && footY >= c.maxY - 0.15) continue;
    const dx = px - c.x;
    const dz = pz - c.z;
    const minR = radius + c.r;
    const distSq = dx * dx + dz * dz;
    if (distSq < minR * minR) {
      const d = Math.sqrt(distSq) || 0.001;
      const push = minR - d;
      px += (dx / d) * push;
      pz += (dz / d) * push;
    }
  }

  statePos.x = px;
  statePos.z = pz;

  if (layer.polyGrid && layer.polyGrid.size > 0) {
    const stamp = ++polyQueryStamp;
    const gx0 = Math.floor((statePos.x - radius) / POLY_GRID_CELL);
    const gx1 = Math.floor((statePos.x + radius) / POLY_GRID_CELL);
    const gz0 = Math.floor((statePos.z - radius) / POLY_GRID_CELL);
    const gz1 = Math.floor((statePos.z + radius) / POLY_GRID_CELL);
    for (let gx = gx0; gx <= gx1; gx++) {
      for (let gz = gz0; gz <= gz1; gz++) {
        const bucket = layer.polyGrid.get(gridKey(gx, gz));
        if (!bucket) continue;
        for (const poly of bucket) {
          if (poly.stamp === stamp) continue;
          poly.stamp = stamp;
          resolvePolyEntry(poly, statePos, radius);
        }
      }
    }
  } else {
    for (const poly of layer.polygons) {
      resolvePolyEntry(poly, statePos, radius);
    }
  }
}

export function resolveCollision(x, z, radius = 0.42, footY = 0) {
  const pos = { x, z };
  const world = activeWorld;

  for (let pass = 0; pass < 3; pass++) {
    resolveLayer(world, pos, radius, footY);
    if (world.zoneLayers && world.zoneLayers.size > 0) {
      for (const layer of world.zoneLayers.values()) {
        resolveLayer(layer, pos, radius, footY);
      }
    }
  }

  if (world.bounds) {
    pos.x = Math.max(world.bounds.minX, Math.min(world.bounds.maxX, pos.x));
    pos.z = Math.max(world.bounds.minZ, Math.min(world.bounds.maxZ, pos.z));
    return pos;
  }

  const clamped = clampPointToModeledZones(pos.x, pos.z);
  if (clamped.clamped) {
    pos.x = clamped.x;
    pos.z = clamped.z;
    state.boundaryHitAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
  }
  return pos;
}
