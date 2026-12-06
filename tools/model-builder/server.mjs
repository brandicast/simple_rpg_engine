/**
 * simple_rpg_engine — 獨立 3D 建模工作台工具伺服器（tools/model-builder/）
 * 直接讀寫 photos-inbox/(models|npcs|player)/info.json 與參考照片，並執行 sync-inbox / new-* / check，預設埠 5183
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projectLatLonToWorld } from '../../src/world/npc-appearance-parser.js';
import {
  PROJECT_ROOT,
  assertSafeEntryName,
  getActiveGamePack,
  listProjectMrtStations,
  listProjectQuests,
  listProjectRooms,
  listProjectZones,
  readJsonBody,
  resolveInside,
  runProjectScript,
  sendJson,
  startToolServer,
  validateSlug,
  writeFileAtomic,
} from '../shared/tool-utils.mjs';

const PUBLIC_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const ALLOWED_IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp']);
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

function stripJsonCommentsSafe(text) {
  let out = '';
  let inString = false;
  let escape = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inString) {
      out += ch;
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
      continue;
    }
    if (ch === '/' && next === '/') {
      while (i < text.length && text[i] !== '\n') i++;
      out += '\n';
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i++;
      i++;
      continue;
    }
    out += ch;
  }
  return out;
}

function parseInboxInfoFile(infoPath) {
  let info = null;
  if (fs.existsSync(infoPath)) {
    try {
      const raw = fs.readFileSync(infoPath, 'utf8').replace(/^\uFEFF/, '');
      info = JSON.parse(stripJsonCommentsSafe(raw));
    } catch {
      info = { _parseError: 'info.json 格式異常' };
    }
  }
  return info;
}

function assertSafeNpcFolderPath(rawFolder) {
  const raw = String(rawFolder || '').trim();
  if (!raw || raw.includes('\\') || raw.includes('..') || raw.includes('\0')) {
    throw Object.assign(new Error('無效的 NPC 資料夾路徑'), { statusCode: 400 });
  }
  const segs = raw.split('/').map((s) => s.trim());
  if (segs.length === 0 || segs.length > 2 || segs.some((s) => !s)) {
    throw Object.assign(new Error('NPC 資料夾路徑僅支援 1 層（如「木柵」）或 2 層（如「daan/baker」）'), {
      statusCode: 400,
    });
  }
  const cleanSegs = segs.map((seg) => {
    const safe = assertSafeEntryName(seg, { allowUnicode: true });
    if (safe.startsWith('_') || safe.startsWith('.')) {
      throw Object.assign(new Error('資料夾名稱不可用 _ 或 . 開頭'), { statusCode: 400 });
    }
    return safe;
  });
  if (cleanSegs[0].toLowerCase() === 'batch') {
    throw Object.assign(new Error('不可使用 batch 保留目錄'), { statusCode: 400 });
  }
  return cleanSegs.join('/');
}

function buildNpcFolderEntry(folderPath, displayFolder) {
  const infoPath = path.join(folderPath, 'info.json');
  const files = fs.readdirSync(folderPath);
  const photos = files.filter((f) => ALLOWED_IMAGE_EXTS.has(path.extname(f).toLowerCase()));
  const hasInfo = fs.existsSync(infoPath);
  const info = parseInboxInfoFile(infoPath);
  const isArray = Array.isArray(info);
  const count = isArray ? info.length : info && !info._parseError ? 1 : 0;
  return {
    folder: displayFolder,
    hasInfo,
    photos,
    info,
    isArray,
    count,
  };
}

function listNpcInboxFolders(baseDir) {
  if (!fs.existsSync(baseDir)) return [];
  const entries = [];
  const level1 = fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter(
      (d) =>
        d.isDirectory() &&
        !d.name.startsWith('_') &&
        !d.name.startsWith('.') &&
        d.name.toLowerCase() !== 'batch'
    );

  for (const d of level1) {
    const l1Path = path.join(baseDir, d.name);
    const hasL1Info = fs.existsSync(path.join(l1Path, 'info.json'));
    const subDirs = fs
      .readdirSync(l1Path, { withFileTypes: true })
      .filter((s) => s.isDirectory() && !s.name.startsWith('_') && !s.name.startsWith('.'));
    if (hasL1Info || subDirs.length === 0) {
      entries.push(buildNpcFolderEntry(l1Path, d.name));
    } else {
      for (const sub of subDirs) {
        entries.push(buildNpcFolderEntry(path.join(l1Path, sub.name), `${d.name}/${sub.name}`));
      }
    }
  }

  return entries.sort((a, b) => a.folder.localeCompare(b.folder));
}

function listInboxFolders(baseDir, { ignoreDirs = new Set() } = {}) {
  if (!fs.existsSync(baseDir)) return [];
  return fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter(
      (d) =>
        d.isDirectory() &&
        !d.name.startsWith('_') &&
        !d.name.startsWith('.') &&
        !ignoreDirs.has(d.name)
    )
    .map((d) => {
      const folderPath = path.join(baseDir, d.name);
      const infoPath = path.join(folderPath, 'info.json');
      const files = fs.readdirSync(folderPath);
      const photos = files.filter((f) =>
        ALLOWED_IMAGE_EXTS.has(path.extname(f).toLowerCase())
      );
      let info = null;
      if (fs.existsSync(infoPath)) {
        try {
          info = JSON.parse(fs.readFileSync(infoPath, 'utf8').replace(/^\uFEFF/, ''));
        } catch {
          info = { _parseError: 'info.json 格式異常' };
        }
      }
      return {
        folder: d.name,
        hasInfo: fs.existsSync(infoPath),
        photos,
        info,
      };
    })
    .sort((a, b) => a.folder.localeCompare(b.folder));
}

function listBuiltModules(absDir) {
  if (!fs.existsSync(absDir)) return [];
  return fs
    .readdirSync(absDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

function listMergedModules(packDir, engineRelDir) {
  const merged = new Set([
    ...listBuiltModules(packDir),
    ...listBuiltModules(path.join(PROJECT_ROOT, engineRelDir)),
  ]);
  return [...merged].sort();
}

function saveUploadedPhotos(targetDir, photos) {
  if (!Array.isArray(photos) || photos.length === 0) return [];
  const saved = [];
  for (const item of photos) {
    if (!item || !item.name || !item.base64) continue;
    const safeName = assertSafeEntryName(item.name, { allowUnicode: true });
    const ext = path.extname(safeName).toLowerCase();
    if (!ALLOWED_IMAGE_EXTS.has(ext)) {
      throw Object.assign(new Error(`不支援的圖片格式：${safeName}`), { statusCode: 400 });
    }
    const rawB64 = String(item.base64).replace(/^data:image\/[a-z0-9+.-]+;base64,/i, '');
    const buf = Buffer.from(rawB64, 'base64');
    if (buf.length > MAX_IMAGE_BYTES) {
      throw Object.assign(new Error(`圖片 ${safeName} 超過 8MB 上限`), { statusCode: 413 });
    }
    const dest = resolveInside(targetDir, safeName);
    writeFileAtomic(dest, buf, null);
    saved.push(safeName);
  }
  return saved;
}

export function createModelBuilderApiHandler() {
  return async ({ req, res, url, pathname }) => {
    const pack = getActiveGamePack();

    if (req.method === 'GET' && pathname === '/api/workspace') {
      const quests = await listProjectQuests();
      sendJson(res, 200, {
        ok: true,
        packId: pack.id,
        relRoot: pack.relRoot,
        modelsInbox: listInboxFolders(pack.modelsInboxDir),
        npcsInbox: listNpcInboxFolders(pack.npcsInboxDir),
        playerInbox: listInboxFolders(pack.playerInboxDir),
        builtObjects: listMergedModules(pack.objectsDir, 'src/world/objects'),
        builtPlayers: listMergedModules(pack.playerModelsDir, 'src/actors/player-models'),
        quests,
        zones: listProjectZones(),
        rooms: listProjectRooms(pack),
        mrtStations: listProjectMrtStations(),
      });
      return true;
    }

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

    if (req.method === 'POST' && pathname === '/api/models/save') {
      const body = await readJsonBody(req, 20 * 1024 * 1024);
      const folder = assertSafeEntryName(body.folder, { allowUnicode: true });
      if (folder.startsWith('_') || folder.startsWith('.')) {
        sendJson(res, 400, { ok: false, error: '資料夾名稱不可用 _ 或 . 開頭' });
        return true;
      }
      const targetDir = resolveInside(pack.modelsInboxDir, folder);
      fs.mkdirSync(targetDir, { recursive: true });
      const infoPath = resolveInside(targetDir, 'info.json');
      writeFileAtomic(infoPath, `${JSON.stringify(body.info || {}, null, 2)}\n`, 'utf8');
      const savedPhotos = saveUploadedPhotos(targetDir, body.photos);

      let syncRes = null;
      let checkRes = null;
      if (body.runSync) {
        syncRes = await runProjectScript('scripts/sync-inbox.mjs', body.force ? ['--force'] : []);
        if (syncRes.ok) checkRes = await runProjectScript('scripts/check.mjs');
      }
      sendJson(res, 200, {
        ok: (!syncRes || syncRes.ok) && (!checkRes || checkRes.ok),
        relRoot: pack.relRoot,
        folder,
        savedPhotos,
        syncResult: syncRes,
        checkResult: checkRes,
      });
      return true;
    }

    if (req.method === 'POST' && pathname === '/api/npcs/save') {
      const body = await readJsonBody(req, 20 * 1024 * 1024);
      const folder = assertSafeNpcFolderPath(body.folder);
      const infoPayload = body.info;
      const isValidObj =
        infoPayload && typeof infoPayload === 'object' && !Array.isArray(infoPayload);
      const isValidArr =
        Array.isArray(infoPayload) &&
        infoPayload.length > 0 &&
        infoPayload.every((item) => item && typeof item === 'object' && !Array.isArray(item));
      if (!isValidObj && !isValidArr) {
        sendJson(res, 400, { ok: false, error: 'info.json 內容必須為有效的物件或非空 NPC 陣列' });
        return true;
      }

      const targetDir = resolveInside(pack.npcsInboxDir, folder);
      fs.mkdirSync(targetDir, { recursive: true });
      const infoPath = resolveInside(targetDir, 'info.json');
      writeFileAtomic(infoPath, `${JSON.stringify(infoPayload, null, 2)}\n`, 'utf8');
      const savedPhotos = saveUploadedPhotos(targetDir, body.photos);

      let syncRes = null;
      let checkRes = null;
      if (body.runSync) {
        syncRes = await runProjectScript('scripts/sync-inbox.mjs', body.force ? ['--force'] : []);
        if (syncRes.ok) checkRes = await runProjectScript('scripts/check.mjs');
      }
      sendJson(res, 200, {
        ok: (!syncRes || syncRes.ok) && (!checkRes || checkRes.ok),
        relRoot: pack.relRoot,
        folder,
        savedPhotos,
        syncResult: syncRes,
        checkResult: checkRes,
      });
      return true;
    }

    if (req.method === 'DELETE' && pathname === '/api/npcs/folders') {
      const body = await readJsonBody(req);
      const rawFolder = url?.searchParams?.get('folder') || body.folder || '';
      const folder = assertSafeNpcFolderPath(rawFolder);
      const targetDir = resolveInside(pack.npcsInboxDir, folder);
      if (!fs.existsSync(targetDir)) {
        sendJson(res, 404, { ok: false, error: `找不到 NPC 收件匣資料夾：${folder}` });
        return true;
      }

      fs.rmSync(targetDir, { recursive: true, force: true });
      if (folder.includes('/')) {
        const parentDir = path.dirname(targetDir);
        const relParent = path.relative(path.resolve(pack.npcsInboxDir), parentDir);
        if (relParent && !relParent.startsWith('..') && !path.isAbsolute(relParent) && fs.existsSync(parentDir)) {
          if (fs.readdirSync(parentDir).length === 0) {
            fs.rmdirSync(parentDir);
          }
        }
      }

      const shouldSync = body.runSync !== false && url?.searchParams?.get('sync') !== '0';
      let syncRes = null;
      let checkRes = null;
      if (shouldSync) {
        syncRes = await runProjectScript('scripts/sync-inbox.mjs', body.force ? ['--force'] : []);
        if (syncRes.ok) checkRes = await runProjectScript('scripts/check.mjs');
      }
      sendJson(res, !syncRes || syncRes.ok ? 200 : 500, {
        ok: (!syncRes || syncRes.ok) && (!checkRes || checkRes.ok),
        relRoot: pack.relRoot,
        folder,
        syncResult: syncRes,
        checkResult: checkRes,
      });
      return true;
    }

    if (req.method === 'POST' && pathname === '/api/scaffold-object') {
      const body = await readJsonBody(req);
      const id = String(body.id || '').trim().toLowerCase();
      const name = String(body.name || '').trim();
      if (!validateSlug(id) || !name) {
        sendJson(res, 400, { ok: false, error: '物件 ID 需為小寫英文與連字號，且中文名稱必填' });
        return true;
      }
      const x = Number(body.x ?? 12);
      const z = Number(body.z ?? -10);
      const category = ['building', 'prop', 'landmark', 'npc'].includes(body.category)
        ? body.category
        : 'building';
      const args = [id, name, String(x), String(z), `--category=${category}`];
      if (body.interactive) args.push('--interactive');
      const scaffoldRes = await runProjectScript('scripts/new-object.mjs', args);
      const checkRes = scaffoldRes.ok ? await runProjectScript('scripts/check.mjs') : null;
      sendJson(res, scaffoldRes.ok ? 200 : 400, {
        ok: scaffoldRes.ok && (!checkRes || checkRes.ok),
        scaffoldResult: scaffoldRes,
        checkResult: checkRes,
      });
      return true;
    }

    if (req.method === 'POST' && pathname === '/api/player/scaffold') {
      const body = await readJsonBody(req, 20 * 1024 * 1024);
      const id = String(body.id || '').trim().toLowerCase();
      const name = String(body.name || '').trim();
      if (!validateSlug(id) || !name) {
        sendJson(res, 400, { ok: false, error: '主角 ID 需為小寫英文與連字號，且中文名稱必填' });
        return true;
      }
      let savedPhotos = [];
      if (Array.isArray(body.photos) && body.photos.length > 0) {
        const inboxDir = resolveInside(pack.playerInboxDir, id);
        fs.mkdirSync(inboxDir, { recursive: true });
        savedPhotos = saveUploadedPhotos(inboxDir, body.photos);
      }
      const scaffoldRes = await runProjectScript('scripts/new-player.mjs', [id, name]);
      const checkRes = scaffoldRes.ok ? await runProjectScript('scripts/check.mjs') : null;
      sendJson(res, scaffoldRes.ok ? 200 : 400, {
        ok: scaffoldRes.ok && (!checkRes || checkRes.ok),
        savedPhotos,
        scaffoldResult: scaffoldRes,
        checkResult: checkRes,
      });
      return true;
    }

    if (req.method === 'POST' && pathname === '/api/sync') {
      const body = await readJsonBody(req);
      const syncRes = await runProjectScript('scripts/sync-inbox.mjs', body.force ? ['--force'] : []);
      const checkRes = syncRes.ok ? await runProjectScript('scripts/check.mjs') : null;
      sendJson(res, syncRes.ok ? 200 : 500, {
        ok: syncRes.ok && (!checkRes || checkRes.ok),
        syncResult: syncRes,
        checkResult: checkRes,
      });
      return true;
    }

    return false;
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  startToolServer({
    name: 'simple_rpg_engine・獨立 3D 建模工作台',
    defaultPort: 5183,
    publicDir: PUBLIC_DIR,
    handleApi: createModelBuilderApiHandler(),
  });
}
