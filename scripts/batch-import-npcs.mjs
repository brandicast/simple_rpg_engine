/**
 * 批次匯入簡易 NPC（支援 .csv / .tsv / .xlsx / .json，保留原本 info.json / sync-inbox 機制不變）：
 * 提供 name、coords、facing(e/w/s/n)、archetype(human/cow/horse/pig/cat/dog/robot/plush)、
 * gender(male/female/男/女)、預設說的話，以及選填外表描述(appearance/description)動態生成外觀。
 *
 * 用法：
 *   npm run batch-npcs                         # 掃描 photos-inbox/npcs/batch/*.{csv,tsv,xlsx,json}（忽略 _*.ext）
 *   npm run batch-npcs -- path/to/file.csv     # 指定特定試算表或 JSON 檔匯入
 *   npm run batch-npcs -- --reroll             # 重新亂數骰過未指定部位的外觀
 *   npm run batch-npcs -- --force              # 強制覆寫既有同名檔案
 *   npm run batch-npcs -- --dry-run            # 僅預覽將產生的 NPC 與動態外觀，不寫檔
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  normalizeDialogNodes,
  normalizeDialogOptions,
  parseArchetype,
  parseFacing,
  parseGender,
  parseNpcAnimation,
} from './lib/parse-info.mjs';
import { parseNpcBatchFile } from './lib/parse-spreadsheet.mjs';
import {
  inferDistrictFromCoords,
  parseAppearanceDescription,
  parseQuestIdList,
  projectLatLonToWorld,
} from '../src/world/npc-appearance-parser.js';
import { resolveGamePack } from './lib/game-pack-config.mjs';

const args = process.argv.slice(2);
const REROLL = args.includes('--reroll');
const FORCE = args.includes('--force');
const DRY_RUN = args.includes('--dry-run');
const packFlag = args.find((a) => a.startsWith('--pack='))?.slice('--pack='.length) || null;
const explicitFiles = args.filter((a) => !a.startsWith('--'));

const activePack = resolveGamePack({ env: process.env, pack: packFlag });
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packRoot = activePack.rootDir;
const batchInboxDir = activePack.batchInboxDir;
const npcsDir = activePack.npcsDir;
const batchCachePath = activePack.batchCachePath;
const BATCH_SCHEMA_VERSION = 'batch-v7';
const SUPPORTED_EXTS = ['.json', '.csv', '.tsv', '.xlsx'];

function round2(n) {
  return Math.round(n * 100) / 100;
}

function makeNpcId(specId, fallbackLabel, fallbackIdx) {
  const candidate = String(specId || fallbackLabel || '')
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (/^[a-z0-9]+(-[a-z0-9]+)*$/.test(candidate)) return candidate;
  const hash = crypto.createHash('sha1').update(`${fallbackLabel}#${fallbackIdx}`).digest('hex').slice(0, 6);
  return `npc-batch-${hash}`;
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

function normalizeInteractionSpec(raw, name) {
  const inter = raw.interaction;
  const dlg = raw.dialog;

  if (typeof inter === 'string') {
    return {
      label: `和 ${name} 對話`,
      dialog: { name, greeting: inter, options: [] },
    };
  }

  const src = inter && typeof inter === 'object' ? inter : dlg && typeof dlg === 'object' ? dlg : {};
  const label = src.label || `和 ${name} 對話`;
  const greeting = raw.greeting || src.greeting || src.text || `嗨！我是 ${name}，很高興在這裡遇見你！`;
  const options = normalizeDialogOptions(src.options || dlg?.options);
  const stepsRaw = src.steps || dlg?.steps;
  const steps = Array.isArray(stepsRaw) ? stepsRaw.map(String).filter(Boolean) : [];
  const start = src.start || dlg?.start || null;
  const nodes = normalizeDialogNodes(src.nodes || dlg?.nodes);

  return {
    label,
    dialog: {
      name,
      greeting,
      options,
      ...(steps.length > 0 ? { steps } : {}),
      ...(start ? { start } : {}),
      ...(nodes ? { nodes } : {}),
    },
  };
}

function readBatchCache() {
  if (!fs.existsSync(batchCachePath)) return {};
  try {
    const parsed = JSON.parse(fs.readFileSync(batchCachePath, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeBatchCache(cache) {
  fs.mkdirSync(batchInboxDir, { recursive: true });
  const tmpPath = `${batchCachePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(cache, null, 2), 'utf8');
  fs.renameSync(tmpPath, batchCachePath);
}

function isStrictSubpath(parentDir, targetPath) {
  const absParent = path.resolve(parentDir);
  const absTarget = path.resolve(targetPath);
  const rel = path.relative(absParent, absTarget);
  return Boolean(rel) && !rel.startsWith('..') && !path.isAbsolute(rel);
}

function collectDiskBatchNpcTargets(npcsRoot, packRootDir) {
  const targets = new Set();
  if (!npcsRoot || !fs.existsSync(npcsRoot)) return targets;
  for (const distEntry of fs.readdirSync(npcsRoot, { withFileTypes: true })) {
    if (!distEntry.isDirectory()) continue;
    const distDir = path.join(npcsRoot, distEntry.name);
    for (const npcEntry of fs.readdirSync(distDir, { withFileTypes: true })) {
      if (!npcEntry.isDirectory()) continue;
      const npcDir = path.join(distDir, npcEntry.name);
      const idxPath = path.join(npcDir, 'index.js');
      if (
        fs.existsSync(idxPath) &&
        fs.readFileSync(idxPath, 'utf8').startsWith('// @generated-by-batch-npc')
      ) {
        targets.add(path.relative(packRootDir, npcDir).replace(/\\/g, '/'));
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

function collectBatchFiles() {
  if (explicitFiles.length > 0) {
    return explicitFiles.map((f) => path.resolve(root, f)).filter((p) => fs.existsSync(p));
  }
  if (!fs.existsSync(batchInboxDir)) return [];
  return fs
    .readdirSync(batchInboxDir, { withFileTypes: true })
    .filter(
      (d) =>
        d.isFile() &&
        SUPPORTED_EXTS.some((ext) => d.name.toLowerCase().endsWith(ext)) &&
        !d.name.startsWith('_') &&
        !d.name.startsWith('.')
    )
    .map((d) => path.join(batchInboxDir, d.name));
}

const batchFiles = collectBatchFiles();
const cache = readBatchCache();
const prevTargetsBySrc = new Map();
for (const [cachedSrc, entry] of Object.entries(cache)) {
  const set = new Set();
  if (Array.isArray(entry?.items)) {
    for (const item of entry.items) {
      if (item?.targetDir) set.add(item.targetDir);
    }
  }
  prevTargetsBySrc.set(cachedSrc, set);
}
let cacheDirty = false;
let generatedCount = 0;
let skippedCount = 0;
let removedCount = 0;
const activeTargets = new Set();

if (batchFiles.length === 0) {
  console.log('photos-inbox/npcs/batch/ 目前沒有待批次匯入的檔案（支援 .csv/.tsv/.xlsx/.json，已略過 _* 範本）。');
}

for (const filePath of batchFiles) {
  const relSrc = path.relative(packRoot, filePath).replace(/\\/g, '/');
  const rawBuffer = fs.readFileSync(filePath);
  const fingerprint = crypto
    .createHash('sha256')
    .update(BATCH_SCHEMA_VERSION)
    .update('\0')
    .update(rawBuffer)
    .digest('hex');

  const prevFileEntry = cache[relSrc];
  const { defaultDistrict, items } = parseNpcBatchFile(filePath);
  if (items.length === 0) {
    console.warn(`[batch-npcs] ${relSrc} 內沒有有效 NPC 項目，已略過`);
    if (!DRY_RUN) {
      cache[relSrc] = {
        fingerprint,
        items: [],
        updatedAt: new Date().toISOString(),
      };
      cacheDirty = true;
    }
    continue;
  }

  const prevLookups = new Map();
  const prevSeeds = new Map();
  if (Array.isArray(prevFileEntry?.items)) {
    for (const prev of prevFileEntry.items) {
      if (prev?.id && prev?.rolled) prevLookups.set(prev.id, prev.rolled);
      if (prev?.id && Number.isFinite(Number(prev?.seedOffset))) {
        prevSeeds.set(prev.id, Number(prev.seedOffset));
      }
    }
  }

  const nextCachedItems = [];
  items.forEach((raw, idx) => {
    const name = String(raw.name || `NPC-${idx + 1}`).trim();
    const latlonRaw = Array.isArray(raw.latlon)
      ? raw.latlon
      : Array.isArray(raw.location?.latlon)
        ? raw.location.latlon
        : Number.isFinite(Number(raw.lat)) && Number.isFinite(Number(raw.lon ?? raw.lng))
          ? [Number(raw.lat), Number(raw.lon ?? raw.lng)]
          : null;
    const coordsRaw = Array.isArray(raw.coords) ? raw.coords : raw.location?.coords;
    const latlon =
      latlonRaw &&
      latlonRaw.length >= 2 &&
      Number.isFinite(Number(latlonRaw[0])) &&
      Number.isFinite(Number(latlonRaw[1]))
        ? [Number(latlonRaw[0]), Number(latlonRaw[1])]
        : null;
    const coords = latlon
      ? projectLatLonToWorld(latlon[0], latlon[1])
      : Array.isArray(coordsRaw) &&
          coordsRaw.length >= 2 &&
          Number.isFinite(Number(coordsRaw[0])) &&
          Number.isFinite(Number(coordsRaw[1]))
        ? [Number(coordsRaw[0]), Number(coordsRaw[1])]
        : [0, 0];
    const fallbackDistrict = defaultDistrict || inferDistrictFromCoords(coords[0], coords[1]);
    const district = makeNpcId(raw.district || fallbackDistrict, fallbackDistrict, idx);
    const baseTag = path.basename(filePath, path.extname(filePath));
    const id = makeNpcId(raw.id, `${baseTag}-${name}`, idx);
    const facing = parseFacing(raw.facing ?? raw.location?.facing ?? raw.appearance?.facing ?? 's');
    const appearanceText =
      typeof raw.appearance === 'string'
        ? raw.appearance
        : raw.description || raw.appearance?.description || '';
    const archetype = parseArchetype(raw.archetype ?? raw.appearance?.archetype, appearanceText);
    const gender = parseGender(raw.gender ?? raw.appearance?.gender);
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
    const interSpec = normalizeInteractionSpec(raw, name);

    const targetDir = path.join(npcsDir, district, id);
    const relTargetDir = path.relative(packRoot, targetDir).replace(/\\/g, '/');
    activeTargets.add(relTargetDir);

    const isFileHit =
      !DRY_RUN &&
      !REROLL &&
      !FORCE &&
      prevFileEntry?.fingerprint === fingerprint &&
      fs.existsSync(path.join(targetDir, 'index.js')) &&
      fs.existsSync(path.join(targetDir, 'README.md'));

    const explicitAnim = parseNpcAnimation(
      raw.animation ?? raw.appearance?.animation,
      'none'
    );
    const seedOffset = REROLL ? Math.floor(Math.random() * 1e9) : (prevSeeds.get(id) || 0);

    const rolled =
      !REROLL && prevLookups.get(id)
        ? prevLookups.get(id)
        : parseAppearanceDescription(appearanceText, {
            archetype,
            gender,
            name,
            explicit: { animation: explicitAnim },
            seedOffset,
          });

    nextCachedItems.push({ id, targetDir: relTargetDir, seedOffset, rolled });

    if (isFileHit) {
      skippedCount++;
      return;
    }

    const fv = facingVectors(facing);
    if (DRY_RUN) {
      generatedCount++;
      console.log(
        `[batch-npcs --dry-run] ${district}/${id}（${name}）@ ${latlon ? `GPS=(${latlon[0]}, ${latlon[1]}) -> ` : ''}(${coords[0]}, ${coords[1]}) 面向=${facing} 類型=${archetype}/${rolled.gender} 髮型=${rolled.hairStyle || '-'} 動作=${rolled.animation} 特徵=${(rolled.summaryTags || []).join('、') || '預設'} 配色=${JSON.stringify(rolled.colors)}`
      );
      return;
    }

    const indexPath = path.join(targetDir, 'index.js');
    if (
      !FORCE &&
      fs.existsSync(indexPath) &&
      !fs.readFileSync(indexPath, 'utf8').startsWith('// @generated-by-batch-npc')
    ) {
      console.warn(`[batch-npcs] ${district}/${id} 為非批次手寫模組，已跳過覆寫（強制請加 --force）`);
      return;
    }

    fs.mkdirSync(path.join(targetDir, 'photos'), { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'photos', '.gitkeep'), '', 'utf8');
    fs.writeFileSync(
      path.join(targetDir, 'README.md'),
      `# ${name}（${id}）

- 所屬行政區：\`${district}\`
- 產生來源：\`npm run batch-npcs\`（\`${relSrc}\`）
- 座標與面向：${latlon ? `GPS \`(${latlon[0]}, ${latlon[1]})\` ➔ 世界座標 ` : ''}\`(${coords[0]}, ${coords[1]})\`（面向 \`${facing}\`）
- 出現前置任務：${appearAfterQuests.length > 0 ? appearAfterQuests.map((q) => `\`${q}\``).join('、') : '開局即出現（無前置限制）'}
- 接取即出現任務：${appearOnQuestActive.length > 0 ? appearOnQuestActive.map((q) => `\`${q}\``).join('、') : '無（不限接取任務）'}
- 物種／性別：\`${archetype}\` / \`${rolled.gender}\`${rolled.hairStyle ? `（髮型 \`${rolled.hairStyle}\`）` : ''}
- 外表描述原文：${appearanceText || '（未填寫，採自動配色）'}
- 動態解析特徵：${rolled.summaryTags?.length ? rolled.summaryTags.join('、') : '標準造型'}
- 配色方案：\`${JSON.stringify(rolled.colors)}\`
- 配件與動作：${rolled.accessories.length ? rolled.accessories.join('、') : '無'} / \`${rolled.animation}\`
`,
      'utf8'
    );

    const npcBuildSpec = {
      name,
      archetype,
      gender,
      ...(appearanceText ? { description: appearanceText } : {}),
      ...(seedOffset ? { appearanceSeed: seedOffset } : {}),
      animation: rolled.animation,
    };

    fs.writeFileSync(
      indexPath,
      `// @generated-by-batch-npc
/**
 * ${name}（${district} 區批次匯入 NPC・${archetype}/${rolled.gender}）
 */
import { defineObject } from '@engine/world/registry.js';
import { buildNpcFromSpec, createNpcDialogHandler } from '@engine/world/npc-kit.js';

const X = ${coords[0]};
const Z = ${coords[1]};
let npcRig = null;

const talkToNpc = createNpcDialogHandler(${JSON.stringify(interSpec.dialog, null, 2)});

function build() {
  npcRig = buildNpcFromSpec({
    ...${JSON.stringify(npcBuildSpec, null, 4)},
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
${appearAfterQuests.length > 0 ? `  appearAfterQuests: ${JSON.stringify(appearAfterQuests)},\n` : ''}${appearOnQuestActive.length > 0 ? `  appearOnQuestActive: ${JSON.stringify(appearOnQuestActive)},\n` : ''}  cameraView: {
    pos: [${round2(coords[0] + fv.dx * 3.5 + 1.5)}, 2.1, ${round2(coords[1] + fv.dz * 3.5 + 2.2)}],
    target: [X, 1.0, Z],
  },
  build,
  update,
  interactions: [
    {
      id: 'npc-talk',
      label: ${JSON.stringify(interSpec.label)},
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

    generatedCount++;
    console.log(
      `[batch-npcs] 已生成 ${district}/${id}（${name}）@ (${coords[0]}, ${coords[1]}) | ${archetype}/${rolled.gender} | 面向=${facing}`
    );
  });

  if (!DRY_RUN) {
    cache[relSrc] = {
      fingerprint,
      items: nextCachedItems,
      updatedAt: new Date().toISOString(),
    };
    cacheDirty = true;
  }
}

const activeRelFiles = new Set(batchFiles.map((f) => path.relative(packRoot, f).replace(/\\/g, '/')));
const staleCandidates = new Set();

if (explicitFiles.length === 0) {
  for (const prevSet of prevTargetsBySrc.values()) {
    for (const targetDir of prevSet) {
      if (!activeTargets.has(targetDir)) staleCandidates.add(targetDir);
    }
  }
  for (const diskTarget of collectDiskBatchNpcTargets(npcsDir, packRoot)) {
    if (!activeTargets.has(diskTarget)) staleCandidates.add(diskTarget);
  }
} else {
  const otherCachedTargets = new Set();
  for (const [cachedSrc, entry] of Object.entries(cache)) {
    if (activeRelFiles.has(cachedSrc) || !Array.isArray(entry?.items)) continue;
    for (const item of entry.items) {
      if (item?.targetDir) otherCachedTargets.add(item.targetDir);
    }
  }
  for (const relSrc of activeRelFiles) {
    const prevSet = prevTargetsBySrc.get(relSrc);
    if (!prevSet) continue;
    for (const targetDir of prevSet) {
      if (!activeTargets.has(targetDir) && !otherCachedTargets.has(targetDir)) {
        staleCandidates.add(targetDir);
      }
    }
  }
}

for (const relTargetDir of staleCandidates) {
  const absDir = path.resolve(packRoot, relTargetDir);
  if (!isStrictSubpath(npcsDir, absDir)) continue;
  const idx = path.join(absDir, 'index.js');
  if (!fs.existsSync(idx) || !fs.readFileSync(idx, 'utf8').startsWith('// @generated-by-batch-npc')) {
    continue;
  }
  if (DRY_RUN) {
    removedCount++;
    console.log(`[batch-npcs --dry-run] 將清理過時批次 NPC 目錄：${relTargetDir}`);
  } else {
    fs.rmSync(absDir, { recursive: true, force: true });
    pruneEmptyDirIfInside(path.dirname(absDir), npcsDir);
    removedCount++;
    console.log(`[batch-npcs] 已清理過時批次 NPC 目錄：${relTargetDir}`);
  }
}

if (!DRY_RUN) {
  if (explicitFiles.length === 0) {
    for (const cachedSrc of Object.keys(cache)) {
      if (!activeRelFiles.has(cachedSrc)) {
        delete cache[cachedSrc];
        cacheDirty = true;
      }
    }
  }
  if (cacheDirty) writeBatchCache(cache);
}

console.log(
  `${DRY_RUN ? '[dry-run] ' : ''}批次匯入完成：生成/更新 ${generatedCount} 位、略過未變更 ${skippedCount} 位、清理過時 ${removedCount} 位。`
);
