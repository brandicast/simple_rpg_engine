/**
 * 從 OpenStreetMap 抓取臺北市大安區「民輝公園（濟南路三段周邊）」實景街道、公園與建物資料，
 * 轉換為以民輝公園為原點 (0, 0) 的公尺座標 JSON（src/world/scene/data/taipei-layout.json）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN = { lat: 25.039563, lon: 121.535034 };
const BBOX = '121.5305,25.0362,121.5395,25.0428';
const METERS_PER_LAT = 111320;
const METERS_PER_LON = 111320 * Math.cos((ORIGIN.lat * Math.PI) / 180);

const round2 = (n) => Math.round(n * 100) / 100;

function toLocal(lat, lon) {
  return [
    round2((lon - ORIGIN.lon) * METERS_PER_LON),
    round2(-(lat - ORIGIN.lat) * METERS_PER_LAT),
  ];
}

function polygonArea(pts) {
  let area = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, z1] = pts[i];
    const [x2, z2] = pts[(i + 1) % pts.length];
    area += x1 * z2 - x2 * z1;
  }
  return Math.abs(area) / 2;
}

function bboxOf(pts) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (const [x, z] of pts) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  return [round2(minX), round2(maxX), round2(minZ), round2(maxZ)];
}

function centroidOf(pts) {
  let sx = 0;
  let sz = 0;
  for (const [x, z] of pts) {
    sx += x;
    sz += z;
  }
  return [sx / pts.length, sz / pts.length];
}

const ROAD_WIDTHS = {
  primary: 14,
  secondary: 11,
  tertiary: 9,
  residential: 5.5,
  unclassified: 5.5,
  living_street: 5,
  service: 4,
  pedestrian: 2.8,
  footway: 2.4,
  cycleway: 2.4,
};

const TARGET_LABEL_ROADS = [
  '濟南路三段',
  '建國南路一段',
  '新生南路一段',
  '仁愛路三段',
  '忠孝東路三段',
  '仁愛路三段5巷3弄',
  '仁愛路三段5巷',
  '建國南路一段212巷',
  '仁愛路三段31巷',
];

const CLIP = [-440, 440, -360, 360];
const inClip = ([x, z]) => x >= CLIP[0] && x <= CLIP[1] && z >= CLIP[2] && z <= CLIP[3];

function clipSegment([x1, z1], [x2, z2]) {
  let t0 = 0;
  let t1 = 1;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const checks = [
    [-dx, x1 - CLIP[0]],
    [dx, CLIP[1] - x1],
    [-dz, z1 - CLIP[2]],
    [dz, CLIP[3] - z1],
  ];
  for (const [p, q] of checks) {
    if (Math.abs(p) < 1e-9) {
      if (q < 0) return null;
    } else {
      const r = q / p;
      if (p < 0) {
        if (r > t1) return null;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return null;
        if (r < t1) t1 = r;
      }
    }
  }
  return [
    [round2(x1 + t0 * dx), round2(z1 + t0 * dz)],
    [round2(x1 + t1 * dx), round2(z1 + t1 * dz)],
  ];
}

function clipPolyline(pts) {
  const out = [];
  let cur = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const seg = clipSegment(pts[i], pts[i + 1]);
    if (!seg) {
      if (cur.length >= 2) out.push(cur);
      cur = [];
      continue;
    }
    if (cur.length === 0) {
      cur.push(seg[0], seg[1]);
    } else {
      const prev = cur[cur.length - 1];
      if (Math.hypot(prev[0] - seg[0][0], prev[1] - seg[0][1]) < 0.05) {
        cur.push(seg[1]);
      } else {
        if (cur.length >= 2) out.push(cur);
        cur = [seg[0], seg[1]];
      }
    }
  }
  if (cur.length >= 2) out.push(cur);
  return out;
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outPath = path.join(root, 'src/world/scene/data/taipei-layout.json');

const url = `https://api.openstreetmap.org/api/0.6/map.json?bbox=${BBOX}`;
console.log(`正在向 OpenStreetMap 下載大安區民輝公園周邊地圖：${url}`);

let osm = null;
try {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(15000),
    headers: {
      'User-Agent': 'simple_rpg_engine/0.1 (local dev prototype)',
      Accept: 'application/json',
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }
  osm = await res.json();
} catch (err) {
  if (fs.existsSync(outPath)) {
    console.warn(`[fetch-map] 無法連線至 OpenStreetMap（${err?.message || err}），保留現有本地圖資檔案：${outPath}`);
    process.exit(0);
  }
  console.error(`下載失敗且無本地備援圖資：${err?.message || err}`);
  process.exit(1);
}
const nodeMap = new Map();
for (const el of osm.elements) {
  if (el.type === 'node') {
    nodeMap.set(el.id, toLocal(el.lat, el.lon));
  }
}

const parks = [];
const roads = [];
const rawBuildings = [];

let spawnParkBbox = [-22, 22, -22, 22];

for (const el of osm.elements) {
  if (el.type !== 'way' || !Array.isArray(el.nodes) || !el.tags) continue;
  const tags = el.tags;
  const pts = el.nodes.map((id) => nodeMap.get(id)).filter(Boolean);
  if (pts.length < 2) continue;

  // 1. 公園與綠地
  if (
    tags.leisure === 'park' ||
    tags.landuse === 'grass' ||
    tags.landuse === 'recreation_ground'
  ) {
    const cleanPts =
      pts.length > 3 &&
      pts[0][0] === pts[pts.length - 1][0] &&
      pts[0][1] === pts[pts.length - 1][1]
        ? pts.slice(0, -1)
        : pts;
    if (cleanPts.length >= 3 && cleanPts.some(inClip)) {
      const isSpawnPark = el.id === 263473859;
      const name = isSpawnPark ? '民輝公園' : tags.name || '社區綠地';
      const bbox = bboxOf(cleanPts);
      if (isSpawnPark) spawnParkBbox = bbox;
      parks.push({
        id: el.id,
        name,
        isSpawnPark,
        polygon: cleanPts,
        bbox,
      });
    }
    continue;
  }

  // 2. 道路（略過高架橋以免遮擋平面街區步行，並裁切至街區範圍）
  if (tags.highway && ROAD_WIDTHS[tags.highway]) {
    if (tags.bridge === 'yes' || Number(tags.layer) >= 1) continue;
    if (tags.highway === 'service' && tags.service === 'parking_aisle') continue;
    for (const clipped of clipPolyline(pts)) {
      roads.push({
        id: el.id,
        name: tags.name || '',
        highway: tags.highway,
        width: ROAD_WIDTHS[tags.highway],
        points: clipped,
      });
    }
    continue;
  }

  // 3. 建築物（排除地下空間、捷運地下站體或懸空屋棚，避免封鎖平面道路）
  if (tags.building) {
    if (
      tags.location === 'underground' ||
      Number(tags.layer) < 0 ||
      tags.tunnel === 'yes' ||
      tags.building === 'roof' ||
      tags.building === 'canopy' ||
      tags.railway === 'station' ||
      tags.public_transport === 'station'
    ) {
      continue;
    }
    const cleanPts =
      pts.length > 3 &&
      pts[0][0] === pts[pts.length - 1][0] &&
      pts[0][1] === pts[pts.length - 1][1]
        ? pts.slice(0, -1)
        : pts;
    if (cleanPts.length >= 3 && polygonArea(cleanPts) >= 15) {
      const cen = centroidOf(cleanPts);
      if (!inClip(cen)) continue;
      const levels = Number(tags['building:levels']);
      const validLevels = Number.isFinite(levels) && levels > 0 ? levels : 4;
      const height = round2(Math.max(3.6, Math.min(42, validLevels * 3.1)));
      rawBuildings.push({
        id: el.id,
        name: tags.name || '',
        levels: validLevels,
        height,
        polygon: cleanPts,
        bbox: bboxOf(cleanPts),
        centroid: cen,
      });
    }
  }
}

function pointInPoly(px, pz, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i];
    const [xj, zj] = pts[j];
    if (zi > pz !== zj > pz && px < ((xj - xi) * (pz - zi)) / (zj - zi + 1e-12) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

const roadSamplePoints = [];
for (const r of roads) {
  if (r.width < 5.5) continue;
  for (let i = 0; i < r.points.length - 1; i++) {
    const a = r.points[i];
    const b = r.points[i + 1];
    roadSamplePoints.push(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b);
  }
}

// 排除落在民輝公園內部範圍內或覆蓋主要車道之建物（確保公園與道路完全淨空）
const buildings = rawBuildings
  .filter((b) => {
    const [cx, cz] = b.centroid;
    if (
      cx >= spawnParkBbox[0] &&
      cx <= spawnParkBbox[1] &&
      cz >= spawnParkBbox[2] &&
      cz <= spawnParkBbox[3]
    ) {
      return false;
    }
    const [x0, x1, z0, z1] = b.bbox;
    for (const [rx, rz] of roadSamplePoints) {
      if (rx >= x0 && rx <= x1 && rz >= z0 && rz <= z1 && pointInPoly(rx, rz, b.polygon)) {
        return false;
      }
    }
    return true;
  })
  .map(({ centroid, ...rest }) => rest);

// 為主要街道路名尋找最靠近民輝公園的清晰路標點
const streetLabels = [];
for (const roadName of TARGET_LABEL_ROADS) {
  let bestPt = null;
  let bestDist = Infinity;
  let bestKind = 'tertiary';
  for (const r of roads) {
    if (r.name !== roadName) continue;
    const mid = r.points[Math.floor(r.points.length / 2)];
    const d = Math.hypot(mid[0], mid[1]);
    if (d < bestDist) {
      bestDist = d;
      bestPt = mid;
      bestKind = r.highway;
    }
  }
  if (bestPt) {
    streetLabels.push({
      name: roadName,
      x: bestPt[0],
      z: bestPt[1],
      kind: bestKind,
    });
  }
}

const allRoadPts = roads.flatMap((r) => r.points);
const districtBbox = bboxOf(allRoadPts);

const outData = {
  _license: '© OpenStreetMap contributors (ODbL)',
  origin: {
    name: '民輝公園',
    district: '臺北市大安區',
    lat: ORIGIN.lat,
    lon: ORIGIN.lon,
  },
  bbox: districtBbox,
  spawnParkBbox,
  parks,
  roads,
  buildings,
  streetLabels,
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(outData), 'utf8');

console.log(
  `已產生 ${outPath}\n  公園: ${parks.length} 處 | 道路段: ${roads.length} 條 | 建築: ${buildings.length} 棟 | 路標: ${streetLabels.length} 處`
);
console.log(`  民輝公園範圍 [minX, maxX, minZ, maxZ]:`, JSON.stringify(spawnParkBbox));
console.log(`  街區總範圍 [minX, maxX, minZ, maxZ]:`, JSON.stringify(districtBbox));
