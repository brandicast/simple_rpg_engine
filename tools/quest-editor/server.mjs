/**
 * simple_rpg_engine — 獨立任務編輯器工具伺服器（tools/quest-editor/）
 * 直接讀寫目前啟用遊戲資料包 quests/*.json 任務包檔案，預設埠 5181
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isTaiwanLatLonPair, projectLatLonToWorld } from '../../src/world/npc-appearance-parser.js';
import { extractNpcDialogNodesFromCode } from '../../scripts/lib/parse-npc-dialog-meta.mjs';
import {
  PROJECT_ROOT,
  assertSafeEntryName,
  getActiveGamePack,
  readJsonBody,
  resolveInside,
  runProjectScript,
  sendJson,
  startToolServer,
  validateSlug,
  writeFileAtomic,
} from '../shared/tool-utils.mjs';

const PUBLIC_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const RESERVED_FILES = new Set(['index.js', 'registry.js']);
const PROTECTED_DELETE = new Set(['index.js', 'registry.js', 'starter-quests.js', 'starter-quests.json']);

function assertQuestPackFileName(rawName) {
  const name = assertSafeEntryName(rawName, { allowUnicode: true });
  if (!name.endsWith('.json') && !name.endsWith('.js')) {
    throw Object.assign(new Error('任務包檔名必須以 .json 結尾'), { statusCode: 400 });
  }
  const stem = name.replace(/\.(json|js)$/, '');
  if (!validateSlug(stem) || RESERVED_FILES.has(name)) {
    throw Object.assign(new Error('無效或受保護的任務包檔名'), { statusCode: 400 });
  }
  return name;
}

function extractBracedBlock(source, startKey) {
  const keyMatch = new RegExp(`\\b${startKey}\\s*:\\s*\\{`).exec(source);
  if (!keyMatch) return '';
  let depth = 0;
  const openIdx = source.indexOf('{', keyMatch.index);
  for (let i = openIdx; i < source.length; i++) {
    if (source[i] === '{') depth++;
    else if (source[i] === '}') {
      depth--;
      if (depth === 0) return source.slice(openIdx, i + 1);
    }
  }
  return '';
}

function parseFloorLabels(intCode) {
  const block = extractBracedBlock(intCode, 'floorConfigs');
  if (!block) return {};
  const labels = {};
  const entryRe = /['"]?(\d+|RF)['"]?\s*:\s*\{([^}]*)\}/gi;
  let m;
  while ((m = entryRe.exec(block)) !== null) {
    const key = String(m[1]).toUpperCase();
    const labelMatch = m[2].match(/['"]?label['"]?\s*:\s*['"]([^'"]+)['"]/);
    if (labelMatch?.[1]) {
      labels[key] = labelMatch[1];
    }
  }
  return labels;
}

function parseInteriorMeta(intCode, fallbackObjId, fallbackObjName) {
  const roomIdMatch = intCode.match(/\bid\s*:\s*['"]([^'"]+)['"]/);
  const roomNameMatch = intCode.match(/\bname\s*:\s*['"]([^'"]+)['"]/);
  const floorsMatch = intCode.match(/\bfloors\s*:\s*(\d+)/);
  const hasRooftop = /\bhasRooftop\s*:\s*true\b/.test(intCode);
  return {
    id: roomIdMatch?.[1] || `${fallbackObjId}-interior`,
    name: roomNameMatch?.[1] || `${fallbackObjName} 室內`,
    objectId: fallbackObjId,
    floors: Math.max(1, Number(floorsMatch?.[1]) || 1),
    hasRooftop,
    floorLabels: parseFloorLabels(intCode),
  };
}

function collectProjectMeta() {
  const pack = getActiveGamePack();

  // 1. 掃描目前資料包 NPC（從 index.js 抽出 id 與 name）
  const npcs = [];
  const npcsRoot = pack.npcsDir;
  if (fs.existsSync(npcsRoot)) {
    for (const distEntry of fs.readdirSync(npcsRoot, { withFileTypes: true })) {
      if (!distEntry.isDirectory()) continue;
      const distDir = path.join(npcsRoot, distEntry.name);
      for (const npcEntry of fs.readdirSync(distDir, { withFileTypes: true })) {
        if (!npcEntry.isDirectory()) continue;
        const idxPath = path.join(distDir, npcEntry.name, 'index.js');
        if (!fs.existsSync(idxPath)) continue;
        const code = fs.readFileSync(idxPath, 'utf8');
        const idMatch = code.match(/\bid:\s*['"]([^'"]+)['"]/);
        const nameMatch = code.match(/\bname:\s*['"]([^'"]+)['"]/);
        npcs.push({
          id: idMatch?.[1] || npcEntry.name,
          name: nameMatch?.[1] || npcEntry.name,
          district: distEntry.name,
          dialogNodes: extractNpcDialogNodesFromCode(code),
        });
      }
    }
  }

  // 2. 掃描共享地標與資料包物件／室內房間（含獨立 interior.js 與內嵌定義）
  const objects = [];
  const objSeen = new Set();
  const roomMap = new Map();
  const objectRoots = [pack.objectsDir, path.join(PROJECT_ROOT, 'src/world/objects')];
  for (const objectsRoot of objectRoots) {
    if (!fs.existsSync(objectsRoot)) continue;
    for (const objEntry of fs.readdirSync(objectsRoot, { withFileTypes: true })) {
      if (!objEntry.isDirectory()) continue;
      const objDir = path.join(objectsRoot, objEntry.name);
      const idxPath = path.join(objDir, 'index.js');
      if (!fs.existsSync(idxPath)) continue;
      const code = fs.readFileSync(idxPath, 'utf8');
      const idMatch = code.match(/\bid:\s*['"]([^'"]+)['"]/);
      const nameMatch = code.match(/\bname:\s*['"]([^'"]+)['"]/);
      const id = idMatch?.[1] || objEntry.name;
      const name = nameMatch?.[1] || objEntry.name;
      if (!objSeen.has(id)) {
        objSeen.add(id);
        objects.push({ id, name });
      }

      const interiorPath = path.join(objDir, 'interior.js');
      if (fs.existsSync(interiorPath)) {
        const intCode = fs.readFileSync(interiorPath, 'utf8');
        const roomMeta = parseInteriorMeta(intCode, id, name);
        if (!roomMap.has(roomMeta.id)) roomMap.set(roomMeta.id, roomMeta);
        continue;
      }

      const roomIdMatches = [...code.matchAll(/\broomId\s*:\s*['"]([^'"]+)['"]/g)];
      const interiorIdMatch = code.match(/interior\s*:\s*\{[\s\S]*?\bid\s*:\s*['"]([^'"]+)['"]/);
      const candidateRoomId = roomIdMatches[0]?.[1] || interiorIdMatch?.[1];
      if (candidateRoomId && !roomMap.has(candidateRoomId)) {
        roomMap.set(candidateRoomId, {
          id: candidateRoomId,
          name: `${name} 室內`,
          objectId: id,
          floors: 1,
          hasRooftop: false,
          floorLabels: {},
        });
      }
    }
  }
  const rooms = [...roomMap.values()];

  // 3. 掃描開放分區（zones-manifest.js）
  const zones = [];
  const manifestPath = path.join(PROJECT_ROOT, 'src/world/scene/data/zones-manifest.js');
  if (fs.existsSync(manifestPath)) {
    const code = fs.readFileSync(manifestPath, 'utf8');
    const matches = code.matchAll(/\{\s*id:\s*['"]([^'"]+)['"]\s*,\s*name:\s*['"]([^'"]+)['"]/g);
    for (const m of matches) {
      zones.push({ id: m[1], name: m[2] });
    }
  }

  return { npcs, objects, rooms, zones };
}

function normalizeMoveFloorKey(rawFloor) {
  const s = String(rawFloor ?? '1').trim().toUpperCase();
  if (s === 'RF' || s === 'ROOF' || s === '頂樓') return 'RF';
  const n = Number.parseInt(s.replace(/F$/i, ''), 10);
  return Number.isFinite(n) && n >= 1 ? String(n) : '1';
}

function sanitizeOnCompleteNpcMoves(rawList) {
  if (!Array.isArray(rawList)) return [];
  const clean = [];
  rawList.forEach((m, idx) => {
    if (!m || typeof m !== 'object') return;
    const npcIds = [...new Set((Array.isArray(m.npcIds) ? m.npcIds : []).map((s) => String(s).trim()).filter(Boolean))];
    const locationType = m.locationType === 'indoor' ? 'indoor' : 'outdoor';
    const rawFacing = String(m.facing || 's').trim().toLowerCase();
    const facing = ['n', 's', 'e', 'w'].includes(rawFacing) ? rawFacing : 's';
    const dialogMode = m.dialogMode === 'keep' ? 'keep' : 'default';
    const dialogText = String(m.dialogText || '').trim();

    if (locationType === 'indoor') {
      const rc = Array.isArray(m.roomCoords) ? m.roomCoords : [0, 0];
      clean.push({
        id: String(m.id || `move-${idx + 1}`).trim(),
        npcIds,
        locationType: 'indoor',
        roomId: String(m.roomId || '').trim(),
        floor: normalizeMoveFloorKey(m.floor ?? '1'),
        roomCoords: [Number(rc[0]) || 0, Number(rc[1]) || 0],
        facing,
        dialogMode,
        ...(dialogText ? { dialogText } : {}),
      });
    } else {
      const hasLatLon =
        Array.isArray(m.latlon) &&
        m.latlon.length >= 2 &&
        Number.isFinite(Number(m.latlon[0])) &&
        Number.isFinite(Number(m.latlon[1]));
      const latlon = hasLatLon ? [Number(m.latlon[0]), Number(m.latlon[1])] : null;
      const c = Array.isArray(m.coords) ? m.coords : null;
      const hasCoords = c && c.length >= 2 && Number.isFinite(Number(c[0])) && Number.isFinite(Number(c[1]));
      const coords =
        latlon && (!hasCoords || m.useGps !== false)
          ? projectLatLonToWorld(latlon[0], latlon[1])
          : hasCoords
            ? [Number(c[0]), Number(c[1])]
            : [0, 0];
      clean.push({
        id: String(m.id || `move-${idx + 1}`).trim(),
        npcIds,
        locationType: 'outdoor',
        ...(latlon ? { latlon } : {}),
        coords,
        facing,
        dialogMode,
        ...(dialogText ? { dialogText } : {}),
      });
    }
  });
  return clean;
}

function sanitizeQuestDef(raw, fallbackIdx = 0) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  const id = String(obj.id || `q-custom-${fallbackIdx + 1}`).trim();
  if (!id) throw Object.assign(new Error('任務 ID 不可為空'), { statusCode: 400 });

  const objectives = (Array.isArray(obj.objectives) ? obj.objectives : []).map((o, idx) => {
    const type = String(o?.type || 'talk_npc').trim();
    const cleanObj = {
      id: String(o?.id || `obj-${idx + 1}`).trim(),
      label: String(o?.label || `目標 ${idx + 1}`).trim(),
      type,
    };
    if (type === 'talk_npc') {
      if (o?.npcId) cleanObj.npcId = String(o.npcId).trim();
      if (o?.dialogNode && String(o.dialogNode).trim()) {
        cleanObj.dialogNode = String(o.dialogNode).trim();
      }
    }
    if (type === 'talk_npc_any') {
      cleanObj.npcIds = Array.isArray(o?.npcIds)
        ? o.npcIds.map((s) => String(s).trim()).filter(Boolean)
        : [];
    }
    if (type === 'visit_zone' && o?.zoneId) cleanObj.zoneId = String(o.zoneId).trim();
    if (type === 'visit_zone_any') {
      cleanObj.zoneIds = Array.isArray(o?.zoneIds)
        ? o.zoneIds.map((s) => String(s).trim()).filter(Boolean)
        : [];
    }
    if (type === 'visit_coords') {
      const hasLatLon =
        Array.isArray(o?.latlon) &&
        o.latlon.length >= 2 &&
        Number.isFinite(Number(o.latlon[0])) &&
        Number.isFinite(Number(o.latlon[1]));
      let latlon = hasLatLon ? [Number(o.latlon[0]), Number(o.latlon[1])] : null;
      const c = Array.isArray(o?.coords) ? o.coords : null;
      const hasCoords =
        c && c.length >= 2 && Number.isFinite(Number(c[0])) && Number.isFinite(Number(c[1]));
      const c0 = hasCoords ? Number(c[0]) : 0;
      const c1 = hasCoords ? Number(c[1]) : 0;

      let coords;
      if (!latlon && hasCoords && isTaiwanLatLonPair(c0, c1)) {
        latlon = [c0, c1];
        coords = projectLatLonToWorld(c0, c1);
      } else if (latlon && (!hasCoords || o?.useGps !== false)) {
        coords = projectLatLonToWorld(latlon[0], latlon[1]);
      } else {
        coords = hasCoords ? [c0, c1] : [0, 0];
      }

      if (latlon) cleanObj.latlon = latlon;
      cleanObj.coords = coords;
      cleanObj.radius = Number(o?.radius) > 0 ? Number(o.radius) : 12;
      if (o?.altRoomId) cleanObj.altRoomId = String(o.altRoomId).trim();
    }
    if (type === 'enter_room') {
      if (o?.roomId) cleanObj.roomId = String(o.roomId).trim();
      if (o?.floor !== undefined && o?.floor !== null && String(o.floor).trim() !== '') {
        cleanObj.floor = Number.isFinite(Number(o.floor)) ? Number(o.floor) : String(o.floor).trim();
      }
    }
    if (type === 'interact') {
      if (o?.targetId) cleanObj.targetId = String(o.targetId).trim();
      if (o?.category) cleanObj.category = String(o.category).trim();
    }
    if (type === 'custom') {
      if (o?.eventKey) cleanObj.eventKey = String(o.eventKey).trim();
    }
    if (Number(o?.targetCount) > 1) {
      cleanObj.targetCount = Math.round(Number(o.targetCount));
    }
    if (o?.hint) cleanObj.hint = String(o.hint).trim();
    return cleanObj;
  });

  const onCompleteNpcMoves = sanitizeOnCompleteNpcMoves(obj.onCompleteNpcMoves);

  return {
    id,
    title: String(obj.title || id).trim(),
    category: ['main', 'side', 'explore'].includes(obj.category) ? obj.category : 'side',
    description: String(obj.description || '').trim(),
    ...(obj.giverNpcId ? { giverNpcId: String(obj.giverNpcId).trim() } : {}),
    ...(obj.giverNpcId && obj.giverDialogNode && String(obj.giverDialogNode).trim()
      ? { giverDialogNode: String(obj.giverDialogNode).trim() }
      : {}),
    autoAccept: Boolean(obj.autoAccept),
    prerequisites: Array.isArray(obj.prerequisites)
      ? obj.prerequisites.map((s) => String(s).trim()).filter(Boolean)
      : [],
    ...(obj.rewardLabel ? { rewardLabel: String(obj.rewardLabel).trim() } : {}),
    objectives,
    ...(onCompleteNpcMoves.length > 0 ? { onCompleteNpcMoves } : {}),
  };
}

function serializeQuestPackJs(quests, description = '') {
  const headerComment = description
    ? `/**\n * ${description.replace(/\*\//g, '')}\n */\n`
    : `/**\n * 由獨立任務編輯器工具（tools/quest-editor）寫入的任務包\n */\n`;
  const blocks = quests.map((q) => {
    const jsonLines = JSON.stringify(q, null, 2)
      .split('\n')
      .map((line) => `  ${line}`)
      .join('\n');
    return `  defineQuest(\n${jsonLines}\n  ),`;
  });
  return `${headerComment}import { defineQuest } from './registry.js';\n\nexport default [\n${blocks.join('\n')}\n];\n`;
}

async function listQuestPacks() {
  const pack = getActiveGamePack();
  const questsDir = pack.questsDir;
  if (!fs.existsSync(questsDir)) return [];
  const files = fs
    .readdirSync(questsDir)
    .filter((f) => (f.endsWith('.json') || f.endsWith('.js')) && !RESERVED_FILES.has(f) && !f.startsWith('.'))
    .sort((a, b) => a.localeCompare(b));

  const packs = [];
  for (const file of files) {
    const absPath = path.join(questsDir, file);
    let list = [];
    if (file.endsWith('.json')) {
      const parsed = JSON.parse(fs.readFileSync(absPath, 'utf8').replace(/^\uFEFF/, ''));
      list = Array.isArray(parsed) ? parsed : parsed ? [parsed] : [];
    } else {
      const url = `${pathToFileURL(absPath).href}?t=${Date.now()}-${Math.random()}`;
      const mod = await import(url);
      const exported = mod?.default;
      list = Array.isArray(exported) ? exported : exported ? [exported] : [];
    }
    packs.push({
      file,
      protectedDelete: PROTECTED_DELETE.has(file),
      quests: list.map((q, idx) => sanitizeQuestDef(q, idx)),
    });
  }
  return packs;
}

export function createQuestEditorApiHandler() {
  return async ({ req, res, pathname }) => {
    const activePack = getActiveGamePack();
    const questsDir = activePack.questsDir;

    if (req.method === 'POST' && pathname === '/api/project-gps') {
      const body = await readJsonBody(req);
      const lat = Number(body.lat);
      const lon = Number(body.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
        sendJson(res, 400, { ok: false, error: '經緯度必須為有效數字' });
        return true;
      }
      sendJson(res, 200, { ok: true, coords: projectLatLonToWorld(lat, lon) });
      return true;
    }

    if (req.method === 'GET' && pathname === '/api/meta') {
      sendJson(res, 200, { ok: true, packId: activePack.id, ...collectProjectMeta() });
      return true;
    }

    if (req.method === 'GET' && pathname === '/api/packs') {
      const packs = await listQuestPacks();
      sendJson(res, 200, {
        ok: true,
        packId: activePack.id,
        questsDir: `${activePack.relRoot}/quests`,
        packs,
      });
      return true;
    }

    if (req.method === 'POST' && pathname === '/api/packs') {
      const body = await readJsonBody(req);
      let file = String(body.file || '').trim().toLowerCase();
      if (!file.endsWith('.json') && !file.endsWith('.js')) file += '.json';
      file = assertQuestPackFileName(file);
      const absPath = resolveInside(questsDir, file);
      if (fs.existsSync(absPath)) {
        sendJson(res, 409, { ok: false, error: `任務包 ${file} 已存在` });
        return true;
      }
      const initialQuests = Array.isArray(body.quests)
        ? body.quests.map((q, idx) => sanitizeQuestDef(q, idx))
        : [];
      const content = file.endsWith('.json')
        ? `${JSON.stringify(initialQuests, null, 2)}\n`
        : serializeQuestPackJs(initialQuests, body.description);
      writeFileAtomic(absPath, content);
      sendJson(res, 201, { ok: true, file, questsDir: `${activePack.relRoot}/quests` });
      return true;
    }

    const packMatch = pathname.match(/^\/api\/packs\/([^/]+)$/);
    if (packMatch) {
      const rawFile = decodeURIComponent(packMatch[1]);
      const file = assertQuestPackFileName(rawFile);
      const absPath = resolveInside(questsDir, file);

      if (req.method === 'PUT') {
        const body = await readJsonBody(req);
        const list = (Array.isArray(body.quests) ? body.quests : []).map((q, idx) =>
          sanitizeQuestDef(q, idx)
        );
        const content = file.endsWith('.json')
          ? `${JSON.stringify(list, null, 2)}\n`
          : serializeQuestPackJs(list, body.description);
        writeFileAtomic(absPath, content);
        const checkRes = body.runCheck !== false ? await runProjectScript('scripts/check.mjs') : null;
        sendJson(res, 200, {
          ok: true,
          file,
          questsDir: `${activePack.relRoot}/quests`,
          count: list.length,
          check: checkRes,
        });
        return true;
      }

      if (req.method === 'DELETE') {
        if (PROTECTED_DELETE.has(file)) {
          sendJson(res, 403, { ok: false, error: `${file} 為核心任務包，禁止刪除` });
          return true;
        }
        if (fs.existsSync(absPath)) fs.unlinkSync(absPath);
        sendJson(res, 200, { ok: true, file });
        return true;
      }
    }

    return false;
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  startToolServer({
    name: 'simple_rpg_engine・獨立任務編輯器',
    defaultPort: 5181,
    publicDir: PUBLIC_DIR,
    handleApi: createQuestEditorApiHandler(),
  });
}
