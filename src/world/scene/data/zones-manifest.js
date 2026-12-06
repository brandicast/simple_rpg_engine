/**
 * 台北與台中七大探索區域輕量清單（僅含中繼資料與邊界，實景建物幾何與碰撞採動態按需載入／卸載）
 * 原點 (0, 0) 為臺北市大安區民輝公園 (25.039563, 121.535034)
 */

export const METERS_PER_LAT = 111320;

export const TAIPEI_ORIGIN = {
  name: '民輝公園',
  district: '臺北市大安區',
  lat: 25.039563,
  lon: 121.535034,
};

export const TAICHUNG_ORIGIN = {
  name: '高鐵台中站',
  district: '臺中市烏日區',
  lat: 24.111186,
  lon: 120.615736,
  offsetX: -3000,
  offsetZ: 16000,
};

export const KAOHSIUNG_ORIGIN = {
  name: '高鐵左營站',
  district: '高雄市左營區',
  lat: 22.687141,
  lon: 120.30769,
  offsetX: -3000,
  offsetZ: 25000,
};

export const PINGTUNG_ORIGIN = {
  name: '國立屏東科技大學',
  district: '屏東縣內埔鄉',
  lat: 22.643024,
  lon: 120.610006,
  offsetX: 3000,
  offsetZ: 32000,
};

export const ZONES_MANIFEST = [
  {
    id: 'daan',
    name: '大安區・民輝公園',
    shortName: '大安區',
    lat: 25.039563,
    lon: 121.535034,
    center: [0, 0],
    bbox: [-440, 440, -360, 360],
    spawn: [0, 0],
    osmBbox: '121.5305,25.0362,121.5395,25.0428',
  },
  {
    id: 'ntut',
    name: '臺北科技大學週邊（長安東路以南・建國南路以西）',
    shortName: '臺北科技大學',
    lat: 25.0434,
    lon: 121.5346,
    center: [-120, -675],
    bbox: [-440, 185, -990, -360],
    spawn: [22, -395],
    osmBbox: '121.5305,25.0428,121.5369,25.0486',
  },
  {
    id: 'taipei-station',
    name: '台北車站週邊',
    shortName: '台北車站',
    lat: 25.0478,
    lon: 121.517,
    center: [-1819, -917],
    bbox: [-2139, -1499, -1197, -637],
    spawn: [-1905, -876],
    osmBbox: '121.5138,25.0453,121.5202,25.0503',
  },
  {
    id: 'taipei-zoo',
    name: '臺北市立動物園・新光路二段週邊',
    shortName: '動物園',
    lat: 24.9979,
    lon: 121.5798,
    center: [4384, 4621],
    bbox: [3792, 4976, 4282, 4960],
    spawn: [4480.76, 4605.34],
    osmBbox: '121.5724,24.9950,121.5844,25.0011',
  },
  {
    id: 'xiuming-dacheng',
    name: '秀明路・萬興國小・大誠高中週邊',
    shortName: '秀明路・大誠・萬興',
    lat: 24.9914,
    lon: 121.576,
    center: [4132, 5282.5],
    bbox: [3792, 4472, 4960, 5605],
    spawn: [4216, 5480],
    osmBbox: '121.5724,24.9890,121.5796,24.9952',
  },
  {
    id: 'nccu',
    name: '政治大學・政大操場・北政國中週邊',
    shortName: '政治大學',
    lat: 24.9874,
    lon: 121.576,
    center: [4096, 5922.5],
    bbox: [3720, 4472, 5605, 6240],
    spawn: [4134, 5805],
    osmBbox: '121.5718,24.9834,121.5796,24.9894',
  },
  {
    id: 'nccu-ahs',
    name: '政大附中・政大一街週邊',
    shortName: '政大附中',
    lat: 24.9877,
    lon: 121.5852,
    center: [4916, 5735],
    bbox: [4472, 5360, 5460, 6010],
    spawn: [5050, 5832],
    osmBbox: '121.5792,24.9855,121.5883,24.9906',
  },
  {
    id: 'nccu-es',
    name: '政大實小・清溪綠地・指南國小',
    shortName: '政大實小・清溪・指南',
    lat: 24.9825,
    lon: 121.5825,
    center: [4916, 6605],
    bbox: [4472, 5360, 6010, 7200],
    spawn: [4526, 6134],
    osmBbox: '121.5793,24.9748,121.5882,24.9856',
  },
  {
    id: 'taichung-hsr',
    name: '高鐵台中站週邊',
    shortName: '高鐵台中站',
    lat: 24.111186,
    lon: 120.615736,
    center: [-3000, 16000],
    bbox: [-3460, -2540, 15540, 16460],
    spawn: [-3007, 15915],
    osmBbox: '120.6112,24.1072,120.6202,24.1152',
    projection: { lat: 24.111186, lon: 120.615736, offsetX: -3000, offsetZ: 16000 },
  },
  {
    id: 'tunghai',
    name: '東海大學週邊',
    shortName: '東海大學',
    lat: 24.178898,
    lon: 120.600529,
    center: [-4355, 8362],
    bbox: [-4920, -3780, 7860, 8900],
    spawn: [-4336, 8095],
    osmBbox: '120.5968,24.1750,120.6082,24.1844',
    projection: { lat: 24.111186, lon: 120.615736, offsetX: -3000, offsetZ: 16000 },
  },
  {
    id: 'kaohsiung-hsr',
    name: '高雄高鐵站（左營站）週邊',
    shortName: '高雄高鐵站',
    lat: 22.687141,
    lon: 120.30769,
    center: [-3000, 25000],
    bbox: [-3480, -2520, 24520, 25480],
    spawn: [-3000, 25115],
    osmBbox: '120.3030,22.6828,120.3124,22.6915',
    projection: KAOHSIUNG_ORIGIN,
  },
  {
    id: 'npust',
    name: '國立屏東科技大學週邊',
    shortName: '屏東科技大學',
    lat: 22.643024,
    lon: 120.610006,
    center: [3000, 32000],
    bbox: [2480, 3560, 31440, 32560],
    spawn: [2982, 32024],
    osmBbox: '120.6048,22.6380,120.6152,22.6480',
    projection: PINGTUNG_ORIGIN,
  },
];

export function getZoneMeta(id) {
  return ZONES_MANIFEST.find((z) => z.id === id) || null;
}

export function distanceToBbox(x, z, bbox) {
  if (!Array.isArray(bbox) || bbox.length < 4) return Infinity;
  const [minX, maxX, minZ, maxZ] = bbox;
  const dx = Math.max(minX - x, 0, x - maxX);
  const dz = Math.max(minZ - z, 0, z - maxZ);
  return Math.hypot(dx, dz);
}

export function isPointInAnyZone(x, z, margin = 0) {
  return ZONES_MANIFEST.some((zone) => distanceToBbox(x, z, zone.bbox) <= margin);
}

export function findZoneAtPoint(x, z, margin = 40) {
  let best = null;
  let bestDist = Infinity;
  for (const zone of ZONES_MANIFEST) {
    const d = distanceToBbox(x, z, zone.bbox);
    if (d <= margin && d < bestDist) {
      bestDist = d;
      best = zone;
    }
  }
  return best;
}

export function findNearestZone(x, z) {
  let best = null;
  let bestDist = Infinity;
  for (const zone of ZONES_MANIFEST) {
    const d = distanceToBbox(x, z, zone.bbox);
    if (d < bestDist) {
      bestDist = d;
      best = zone;
    }
  }
  return best;
}

export function projectWorldToLatLon(x, z) {
  const nx = Number(x);
  const nz = Number(z);
  if (!Number.isFinite(nx) || !Number.isFinite(nz)) {
    return { lat: TAIPEI_ORIGIN.lat, lon: TAIPEI_ORIGIN.lon };
  }
  const nearest = findNearestZone(nx, nz);
  const origin = nearest?.projection || TAIPEI_ORIGIN;
  const offX = origin.offsetX || 0;
  const offZ = origin.offsetZ || 0;
  const metersPerLon = METERS_PER_LAT * Math.cos((origin.lat * Math.PI) / 180);
  return {
    lat: origin.lat - (nz - offZ) / METERS_PER_LAT,
    lon: origin.lon + (nx - offX) / metersPerLon,
  };
}

export function clampPointToModeledZones(x, z) {
  const nx = Number(x);
  const nz = Number(z);
  if (!Number.isFinite(nx) || !Number.isFinite(nz)) {
    return { x: 0, z: 0, clamped: true, zoneId: 'daan' };
  }
  for (const zone of ZONES_MANIFEST) {
    const [minX, maxX, minZ, maxZ] = zone.bbox;
    if (nx >= minX && nx <= maxX && nz >= minZ && nz <= maxZ) {
      return { x: nx, z: nz, clamped: false, zoneId: zone.id };
    }
  }
  let bestX = nx;
  let bestZ = nz;
  let bestDistSq = Infinity;
  let bestZoneId = 'daan';
  for (const zone of ZONES_MANIFEST) {
    const [minX, maxX, minZ, maxZ] = zone.bbox;
    const cx = Math.max(minX, Math.min(maxX, nx));
    const cz = Math.max(minZ, Math.min(maxZ, nz));
    const dSq = (nx - cx) * (nx - cx) + (nz - cz) * (nz - cz);
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestX = cx;
      bestZ = cz;
      bestZoneId = zone.id;
    }
  }
  return { x: bestX, z: bestZ, clamped: true, zoneId: bestZoneId };
}

function subtractIntervals(baseStart, baseEnd, cuts) {
  let spans = [[baseStart, baseEnd]];
  for (const [c0, c1] of cuts) {
    if (c1 <= c0) continue;
    const next = [];
    for (const [s0, s1] of spans) {
      if (c1 <= s0 || c0 >= s1) {
        next.push([s0, s1]);
      } else {
        if (c0 > s0) next.push([s0, c0]);
        if (c1 < s1) next.push([c1, s1]);
      }
    }
    spans = next;
  }
  return spans.filter(([a, b]) => b - a >= 2);
}

export function getZoneOuterBoundarySegments(zoneId, tol = 1.0) {
  const meta = getZoneMeta(zoneId);
  if (!meta || !Array.isArray(meta.bbox)) return [];
  const [minX, maxX, minZ, maxZ] = meta.bbox;
  const others = ZONES_MANIFEST.filter((z) => z.id !== zoneId && Array.isArray(z.bbox));

  const nCuts = [];
  const sCuts = [];
  const wCuts = [];
  const eCuts = [];
  for (const o of others) {
    const [ox0, ox1, oz0, oz1] = o.bbox;
    if (oz0 <= minZ + tol && oz1 >= minZ - tol) nCuts.push([ox0, ox1]);
    if (oz0 <= maxZ + tol && oz1 >= maxZ - tol) sCuts.push([ox0, ox1]);
    if (ox0 <= minX + tol && ox1 >= minX - tol) wCuts.push([oz0, oz1]);
    if (ox0 <= maxX + tol && ox1 >= maxX - tol) eCuts.push([oz0, oz1]);
  }

  const segments = [];
  for (const [a, b] of subtractIntervals(minX, maxX, nCuts)) {
    segments.push({ side: 'n', x1: a, z1: minZ, x2: b, z2: minZ });
  }
  for (const [a, b] of subtractIntervals(minX, maxX, sCuts)) {
    segments.push({ side: 's', x1: a, z1: maxZ, x2: b, z2: maxZ });
  }
  for (const [a, b] of subtractIntervals(minZ, maxZ, wCuts)) {
    segments.push({ side: 'w', x1: minX, z1: a, x2: minX, z2: b });
  }
  for (const [a, b] of subtractIntervals(minZ, maxZ, eCuts)) {
    segments.push({ side: 'e', x1: maxX, z1: a, x2: maxX, z2: b });
  }
  return segments;
}
