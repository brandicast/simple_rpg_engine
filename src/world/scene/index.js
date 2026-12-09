/**
 * 主要場景模組：台灣本島遠景 ＋ 台北五大實景區域（動態按需載入與卸載、跨區 3D OSM 選取與地標名稱）
 * 資料來源：© OpenStreetMap contributors (ODbL)
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { scene } from '../../core/engine.js';
import { ENV_LINE_OUT, block, basic, canvasTex, flat, plane, toon } from '../../render/kit.js';
import { setStreetLightsNightFactor, updateStreetFurniture } from './street-furniture.js';
import {
  ZONES_MANIFEST,
  findZoneAtPoint,
  getZoneMeta,
} from './data/zones-manifest.js';
import {
  TAIWAN_LANDMARKS,
  TAIWAN_MEADOWS,
  TAIWAN_WORLD_OUTLINE,
  pointInPolygon,
  taiwanRegionAt,
} from './data/taiwan-outline.js';
import {
  ensureLoadedZoneOutlines,
  ensureZonesNear,
  getActiveZoneData,
  getLoadedZoneIds,
  getLoadedZoneInteractions,
  getLoadedZones,
  loadZoneById,
  setZoneReplacedOsmIds,
} from './zone-manager.js';

const ALWAYS_SKIP_OSM_IDS = new Set([
  772602547,
  1509745616,
  1540952393,
  1435816507,
  1435816519,
  890753107,
  1381294164,
]);

let gridHelper = null;
let pickerOutline = null;
let lastStreamCheckX = Infinity;
let lastStreamCheckZ = Infinity;

export function setGridVisible(visible) {
  if (gridHelper) gridHelper.visible = visible;
}

export function highlightOsmBuilding(building) {
  if (pickerOutline) {
    scene.remove(pickerOutline);
    pickerOutline.geometry?.dispose();
    pickerOutline = null;
  }
  if (!building) return;
  const pts = building.polygon.map(([x, z]) => new THREE.Vector3(x, building.height + 0.12, z));
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  pickerOutline = new THREE.LineLoop(geo, new THREE.LineBasicMaterial({ color: '#ffb627' }));
  scene.add(pickerOutline);
}

function formatOsmInfo(b) {
  const [x0, x1, z0, z1] = b.bbox;
  return {
    id: b.id,
    name: b.name || '未命名 OSM 建物',
    category: b.category || 'building',
    address: b.address || '',
    shops: Array.isArray(b.shops) ? b.shops : [],
    levels: b.levels,
    cx: Math.round(((x0 + x1) / 2) * 100) / 100,
    cz: Math.round(((z0 + z1) / 2) * 100) / 100,
    w: Math.round((x1 - x0) * 10) / 10,
    d: Math.round((z1 - z0) * 10) / 10,
    h: b.height,
  };
}

function rayIntersectsBox(ray, minX, maxX, minY, maxY, minZ, maxZ) {
  let tmin = -Infinity;
  let tmax = Infinity;
  const axes = [
    [ray.origin.x, ray.direction.x, minX, maxX],
    [ray.origin.y, ray.direction.y, minY, maxY],
    [ray.origin.z, ray.direction.z, minZ, maxZ],
  ];
  for (const [o, d, b0, b1] of axes) {
    if (Math.abs(d) < 1e-8) {
      if (o < b0 || o > b1) return false;
    } else {
      let t1 = (b0 - o) / d;
      let t2 = (b1 - o) / d;
      if (t1 > t2) [t1, t2] = [t2, t1];
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return false;
    }
  }
  return tmax >= 0;
}

export function rayPickOsmBuilding(ray) {
  if (!ray) return null;
  let best = null;
  let bestT = Infinity;

  const ox = ray.origin.x;
  const oy = ray.origin.y;
  const oz = ray.origin.z;
  const dx = ray.direction.x;
  const dy = ray.direction.y;
  const dz = ray.direction.z;

  for (const zone of getLoadedZones()) {
    for (const b of zone.data.buildings || []) {
      if (ALWAYS_SKIP_OSM_IDS.has(b.id)) continue;
      const [x0, x1, z0, z1] = b.bbox;
      if (!rayIntersectsBox(ray, x0 - 0.15, x1 + 0.15, 0, b.height + 0.1, z0 - 0.15, z1 + 0.15)) {
        continue;
      }

      if (Math.abs(dy) > 1e-6) {
        const tRoof = (b.height - oy) / dy;
        if (tRoof > 0 && tRoof < bestT) {
          const rx = ox + tRoof * dx;
          const rz = oz + tRoof * dz;
          if (pointInPolygon(rx, rz, b.polygon)) {
            bestT = tRoof;
            best = b;
          }
        }
      }

      const pts = b.polygon;
      for (let i = 0; i < pts.length; i++) {
        const [ax, az] = pts[i];
        const [bx, bz] = pts[(i + 1) % pts.length];
        const vx = bx - ax;
        const vz = bz - az;
        const det = vx * dz - dx * vz;
        if (Math.abs(det) < 1e-7) continue;
        const rx = ax - ox;
        const rz = az - oz;
        const t = (vx * rz - rx * vz) / det;
        if (t <= 0 || t >= bestT) continue;
        const u = (dx * rz - rx * dz) / det;
        if (u < -0.005 || u > 1.005) continue;
        const hy = oy + t * dy;
        if (hy >= -0.05 && hy <= b.height + 0.08) {
          bestT = t;
          best = b;
        }
      }
    }
  }

  if (!best) return null;
  highlightOsmBuilding(best);
  return formatOsmInfo(best);
}

export function pickOsmBuilding(x, z) {
  let matched = null;
  const loaded = getLoadedZones();

  for (const zone of loaded) {
    for (const b of zone.data.buildings || []) {
      if (ALWAYS_SKIP_OSM_IDS.has(b.id)) continue;
      const [x0, x1, z0, z1] = b.bbox;
      if (x >= x0 - 0.5 && x <= x1 + 0.5 && z >= z0 - 0.5 && z <= z1 + 0.5) {
        if (pointInPolygon(x, z, b.polygon)) {
          matched = b;
          break;
        }
      }
    }
    if (matched) break;
  }

  if (!matched) {
    let bestDist = 18;
    for (const zone of loaded) {
      for (const b of zone.data.buildings || []) {
        if (ALWAYS_SKIP_OSM_IDS.has(b.id)) continue;
        const [x0, x1, z0, z1] = b.bbox;
        const ex = Math.max(x0 - x, 0, x - x1);
        const ez = Math.max(z0 - z, 0, z - z1);
        const d = Math.hypot(ex, ez);
        if (d < bestDist) {
          bestDist = d;
          matched = b;
        }
      }
    }
  }

  if (!matched) {
    highlightOsmBuilding(null);
    return null;
  }
  highlightOsmBuilding(matched);
  return formatOsmInfo(matched);
}

function shapeFromXZ(pts) {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], -pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    s.lineTo(pts[i][0], -pts[i][1]);
  }
  s.closePath();
  return s;
}

function prepForMerge(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (g.attributes.uv) g.deleteAttribute('uv');
  if (!g.attributes.normal) g.computeVertexNormals();
  return g;
}

function buildCityPin(name, x, z, isPeak = false) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const h = isPeak ? 112 : 22;
  block(0, h / 2, 0, 1.4, h, 1.4, isPeak ? '#d8433f' : '#1f3c8f', 0.08, g);
  const tex = canvasTex(320, 96, (ctx, w, ch) => {
    ctx.fillStyle = '#fffaef';
    ctx.fillRect(4, 4, w - 8, ch - 8);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, ch - 8);
    ctx.font = '900 42px "Noto Sans TC", sans-serif';
    ctx.fillStyle = '#232a4d';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name, w / 2, ch / 2);
  });
  const sign = plane(14, 4.2, basic({ map: tex }), 0, h + 3.2, 0, 0, 0, g);
  sign.material.side = THREE.DoubleSide;
  scene.add(g);
}

export function buildScene(replacedOsmIds = new Set()) {
  setZoneReplacedOsmIds(replacedOsmIds);

  // 1. 廣域海洋底板（涵蓋台北、台中、高雄至屏東區域）與台灣本島陸塊
  const ocean = flat(42000, 72000, '#5ea8d6', 0, -0.35, 16000);
  ocean.receiveShadow = false;

  const islandGeo = prepForMerge(new THREE.ShapeGeometry(shapeFromXZ(TAIWAN_WORLD_OUTLINE)));
  islandGeo.rotateX(-Math.PI / 2);
  const islandMesh = new THREE.Mesh(islandGeo, toon('#8ec865'));
  islandMesh.position.y = -0.06;
  islandMesh.receiveShadow = true;
  scene.add(islandMesh);

  const coastPts = TAIWAN_WORLD_OUTLINE.map(([x, z]) => new THREE.Vector3(x, -0.02, z));
  const coastGeo = new THREE.BufferGeometry().setFromPoints(coastPts);
  scene.add(new THREE.LineLoop(coastGeo, ENV_LINE_OUT));

  // 全圖不建置山峰，改以平緩綠地草坪圓斑點綴
  const meadowGeos = [];
  for (const [mx, mz, mr] of TAIWAN_MEADOWS) {
    const c = prepForMerge(new THREE.CircleGeometry(mr, 14));
    c.rotateX(-Math.PI / 2);
    c.translate(mx, -0.04, mz);
    meadowGeos.push(c);
  }
  if (meadowGeos.length > 0) {
    const mergedMeadow = mergeGeometries(meadowGeos, false);
    for (const g of meadowGeos) g.dispose();
    if (mergedMeadow) {
      const meadowMesh = new THREE.Mesh(mergedMeadow, toon('#79bd55'));
      meadowMesh.receiveShadow = true;
      scene.add(meadowMesh);
    }
  }

  for (const lm of TAIWAN_LANDMARKS) {
    if (lm.kind === 'spawn') continue;
    buildCityPin(lm.name, lm.x, lm.z, lm.kind === 'mountain');
  }

  // 2. 可切換 10 公尺座標網格（預設關閉，G 鍵開關，會跟隨主角所在區域移動）
  gridHelper = new THREE.GridHelper(880, 88, '#232a4d', '#5c7c48');
  gridHelper.position.set(0, 0.04, 0);
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.22;
  gridHelper.visible = false;
  scene.add(gridHelper);
}

function pointToSegDistSq(px, pz, a, b) {
  const abx = b[0] - a[0];
  const abz = b[1] - a[1];
  const lenSq = abx * abx + abz * abz;
  const t = lenSq > 1e-8 ? Math.max(0, Math.min(1, ((px - a[0]) * abx + (pz - a[1]) * abz) / lenSq)) : 0;
  const cx = a[0] + t * abx;
  const cz = a[1] + t * abz;
  const dx = px - cx;
  const dz = pz - cz;
  return dx * dx + dz * dz;
}

function zoneAt(x, z) {
  const data = getActiveZoneData(x, z);
  if (data) {
    for (const park of data.parks || []) {
      const [x0, x1, z0, z1] = park.bbox;
      if (x >= x0 && x <= x1 && z >= z0 && z <= z1 && pointInPolygon(x, z, park.polygon)) {
        return `${data.name || '臺北'}・${park.name}`;
      }
    }

    const [bx0, bx1, bz0, bz1] = data.bbox;
    if (x >= bx0 && x <= bx1 && z >= bz0 && z <= bz1) {
      let bestRoad = null;
      let bestDist = Infinity;
      for (const road of data.roads || []) {
        if (!road.name) continue;
        const limit = road.width / 2 + 5;
        for (let i = 0; i < road.points.length - 1; i++) {
          const d = Math.sqrt(pointToSegDistSq(x, z, road.points[i], road.points[i + 1]));
          if (d <= limit && d < bestDist) {
            bestDist = d;
            bestRoad = road.name;
          }
        }
      }
      const prefix = getZoneMeta(data.id)?.shortName || '臺北市';
      if (bestRoad) return `${prefix}・${bestRoad}`;
      return data.name || `臺北市・${prefix}`;
    }
  }

  const nearMeta = findZoneAtPoint(x, z, 200);
  if (nearMeta) return nearMeta.name;
  return taiwanRegionAt(x, z);
}

export function updateStreaming(x, z) {
  if (gridHelper && gridHelper.visible) {
    const gx = Math.round(x / 100) * 100;
    const gz = Math.round(z / 100) * 100;
    gridHelper.position.set(gx, 0.04, gz);
  }
  const standingZone = findZoneAtPoint(x, z, 0);
  const missingStandingZone = Boolean(standingZone && !getLoadedZoneIds().includes(standingZone.id));
  if (!missingStandingZone && Math.hypot(x - lastStreamCheckX, z - lastStreamCheckZ) < 20) return;
  lastStreamCheckX = x;
  lastStreamCheckZ = z;
  ensureZonesNear(x, z, { frameBudgetMs: 6 });
}

export async function ensureLocationReady(x, z) {
  lastStreamCheckX = x;
  lastStreamCheckZ = z;
  return ensureZonesNear(x, z, { frameBudgetMs: 10 });
}

export async function loadZoneForTeleport(zoneId) {
  const meta = getZoneMeta(zoneId);
  if (!meta) return null;
  await loadZoneById(zoneId, { anchorPos: meta.spawn, frameBudgetMs: 10 });
  return meta;
}

export const quickLocations = [
  { id: 'minhui', name: '民輝公園', pos: [0, 0] },
  { id: 'jinan', name: '濟南路三段', pos: [-22, -66] },
  { id: 'zhongxiao', name: '忠孝東路三段', pos: [69, -253] },
  { id: 'ntut-gate', name: '北科大校門', pos: [34, -305] },
  { id: 'xinsheng', name: '新生南路一段', pos: [-219, -70] },
  { id: 'renai', name: '仁愛路三段', pos: [-56, 152] },
];

export const zoneQuickLocations = ZONES_MANIFEST.map((z) => ({
  id: z.id,
  name: z.shortName,
  fullName: z.name,
  pos: z.spawn,
}));

export const mainScene = {
  id: 'main-scene',
  name: '台北・台中・高雄・屏東 12 大生活圈・台灣全島',
  cameraView: {
    pos: [0, 38, 56],
    target: [0, 1, -18],
  },
  quickLocations,
  zoneQuickLocations,
  build: buildScene,
  update: updateStreetFurniture,
  setNightFactor: setStreetLightsNightFactor,
  setGridVisible,
  ensureZonesNear: ensureLocationReady,
  ensureZoneOutlines: ensureLoadedZoneOutlines,
  updateStreaming,
  loadZoneForTeleport,
  getLoadedZoneIds,
  getLoadedZones,
  getLoadedZoneInteractions,
  getActiveZoneData,
  heightAt: () => 0,
  zoneAt,
};

export default mainScene;
