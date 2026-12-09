/**
 * 檢查引擎共享場景／模型與目前啟用遊戲資料包（objects、npcs、player-models、quests、game.json）的結構完整性與美術硬規則
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PACKS_CATALOG_PATH, PACK_SLUG_REGEX, resolveGamePack } from './lib/game-pack-config.mjs';
import { extractNpcDialogNodesFromCode } from './lib/parse-npc-dialog-meta.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rawArgs = process.argv.slice(2);
const standaloneFlag = rawArgs.includes('--standalone');
const packFlag = rawArgs.find((a) => a.startsWith('--pack='))?.slice('--pack='.length) || null;
const activePack = resolveGamePack({
  env: process.env,
  pack: packFlag,
  standalone: standaloneFlag,
  allowMissing: !packFlag && !process.env.GAME_PACK,
});

const FORBIDDEN_MATERIALS = [
  'MeshStandardMaterial',
  'MeshPhysicalMaterial',
  'MeshPhongMaterial',
  'MeshLambertMaterial',
];

const errors = [];

function checkModuleCode(scopeLabel, dir, { forbidSiblingImport = true } = {}) {
  const jsFiles = fs.readdirSync(dir).filter((f) => f.endsWith('.js'));
  for (const file of jsFiles) {
    const code = fs.readFileSync(path.join(dir, file), 'utf8');

    for (const mat of FORBIDDEN_MATERIALS) {
      if (new RegExp(`\\b${mat}\\b`).test(code)) {
        errors.push(`[${scopeLabel}/${file}] 禁止使用寫實材質 ${mat}，請改用 toon() 或 basic()`);
      }
    }

    if (/\bTextureLoader\b/.test(code)) {
      const photoLoaderMatch = code.match(/TextureLoader[^;]*?(photos|photos-inbox)[^;]*\.(jpg|jpeg|png|webp|gif)/i)
        || code.match(/\.load\(\s*['"`][^'"`]*(photos|photos-inbox)[^'"`]*['"`]/i);
      if (photoLoaderMatch) {
        errors.push(`[${scopeLabel}/${file}] 禁止使用 TextureLoader 載入 photos/ 或 photos-inbox/ 參考照片`);
      }
    }

    if (/from\s+['"][^'"]*\.(jpg|jpeg|png|webp|gif)(\?[^'"]*)?['"]/i.test(code)) {
      const imports = code.match(/from\s+['"][^'"]*\.(jpg|jpeg|png|webp|gif)(\?[^'"]*)?['"]/gi) || [];
      for (const imp of imports) {
        const isAllowedTexDir = /['"][^'"]*(?:^|\/)(?:assets\/)?textures\/[^'"]+['"]/i.test(imp);
        const isPhotoRef = /['"][^'"]*(?:photos|photos-inbox)\/[^'"]+['"]/i.test(imp);
        if (isPhotoRef || !isAllowedTexDir) {
          errors.push(`[${scopeLabel}/${file}] 禁止直接 import 參考照片，風格化貼圖請置於 textures/ 或 assets/textures/ 目錄，或改用 canvasTex()`);
        }
      }
    }

    if (forbidSiblingImport) {
      const crossImport = code.match(/from\s+['"]\.\.\/([a-z0-9-]+)\//g);
      if (crossImport) {
        for (const hit of crossImport) {
          errors.push(`[${scopeLabel}/${file}] 禁止跨模組引用：${hit}`);
        }
      }
    }
  }
}

function validateModuleFolder(dir, scope, id) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
    errors.push(`[${scope}] 資料夾名稱必須為小寫英文加連字號`);
  }
  for (const reqFile of ['index.js', 'README.md']) {
    if (!fs.existsSync(path.join(dir, reqFile))) {
      errors.push(`[${scope}] 缺少必要檔案：${reqFile}`);
    }
  }
  const photosPath = path.join(dir, 'photos');
  if (!fs.existsSync(photosPath) || !fs.statSync(photosPath).isDirectory()) {
    errors.push(`[${scope}] 缺少 photos/ 資料夾`);
  }
  checkModuleCode(scope, dir, { forbidSiblingImport: true });
}

function checkCollection(baseDir, label, { optional = false } = {}) {
  if (!fs.existsSync(baseDir)) {
    if (!optional) errors.push(`找不到目錄：${baseDir}`);
    return 0;
  }
  const entries = fs.readdirSync(baseDir, { withFileTypes: true }).filter((d) => d.isDirectory());
  for (const entry of entries) {
    const id = entry.name;
    validateModuleFolder(path.join(baseDir, id), `${label}:${id}`, id);
  }
  return entries.length;
}

function checkNpcDistricts(baseDir, { optional = false, dialogNodesByNpcId = null } = {}) {
  if (!fs.existsSync(baseDir)) {
    if (!optional) errors.push(`找不到 NPC 行政區根目錄：${baseDir}`);
    return 0;
  }
  let count = 0;
  const districts = fs.readdirSync(baseDir, { withFileTypes: true }).filter((d) => d.isDirectory());
  for (const dist of districts) {
    const distName = dist.name;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(distName)) {
      errors.push(`[npc-district:${distName}] 行政區目錄名稱必須為小寫英文加連字號`);
    }
    const distDir = path.join(baseDir, distName);
    const npcFolders = fs.readdirSync(distDir, { withFileTypes: true }).filter((d) => d.isDirectory());
    for (const npc of npcFolders) {
      const npcDir = path.join(distDir, npc.name);
      validateModuleFolder(npcDir, `npc:${distName}/${npc.name}`, npc.name);
      if (dialogNodesByNpcId) {
        const idxPath = path.join(npcDir, 'index.js');
        if (fs.existsSync(idxPath)) {
          const code = fs.readFileSync(idxPath, 'utf8');
          const idMatch = code.match(/\bid:\s*['"]([^'"]+)['"]/);
          const npcId = idMatch?.[1] || npc.name;
          const nodes = extractNpcDialogNodesFromCode(code);
          dialogNodesByNpcId.set(npcId, new Set(nodes.map((n) => n.id)));
        }
      }
      count++;
    }
  }
  return count;
}

function checkScene() {
  const sceneDir = path.join(root, 'src/world/scene');
  if (!fs.existsSync(sceneDir)) {
    errors.push('找不到主要場景目錄：src/world/scene');
    return 0;
  }
  for (const reqFile of ['index.js', 'README.md']) {
    if (!fs.existsSync(path.join(sceneDir, reqFile))) {
      errors.push(`[scene] 缺少必要檔案：${reqFile}`);
    }
  }
  const photosPath = path.join(sceneDir, 'photos');
  if (!fs.existsSync(photosPath) || !fs.statSync(photosPath).isDirectory()) {
    errors.push('[scene] 缺少 photos/ 資料夾');
  }
  checkModuleCode('scene', sceneDir, { forbidSiblingImport: false });
  return 1;
}

function checkPackGameJson() {
  if (activePack.mode === 'standalone') return;
  if (!activePack.rootDir || !fs.existsSync(activePack.rootDir)) {
    errors.push(`[game-pack] 找不到資料包目錄：${activePack.rootDir}`);
    return;
  }
  if (!fs.existsSync(activePack.gameJsonPath)) {
    errors.push(`[game-pack:${activePack.id}] 缺少 game.json`);
    return;
  }
  try {
    const cfg = JSON.parse(fs.readFileSync(activePack.gameJsonPath, 'utf8').replace(/^\uFEFF/, ''));
    if (!cfg || typeof cfg !== 'object' || !cfg.title) {
      errors.push(`[game-pack:${activePack.id}] game.json 缺少 title`);
    }
    const sp = cfg?.player?.startPosition;
    if (!sp || !Number.isFinite(Number(sp.x)) || !Number.isFinite(Number(sp.z))) {
      errors.push(`[game-pack:${activePack.id}] game.json player.startPosition.x/z 必須為有效數字`);
    }
  } catch (err) {
    errors.push(`[game-pack:${activePack.id}] game.json JSON 解析失敗：${err.message}`);
  }
}

function checkPackQuests(dialogNodesByNpcId = new Map(), packQuestIds = new Set()) {
  if (!fs.existsSync(activePack.questsDir)) return 0;
  let questCount = 0;
  const files = fs
    .readdirSync(activePack.questsDir)
    .filter((f) => f.endsWith('.json') && !f.startsWith('.'))
    .sort((a, b) => a.localeCompare(b));
  for (const file of files) {
    try {
      const parsed = JSON.parse(
        fs.readFileSync(path.join(activePack.questsDir, file), 'utf8').replace(/^\uFEFF/, '')
      );
      const list = Array.isArray(parsed) ? parsed : [parsed];
      for (const q of list) {
        if (!q || !q.id) {
          errors.push(`[pack-quest:${file}] 任務項目缺少 id`);
          continue;
        }
        packQuestIds.add(String(q.id).trim());
        questCount++;

        const giverNode = String(q.giverDialogNode || '').trim();
        if (giverNode) {
          const giverId = String(q.giverNpcId || '').trim();
          const nodeSet = giverId ? dialogNodesByNpcId.get(giverId) : null;
          if (!giverId) {
            errors.push(`[pack-quest:${file}:${q.id}] 設定了 giverDialogNode="${giverNode}" 但缺少 giverNpcId`);
          } else if (!nodeSet) {
            errors.push(`[pack-quest:${file}:${q.id}] giverNpcId="${giverId}" 不存在於資料包 NPC 中`);
          } else if (!nodeSet.has(giverNode)) {
            errors.push(`[pack-quest:${file}:${q.id}] NPC "${giverId}" 找不到對話節點 giverDialogNode="${giverNode}"`);
          }
        }

        for (const obj of Array.isArray(q.objectives) ? q.objectives : []) {
          if (obj?.type !== 'talk_npc') continue;
          const objNode = String(obj.dialogNode || '').trim();
          if (!objNode) continue;
          const targetNpcId = String(obj.npcId || '').trim();
          const nodeSet = targetNpcId ? dialogNodesByNpcId.get(targetNpcId) : null;
          if (!targetNpcId || !nodeSet) {
            errors.push(`[pack-quest:${file}:${q.id}] 目標 "${obj.id || '?'}" 指定 dialogNode="${objNode}" 但找不到目標 NPC "${targetNpcId}"`);
          } else if (!nodeSet.has(objNode)) {
            errors.push(`[pack-quest:${file}:${q.id}] 目標 "${obj.id || '?'}" 的 NPC "${targetNpcId}" 找不到對話節點 dialogNode="${objNode}"`);
          }
        }
      }
    } catch (err) {
      errors.push(`[pack-quest:${file}] JSON 解析失敗：${err.message}`);
    }
  }
  return questCount;
}

function checkPackTransitLocks(packQuestIds) {
  if (activePack.mode === 'standalone' || !activePack.gameJsonPath || !fs.existsSync(activePack.gameJsonPath)) {
    return;
  }
  try {
    const cfg = JSON.parse(fs.readFileSync(activePack.gameJsonPath, 'utf8').replace(/^\uFEFF/, ''));
    const locks = cfg?.transitLocks;
    if (!locks || typeof locks !== 'object') return;
    for (const [scopeKey, section] of [
      ['zones', locks.zones],
      ['stations', locks.stations],
    ]) {
      if (!section || typeof section !== 'object') continue;
      for (const [targetKey, rule] of Object.entries(section)) {
        const reqs = Array.isArray(rule?.requireQuests) ? rule.requireQuests : [];
        for (const qId of reqs) {
          const cleanId = String(qId || '').trim();
          if (cleanId && !packQuestIds.has(cleanId)) {
            errors.push(
              `[game-pack:${activePack.id}] transitLocks.${scopeKey}["${targetKey}"] 參照了不存在的任務 "${cleanId}"`
            );
          }
        }
      }
    }
  } catch {
    // game.json 格式錯誤已由 checkPackGameJson() 回報
  }
}

function checkPacksCatalog() {
  if (!fs.existsSync(PACKS_CATALOG_PATH)) return;
  try {
    const parsed = JSON.parse(fs.readFileSync(PACKS_CATALOG_PATH, 'utf8').replace(/^\uFEFF/, ''));
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.packs)) {
      errors.push('[packs.json] 根物件必須包含 packs 陣列');
      return;
    }
    for (const item of parsed.packs) {
      const id = String(typeof item === 'string' ? item : item?.id || '').trim();
      if (!id || !PACK_SLUG_REGEX.test(id)) {
        errors.push(`[packs.json] 無效的資料包 ID："${id}"`);
      }
    }
  } catch (err) {
    errors.push(`[packs.json] JSON 解析失敗：${err.message}`);
  }
}

checkPacksCatalog();
checkPackGameJson();
const sharedObjectCount = checkCollection(path.join(root, 'src/world/objects'), 'engine-object');
const sharedPlayerCount = checkCollection(path.join(root, 'src/actors/player-models'), 'engine-player');
const sceneCount = checkScene();

const isStandalone = activePack.mode === 'standalone';
const dialogNodesByNpcId = new Map();
const packObjectCount = isStandalone ? 0 : checkCollection(activePack.objectsDir, 'pack-object', { optional: true });
const packNpcCount = isStandalone
  ? 0
  : checkNpcDistricts(activePack.npcsDir, { optional: true, dialogNodesByNpcId });
const packPlayerCount = isStandalone ? 0 : checkCollection(activePack.playerModelsDir, 'pack-player', { optional: true });
const packQuestIds = new Set();
const packQuestCount = isStandalone ? 0 : checkPackQuests(dialogNodesByNpcId, packQuestIds);
if (!isStandalone) {
  checkPackTransitLocks(packQuestIds);
}

if (errors.length > 0) {
  console.error(`檢查失敗（共 ${errors.length} 項錯誤）：`);
  for (const err of errors) console.error('  -', err);
  process.exit(1);
}

console.log(
  isStandalone
    ? `檢查通過［純主程式參考模式］：已驗證共享地標 ${sharedObjectCount} 個、預設主角模型 ${sharedPlayerCount} 個、主要場景 ${sceneCount} 個，0 項違規。`
    : `檢查通過［資料包 ${activePack.id}］：已驗證共享地標 ${sharedObjectCount}＋資料包物件 ${packObjectCount} 個、分區 NPC ${packNpcCount} 個、主角模型 ${sharedPlayerCount + packPlayerCount} 個、任務 ${packQuestCount} 個、主要場景 ${sceneCount} 個，0 項違規。`
);
