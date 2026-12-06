/**
 * 臺北市指南實驗國民小學（指南路三段 38 巷）：
 * 貓空茶鄉木構校門牌樓、綠意茶園花台與實驗小學導覽互動
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { boxC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, plane } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const POS = [4940, 7034];

function createZhinanSignTex() {
  return canvasTex(512, 136, (ctx, w, h) => {
    ctx.fillStyle = '#4e6f56';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ece6d8';
    ctx.lineWidth = 5;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.fillStyle = '#fffaef';
    ctx.font = '900 36px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('臺北市指南實驗國民小學', w / 2, 50);

    ctx.fillStyle = '#a8e6a3';
    ctx.font = '900 20px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('ZHINAN EXPERIMENTAL ELEMENTARY SCHOOL', w / 2, 98);
  });
}

function createApproachSignTex() {
  return canvasTex(320, 96, (ctx, w, h) => {
    ctx.fillStyle = '#4e6f56';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fffaef';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#fffaef';
    ctx.font = '900 32px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('指南實驗國小 ➔', w / 2, h / 2 + 1);
  });
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  scene.add(g);

  flat(18, 12, '#d8d0c0', 0, 0.02, 0, g);
  flat(22, 10, '#86c35a', 0, 0.015, 2, g);

  // 由西側指南橋／三玄宮步道 ([4901, 7034]) 直達校門 ([4940, 7034]) 的 4.2m 校前通道
  flat(39, 4.2, '#dcd4c4', -19.5, 0.021, 0, g);
  flat(39, 0.22, '#9e978b', -19.5, 0.023, -2.05, g);
  flat(39, 0.22, '#9e978b', -19.5, 0.023, 2.05, g);

  // 指南橋南側路旁木作方向指示牌（[4904, 7031.4]）
  block(-36, 1.3, -2.6, 0.16, 2.6, 0.16, '#8a6a42', 0.012, g);
  const approachMat = basic({ map: createApproachSignTex() });
  approachMat.side = THREE.DoubleSide;
  plane(2.4, 0.72, approachMat, -36, 2.28, -2.6, 0, 0, g);
  boxC(POS[0] - 36.15, POS[0] - 35.85, POS[1] - 2.75, POS[1] - 2.45, { maxY: 2.7 });

  // 原木與暖石校門雙柱＋深綠斜屋頂門樓
  for (const px of [-4.2, 4.2]) {
    block(px, 1.9, 0, 0.9, 3.8, 0.9, '#8a6a42', 0.02, g);
    block(px, 0.45, 0, 1.15, 0.9, 1.15, '#c7bfb0', 0.02, g);
    boxC(POS[0] + px - 0.6, POS[0] + px + 0.6, POS[1] - 0.6, POS[1] + 0.6);
  }
  block(0, 4.05, 0, 10.6, 0.45, 1.6, '#365842', 0.025, g);

  // 校名石碑與茶園綠籬花台
  block(-6.6, 1.15, 0, 3.6, 2.3, 0.6, '#ece6d8', 0.02, g);
  plane(3.4, 0.9, basic({ map: createZhinanSignTex() }), -6.6, 1.25, -0.35, 0, Math.PI, g);
  boxC(POS[0] - 8.4, POS[0] - 4.8, POS[1] - 0.35, POS[1] + 0.35);

  block(6.6, 0.45, 0, 3.6, 0.9, 1.2, '#4c9a47', 0.02, g);
  boxC(POS[0] + 4.8, POS[0] + 8.4, POS[1] - 0.6, POS[1] + 0.6);

  toonTree(POS[0] - 9.2, POS[1] + 2.5, 1.2);
  toonTree(POS[0] + 9.2, POS[1] + 2.5, 1.15);
}

export default defineObject({
  id: 'zhinan-es',
  name: '臺北市指南實驗國民小學',
  category: 'landmark',
  interactive: true,
  position: POS,
  cameraView: {
    pos: [4940, 7.5, 7014],
    target: [4940, 2.2, 7034],
  },
  build,
  interactions: [
    {
      id: 'zhinan-es-info',
      label: '查看指南國小導覽',
      position: [4940, 7030],
      radius: 3.6,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: '臺北市指南實驗國民小學',
          text: '坐落於貓空茶鄉清幽綠地之間的森林實驗小學，結合茶文化、生態探索與在地人文課程，沿著指南路三段往下即可回到清溪綠地與政大生活圈！',
        });
      },
    },
  ],
  zones: [
    {
      priority: 74,
      test: ({ x, z }) => (Math.hypot(x - POS[0], z - POS[1]) <= 15 ? '文山區・指南國小' : null),
    },
  ],
});
