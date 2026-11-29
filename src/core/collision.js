/**
 * 水平碰撞系統：支援室外（含可動態載入／卸載的區域碰撞層）與室內房間獨立碰撞世界
 */
import { state } from './state.js';
import { clampPointToModeledZones } from '../world/scene/data/zones-manifest.js';

export function createCollisionWorld(bounds = null) {
  return {
    boxes: [],
    circles: [],
    polygons: [],
    zoneLayers: new Map(), // zoneId -> { boxes: [], circles: [], polygons: [] }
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
    layer = { boxes: [], circles: [], polygons: [] };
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
  activeTargetLayer.boxes.push({
    x0: Math.min(x0, x1),
    x1: Math.max(x0, x1),
    z0: Math.min(z0, z1),
    z1: Math.max(z0, z1),
    minY: opts.minY ?? 0,
    maxY: opts.maxY ?? 100,
  });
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
  activeTargetLayer.polygons.push({ points, bbox: b });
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

function resolveLayer(layer, statePos, radius, footY) {
  let { x: px, z: pz } = statePos;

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

  for (const poly of layer.polygons) {
    const [minX, maxX, minZ, maxZ] = poly.bbox;
    if (px < minX - radius || px > maxX + radius || pz < minZ - radius || pz > maxZ + radius) {
      continue;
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
    }
  }

  statePos.x = px;
  statePos.z = pz;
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
