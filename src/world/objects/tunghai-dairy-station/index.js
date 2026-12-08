/**
 * 東海大學・乳品小棧雙向接駁／計程車招呼站：
 * 設於力行路北側（乳品小棧正對面），提供奶白薄荷青牧場風候車亭、牛奶盒意象立柱與乳牛斑點站牌，
 * 支援由乳品小棧雙向接駁返回東海校門、路思義教堂與高鐵台中站。
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { defineObject } from '../../registry.js';

const POS = [-4067.0, 8382.8];
const YAW = -0.223; // 平行力行路走向，正面 +z 面向 OSM 乳品小棧 (#227075021)
const INTERACT_POS = [-4067.7, 8385.9];
const GATE_TAXI_POS = [-4323.2, 8092.0];
const LUCE_GUIDE_POS = [-4545.2, 8445];
const TAICHUNG_HSR_TAXI_POS = [-3007, 15915];

function createDairyBannerTex() {
  return canvasTex(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f4f0e4';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2fc4ae';
    ctx.fillRect(0, 0, w, 34);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, h - 14, w, 14);

    ctx.strokeStyle = '#232a4d';
    ctx.lineWidth = 5;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 20px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DAIRY STATION SHUTTLE & TAXI', w / 2, 18);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 30px "Noto Sans TC", sans-serif';
    ctx.fillText('東海乳品小棧・接駁／計程車招呼站', w / 2, 74);
  });
}

function createDairyPostTex() {
  return canvasTex(280, 200, (ctx, w, h) => {
    ctx.fillStyle = '#f7f4ec';
    ctx.fillRect(0, 0, w, h);

    // 牧場乳牛斑點邊角裝飾
    ctx.fillStyle = '#232a4d';
    for (const [cx, cy, r] of [
      [28, 72, 14],
      [252, 88, 16],
      [34, 174, 12],
      [246, 172, 13],
    ]) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 0, w, 46);
    ctx.fillStyle = '#2fc4ae';
    ctx.fillRect(0, h - 38, w, 38);

    ctx.strokeStyle = '#232a4d';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 24px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAXI ・ 校園公車', w / 2, 24);

    ctx.font = '900 34px "Noto Sans TC", sans-serif';
    ctx.fillText('乳品小棧站', w / 2, 98);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 16px "Noto Sans TC", sans-serif';
    ctx.fillText('校門 ⇄ 教堂 ⇄ 高鐵台中站', w / 2, h - 19);
  });
}

function createMilkCartonTex() {
  return canvasTex(160, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f4f0e4';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2fc4ae';
    ctx.fillRect(0, 0, w, 68);
    ctx.fillRect(0, h - 36, w, 36);

    ctx.strokeStyle = '#232a4d';
    ctx.lineWidth = 5;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 28px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('東海', w / 2, 34);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 32px "Noto Sans TC", sans-serif';
    ctx.fillText('鮮乳', w / 2, 122);
    ctx.font = '700 22px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('MILK', w / 2, 168);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 18px "Noto Sans TC", sans-serif';
    ctx.fillText('乳品小棧', w / 2, h - 18);
  });
}

function addOrientedCollider(cx, cz, w, d) {
  const hw = w / 2;
  const hd = d / 2;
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
  polyC(pts, [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]);
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  g.rotation.y = YAW;
  scene.add(g);

  // 候車石磚地坪與臨路黃色停靠標線
  flat(8.4, 3.8, '#e4dfd2', 0, 0.018, 0, g);
  flat(7.8, 0.24, '#ffd000', 0, 0.026, 1.75, g);

  // 東海牧場乳品風格候車亭
  for (const lx of [-2.4, 2.4]) {
    block(lx, 1.45, -0.85, 0.22, 2.9, 0.22, '#363a45', 0.015, g);
  }
  const glassBack = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 2.2, 0.12),
    toon('#88c8e8', { transparent: true, opacity: 0.55 })
  );
  glassBack.position.set(0, 1.4, -0.85);
  g.add(glassBack);

  // 木質候車長椅
  block(0, 0.44, -0.45, 3.2, 0.16, 0.55, '#a57a4f', 0.014, g);
  for (const bx of [-1.2, 1.2]) {
    block(bx, 0.2, -0.45, 0.24, 0.4, 0.44, '#363a45', 0.012, g);
  }

  // 奶白 + 薄荷青雙層頂棚與計程車黃邊條
  block(0, 2.95, -0.2, 5.8, 0.22, 2.2, '#f4f0e4', 0.02, g);
  block(0, 3.14, -0.2, 5.95, 0.16, 2.32, '#2fc4ae', 0.018, g);
  block(0, 2.86, 0.92, 5.8, 0.12, 0.14, '#ffd000', 0.012, g);

  const bannerMat = basic({ map: createDairyBannerTex() });
  plane(4.8, 0.88, bannerMat, 0, 3.06, 0.99, 0, 0, g);
  plane(4.8, 0.88, bannerMat, 0, 3.06, -1.39, 0, Math.PI, g);

  // 右側獨立乳牛斑點造型站牌立柱
  block(3.4, 0.14, 0, 0.6, 0.28, 0.6, '#b9b8b2', 0.015, g);
  block(3.4, 1.55, 0, 0.14, 3.1, 0.14, '#232a4d', 0.012, g);
  block(3.4, 2.65, 0, 1.38, 0.96, 0.12, '#ffd000', 0.015, g);
  const postMat = basic({ map: createDairyPostTex() });
  plane(1.32, 0.9, postMat, 3.4, 2.65, 0.07, 0, 0, g);
  plane(1.32, 0.9, postMat, 3.4, 2.65, -0.07, 0, Math.PI, g);

  // 左側東海鮮乳牛奶盒造型地標立柱
  block(-3.5, 0.12, -0.5, 0.82, 0.24, 0.82, '#d8d2c4', 0.015, g);
  block(-3.5, 0.94, -0.5, 0.68, 1.4, 0.68, '#f4f0e4', 0.018, g);
  const cartonMat = basic({ map: createMilkCartonTex() });
  plane(0.62, 1.25, cartonMat, -3.5, 0.94, -0.15, 0, 0, g);
  plane(0.62, 1.25, cartonMat, -3.5, 0.94, -0.85, 0, Math.PI, g);

  const roofGeo = new THREE.ConeGeometry(0.56, 0.42, 4);
  const roofMesh = new THREE.Mesh(roofGeo, toon('#2fc4ae'));
  roofMesh.position.set(-3.5, 1.85, -0.5);
  roofMesh.rotation.y = Math.PI / 4;
  roofMesh.castShadow = true;
  outline(roofMesh, 0.015);
  g.add(roofMesh);
  block(-3.5, 2.04, -0.5, 0.64, 0.14, 0.12, '#2fc4ae', 0.012, g);

  // 旋轉碰撞盒（保留 INTERACT_POS [-4067.7, 8385.9] 完全淨空）
  addOrientedCollider(0, -0.65, 5.4, 1.2);
  addOrientedCollider(3.4, 0, 0.7, 0.7);
  addOrientedCollider(-3.5, -0.5, 0.9, 0.9);
}

export default defineObject({
  id: 'tunghai-dairy-station',
  name: '東海大學・乳品小棧接駁站',
  category: 'landmark',
  interactive: true,
  position: POS,
  cameraView: {
    pos: [-4063, 7.5, 8398],
    target: [-4067.0, 2.0, 8383.5],
  },
  build,
  interactions: [
    {
      id: 'tunghai-dairy-transit',
      label: '東海乳品小棧・校園接駁／計程車招呼站',
      position: INTERACT_POS,
      radius: 7.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '東海大學｜乳品小棧接駁站',
          text:
            '位於東海大學實習農牧場「乳品小棧」正對面的雙向接駁站。\n' +
            '品嚐完東海鮮乳與實習冰淇淋後，可由此搭乘校園接駁或計程車返回東海校門、路思義教堂或高鐵台中站：',
          emptyTransitText:
            '位於乳品小棧對面的接駁站，目前尚無已開放可前往的站點（完成相關前置任務後將自動開放）。',
          choices: [
            {
              label: '前往東海大學・台灣大道校門（計程車／公車招呼站）',
              sub: '搭乘校園接駁返回東海大學正門與校門招呼站',
              badge: '校門',
              badgeColor: '#2f6f4f',
              transitTarget: {
                x: GATE_TAXI_POS[0],
                z: GATE_TAXI_POS[1],
                zoneId: 'tunghai',
              },
              onSelect: () => {
                closeDialog?.();
                teleport?.(GATE_TAXI_POS[0], GATE_TAXI_POS[1], {
                  transitionLabel: '校園接駁｜乳品小棧 ➔ 東海大學校門',
                });
              },
            },
            {
              label: '前往東海大學・路思義教堂',
              sub: '搭乘校園接駁前往文理大道草坪與路思義教堂',
              badge: '教堂',
              badgeColor: '#d9a036',
              transitTarget: {
                x: LUCE_GUIDE_POS[0],
                z: LUCE_GUIDE_POS[1],
                zoneId: 'tunghai',
              },
              onSelect: () => {
                closeDialog?.();
                teleport?.(LUCE_GUIDE_POS[0], LUCE_GUIDE_POS[1], {
                  transitionLabel: '校園接駁｜乳品小棧 ➔ 路思義教堂',
                });
              },
            },
            {
              label: '搭計程車返回高鐵台中站',
              sub: '搭乘台灣小黃直達高鐵台中站轉乘台灣高鐵',
              badge: 'TAXI',
              badgeColor: '#e8a800',
              transitTarget: {
                x: TAICHUNG_HSR_TAXI_POS[0],
                z: TAICHUNG_HSR_TAXI_POS[1],
                zoneId: 'taichung-hsr',
              },
              onSelect: () => {
                closeDialog?.();
                teleport?.(TAICHUNG_HSR_TAXI_POS[0], TAICHUNG_HSR_TAXI_POS[1], {
                  transitionLabel: '搭乘計程車｜東海乳品小棧 ➔ 高鐵台中站',
                });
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
        Math.hypot(x - -4068, z - 8394) <= 28 ? '東海大學・乳品小棧' : null,
    },
  ],
});
