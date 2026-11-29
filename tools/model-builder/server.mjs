/**
 * simple_rpg_engine — 獨立 3D 建模工作台工具伺服器（tools/model-builder/）
 * 直接讀寫 photos-inbox/(models|npcs|player)/info.json 與參考照片，並執行 sync-inbox / new-* / check，預設埠 5183
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PROJECT_ROOT,
  assertSafeEntryName,
  getActiveGamePack,
  listProjectQuests,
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
  return async ({ req, res, pathname }) => {
    const pack = getActiveGamePack();

    if (req.method === 'GET' && pathname === '/api/workspace') {
      const quests = await listProjectQuests();
      sendJson(res, 200, {
        ok: true,
        packId: pack.id,
        relRoot: pack.relRoot,
        modelsInbox: listInboxFolders(pack.modelsInboxDir),
        npcsInbox: listInboxFolders(pack.npcsInboxDir, { ignoreDirs: new Set(['batch']) }),
        playerInbox: listInboxFolders(pack.playerInboxDir),
        builtObjects: listMergedModules(pack.objectsDir, 'src/world/objects'),
        builtPlayers: listMergedModules(pack.playerModelsDir, 'src/actors/player-models'),
        quests,
      });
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
      const folder = assertSafeEntryName(body.folder, { allowUnicode: true });
      if (folder.startsWith('_') || folder.startsWith('.') || folder.toLowerCase() === 'batch') {
        sendJson(res, 400, { ok: false, error: '無效的 NPC 收件匣資料夾名稱' });
        return true;
      }
      const targetDir = resolveInside(pack.npcsInboxDir, folder);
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
        folder,
        savedPhotos,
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
