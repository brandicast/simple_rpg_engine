/**
 * 國立屏東科技大學（NPUST）正門、靜思湖景觀與校門計程車招呼站：
 * 大武山形意象遮陽校門牌樓、南台灣警衛亭、靜思湖水池、椰林與計程車往返高雄高鐵站
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { boxC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const POS = [2962, 32036];
const TAXI_POS = [2982, 32024];

function createNpustSignTex() {
  return canvasTex(640, 148, (ctx, w, h) => {
    ctx.fillStyle = '#24523a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f0c94a';
    ctx.fillRect(0, 0, w, 12);
    ctx.fillRect(0, h - 12, w, 12);
    ctx.strokeStyle = '#ece6d8';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 16, w - 12, h - 32);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 42px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('國立屏東科技大學', w / 2, 56);

    ctx.fillStyle = '#a8e6a3';
    ctx.font = '900 18px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('NATIONAL PINGTUNG UNIVERSITY OF SCIENCE & TECHNOLOGY', w / 2, 104);
  });
}

function createTaxiPostTex() {
  return canvasTex(360, 112, (ctx, w, h) => {
    ctx.fillStyle = '#232a4d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 0, w, 34);
    ctx.fillStyle = '#232a4d';
    ctx.font = '900 20px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAXI STAND ・ 屏科大招呼站', w / 2, 17);
    ctx.fillStyle = '#ffd000';
    ctx.font = '900 30px "Noto Sans TC", sans-serif';
    ctx.fillText('往 高雄高鐵站（左營）', w / 2, 74);
  });
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  scene.add(g);

  // 校門寬敞草原與學府路入口廣場
  flat(42, 28, '#86c35a', 0, 0.015, 0, g);
  flat(14, 24, '#dcd4c4', 0, 0.022, 0, g);

  // 兩翼校名石碑與熱帶綠籬
  for (const side of [-1, 1]) {
    block(side * 9.2, 1.4, 0, 6.4, 2.8, 1.0, '#ece6d8', 0.03, g);
    block(side * 9.2, 2.95, 0, 6.8, 0.3, 1.2, '#2f6f4f', 0.02, g);
    block(side * 9.2, 0.45, 1.1, 5.8, 0.9, 1.0, '#4c9a47', 0.02, g);
    boxC(POS[0] + side * 9.2 - 3.3, POS[0] + side * 9.2 + 3.3, POS[1] - 0.8, POS[1] + 1.6);
  }
  const signMat = basic({ map: createNpustSignTex() });
  plane(5.8, 1.35, signMat, -9.2, 1.5, 0.56, 0, 0, g);
  plane(5.8, 1.35, signMat, -9.2, 1.5, -0.56, 0, Math.PI, g);

  // 大武山形意象雙翼遮陽門樓（中央保留 10m 開放車道與步道）
  for (const px of [-5.5, 5.5]) {
    block(px, 2.6, 0, 1.1, 5.2, 1.1, '#dfd6c5', 0.025, g);
    boxC(POS[0] + px - 0.6, POS[0] + px + 0.6, POS[1] - 0.6, POS[1] + 0.6);
  }
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.35, 3.2), toon('#2f6f4f'));
  roofL.position.set(-3.2, 5.95, 0);
  roofL.rotation.z = 0.22;
  outline(roofL, 0.025);
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.35, 3.2), toon('#2f6f4f'));
  roofR.position.set(3.2, 5.95, 0);
  roofR.rotation.z = -0.22;
  outline(roofR, 0.025);
  g.add(roofL, roofR);

  // 南台灣通風遮陽警衛亭（東側）
  block(4.8, 1.45, -3.4, 3.2, 2.9, 2.8, '#ece6d8', 0.025, g);
  block(4.8, 3.05, -3.4, 4.2, 0.3, 3.8, '#c77563', 0.02, g);
  boxC(POS[0] + 3.1, POS[0] + 6.5, POS[1] - 4.9, POS[1] - 1.9);

  // 西側靜思湖親水池意象與木棧台
  flat(12, 8.5, '#58b4e3', -14.5, 0.028, -6.5, g);
  block(-14.5, 0.18, -1.8, 6.2, 0.3, 1.8, '#a57a4f', 0.018, g);

  // 東側校門計程車招呼站（靠近 [2982, 32024]）
  const tx = TAXI_POS[0] - POS[0]; // +20
  const tz = TAXI_POS[1] - POS[1]; // -12
  flat(8, 7, '#d4cfc2', tx, 0.02, tz, g);
  block(tx + 3.2, 1.6, tz, 0.24, 3.2, 0.24, '#363a45', 0.015, g);
  block(tx + 3.2, 3.25, tz, 3.2, 0.24, 2.2, '#ffd000', 0.02, g);
  const taxiSign = basic({ map: createTaxiPostTex() });
  plane(2.4, 0.75, taxiSign, tx + 3.2, 2.7, tz + 1.15, 0, 0, g);
  plane(2.4, 0.75, taxiSign, tx + 3.2, 2.7, tz - 1.15, 0, Math.PI, g);
  // 黃色計程車
  block(tx + 4.8, 0.55, tz, 1.8, 0.65, 4.0, '#ffd000', 0.02, g);
  block(tx + 4.8, 1.1, tz, 1.5, 0.48, 2.0, '#ffd000', 0.015, g);
  boxC(TAXI_POS[0] + 2.8, TAXI_POS[0] + 5.8, TAXI_POS[1] - 2.2, TAXI_POS[1] + 2.2, { maxY: 3.4 });

  // 國家公園大學椰林／樹海意象
  for (const [ox, oz, sc] of [
    [-16, 4.5, 1.35],
    [-12, 8.5, 1.25],
    [14, 5.0, 1.3],
    [14, -7.0, 1.2],
  ]) {
    toonTree(POS[0] + ox, POS[1] + oz, sc);
  }
}

export default defineObject({
  id: 'npust-gate',
  name: '國立屏東科技大學正門',
  category: 'landmark',
  interactive: true,
  position: POS,
  cameraView: {
    pos: [2988, 12, 32068],
    target: [POS[0], 3.5, POS[1]],
  },
  build,
  interactions: [
    {
      id: 'npust-taxi-back',
      label: '搭乘計程車返回高雄高鐵站',
      position: TAXI_POS,
      radius: 6.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '屏科大校門｜計程車招呼站',
          text: '計程車司機已準備好載您回到高鐵左營站轉乘台灣高鐵！',
          emptyTransitText: '計程車招呼站：目前前往高鐵左營站的接駁尚未開放（請先完成相關前置任務）。',
          choices: [
            {
              label: '高雄高鐵站（左營站計程車等待區）',
              sub: '經國道返回高鐵左營站，可轉乘高鐵北上台中／台北',
              badge: 'TAXI',
              badgeColor: '#ffd000',
              transitTarget: { x: -3000, z: 25115, zoneId: 'kaohsiung-hsr' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(-3000, 25115, {
                  transitionLabel: '搭乘計程車｜屏東科技大學 ➔ 高雄高鐵站（左營）',
                });
              },
            },
          ],
          autoOpenUrl: false,
        });
      },
    },
    {
      id: 'npust-guide',
      label: '查看屏東科技大學導覽',
      position: [2962, 32042],
      radius: 4.5,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: '國立屏東科技大學（NPUST）',
          text: '位於屏東縣內埔鄉老埤村學府路 1 號，全臺單一校區面積最廣闊，擁有熱帶樹海、牧草草原、靜思湖與野生動物收容中心等豐富自然景觀，素有「國家公園大學」美譽！',
        });
      },
    },
  ],
  zones: [
    {
      priority: 80,
      test: ({ x, z }) => (Math.hypot(x - POS[0], z - POS[1]) <= 36 ? '屏東・國立屏東科技大學' : null),
    },
  ],
});
