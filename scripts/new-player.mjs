/**
 * 建立新主角模型資料夾（預設建於目前啟用的遊戲資料包，加上 --engine 可建於引擎預設角色庫）：
 * npm run new-player -- <id> <中文名稱> [--engine] [--pack=<id>]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveGamePack } from './lib/game-pack-config.mjs';

const rawArgs = process.argv.slice(2);
const positional = [];
let isEngine = false;
let packFlag = null;

for (const arg of rawArgs) {
  if (arg === '--engine') isEngine = true;
  else if (arg.startsWith('--pack=')) packFlag = arg.slice('--pack='.length);
  else positional.push(arg);
}

const [id, name] = positional;
if (!id || !name || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
  console.error('用法：npm run new-player -- <id> <中文名稱> [--engine] [--pack=<id>]\n範例：npm run new-player -- cat-explorer 貓耳探險家');
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pack = resolveGamePack({ env: process.env, pack: packFlag });
const dir = isEngine
  ? path.join(root, 'src/actors/player-models', id)
  : path.join(pack.playerModelsDir, id);
if (fs.existsSync(dir)) {
  console.error(`主角模型 "${id}" 已經存在：${dir}`);
  process.exit(1);
}

fs.mkdirSync(path.join(dir, 'photos'), { recursive: true });
fs.writeFileSync(path.join(dir, 'photos/.gitkeep'), '', 'utf8');

fs.writeFileSync(
  path.join(dir, 'README.md'),
  `# ${name}（${id}）

- 狀態：模板角色（待依照片細節調整）
- 參考照片：請放在本資料夾的 \`photos/\`（不進遊戲貼圖）

## 角色照片判讀

| 項目 | 判讀內容 |
| --- | --- |
| 主要特徵 | （髮型／帽子、服裝輪廓、背包或手持道具） |
| 頭身比例 | （預設為 2.3 頭身，總高約 1.5m） |
| 提亮調色盤 | （膚色、髮色、主服裝色、配件色） |
`,
  'utf8'
);

const importLines = isEngine
  ? `import { SPH, block, canvasTex, mk, plane } from '../../../render/kit.js';
import { definePlayerModel } from '../registry.js';`
  : `import { SPH, block, canvasTex, mk, plane } from '@engine/render/kit.js';
import { definePlayerModel } from '@engine/actors/player-models/registry.js';`;

fs.writeFileSync(
  path.join(dir, 'index.js'),
  `/**
 * ${name}（主角模型，依 photos/ 參考照片建模）
 */
import * as THREE from 'three';
${importLines}

function build() {
  const group = new THREE.Group();
  const bodyPivot = new THREE.Group();
  group.add(bodyPivot);

  const buildLeg = (xOff) => {
    const g = new THREE.Group();
    g.position.set(xOff, 0.48, 0);
    block(0, -0.18, 0, 0.18, 0.34, 0.2, '#2f3446', 0.014, g);
    block(0, -0.39, 0.04, 0.2, 0.12, 0.28, '#2a2a2e', 0.012, g);
    bodyPivot.add(g);
    return g;
  };
  const leftLeg = buildLeg(-0.14);
  const rightLeg = buildLeg(0.14);

  // 軀幹與背面配件
  block(0, 0.74, 0, 0.48, 0.52, 0.32, '#d8433f', 0.018, bodyPivot);
  block(0, 0.75, -0.22, 0.36, 0.4, 0.16, '#f4f4ee', 0.014, bodyPivot);

  const buildArm = (xOff) => {
    const g = new THREE.Group();
    g.position.set(xOff, 0.94, 0);
    block(0, -0.18, 0, 0.16, 0.36, 0.16, '#e8685c', 0.012, g);
    block(0, -0.38, 0, 0.14, 0.12, 0.14, '#ffe1cc', 0.01, g);
    bodyPivot.add(g);
    return g;
  };
  const leftArm = buildArm(-0.34);
  const rightArm = buildArm(0.34);

  const head = mk(SPH, '#ffe1cc', 0, 1.32, 0, { out: 0.025, parent: bodyPivot });
  head.scale.set(0.35, 0.34, 0.34);

  const hair = mk(SPH, '#5c3c28', 0, 1.39, -0.04, { out: 0.025, parent: bodyPivot });
  hair.scale.set(0.365, 0.31, 0.35);

  const faceTex = canvasTex(128, 128, (g) => {
    g.clearRect(0, 0, 128, 128);
    g.fillStyle = '#232a4d';
    g.beginPath();
    g.arc(40, 56, 7, 0, Math.PI * 2);
    g.arc(88, 56, 7, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#232a4d';
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(64, 72, 12, 0.2 * Math.PI, 0.8 * Math.PI);
    g.stroke();
  });
  const faceMat = new THREE.MeshBasicMaterial({ map: faceTex, transparent: true });
  plane(0.42, 0.42, faceMat, 0, 1.3, 0.345, 0, 0, bodyPivot);

  return { group, bodyPivot, leftLeg, rightLeg, leftArm, rightArm, head };
}

export default definePlayerModel({
  id: '${id}',
  name: '${name}',
  build,
});
`,
  'utf8'
);

console.log(
  `已建立 ${isEngine ? `src/actors/player-models/${id}/` : `${pack.relRoot}/player-models/${id}/`}（執行後可在右上角切換主角模型）`
);
