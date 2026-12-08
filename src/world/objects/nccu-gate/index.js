/**
 * 國立政治大學正門（指南路二段 64 號／四維道入口）：
 * 開放社區式暖石紅陶校門矮牆、「親愛精誠」牌匾、西側警衛室（替換 OSM #1435674034）與四維道迎賓軸線
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const POS = [4129, 5806];
const YAW = -0.213; // 平行指南路二段走向

function createGateSignTex(line1, line2, accent = '#b86d57') {
  return canvasTex(512, 144, (ctx, w, h) => {
    ctx.fillStyle = '#ece6d8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, w, 14);
    ctx.fillRect(0, h - 14, w, 14);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 5;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 46px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(line1, w / 2, 54);

    ctx.fillStyle = '#5c493e';
    ctx.font = '900 22px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText(line2, w / 2, 106);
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

  // 開放式迎賓入口地坪與中央四維道軸線鋪面（保留 12m 通道暢通）
  flat(36, 16, '#dcd4c4', 0, 0.018, 2, g);
  flat(12.2, 22, '#626a78', 0, 0.022, 4, g);
  flat(1.0, 18, '#c7bfb0', -5.6, 0.025, 4, g);
  flat(1.0, 18, '#c7bfb0', 5.6, 0.025, 4, g);

  // 兩翼暖石與紅陶磚校門主牆＋立柱（保留中央 [-6..+6] 開口）
  const mainSignMat = basic({ map: createGateSignTex('國立政治大學', 'NATIONAL CHENGCHI UNIVERSITY') });
  const mottoSignMat = basic({ map: createGateSignTex('親 愛 精 誠', 'NCCU ・ SINCE 1927', '#232a4d') });

  for (const side of [-1, 1]) {
    const innerX = side * 6.4;
    // 內側方形石柱
    block(innerX, 1.85, 0, 1.35, 3.7, 1.35, '#dfd6c5', 0.03, g);
    block(innerX, 3.85, 0, 1.55, 0.35, 1.55, '#b86d57', 0.02, g);
    addSolidCollider(innerX, 0, 1.45, 1.45);

    // 外延矮牆與綠意花台
    const wallX = side * 12.6;
    block(wallX, 1.1, 0, 10.8, 2.2, 0.85, '#dfd6c5', 0.03, g);
    block(wallX, 2.28, 0, 11.1, 0.24, 1.05, '#b86d57', 0.02, g);
    block(wallX, 0.45, -1.15, 9.6, 0.9, 1.2, '#4f8c54', 0.02, g);
    addSolidCollider(wallX, 0, 10.8, 1.05);
  }

  // 右翼（指南路主視覺面）懸掛「國立政治大學」，左翼懸掛「親愛精誠」
  plane(5.8, 1.62, mainSignMat, 12.6, 1.2, -0.45, 0, Math.PI, g);
  plane(5.8, 1.62, mainSignMat, 12.6, 1.2, 0.45, 0, 0, g);
  plane(5.2, 1.46, mottoSignMat, -12.6, 1.2, -0.45, 0, Math.PI, g);
  plane(5.2, 1.46, mottoSignMat, -12.6, 1.2, 0.45, 0, 0, g);

  // 西側現代退縮型警衛室（對應並替換 OSM #1435674034，設於 local x = -11.5, z = +5.2）
  const guardX = -11.5;
  const guardZ = 5.2;
  block(guardX, 1.55, guardZ, 5.8, 3.1, 4.4, '#ece6d8', 0.03, g);
  block(guardX, 3.25, guardZ - 0.3, 6.8, 0.34, 5.4, '#b86d57', 0.025, g);
  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(5.1, 1.3, 4.52),
    toon('#8bc7e8', { transparent: true, opacity: 0.72 })
  );
  glass.position.set(guardX, 1.85, guardZ);
  outline(glass, 0.015);
  g.add(glass);
  addSolidCollider(guardX, guardZ, 5.9, 4.5);

  // 門前與四維道兩側校園行道樹
  const cosY = Math.cos(YAW);
  const sinY = Math.sin(YAW);
  for (const [lx, lz, sc] of [
    [-16.8, -2.8, 1.15],
    [16.8, -2.8, 1.15],
    [-8.5, 11.2, 1.2],
    [8.5, 11.2, 1.2],
  ]) {
    toonTree(POS[0] + lx * cosY + lz * sinY, POS[1] - lx * sinY + lz * cosY, sc);
  }
}

export default defineObject({
  id: 'nccu-gate',
  name: '國立政治大學正門（四維道入口）',
  category: 'landmark',
  interactive: true,
  position: POS,
  replacesOsmIds: [1435674034],
  cameraView: {
    pos: [4124, 9.5, 5776],
    target: [4130, 3.5, 5808],
  },
  build,
  interactions: [
    {
      id: 'nccu-gate-guide',
      label: '國立政治大學正門導覽',
      position: [4134, 5802],
      radius: 7.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '國立政治大學｜指南路正門・四維道入口',
          text:
            '政大正門位於文山區指南路二段 64 號，採開放融入社區的設計語彙：暖石紅陶校門矮牆與「親愛精誠」銘牌後方，是筆直延伸的四維道中軸，直通歷史建築「果夫樓」、「志希樓」與校園社交核心「羅馬廣場」。\n\n' +
            '沿指南路與環山道向南可抵達政大操場與體育館，向東南走則可造訪北政國中、政大實小與清溪綠地。',
          choices: [
            {
              label: '前往清溪綠地（小坑溪親水文學步道）',
              sub: '賞溪聽泉、探訪百年老朴樹與百年石板土地公廟',
              badge: '綠地',
              badgeColor: '#365842',
              transitTarget: { x: 4836, z: 6085, zoneId: 'nccu-es' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4836, 6085, { transitionLabel: '前往｜文山區・清溪綠地' });
              },
            },
            {
              label: '前往北政國中・政大實小生活圈',
              sub: '探索指南路三段學區街道與兩校校門',
              badge: '學區',
              badgeColor: '#2f6f4f',
              transitTarget: { x: 4526, z: 6134, zoneId: 'nccu-es' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4526, 6134, { transitionLabel: '前往｜北政國中・政大實小' });
              },
            },
            {
              label: '前往政大操場・體育館',
              sub: '景美溪畔 400m 田徑場、體育館、網球場與河堤球場',
              badge: '運動',
              badgeColor: '#c85038',
              transitTarget: { x: 4026, z: 6008, zoneId: 'nccu' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4026, 6008, { transitionLabel: '前往｜政大操場・體育館' });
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
        Math.hypot(x - POS[0], z - POS[1]) <= 24 ? '政治大學・四維道正門' : null,
    },
  ],
});
