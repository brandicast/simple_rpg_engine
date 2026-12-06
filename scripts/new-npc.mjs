/**
 * 建立新 NPC 物件資料夾（建於目前啟用的遊戲資料包 npcs/<district>/<id>/）：
 * npm run new-npc -- <id> <中文名稱> [x] [z] [--district=daan] [--archetype=human|plush|cat|dog|robot] [--pack=<id>]
 */
import fs from 'node:fs';
import path from 'node:path';
import { resolveGamePack } from './lib/game-pack-config.mjs';

const rawArgs = process.argv.slice(2);
const positional = [];
let archetype = 'human';
let district = 'daan';
let packFlag = null;

for (const arg of rawArgs) {
  if (arg.startsWith('--archetype=')) {
    archetype = arg.slice('--archetype='.length);
  } else if (arg.startsWith('--district=')) {
    district = arg.slice('--district='.length).trim().toLowerCase();
  } else if (arg.startsWith('--pack=')) {
    packFlag = arg.slice('--pack='.length);
  } else {
    positional.push(arg);
  }
}

const VALID_ARCHETYPES = new Set(['human', 'cyclist', 'cow', 'horse', 'pig', 'cat', 'dog', 'robot', 'plush']);
const [id, name, rawX = '4', rawZ = '4'] = positional;

if (!id || !name || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(district)) {
  console.error(
    '用法：npm run new-npc -- <id> <中文名稱> [x] [z] [--district=daan] [--archetype=human|cyclist|cow|horse|pig|cat|dog|robot|plush]\n範例：npm run new-npc -- npc-cafe-owner 咖啡店老闆 -10 -5 --district=daan --archetype=human'
  );
  process.exit(1);
}

if (!VALID_ARCHETYPES.has(archetype)) {
  console.error(`無效的 --archetype=${archetype}，請使用：human | cyclist | cow | horse | pig | cat | dog | robot | plush`);
  process.exit(1);
}

const STARTER_DESCRIPTIONS = {
  human: '親切的街坊居民，穿青綠色上衣與深藍長褲，戴黃色鴨舌帽',
  cyclist: '穿青綠色上衣與深藍長褲的單車騎士，背著後背包',
  cat: '活潑橘貓，圍著紅色圍巾',
  dog: '活潑柴犬，戴藍色帽子',
  cow: '溫馴黑白乳牛',
  horse: '棕毛駿馬',
  pig: '粉紅小豬',
  robot: '友善青綠色機器人',
  plush: '溫柔米棕色泰迪熊玩偶',
};
const starterDesc = STARTER_DESCRIPTIONS[archetype] || '';
const starterAnim = archetype === 'cyclist' ? 'ride' : 'wave';

const x = Number(rawX);
const z = Number(rawZ);
if (!Number.isFinite(x) || !Number.isFinite(z)) {
  console.error('座標 x、z 必須為數字');
  process.exit(1);
}

const pack = resolveGamePack({ env: process.env, pack: packFlag });
const dir = path.join(pack.npcsDir, district, id);
if (fs.existsSync(dir)) {
  console.error(`NPC "${district}/${id}" 已經存在：${dir}`);
  process.exit(1);
}

fs.mkdirSync(path.join(dir, 'photos'), { recursive: true });
fs.writeFileSync(path.join(dir, 'photos/.gitkeep'), '', 'utf8');

fs.writeFileSync(
  path.join(dir, 'README.md'),
  `# ${name}（${id}）

- 所屬行政區：\`${district}\`
- 狀態：NPC 腳手架（支援依 \`photos/\` 照片或純文字 \`buildNpcFromSpec\` 客製建模）
- 物件類別：\`npc\`，\`archetype: ${archetype}\`
- 空間座標：\`(${x}, ${z})\`
- 參考照片：若有照片請放在 \`photos/\`；若僅以文字描述建模則可留空。
`,
  'utf8'
);

fs.writeFileSync(
  path.join(dir, 'index.js'),
  `/**
 * ${name}（${district} 區 NPC 模組，支援照片或文字規格建模＋靠近自動觸發多選項）
 */
import { defineObject } from '@engine/world/registry.js';
import { buildNpcFromSpec, createNpcDialogHandler } from '@engine/world/npc-kit.js';

const X = ${x};
const Z = ${z};
let npcRig = null;

const talkToNpc = createNpcDialogHandler({
  name: '${name}',
  greeting: '嗨！我是「${name}」，請問想了解什麼？',
  options: [
    {
      label: '聊聊這裡的環境',
      reply: '民輝公園周邊有好多特色小店和台北捷運站，歡迎到處走走！',
    },
    {
      label: '請帶我去捷運忠孝新生站',
      badge: '帶路',
      badgeColor: '#0070bd',
      action: 'mrt:zhongxiao-xinsheng',
    },
  ],
});

function build() {
  npcRig = buildNpcFromSpec({
    name: '${name}',
    archetype: '${archetype}',
    gender: 'neutral',
    description: ${JSON.stringify(starterDesc)},
    animation: '${starterAnim}',
    x: X,
    z: Z,
    yaw: 0,
  });
}

function update(dt) {
  npcRig?.update(dt);
}

export default defineObject({
  id: '${id}',
  name: '${name}',
  category: 'npc',
  district: '${district}',
  interactive: true,
  position: [X, Z],
  cameraView: {
    pos: [X + 2.2, 2.0, Z + 3.8],
    target: [X, 1.0, Z],
  },
  build,
  update,
  interactions: [
    {
      id: 'npc-talk',
      label: '與 ${name} 對話',
      position: [X, Z],
      radius: 3.2,
      approachRadius: 3.0,
      onInteract: talkToNpc,
    },
  ],
  zones: [
    {
      priority: 62,
      test: ({ x: px, z: pz }) => (Math.hypot(px - X, pz - Z) <= 2.8 ? '${name}' : null),
    },
  ],
});
`,
  'utf8'
);

console.log(`已建立 NPC ${pack.relRoot}/npcs/${district}/${id}/（體型=${archetype}, 座標 X=${x}, Z=${z}）`);
