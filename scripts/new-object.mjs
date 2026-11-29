/**
 * 建立新場景物件資料夾（預設建於目前啟用的遊戲資料包，加上 --engine 可建於共享底圖地標目錄）：
 * npm run new-object -- <id> <中文名稱> [x] [z] [--category=building|prop|npc|landmark] [--interactive] [--engine] [--pack=<id>]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveGamePack } from './lib/game-pack-config.mjs';

const rawArgs = process.argv.slice(2);
const positional = [];
let category = 'building';
let interactive = false;
let isEngine = false;
let packFlag = null;

for (const arg of rawArgs) {
  if (arg.startsWith('--category=')) {
    category = arg.slice('--category='.length);
  } else if (arg === '--interactive') {
    interactive = true;
  } else if (arg === '--engine') {
    isEngine = true;
  } else if (arg.startsWith('--pack=')) {
    packFlag = arg.slice('--pack='.length);
  } else {
    positional.push(arg);
  }
}

const VALID_CATEGORIES = new Set(['building', 'prop', 'npc', 'landmark']);
const [id, name, rawX = '12', rawZ = '-10'] = positional;

if (!id || !name || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
  console.error(
    '用法：npm run new-object -- <id> <中文名稱> [x] [z] [--category=building|prop|npc|landmark] [--interactive] [--engine]\n範例：npm run new-object -- coffee-stand 咖啡攤位 12 -10 --category=prop --interactive'
  );
  process.exit(1);
}

if (!VALID_CATEGORIES.has(category)) {
  console.error(`無效的 --category=${category}，請使用：building | prop | npc | landmark`);
  process.exit(1);
}

const x = Number(rawX);
const z = Number(rawZ);
if (!Number.isFinite(x) || !Number.isFinite(z)) {
  console.error('座標 x、z 必須為數字');
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pack = resolveGamePack({ env: process.env, pack: packFlag });
const dir = isEngine
  ? path.join(root, 'src/world/objects', id)
  : path.join(pack.objectsDir, id);
if (fs.existsSync(dir)) {
  console.error(`物件 "${id}" 已經存在：${dir}`);
  process.exit(1);
}

fs.mkdirSync(path.join(dir, 'photos'), { recursive: true });
fs.writeFileSync(path.join(dir, 'photos/.gitkeep'), '', 'utf8');

fs.writeFileSync(
  path.join(dir, 'README.md'),
  `# ${name}（${id}）

- 狀態：佔位方塊（待依照片細節建模）
- 物件類別：\`${category}\`，\`interactive: ${interactive}\`
- 空間座標：\`(${x}, ${z})\`
- 參考照片：請放在本資料夾的 \`photos/\`（不進遊戲貼圖）

## 照片判讀

| 項目 | 判讀內容 |
| --- | --- |
| 主要特徵 | （請填入從照片觀察到的 3～5 個造型特徵） |
| 估計尺寸 | （長 × 寬 × 高，單位公尺） |
| 提亮調色盤 | （從照片取色並依 \`docs/art-and-workflow/ART_STYLE.md\` 提亮去髒後的色碼） |
| 互動設計 | ${interactive ? '靠近按 E 互動（請填入觸發條件與行為）' : '純靜態觀賞物件'} |
| 對照視角 \`cameraView\` | \`pos: [${x + 8}, 4.5, ${z + 12}]\`, \`target: [${x}, 2, ${z}]\` |
`,
  'utf8'
);

const interactionBlock = interactive
  ? `  interactions: [
    {
      id: 'inspect',
      label: '查看${name}',
      position: [X, Z],
      radius: 3.5,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: '${name}',
          text: '這裡是依照片建立的「${name}」。可在此補充互動故事或切換狀態！',
        });
      },
    },
  ],
`
  : '';

const importsBlock = isEngine
  ? `import { block } from '../../../render/kit.js';
import { boxC } from '../../../core/collision.js';
import { nameSign } from '../../building-kit.js';
import { defineObject } from '../../registry.js';`
  : `import { block } from '@engine/render/kit.js';
import { boxC } from '@engine/core/collision.js';
import { nameSign } from '@engine/world/building-kit.js';
import { defineObject } from '@engine/world/registry.js';`;

fs.writeFileSync(
  path.join(dir, 'index.js'),
  `/**
 * ${name}（依 photos/ 參考照片建模）
 */
${importsBlock}

const X = ${x};
const Z = ${z};

function build() {
  // 佔位量體（請依照片判讀改寫為真實造型）
  block(X, 2.5, Z, 6, 5, 4, '#ece6d8', 0.04);
  nameSign('${name}', X, 4.2, Z + 2.04, '+z', { w: 2.8, h: 0.65 });
  boxC(X - 3, X + 3, Z - 2, Z + 2);
}

export default defineObject({
  id: '${id}',
  name: '${name}',
  category: '${category}',
  interactive: ${interactive},
  position: [X, Z],
  cameraView: {
    pos: [X + 8, 4.5, Z + 12],
    target: [X, 2.0, Z],
  },
  build,
${interactionBlock}  zones: [
    {
      priority: 60,
      test: ({ x, z }) => (Math.abs(x - X) <= 5 && Math.abs(z - Z) <= 4 ? '${name}' : null),
    },
  ],
});
`,
  'utf8'
);

console.log(
  `已建立 ${isEngine ? `src/world/objects/${id}/` : `${pack.relRoot}/objects/${id}/`}（類別=${category}, 互動=${interactive}, 座標 X=${x}, Z=${z}）`
);
