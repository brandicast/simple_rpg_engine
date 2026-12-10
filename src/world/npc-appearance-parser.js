/**
 * 純 ES 模組：CSV/TSV 試算表解析、雙語欄位正規化、真實世界 GPS 經緯度投影，
 * 以及依據自然語言外表描述動態生成賽璐珞／吉卜力 NPC 外觀參數
 * （零 DOM／Node／Three.js 依賴，同時供 CLI 批次腳本與瀏覽器前端共用）
 */
import {
  KAOHSIUNG_ORIGIN,
  PINGTUNG_ORIGIN,
  TAICHUNG_ORIGIN,
  TAIPEI_ORIGIN,
} from './scene/data/zones-manifest.js';

const METERS_PER_LAT = 111320;

export function projectLatLonToWorld(lat, lon) {
  const nLat = Number(lat);
  const nLon = Number(lon);
  if (!Number.isFinite(nLat) || !Number.isFinite(nLon)) return [0, 0];
  let origin = TAIPEI_ORIGIN;
  if (nLat < 23.2) {
    origin = nLon >= 120.48 ? PINGTUNG_ORIGIN : KAOHSIUNG_ORIGIN;
  } else if (nLat < 24.5) {
    origin = TAICHUNG_ORIGIN;
  }
  const offX = origin.offsetX || 0;
  const offZ = origin.offsetZ || 0;
  const metersPerLon = METERS_PER_LAT * Math.cos((origin.lat * Math.PI) / 180);
  return [
    Math.round((offX + (nLon - origin.lon) * metersPerLon) * 100) / 100,
    Math.round((offZ - (nLat - origin.lat) * METERS_PER_LAT) * 100) / 100,
  ];
}

export function isTaiwanLatLonPair(a, b) {
  return Number.isFinite(a) && Number.isFinite(b) && a >= 21 && a <= 26 && b >= 118 && b <= 123;
}

const COLOR_LEXICON = [
  ['米白', '#f4f1ea'],
  ['象牙白', '#f7f3e8'],
  ['奶白', '#fff7e6'],
  ['純白', '#ffffff'],
  ['白', '#f5f6fa'],
  ['white', '#f5f6fa'],
  ['ivory', '#f4f1ea'],
  ['cream', '#fff3d6'],
  ['漆黑', '#1e202b'],
  ['炭黑', '#2b2d38'],
  ['烏黑', '#222228'],
  ['黑', '#262938'],
  ['black', '#262938'],
  ['深灰', '#4b5263'],
  ['淺灰', '#b8bec9'],
  ['銀灰', '#c6ccd6'],
  ['銀', '#cfd6e0'],
  ['灰', '#7c8494'],
  ['gray', '#7c8494'],
  ['grey', '#7c8494'],
  ['silver', '#cfd6e0'],
  ['深藍', '#233863'],
  ['藏青', '#232a4d'],
  ['丈青', '#232a4d'],
  ['海軍藍', '#253b6e'],
  ['牛仔藍', '#3e629c'],
  ['天藍', '#6fb7e8'],
  ['水藍', '#7ec8e3'],
  ['淺藍', '#8cc8ef'],
  ['寶藍', '#2957b8'],
  ['湖水藍', '#2fc4ae'],
  ['青綠', '#2fc4ae'],
  ['薄荷綠', '#7de2d1'],
  ['藍', '#3c6fc7'],
  ['blue', '#3c6fc7'],
  ['navy', '#232a4d'],
  ['sky', '#6fb7e8'],
  ['cyan', '#2fc4ae'],
  ['teal', '#2d8c82'],
  ['墨綠', '#25523b'],
  ['深綠', '#2b5f44'],
  ['軍綠', '#4f6842'],
  ['草綠', '#5da354'],
  ['抹茶綠', '#7aa864'],
  ['淺綠', '#8fd18a'],
  ['綠', '#3d8b5c'],
  ['green', '#3d8b5c'],
  ['olive', '#5f6f43'],
  ['酒紅', '#8f2d3c'],
  ['暗紅', '#993338'],
  ['磚紅', '#b84a39'],
  ['大紅', '#d8433f'],
  ['朱紅', '#e0533c'],
  ['紅', '#d8433f'],
  ['red', '#d8433f'],
  ['crimson', '#a82c38'],
  ['粉紅', '#f49797'],
  ['櫻花粉', '#f7b2bd'],
  ['桃紅', '#e86892'],
  ['粉', '#f49797'],
  ['pink', '#f49797'],
  ['橘紅', '#e86a3a'],
  ['橘棕', '#d96b38'],
  ['亮橘', '#f28c38'],
  ['橘', '#e88b3a'],
  ['橙', '#e88b3a'],
  ['orange', '#e88b3a'],
  ['鵝黃', '#f8df7c'],
  ['亮黃', '#ffd147'],
  ['金黃', '#f0b83a'],
  ['芥末黃', '#d4a338'],
  ['淡黃', '#f7e699'],
  ['金', '#e8b63a'],
  ['黃', '#f0c94a'],
  ['yellow', '#f0c94a'],
  ['gold', '#e8b63a'],
  ['淺紫', '#b99be0'],
  ['薰衣草紫', '#b497d6'],
  ['深紫', '#5a3c7d'],
  ['紫', '#8c62b8'],
  ['purple', '#8c62b8'],
  ['lavender', '#b497d6'],
  ['卡其', '#c7ae83'],
  ['米黃', '#ead9b7'],
  ['米色', '#e6d7bd'],
  ['駝色', '#b88c5c'],
  ['杏色', '#f0cfa8'],
  ['淺棕', '#b58458'],
  ['深棕', '#4d3324'],
  ['咖啡', '#6e4730'],
  ['栗棕', '#7c482b'],
  ['焦糖', '#b86f34'],
  ['棕', '#7c5136'],
  ['褐', '#6f4830'],
  ['brown', '#7c5136'],
  ['beige', '#e6d7bd'],
  ['khaki', '#c7ae83'],
];

const MALE_DEFAULTS = {
  skins: ['#fbe0c8', '#f5cfa8', '#e8ba8c', '#d8a273'],
  hairs: ['#252221', '#3b2e26', '#564033', '#6e737d'],
  tops: ['#2f6f4f', '#3c5a99', '#d96b38', '#4b8f8c', '#8a5a44', '#586778', '#c88a2b'],
  bottoms: ['#232a4d', '#333b4a', '#4d463e', '#2d463e', '#5a4e43'],
  accents: ['#f0c94a', '#e85d4a', '#f4f1ea', '#2fc4ae'],
  hairStyles: ['short', 'spiky', 'parted'],
};

const FEMALE_DEFAULTS = {
  skins: ['#fde5d2', '#f9d8bc', '#f0c49d', '#e4b38b'],
  hairs: ['#2b2321', '#4a3228', '#6a4635', '#2c3144', '#855840'],
  tops: ['#e07a7a', '#f2b880', '#6fa88d', '#738bd7', '#f0d879', '#b285c9', '#f4f1ea'],
  bottoms: ['#27304d', '#5c4b51', '#3f6356', '#7b6451', '#384666'],
  accents: ['#fff3d6', '#f49797', '#f0c94a', '#6bc4b5'],
  hairStyles: ['long', 'bob', 'ponytail', 'twintails', 'bun'],
};

const ANIMAL_DEFAULTS = {
  cow: { tops: ['#f7f5ef', '#f4ebd9'], accents: ['#262938', '#5c3c29'], hairs: ['#262938'] },
  horse: { tops: ['#a86b3e', '#6f4228', '#d4a359', '#9ba3ad'], hairs: ['#2b221e', '#4f3526', '#d8cfc0'], accents: ['#f4efe4', '#ead9b7'] },
  pig: { tops: ['#f5a9b8', '#f8b9c4', '#f2b199'], accents: ['#e87f95', '#ef939e'], hairs: ['#c97b84'] },
  cat: { tops: ['#e89d54', '#555c6e', '#f2e8d5', '#c8834b'], accents: ['#fff5e1', '#f6e7cb'], hairs: ['#3f3a36'] },
  dog: { tops: ['#c99b6b', '#e6c38d', '#6b4d38', '#f2ebdc'], hairs: ['#4a3425', '#2a2625'], accents: ['#fff5e1', '#f0c94a'] },
  panda: { tops: ['#f7f5ef', '#fffaf0'], accents: ['#2b2d38', '#333642'], hairs: ['#2b2d38'] },
  robot: { tops: ['#5aa7c8', '#7892a8', '#2fc4ae', '#e07a5f'], accents: ['#ffb627', '#f0c94a', '#7de2d1'], hairs: ['#3f3a36'] },
  plush: { tops: ['#e4c392', '#d2a16d', '#f3d9b1', '#b98960'], accents: ['#fff3dc', '#f49797', '#73a88d'], hairs: ['#3f3a36'] },
};

function fnv1aHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seedStr) {
  let state = fnv1aHash(seedStr) || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickSeeded(arr, rng) {
  return arr[Math.floor(rng() * arr.length)];
}

/**
 * 解析 CSV 或 TSV 純文字為列物件陣列（支援 UTF-8 BOM、引號包裹逗號/換行、"" 跳脫）
 */
export function parseCsvTable(rawText) {
  const text = String(rawText || '').replace(/^\uFEFF/, '');
  if (!text.trim()) return { headers: [], rows: [] };

  const firstLine = text.split(/\r?\n/).find((l) => l.trim().length > 0) || '';
  const commaCount = (firstLine.match(/,/g) || []).length;
  const tabCount = (firstLine.match(/\t/g) || []).length;
  const delimiter = tabCount > commaCount ? '\t' : ',';

  const matrix = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(cell.trim());
      matrix.push(row);
      row = [];
      cell = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell.trim());
      matrix.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    matrix.push(row);
  }

  const nonEmptyRows = matrix.filter((r) => r.some((v) => v !== ''));
  if (nonEmptyRows.length === 0) return { headers: [], rows: [] };

  const headers = nonEmptyRows[0].map((h, i) => h || `col_${i + 1}`);
  const rows = [];
  for (let r = 1; r < nonEmptyRows.length; r++) {
    const line = nonEmptyRows[r];
    if (line.every((v) => !v)) continue;
    const obj = {};
    for (let c = 0; c < headers.length; c++) {
      obj[headers[c]] = line[c] ?? '';
    }
    rows.push(obj);
  }
  return { headers, rows };
}

export function inferDistrictFromCoords(x, z) {
  if (z >= 7000) return 'taichung';
  if (x >= 3500 && z >= 4000) return 'wenshan';
  if (x <= -1300 && z <= -500) return 'zhongzheng';
  return 'daan';
}

export function normalizeFacing(val) {
  const v = String(val || '').trim().toLowerCase();
  if (!v) return 's';
  if (v.includes('北') || v === '-z' || v === 'n' || v === 'north') return 'n';
  if (v.includes('南') || v === '+z' || v === 's' || v === 'south') return 's';
  if (v.includes('東') || v === '+x' || v === 'e' || v === 'east') return 'e';
  if (v.includes('西') || v === '-x' || v === 'w' || v === 'west') return 'w';
  return 's';
}

export function normalizeArchetype(val, appearance = '') {
  const explicit = String(val || '').trim().toLowerCase();
  const matchToken = (text, allowHuman = false) => {
    if (text.includes('cyclist') || text.includes('單車騎士') || text.includes('騎腳踏車') || text.includes('腳踏車')) return 'cyclist';
    if (text.includes('cow') || text.includes('dairy') || text.includes('乳牛') || text.includes('奶牛') || /牛(?!仔)/.test(text)) return 'cow';
    if (text.includes('horse') || text.includes('pony') || text.includes('駿馬') || text.includes('小馬') || /馬(?!尾)/.test(text)) return 'horse';
    if (text.includes('pig') || text.includes('piggy') || text.includes('小豬') || text.includes('豬')) return 'pig';
    if (text.includes('panda') || text.includes('熊貓') || text.includes('貓熊')) return 'panda';
    if (text.includes('cat') || text.includes('貓')) return 'cat';
    if (text.includes('dog') || text.includes('狗') || text.includes('犬')) return 'dog';
    if (text.includes('robot') || text.includes('機器人')) return 'robot';
    if (text.includes('plush') || text.includes('熊') || text.includes('玩偶')) return 'plush';
    if (allowHuman && (text === 'human' || text.includes('人') || text === 'npc')) return 'human';
    return null;
  };
  if (explicit) {
    return matchToken(explicit, true) || 'human';
  }
  return matchToken(String(appearance || '').toLowerCase(), false) || 'human';
}

export function normalizeGender(val, appearance = '') {
  const v = String(val || '').trim().toLowerCase();
  if (v === 'f' || v.includes('female') || v.includes('girl') || v.includes('女')) return 'female';
  if (v === 'm' || v.includes('male') || v.includes('boy') || v.includes('男')) return 'male';
  const desc = String(appearance || '').toLowerCase();
  if (/女孩|女生|少女|阿姨|姐姐|小姐|婆婆|奶奶|洋裝|(?<!圍)裙|雙馬尾|丸子頭|包包頭|包頭/.test(desc)) return 'female';
  if (/男孩|男生|少年|大叔|伯伯|先生|爺爺|西裝|領帶|鬍子/.test(desc)) return 'male';
  return 'neutral';
}

export function normalizeAnimation(val, fallback = 'none') {
  const v = String(val || '').trim().toLowerCase();
  if (!v) return fallback;
  if (v === 'none' || v === 'static' || v === 'no' || v.includes('無') || v.includes('沒動作') || v.includes('靜止')) {
    return 'none';
  }
  if (v.includes('cheer') || v.includes('歡呼') || v.includes('舉手')) return 'cheer';
  if (v.includes('wave') || v.includes('揮手') || v.includes('招手')) return 'wave';
  if (v.includes('nod') || v.includes('點頭')) return 'nod';
  if (v.includes('bounce') || v.includes('跳') || v.includes('彈跳')) return 'bounce';
  if (v.includes('look') || v.includes('張望') || v.includes('環顧')) return 'look';
  if (v.includes('ride') || v.includes('cycle') || v.includes('騎車') || v.includes('騎腳踏車')) return 'ride';
  if (v === 'idle' || v.includes('待機') || v.includes('呼吸')) return 'idle';
  return fallback;
}

export function parseQuestIdList(val) {
  if (Array.isArray(val)) {
    return [...new Set(val.map((s) => String(s || '').trim()).filter(Boolean))];
  }
  if (typeof val === 'string' && val.trim()) {
    return [
      ...new Set(
        val
          .split(/[;,，|、\s]+/)
          .map((s) => s.trim())
          .filter(Boolean)
      ),
    ];
  }
  return [];
}

const HEADER_ALIASES = {
  id: ['id', 'npcid', '代號', '編號'],
  name: ['name', '名字', '名稱', '姓名', 'npc名稱', 'npc名字', '稱呼'],
  gender: ['gender', '性別', 'sex'],
  lat: ['lat', 'latitude', '緯度', 'gps緯度', '真實緯度'],
  lon: ['lon', 'lng', 'longitude', '經度', 'gps經度', '真實經度'],
  latlon: ['latlon', 'gps', '真實座標', '真實世界座標', '經緯度', 'gps座標'],
  x: ['x', 'posx', 'coordx', '世界x', 'x座標', 'x位置'],
  z: ['z', 'posz', 'coordz', '世界z', 'z座標', 'z位置'],
  coords: ['coords', 'coord', 'position', 'pos', '位置', '座標', '世界位置', '世界座標'],
  facing: ['facing', '面向', '朝向', '方向', '預設面向'],
  greeting: ['greeting', 'speech', 'dialog', 'dialogue', 'text', 'interaction', '說話', '預設說的話', '預設台詞', '台詞', '對話', '開場白'],
  archetype: ['archetype', 'type', 'species', 'kind', '種類', '物種', '類型', '種族'],
  appearance: ['appearance', 'description', 'desc', 'look', '外觀', '外表', '外觀描述', '外表描述', '造型', '造型描述'],
  animation: ['animation', 'anim', '動作', '待機動作', '預設動作'],
  district: ['district', 'zone', 'area', '行政區', '區域', '分區'],
  appearAfterQuests: [
    'appearafterquests',
    'appearafterquest',
    'requiredquests',
    'prereqquests',
    '出現前置任務',
    '前置任務',
    '出現任務',
    '解鎖任務',
  ],
  appearOnQuestActive: [
    'appearonquestactive',
    'appearafteracceptquests',
    'appearafteracceptquest',
    '接取後出現任務',
    '接取出現任務',
    '接取任務後出現',
  ],
};

function resolveRowField(row, canonicalKey) {
  const aliases = HEADER_ALIASES[canonicalKey] || [];
  const entries = Object.entries(row || {});
  for (const [rawKey, val] of entries) {
    const norm = String(rawKey || '')
      .trim()
      .toLowerCase()
      .replace(/[\s_\-()（）]+/g, '');
    if (aliases.includes(norm)) {
      return val;
    }
  }
  return undefined;
}

function parseCoordsPair(rawX, rawZ, rawCoords) {
  const nx = Number(rawX);
  const nz = Number(rawZ);
  if (rawX !== undefined && rawX !== '' && rawZ !== undefined && rawZ !== '' && Number.isFinite(nx) && Number.isFinite(nz)) {
    return [nx, nz];
  }
  if (rawCoords !== undefined && rawCoords !== null && String(rawCoords).trim()) {
    const nums = String(rawCoords)
      .replace(/[\[\]()（）]/g, '')
      .split(/[,，\s/]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n));
    if (nums.length >= 2) return [nums[0], nums[1]];
  }
  return [0, 0];
}

function parseLatLonPair(rawLat, rawLon, rawLatLon) {
  const nLat = Number(rawLat);
  const nLon = Number(rawLon);
  if (rawLat !== undefined && rawLat !== '' && rawLon !== undefined && rawLon !== '' && Number.isFinite(nLat) && Number.isFinite(nLon)) {
    return [nLat, nLon];
  }
  if (rawLatLon !== undefined && rawLatLon !== null && String(rawLatLon).trim()) {
    const nums = String(rawLatLon)
      .replace(/[\[\]()（）]/g, '')
      .split(/[,，\s/]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n));
    if (nums.length >= 2) return [nums[0], nums[1]];
  }
  return null;
}

/**
 * 將試算表列物件正規化為統一 NPC 匯入結構（優先解析真實世界經緯度 lat/lon 並投影為遊戲世界座標）
 */
export function normalizeNpcRows(rawRows, { defaultDistrict = '' } = {}) {
  if (!Array.isArray(rawRows)) return [];
  const out = [];

  rawRows.forEach((row, idx) => {
    if (!row || typeof row !== 'object') return;
    const name = String(resolveRowField(row, 'name') || '').trim();
    const appearance = String(resolveRowField(row, 'appearance') || '').trim();
    const greeting = String(resolveRowField(row, 'greeting') || '').trim();
    if (!name && !appearance && !greeting) return;

    const finalName = name || `居民-${idx + 1}`;
    let latlon = parseLatLonPair(
      resolveRowField(row, 'lat'),
      resolveRowField(row, 'lon'),
      resolveRowField(row, 'latlon')
    );
    let coords;
    if (latlon) {
      coords = projectLatLonToWorld(latlon[0], latlon[1]);
    } else {
      const parsedPair = parseCoordsPair(
        resolveRowField(row, 'x'),
        resolveRowField(row, 'z'),
        resolveRowField(row, 'coords')
      );
      if (isTaiwanLatLonPair(parsedPair[0], parsedPair[1])) {
        latlon = [parsedPair[0], parsedPair[1]];
        coords = projectLatLonToWorld(parsedPair[0], parsedPair[1]);
      } else {
        coords = parsedPair;
      }
    }
    const facing = normalizeFacing(resolveRowField(row, 'facing'));
    const archetype = normalizeArchetype(resolveRowField(row, 'archetype'), appearance);
    const gender = normalizeGender(resolveRowField(row, 'gender'), appearance);
    const rawDistrict = String(resolveRowField(row, 'district') || defaultDistrict || '')
      .trim()
      .toLowerCase();
    const district = rawDistrict || inferDistrictFromCoords(coords[0], coords[1]);
    const id = String(resolveRowField(row, 'id') || '').trim() || null;
    const animation = normalizeAnimation(resolveRowField(row, 'animation'), 'none');
    const appearAfterQuests = parseQuestIdList(resolveRowField(row, 'appearAfterQuests'));
    const appearOnQuestActive = parseQuestIdList(resolveRowField(row, 'appearOnQuestActive'));

    out.push({
      id,
      name: finalName,
      district,
      ...(latlon ? { latlon } : {}),
      coords,
      facing,
      archetype,
      gender,
      greeting: greeting || `嗨！我是${finalName}，很高興在這裡遇見你！`,
      appearance,
      animation,
      ...(appearAfterQuests.length > 0 ? { appearAfterQuests } : {}),
      ...(appearOnQuestActive.length > 0 ? { appearOnQuestActive } : {}),
    });
  });

  return out;
}

function findColorInClause(clause) {
  const lower = clause.toLowerCase();
  let best = null;
  for (const [kw, hex] of COLOR_LEXICON) {
    const idx = lower.indexOf(kw);
    if (idx === -1) continue;
    if (!best || idx < best.idx || (idx === best.idx && kw.length > best.kw.length)) {
      best = { kw, hex, idx };
    }
  }
  return best ? { kw: best.kw, hex: best.hex } : null;
}

const NEGATED_ACCESSORY_RE =
  /(?:不|沒|沒有|無)(?:戴|配戴|佩帶|穿戴|背|揹|拿|留|蓄|抽|有)?(?:著|了)?\s*(?:鴨舌帽|漁夫帽|草帽|毛帽|貝雷帽|畫家帽|運動帽|帽子?|太陽眼鏡|墨鏡|老花鏡|圓框鏡|眼鏡|八字鬍|落腮鬍|鬍子|圍巾|領巾|絲巾|圍裙|後背包|斜背包|側背包|測背包|書包|背包|包包|托特包|公事包|耳機|頭花|領帶|領結|蝴蝶結|香菸|香煙|菸)/gi;
const HOODIE_COMPOUND_RE = /(?:帽\s*t|連帽(?:外套|上衣|衛衣|衣)?)/gi;
const NON_BAG_COMPOUND_RE =
  /(?:水煎包|麵包|小籠包|肉包|湯包|刈包|雙?包包頭|高包頭|低包頭|丸子包頭|包子頭?|荷包)/gi;

function stripAccessoryFalsePositives(text) {
  return String(text || '')
    .replace(NEGATED_ACCESSORY_RE, ' ')
    .replace(HOODIE_COMPOUND_RE, ' ')
    .replace(NON_BAG_COMPOUND_RE, ' ');
}

/**
 * 依據外表文字描述動態解析出配色、髮型、服裝款式、體型比例、配件與待機動作
 */
export function parseAppearanceDescription(
  description = '',
  { archetype = 'human', gender = 'neutral', name = '', explicit = {}, seedOffset = 0 } = {}
) {
  const desc = String(description || '').trim();
  const lower = desc.toLowerCase();
  const accText = stripAccessoryFalsePositives(lower);
  const rng = createRng(`${name}|${desc}|${archetype}|${gender}|${seedOffset}`);

  // 先判定動物毛色預設組合（獨立保存，避免蓋過後續句中的配件點綴色）
  const animalColors = {};
  let coatSpecified = Boolean(explicit.colors?.top);
  let coatPattern = null;

  if (archetype === 'cat') {
    if (/三花/.test(desc)) {
      animalColors.top = '#f5efe4';
      animalColors.accent = '#d96b38';
      coatSpecified = true;
      coatPattern = 'calico';
    } else if (/賓士|黑白/.test(desc)) {
      animalColors.top = '#2c3040';
      animalColors.accent = '#f7f5ef';
      coatSpecified = true;
      coatPattern = 'tuxedo';
    } else if (/虎斑/.test(desc)) {
      animalColors.top = '#d98c44';
      animalColors.accent = '#fff4df';
      coatSpecified = true;
      coatPattern = 'tabby';
    } else if (/橘貓|橘色|橘子/.test(desc)) {
      animalColors.top = '#e89d54';
      animalColors.accent = '#fff5e1';
      coatSpecified = true;
      coatPattern = 'solid';
    } else if (/黑貓|黑色的貓|漆黑|黑毛/.test(desc)) {
      animalColors.top = '#262938';
      animalColors.accent = '#f0c94a';
      coatSpecified = true;
      coatPattern = 'solid';
    } else if (/白貓|白色的貓|純白|白毛/.test(desc)) {
      animalColors.top = '#f7f5ef';
      animalColors.accent = '#f49797';
      coatSpecified = true;
      coatPattern = 'solid';
    } else if (/灰貓|藍貓|銀漸層/.test(desc)) {
      animalColors.top = '#8d94a3';
      animalColors.accent = '#f2f4f8';
      coatSpecified = true;
      coatPattern = 'solid';
    } else if (/奶油|米黃|奶茶/.test(desc)) {
      animalColors.top = '#edd7b2';
      animalColors.accent = '#fff7e8';
      coatSpecified = true;
      coatPattern = 'solid';
    } else if (/棕貓|咖啡|暹羅|焦糖/.test(desc)) {
      animalColors.top = '#8c5e3c';
      animalColors.accent = '#f5e6d3';
      coatSpecified = true;
      coatPattern = 'solid';
    }
  } else if (archetype === 'dog') {
    // 明確色詞（如黑柴／白柴／黑色的狗）優先於一般品種色
    if (/(?<![白橘黃棕])黑柴/.test(desc)) {
      animalColors.top = '#2b3040';
      animalColors.accent = '#e8c391';
      coatSpecified = true;
      coatPattern = 'shiba';
    } else if (/(?<![橘紅赤棕黃黑])白柴/.test(desc)) {
      animalColors.top = '#f6f2e8';
      animalColors.accent = '#fffbf4';
      coatSpecified = true;
      coatPattern = 'shiba';
    } else if (/黑狗|黑色的狗|黑犬|漆黑|黑毛/.test(desc)) {
      animalColors.top = '#2a2e3d';
      animalColors.accent = '#c99b6b';
      coatSpecified = true;
      coatPattern = 'solid';
    } else if (/白狗|白色的狗|純白|薩摩耶|馬爾濟斯|比熊/.test(desc)) {
      animalColors.top = '#f7f5ef';
      animalColors.accent = '#f49797';
      coatSpecified = true;
      coatPattern = 'solid';
    } else if (/棕狗|咖啡|巧克力|焦糖/.test(desc)) {
      animalColors.top = '#8c5a36';
      animalColors.accent = '#f2dec4';
      coatSpecified = true;
      coatPattern = 'solid';
    } else if (/灰狗|銀灰|灰毛/.test(desc)) {
      animalColors.top = '#858d9c';
      animalColors.accent = '#eef1f6';
      coatSpecified = true;
      coatPattern = 'solid';
    } else if (/黃狗|金毛|黃金|拉布拉多/.test(desc)) {
      animalColors.top = '#e6c38d';
      animalColors.accent = '#fff7e6';
      coatSpecified = true;
      coatPattern = 'solid';
    } else if (/哈士奇/.test(desc)) {
      animalColors.top = '#5f6878';
      animalColors.accent = '#f7f8fa';
      coatSpecified = true;
      coatPattern = 'husky';
    } else if (/柯基/.test(desc)) {
      animalColors.top = '#d98a4e';
      animalColors.accent = '#fff9f0';
      coatSpecified = true;
      coatPattern = 'shiba';
    } else if (/柴犬|赤柴/.test(desc)) {
      animalColors.top = '#d88c44';
      animalColors.accent = '#fff4df';
      coatSpecified = true;
      coatPattern = 'shiba';
    }
  } else if (archetype === 'horse') {
    if (/白馬/.test(desc)) {
      animalColors.top = '#f2efe7';
      animalColors.hair = '#dfd8ca';
      coatSpecified = true;
      coatPattern = 'solid';
    } else if (/黑馬/.test(desc)) {
      animalColors.top = '#2c292b';
      animalColors.hair = '#1a181a';
      coatSpecified = true;
      coatPattern = 'solid';
    }
  }

  // 分句拆解提取顏色對應部位
  const clauses = desc
    .split(/[，,、；;。！!？?\n]+|(?=[穿戴背拿配搭])|(?:與|和|並|及|加上)/)
    .map((s) => s.trim())
    .filter(Boolean);

  const parsedColors = {
    ...(animalColors.top ? { top: animalColors.top } : {}),
    ...(animalColors.hair ? { hair: animalColors.hair } : {}),
  };

  for (const clause of clauses) {
    const colorHit = findColorInClause(clause);
    if (!colorHit) continue;

    if (/白皙|白皮膚/.test(clause)) {
      parsedColors.skin = '#fde5d2';
      continue;
    }
    if (/小麥|健康膚|古銅|黝黑/.test(clause)) {
      parsedColors.skin = /黝黑|深膚/.test(clause) ? '#b87d56' : '#dfa97d';
      continue;
    }

    if (/頭?髮|馬尾|瀏海|雙?包包頭?|包子頭|包頭|丸子頭|盤髮|髻|鮑伯|刺蝟頭|鬃毛|hair/i.test(clause) && !parsedColors.hair) {
      parsedColors.hair = colorHit.hex;
      continue;
    }

    const sanitizedClause = stripAccessoryFalsePositives(clause);
    if (
      /圍裙|圍巾|領巾|絲巾|帽|領結|領帶|(?:後|斜|側|測|肩|手提|托特|公事|書)包|包包|背包|花|耳機|蝴蝶結|項圈|scarf|hat|apron|bag/i.test(
        sanitizedClause
      ) &&
      !parsedColors.accent
    ) {
      parsedColors.accent = colorHit.hex;
      continue;
    }
    if (/褲|(?<!圍)裙|jeans|pants|skirt/i.test(clause) && !/洋裝|連身裙|連身衣/.test(clause) && !parsedColors.bottom) {
      parsedColors.bottom = colorHit.hex;
      continue;
    }
    if (/(?:運動鞋|皮鞋|拖鞋|布鞋|球鞋|靴子?|鞋|shoes?)/i.test(clause) && !parsedColors.shoes) {
      parsedColors.shoes = colorHit.hex;
      continue;
    }
    if (
      /帽\s*t|連帽|polo衫?|t\s*-?\s*shirt|睡衣|制服|校服|衣|衫|外套|毛衣|洋裝|連身裙|連身衣|風衣|大衣|衛衣|西裝|背心|毛色|皮毛|毛|coat|jacket|shirt|dress|fur/i.test(
        clause
      ) &&
      !parsedColors.top
    ) {
      parsedColors.top = colorHit.hex;
      if (archetype !== 'human' && archetype !== 'cyclist') {
        coatSpecified = true;
        if (!coatPattern) coatPattern = 'solid';
      }
      continue;
    }
    if (!parsedColors.top) {
      parsedColors.top = colorHit.hex;
      if (archetype !== 'human' && archetype !== 'cyclist') {
        coatSpecified = true;
        if (!coatPattern) coatPattern = 'solid';
      }
    }
  }

  if (animalColors.accent && !parsedColors.accent) {
    parsedColors.accent = animalColors.accent;
  }
  const mergedColors = parsedColors;

  if (/白皙|膚白/.test(desc) && !mergedColors.skin) mergedColors.skin = '#fde5d2';
  if (/小麥膚|小麥色|古銅|曬黑/.test(desc) && !mergedColors.skin) mergedColors.skin = '#dfa97d';

  // 髮型解析（光頭優先於其他關鍵字；雙包包頭優先於單包包頭）
  let hairStyle = explicit.hairStyle || '';
  if (!hairStyle) {
    if (/光頭|禿頭|光亮|和尚頭|光溜溜|平頭|\bbald\b/.test(lower)) hairStyle = 'bald';
    else if (/雙馬尾|双马尾|twintails?/.test(lower)) hairStyle = 'twintails';
    else if (/雙包包頭|雙包頭|雙丸子頭|雙髻|春麗頭|哪吒頭|double[_ -]?bun/.test(lower)) {
      hairStyle = 'double_bun';
    } else if (/包包頭|丸子頭|包子頭|高包頭|低包頭|包頭|高盤髮|盤髮|髻|\bbun\b/.test(lower)) {
      hairStyle = 'bun';
    } else if (/馬尾|马尾|ponytail/.test(lower)) hairStyle = 'ponytail';
    else if (/鮑伯|齊肩|短鮑伯|梨花頭|bob/.test(lower)) hairStyle = 'bob';
    else if (/刺蝟頭|抓髮|spiky/.test(lower)) hairStyle = 'spiky';
    else if (/長頭?髮|很長的頭?髮|留長頭?髮|長直髮|長捲髮|長波浪|中長髮|披肩頭?髮|過肩頭?髮|及腰|長辮|long\s*hair/.test(lower)) {
      hairStyle = 'long';
    } else if (/捲髮|自然捲|爆炸頭|大波浪|curly/.test(lower)) hairStyle = 'curly';
    else if (/短頭?髮|剪短髮|寸頭|俐落短髮|short\s*hair/.test(lower)) hairStyle = 'short';
  }

  // 服裝輪廓
  let outfitStyle = explicit.outfitStyle || 'default';
  if (outfitStyle === 'default') {
    const outfitText = lower.replace(/圍裙/g, '');
    if (/背心|吊嘎|tank|vest/.test(outfitText)) outfitStyle = 'vest';
    else if (/制服|校服|uniform/.test(outfitText)) outfitStyle = 'uniform';
    else if (/西裝|suit/.test(outfitText)) outfitStyle = 'suit';
    else if (/洋裝|連身裙|連身衣|禮服|dress/.test(outfitText)) outfitStyle = 'dress';
    else if (/風衣|大衣|長外套|長袍|coat/.test(outfitText)) outfitStyle = 'coat';
    else if (/短裙|長裙|百褶裙|裙子|裙|skirt/.test(outfitText)) outfitStyle = 'skirt';
    else if (/運動外套|運動服|運動裝|sport/.test(outfitText)) outfitStyle = 'sport';
    else if (/長褲|短褲|牛仔褲|西裝褲|褲|pants|jeans/.test(outfitText)) outfitStyle = 'pants';
  }

  // 體型縮放
  let bodyScale = explicit.bodyScale || { x: 1, y: 1, z: 1 };
  if (!explicit.bodyScale) {
    if (/小朋友|小孩|幼童|矮小|嬌小|迷你|小隻|child|tiny/.test(lower)) {
      bodyScale = { x: 0.85, y: 0.78, z: 0.85 };
    } else if (/高大|高挑|修長|tall/.test(lower)) {
      bodyScale = { x: 1, y: 1.12, z: 1 };
    } else if (/微胖|圓潤|胖胖|圓滾滾|壯碩|魁梧|chubby|big/.test(lower)) {
      bodyScale = { x: 1.18, y: 1, z: 1.16 };
    } else if (/纖瘦|苗條|瘦長|slim/.test(lower)) {
      bodyScale = { x: 0.88, y: 1, z: 0.9 };
    }
  }

  // 配件解析（以去除否定句與「帽T/水煎包」等複合詞後的 accText 判定）
  const accSet = new Set(Array.isArray(explicit.accessories) ? explicit.accessories : []);
  if (!Array.isArray(explicit.accessories)) {
    if (/墨鏡|太陽眼鏡|sunglass/.test(accText)) accSet.add('sunglasses');
    else if (/眼鏡|老花鏡|圓框鏡|glass/.test(accText)) accSet.add('glasses');

    if (/貝雷帽|畫家帽|beret/.test(accText)) accSet.add('beret');
    else if (/毛帽|針織帽|beanie/.test(accText)) accSet.add('beanie');
    else if (/運動帽|鴨舌帽|草帽|漁夫帽|帽子?|hat|cap/.test(accText)) accSet.add('hat');

    if (/圍巾|領巾|絲巾|scarf/.test(accText)) accSet.add('scarf');
    if (/圍裙|apron/.test(accText)) accSet.add('apron');
    if (/後背包|書包|雙肩包|(?<![斜側測肩])背包|backpack/.test(accText)) accSet.add('backpack');
    else if (/斜背包|側背包|測背包|肩背包|手提包|托特包|公事包|包包|\bbag\b/.test(accText)) accSet.add('bag');
    if (/咖啡|手搖杯|奶茶|茶杯|杯子|cup/.test(accText)) accSet.add('cup');
    if (/領結|蝴蝶結|bowtie/.test(accText)) accSet.add('bowtie');
    else if (/領帶|tie/.test(accText)) accSet.add('tie');
    if (/鬍|八字鬍|落腮鬍|mustache|beard/.test(accText)) accSet.add('mustache');
    if (/耳機|頭戴式耳機|headphone/.test(accText)) accSet.add('headphones');
    if (/花朵|小花|別花|髮花|flower/.test(accText)) accSet.add('flower');
    if (/香菸|抽菸|香煙|菸|cigarette/.test(accText)) accSet.add('cigarette');
    if (/腳踏車|單車|自行車|騎車|bicycle|bike/.test(accText)) accSet.add('bicycle');
  }

  // 動作解析（批次匯入未明確指定時預設為沒動作 'none'）
  const animation = explicit.animation ? normalizeAnimation(explicit.animation, 'none') : 'none';

  // 補齊未指定的隨機顏色（由種子固定，重複匯入維持一致）
  const isHuman = archetype === 'human' || archetype === 'cyclist';
  const effectiveGender =
    gender === 'female' ? 'female' : gender === 'male' ? 'male' : rng() < 0.5 ? 'female' : 'male';

  let colors;
  if (isHuman) {
    const pal = effectiveGender === 'female' ? FEMALE_DEFAULTS : MALE_DEFAULTS;
    if (!hairStyle) {
      hairStyle = pickSeeded(pal.hairStyles, rng);
    }
    const resolvedShoes = explicit.colors?.shoes || mergedColors.shoes;
    colors = {
      skin: explicit.colors?.skin || mergedColors.skin || pickSeeded(pal.skins, rng),
      hair: explicit.colors?.hair || mergedColors.hair || pickSeeded(pal.hairs, rng),
      top: explicit.colors?.top || mergedColors.top || pickSeeded(pal.tops, rng),
      bottom: explicit.colors?.bottom || mergedColors.bottom || pickSeeded(pal.bottoms, rng),
      accent: explicit.colors?.accent || mergedColors.accent || pickSeeded(pal.accents, rng),
      ...(resolvedShoes ? { shoes: resolvedShoes } : {}),
    };
  } else {
    const pal = ANIMAL_DEFAULTS[archetype] || ANIMAL_DEFAULTS.plush;
    colors = {
      top: explicit.colors?.top || mergedColors.top || pickSeeded(pal.tops, rng),
      accent: explicit.colors?.accent || mergedColors.accent || pickSeeded(pal.accents, rng),
      hair: explicit.colors?.hair || mergedColors.hair || pickSeeded(pal.hairs, rng),
    };
  }

  const accessories = [...accSet];
  const summaryTags = [];
  if (isHuman && hairStyle) {
    const hairLabelMap = {
      short: '短髮',
      spiky: '刺蝟頭',
      parted: '旁分短髮',
      long: '長髮',
      bob: '鮑伯頭',
      ponytail: '馬尾',
      twintails: '雙馬尾',
      bun: '包包頭',
      double_bun: '雙包包頭',
      curly: '捲髮',
      bald: '光頭',
    };
    summaryTags.push(hairLabelMap[hairStyle] || hairStyle);
  }
  if (outfitStyle !== 'default') {
    const outfitMap = {
      vest: '背心',
      uniform: '制服',
      suit: '西裝',
      dress: '洋裝',
      skirt: '裙裝',
      coat: '長外套',
      sport: '運動裝',
      pants: '褲裝',
    };
    summaryTags.push(outfitMap[outfitStyle] || outfitStyle);
  }
  if (bodyScale.y > 1.05) summaryTags.push('高挑體型');
  else if (bodyScale.y < 0.9) summaryTags.push('嬌小體型');
  else if (bodyScale.x > 1.08) summaryTags.push('圓潤體型');

  const accLabelMap = {
    hat: '帽子',
    beret: '貝雷帽',
    beanie: '毛帽',
    glasses: '眼鏡',
    sunglasses: '墨鏡',
    scarf: '圍巾',
    apron: '圍裙',
    bag: '斜背包',
    backpack: '後背包',
    cup: '咖啡杯',
    bowtie: '領結',
    tie: '領帶',
    mustache: '鬍子',
    headphones: '耳機',
    flower: '頭花',
    cigarette: '香菸',
    bicycle: '腳踏車',
  };
  for (const a of accessories) {
    summaryTags.push(accLabelMap[a] || a);
  }

  return {
    archetype,
    gender: isHuman ? effectiveGender : gender,
    ...(isHuman ? { hairStyle, outfitStyle } : { coatSpecified, coatPattern }),
    bodyScale,
    colors,
    accessories,
    animation,
    summaryTags,
  };
}

export const TEMPLATE_CSV_CONTENT = `\uFEFF名字,性別,緯度,經度,面向,預設說的話,種類,外表描述,動作,行政區,出現前置任務
晨跑阿明,男,25.039621,121.535158,s,早安！今天民輝公園的空氣真清新！,human,高大短髮男生，穿深藍運動外套與灰長褲，戴鴨舌帽與耳機,wave,daan,
畫家小芸,女,25.039507,121.534920,e,我正在寫生公園裡的百年涼亭呢！,human,長馬尾女生，穿米白上衣與墨綠長裙，戴紅色貝雷帽和眼鏡，背斜背包,,daan,
咖啡店長阿凱,男,25.039473,121.534885,n,剛煮好手沖拿鐵，要來一杯嗎？,human,微胖短髮男子，有八字鬍，穿淺棕襯衫、深灰長褲與圍裙，拿著咖啡杯,,daan,
學生小晴,女,25.039491,121.535193,w,下課後最喜歡來民輝公園吹風了！,human,嬌小雙馬尾女生，穿天藍洋裝與黃色領結，背著後背包,cheer,daan,
單車小葉,男,25.039455,121.535113,e,剛騎完腳踏車繞大安區一圈呢！,cyclist,穿米黃上衣與深藍長褲的年輕單車騎士，背著後背包,ride,daan,
柴犬・豆豆,男,25.039644,121.534955,e,汪汪！一起在公園草地跑兩圈吧！,dog,活潑橘白柴犬，戴藍色帽子,,daan,
`;
