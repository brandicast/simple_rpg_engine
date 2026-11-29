/**
 * 多區 OpenStreetMap 實景街道、公園與建築（含分類、地址、內部 POI 店名）抓取與轉換腳本：
 * npm run fetch-zones [-- --only=taipei-station] [-- --all]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TAIPEI_ORIGIN, ZONES_MANIFEST } from '../src/world/scene/data/zones-manifest.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const zonesDir = path.join(root, 'src/world/scene/data/zones');
const daanLegacyPath = path.join(root, 'src/world/scene/data/taipei-layout.json');

const args = process.argv.slice(2);
const FORCE_ALL = args.includes('--all');
const onlyArg = args.find((a) => a.startsWith('--only='));
const ONLY_ID = onlyArg ? onlyArg.slice('--only='.length) : null;

const METERS_PER_LAT = 111320;
const round2 = (n) => Math.round(n * 100) / 100;

function toLocal(lat, lon, proj = TAIPEI_ORIGIN) {
  const baseLat = proj?.lat ?? TAIPEI_ORIGIN.lat;
  const baseLon = proj?.lon ?? TAIPEI_ORIGIN.lon;
  const offsetX = proj?.offsetX ?? 0;
  const offsetZ = proj?.offsetZ ?? 0;
  const cos = Math.cos((baseLat * Math.PI) / 180);
  return [
    round2(offsetX + (lon - baseLon) * 111320 * cos),
    round2(offsetZ - (lat - baseLat) * 111320),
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

const ROAD_WIDTHS = {
  primary: 14,
  primary_link: 10,
  secondary: 11,
  secondary_link: 9,
  tertiary: 9,
  tertiary_link: 7.5,
  residential: 5.5,
  unclassified: 5.5,
  living_street: 5,
  service: 4,
  pedestrian: 2.8,
  footway: 2.4,
  cycleway: 2.4,
  steps: 2.2,
  path: 2.0,
};

const WATERWAY_WIDTHS = {
  river: 6.8,
  stream: 3.8,
  canal: 4.2,
  drain: 2.6,
};

function clipSegment([x1, z1], [x2, z2], clip) {
  let t0 = 0;
  let t1 = 1;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const checks = [
    [-dx, x1 - clip[0]],
    [dx, clip[1] - x1],
    [-dz, z1 - clip[2]],
    [dz, clip[3] - z1],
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

function clipPolyline(pts, clip) {
  const out = [];
  let cur = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const seg = clipSegment(pts[i], pts[i + 1], clip);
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

function classifyBuilding(tags) {
  const b = String(tags.building || '').toLowerCase();
  const a = String(tags.amenity || '').toLowerCase();
  const s = String(tags.shop || '').toLowerCase();
  const t = String(tags.tourism || '').toLowerCase();
  const name = tags.name || '';

  if (b === 'train_station' || a === 'bus_station' || /車站|轉運站|纜車/.test(name)) return 'station';
  if (b === 'church' || a === 'place_of_worship' || /宮$|廟$|教會$/.test(name)) return 'public';
  if (b === 'hotel' || t === 'hotel' || t === 'motel' || /旅館|飯店|商旅/.test(name)) return 'commercial';
  if (
    b === 'school' ||
    b === 'university' ||
    a === 'school' ||
    a === 'university' ||
    a === 'library' ||
    /大學|高中|高職|實小|國小|國中|學院|圖書館|體育館|科學館|教學館|綜合館|紀念館|校史館|研究館/.test(name)
  ) {
    return 'school';
  }
  if (s || a === 'restaurant' || a === 'cafe' || a === 'fast_food' || a === 'bank') return 'shop';
  if (b === 'commercial' || b === 'retail' || b === 'office' || /廣場|百貨|商場/.test(name)) {
    return 'commercial';
  }
  if (
    b === 'public' ||
    b === 'civic' ||
    t === 'zoo' ||
    t === 'museum' ||
    a === 'community_centre' ||
    /文史館|博物館|紀念堂|活動中心/.test(name)
  ) {
    return 'public';
  }
  return 'residential';
}

function formatAddress(tags) {
  const street = tags['addr:street'] || '';
  const num = tags['addr:housenumber'] || '';
  const full = `${street}${num}`.trim();
  return full || '';
}

function pickSafeSpawn(zone, roads, buildings) {
  const [cx, cz] = zone.center;
  const candidates = [];
  for (const r of roads) {
    if (r.width < 4) continue;
    for (const pt of r.points) {
      candidates.push({ pt, d: Math.hypot(pt[0] - cx, pt[1] - cz) });
    }
  }
  candidates.sort((a, b) => a.d - b.d);

  for (const { pt } of candidates) {
    const [px, pz] = pt;
    let blocked = false;
    for (const bld of buildings) {
      const [x0, x1, z0, z1] = bld.bbox;
      const dist = Math.hypot(Math.max(x0 - px, 0, px - x1), Math.max(z0 - pz, 0, pz - z1));
      if (dist < 3.5 || (px >= x0 && px <= x1 && pz >= z0 && pz <= z1 && pointInPoly(px, pz, bld.polygon))) {
        blocked = true;
        break;
      }
    }
    if (!blocked) return [round2(px), round2(pz)];
  }
  return zone.spawn || zone.center;
}

function buildStreetLabels(roads, zoneCenter) {
  const [cx, cz] = zoneCenter;
  const bestByRoad = new Map();
  for (const r of roads) {
    if (!r.name || r.width < 5.5) continue;
    const mid = r.points[Math.floor(r.points.length / 2)];
    const d = Math.hypot(mid[0] - cx, mid[1] - cz);
    const prev = bestByRoad.get(r.name);
    if (!prev || d < prev.d) {
      bestByRoad.set(r.name, { name: r.name, x: mid[0], z: mid[1], kind: r.highway, d });
    }
  }
  return [...bestByRoad.values()]
    .sort((a, b) => a.d - b.d)
    .slice(0, 12)
    .map(({ d, ...rest }) => rest);
}

const BRAND_DEFAULT_NAMES = {
  '7-eleven': '7-ELEVEN',
  familymart: '全家便利商店 FamilyMart',
  hilife: '萊爾富 Hi-Life',
  okmart: 'OKmart 便利商店',
  other: '便利商店',
};

function detectConvenienceBrand(tags) {
  if (!tags) return null;
  const isConvTag = String(tags.shop || '').toLowerCase() === 'convenience';
  const text = [tags.brand, tags['brand:zh'], tags['brand:en'], tags.name, tags.operator]
    .filter(Boolean)
    .join(' ');
  if (/7-?eleven|7-?11|統一超商/i.test(text)) return '7-eleven';
  if (/family\s*mart|全家/i.test(text)) return 'familymart';
  if (/hi-?life|萊爾富/i.test(text)) return 'hilife';
  if (/ok\s*mart|ok便利|ok超商/i.test(text)) return 'okmart';
  if (isConvTag) return 'other';
  return null;
}

function closestPointOnSegment(px, pz, a, b) {
  const abx = b[0] - a[0];
  const abz = b[1] - a[1];
  const lenSq = abx * abx + abz * abz;
  const t = lenSq > 1e-8 ? Math.max(0, Math.min(1, ((px - a[0]) * abx + (pz - a[1]) * abz) / lenSq)) : 0;
  const cx = a[0] + t * abx;
  const cz = a[1] + t * abz;
  return { cx, cz, dist: Math.hypot(px - cx, pz - cz) };
}

function findNearestRoadInfo(px, pz, roads) {
  let best = null;
  let bestDist = Infinity;
  for (const r of roads) {
    if (r.width < 4) continue;
    for (let i = 0; i < r.points.length - 1; i++) {
      const hit = closestPointOnSegment(px, pz, r.points[i], r.points[i + 1]);
      if (hit.dist < bestDist) {
        bestDist = hit.dist;
        best = { cx: hit.cx, cz: hit.cz, dist: hit.dist, width: r.width, name: r.name };
      }
    }
  }
  return best;
}

function buildConvenienceStores(rawStores, roads, buildings) {
  const deduped = [];
  for (const s of rawStores) {
    const duplicate = deduped.find(
      (d) => d.brand === s.brand && Math.hypot(d.rawX - s.rawX, d.rawZ - s.rawZ) <= 14
    );
    if (!duplicate) deduped.push(s);
  }

  return deduped.map((s) => {
    let x = s.rawX;
    let z = s.rawZ;
    let buildingId = null;

    const enclosing = buildings.find(
      (b) =>
        s.rawX >= b.bbox[0] &&
        s.rawX <= b.bbox[1] &&
        s.rawZ >= b.bbox[2] &&
        s.rawZ <= b.bbox[3] &&
        pointInPoly(s.rawX, s.rawZ, b.polygon)
    );

    const road = findNearestRoadInfo(s.rawX, s.rawZ, roads);
    let dx = road ? road.cx - s.rawX : 0;
    let dz = road ? road.cz - s.rawZ : 1;
    let dLen = Math.hypot(dx, dz);
    if (dLen < 1e-4) {
      dx = 0;
      dz = 1;
      dLen = 1;
    }
    const dirX = dx / dLen;
    const dirZ = dz / dLen;

    if (enclosing) {
      buildingId = enclosing.id;
      const targetX = road ? road.cx : s.rawX + dirX * 15;
      const targetZ = road ? road.cz : s.rawZ + dirZ * 15;
      let edgeHit = null;
      let minEdgeDist = Infinity;
      const poly = enclosing.polygon;
      for (let i = 0; i < poly.length; i++) {
        const hit = closestPointOnSegment(targetX, targetZ, poly[i], poly[(i + 1) % poly.length]);
        if (hit.dist < minEdgeDist) {
          minEdgeDist = hit.dist;
          edgeHit = hit;
        }
      }
      if (edgeHit) {
        let ex = edgeHit.cx;
        let ez = edgeHit.cz;
        const rdx = (road ? road.cx : targetX) - ex;
        const rdz = (road ? road.cz : targetZ) - ez;
        const rDist = Math.hypot(rdx, rdz);
        if (rDist > 0.1) {
          const ux = rdx / rDist;
          const uz = rdz / rDist;
          const minRoadClear = (road?.width || 6) / 2 + 1.6;
          const maxPush = Math.max(0, rDist - minRoadClear);
          const push = Math.min(0.35, maxPush);
          ex += ux * push;
          ez += uz * push;
        }
        x = ex;
        z = ez;
      }
    } else if (road) {
      const minClear = road.width / 2 + 2.2;
      if (road.dist < minClear) {
        x = road.cx - dirX * minClear;
        z = road.cz - dirZ * minClear;
      }
    }

    const yaw = Math.round(Math.atan2(dirX, dirZ) * 1000) / 1000;
    return {
      id: s.id,
      brand: s.brand,
      name: s.name || BRAND_DEFAULT_NAMES[s.brand] || '便利商店',
      ...(s.branch ? { branch: s.branch } : {}),
      x: round2(x),
      z: round2(z),
      yaw,
      ...(buildingId ? { buildingId } : {}),
    };
  });
}

async function fetchZoneFromOsm(zone) {
  const url = `https://api.openstreetmap.org/api/0.6/map.json?bbox=${zone.osmBbox}`;
  console.log(`[fetch-zones] 下載 ${zone.name} (${zone.id})：${url}`);
  const res = await fetch(url, {
    signal: AbortSignal.timeout(22000),
    headers: {
      'User-Agent': 'simple_rpg_engine/0.2 (local dev prototype)',
      Accept: 'application/json',
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
  const osm = await res.json();

  const clip = zone.bbox;
  const inClip = ([x, z]) => x >= clip[0] && x <= clip[1] && z >= clip[2] && z <= clip[3];

  const nodeMap = new Map();
  const pois = [];
  const rawStores = [];
  for (const el of osm.elements) {
    if (el.type === 'node') {
      const pt = toLocal(el.lat, el.lon, zone.projection);
      nodeMap.set(el.id, pt);
      if (el.tags) {
        if (el.tags.name && (el.tags.shop || el.tags.amenity || el.tags.tourism)) {
          pois.push({ name: el.tags.name, pt });
        }
        const brand = detectConvenienceBrand(el.tags);
        if (brand && inClip(pt)) {
          rawStores.push({
            id: `node-${el.id}`,
            brand,
            name: el.tags.name || el.tags.brand || BRAND_DEFAULT_NAMES[brand],
            branch: el.tags.branch || el.tags['branch:zh'] || '',
            rawX: pt[0],
            rawZ: pt[1],
          });
        }
      }
    }
  }

  const parks = [];
  const woods = [];
  const waterways = [];
  const roads = [];
  const rawBuildings = [];
  const schoolGrounds = [];

  for (const el of osm.elements) {
    if (el.type !== 'way' || !Array.isArray(el.nodes) || !el.tags) continue;
    const tags = el.tags;
    const pts = el.nodes.map((id) => nodeMap.get(id)).filter(Boolean);
    if (pts.length < 2) continue;

    if (!tags.building && (tags.amenity === 'school' || tags.amenity === 'university') && tags.name) {
      const cleanPts =
        pts.length > 3 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]
          ? pts.slice(0, -1)
          : pts;
      if (cleanPts.length >= 3 && cleanPts.some(inClip)) {
        schoolGrounds.push({
          name: tags.name,
          polygon: cleanPts,
          bbox: bboxOf(cleanPts),
        });
      }
    }

    if (
      tags.natural === 'wood' ||
      tags.natural === 'scrub' ||
      tags.landuse === 'forest' ||
      tags.leisure === 'garden'
    ) {
      const cleanPts =
        pts.length > 3 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]
          ? pts.slice(0, -1)
          : pts;
      if (cleanPts.length >= 3 && polygonArea(cleanPts) >= 40 && cleanPts.some(inClip)) {
        woods.push({
          id: el.id,
          name: tags.name || '林蔭綠坡',
          polygon: cleanPts,
          bbox: bboxOf(cleanPts),
        });
      }
      continue;
    }

    if (tags.leisure === 'park' || tags.landuse === 'grass' || tags.landuse === 'recreation_ground') {
      const cleanPts =
        pts.length > 3 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]
          ? pts.slice(0, -1)
          : pts;
      if (cleanPts.length >= 3 && cleanPts.some(inClip)) {
        parks.push({
          id: el.id,
          name: tags.name || '社區綠地',
          isSpawnPark: zone.id === 'daan' && el.id === 263473859,
          polygon: cleanPts,
          bbox: bboxOf(cleanPts),
        });
      }
      continue;
    }

    if (tags.waterway && WATERWAY_WIDTHS[tags.waterway] && tags.tunnel !== 'culvert' && !(Number(tags.layer) < 0)) {
      for (const clipped of clipPolyline(pts, clip)) {
        waterways.push({
          id: el.id,
          name: tags.name || '',
          kind: tags.waterway,
          width: WATERWAY_WIDTHS[tags.waterway],
          points: clipped,
        });
      }
      continue;
    }

    if (tags.highway && ROAD_WIDTHS[tags.highway]) {
      // 保留平面溪流橋梁與親水步道橋，僅濾除高架快速道路
      if (Number(tags.layer) >= 2 || tags.highway === 'motorway' || tags.highway === 'trunk') continue;
      if (tags.highway === 'service' && tags.service === 'parking_aisle') continue;
      const isBridge = tags.bridge === 'yes';
      for (const clipped of clipPolyline(pts, clip)) {
        roads.push({
          id: el.id,
          name: tags.name || '',
          highway: tags.highway,
          width: ROAD_WIDTHS[tags.highway],
          ...(isBridge ? { isBridge: true } : {}),
          points: clipped,
        });
      }
      continue;
    }

    if (tags.building) {
      if (
        tags.location === 'underground' ||
        Number(tags.layer) < 0 ||
        tags.tunnel === 'yes' ||
        tags.building === 'roof' ||
        tags.building === 'canopy' ||
        tags.railway === 'station' ||
        tags.public_transport === 'station' ||
        /地下街|地下道/.test(tags.name || '')
      ) {
        continue;
      }
      const cleanPts =
        pts.length > 3 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]
          ? pts.slice(0, -1)
          : pts;
      if (cleanPts.length >= 3 && polygonArea(cleanPts) >= 18) {
        const cen = centroidOf(cleanPts);
        if (!inClip(cen)) continue;
        const levels = Number(tags['building:levels']);
        const isParkingEntrance = tags.amenity === 'parking_entrance' || /停車場出入口/.test(tags.name || '');
        const validLevels = Number.isFinite(levels) && levels > 0 ? levels : isParkingEntrance ? 1 : 3;
        const height = round2(Math.max(3.6, Math.min(68, validLevels * 3.1)));
        const bBox = bboxOf(cleanPts);
        const category = classifyBuilding(tags);
        const address = formatAddress(tags);

        const brand = detectConvenienceBrand(tags);
        if (brand) {
          rawStores.push({
            id: `way-${el.id}`,
            brand,
            name: tags.name || tags.brand || BRAND_DEFAULT_NAMES[brand],
            branch: tags.branch || tags['branch:zh'] || '',
            rawX: cen[0],
            rawZ: cen[1],
          });
        }

        // 匹配建物內 POI 店名／機構名稱
        const insidePois = [];
        for (const p of pois) {
          if (
            p.pt[0] >= bBox[0] &&
            p.pt[0] <= bBox[1] &&
            p.pt[1] >= bBox[2] &&
            p.pt[1] <= bBox[3] &&
            pointInPoly(p.pt[0], p.pt[1], cleanPts)
          ) {
            if (!insidePois.includes(p.name)) insidePois.push(p.name);
          }
        }

        rawBuildings.push({
          id: el.id,
          name: tags.name || insidePois[0] || '',
          category,
          ...(address ? { address } : {}),
          ...(insidePois.length > 0 ? { shops: insidePois.slice(0, 6) } : {}),
          levels: validLevels,
          height,
          polygon: cleanPts,
          bbox: bBox,
          centroid: cen,
        });
      }
    }
  }

  for (const b of rawBuildings) {
    const [cx, cz] = b.centroid;
    for (const sg of schoolGrounds) {
      if (
        cx >= sg.bbox[0] &&
        cx <= sg.bbox[1] &&
        cz >= sg.bbox[2] &&
        cz <= sg.bbox[3] &&
        pointInPoly(cx, cz, sg.polygon)
      ) {
        b.category = 'school';
        if (!b.name) b.name = sg.name;
        break;
      }
    }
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

  const buildings = rawBuildings
    .filter((b) => {
      const [x0, x1, z0, z1] = b.bbox;
      for (const [rx, rz] of roadSamplePoints) {
        if (rx >= x0 && rx <= x1 && rz >= z0 && rz <= z1 && pointInPoly(rx, rz, b.polygon)) {
          return false;
        }
      }
      return true;
    })
    .map(({ centroid, ...rest }) => rest);

  const streetLabels = buildStreetLabels(roads, zone.center);
  const convenienceStores = buildConvenienceStores(rawStores, roads, buildings);
  const spawn = zone.id === 'daan' ? [0, 0] : pickSafeSpawn(zone, roads, buildings);

  return {
    _license: '© OpenStreetMap contributors (ODbL)',
    id: zone.id,
    name: zone.name,
    origin: zone.projection || TAIPEI_ORIGIN,
    bbox: zone.bbox,
    spawn,
    parks,
    woods,
    waterways,
    roads,
    buildings,
    streetLabels,
    convenienceStores,
  };
}

async function fetchDaanEnrichment(zone, roads, legacyBuildings) {
  const url = `https://api.openstreetmap.org/api/0.6/map.json?bbox=${zone.osmBbox}`;
  const res = await fetch(url, {
    signal: AbortSignal.timeout(22000),
    headers: {
      'User-Agent': 'simple_rpg_engine/0.2 (local dev prototype)',
      Accept: 'application/json',
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
  const osm = await res.json();

  const clip = zone.bbox;
  const inClip = ([x, z]) => x >= clip[0] && x <= clip[1] && z >= clip[2] && z <= clip[3];
  const nodeMap = new Map();
  const pois = [];
  const rawStores = [];

  for (const el of osm.elements) {
    if (el.type === 'node') {
      const pt = toLocal(el.lat, el.lon, zone.projection);
      nodeMap.set(el.id, pt);
      if (el.tags) {
        if (el.tags.name && (el.tags.shop || el.tags.amenity || el.tags.tourism)) {
          pois.push({ name: el.tags.name, pt });
        }
        const brand = detectConvenienceBrand(el.tags);
        if (brand && inClip(pt)) {
          rawStores.push({
            id: `node-${el.id}`,
            brand,
            name: el.tags.name || el.tags.brand || BRAND_DEFAULT_NAMES[brand],
            branch: el.tags.branch || el.tags['branch:zh'] || '',
            rawX: pt[0],
            rawZ: pt[1],
          });
        }
      }
    }
  }

  const woods = [];
  const waterways = [];
  const schoolGrounds = [];
  const tagByWayId = new Map();

  for (const el of osm.elements) {
    if (el.type !== 'way' || !Array.isArray(el.nodes) || !el.tags) continue;
    const tags = el.tags;
    const pts = el.nodes.map((id) => nodeMap.get(id)).filter(Boolean);
    if (pts.length < 2) continue;

    if (!tags.building && (tags.amenity === 'school' || tags.amenity === 'university') && tags.name) {
      const cleanPts =
        pts.length > 3 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]
          ? pts.slice(0, -1)
          : pts;
      if (cleanPts.length >= 3 && cleanPts.some(inClip)) {
        schoolGrounds.push({ name: tags.name, polygon: cleanPts, bbox: bboxOf(cleanPts) });
      }
    }

    if (
      tags.natural === 'wood' ||
      tags.natural === 'scrub' ||
      tags.landuse === 'forest' ||
      tags.leisure === 'garden'
    ) {
      const cleanPts =
        pts.length > 3 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]
          ? pts.slice(0, -1)
          : pts;
      if (cleanPts.length >= 3 && polygonArea(cleanPts) >= 40 && cleanPts.some(inClip)) {
        woods.push({ id: el.id, name: tags.name || '林蔭綠坡', polygon: cleanPts, bbox: bboxOf(cleanPts) });
      }
      continue;
    }

    if (tags.waterway && WATERWAY_WIDTHS[tags.waterway] && tags.tunnel !== 'culvert' && !(Number(tags.layer) < 0)) {
      for (const clipped of clipPolyline(pts, clip)) {
        waterways.push({
          id: el.id,
          name: tags.name || '',
          kind: tags.waterway,
          width: WATERWAY_WIDTHS[tags.waterway],
          points: clipped,
        });
      }
      continue;
    }

    if (tags.building) {
      tagByWayId.set(el.id, tags);
      const brand = detectConvenienceBrand(tags);
      if (brand) {
        const cen = centroidOf(pts);
        if (inClip(cen)) {
          rawStores.push({
            id: `way-${el.id}`,
            brand,
            name: tags.name || tags.brand || BRAND_DEFAULT_NAMES[brand],
            branch: tags.branch || tags['branch:zh'] || '',
            rawX: cen[0],
            rawZ: cen[1],
          });
        }
      }
    }
  }

  const enrichedBuildings = (legacyBuildings || []).map((b) => {
    const tags = tagByWayId.get(b.id) || {};
    const cen = b.polygon?.length ? centroidOf(b.polygon) : [(b.bbox[0] + b.bbox[1]) / 2, (b.bbox[2] + b.bbox[3]) / 2];
    const insidePois = [];
    for (const p of pois) {
      if (
        p.pt[0] >= b.bbox[0] &&
        p.pt[0] <= b.bbox[1] &&
        p.pt[1] >= b.bbox[2] &&
        p.pt[1] <= b.bbox[3] &&
        pointInPoly(p.pt[0], p.pt[1], b.polygon)
      ) {
        if (!insidePois.includes(p.name)) insidePois.push(p.name);
      }
    }
    let category = b.category || classifyBuilding({ ...tags, name: b.name || tags.name });
    let name = b.name || tags.name || insidePois[0] || '';
    for (const sg of schoolGrounds) {
      if (
        cen[0] >= sg.bbox[0] &&
        cen[0] <= sg.bbox[1] &&
        cen[1] >= sg.bbox[2] &&
        cen[1] <= sg.bbox[3] &&
        pointInPoly(cen[0], cen[1], sg.polygon)
      ) {
        category = 'school';
        if (!name) name = sg.name;
        break;
      }
    }
    const address = b.address || formatAddress(tags);
    const shops = Array.isArray(b.shops) && b.shops.length > 0 ? b.shops : insidePois.slice(0, 6);
    return {
      ...b,
      name,
      category,
      ...(address ? { address } : {}),
      ...(shops.length > 0 ? { shops } : {}),
    };
  });

  const convenienceStores = buildConvenienceStores(rawStores, roads || [], enrichedBuildings);
  return { woods, waterways, buildings: enrichedBuildings, convenienceStores };
}

fs.mkdirSync(zonesDir, { recursive: true });

for (const zone of ZONES_MANIFEST) {
  if (ONLY_ID && zone.id !== ONLY_ID) continue;
  const outPath = path.join(zonesDir, `${zone.id}.json`);

  // 大安區優先保留既有的 taipei-layout.json 街廓，並補充最新 OSM 便利商店、建築分類與地形（離線時保留既有資料）
  if (zone.id === 'daan' && !FORCE_ALL && ONLY_ID !== 'daan' && fs.existsSync(daanLegacyPath)) {
    const legacy = JSON.parse(fs.readFileSync(daanLegacyPath, 'utf8'));
    let prevData = {};
    if (fs.existsSync(outPath)) {
      try {
        prevData = JSON.parse(fs.readFileSync(outPath, 'utf8'));
      } catch {
        prevData = {};
      }
    }
    let enrichment = {
      woods: Array.isArray(prevData.woods) ? prevData.woods : [],
      waterways: Array.isArray(prevData.waterways) ? prevData.waterways : [],
      buildings: Array.isArray(prevData.buildings) ? prevData.buildings : legacy.buildings,
      convenienceStores: Array.isArray(prevData.convenienceStores) ? prevData.convenienceStores : [],
    };
    try {
      enrichment = await fetchDaanEnrichment(zone, legacy.roads, legacy.buildings);
      await new Promise((r) => setTimeout(r, 700));
    } catch (err) {
      console.warn(`[fetch-zones] 無法補充 daan 街廓屬性（${err?.message || err}），保留既有本地資料`);
    }
    const daanZone = {
      ...legacy,
      id: 'daan',
      name: zone.name,
      spawn: [0, 0],
      woods: enrichment.woods,
      waterways: enrichment.waterways,
      buildings: enrichment.buildings,
      convenienceStores: enrichment.convenienceStores,
    };
    fs.writeFileSync(outPath, JSON.stringify(daanZone), 'utf8');
    console.log(
      `[fetch-zones] 已同步 daan.json（沿用大安區街廓：公園 ${daanZone.parks.length}、林坡 ${daanZone.woods.length}、水系 ${daanZone.waterways.length}、道路 ${daanZone.roads.length}、建築 ${daanZone.buildings.length}、便利商店 ${daanZone.convenienceStores.length}）`
    );
    continue;
  }

  try {
    const data = await fetchZoneFromOsm(zone);
    fs.writeFileSync(outPath, JSON.stringify(data), 'utf8');
    console.log(
      `[fetch-zones] 已寫入 ${zone.id}.json（公園 ${data.parks.length}、林坡 ${data.woods.length}、水系 ${data.waterways.length}、道路 ${data.roads.length}、建築 ${data.buildings.length}、便利商店 ${data.convenienceStores.length}）| 建議出生點 ${JSON.stringify(data.spawn)}`
    );
    await new Promise((r) => setTimeout(r, 900));
  } catch (err) {
    if (fs.existsSync(outPath)) {
      console.warn(`[fetch-zones] 無法下載 ${zone.id}（${err?.message || err}），保留既有檔案 ${outPath}`);
    } else {
      console.warn(`[fetch-zones] 無法下載 ${zone.id}（${err?.message || err}），產生最小離線預設區塊`);
      const [x0, x1, z0, z1] = zone.bbox;
      const [cx, cz] = zone.center;
      const fallback = {
        _license: '© OpenStreetMap contributors (ODbL)',
        id: zone.id,
        name: zone.name,
        origin: zone.projection || TAIPEI_ORIGIN,
        bbox: zone.bbox,
        spawn: zone.spawn,
        parks: [],
        woods: [],
        waterways: [],
        roads: [
          { id: 1, name: `${zone.shortName}主幹道`, highway: 'primary', width: 14, points: [[x0, cz], [x1, cz]] },
          { id: 2, name: `${zone.shortName}側街`, highway: 'tertiary', width: 9, points: [[cx, z0], [cx, z1]] },
        ],
        buildings: [],
        streetLabels: [{ name: zone.shortName, x: cx, z: cz - 14, kind: 'primary' }],
        convenienceStores: [],
      };
      fs.writeFileSync(outPath, JSON.stringify(fallback), 'utf8');
    }
  }
}
