/**
 * 遊戲資料包（Game Data Pack）解析、設定正規化與腳手架工具（純 Node ESM，無 import-time 副作用）
 * 將遊戲專屬資料（任務、NPC、主角模型、主角的家、起始位置與照片建模收件匣）與主程式完全分離
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const PROJECT_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..'
);
export const GAME_PACKS_DIR = path.join(PROJECT_ROOT, 'game-packs');
export const ACTIVE_PACK_CONFIG_PATH = path.join(GAME_PACKS_DIR, 'active-pack.json');
export const PACKS_CATALOG_PATH = path.join(GAME_PACKS_DIR, 'packs.json');
export const DEFAULT_PACK_ID = 'bread-adventure';
export const STANDALONE_MODES = new Set(['none', 'standalone', 'default']);
export const PACK_SLUG_REGEX = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const VALID_VISUAL_THEMES = ['shinkai', 'ghibli', 'ghibli-4tone', 'ghibli-oil'];

export const DEFAULT_PACKS_CATALOG = {
  schemaVersion: 1,
  landingTitle: '3D 實景探險遊戲大廳',
  landingSubtitle: '選擇一款遊戲資料包，展開你的吉卜力手繪 3D 冒險旅程',
  includeStandalone: false,
  packs: [],
};

export const DEFAULT_GAME_CONFIG = {
  schemaVersion: 1,
  id: 'standalone',
  title: 'simple_rpg_engine',
  subtitle: '3D 實景探索引擎・預設參考模型',
  badge: 'simple_rpg_engine・參考模式',
  returningBadge: 'simple_rpg_engine・歡迎回來',
  welcomeTitle: '歡迎來到 simple_rpg_engine',
  description: '目前以 simple_rpg_engine 純主程式引擎獨立運行（內建預設參考主角 default-hero、參考涼亭 sample-pavilion 與共享台灣實景底圖）。',
  saveNamespace: 'simple_rpg_engine_ref',
  screenshotPrefix: 'simple-rpg-engine',
  player: {
    defaultModelId: 'default-hero',
    startPosition: {
      x: 0,
      y: 0,
      z: 0,
      yaw: Math.PI,
      zoneName: '大安區・民輝公園',
      locationLabel: '臺北市大安區・民輝公園 (0, 0)',
      roomId: 'world',
      floor: 1,
    },
  },
  home: {
    objectId: '',
    roomId: '',
    name: '',
    floor: 1,
    coords: null,
  },
  camera: {
    yaw: 0,
    pitch: 0.4,
    distance: 13.5,
  },
  transitLocks: {
    zones: {},
    stations: {},
  },
  visualTheme: 'shinkai',
  victory: {
    style: 'cheer',
    triggerQuestId: '',
    badge: '',
    title: '',
    message: '',
    stage: null,
  },
};

function writeAtomic(filePath, content, encoding = 'utf8') {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, content, encoding);
  fs.renameSync(tmpPath, filePath);
}

export function assertSafePackId(rawId) {
  const s = String(rawId || '').trim().toLowerCase();
  if (!s || !PACK_SLUG_REGEX.test(s) || s.includes('..') || s.startsWith('_')) {
    throw Object.assign(new Error('資料包 ID 僅允許小寫英數與連字號（kebab-case）'), {
      statusCode: 400,
    });
  }
  return s;
}

export function normalizeTransitLockRule(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const requireQuests = [
    ...new Set(
      (Array.isArray(raw.requireQuests) ? raw.requireQuests : [])
        .map((s) => String(s || '').trim())
        .filter(Boolean)
    ),
  ];
  if (requireQuests.length === 0) return null;
  return {
    requireQuests,
    match: raw.match === 'any' ? 'any' : 'all',
  };
}

export function normalizeTransitLocks(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const zones = {};
  const stations = {};

  if (src.zones && typeof src.zones === 'object') {
    for (const [k, v] of Object.entries(src.zones)) {
      const key = String(k || '').trim();
      if (!key) continue;
      const rule = normalizeTransitLockRule(v);
      if (rule) zones[key] = rule;
    }
  }

  if (src.stations && typeof src.stations === 'object') {
    for (const [k, v] of Object.entries(src.stations)) {
      const key = String(k || '').trim();
      if (!key) continue;
      const rule = normalizeTransitLockRule(v);
      if (rule) stations[key] = rule;
    }
  }

  return { zones, stations };
}

function normalizeNumPair(raw, fallback) {
  if (!Array.isArray(raw) || raw.length < 2) return [...fallback];
  const a = Number(raw[0]);
  const b = Number(raw[1]);
  return [Number.isFinite(a) ? a : fallback[0], Number.isFinite(b) ? b : fallback[1]];
}

function normalizeNumVec3(raw, fallback) {
  if (!Array.isArray(raw) || raw.length < 3) return [...fallback];
  const a = Number(raw[0]);
  const b = Number(raw[1]);
  const c = Number(raw[2]);
  return [
    Number.isFinite(a) ? a : fallback[0],
    Number.isFinite(b) ? b : fallback[1],
    Number.isFinite(c) ? c : fallback[2],
  ];
}

export function normalizeVictoryStage(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const roomId = String(raw.roomId || '').trim();
  if (!roomId) return null;
  const rawFloor = raw.floor;
  const floor =
    String(rawFloor || '').trim().toUpperCase() === 'RF'
      ? 'RF'
      : Number.isFinite(Number(rawFloor))
        ? Math.max(1, Math.round(Number(rawFloor)))
        : 1;
  const yawNum = Number(raw.playerYaw);
  return {
    roomId,
    floor,
    playerPos: normalizeNumPair(raw.playerPos, [0, 0]),
    playerYaw: Number.isFinite(yawNum) ? yawNum : 0,
    centerPos: normalizeNumPair(raw.centerPos, [0, 0]),
    cakePos: normalizeNumPair(raw.cakePos, [0, 1]),
    cameraPos: normalizeNumVec3(raw.cameraPos, [0, 2.2, 4.5]),
    cameraTarget: normalizeNumVec3(raw.cameraTarget, [0, 0.7, 0]),
    balloons: raw.balloons !== false,
  };
}

export function normalizeVictoryConfig(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  return {
    style: src.style === 'birthday' ? 'birthday' : 'cheer',
    triggerQuestId: String(src.triggerQuestId || '').trim(),
    badge: String(src.badge || '').trim(),
    title: String(src.title || '').trim(),
    message: String(src.message || '').trim(),
    stage: normalizeVictoryStage(src.stage),
  };
}

export function normalizeGameConfig(raw = {}, fallbackId = 'custom-world') {
  const src = raw && typeof raw === 'object' ? raw : {};
  const id = String(src.id || fallbackId || DEFAULT_GAME_CONFIG.id).trim() || DEFAULT_GAME_CONFIG.id;
  const title = String(src.title || id).trim();
  const rawPlayer = src.player && typeof src.player === 'object' ? src.player : {};
  const rawStart =
    rawPlayer.startPosition && typeof rawPlayer.startPosition === 'object'
      ? rawPlayer.startPosition
      : {};
  const rawHome = src.home && typeof src.home === 'object' ? src.home : {};
  const rawCam = src.camera && typeof src.camera === 'object' ? src.camera : {};

  const sx = Number(rawStart.x);
  const sy = Number(rawStart.y);
  const sz = Number(rawStart.z);
  const syaw = Number(rawStart.yaw);
  const startX = Number.isFinite(sx) ? sx : 0;
  const startY = Number.isFinite(sy) ? sy : 0;
  const startZ = Number.isFinite(sz) ? sz : 0;
  const startYaw = Number.isFinite(syaw) ? syaw : Math.PI;
  const startZone = String(rawStart.zoneName || '大安區・民輝公園').trim() || '大安區・民輝公園';
  const startRoomId = String(rawStart.roomId || 'world').trim() || 'world';
  const rawFloor = rawStart.floor;
  const startFloor =
    String(rawFloor || '').trim().toUpperCase() === 'RF'
      ? 'RF'
      : Number.isFinite(Number(rawFloor))
        ? Math.max(1, Math.round(Number(rawFloor)))
        : 1;

  const camYaw = Number(rawCam.yaw);
  const camPitch = Number(rawCam.pitch);
  const camDist = Number(rawCam.distance);

  const safeNamespaceRaw = String(src.saveNamespace || id).trim();
  const saveNamespace = safeNamespaceRaw.replace(/[^a-zA-Z0-9_-]/g, '_') || 'game_world';

  const homeCoords =
    Array.isArray(rawHome.coords) &&
    rawHome.coords.length >= 2 &&
    Number.isFinite(Number(rawHome.coords[0])) &&
    Number.isFinite(Number(rawHome.coords[1]))
      ? [Number(rawHome.coords[0]), Number(rawHome.coords[1])]
      : null;

  const homeFloor =
    String(rawHome.floor || '').trim().toUpperCase() === 'RF'
      ? 'RF'
      : Number.isFinite(Number(rawHome.floor))
        ? Math.max(1, Math.round(Number(rawHome.floor)))
        : 1;

  return {
    schemaVersion: 1,
    id,
    title,
    subtitle: String(src.subtitle || `${title} — 3D 實景探索世界`).trim(),
    badge: String(src.badge || `${title}・3D 實景探索`).trim(),
    returningBadge: String(src.returningBadge || `${title}・歡迎回來`).trim(),
    welcomeTitle: String(src.welcomeTitle || `歡迎來到${title}`).trim(),
    description: String(
      src.description ||
        `你將從 ${startZone} (${startX}, ${startZ}) 出發，拜訪街坊 NPC、搭大眾運輸跨生活圈探索並完成專屬任務！`
    ).trim(),
    saveNamespace,
    screenshotPrefix: String(src.screenshotPrefix || id).trim() || id,
    player: {
      defaultModelId: String(rawPlayer.defaultModelId || 'default-hero').trim() || 'default-hero',
      startPosition: {
        x: startX,
        y: startY,
        z: startZ,
        yaw: startYaw,
        zoneName: startZone,
        locationLabel:
          String(rawStart.locationLabel || `${startZone} (${startX}, ${startZ})`).trim(),
        roomId: startRoomId,
        floor: startFloor,
      },
    },
    home: {
      objectId: String(rawHome.objectId || '').trim(),
      roomId: String(rawHome.roomId || '').trim(),
      name: String(rawHome.name || '').trim(),
      floor: homeFloor,
      coords: homeCoords,
    },
    camera: {
      yaw: Number.isFinite(camYaw) ? camYaw : 0,
      pitch: Number.isFinite(camPitch) ? camPitch : 0.4,
      distance: Number.isFinite(camDist) ? camDist : 13.5,
    },
    transitLocks: normalizeTransitLocks(src.transitLocks),
    visualTheme: VALID_VISUAL_THEMES.includes(String(src.visualTheme || '').trim())
      ? String(src.visualTheme).trim()
      : 'shinkai',
    victory: normalizeVictoryConfig(src.victory),
  };
}

export function readActivePackId() {
  if (fs.existsSync(ACTIVE_PACK_CONFIG_PATH)) {
    try {
      const parsed = JSON.parse(
        fs.readFileSync(ACTIVE_PACK_CONFIG_PATH, 'utf8').replace(/^\uFEFF/, '')
      );
      if (parsed?.activePack && String(parsed.activePack).trim()) {
        return String(parsed.activePack).trim();
      }
    } catch {
      // 忽略異常並退回預設資料包
    }
  }
  return DEFAULT_PACK_ID;
}

export function writeActivePackId(packIdOrPath) {
  const raw = String(packIdOrPath || '').trim();
  if (!raw) throw Object.assign(new Error('資料包名稱不可為空'), { statusCode: 400 });
  const isPathLike = path.isAbsolute(raw) || raw.includes('/') || raw.includes('\\');
  const value = isPathLike ? path.resolve(raw) : assertSafePackId(raw);
  writeAtomic(
    ACTIVE_PACK_CONFIG_PATH,
    `${JSON.stringify({ activePack: value }, null, 2)}\n`,
    'utf8'
  );
  return value;
}

export function readGameJson(packDir, fallbackId = 'standalone') {
  if (!packDir) {
    return fallbackId === 'standalone'
      ? structuredClone(DEFAULT_GAME_CONFIG)
      : normalizeGameConfig({}, fallbackId);
  }
  const gameJsonPath = path.join(packDir, 'game.json');
  if (!fs.existsSync(gameJsonPath)) {
    return fallbackId === 'standalone'
      ? structuredClone(DEFAULT_GAME_CONFIG)
      : normalizeGameConfig({}, fallbackId);
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(gameJsonPath, 'utf8').replace(/^\uFEFF/, ''));
    return normalizeGameConfig(parsed, fallbackId);
  } catch {
    return normalizeGameConfig({}, fallbackId);
  }
}

export function writeGameJson(packDir, config, fallbackId = 'custom-world') {
  const normalized = normalizeGameConfig(config, fallbackId);
  const gameJsonPath = path.join(packDir, 'game.json');
  writeAtomic(gameJsonPath, `${JSON.stringify(normalized, null, 2)}\n`, 'utf8');
  return normalized;
}

function makeStandalonePackResult() {
  return {
    id: 'standalone',
    mode: 'standalone',
    exists: false,
    rootDir: null,
    relRoot: '',
    isExternal: false,
    gameJsonPath: null,
    questsDir: null,
    npcsDir: null,
    objectsDir: null,
    playerModelsDir: null,
    photosInboxDir: null,
    modelsInboxDir: null,
    npcsInboxDir: null,
    batchInboxDir: null,
    playerInboxDir: null,
    sceneInboxDir: null,
    csvDataDir: null,
    syncCachePath: null,
    batchCachePath: null,
  };
}

export function resolveGamePack({
  env = process.env,
  pack = null,
  standalone = false,
  allowMissing = false,
} = {}) {
  const envVal = String(env?.GAME_PACK || '').trim();
  const explicitVal = pack !== null && pack !== undefined ? String(pack).trim() : '';
  const candidate = explicitVal || envVal;
  if (standalone || STANDALONE_MODES.has(candidate.toLowerCase())) {
    return makeStandalonePackResult();
  }

  const requested = candidate || readActivePackId();
  if (STANDALONE_MODES.has(requested.toLowerCase())) {
    return makeStandalonePackResult();
  }

  const isPathLike =
    path.isAbsolute(requested) || requested.includes('/') || requested.includes('\\');

  let rootDir;
  let id;
  let isExternal = false;

  if (isPathLike) {
    rootDir = path.resolve(PROJECT_ROOT, requested);
    id = path.basename(rootDir) || 'external-pack';
    const relFromPacks = path.relative(GAME_PACKS_DIR, rootDir);
    isExternal = relFromPacks.startsWith('..') || path.isAbsolute(relFromPacks);
  } else {
    id = assertSafePackId(requested);
    rootDir = path.resolve(GAME_PACKS_DIR, id);
    const rel = path.relative(GAME_PACKS_DIR, rootDir);
    if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
      throw Object.assign(new Error('拒絕跨出 game-packs 目錄'), { statusCode: 400 });
    }
  }

  const exists = fs.existsSync(rootDir);
  if (!exists && allowMissing) {
    return makeStandalonePackResult();
  }

  const photosInboxDir = path.join(rootDir, 'photos-inbox');
  const npcsInboxDir = path.join(photosInboxDir, 'npcs');
  const batchInboxDir = path.join(npcsInboxDir, 'batch');

  return {
    id,
    mode: 'pack',
    exists,
    rootDir,
    relRoot: path.relative(PROJECT_ROOT, rootDir).replace(/\\/g, '/') || id,
    isExternal,
    gameJsonPath: path.join(rootDir, 'game.json'),
    questsDir: path.join(rootDir, 'quests'),
    npcsDir: path.join(rootDir, 'npcs'),
    objectsDir: path.join(rootDir, 'objects'),
    playerModelsDir: path.join(rootDir, 'player-models'),
    photosInboxDir,
    modelsInboxDir: path.join(photosInboxDir, 'models'),
    npcsInboxDir,
    batchInboxDir,
    playerInboxDir: path.join(photosInboxDir, 'player'),
    sceneInboxDir: path.join(photosInboxDir, 'scene'),
    csvDataDir: path.join(rootDir, 'data'),
    syncCachePath: path.join(photosInboxDir, '.sync-cache.json'),
    batchCachePath: path.join(batchInboxDir, '.batch-cache.json'),
  };
}

export function listGamePacks() {
  if (!fs.existsSync(GAME_PACKS_DIR)) return [];
  const activeRaw = readActivePackId();
  const entries = fs.readdirSync(GAME_PACKS_DIR, { withFileTypes: true });
  return entries
    .filter((d) => d.isDirectory() && !d.name.startsWith('.') && !d.name.startsWith('_'))
    .map((d) => {
      const packDir = path.join(GAME_PACKS_DIR, d.name);
      const config = readGameJson(packDir, d.name);
      return {
        id: d.name,
        title: config.title,
        subtitle: config.subtitle,
        active: activeRaw === d.name || path.resolve(activeRaw) === path.resolve(packDir),
        relRoot: path.relative(PROJECT_ROOT, packDir).replace(/\\/g, '/'),
        config,
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function scaffoldGamePack(packId, opts = {}) {
  const id = assertSafePackId(packId);
  const packDir = path.join(GAME_PACKS_DIR, id);
  if (fs.existsSync(packDir)) {
    throw Object.assign(new Error(`遊戲資料包 "${id}" 已經存在`), { statusCode: 409 });
  }

  fs.mkdirSync(path.join(packDir, 'quests'), { recursive: true });
  fs.mkdirSync(path.join(packDir, 'npcs'), { recursive: true });
  fs.mkdirSync(path.join(packDir, 'objects'), { recursive: true });
  fs.mkdirSync(path.join(packDir, 'player-models'), { recursive: true });
  fs.mkdirSync(path.join(packDir, 'data'), { recursive: true });
  fs.mkdirSync(path.join(packDir, 'photos-inbox/models'), { recursive: true });
  fs.mkdirSync(path.join(packDir, 'photos-inbox/npcs/batch'), { recursive: true });
  fs.mkdirSync(path.join(packDir, 'photos-inbox/player'), { recursive: true });
  fs.mkdirSync(path.join(packDir, 'photos-inbox/scene'), { recursive: true });

  const cfg = writeGameJson(
    packDir,
    {
      id,
      title: opts.title || id,
      subtitle: opts.subtitle || `${opts.title || id} — 3D 實景探索世界`,
      description: opts.description,
      saveNamespace: id.replace(/-/g, '_'),
      screenshotPrefix: id,
      player: {
        defaultModelId: opts.defaultModelId || 'default-hero',
        startPosition: {
          x: Number(opts.x) || 0,
          y: Number(opts.y) || 0,
          z: Number(opts.z) || 0,
          yaw: Number.isFinite(Number(opts.yaw)) ? Number(opts.yaw) : Math.PI,
          zoneName: opts.zoneName || '大安區・民輝公園',
          roomId: opts.roomId || 'world',
          floor: opts.floor || 1,
        },
      },
      home: opts.home || {
        objectId: '',
        roomId: '',
        name: '',
        floor: 1,
        coords: null,
      },
    },
    id
  );

  writeAtomic(path.join(packDir, 'quests/starter-quests.json'), '[]\n', 'utf8');
  writeAtomic(
    path.join(packDir, 'data/starter.csv'),
    '\uFEFF名字,性別,緯度,經度,面向,預設說的話,種類,外表描述,動作,行政區,出現前置任務\n',
    'utf8'
  );
  writeAtomic(path.join(packDir, 'photos-inbox/models/.gitkeep'), '', 'utf8');
  writeAtomic(path.join(packDir, 'photos-inbox/npcs/.gitkeep'), '', 'utf8');
  writeAtomic(path.join(packDir, 'photos-inbox/player/.gitkeep'), '', 'utf8');
  writeAtomic(path.join(packDir, 'photos-inbox/scene/.gitkeep'), '', 'utf8');
  writeAtomic(
    path.join(packDir, 'README.md'),
    `# ${cfg.title}（\`${id}\`）\n\n本目錄為獨立遊戲資料包，與主程式引擎（\`src/\`）完全分離。\n\n- \`game.json\`：遊戲名稱、預設主角、出生座標／室內外樓層與主角的家\n- \`quests/*.json\`：任務定義（\`npm run tool:quests\` 或整合工坊編輯）\n- \`npcs/\` / \`objects/\` / \`player-models/\`：遊戲專屬 NPC、照片建模物件與主角模型\n- \`photos-inbox/\` / \`data/\`：照片建模收件匣與 NPC 試算表資料\n`,
    'utf8'
  );

  if (opts.activate) {
    writeActivePackId(id);
  }

  if (fs.existsSync(PACKS_CATALOG_PATH)) {
    const curCatalog = readPacksCatalog();
    if (!curCatalog.packs.some((p) => p.id === id)) {
      const nextOrder =
        curCatalog.packs.reduce((max, p) => Math.max(max, Number(p.order) || 0), 0) + 1;
      writePacksCatalog({
        ...curCatalog,
        packs: [...curCatalog.packs, { id, enabled: true, order: nextOrder }],
      });
    }
  }

  return { id, packDir, config: cfg };
}

function listLocalPackIds() {
  if (!fs.existsSync(GAME_PACKS_DIR)) return [];
  return fs
    .readdirSync(GAME_PACKS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.') && !d.name.startsWith('_'))
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b));
}

export function normalizePacksCatalog(raw, discoveredPackIds = []) {
  const hasRaw = Boolean(raw && typeof raw === 'object');
  const src = hasRaw ? raw : {};
  const entries = [];
  const seen = new Set();

  if (Array.isArray(src.packs)) {
    src.packs.forEach((item, idx) => {
      const rawId = typeof item === 'string' ? item : item?.id;
      const cleanId = String(rawId || '').trim().toLowerCase();
      if (!cleanId || !PACK_SLUG_REGEX.test(cleanId) || seen.has(cleanId)) return;
      seen.add(cleanId);
      const ord = Number(item?.order);
      entries.push({
        id: cleanId,
        enabled: item?.enabled !== false,
        order: Number.isFinite(ord) ? Math.round(ord) : idx + 1,
      });
    });
  }

  let nextOrder = entries.reduce((max, e) => Math.max(max, e.order), 0) + 1;
  for (const dId of discoveredPackIds || []) {
    const cleanId = String(dId || '').trim().toLowerCase();
    if (!cleanId || !PACK_SLUG_REGEX.test(cleanId) || seen.has(cleanId)) continue;
    seen.add(cleanId);
    entries.push({
      id: cleanId,
      enabled: !hasRaw,
      order: nextOrder++,
    });
  }

  entries.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));

  return {
    schemaVersion: 1,
    landingTitle:
      String(src.landingTitle || DEFAULT_PACKS_CATALOG.landingTitle).trim() ||
      DEFAULT_PACKS_CATALOG.landingTitle,
    landingSubtitle:
      String(src.landingSubtitle || DEFAULT_PACKS_CATALOG.landingSubtitle).trim() ||
      DEFAULT_PACKS_CATALOG.landingSubtitle,
    includeStandalone: Boolean(src.includeStandalone),
    packs: entries,
  };
}

export function readPacksCatalog() {
  const discovered = listLocalPackIds();
  if (!fs.existsSync(PACKS_CATALOG_PATH)) {
    return normalizePacksCatalog(null, discovered);
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(PACKS_CATALOG_PATH, 'utf8').replace(/^\uFEFF/, ''));
    return normalizePacksCatalog(parsed, discovered);
  } catch {
    return normalizePacksCatalog(null, discovered);
  }
}

export function writePacksCatalog(catalog) {
  const normalized = normalizePacksCatalog(catalog, listLocalPackIds());
  writeAtomic(PACKS_CATALOG_PATH, `${JSON.stringify(normalized, null, 2)}\n`, 'utf8');
  return normalized;
}

export function resolveCatalogPacks({ env = process.env, standalone = false } = {}) {
  const catalog = readPacksCatalog();
  const envVal = String(env?.GAME_PACK || '').trim();
  if (standalone || STANDALONE_MODES.has(envVal.toLowerCase())) {
    return {
      forceSinglePack: true,
      defaultPackId: 'standalone',
      landing: catalog,
      packs: [],
    };
  }

  if (envVal) {
    const single = resolveGamePack({ env, allowMissing: true });
    return {
      forceSinglePack: true,
      defaultPackId: single.exists ? single.id : 'standalone',
      landing: catalog,
      packs: single.exists ? [single] : [],
    };
  }

  const packs = [];
  for (const item of catalog.packs) {
    if (!item.enabled) continue;
    const resolved = resolveGamePack({ pack: item.id, allowMissing: true });
    if (resolved.exists) {
      packs.push(resolved);
    }
  }

  if (packs.length === 0 && !catalog.includeStandalone) {
    return {
      forceSinglePack: true,
      defaultPackId: 'standalone',
      landing: catalog,
      packs: [],
    };
  }

  return {
    forceSinglePack: false,
    defaultPackId: packs[0]?.id || 'standalone',
    landing: catalog,
    packs,
  };
}
