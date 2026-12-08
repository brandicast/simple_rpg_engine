/**
 * 文山區・清溪綠地（小坑溪親水文學步道）：近自然生態工法溪石魚梯、親水木棧平台、文學詩碑牌坊、百年老朴樹與百年石板土地公廟（廟中廟）
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { boxC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const POS = [4836, 6092];

function createGreenwayArchTex() {
  return canvasTex(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#365842';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ece6d8';
    ctx.lineWidth = 5;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.fillStyle = '#fffaef';
    ctx.font = '900 44px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('清溪綠地・小坑溪', w / 2, 46);

    ctx.fillStyle = '#a8e6a3';
    ctx.font = '700 24px "Noto Sans TC", sans-serif';
    ctx.fillText('親水文學步道  QINGXI LITERARY TRAIL', w / 2, 94);
  });
}

function createPoemPlaqueTex(lineA, lineB) {
  return canvasTex(256, 384, (ctx, w, h) => {
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#4e6f56';
    ctx.fillRect(0, 0, w, 24);
    ctx.fillRect(0, h - 24, w, 24);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 30px "Noto Serif TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const drawCol = (txt, x) => {
      [...txt].forEach((ch, idx) => {
        ctx.fillText(ch, x, 64 + idx * 38);
      });
    };
    drawCol(lineA, w * 0.65);
    drawCol(lineB, w * 0.35);
  });
}

function createFudeSignTex() {
  return canvasTex(256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#a62626';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 5;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#ffd166';
    ctx.font = '900 44px "Noto Serif TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('福德宮', w / 2, h / 2 + 2);
  });
}

function buildStoneShrine(x, z, parent) {
  // 百年石板土地公廟（廟中廟造型：外護紅瓦遮雨棚 + 內砌石板小祠 + 紅燈籠 + 香爐）
  const s = new THREE.Group();
  s.position.set(x, 0, z);
  parent.add(s);

  block(0, 0.16, 0, 3.8, 0.32, 3.6, '#b8b2a4', 0.02, s);
  // 外護鐵紅瓦棚柱與雙坡紅瓦屋頂
  for (const [px, pz] of [
    [-1.55, -1.45],
    [1.55, -1.45],
    [-1.55, 1.45],
    [1.55, 1.45],
  ]) {
    block(px, 1.35, pz, 0.2, 2.3, 0.2, '#b04038', 0.015, s);
  }
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.18, 4.0), toon('#c84b3e'));
  roofL.position.set(-1.05, 2.75, 0);
  roofL.rotation.z = 0.28;
  roofL.castShadow = true;
  outline(roofL, 0.02);
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.18, 4.0), toon('#c84b3e'));
  roofR.position.set(1.05, 2.75, 0);
  roofR.rotation.z = -0.28;
  roofR.castShadow = true;
  outline(roofR, 0.02);
  s.add(roofL, roofR);
  block(0, 3.05, 0, 0.28, 0.24, 4.1, '#f0c94a', 0.015, s);

  // 內側百年石板小祠本體
  block(0, 0.9, 0.25, 1.65, 1.25, 1.55, '#8f8b82', 0.02, s);
  block(0, 1.68, 0.25, 1.95, 0.28, 1.85, '#76726a', 0.02, s);
  block(0, 0.85, -0.54, 0.78, 0.88, 0.1, '#2f2924', 0, s);

  // 牌匾「福德宮」、左右紅燈籠與石雕香爐
  const fudeMat = basic({ map: createFudeSignTex() });
  plane(1.6, 0.6, fudeMat, 0, 2.32, -1.58, 0, Math.PI, s);
  const lanternMat = basic({ color: '#e63946' });
  for (const lx of [-1.25, 1.25]) {
    block(lx, 2.15, -1.52, 0.28, 0.36, 0.28, lanternMat, 0.012, s);
  }
  block(0, 0.56, -1.15, 0.42, 0.44, 0.42, '#7a756d', 0.015, s);

  boxC(POS[0] + x - 1.95, POS[0] + x + 1.95, POS[1] + z - 1.85, POS[1] + z + 1.85, { maxY: 3.3 });
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  scene.add(g);

  // 綠意公園草坪地坪與親水石板步道
  flat(26, 20, '#86c35a', 0, 0.02, 0, g);
  flat(18, 3.6, '#d9d1c0', 0, 0.025, -4.5, g);

  // 小坑溪近自然生態工法溪段（砌石護岸 + 跌水魚梯石階 + 澄澈溪水）
  flat(18, 5.2, '#9b9589', 0, 0.018, 4.6, g);
  flat(17.6, 3.6, '#58b4e3', 0, 0.028, 4.6, g);
  for (let i = 0; i < 4; i++) {
    const sx = -5.5 + i * 3.6;
    block(sx, 0.14, 4.6, 0.55, 0.26, 3.8, '#b4ada0', 0.015, g);
    flat(0.28, 3.6, '#eef7fc', sx + 0.35, 0.032, 4.6, g);
  }

  // 親水木棧觀景平台＋木欄杆（讓玩家自由走上去賞溪）
  flat(15.5, 4.6, '#b98b5a', -0.5, 0.045, 0.6, g);
  for (let rx = -7.2; rx <= 6.2; rx += 2.2) {
    block(rx, 0.46, 2.75, 0.14, 0.88, 0.14, '#7d5a3a', 0.01, g);
  }
  block(-0.5, 0.86, 2.75, 14.0, 0.1, 0.16, '#8c6642', 0.012, g);

  // 入口木構「清溪綠地・小坑溪親水文學步道」牌樓
  for (const px of [-2.4, 2.4]) {
    block(px, 1.75, -5.6, 0.28, 3.5, 0.28, '#6e5238', 0.02, g);
  }
  block(0, 3.55, -5.6, 6.0, 0.42, 0.65, '#4e6f56', 0.02, g);
  const archMat = basic({ map: createGreenwayArchTex() });
  plane(5.2, 1.3, archMat, 0, 2.95, -5.88, 0, Math.PI, g);
  plane(5.2, 1.3, archMat, 0, 2.95, -5.32, 0, 0, g);

  // 文學詩碑（小坑溪清溪意象書法碑）
  const poemMat = basic({ map: createPoemPlaqueTex('溪水潺潺過石階', '林間詩韻伴清風') });
  block(-5.6, 1.05, -2.2, 1.45, 2.1, 0.28, '#c7bfb0', 0.02, g);
  plane(1.32, 1.98, poemMat, -5.6, 1.08, -2.36, 0, Math.PI, g);
  plane(1.32, 1.98, poemMat, -5.6, 1.08, -2.04, 0, 0, g);
  boxC(POS[0] - 6.4, POS[0] - 4.8, POS[1] - 2.4, POS[1] - 2.0, { maxY: 2.2 });

  // 百年老朴樹（大樹圍石砌花台）
  block(6.8, 0.25, -1.5, 3.2, 0.5, 3.2, '#9e978b', 0.02, g);
  toonTree(POS[0] + 6.8, POS[1] - 1.5, 1.85);

  // 百年石板土地公廟（廟中廟）
  buildStoneShrine(-9.4, 0.5, g);

  // 周邊綠意植栽
  toonTree(POS[0] - 11.2, POS[1] + 7.5, 1.15);
  toonTree(POS[0] + 10.5, POS[1] + 7.5, 1.2);
}

export default defineObject({
  id: 'qingxi-greenway',
  name: '文山區・清溪綠地（親水文學步道）',
  category: 'landmark',
  interactive: true,
  position: POS,
  cameraView: {
    pos: [4836, 9.5, 6069],
    target: [4836, 2.5, 6093],
  },
  build,
  interactions: [
    {
      id: 'qingxi-guide',
      label: '清溪綠地與小坑溪導覽',
      position: [4836, 6085],
      radius: 6.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '文山區・清溪綠地（小坑溪親水文學步道）',
          text:
            '位於政大一街旁的小坑溪親水文學步道，採用近自然生態工法構築魚梯、砌石跌水工與親水木棧道。\n\n' +
            '沿著小坑溪散步，除了可賞溪聽泉、閱讀文學詩碑，步道旁更保有見證文山開墾史的百年老朴樹與百年石板土地公廟（廟中廟）！',
          choices: [
            {
              label: '前往政大實小・北政國中生活圈',
              sub: '回到指南路三段校區與便利商店街廓',
              badge: '文山',
              badgeColor: '#2f6f4f',
              transitTarget: { x: 4439.1, z: 6140.96, zoneId: 'nccu' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4439.1, 6140.96, { transitionLabel: '前往｜政大實小・北政國中' });
              },
            },
            {
              label: '前往國立政治大學正門（指南路二段）',
              sub: '漫步四維道中軸、羅馬廣場，或沿秀明路前往動物園轉乘文湖線',
              badge: '政大',
              badgeColor: '#8d2f2b',
              transitTarget: { x: 4134, z: 5805, zoneId: 'nccu' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4134, 5805, { transitionLabel: '前往｜政治大學' });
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
        Math.hypot(x - POS[0], z - POS[1]) <= 20 ? '文山區・清溪綠地' : null,
    },
  ],
});
