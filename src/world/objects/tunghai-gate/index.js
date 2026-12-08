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
const TAXI_STAND_POS = [-4322.5, 8088.5];
const TAXI_STAND_YAW = 0.379; // 平行約農路走向，局部 -x 朝向約農路
const TAXI_INTERACT_POS = [-4323.2, 8092.0];
const GATE_GUIDE_POS = [-4334.0, 8070.5];
const DAIRY_TRANSIT_POS = [-4067.7, 8385.9];
const LUCE_GUIDE_POS = [-4545.2, 8445];
const TAICHUNG_HSR_TAXI_POS = [-3007, 15915];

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

function createGateTransitSignTex() {
  return canvasTex(512, 144, (ctx, w, h) => {
    ctx.fillStyle = '#232a4d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 0, w, 44);

    const sq = 16;
    for (let i = 0; i * sq < w; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#232a4d' : '#ffffff';
      ctx.fillRect(i * sq, 44, sq, 10);
    }

    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 5;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 24px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAXI / BUS ・ 東海大學校門招呼站', w / 2, 23);

    ctx.fillStyle = '#ffd000';
    ctx.font = '900 32px "Noto Sans TC", sans-serif';
    ctx.fillText('計程車排班區・校園接駁公車', w / 2, 98);
  });
}

function createBusTaxiPostTex() {
  return canvasTex(280, 192, (ctx, w, h) => {
    ctx.fillStyle = '#24583c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 0, w, 54);
    ctx.strokeStyle = '#fffaef';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 28px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAXI ・ BUS', w / 2, 28);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 34px "Noto Sans TC", sans-serif';
    ctx.fillText('東海大學正門站', w / 2, 102);

    ctx.fillStyle = '#a8e6a3';
    ctx.font = '700 22px "Noto Sans TC", sans-serif';
    ctx.fillText('計程車・校園公車', w / 2, 152);
  });
}

function createTaxiCheckerTex() {
  return canvasTex(256, 32, (ctx, w, h) => {
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 0, w, h);
    const cell = 16;
    for (let x = 0; x < w; x += cell) {
      const even = (x / cell) % 2 === 0;
      ctx.fillStyle = even ? '#232a4d' : '#ffffff';
      ctx.fillRect(x, 4, cell, 12);
      ctx.fillStyle = even ? '#ffffff' : '#232a4d';
      ctx.fillRect(x, 16, cell, 12);
    }
  });
}

function createTaxiRoofTex() {
  return canvasTex(192, 96, (ctx, w, h) => {
    ctx.fillStyle = '#fff5b8';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#232a4d';
    ctx.font = '900 48px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAXI', w / 2, h / 2 + 2);
  });
}

function worldRectPoly(originPos, yaw, cx, cz, hw, hd) {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const pts = [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
  ].map(([lx, lz]) => [
    originPos[0] + (cx + lx) * cosY + (cz + lz) * sinY,
    originPos[1] - (cx + lx) * sinY + (cz + lz) * cosY,
  ]);
  const xs = pts.map((p) => p[0]);
  const zs = pts.map((p) => p[1]);
  return {
    pts,
    bbox: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)],
  };
}

function addOrientedCollider(originPos, yaw, cx, cz, w, d) {
  const { pts, bbox } = worldRectPoly(originPos, yaw, cx, cz, w / 2, d / 2);
  polyC(pts, bbox);
}

function addSolidCollider(cx, cz, w, d) {
  addOrientedCollider(POS, YAW, cx, cz, w, d);
}

function buildYellowCab(cx, cz, yaw, parent) {
  const cab = new THREE.Group();
  cab.position.set(cx, 0, cz);
  cab.rotation.y = yaw;
  parent.add(cab);

  // 底盤與鮮黃車身（車頭朝 -z）
  block(0, 0.26, 0, 1.88, 0.2, 4.35, '#2f3442', 0.015, cab);
  block(0, 0.68, 0, 1.84, 0.68, 4.2, '#ffd000', 0.025, cab);
  block(0, 1.24, 0.1, 1.56, 0.52, 2.2, '#ffd000', 0.02, cab);

  // 車窗（半透明深藍不加描邊）
  const winMat = toon('#2e3f56');
  block(0, 1.22, 0.1, 1.6, 0.4, 1.98, winMat, 0.01, cab);
  block(0, 1.18, -1.02, 1.46, 0.38, 0.24, winMat, 0.01, cab);
  block(0, 1.18, 1.18, 1.46, 0.36, 0.2, winMat, 0.01, cab);

  // 車側黑白棋盤格腰線
  const checkerMat = basic({ map: createTaxiCheckerTex() });
  plane(3.4, 0.22, checkerMat, 0.935, 0.72, 0, 0, Math.PI / 2, cab);
  plane(3.4, 0.22, checkerMat, -0.935, 0.72, 0, 0, -Math.PI / 2, cab);

  // 車頂 TAXI 燈箱
  block(0, 1.58, 0.05, 0.72, 0.24, 0.3, basic({ color: '#fff5b8' }), 0.012, cab);
  const roofMat = basic({ map: createTaxiRoofTex() });
  plane(0.68, 0.22, roofMat, 0, 1.58, 0.21, 0, 0, cab);
  plane(0.68, 0.22, roofMat, 0, 1.58, -0.11, 0, Math.PI, cab);

  // 頭燈（-z）與尾燈（+z）
  const headMat = basic({ color: '#fff7c2' });
  const tailMat = basic({ color: '#e63946' });
  for (const sx of [-0.62, 0.62]) {
    block(sx, 0.62, -2.12, 0.32, 0.18, 0.06, headMat, 0.01, cab);
    block(sx, 0.66, 2.12, 0.32, 0.18, 0.06, tailMat, 0.01, cab);
  }
  block(0, 0.54, -2.12, 0.72, 0.22, 0.05, '#363a45', 0.01, cab);

  // 四顆帶描邊輪胎
  const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 14);
  for (const [wx, wz] of [
    [-0.92, -1.28],
    [0.92, -1.28],
    [-0.92, 1.28],
    [0.92, 1.28],
  ]) {
    const tire = new THREE.Mesh(wheelGeo, toon('#262b38'));
    tire.rotation.z = Math.PI / 2;
    tire.position.set(wx, 0.32, wz);
    tire.castShadow = true;
    outline(tire, 0.015);
    cab.add(tire);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.26, 10), toon('#cfd5de'));
    hub.rotation.z = Math.PI / 2;
    hub.position.set(wx, 0.32, wz);
    cab.add(hub);
  }
}

function buildGateTaxiStand() {
  const stand = new THREE.Group();
  stand.position.set(TAXI_STAND_POS[0], 0, TAXI_STAND_POS[1]);
  stand.rotation.y = TAXI_STAND_YAW;
  scene.add(stand);

  // 候車石磚地坪、黃色緣石標線與西側柏油停靠彎
  flat(4.6, 13.0, '#d8d2c4', 0.5, 0.018, 0, stand);
  flat(0.25, 12.4, '#ffd000', -1.75, 0.026, 0, stand);
  flat(3.4, 13.0, '#5b6270', -3.4, 0.022, 0, stand);

  // 黃黑計程車／公車候車亭（深灰鋼柱、半透明玻璃背板、木質暖橘長椅、雙層頂棚）
  for (const lz of [-4.0, 0, 4.0]) {
    block(2.0, 1.65, lz, 0.26, 3.3, 0.26, '#363a45', 0.016, stand);
  }
  const glassBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 2.3, 7.8),
    toon('#88c8e8', { transparent: true, opacity: 0.55 })
  );
  glassBack.position.set(2.0, 1.45, 0);
  stand.add(glassBack);

  // 候車長椅
  block(1.35, 0.45, 0, 0.62, 0.2, 4.8, '#e88c30', 0.015, stand);
  for (const bz of [-1.8, 1.8]) {
    block(1.35, 0.2, bz, 0.48, 0.4, 0.24, '#363a45', 0.012, stand);
  }

  // 候車亭雙層頂棚與三面看板
  block(0.8, 3.28, 0, 3.6, 0.26, 9.4, '#363a45', 0.022, stand);
  block(0.8, 3.48, 0, 3.74, 0.2, 9.54, '#ffd000', 0.02, stand);

  const signMat = basic({ map: createGateTransitSignTex() });
  plane(6.4, 1.15, signMat, -1.04, 3.38, 0, 0, -Math.PI / 2, stand);
  plane(3.4, 0.88, signMat, 0.8, 3.38, -4.74, 0, Math.PI, stand);
  plane(3.4, 0.88, signMat, 0.8, 3.38, 4.74, 0, 0, stand);

  // 北側獨立公車／計程車站牌立柱
  block(-0.8, 0.14, -5.4, 0.6, 0.28, 0.6, '#b9b8b2', 0.015, stand);
  block(-0.8, 1.55, -5.4, 0.14, 3.1, 0.14, '#232a4d', 0.012, stand);
  block(-0.8, 2.65, -5.4, 1.32, 0.92, 0.12, '#ffd000', 0.015, stand);
  const postMat = basic({ map: createBusTaxiPostTex() });
  plane(1.26, 0.86, postMat, -0.8, 2.65, -5.33, 0, 0, stand);
  plane(1.26, 0.86, postMat, -0.8, 2.65, -5.47, 0, Math.PI, stand);

  // 北側停靠彎內排班台灣小黃計程車（車頭朝 -z 往台灣大道）
  buildYellowCab(-3.2, -3.0, 0, stand);

  // 旋轉碰撞盒（保留站位 TAXI_INTERACT_POS [-4323.2, 8092.0] 完全淨空）
  addOrientedCollider(TAXI_STAND_POS, TAXI_STAND_YAW, 1.65, 0, 1.5, 8.6);
  addOrientedCollider(TAXI_STAND_POS, TAXI_STAND_YAW, -0.8, -5.4, 0.7, 0.7);
  addOrientedCollider(TAXI_STAND_POS, TAXI_STAND_YAW, -3.2, -3.0, 2.1, 4.5);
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

  // 約農路東側綠地：東海大學校門計程車／公車招呼站
  buildGateTaxiStand();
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
      id: 'tunghai-gate-taxi',
      label: '東海大學校門・計程車／公車招呼站',
      position: TAXI_INTERACT_POS,
      radius: 7.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '東海大學校門｜計程車／公車招呼站',
          text:
            '位於東海大學台灣大道校門・約農路東側的排班計程車與校園接駁公車招呼站。\n' +
            '可由此搭計程車返回「高鐵台中站」，或搭乘校園接駁直達「路思義教堂」與「東海乳品小棧」：',
          emptyTransitText:
            '位於東海大學校門旁的計程車／公車招呼站，目前尚無已開放可前往的站點（完成相關前置任務後將自動開放）。',
          choices: [
            {
              label: '搭計程車返回高鐵台中站',
              sub: '搭乘台灣小黃前往臺中烏日高鐵站轉乘台灣高鐵',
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
                  transitionLabel: '搭乘計程車｜東海大學校門 ➔ 高鐵台中站',
                });
              },
            },
            {
              label: '前往東海大學・路思義教堂',
              sub: '搭乘校園接駁前往文理大道與路思義教堂草坪',
              badge: '公車',
              badgeColor: '#2f6f4f',
              transitTarget: {
                x: LUCE_GUIDE_POS[0],
                z: LUCE_GUIDE_POS[1],
                zoneId: 'tunghai',
              },
              onSelect: () => {
                closeDialog?.();
                teleport?.(LUCE_GUIDE_POS[0], LUCE_GUIDE_POS[1], {
                  transitionLabel: '校園接駁｜東海大學校門 ➔ 路思義教堂',
                });
              },
            },
            {
              label: '前往東海大學・乳品小棧',
              sub: '搭乘校園接駁直達乳品小棧招牌鮮乳與冰淇淋站',
              badge: '乳品',
              badgeColor: '#2fc4ae',
              transitTarget: {
                x: DAIRY_TRANSIT_POS[0],
                z: DAIRY_TRANSIT_POS[1],
                zoneId: 'tunghai',
              },
              onSelect: () => {
                closeDialog?.();
                teleport?.(DAIRY_TRANSIT_POS[0], DAIRY_TRANSIT_POS[1], {
                  transitionLabel: '校園接駁｜東海大學校門 ➔ 東海乳品小棧',
                });
              },
            },
          ],
          autoOpenUrl: false,
        });
      },
    },
    {
      id: 'tunghai-gate-guide',
      label: '東海大學正門導覽',
      position: GATE_GUIDE_POS,
      radius: 7.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '東海大學｜台灣大道正門（1979 詹耀文設計）',
          text:
            '東海大學正門體現「從土地上長出來的建築」減法美學：沒有華麗高聳牌樓，而是由 15 公尺高的現代主義清水混凝土高塔、退縮式警衛管理室與鑲嵌于右任書法「東海大學」的清水模矮牆組成。\n\n' +
            '沿著約農路與鳳尾竹綠意往前，即可抵達文理大道與路思義教堂；東側設有計程車／公車招呼站可供往返校內與高鐵台中站。',
          emptyTransitText:
            '目前尚無已開放的接駁路線（完成相關前置任務後將自動開放）。',
          choices: [
            {
              label: '前往路思義教堂（Luce Memorial Chapel）',
              sub: '參觀貝聿銘與陳其寬設計之金黃琉璃菱形磚雙曲教堂',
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
                  transitionLabel: '校園巡禮｜前往路思義教堂',
                });
              },
            },
            {
              label: '前往東海大學乳品小棧',
              sub: '品嚐東海牧場鮮乳與實習冰淇淋（站點可雙向接駁返回）',
              badge: '乳品',
              badgeColor: '#2fc4ae',
              transitTarget: {
                x: DAIRY_TRANSIT_POS[0],
                z: DAIRY_TRANSIT_POS[1],
                zoneId: 'tunghai',
              },
              onSelect: () => {
                closeDialog?.();
                teleport?.(DAIRY_TRANSIT_POS[0], DAIRY_TRANSIT_POS[1], {
                  transitionLabel: '校園巡禮｜前往東海乳品小棧',
                });
              },
            },
            {
              label: '搭計程車返回高鐵台中站',
              sub: '搭乘台灣小黃前往臺中烏日高鐵站轉乘台灣高鐵',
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
                  transitionLabel: '搭乘計程車｜東海大學 ➔ 高鐵台中站',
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
      priority: 84,
      test: ({ x, z }) =>
        Math.hypot(x - TAXI_STAND_POS[0], z - TAXI_STAND_POS[1]) <= 16
          ? '東海大學・校門計程車招呼站'
          : null,
    },
    {
      priority: 82,
      test: ({ x, z }) =>
        Math.hypot(x - POS[0], z - POS[1]) <= 26 ? '東海大學・台灣大道正門' : null,
    },
  ],
});
