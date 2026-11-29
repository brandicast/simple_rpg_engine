/**
 * 國立臺北科技大學正門（忠孝東路三段 1 號）：
 * 開放式生態「綠大門」木格柵與植栽牆、校名石碑、生態水池與警衛室（替換 OSM #315840552）
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const POS = [40.5, -293.5];
const YAW = -0.059; // 平行忠孝東路三段走向

function createNtutSignTex() {
  return canvasTex(640, 160, (ctx, w, h) => {
    ctx.fillStyle = '#1d366f';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c69b3c';
    ctx.fillRect(0, 0, w, 12);
    ctx.fillRect(0, h - 12, w, 12);
    ctx.strokeStyle = '#ece6d8';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 16, w - 16, h - 32);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 44px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('國立臺北科技大學', w / 2, 62);

    ctx.fillStyle = '#f0c94a';
    ctx.font = '900 18px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('NATIONAL TAIPEI UNIVERSITY OF TECHNOLOGY', w / 2, 114);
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

  // 開放式入口廣場鋪面（中央保留寬敞通行空間）
  flat(26, 12, '#dcd4c4', 0, 0.02, 0, g);
  flat(10.5, 14, '#cfc5b4', -2.5, 0.024, 0, g);

  // 西側校門石碑與垂直綠牆（「綠大門」意象）
  block(-10.5, 1.4, 0.2, 6.2, 2.8, 1.0, '#9c9e99', 0.03, g);
  block(-10.5, 2.95, 0.2, 6.5, 0.3, 1.25, '#8a6a42', 0.02, g);
  block(-10.5, 1.4, -0.42, 5.4, 2.1, 0.22, '#4c9a47', 0.02, g);
  block(-10.5, 1.4, 0.82, 5.4, 2.1, 0.22, '#4c9a47', 0.02, g);
  addSolidCollider(-10.5, 0.2, 6.4, 1.5);

  const signMat = basic({ map: createNtutSignTex() });
  plane(5.8, 1.45, signMat, -10.5, 1.55, 0.96, 0, 0, g);
  plane(5.8, 1.45, signMat, -10.5, 1.55, -0.56, 0, Math.PI, g);

  // 西側生態水池與木棧景觀台
  flat(4.8, 3.2, '#58b4e3', -10.5, 0.03, -3.2, g);
  block(-10.5, 0.2, -3.2, 5.2, 0.38, 3.6, '#b9b8b2', 0.02, g);
  addSolidCollider(-10.5, -3.2, 5.2, 3.6);

  // 兩側木格柵迎賓拱架柱（中央留出 -6.5 .. +2.2 全開放通道）
  for (const px of [-6.8, 2.4]) {
    block(px, 2.2, 0.2, 0.9, 4.4, 0.9, '#9c9e99', 0.025, g);
    block(px, 4.55, 0.2, 1.2, 0.35, 1.2, '#2f6f4f', 0.02, g);
    addSolidCollider(px, 0.2, 1.0, 1.0);
  }
  // 頂部橫向木格柵天篷（y = 4.5m 不擋行人通行）
  for (let i = -5; i <= 1; i++) {
    block(-2.2 + i * 1.15, 4.65, 0.2, 0.22, 0.28, 2.2, '#8a6a42', 0.015, g);
  }

  // 東側警衛室（精準對應並取代 OSM #315840552，local x ≈ +6.9, z ≈ +0.4）
  const gx = 6.9;
  const gz = 0.4;
  block(gx, 1.65, gz, 7.8, 3.3, 5.8, '#ece6d8', 0.03, g);
  block(gx, 3.48, gz + 0.35, 8.6, 0.36, 6.8, '#2f6f4f', 0.025, g);
  block(gx, 0.55, gz, 8.0, 1.1, 6.0, '#c77563', 0.02, g);
  const winBox = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 1.35, 5.92),
    toon('#8bc7e8', { transparent: true, opacity: 0.72 })
  );
  winBox.position.set(gx, 2.0, gz);
  outline(winBox, 0.015);
  g.add(winBox);
  addSolidCollider(gx, gz, 8.0, 6.0);

  // 校門兩側行道樹
  const cosY = Math.cos(YAW);
  const sinY = Math.sin(YAW);
  for (const [lx, lz, sc] of [
    [-14.6, -1.8, 1.1],
    [12.4, -2.5, 1.1],
  ]) {
    const wx = POS[0] + lx * cosY + lz * sinY;
    const wz = POS[1] - lx * sinY + lz * cosY;
    toonTree(wx, wz, sc);
  }
}

export default defineObject({
  id: 'ntut-gate',
  name: '國立臺北科技大學正門',
  category: 'landmark',
  interactive: true,
  position: POS,
  replacesOsmIds: [315840552],
  cameraView: {
    pos: [40.5, 9.5, -268],
    target: [40.5, 2.5, -294],
  },
  build,
  interactions: [
    {
      id: 'ntut-gate-info',
      label: '查看臺北科技大學正門導覽',
      position: [37.5, -290],
      radius: 3.4,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: '國立臺北科技大學（Taipei Tech）',
          text: '位於臺北市大安區忠孝東路三段 1 號，前身為 1912 年創立的工業講習所。正門採開放式生態「綠大門」設計，串聯校園生態水池、百年古蹟紅樓與建國啤酒廠歷史園區！',
        });
      },
    },
  ],
  zones: [
    {
      priority: 72,
      test: ({ x, z }) => (Math.hypot(x - POS[0], z - POS[1]) <= 18 ? '臺北科技大學・校門廣場' : null),
    },
  ],
});
