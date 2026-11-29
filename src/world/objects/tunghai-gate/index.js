/**
 * 東海大學正門（台灣大道校門）：1979 年詹耀文設計之現代主義清水混凝土 15 公尺地標高塔、于右任書法「東海大學」矮牆與退縮管理室
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { GRAD, basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const POS = [-4340, 8062];
const YAW = 0.258; // 平行臺灣大道四段走向

function createConcreteTex() {
  return canvasTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#b8b4ab';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(72, 74, 88, 0.22)';
      ctx.lineWidth = 3;
      for (let y = 0; y < h; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let x = 0; x < w; x += 128) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(72, 74, 88, 0.28)';
      for (let y = 16; y < h; y += 64) {
        for (let x = 24; x < w; x += 64) {
          ctx.beginPath();
          ctx.arc(x, y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
    [2, 2]
  );
}

function createGateWallSignTex() {
  return canvasTex(512, 144, (ctx, w, h) => {
    ctx.fillStyle = '#aba69c';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#3b3e4f';
    ctx.lineWidth = 5;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#232a4d';
    ctx.font = '900 58px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('東海大學', w / 2, 58);
    ctx.fillStyle = '#4a4e5e';
    ctx.font = '700 22px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('TUNGHAI UNIVERSITY', w / 2, 110);
  });
}

function createTowerSignTex() {
  return canvasTex(128, 512, (ctx, w, h) => {
    ctx.fillStyle = '#bfbbaeff';
    ctx.fillStyle = '#bfbbae';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 5;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#1f2848';
    ctx.font = '900 72px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const chars = ['東', '海', '大', '學'];
    chars.forEach((c, idx) => {
      ctx.fillText(c, w / 2, 80 + idx * 112);
    });
  });
}

function worldRectPoly(cx, cz, hw, hd) {
  const cosY = Math.cos(YAW);
  const sinY = Math.sin(YAW);
  const pts = [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
  ].map(([lx, lz]) => [
    POS[0] + (cx + lx) * cosY + (cz + lz) * sinY,
    POS[1] - (cx + lx) * sinY + (cz + lz) * cosY,
  ]);
  const xs = pts.map((p) => p[0]);
  const zs = pts.map((p) => p[1]);
  return {
    pts,
    bbox: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)],
  };
}

function addSolidCollider(cx, cz, w, d) {
  const { pts, bbox } = worldRectPoly(cx, cz, w / 2, d / 2);
  polyC(pts, bbox);
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  g.rotation.y = YAW;
  scene.add(g);

  const concreteMat = new THREE.MeshToonMaterial({
    map: createConcreteTex(),
    gradientMap: GRAD,
  });

  // 校門前緣與退縮入口草坪、石板路緣（保留中央約農路通行暢通）
  flat(38, 18, '#8cc468', 0, 0.015, 2, g);
  flat(11.4, 24, '#5f6775', 0, 0.02, 4, g);
  flat(38, 3.2, '#d8d2c3', 0, 0.022, -6.5, g);

  // 15 公尺現代主義清水混凝土垂直地標高塔（左前方草坪，東西雙面嵌「東海大學」）
  const towerX = -11.5;
  const towerZ = -2.8;
  block(towerX, 0.3, towerZ, 3.2, 0.6, 3.2, '#99958c', 0.025, g);
  block(towerX, 7.6, towerZ, 2.35, 15.0, 2.15, concreteMat, 0.04, g);
  // 頂部收頭與凹槽幾何造型
  block(towerX, 15.2, towerZ, 2.6, 0.45, 2.4, '#8d8980', 0.02, g);
  const towerSignMat = basic({ map: createTowerSignTex() });
  plane(1.45, 5.6, towerSignMat, towerX + 1.2, 11.4, towerZ, 0, Math.PI / 2, g);
  plane(1.45, 5.6, towerSignMat, towerX - 1.2, 11.4, towerZ, 0, -Math.PI / 2, g);
  plane(1.45, 5.6, towerSignMat, towerX, 11.4, towerZ - 1.1, 0, Math.PI, g);
  addSolidCollider(towerX, towerZ, 2.8, 2.8);

  // 左右對稱清水模矮牆（兩翼展寬，中央保留 11.6m 車道與人行入口）
  for (const side of [-1, 1]) {
    const wallCx = side * 11.4;
    block(wallCx, 1.05, 0, 11.2, 2.1, 0.9, concreteMat, 0.03, g);
    block(wallCx, 2.2, 0, 11.4, 0.24, 1.08, '#969289', 0.02, g);
    // 牆後修剪整齊的鳳尾竹與龍柏灌木綠帶
    for (const bx of [-3.6, 0, 3.6]) {
      block(wallCx + bx, 0.9, -1.35, 3.2, 1.4, 1.1, '#4f914f', 0.02, g);
    }
    addSolidCollider(wallCx, 0, 11.2, 1.2);
  }

  // 右翼主牆正面鑲嵌：于右任書法「東海大學」
  const wallSignMat = basic({ map: createGateWallSignTex() });
  plane(5.6, 1.56, wallSignMat, 11.4, 1.15, -0.48, 0, Math.PI, g);
  plane(5.6, 1.56, wallSignMat, -11.4, 1.15, -0.48, 0, Math.PI, g);

  // 退縮型警衛管理室（門房，設於車道內側左方，低調優雅懸挑平屋頂）
  const guardX = -8.4;
  const guardZ = 5.4;
  block(guardX, 1.55, guardZ, 4.4, 3.1, 3.6, '#ece6d8', 0.03, g);
  block(guardX, 3.25, guardZ - 0.3, 5.6, 0.32, 4.8, '#9e9a91', 0.025, g);
  const winMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 1.25, 3.72),
    toon('#2e3e52', { transparent: true, opacity: 0.85 })
  );
  winMesh.position.set(guardX, 1.85, guardZ);
  outline(winMesh, 0.015);
  g.add(winMesh);
  addSolidCollider(guardX, guardZ, 4.6, 3.8);

  // 校門兩側校園迎賓喬木
  const cosY = Math.cos(YAW);
  const sinY = Math.sin(YAW);
  for (const [lx, lz, sc] of [
    [-16.2, 4.2, 1.25],
    [16.2, 4.2, 1.25],
    [-15.5, -5.0, 1.1],
    [15.5, -5.0, 1.1],
  ]) {
    toonTree(POS[0] + lx * cosY + lz * sinY, POS[1] - lx * sinY + lz * cosY, sc);
  }
}

export default defineObject({
  id: 'tunghai-gate',
  name: '東海大學正門（台灣大道校門）',
  category: 'landmark',
  interactive: true,
  position: POS,
  cameraView: {
    pos: [-4346, 9.5, 8030],
    target: [-4340, 5.2, 8062],
  },
  build,
  interactions: [
    {
      id: 'tunghai-gate-guide',
      label: '東海大學正門導覽與計程車',
      position: [-4336, 8092],
      radius: 7.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '東海大學｜台灣大道正門（1979 詹耀文設計）',
          text:
            '東海大學正門體現「從土地上長出來的建築」減法美學：沒有華麗高聳牌樓，而是由 15 公尺高的現代主義清水混凝土高塔、退縮式警衛管理室與鑲嵌于右任書法「東海大學」的清水模矮牆組成。\n\n' +
            '沿著約農路與鳳尾竹綠意往前，即可抵達文理大道與路思義教堂。',
          choices: [
            {
              label: '前往路思義教堂（Luce Memorial Chapel）',
              sub: '參觀貝聿銘與陳其寬設計之金黃琉璃菱形磚雙曲教堂',
              badge: '教堂',
              badgeColor: '#d9a036',
              onSelect: () => {
                closeDialog?.();
                teleport?.(-4545.2, 8445, { transitionLabel: '校園巡禮｜前往路思義教堂' });
              },
            },
            {
              label: '前往東海大學乳品小棧',
              sub: '品嚐東海牧場鮮乳與實習冰淇淋',
              badge: '乳品',
              badgeColor: '#2fc4ae',
              onSelect: () => {
                closeDialog?.();
                teleport?.(-4069, 8392, { transitionLabel: '校園巡禮｜前往東海乳品小棧' });
              },
            },
            {
              label: '搭計程車返回高鐵台中站',
              sub: '搭乘台灣小黃前往臺中烏日高鐵站轉乘台灣高鐵',
              badge: 'TAXI',
              badgeColor: '#e8a800',
              onSelect: () => {
                closeDialog?.();
                teleport?.(-3007, 15915, { transitionLabel: '搭乘計程車｜東海大學 ➔ 高鐵台中站' });
              },
            },
          ],
          autoOpenUrl: false,
        });
      },
    },
  ],
  zones: [
    {
      priority: 82,
      test: ({ x, z }) =>
        Math.hypot(x - POS[0], z - POS[1]) <= 26 ? '東海大學・台灣大道正門' : null,
    },
  ],
});
