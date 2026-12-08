/**
 * simple_rpg_engine — 獨立批次 NPC 匯入工具伺服器（tools/batch-npc-importer/）
 * 直接讀寫 <pack>/photos-inbox/npcs/batch/ 並呼叫 scripts/batch-import-npcs.mjs 生成 <pack>/npcs/，預設埠 5182
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  TEMPLATE_CSV_CONTENT,
  normalizeNpcRows,
  parseAppearanceDescription,
  parseCsvTable,
  parseQuestIdList,
  projectLatLonToWorld,
} from '../../src/world/npc-appearance-parser.js';
import { parseNpcBatchBuffer, parseNpcBatchFile } from '../../scripts/lib/parse-spreadsheet.mjs';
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
  writeFileAtomic,
} from '../shared/tool-utils.mjs';

const PUBLIC_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const LEGACY_SAMPLE_CSV = path.join(PROJECT_ROOT, 'tools/batch-npc-importer/data/daan.csv');
const ALLOWED_EXTS = ['.csv', '.tsv', '.xlsx', '.json'];
const CSV_HEADERS = ['名字', '性別', '緯度', '經度', '面向', '預設說的話', '種類', '外表描述', '動作', '行政區', '出現前置任務', '接取後出現任務'];
const VALID_FACING = new Set(['n', 's', 'e', 'w']);
const VALID_ARCHETYPES = new Set(['human', 'cyclist', 'cat', 'dog', 'cow', 'horse', 'pig', 'panda', 'robot', 'plush']);
const VALID_ANIMATIONS = new Set(['none', 'idle', 'wave', 'nod', 'bounce', 'cheer', 'look', 'ride']);

function escapeCsvCell(value) {
  const s = String(value ?? '').replace(/\r?\n/g, ' ').trim();
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function serializeNpcDataCsv(rows) {
  const lines = [CSV_HEADERS.join(',')];
  for (const r of rows) {
    lines.push(
      [
        r.name ?? '',
        r.gender ?? '',
        r.lat ?? '',
        r.lon ?? '',
        r.facing ?? 's',
        r.greeting ?? '',
        r.archetype ?? 'human',
        r.appearance ?? '',
        r.animation ?? 'none',
        r.district ?? 'daan',
        Array.isArray(r.appearAfterQuests)
          ? r.appearAfterQuests.join(';')
          : String(r.appearAfterQuests ?? ''),
        Array.isArray(r.appearOnQuestActive)
          ? r.appearOnQuestActive.join(';')
          : String(r.appearOnQuestActive ?? ''),
      ]
        .map(escapeCsvCell)
        .join(',')
    );
  }
  return `\uFEFF${lines.join('\n')}\n`;
}

function assertDataCsvFileName(rawName) {
  let name = assertSafeEntryName(rawName, { allowUnicode: true });
  if (!name.toLowerCase().endsWith('.csv')) {
    name += '.csv';
  }
  if (name.startsWith('.') || name.startsWith('_')) {
    throw Object.assign(new Error('檔名不可用 . 或 _ 開頭'), { statusCode: 400 });
  }
  return name;
}

function pickRowField(row, keys) {
  for (const k of keys) {
    if (row[k] !== undefined && row[k] !== null) return String(row[k]);
  }
  return '';
}

function normalizeGenderInput(raw) {
  const s = String(raw || '').trim();
  if (!s) return '中性';
  if (s === 'male' || s === 'm') return '男';
  if (s === 'female' || s === 'f') return '女';
  if (s === 'neutral') return '中性';
  return s;
}

function normalizeSingleNpcInput(body) {
  const raw = body && typeof body === 'object' ? body : {};
  const name = String(raw.name ?? raw['名字'] ?? '').trim();
  if (!name) {
    throw Object.assign(new Error('NPC 名字不可為空'), { statusCode: 400 });
  }
  const latRaw = String(raw.lat ?? raw['緯度'] ?? '').trim();
  const lonRaw = String(raw.lon ?? raw['經度'] ?? '').trim();
  if (latRaw && !Number.isFinite(Number(latRaw))) {
    throw Object.assign(new Error('緯度格式無效，請輸入數字'), { statusCode: 400 });
  }
  if (lonRaw && !Number.isFinite(Number(lonRaw))) {
    throw Object.assign(new Error('經度格式無效，請輸入數字'), { statusCode: 400 });
  }
  const rawFacing = String(raw.facing ?? raw['面向'] ?? 's').trim().toLowerCase();
  const facing = VALID_FACING.has(rawFacing) ? rawFacing : 's';
  const rawArch = String(raw.archetype ?? raw['種類'] ?? 'human').trim().toLowerCase();
  const archetype = VALID_ARCHETYPES.has(rawArch) ? rawArch : 'human';
  const rawAnim = String(raw.animation ?? raw['動作'] ?? 'none').trim().toLowerCase();
  const animation = VALID_ANIMATIONS.has(rawAnim) ? rawAnim : 'none';
  const district = String(raw.district ?? raw['行政區'] ?? 'daan').trim().toLowerCase() || 'daan';
  const appearAfterQuests = parseQuestIdList(
    raw.appearAfterQuests ?? raw.appearAfterQuest ?? raw['出現前置任務'] ?? raw['前置任務']
  );
  const appearOnQuestActive = parseQuestIdList(
    raw.appearOnQuestActive ??
      raw.appearAfterAcceptQuests ??
      raw.appearAfterAcceptQuest ??
      raw['接取後出現任務'] ??
      raw['接取出現任務']
  );
  return {
    name,
    gender: normalizeGenderInput(raw.gender ?? raw['性別']),
    lat: latRaw,
    lon: lonRaw,
    facing,
    greeting: String(raw.greeting ?? raw['預設說的話'] ?? '').trim(),
    archetype,
    appearance: String(raw.appearance ?? raw['外表描述'] ?? '').trim(),
    animation,
    district,
    appearAfterQuests,
    appearOnQuestActive,
  };
}

function readDataCsvRows(absPath) {
  if (!fs.existsSync(absPath)) return [];
  const text = fs.readFileSync(absPath, 'utf8');
  const { rows } = parseCsvTable(text);
  return rows.map((r) => ({
    name: pickRowField(r, ['名字', 'name', '名稱']),
    gender: pickRowField(r, ['性別', 'gender']),
    lat: pickRowField(r, ['緯度', 'lat', 'latitude']),
    lon: pickRowField(r, ['經度', 'lon', 'lng', 'longitude']),
    facing: pickRowField(r, ['面向', 'facing']) || 's',
    greeting: pickRowField(r, ['預設說的話', 'greeting', 'text', '對話']),
    archetype: pickRowField(r, ['種類', 'archetype', 'type']) || 'human',
    appearance: pickRowField(r, ['外表描述', 'appearance', 'description']),
    animation: pickRowField(r, ['動作', 'animation']) || 'none',
    district: pickRowField(r, ['行政區', 'district', 'zone']) || 'daan',
    appearAfterQuests: parseQuestIdList(pickRowField(r, ['出現前置任務', '前置任務', 'appearAfterQuests', 'appearAfterQuest'])),
    appearOnQuestActive: parseQuestIdList(
      pickRowField(r, ['接取後出現任務', '接取出現任務', '接取任務後出現', 'appearOnQuestActive', 'appearAfterAcceptQuests'])
    ),
  }));
}

function listProjectZones() {
  const zones = [];
  const manifestPath = path.join(PROJECT_ROOT, 'src/world/scene/data/zones-manifest.js');
  if (fs.existsSync(manifestPath)) {
    const code = fs.readFileSync(manifestPath, 'utf8');
    const matches = code.matchAll(/\{\s*id:\s*['"]([^'"]+)['"]\s*,\s*name:\s*['"]([^'"]+)['"]/g);
    for (const m of matches) {
      zones.push({ id: m[1], name: m[2] });
    }
  }
  return zones;
}

function ensureInitialToolsData(pack) {
  fs.mkdirSync(pack.csvDataDir, { recursive: true });
  const existing = fs
    .readdirSync(pack.csvDataDir, { withFileTypes: true })
    .some((d) => d.isFile() && d.name.toLowerCase().endsWith('.csv') && !d.name.startsWith('.'));
  if (!existing) {
    const targetSample = path.join(pack.csvDataDir, 'starter.csv');
    if (fs.existsSync(LEGACY_SAMPLE_CSV)) {
      const raw = fs.readFileSync(LEGACY_SAMPLE_CSV, 'utf8');
      const finalText = raw.startsWith('\uFEFF') ? raw : `\uFEFF${raw}`;
      writeFileAtomic(targetSample, finalText, 'utf8');
    } else {
      writeFileAtomic(targetSample, `\uFEFF${CSV_HEADERS.join(',')}\n`, 'utf8');
    }
  }
}

async function syncCsvToBatchAndRun(pack, absDataPath, fileName, { force = false, reroll = false } = {}) {
  const content = fs.readFileSync(absDataPath, 'utf8');
  fs.mkdirSync(pack.batchInboxDir, { recursive: true });
  const batchTarget = resolveInside(pack.batchInboxDir, fileName);
  writeFileAtomic(batchTarget, content.startsWith('\uFEFF') ? content : `\uFEFF${content}`, 'utf8');
  const cliArgs = [];
  if (reroll) cliArgs.push('--reroll');
  if (force) cliArgs.push('--force');
  const importResult = await runProjectScript('scripts/batch-import-npcs.mjs', cliArgs);
  const checkResult = importResult.ok ? await runProjectScript('scripts/check.mjs') : null;
  return { importResult, checkResult };
}

function assertBatchFileName(rawName, { forbidTemplatePrefix = false } = {}) {
  const name = assertSafeEntryName(rawName, { allowUnicode: true });
  const lower = name.toLowerCase();
  if (!ALLOWED_EXTS.some((ext) => lower.endsWith(ext))) {
    throw Object.assign(
      new Error(`副檔名僅支援：${ALLOWED_EXTS.join(', ')}`),
      { statusCode: 400 }
    );
  }
  if (name.startsWith('.')) {
    throw Object.assign(new Error('檔名不可為隱藏檔'), { statusCode: 400 });
  }
  if (forbidTemplatePrefix && name.startsWith('_')) {
    throw Object.assign(
      new Error('不可覆寫或刪除 _ 開頭的範本檔案，請另存新檔名'),
      { statusCode: 400 }
    );
  }
  return name;
}

function buildPreviewFromRawItems(items, defaultDistrict = '') {
  return items.map((raw, idx) => {
    const rawLatLon = Array.isArray(raw.latlon) ? raw.latlon : raw.location?.latlon || null;
    const coords = rawLatLon
      ? projectLatLonToWorld(rawLatLon[0], rawLatLon[1])
      : Array.isArray(raw.coords)
        ? raw.coords
        : null;
    const appearAfterQuests = parseQuestIdList(
      raw.appearAfterQuests ?? raw.appearAfterQuest ?? raw['出現前置任務'] ?? raw['前置任務']
    );
    const appearOnQuestActive = parseQuestIdList(
      raw.appearOnQuestActive ??
        raw.appearAfterAcceptQuests ??
        raw.appearAfterAcceptQuest ??
        raw['接取後出現任務'] ??
        raw['接取出現任務']
    );
    const normalizedList = coords
      ? [
          {
            id: raw.id || null,
            name: String(raw.name || `居民-${idx + 1}`).trim(),
            district: String(raw.district || defaultDistrict || 'daan').trim().toLowerCase(),
            ...(rawLatLon ? { latlon: rawLatLon } : {}),
            coords,
            facing: raw.facing || 's',
            archetype: raw.archetype || 'human',
            gender: raw.gender || 'neutral',
            greeting:
              raw.greeting ||
              (typeof raw.interaction === 'string' ? raw.interaction : raw.interaction?.text) ||
              '',
            appearance:
              typeof raw.appearance === 'string'
                ? raw.appearance
                : raw.description || '',
            animation: raw.animation || 'none',
            ...(appearAfterQuests.length > 0 ? { appearAfterQuests } : {}),
            ...(appearOnQuestActive.length > 0 ? { appearOnQuestActive } : {}),
          },
        ]
      : normalizeNpcRows([raw], { defaultDistrict });
    const row = normalizedList[0] || {};
    const look = parseAppearanceDescription(row.appearance || '', {
      archetype: row.archetype,
      gender: row.gender,
      name: row.name,
      explicit: {
        animation: row.animation || 'none',
      },
    });
    return {
      ...row,
      look,
    };
  });
}

function previewTextOrBuffer({ fileName = 'preview.csv', text = '', base64 = '', defaultDistrict = '' }) {
  if (base64) {
    const buf = Buffer.from(String(base64), 'base64');
    const parsed = parseNpcBatchBuffer(buf, fileName);
    return buildPreviewFromRawItems(parsed.items, parsed.defaultDistrict || defaultDistrict);
  }

  const lower = fileName.toLowerCase();
  if (lower.endsWith('.json')) {
    const parsed = JSON.parse(String(text || '{}').replace(/^\uFEFF/, ''));
    const items = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.npcs)
        ? parsed.npcs
        : [];
    const normalized = normalizeNpcRows(items, {
      defaultDistrict: parsed?.district || defaultDistrict,
    });
    return buildPreviewFromRawItems(normalized, parsed?.district || defaultDistrict);
  }

  const { rows } = parseCsvTable(text);
  const normalized = normalizeNpcRows(rows, { defaultDistrict });
  return buildPreviewFromRawItems(normalized, defaultDistrict);
}

export function createBatchNpcApiHandler() {
  return async ({ req, res, url, pathname }) => {
    const pack = getActiveGamePack();
    const csvDataDir = pack.csvDataDir;
    const batchDir = pack.batchInboxDir;
    const dataDirLabel = `${pack.relRoot}/data`;
    const batchDirLabel = `${pack.relRoot}/photos-inbox/npcs/batch`;

    if (req.method === 'GET' && pathname === '/api/quests') {
      const quests = await listProjectQuests();
      sendJson(res, 200, { ok: true, packId: pack.id, quests });
      return true;
    }

    if (req.method === 'GET' && pathname === '/api/zones') {
      sendJson(res, 200, { ok: true, zones: listProjectZones() });
      return true;
    }

    if (req.method === 'GET' && pathname === '/api/data-files') {
      ensureInitialToolsData(pack);
      const files = fs
        .readdirSync(csvDataDir, { withFileTypes: true })
        .filter((d) => d.isFile() && d.name.toLowerCase().endsWith('.csv') && !d.name.startsWith('.') && !d.name.startsWith('_'))
        .map((d) => {
          const abs = path.join(csvDataDir, d.name);
          const stat = fs.statSync(abs);
          const rows = readDataCsvRows(abs);
          return {
            name: d.name,
            rowCount: rows.length,
            size: stat.size,
            updatedAt: stat.mtime.toISOString(),
          };
        })
        .sort((a, b) => a.name.localeCompare(b.name));
      sendJson(res, 200, { ok: true, packId: pack.id, dataDir: dataDirLabel, files });
      return true;
    }

    const dataFileMatch = pathname.match(/^\/api\/data-files\/([^/]+)$/);
    if (dataFileMatch && req.method === 'GET') {
      ensureInitialToolsData(pack);
      const fileName = assertDataCsvFileName(decodeURIComponent(dataFileMatch[1]));
      const absPath = resolveInside(csvDataDir, fileName);
      if (!fs.existsSync(absPath)) {
        sendJson(res, 404, { ok: false, error: `找不到 CSV 檔案：${dataDirLabel}/${fileName}` });
        return true;
      }
      const rows = readDataCsvRows(absPath);
      const text = fs.readFileSync(absPath, 'utf8');
      const preview = previewTextOrBuffer({ fileName, text });
      sendJson(res, 200, { ok: true, packId: pack.id, dataDir: dataDirLabel, fileName, text, rows, preview });
      return true;
    }

    const dataImportMatch = pathname.match(/^\/api\/data-files\/([^/]+)\/import$/);
    if (dataImportMatch && req.method === 'POST') {
      ensureInitialToolsData(pack);
      const fileName = assertDataCsvFileName(decodeURIComponent(dataImportMatch[1]));
      const absPath = resolveInside(csvDataDir, fileName);
      if (!fs.existsSync(absPath)) {
        sendJson(res, 404, { ok: false, error: `找不到 CSV 檔案：${dataDirLabel}/${fileName}` });
        return true;
      }
      const body = await readJsonBody(req);
      const { importResult, checkResult } = await syncCsvToBatchAndRun(pack, absPath, fileName, {
        force: Boolean(body.force),
        reroll: Boolean(body.reroll),
      });
      sendJson(res, importResult.ok ? 200 : 500, {
        ok: importResult.ok && (!checkResult || checkResult.ok),
        dataDir: dataDirLabel,
        fileName,
        importResult,
        checkResult,
      });
      return true;
    }

    const dataRowsMatch = pathname.match(/^\/api\/data-files\/([^/]+)\/rows$/);
    if (dataRowsMatch && req.method === 'POST') {
      ensureInitialToolsData(pack);
      const fileName = assertDataCsvFileName(decodeURIComponent(dataRowsMatch[1]));
      const absPath = resolveInside(csvDataDir, fileName);
      const body = await readJsonBody(req);
      const npcRow = normalizeSingleNpcInput(body.npc || body);
      const rows = readDataCsvRows(absPath);
      rows.push(npcRow);
      const csvText = serializeNpcDataCsv(rows);
      writeFileAtomic(absPath, csvText, 'utf8');
      const preview = previewTextOrBuffer({ fileName, text: csvText });

      let importResult = null;
      let checkResult = null;
      if (body.syncToGame) {
        const synced = await syncCsvToBatchAndRun(pack, absPath, fileName, {
          force: Boolean(body.force),
          reroll: Boolean(body.reroll),
        });
        importResult = synced.importResult;
        checkResult = synced.checkResult;
      }
      sendJson(res, !importResult || importResult.ok ? 200 : 500, {
        ok: (!importResult || importResult.ok) && (!checkResult || checkResult.ok),
        dataDir: dataDirLabel,
        fileName,
        rowIndex: rows.length - 1,
        rows,
        preview,
        importResult,
        checkResult,
      });
      return true;
    }

    const dataRowIdxMatch = pathname.match(/^\/api\/data-files\/([^/]+)\/rows\/(\d+)$/);
    if (dataRowIdxMatch) {
      ensureInitialToolsData(pack);
      const fileName = assertDataCsvFileName(decodeURIComponent(dataRowIdxMatch[1]));
      const rowIndex = Number(dataRowIdxMatch[2]);
      const absPath = resolveInside(csvDataDir, fileName);
      if (!fs.existsSync(absPath)) {
        sendJson(res, 404, { ok: false, error: `找不到 CSV 檔案：${dataDirLabel}/${fileName}` });
        return true;
      }
      const rows = readDataCsvRows(absPath);
      if (!Number.isInteger(rowIndex) || rowIndex < 0 || rowIndex >= rows.length) {
        sendJson(res, 404, { ok: false, error: `找不到列索引 #${rowIndex}` });
        return true;
      }

      if (req.method === 'PUT') {
        const body = await readJsonBody(req);
        rows[rowIndex] = normalizeSingleNpcInput(body.npc || body);
        const csvText = serializeNpcDataCsv(rows);
        writeFileAtomic(absPath, csvText, 'utf8');
        const preview = previewTextOrBuffer({ fileName, text: csvText });
        let importResult = null;
        let checkResult = null;
        if (body.syncToGame) {
          const synced = await syncCsvToBatchAndRun(pack, absPath, fileName, {
            force: Boolean(body.force),
            reroll: Boolean(body.reroll),
          });
          importResult = synced.importResult;
          checkResult = synced.checkResult;
        }
        sendJson(res, !importResult || importResult.ok ? 200 : 500, {
          ok: (!importResult || importResult.ok) && (!checkResult || checkResult.ok),
          dataDir: dataDirLabel,
          fileName,
          rowIndex,
          rows,
          preview,
          importResult,
          checkResult,
        });
        return true;
      }

      if (req.method === 'DELETE') {
        const body = await readJsonBody(req);
        const shouldSync =
          Boolean(body.syncToGame) ||
          url?.searchParams?.get('syncToGame') === '1' ||
          url?.searchParams?.get('sync') === '1';

        rows.splice(rowIndex, 1);
        const csvText = serializeNpcDataCsv(rows);
        writeFileAtomic(absPath, csvText, 'utf8');
        const preview = previewTextOrBuffer({ fileName, text: csvText });

        let importResult = null;
        let checkResult = null;
        if (shouldSync) {
          const synced = await syncCsvToBatchAndRun(pack, absPath, fileName, {
            force: Boolean(body.force),
            reroll: Boolean(body.reroll),
          });
          importResult = synced.importResult;
          checkResult = synced.checkResult;
        }
        sendJson(res, !importResult || importResult.ok ? 200 : 500, {
          ok: (!importResult || importResult.ok) && (!checkResult || checkResult.ok),
          dataDir: dataDirLabel,
          fileName,
          rows,
          preview,
          importResult,
          checkResult,
        });
        return true;
      }
    }

    if (req.method === 'GET' && pathname === '/api/template') {
      sendJson(res, 200, { ok: true, csv: TEMPLATE_CSV_CONTENT });
      return true;
    }

    if (req.method === 'GET' && pathname === '/api/files') {
      fs.mkdirSync(batchDir, { recursive: true });
      const files = fs
        .readdirSync(batchDir, { withFileTypes: true })
        .filter(
          (d) =>
            d.isFile() &&
            !d.name.startsWith('.') &&
            ALLOWED_EXTS.some((ext) => d.name.toLowerCase().endsWith(ext))
        )
        .map((d) => ({
          name: d.name,
          isTemplate: d.name.startsWith('_'),
          size: fs.statSync(path.join(batchDir, d.name)).size,
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
      sendJson(res, 200, { ok: true, packId: pack.id, batchDir: batchDirLabel, files });
      return true;
    }

    if (req.method === 'POST' && pathname === '/api/preview') {
      const body = await readJsonBody(req);
      const preview = previewTextOrBuffer({
        fileName: body.fileName || 'preview.csv',
        text: body.text || '',
        base64: body.base64 || '',
        defaultDistrict: body.defaultDistrict || '',
      });
      sendJson(res, 200, { ok: true, count: preview.length, preview });
      return true;
    }

    if (req.method === 'POST' && pathname === '/api/save-and-import') {
      const body = await readJsonBody(req);
      const fileName = assertBatchFileName(body.fileName, { forbidTemplatePrefix: true });
      fs.mkdirSync(batchDir, { recursive: true });
      const absPath = resolveInside(batchDir, fileName);

      if (body.base64) {
        writeFileAtomic(absPath, Buffer.from(String(body.base64), 'base64'));
      } else {
        const text = String(body.text || '');
        const finalText =
          fileName.toLowerCase().endsWith('.csv') && !text.startsWith('\uFEFF')
            ? `\uFEFF${text}`
            : text;
        writeFileAtomic(absPath, finalText, 'utf8');
        if (fileName.toLowerCase().endsWith('.csv') && csvDataDir) {
          const matchingDataCsv = resolveInside(csvDataDir, fileName);
          if (fs.existsSync(matchingDataCsv)) {
            writeFileAtomic(matchingDataCsv, finalText, 'utf8');
          }
        }
      }

      const cliArgs = [];
      if (body.reroll) cliArgs.push('--reroll');
      if (body.force) cliArgs.push('--force');
      if (body.dryRun) cliArgs.push('--dry-run');

      const importRes = await runProjectScript('scripts/batch-import-npcs.mjs', cliArgs);
      const checkRes = importRes.ok && !body.dryRun ? await runProjectScript('scripts/check.mjs') : null;
      sendJson(res, importRes.ok ? 200 : 500, {
        ok: importRes.ok && (checkRes ? checkRes.ok : true),
        batchDir: batchDirLabel,
        fileName,
        importResult: importRes,
        checkResult: checkRes,
      });
      return true;
    }

    if (req.method === 'POST' && pathname === '/api/run-batch') {
      const body = await readJsonBody(req);
      const cliArgs = [];
      if (body.reroll) cliArgs.push('--reroll');
      if (body.force) cliArgs.push('--force');
      if (body.dryRun) cliArgs.push('--dry-run');
      const importRes = await runProjectScript('scripts/batch-import-npcs.mjs', cliArgs);
      const checkRes = importRes.ok && !body.dryRun ? await runProjectScript('scripts/check.mjs') : null;
      sendJson(res, importRes.ok ? 200 : 500, {
        ok: importRes.ok && (checkRes ? checkRes.ok : true),
        importResult: importRes,
        checkResult: checkRes,
      });
      return true;
    }

    const fileMatch = pathname.match(/^\/api\/files\/([^/]+)$/);
    if (fileMatch) {
      const fileName = assertBatchFileName(decodeURIComponent(fileMatch[1]), {
        forbidTemplatePrefix: req.method === 'DELETE',
      });
      const absPath = resolveInside(batchDir, fileName);
      if (!fs.existsSync(absPath)) {
        sendJson(res, 404, { ok: false, error: `找不到檔案：${fileName}` });
        return true;
      }

      if (req.method === 'GET') {
        const isBinary = fileName.toLowerCase().endsWith('.xlsx');
        const parsed = parseNpcBatchFile(absPath);
        const preview = buildPreviewFromRawItems(parsed.items, parsed.defaultDistrict);
        sendJson(res, 200, {
          ok: true,
          fileName,
          isBinary,
          text: isBinary ? '' : fs.readFileSync(absPath, 'utf8'),
          preview,
        });
        return true;
      }

      if (req.method === 'DELETE') {
        fs.unlinkSync(absPath);
        const importRes = await runProjectScript('scripts/batch-import-npcs.mjs');
        const checkRes = importRes.ok ? await runProjectScript('scripts/check.mjs') : null;
        sendJson(res, importRes.ok ? 200 : 500, {
          ok: importRes.ok && (!checkRes || checkRes.ok),
          fileName,
          importResult: importRes,
          checkResult: checkRes,
        });
        return true;
      }
    }

    return false;
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  startToolServer({
    name: 'simple_rpg_engine・獨立批次 NPC 匯入工具',
    defaultPort: 5182,
    publicDir: PUBLIC_DIR,
    handleApi: createBatchNpcApiHandler(),
  });
}
