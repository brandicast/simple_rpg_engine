/**
 * 掃描 photos-inbox/models/<folder>/ 與 photos-inbox/npcs/<district>/<folder>/ 裡的 info.json（相容 info.txt）與照片，
 * 自動同步產生／更新 3D 物件、分區 NPC（照片＋純文字建模）與多樓層室內房間：
 * npm run sync-inbox [-- --force]
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseInfoJsonList, parseInfoText } from './lib/parse-info.mjs';
import { resolveGamePack } from './lib/game-pack-config.mjs';

const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const packFlag = args.find((a) => a.startsWith('--pack='))?.slice('--pack='.length) || null;
const activePack = resolveGamePack({ env: process.env, pack: packFlag });
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packRoot = activePack.rootDir;
const modelsInboxDir = activePack.modelsInboxDir;
const npcsInboxDir = activePack.npcsInboxDir;
const syncCachePath = activePack.syncCachePath;
const CACHE_SCHEMA_VERSION = 'v11';
const objectsDir = activePack.objectsDir;
const npcsDir = activePack.npcsDir;
const taipeiPath = path.join(root, 'src/world/scene/data/taipei-layout.json');
const zonesDataDir = path.join(root, 'src/world/scene/data/zones');

function loadAllZoneBuildings() {
  const all = [];
  const seenIds = new Set();
  if (fs.existsSync(zonesDataDir)) {
    for (const f of fs.readdirSync(zonesDataDir).filter((n) => n.endsWith('.json'))) {
      const z = JSON.parse(fs.readFileSync(path.join(zonesDataDir, f), 'utf8'));
      for (const b of z.buildings || []) {
        if (!seenIds.has(b.id)) {
          seenIds.add(b.id);
          all.push(b);
        }
      }
    }
  }
  if (all.length === 0 && fs.existsSync(taipeiPath)) {
    const legacy = JSON.parse(fs.readFileSync(taipeiPath, 'utf8'));
    for (const b of legacy.buildings || []) all.push(b);
  }
  return all;
}

const taipeiLegacy = fs.existsSync(taipeiPath) ? JSON.parse(fs.readFileSync(taipeiPath, 'utf8')) : null;
const allZoneBuildings = loadAllZoneBuildings();
const ORIGIN = taipeiLegacy?.origin || { lat: 25.039563, lon: 121.535034 };
const METERS_PER_LAT = 111320;
const METERS_PER_LON = 111320 * Math.cos((ORIGIN.lat * Math.PI) / 180);
const round2 = (n) => Math.round(n * 100) / 100;

function projectLatLon(lat, lon) {
  return [
    round2((lon - ORIGIN.lon) * METERS_PER_LON),
    round2(-(lat - ORIGIN.lat) * METERS_PER_LAT),
  ];
}

async function geocodeAddress(address) {
  const q = /台北|臺北|台灣|臺灣/.test(address) ? address : `臺北市 ${address}`;
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`;
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(8000),
      headers: { 'User-Agent': 'simple_rpg_engine/0.1 (local dev prototype)' },
    });
    if (!res.ok) return null;
    const arr = await res.json();
    if (!Array.isArray(arr) || arr.length === 0) return null;
    const lat = Number(arr[0].lat);
    const lon = Number(arr[0].lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
    return projectLatLon(lat, lon);
  } catch {
    return null;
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

function buildingCenterAndSize(b) {
  const [x0, x1, z0, z1] = b.bbox;
  return {
    cx: round2((x0 + x1) / 2),
    cz: round2((z0 + z1) / 2),
    w: round2(Math.max(6, Math.min(30, x1 - x0))),
    d: round2(Math.max(6, Math.min(30, z1 - z0))),
  };
}

function matchOsmBuilding(x, z, osmId = null) {
  if (!allZoneBuildings.length) return null;
  if (osmId) {
    const exact = allZoneBuildings.find((b) => b.id === osmId);
    if (exact) return exact;
  }
  for (const b of allZoneBuildings) {
    const [x0, x1, z0, z1] = b.bbox;
    if (x >= x0 - 1 && x <= x1 + 1 && z >= z0 - 1 && z <= z1 + 1 && pointInPoly(x, z, b.polygon)) {
      return b;
    }
  }
  let best = null;
  let bestDist = 20;
  for (const b of allZoneBuildings) {
    const [x0, x1, z0, z1] = b.bbox;
    const d = Math.hypot(x - (x0 + x1) / 2, z - (z0 + z1) / 2);
    if (d < bestDist) {
      bestDist = d;
      best = b;
    }
  }
  return best;
}

function makeObjectId(specId, folderName, prefix = 'model') {
  const candidate = (specId || folderName)
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (/^[a-z0-9]+(-[a-z0-9]+)*$/.test(candidate)) return candidate;
  const hash = crypto.createHash('sha1').update(folderName).digest('hex').slice(0, 6);
  return `${prefix}-${hash}`;
}

function defaultSizeFor(category, floors = 1) {
  if (category === 'prop') return [1.6, 1.2, 1.4];
  if (category === 'npc') return [1.0, 1.0, 1.5];
  if (category === 'landmark') return [5, 5, 6];
  return [12, 10, round2(Math.max(4.5, floors * 3.1))];
}

function defaultColorFor(category) {
  if (category === 'prop') return '#a57a4f';
  if (category === 'npc') return '#2fc4ae';
  if (category === 'landmark') return '#dcdcd6';
  return '#ece6d8';
}

function facingVectors(facing) {
  switch (String(facing || 's').toLowerCase()) {
    case 'n':
    case '-z':
      return { dx: 0, dz: -1, yaw: Math.PI };
    case 'e':
    case '+x':
      return { dx: 1, dz: 0, yaw: Math.PI / 2 };
    case 'w':
    case '-x':
      return { dx: -1, dz: 0, yaw: -Math.PI / 2 };
    case 's':
    case '+z':
    default:
      return { dx: 0, dz: 1, yaw: 0 };
  }
}

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

function collectImagesRecursive(dir, prefix = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const nextPrefix = prefix ? `${prefix}-${entry.name}` : entry.name;
      results.push(...collectImagesRecursive(path.join(dir, entry.name), nextPrefix));
    } else if (IMAGE_EXTS.has(path.extname(entry.name).toLowerCase())) {
      const destName = prefix ? `${prefix}-${entry.name}` : entry.name;
      results.push({ src: path.join(dir, entry.name), destName, relPrefix: prefix });
    }
  }
  return results;
}

function detectInteriorFloorPhotos(srcDir) {
  const interiorDir = path.join(srcDir, 'interior');
  const floorPhotos = {};
  if (!fs.existsSync(interiorDir)) return floorPhotos;
  for (const entry of fs.readdirSync(interiorDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const m = entry.name.trim().toUpperCase().match(/^(\d+F|RF|\d+)$/);
    if (!m) continue;
    const rawKey = m[1].replace(/F$/i, '');
    const key = rawKey === 'RF' ? 'RF' : String(Number(rawKey));
    const imgs = collectImagesRecursive(path.join(interiorDir, entry.name));
    if (imgs.length > 0) floorPhotos[key] = imgs.map((i) => i.destName);
  }
  return floorPhotos;
}

function isGeneratedFile(filePath) {
  if (!fs.existsSync(filePath)) return true;
  return fs.readFileSync(filePath, 'utf8').startsWith('// @generated-by-sync-inbox');
}

function mergeTextWithNotes(primary, notes) {
  const p = (primary || '').trim();
  const n = (notes || '').trim();
  if (!n) return p;
  if (!p) return n;
  if (p.includes(n)) return p;
  if (/https?:\/\//i.test(n)) return `${p}\n${n}`;
  return p;
}

function findSpecFile(dir) {
  return ['info.json', 'spec.json', 'info.txt', 'spec.txt']
    .map((f) => path.join(dir, f))
    .find((p) => fs.existsSync(p));
}

function readSubFolders(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('_') && !d.name.startsWith('.'));
}

const sources = [];

for (const d of readSubFolders(modelsInboxDir)) {
  sources.push({ folder: d, srcDir: path.join(modelsInboxDir, d.name), isNpcInbox: false, districtHint: 'daan' });
}

// 支援 photos-inbox/npcs/<district>/<folder>/info.json 與一層 photos-inbox/npcs/<folder>/info.json（略過 batch 批次專用目錄）
for (const d of readSubFolders(npcsInboxDir)) {
  if (d.name.toLowerCase() === 'batch') continue;
  const level1Dir = path.join(npcsInboxDir, d.name);
  if (findSpecFile(level1Dir)) {
    sources.push({ folder: d, srcDir: level1Dir, isNpcInbox: true, districtHint: 'daan' });
  } else {
    for (const sub of readSubFolders(level1Dir)) {
      sources.push({
        folder: sub,
        srcDir: path.join(level1Dir, sub.name),
        isNpcInbox: true,
        districtHint: d.name.toLowerCase(),
      });
    }
  }
}

function readSyncCache() {
  if (!fs.existsSync(syncCachePath)) return {};
  try {
    const parsed = JSON.parse(fs.readFileSync(syncCachePath, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeSyncCache(cache) {
  fs.mkdirSync(path.dirname(syncCachePath), { recursive: true });
  const tmpPath = `${syncCachePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(cache, null, 2), 'utf8');
  fs.renameSync(tmpPath, syncCachePath);
}

function isStrictSubpath(parentDir, targetPath) {
  const absParent = path.resolve(parentDir);
  const absTarget = path.resolve(targetPath);
  const rel = path.relative(absParent, absTarget);
  return Boolean(rel) && !rel.startsWith('..') && !path.isAbsolute(rel);
}

function collectDiskSyncInboxTargets() {
  const targets = new Set();
  if (fs.existsSync(objectsDir)) {
    for (const entry of fs.readdirSync(objectsDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const objDir = path.join(objectsDir, entry.name);
      const idxPath = path.join(objDir, 'index.js');
      if (
        fs.existsSync(idxPath) &&
        fs.readFileSync(idxPath, 'utf8').startsWith('// @generated-by-sync-inbox')
      ) {
        targets.add(path.relative(packRoot, objDir).replace(/\\/g, '/'));
      }
    }
  }
  if (fs.existsSync(npcsDir)) {
    for (const distEntry of fs.readdirSync(npcsDir, { withFileTypes: true })) {
      if (!distEntry.isDirectory()) continue;
      const distDir = path.join(npcsDir, distEntry.name);
      for (const npcEntry of fs.readdirSync(distDir, { withFileTypes: true })) {
        if (!npcEntry.isDirectory()) continue;
        const npcDir = path.join(distDir, npcEntry.name);
        const idxPath = path.join(npcDir, 'index.js');
        if (
          fs.existsSync(idxPath) &&
          fs.readFileSync(idxPath, 'utf8').startsWith('// @generated-by-sync-inbox')
        ) {
          targets.add(path.relative(packRoot, npcDir).replace(/\\/g, '/'));
        }
      }
    }
  }
  return targets;
}

function pruneEmptyDirIfInside(dirPath, rootBoundary) {
  if (!isStrictSubpath(rootBoundary, dirPath) || !fs.existsSync(dirPath)) return;
  try {
    if (fs.readdirSync(dirPath).length === 0) {
      fs.rmdirSync(dirPath);
    }
  } catch {
    // 忽略非空或無權限刪除的目錄
  }
}

function computeSourceFingerprint(srcDir, infoPath, imageFiles) {
  const hash = crypto.createHash('sha256');
  hash.update(CACHE_SCHEMA_VERSION);
  hash.update('\0spec:');
  hash.update(path.basename(infoPath));
  hash.update('\0');
  hash.update(fs.readFileSync(infoPath));

  const sortedImgs = [...imageFiles].sort((a, b) => a.destName.localeCompare(b.destName));
  for (const img of sortedImgs) {
    hash.update('\0img:');
    hash.update(path.relative(srcDir, img.src).replace(/\\/g, '/'));
    hash.update('\0');
    hash.update(fs.readFileSync(img.src));
  }
  return hash.digest('hex');
}

function isTargetOutputIntact(targetDir, category, enterable) {
  if (!fs.existsSync(path.join(targetDir, 'index.js'))) return false;
  if (!fs.existsSync(path.join(targetDir, 'README.md'))) return false;
  if (category !== 'npc' && enterable && !fs.existsSync(path.join(targetDir, 'interior.js'))) {
    return false;
  }
  return true;
}

if (sources.length === 0) {
  console.log('photos-inbox/models/ 與 npcs/ 目前沒有待同步的物件資料夾。');
}

const syncCache = readSyncCache();
const prevTargetDirs = new Set();
for (const entry of Object.values(syncCache)) {
  if (entry?.targetDir) prevTargetDirs.add(entry.targetDir);
  if (Array.isArray(entry?.items)) {
    for (const item of entry.items) {
      if (item?.targetDir) prevTargetDirs.add(item.targetDir);
    }
  }
}
const activeTargetDirs = new Set();
let cacheDirty = !fs.existsSync(syncCachePath);
let synced = 0;
let skipped = 0;
let removed = 0;

for (const { folder, srcDir, isNpcInbox, districtHint } of sources) {
  const infoPath = findSpecFile(srcDir);
  if (!infoPath) {
    console.warn(`[sync-inbox] 略過 ${folder.name}：缺少 info.json`);
    continue;
  }

  const rawText = fs.readFileSync(infoPath, 'utf8');
  const defaultCategory = isNpcInbox ? 'npc' : 'building';
  const rawSpecs = infoPath.endsWith('.json')
    ? parseInfoJsonList(rawText, { defaultCategory })
    : [parseInfoText(rawText)];

  if (rawSpecs.length === 0) {
    console.warn(`[sync-inbox] 略過 ${folder.name}：info.json 內無有效設定項目`);
    continue;
  }

  const resolvedItems = rawSpecs.map((spec, idx) => {
    if (isNpcInbox) spec.category = 'npc';
    const category = spec.category || 'building';
    const district = makeObjectId(spec.district || districtHint, 'daan', 'dist');
    const fallbackName = rawSpecs.length > 1 ? `${folder.name}-${idx + 1}` : folder.name;
    const id = makeObjectId(spec.id, fallbackName, category === 'npc' ? 'npc' : 'model');
    const name = spec.name || fallbackName;
    const targetDir = category === 'npc' ? path.join(npcsDir, district, id) : path.join(objectsDir, id);
    return {
      spec,
      category,
      district,
      id,
      name,
      targetDir,
      relTargetDir: path.relative(packRoot, targetDir).replace(/\\/g, '/'),
      enterable: Boolean(spec.enterable),
    };
  });

  const imageFiles = collectImagesRecursive(srcDir);
  const relSrcDir = path.relative(packRoot, srcDir).replace(/\\/g, '/');
  const fingerprint = computeSourceFingerprint(srcDir, infoPath, imageFiles);
  const prevEntry = syncCache[relSrcDir];

  const isMultiCacheHit =
    !FORCE &&
    prevEntry?.fingerprint === fingerprint &&
    Array.isArray(prevEntry?.items) &&
    prevEntry.items.length === resolvedItems.length &&
    prevEntry.items.every((cached, i) => {
      const curr = resolvedItems[i];
      return (
        cached.id === curr.id &&
        cached.targetDir === curr.relTargetDir &&
        isTargetOutputIntact(curr.targetDir, curr.category, curr.enterable)
      );
    });

  if (isMultiCacheHit) {
    for (const curr of resolvedItems) {
      activeTargetDirs.add(curr.relTargetDir);
    }
    skipped += resolvedItems.length;
    console.log(
      `[sync-inbox] 略過未變更：${folder.name}（${resolvedItems.length} 筆，info.json 與照片皆無變動）`
    );
    continue;
  }

  const cachedItemMeta = [];
  for (const { spec, category, district, id, name, targetDir, relTargetDir, enterable } of resolvedItems) {
    const mainColor = spec.color || defaultColorFor(category);

    let coords = spec.coords;
    let coordSource = 'info.json 直接指定座標';
    if (category === 'npc' && spec.roomId) {
      coords = spec.roomCoords || spec.coords || [0, 0];
      const fLabel = spec.floor === 'RF' ? 'RF 頂樓' : `${spec.floor || '1'}F`;
      coordSource = `室內 ${spec.roomId}・${fLabel} 局部座標`;
    } else if (!coords && spec.latlon) {
      coords = projectLatLon(spec.latlon[0], spec.latlon[1]);
      coordSource = `經緯度 (${spec.latlon[0]}, ${spec.latlon[1]})`;
    } else if (!coords && spec.address) {
      coords = await geocodeAddress(spec.address);
      coordSource = coords ? `地址查詢 (${spec.address})` : `地址查詢失敗，暫放預設點`;
    }
    if (!coords) {
      coords = category === 'npc' ? [2, 2] : [0, -24];
    }

    let [X, Z] = coords;
    let [w, d, h] = spec.size || defaultSizeFor(category, spec.floors);
    const replacesOsmIds = [];
    let matchedOsm = null;

    if (category !== 'npc' && (spec.osmId || (spec.snapOsm && (category === 'building' || spec.enterable)))) {
      matchedOsm = matchOsmBuilding(X, Z, spec.osmId);
      if (matchedOsm) {
        const info = buildingCenterAndSize(matchedOsm);
        X = info.cx;
        Z = info.cz;
        if (!spec.size) {
          w = info.w;
          d = info.d;
        }
        if (!spec.color && matchedOsm.category === 'school') spec.color = '#e6d2b5';
        else if (!spec.color && (matchedOsm.category === 'station' || matchedOsm.category === 'public')) spec.color = '#cf856b';
        replacesOsmIds.push(matchedOsm.id);
        coordSource += ` → 已貼齊 OSM 建物 #${matchedOsm.id} (${X}, ${Z})`;
      }
    }

    const effectiveFloors =
      spec.hasExplicitFloors
        ? spec.floors
        : category === 'building' && matchedOsm?.levels
          ? Math.max(1, Math.round(matchedOsm.levels))
          : spec.floors || 1;

    // 建築高度全面依實際樓層數（interior.floors 或 OSM 樓層）× 3.1m 自動調整
    if (category === 'building' && (spec.hasExplicitFloors || spec.enterable || !spec.size)) {
      h = round2(Math.max(4.5, effectiveFloors * 3.1));
    } else if (category === 'building' && effectiveFloors >= 2 && h < effectiveFloors * 2.6) {
      h = round2(effectiveFloors * 3.1);
    }

    const photosDir = path.join(targetDir, 'photos');
    fs.mkdirSync(photosDir, { recursive: true });
    if (!fs.existsSync(path.join(photosDir, '.gitkeep'))) {
      fs.writeFileSync(path.join(photosDir, '.gitkeep'), '', 'utf8');
    }

    for (const img of imageFiles) {
      fs.copyFileSync(img.src, path.join(photosDir, img.destName));
    }

    const floorPhotoMap = detectInteriorFloorPhotos(srcDir);
    const mergedFloorConfigs = { ...(spec.floorConfigs || {}) };
    for (const [fKey, fImgs] of Object.entries(floorPhotoMap)) {
      mergedFloorConfigs[fKey] = {
        ...(mergedFloorConfigs[fKey] || {}),
        hasPhotos: true,
        photoCount: fImgs.length,
      };
    }

    const indexPath = path.join(targetDir, 'index.js');
    const interiorPath = path.join(targetDir, 'interior.js');
    const canWriteIndex = FORCE || isGeneratedFile(indexPath);
    const canWriteInterior = FORCE || isGeneratedFile(interiorPath);
    const fv = facingVectors(spec.facing);

    if (category === 'npc') {
      const npcSpec = spec.npc || {};
      const modelingMode = imageFiles.length > 0 ? `照片建模 (${imageFiles.length} 張參考照)` : '純文字規格建模';
      const optionsList = Array.isArray(npcSpec.options) ? npcSpec.options : [];
      const indoorLocationDesc = spec.roomId
        ? `室內 \`${spec.roomId}\` ・ \`${spec.floor === 'RF' ? 'RF 頂樓' : `${spec.floor || '1'}F`}\`（局部座標 \`(${X}, ${Z})\`，面向 \`${spec.facing}\`）`
        : `室外 \`(${X}, ${Z})\`（面向 \`${spec.facing}\`）`;
      const appearAfterQuests = Array.isArray(spec.appearAfterQuests) ? spec.appearAfterQuests : [];
      const appearAfterBlock =
        appearAfterQuests.length > 0
          ? `  appearAfterQuests: ${JSON.stringify(appearAfterQuests)},\n`
          : '';
      const appearOnQuestActive = Array.isArray(spec.appearOnQuestActive) ? spec.appearOnQuestActive : [];
      const appearOnActiveBlock =
        appearOnQuestActive.length > 0
          ? `  appearOnQuestActive: ${JSON.stringify(appearOnQuestActive)},\n`
          : '';
      const initialIndoorBlock = spec.roomId
        ? `  ignoreMapBounds: true,
  initialIndoor: ${JSON.stringify({
            roomId: spec.roomId,
            floor: spec.floor || '1',
            coords: [X, Z],
            facing: spec.facing,
          })},\n`
        : '';

      fs.writeFileSync(
        path.join(targetDir, 'README.md'),
        `# ${name}（${id}）

- 所屬行政區：\`${district}\`
- 狀態：由 \`npm run sync-inbox\` 自動產生（NPC・${modelingMode}）
- 來源資料夾：\`${relSrcDir}/\`
- 空間位置：${indoorLocationDesc}
- 出現前置任務：${appearAfterQuests.length > 0 ? appearAfterQuests.map((q) => `\`${q}\``).join('、') : '開局即出現（無前置限制）'}
- 接取即出現任務：${appearOnQuestActive.length > 0 ? appearOnQuestActive.map((q) => `\`${q}\``).join('、') : '無（不限接取任務）'}
- 參考照片（${imageFiles.length} 張）：${imageFiles.length > 0 ? imageFiles.map((f) => `\`${f.destName}\``).join('、') : '無（採純文字規格建模）'}

## NPC 外觀與互動判讀

| 項目 | 設定值 |
| --- | --- |
| 角色體型 (\`archetype\`) / 性別 | \`${npcSpec.archetype || 'human'}\` / \`${npcSpec.gender || 'neutral'}\`${npcSpec.hairStyle ? `（自動解析髮型 \`${npcSpec.hairStyle}\`）` : ''} |
| 外觀描述原文 | ${npcSpec.appearance || '（未填寫，採預設賽璐珞角色造型）'} |
| 自動解析特徵 | ${npcSpec.summaryTags?.length ? npcSpec.summaryTags.join('、') : '標準造型'} |
| 自動解析配色方案 | \`${JSON.stringify(npcSpec.colors || {})}\` |
| 配件與待機動作 | ${npcSpec.accessories?.length ? npcSpec.accessories.join('、') : '無'} / \`${npcSpec.animation || 'none'}\` |
| 互動選項數 | ${optionsList.length} 個選項 |
`,
        'utf8'
      );

      if (canWriteIndex) {
        const greeting = mergeTextWithNotes(
          npcSpec.greeting || spec.interactText || `嗨！我是「${name}」，請問有什麼可以幫忙的嗎？`,
          spec.notes
        );
        const dialogArgs = {
          name,
          greeting,
          options: optionsList,
          ...(Array.isArray(npcSpec.steps) && npcSpec.steps.length > 0 ? { steps: npcSpec.steps } : {}),
          ...(npcSpec.start ? { start: npcSpec.start } : {}),
          ...(npcSpec.nodes ? { nodes: npcSpec.nodes } : {}),
        };
        const npcSpecArgs = {
          name,
          archetype: npcSpec.archetype || 'human',
          gender: npcSpec.gender || 'neutral',
          ...(npcSpec.appearance ? { description: npcSpec.appearance } : {}),
          animation: npcSpec.animation || 'none',
        };
        fs.writeFileSync(
          indexPath,
          `// @generated-by-sync-inbox
/**
 * ${name}（${district} 區 NPC・${modelingMode}）
 */
import { defineObject } from '@engine/world/registry.js';
import { buildNpcFromSpec, createNpcDialogHandler } from '@engine/world/npc-kit.js';

const X = ${X};
const Z = ${Z};
let npcRig = null;

const talkToNpc = createNpcDialogHandler(${JSON.stringify(dialogArgs, null, 2)});

function build() {
  npcRig = buildNpcFromSpec({
    ...${JSON.stringify(npcSpecArgs, null, 4)},
    x: X,
    z: Z,
    yaw: ${fv.yaw},
  });
}

function update(dt) {
  npcRig?.update(dt);
}

export default defineObject({
  id: ${JSON.stringify(id)},
  name: ${JSON.stringify(name)},
  category: 'npc',
  district: ${JSON.stringify(district)},
  interactive: true,
  position: [X, Z],
${initialIndoorBlock}${appearAfterBlock}${appearOnActiveBlock}  cameraView: {
    pos: [${round2(X + fv.dx * 3.5 + 1.5)}, 2.1, ${round2(Z + fv.dz * 3.5 + 2.2)}],
    target: [X, 1.0, Z],
  },
  build,
  update,
  interactions: [
    {
      id: 'npc-talk',
      label: ${JSON.stringify(spec.interactLabel || `與 ${name} 對話`)},
      position: [X, Z],
      radius: 3.2,
      approachRadius: 3.0,
      onInteract: talkToNpc,
    },
  ],
  zones: [
    {
      priority: 62,
      test: ({ x, z }) => (Math.hypot(x - X, z - Z) <= 2.8 ? ${JSON.stringify(name)} : null),
    },
  ],
});
`,
          'utf8'
        );
      }

      activeTargetDirs.add(relTargetDir);
      cachedItemMeta.push({ id, district, category, targetDir: relTargetDir, enterable });
      synced++;
      console.log(
        `[sync-inbox] 已同步 NPC ${district}/${id}（${name}）→ (${X}, ${Z}) | 面向=${spec.facing} | ${modelingMode} | 選項=${optionsList.length}`
      );
      continue;
    }

    const halfSpan = Math.abs(fv.dx) > 0 ? w / 2 : d / 2;
  const doorX = round2(X + fv.dx * (halfSpan + 0.06));
  const doorZ = round2(Z + fv.dz * (halfSpan + 0.06));
  const entrancePos = [round2(X + fv.dx * (halfSpan + 1.8)), round2(Z + fv.dz * (halfSpan + 1.8))];
  const returnPos = [round2(X + fv.dx * (halfSpan + 2.8)), round2(Z + fv.dz * (halfSpan + 2.8))];
  const interactPos = spec.enterable
    ? [round2(entrancePos[0] - fv.dz * 2.6), round2(entrancePos[1] + fv.dx * 2.6)]
    : entrancePos;

  const camPos = [
    round2(X + fv.dx * (halfSpan + 12) + 5),
    round2(Math.max(4.5, h * 0.55)),
    round2(Z + fv.dz * (halfSpan + 12) + 4),
  ];

  const floorPhotoRows = Object.entries(mergedFloorConfigs)
    .map(([k, cfg]) => `| ${k === 'RF' ? 'RF 頂樓' : `${k}F`} | \`${cfg.type || 'default'}\` | ${cfg.label || '-'} | ${cfg.hasPhotos ? `有 (${cfg.photoCount || 1} 張)` : '無（Default/店面樣板）'} |`)
    .join('\n');

  fs.writeFileSync(
    path.join(targetDir, 'README.md'),
    `# ${name}（${id}）

- 狀態：由 \`npm run sync-inbox\` 自動產生（可分別精雕室外 \`index.js\` 與室內 \`interior.js\`）
- 來源資料夾：\`photos-inbox/models/${folder.name}/\`
- 空間座標：\`(${X}, ${Z})\`（定位依據：${coordSource}）
- 取代之 OSM 建物 ID：${replacesOsmIds.length > 0 ? replacesOsmIds.join(', ') : '無'}
- 參考照片（${imageFiles.length} 張）：${imageFiles.length > 0 ? imageFiles.map((f) => `\`${f.destName}\``).join('、') : '尚無'}

## 規格與照片判讀

| 項目 | 設定值 |
| --- | --- |
| 物件類別 | \`${category}\` |
| 尺寸（寬 × 深 × 高） | \`${w}m × ${d}m × ${h}m\`（面向 \`${spec.facing}\`） |
| 主色 | \`${mainColor}\` |
| 可互動 | ${spec.interactive ? `是（${spec.interactLabel || `查看${name}`}）` : '否'} |
| 可進入室內 | ${spec.enterable ? `是（${spec.floors} 層、樓梯：${spec.hasStairs ? '有' : '無'}、頂樓：${spec.hasRooftop ? '可上頂樓' : '無'}）` : '否'} |
| 備註 | ${spec.notes || '無'} |

${floorPhotoRows ? `## 各樓層室內空間與圖資配置\n\n| 樓層 | 空間類型 | 標籤名稱 | 室內照片圖資 |\n| --- | --- | --- | --- |\n${floorPhotoRows}\n` : ''}`,
    'utf8'
  );

  if (spec.enterable) {
    if (canWriteInterior) {
      const inW = Math.max(12, Math.round(w));
      const inD = Math.max(10, Math.round(d));
      const hasStairs = false;
      const floors = Math.max(1, spec.floors || 1);
      const hasRooftop = Boolean(spec.hasRooftop);
      const interiorSummary = mergeTextWithNotes(
        spec.interiorNotes ||
          `歡迎來到「${name}」室內空間（共 ${floors} 層${hasRooftop ? '＋RF 頂樓' : ''}，於大樓入口選單進入指定樓層，每層出口皆可直接回到大樓門口）。`,
        spec.notes
      );

      fs.writeFileSync(
        interiorPath,
        `// @generated-by-sync-inbox
/**
 * ${name} 室內空間模組（由 info.json 自動產生，支援 ${floors} 層樓${hasRooftop ? '＋RF 頂樓' : ''}＋分層店面／擺設）
 */
import { buildStandardInterior } from '@engine/world/interior-kit.js';

export const interiorDef = {
  id: '${id}-interior',
  name: ${JSON.stringify(name)},
  floors: ${floors},
  hasStairs: ${hasStairs},
  hasRooftop: ${hasRooftop},
  floorConfigs: ${JSON.stringify(mergedFloorConfigs, null, 2)},
  floorProps: ${JSON.stringify(spec.floorProps || [], null, 2)},
  entrance: {
    pos: ${JSON.stringify(entrancePos)},
    radius: 2.3,
    label: ${JSON.stringify(`進入${name}`)},
  },
  returnTo: {
    x: ${returnPos[0]},
    z: ${returnPos[1]},
    yaw: ${fv.yaw},
  },
  exit: {
    label: '離開回到街道',
  },
  buildInterior(roomScene) {
    return buildStandardInterior(roomScene, {
      name: ${JSON.stringify(name)},
      width: ${inW},
      depth: ${inD},
      floors: ${floors},
      hasStairs: ${hasStairs},
      hasRooftop: ${hasRooftop},
      wallColor: ${JSON.stringify(mainColor)},
      floorConfigs: this.floorConfigs,
      floorProps: this.floorProps,
    });
  },
  interactions: [
    {
      id: 'interior-info',
      floor: '1',
      label: ${JSON.stringify(`查看${name}室內資訊`)},
      position: [${-Math.max(2, inW / 2 - 2.2)}, -0.8],
      radius: 2.5,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: ${JSON.stringify(`${name}・室內`)},
          text: ${JSON.stringify(interiorSummary)},
        });
      },
    },
  ],
};
`,
        'utf8'
      );
    } else {
      console.log(`[sync-inbox] ${id}/interior.js 為人工精雕室內模型，已保留不覆寫（強制重置請加 --force）`);
    }
  } else if (fs.existsSync(interiorPath) && canWriteInterior) {
    fs.unlinkSync(interiorPath);
  }

  if (canWriteIndex) {
    const dialogBody = mergeTextWithNotes(
      spec.interactText || spec.notes || `這是位於 (${X}, ${Z}) 的「${name}」。`,
      spec.notes
    );
    const interactionsArr = spec.interactive
      ? `[
    {
      id: 'interact-main',
      label: ${JSON.stringify(spec.interactLabel || `查看${name}`)},
      position: ${JSON.stringify(interactPos)},
      radius: 2.2,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: ${JSON.stringify(name)},
          text: ${JSON.stringify(dialogBody)},
        });
      },
    },
  ]`
      : '[]';

    const bodyBlock =
      category === 'building'
        ? `  const floors = ${effectiveFloors};
  windowBlock(X - W / 2, X + W / 2, 0, H, Z - D / 2, Z + D / 2, { wall: ${JSON.stringify(mainColor)} }, 3.4, floors, 0.05);
  block(X, H + 0.16, Z, W + 0.35, 0.32, D + 0.35, '#c4c7c0', 0.03);`
        : `  block(X, H / 2, Z, W, H, D, ${JSON.stringify(mainColor)}, 0.03);`;

    const doorVisualCode = spec.enterable
      ? `  // 入口玻璃門、門框與亮黃迎賓地墊（明確標示可按 E 進入）
  block(${doorX}, 1.4, ${doorZ}, ${Math.abs(fv.dx) > 0 ? 0.18 : 2.5}, 2.8, ${Math.abs(fv.dx) > 0 ? 2.5 : 0.18}, '#5c7686', 0.02);
  block(${doorX}, 2.9, ${doorZ}, ${Math.abs(fv.dx) > 0 ? 0.34 : 2.8}, 0.2, ${Math.abs(fv.dx) > 0 ? 2.8 : 0.34}, '#2f6f4f', 0.02);
  flat(${Math.abs(fv.dx) > 0 ? 1.8 : 2.6}, ${Math.abs(fv.dx) > 0 ? 2.6 : 1.8}, '#ffb627', ${entrancePos[0]}, 0.028, ${entrancePos[1]});`
      : '';

    const signY = round2(Math.max(1.2, Math.min(h - 0.5, 3.6)));
    const signX = round2(X + fv.dx * (halfSpan + 0.08));
    const signZ = round2(Z + fv.dz * (halfSpan + 0.08));

    fs.writeFileSync(
      indexPath,
      `// @generated-by-sync-inbox
/**
 * ${name}（由 photos-inbox/models/${folder.name}/info.json 自動產生）
 */
import { block, flat } from '@engine/render/kit.js';
import { boxC } from '@engine/core/collision.js';
import { nameSign, windowBlock } from '@engine/world/building-kit.js';
import { defineObject } from '@engine/world/registry.js';
${spec.enterable ? "import { interiorDef } from './interior.js';\n" : ''}
const X = ${X};
const Z = ${Z};
const W = ${w};
const D = ${d};
const H = ${h};

function build() {
${bodyBlock}
${doorVisualCode}
  nameSign(${JSON.stringify(name)}, ${signX}, ${signY}, ${signZ}, ${JSON.stringify(spec.facing)}, { w: ${round2(Math.min(w, Math.max(2.0, name.length * 0.72)))}, h: 0.65 });
  boxC(X - W / 2, X + W / 2, Z - D / 2, Z + D / 2);
}

export default defineObject({
  id: ${JSON.stringify(id)},
  name: ${JSON.stringify(name)},
  category: ${JSON.stringify(category)},
  interactive: ${spec.interactive || spec.enterable},
  position: [X, Z],
  replacesOsmIds: ${JSON.stringify(replacesOsmIds)},
  cameraView: {
    pos: ${JSON.stringify(camPos)},
    target: [X, ${round2(h * 0.45)}, Z],
  },
  build,
${spec.enterable ? '  interior: interiorDef,\n' : ''}  interactions: ${interactionsArr},
  zones: [
    {
      priority: 65,
      test: ({ x, z }) => (Math.abs(x - X) <= W / 2 + 2 && Math.abs(z - Z) <= D / 2 + 2 ? ${JSON.stringify(name)} : null),
    },
  ],
});
`,
      'utf8'
    );
  } else {
    console.log(`[sync-inbox] ${id}/index.js 為人工精雕室外模型，已保留不覆寫（強制重置請加 --force）`);
  }

    activeTargetDirs.add(relTargetDir);
    cachedItemMeta.push({ id, district, category, targetDir: relTargetDir, enterable });
    synced++;
    console.log(
      `[sync-inbox] 已同步 ${id}（${name}）→ (${X}, ${Z}) | 取代OSM=${replacesOsmIds.join(',') || '無'} | 照片 ${imageFiles.length} 張 | 可進入=${spec.enterable} (${spec.floors}F${spec.hasRooftop && spec.hasStairs ? '+RF頂樓' : ''})`
    );
  }

  syncCache[relSrcDir] = {
    fingerprint,
    items: cachedItemMeta,
    updatedAt: new Date().toISOString(),
  };
  cacheDirty = true;
}

// 清理先前曾由 sync-inbox 產生、但如今已被移除或改名不再對應的殘留自動產生目錄
const activeRelSources = new Set(sources.map((s) => path.relative(packRoot, s.srcDir).replace(/\\/g, '/')));
const staleTargets = new Set(prevTargetDirs);
for (const diskTarget of collectDiskSyncInboxTargets()) {
  staleTargets.add(diskTarget);
}

for (const relTarget of staleTargets) {
  if (activeTargetDirs.has(relTarget)) continue;
  const absTarget = path.resolve(packRoot, relTarget);
  const insideObjects = isStrictSubpath(objectsDir, absTarget);
  const insideNpcs = isStrictSubpath(npcsDir, absTarget);
  if (!insideObjects && !insideNpcs) continue;
  const idxFile = path.join(absTarget, 'index.js');
  if (fs.existsSync(idxFile) && fs.readFileSync(idxFile, 'utf8').startsWith('// @generated-by-sync-inbox')) {
    fs.rmSync(absTarget, { recursive: true, force: true });
    if (insideNpcs) pruneEmptyDirIfInside(path.dirname(absTarget), npcsDir);
    removed++;
    console.log(`[sync-inbox] 已清理過時殘留目錄：${relTarget}`);
  }
}

for (const cachedSrc of Object.keys(syncCache)) {
  if (!activeRelSources.has(cachedSrc)) {
    delete syncCache[cachedSrc];
    cacheDirty = true;
  }
}

if (cacheDirty) {
  writeSyncCache(syncCache);
}

console.log(
  `同步完成：更新 ${synced} 個、略過未變更 ${skipped} 個、清理過時 ${removed} 個。${synced > 0 || removed > 0 ? '請執行 npm run check 與 npm run build 確認。' : '（加 -- --force 可強制全部重新同步）'}`
);
