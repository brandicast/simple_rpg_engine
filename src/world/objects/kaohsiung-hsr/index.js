/**
 * 高雄高鐵站（高鐵左營站）與站前排班計程車等待區：
 * 海浪弧形銀白鋼構屋頂、玻璃帷幕大廳、700T 列車、高鐵北上接駁（台北／台中）與計程車直達屏東科技大學（替換 OSM #111991261）
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { boxC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const POS = [-3000, 25011];
const TAXI_SPOT = [-3000, 25115];
const RAIL_SPOT = [-3000, 25055];

function createZuoyingHsrSignTex() {
  return canvasTex(768, 160, (ctx, w, h) => {
    ctx.fillStyle = '#1f2b3d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e86c00';
    ctx.fillRect(0, 0, 28, h);
    ctx.fillRect(0, h - 14, w, 14);
    ctx.fillStyle = '#32b3c2';
    ctx.fillRect(28, 0, w - 28, 10);

    ctx.strokeStyle = '#eef2f7';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 50px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('台灣高鐵 左營站（高雄高鐵）', w / 2 + 12, 58);

    ctx.fillStyle = '#ffd166';
    ctx.font = '900 28px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('THSR ZUOYING ・ KAOHSIUNG', w / 2 + 12, 114);
  });
}

function createTaxiWaitSignTex() {
  return canvasTex(640, 144, (ctx, w, h) => {
    ctx.fillStyle = '#262b38';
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
    ctx.font = '900 25px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAXI WAITING ZONE ・ 計程車等待區', w / 2, 23);

    ctx.fillStyle = '#ffd000';
    ctx.font = '900 40px "Noto Sans TC", sans-serif';
    ctx.fillText('計程車乘車區（往屏東科技大學）', w / 2, 98);
  });
}

function createCheckerStripTex() {
  return canvasTex(256, 32, (ctx, w, h) => {
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      const even = (x / 16) % 2 === 0;
      ctx.fillStyle = even ? '#232a4d' : '#ffffff';
      ctx.fillRect(x, 4, 16, 12);
      ctx.fillStyle = even ? '#ffffff' : '#232a4d';
      ctx.fillRect(x, 16, 16, 12);
    }
  });
}

function buildYellowCab(x, z, yaw, parent, checkerMat, taxiRoofMat) {
  const cab = new THREE.Group();
  cab.position.set(x, 0, z);
  cab.rotation.y = yaw;
  parent.add(cab);

  block(0, 0.26, 0, 1.88, 0.2, 4.35, '#2f3442', 0.015, cab);
  block(0, 0.68, 0, 1.84, 0.68, 4.2, '#ffd000', 0.025, cab);
  block(0, 1.24, -0.1, 1.56, 0.52, 2.2, '#ffd000', 0.02, cab);
  block(0, 1.22, -0.1, 1.6, 0.4, 1.98, '#2e3f56', 0.01, cab);
  plane(3.4, 0.22, checkerMat, 0.935, 0.72, 0, 0, Math.PI / 2, cab);
  plane(3.4, 0.22, checkerMat, -0.935, 0.72, 0, 0, -Math.PI / 2, cab);
  block(0, 1.58, 0.05, 0.56, 0.18, 0.26, taxiRoofMat, 0.012, cab);

  const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 12);
  for (const [wx, wz] of [
    [-0.92, 1.28],
    [0.92, 1.28],
    [-0.92, -1.28],
    [0.92, -1.28],
  ]) {
    const w = new THREE.Mesh(wheelGeo, toon('#262b38'));
    w.rotation.z = Math.PI / 2;
    w.position.set(wx, 0.32, wz);
    outline(w, 0.015);
    cab.add(w);
  }

  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const wx = (lx, lz) => POS[0] + x + lx * cosY + lz * sinY;
  const wz = (lx, lz) => POS[1] + z - lx * sinY + lz * cosY;
  const xs = [wx(-1, -2.2), wx(1, -2.2), wx(-1, 2.2), wx(1, 2.2)];
  const zs = [wz(-1, -2.2), wz(1, -2.2), wz(-1, 2.2), wz(1, 2.2)];
  boxC(Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs), { maxY: 1.9 });
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  scene.add(g);

  // 1. 高鐵左營站主廣場與主站體（76m x 52m，南側留出完整廣場與計程車等待區）
  flat(86, 68, '#d8d5cd', 0, 0.02, 8, g);
  block(0, 0.25, 0, 74, 0.5, 48, '#c8c6be', 0.03, g);
  block(0, 3.6, 0, 54, 6.4, 28, '#f0ece0', 0.03, g);

  const curtain = new THREE.Mesh(
    new THREE.BoxGeometry(68, 9.2, 42),
    toon('#7fc0e3', { transparent: true, opacity: 0.58 })
  );
  curtain.position.set(0, 4.9, 0);
  g.add(curtain);

  for (const px of [-34, -20, -6, 6, 20, 34]) {
    block(px, 5.1, -21.2, 0.85, 9.8, 0.85, '#e8eaee', 0.03, g);
    block(px, 5.1, 21.2, 0.85, 9.8, 0.85, '#e8eaee', 0.03, g);
  }

  // 海浪弧形鋼構大屋頂＋高鐵橘／港都藍飾條
  for (const tier of [
    { y: 10.2, w: 78, d: 48, h: 0.65, col: '#e8eaee' },
    { y: 11.4, w: 62, d: 44, h: 0.65, col: '#f2f5f8' },
    { y: 12.6, w: 42, d: 38, h: 0.6, col: '#ffffff' },
  ]) {
    block(0, tier.y, 0, tier.w, tier.h, tier.d, tier.col, 0.04, g);
    block(0, tier.y - 0.35, 0, tier.w - 2, 0.32, tier.d - 2, '#4c6278', 0.02, g);
  }
  block(0, 13.05, 0, 36, 0.24, 38.4, '#e86c00', 0.02, g);
  block(0, 9.85, 21.6, 78.4, 0.3, 0.5, '#32b3c2', 0.02, g);

  // 南北主門牌「台灣高鐵 左營站（高雄高鐵）」
  const signMat = basic({ map: createZuoyingHsrSignTex() });
  plane(18, 3.75, signMat, 0, 7.6, 21.6, 0, 0, g);
  plane(18, 3.75, signMat, 0, 7.6, -21.6, 0, Math.PI, g);
  boxC(POS[0] - 34.5, POS[0] + 34.5, POS[1] - 21.6, POS[1] + 21.6, { maxY: 14 });

  // 北側高架軌道與 700T 列車意象（local z = -30）
  block(0, 5.8, -30, 86, 0.9, 8.2, '#9fa5ad', 0.04, g);
  for (const bx of [-30, 0, 30]) {
    block(bx, 2.7, -30, 2.6, 5.4, 2.6, '#b8bcc4', 0.03, g);
    boxC(POS[0] + bx - 1.4, POS[0] + bx + 1.4, POS[1] - 31.4, POS[1] - 28.6);
  }
  block(0, 7.8, -30, 48, 2.8, 3.2, '#f8f7f2', 0.03, g);
  block(0, 6.95, -30, 48.2, 0.35, 3.28, '#e86c00', 0.015, g);

  // 2. 南側人行步道與「計程車等待區」（local z = +104，世界座標 [-3000, 25115]）
  flat(16, 86, '#dcd6c8', 0, 0.016, 66, g);
  flat(0.7, 74, '#e86c00', 0, 0.022, 64, g);

  const standZ = 104;
  flat(24, 28, '#d4cfc2', -10, 0.02, standZ, g);
  flat(5.6, 28, '#5b6270', -16.5, 0.025, standZ, g);
  flat(0.4, 26, '#ffd000', -13.5, 0.03, standZ, g);

  // 黃黑候車亭（x = -11.5，讓互動區 [0, 104] 完全暢通）
  for (const pz of [standZ - 5.2, standZ + 5.2]) {
    block(-11.5, 1.65, pz, 0.3, 3.3, 0.3, '#363a45', 0.018, g);
  }
  block(-11.0, 3.4, standZ, 4.4, 0.28, 12.6, '#363a45', 0.025, g);
  block(-11.0, 3.6, standZ, 4.55, 0.24, 12.8, '#ffd000', 0.02, g);
  block(-11.2, 0.45, standZ, 0.65, 0.22, 5.2, '#e86c00', 0.015, g);
  boxC(POS[0] - 12.2, POS[0] - 10.6, POS[1] + standZ - 5.5, POS[1] + standZ + 5.5, { maxY: 3.7 });

  const taxiSignMat = basic({ map: createTaxiWaitSignTex() });
  plane(7.6, 1.65, taxiSignMat, -8.7, 3.45, standZ, 0, Math.PI / 2, g);
  plane(4.4, 1.0, taxiSignMat, -11.0, 3.45, standZ + 6.45, 0, 0, g);
  plane(4.4, 1.0, taxiSignMat, -11.0, 3.45, standZ - 6.45, 0, Math.PI, g);

  const checkerMat = basic({ map: createCheckerStripTex() });
  const taxiRoofMat = basic({ color: '#fff3a8' });
  for (const cz of [standZ - 7.0, standZ, standZ + 7.0]) {
    buildYellowCab(-16.5, cz, Math.PI, g, checkerMat, taxiRoofMat);
  }

  for (const [tx, tz, sc] of [
    [-22, 32, 1.15],
    [22, 32, 1.15],
    [10, 88, 1.1],
    [-24, 88, 1.1],
  ]) {
    toonTree(POS[0] + tx, POS[1] + tz, sc);
  }
}

export default defineObject({
  id: 'kaohsiung-hsr',
  name: '高雄高鐵站（左營站）與計程車等待區',
  category: 'landmark',
  interactive: true,
  position: POS,
  replacesOsmIds: [111991261],
  cameraView: {
    pos: [-3040, 22, 25150],
    target: [-3000, 6, 25040],
  },
  build,
  interactions: [
    {
      id: 'kaohsiung-hsr-taxi',
      label: '計程車等待區（前往屏東科技大學）',
      position: TAXI_SPOT,
      radius: 8.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '高雄高鐵站（左營）｜站前計程車等待區',
          text: '台灣小黃排班車隊已就緒！可直接搭乘計程車經國道與屏鵝公路前往國立屏東科技大學：',
          emptyTransitText: '目前前往屏東科技大學的計程車接駁尚未開放（請先完成相關前置任務）。',
          choices: [
            {
              label: '國立屏東科技大學（校門口）',
              sub: '屏東縣內埔鄉學府路 1 號｜國家公園大學・靜思湖',
              badge: 'TAXI',
              badgeColor: '#ffd000',
              transitTarget: { x: 2982, z: 32024, zoneId: 'npust' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(2982, 32024, {
                  transitionLabel: '搭乘計程車｜高雄高鐵站 ➔ 國立屏東科技大學',
                });
              },
            },
          ],
          autoOpenUrl: false,
        });
      },
    },
    {
      id: 'kaohsiung-hsr-rail',
      label: '搭乘台灣高鐵北上（台北／台中）',
      position: RAIL_SPOT,
      radius: 9.0,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '台灣高鐵｜左營站（高雄高鐵站）',
          text: '歡迎來到高雄高鐵站！請選擇搭乘 700T 高鐵列車北上直達的車站：',
          emptyTransitText: '歡迎來到高雄高鐵站！目前尚無已開放可搭乘北上的高鐵目的地（請先完成相關前置任務）。',
          choices: [
            {
              label: '台北車站（台灣高鐵北上直達）',
              sub: '直達台北車站四鐵共構大廳（BL12 / R10）',
              badge: '高鐵',
              badgeColor: '#e86c00',
              transitTarget: { x: -1765.2, z: -739.0, zoneId: 'taipei-station', stationId: 'mrt:taipei-main' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(-1765.2, -739.0, {
                  transitionLabel: '搭乘台灣高鐵｜高雄高鐵站 ➔ 台北車站',
                });
              },
            },
            {
              label: '高鐵台中站（烏日站）',
              sub: '中停台中烏日站，可轉乘計程車前往東海大學',
              badge: '高鐵',
              badgeColor: '#e86c00',
              transitTarget: { x: -3007, z: 15915, zoneId: 'taichung-hsr' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(-3007, 15915, {
                  transitionLabel: '搭乘台灣高鐵｜高雄高鐵站 ➔ 高鐵台中站',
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
      priority: 80,
      test: ({ x, z }) => (Math.hypot(x - POS[0], z - POS[1]) <= 95 ? '高雄・高鐵左營站' : null),
    },
  ],
});
