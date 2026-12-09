/**
 * simple_rpg_engine — 整合內容製作工坊伺服器（tools/studio/）
 * 整合「遊戲資料包管理（game-packs/）」、「NPC 管理」、「任務編輯器」、「3D 建模工作台」，預設埠 5180
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  listGamePacks,
  readGameJson,
  readPacksCatalog,
  resolveGamePack,
  scaffoldGamePack,
  writeActivePackId,
  writeGameJson,
  writePacksCatalog,
} from '../../scripts/lib/game-pack-config.mjs';
import { projectLatLonToWorld } from '../../src/world/npc-appearance-parser.js';
import { getBuiltinBusStops } from '../../src/world/scene/data/bus-network.js';
import { getActiveMrtStations } from '../../src/world/scene/data/taipei-mrt.js';
import { ZONES_MANIFEST, findZoneAtPoint } from '../../src/world/scene/data/zones-manifest.js';
import { createBatchNpcApiHandler } from '../batch-npc-importer/server.mjs';
import { createModelBuilderApiHandler } from '../model-builder/server.mjs';
import { createQuestEditorApiHandler } from '../quest-editor/server.mjs';
import {
  PROJECT_ROOT,
  getActiveGamePack,
  readJsonBody,
  runProjectScript,
  sendJson,
  startToolServer,
} from '../shared/tool-utils.mjs';

const PUBLIC_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');

function listDirIds(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

function collectPackEditorMeta(pack) {
  const playerModels = [
    ...new Set([
      ...listDirIds(path.join(PROJECT_ROOT, 'src/actors/player-models')),
      ...(pack?.playerModelsDir ? listDirIds(pack.playerModelsDir) : []),
    ]),
  ].sort();

  const objects = [];
  const rooms = [];
  const seenObj = new Set();
  const objRoots = [
    ...(pack?.objectsDir ? [pack.objectsDir] : []),
    path.join(PROJECT_ROOT, 'src/world/objects'),
  ];
  for (const objRoot of objRoots) {
    if (!fs.existsSync(objRoot)) continue;
    for (const entry of fs.readdirSync(objRoot, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const idxPath = path.join(objRoot, entry.name, 'index.js');
      if (!fs.existsSync(idxPath)) continue;
      const code = fs.readFileSync(idxPath, 'utf8');
      const id = code.match(/\bid:\s*['"]([^'"]+)['"]/)?.[1] || entry.name;
      const name = code.match(/\bname:\s*['"]([^'"]+)['"]/)?.[1] || entry.name;
      if (!seenObj.has(id)) {
        seenObj.add(id);
        objects.push({ id, name });
      }
      const intPath = path.join(objRoot, entry.name, 'interior.js');
      if (fs.existsSync(intPath)) {
        const intCode = fs.readFileSync(intPath, 'utf8');
        const roomId = intCode.match(/\bid:\s*['"]([^'"]+)['"]/)?.[1] || `${id}-interior`;
        const roomName = intCode.match(/\bname:\s*['"]([^'"]+)['"]/)?.[1] || name;
        const floors = Math.max(1, Number(intCode.match(/\bfloors:\s*(\d+)/)?.[1]) || 1);
        rooms.push({ id: roomId, name: roomName, objectId: id, floors });
      }
    }
  }

  const quests = [];
  if (pack?.questsDir && fs.existsSync(pack.questsDir)) {
    const files = fs
      .readdirSync(pack.questsDir)
      .filter((f) => f.endsWith('.json') && !f.startsWith('.'))
      .sort((a, b) => a.localeCompare(b));
    for (const file of files) {
      try {
        const parsed = JSON.parse(
          fs.readFileSync(path.join(pack.questsDir, file), 'utf8').replace(/^\uFEFF/, '')
        );
        const list = Array.isArray(parsed) ? parsed : [parsed];
        for (const q of list) {
          if (!q?.id) continue;
          quests.push({
            id: String(q.id).trim(),
            title: String(q.title || q.id).trim(),
            category: String(q.category || 'side').trim(),
          });
        }
      } catch {
        // 忽略格式異常之任務檔
      }
    }
  }

  const transitMeta = {
    zones: ZONES_MANIFEST.map((z) => ({
      id: z.id,
      name: z.name,
      shortName: z.shortName || z.name,
    })),
    mrtStations: getActiveMrtStations().map((st) => ({
      key: `mrt:${st.id}`,
      id: st.id,
      name: st.name,
      codes: st.codes || [],
      zoneId: findZoneAtPoint(st.pos[0], st.pos[1], 40)?.id || null,
    })),
    busStops: getBuiltinBusStops().map((s) => ({
      key: `bus:${s.id}`,
      id: s.id,
      name: s.name,
      districtLabel: s.districtLabel || '',
      zoneId: findZoneAtPoint(s.pos[0], s.pos[1], 40)?.id || null,
    })),
  };

  return { playerModels, objects, rooms, quests, transitMeta };
}

function buildPackSummaryPayload() {
  const active = getActiveGamePack();
  const config = readGameJson(active.rootDir, active.id);
  const packs = listGamePacks();
  const catalog = readPacksCatalog();
  const meta = collectPackEditorMeta(active);
  return {
    ok: true,
    activePackId: active.id,
    activeRelRoot: active.relRoot,
    config,
    packs,
    catalog,
    ...meta,
  };
}

export function createStudioApiHandler() {
  const npcHandler = createBatchNpcApiHandler();
  const questHandler = createQuestEditorApiHandler();
  const modelHandler = createModelBuilderApiHandler();

  const routes = [
    { prefix: '/api/npcs', handler: npcHandler },
    { prefix: '/api/quests', handler: questHandler },
    { prefix: '/api/models', handler: modelHandler },
  ];

  return async ({ req, res, url, pathname }) => {
    if (req.method === 'GET' && pathname === '/api/health') {
      const pack = getActiveGamePack();
      sendJson(res, 200, {
        ok: true,
        app: 'simple-rpg-engine-studio',
        activePackId: pack.id,
        modules: ['pack', 'npcs', 'quests', 'models'],
      });
      return true;
    }

    if (req.method === 'GET' && pathname === '/api/pack') {
      sendJson(res, 200, buildPackSummaryPayload());
      return true;
    }

    if (req.method === 'POST' && pathname === '/api/pack/project-gps') {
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

    if (req.method === 'POST' && pathname === '/api/pack/switch') {
      const body = await readJsonBody(req);
      const targetPack = resolveGamePack({ pack: body.packId });
      if (!fs.existsSync(targetPack.rootDir)) {
        sendJson(res, 404, { ok: false, error: `找不到資料包：${targetPack.id}` });
        return true;
      }
      writeActivePackId(body.packId);
      sendJson(res, 200, buildPackSummaryPayload());
      return true;
    }

    if (req.method === 'POST' && pathname === '/api/pack/create') {
      const body = await readJsonBody(req);
      const created = scaffoldGamePack(body.id, {
        title: body.title,
        subtitle: body.subtitle,
        description: body.description,
        x: body.x,
        y: body.y,
        z: body.z,
        zoneName: body.zoneName,
        defaultModelId: body.defaultModelId,
        activate: body.activate !== false,
      });
      sendJson(res, 201, {
        ...buildPackSummaryPayload(),
        createdId: created.id,
      });
      return true;
    }

    if (req.method === 'PUT' && pathname === '/api/pack/config') {
      const body = await readJsonBody(req);
      const active = getActiveGamePack();
      const saved = writeGameJson(active.rootDir, body.config || body, active.id);
      const checkRes = body.runCheck !== false ? await runProjectScript('scripts/check.mjs') : null;
      sendJson(res, 200, {
        ...buildPackSummaryPayload(),
        config: saved,
        check: checkRes,
      });
      return true;
    }

    if (req.method === 'PUT' && pathname === '/api/pack/catalog') {
      const body = await readJsonBody(req);
      const saved = writePacksCatalog(body.catalog || body);
      const checkRes = body.runCheck !== false ? await runProjectScript('scripts/check.mjs') : null;
      sendJson(res, 200, {
        ...buildPackSummaryPayload(),
        catalog: saved,
        check: checkRes,
      });
      return true;
    }

    for (const { prefix, handler } of routes) {
      if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
        const subPath = pathname.slice(prefix.length) || '/';
        const mappedPath = subPath === '/' ? '/api' : `/api${subPath}`;
        return handler({ req, res, url, pathname: mappedPath });
      }
    }

    return false;
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  startToolServer({
    name: 'simple_rpg_engine・整合內容製作工坊',
    defaultPort: 5180,
    publicDir: PUBLIC_DIR,
    handleApi: createStudioApiHandler(),
  });
}
