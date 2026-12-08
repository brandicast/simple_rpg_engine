/**
 * 高鐵台中站（烏日站）與北側排班計程車招呼站：弧形銀白鋼構屋頂、玻璃帷幕、700T 車頭與台灣小黃排班車隊
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { boxC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const POS = [-3000, 16000];
const TAXI_SPOT = [-3007, 15915];
const RAIL_SPOT = [-3000, 15975];

function createHsrSignTex() {
  return canvasTex(768, 160, (ctx, w, h) => {
    ctx.fillStyle = '#222a3a';
    ctx.fillRect(0, 0, w, h);

    // 左側與底部高鐵橘識別帶
    ctx.fillStyle = '#e86c00';
    ctx.fillRect(0, 0, 28, h);
    ctx.fillRect(0, h - 14, w, 14);

    // 幾何流線車頭徽章
    ctx.fillStyle = '#f8f7f2';
    ctx.beginPath();
    ctx.moveTo(48, 92);
    ctx.lineTo(132, 92);
    ctx.lineTo(148, 66);
    ctx.lineTo(94, 48);
    ctx.lineTo(54, 68);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e86c00';
    ctx.fillRect(52, 74, 86, 9);

    ctx.strokeStyle = '#eef2f7';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 54px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('台灣高鐵 台中站', 176, 58);

    ctx.fillStyle = '#ffb366';
    ctx.font = '900 30px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('THSR TAICHUNG  ・  HIGH SPEED RAIL', 178, 112);
  });
}

function createTaxiSignTex() {
  return canvasTex(640, 144, (ctx, w, h) => {
    ctx.fillStyle = '#262b38';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 0, w, 44);

    // 經典小黃黑白棋盤格裝飾帶
    const sq = 16;
    for (let i = 0; i * sq < w; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#232a4d' : '#ffffff';
      ctx.fillRect(i * sq, 44, sq, 10);
    }

    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 5;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 26px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAXI STAND  ・  計程車乘車區', w / 2, 23);

    ctx.fillStyle = '#ffd000';
    ctx.font = '900 44px "Noto Sans TC", sans-serif';
    ctx.fillText('排班計程車乘車處', w / 2, 98);
  });
}

function createCheckerStripTex() {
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

function createTrainWindowTex() {
  return canvasTex(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f8f7f2';
    ctx.fillRect(0, 0, w, h);
    // 上下高鐵橘與深藍條紋
    ctx.fillStyle = '#e86c00';
    ctx.fillRect(0, 14, w, 12);
    ctx.fillRect(0, h - 22, w, 14);
    ctx.fillStyle = '#2a2c4a';
    ctx.fillRect(0, h - 8, w, 8);

    // 一排等距深色車窗＋反光帶
    for (let x = 20; x < w - 32; x += 60) {
      ctx.fillStyle = '#263248';
      ctx.fillRect(x, 38, 42, 46);
      ctx.fillStyle = 'rgba(180, 230, 255, 0.28)';
      ctx.fillRect(x + 4, 42, 34, 10);
    }
  });
}

function buildYellowCab(x, z, yaw, parent, checkerMat, taxiRoofMat) {
  const cab = new THREE.Group();
  cab.position.set(x, 0, z);
  cab.rotation.y = yaw;
  parent.add(cab);

  // 底盤與保險桿
  block(0, 0.26, 0, 1.88, 0.2, 4.35, '#2f3442', 0.015, cab);
  // 下半部鮮黃車身
  block(0, 0.68, 0, 1.84, 0.68, 4.2, '#ffd000', 0.025, cab);
  // 駕駛艙車頂與前後擋風／側窗
  block(0, 1.24, -0.1, 1.56, 0.52, 2.2, '#ffd000', 0.02, cab);
  block(0, 1.22, -0.1, 1.6, 0.4, 1.98, '#2e3f56', 0.01, cab);
  block(0, 1.18, 1.02, 1.46, 0.38, 0.24, '#2e3f56', 0.01, cab);
  block(0, 1.18, -1.18, 1.46, 0.36, 0.2, '#2e3f56', 0.01, cab);

  // 兩側黑白棋盤格貼條
  plane(3.4, 0.22, checkerMat, 0.935, 0.72, 0, 0, Math.PI / 2, cab);
  plane(3.4, 0.22, checkerMat, -0.935, 0.72, 0, 0, -Math.PI / 2, cab);

  // 發光 TAXI 車頂燈箱
  block(0, 1.58, 0.05, 0.56, 0.18, 0.26, taxiRoofMat, 0.012, cab);

  // 頭燈與尾燈（預設車頭朝 +z）
  const headMat = basic({ color: '#fff7c2' });
  const tailMat = basic({ color: '#e63946' });
  for (const sx of [-0.62, 0.62]) {
    block(sx, 0.62, 2.12, 0.32, 0.18, 0.06, headMat, 0.01, cab);
    block(sx, 0.66, -2.12, 0.32, 0.18, 0.06, tailMat, 0.01, cab);
  }
  block(0, 0.54, 2.12, 0.72, 0.22, 0.05, '#363a45', 0.01, cab);

  // 四顆帶描邊輪胎
  const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 14);
  for (const [wx, wz] of [
    [-0.92, 1.28],
    [0.92, 1.28],
    [-0.92, -1.28],
    [0.92, -1.28],
  ]) {
    const w = new THREE.Mesh(wheelGeo, toon('#262b38'));
    w.rotation.z = Math.PI / 2;
    w.position.set(wx, 0.32, wz);
    w.castShadow = true;
    outline(w, 0.015);
    cab.add(w);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.26, 10), toon('#cfd5de'));
    hub.rotation.z = Math.PI / 2;
    hub.position.set(wx, 0.32, wz);
    cab.add(hub);
  }

  // 依旋轉角計算世界碰撞盒（避免佔據 [-3007, 15915] 步行與出生空間）
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const wx = (lx, lz) => POS[0] + x + lx * cosY + lz * sinY;
  const wz = (lx, lz) => POS[1] + z - lx * sinY + lz * cosY;
  const xs = [wx(-1.0, -2.2), wx(1.0, -2.2), wx(-1.0, 2.2), wx(1.0, 2.2)];
  const zs = [wz(-1.0, -2.2), wz(1.0, -2.2), wz(-1.0, 2.2), wz(1.0, 2.2)];
  boxC(Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs), { maxY: 1.9 });
}

function buildViaductAnd700T(parent) {
  // 南側高架軌道橋墩與高架月台（y = 6.2）
  for (const px of [-32, -16, 0, 16, 32]) {
    block(px, 2.7, 16.5, 2.4, 5.4, 2.4, '#b8bcc4', 0.04, parent);
    block(px, 5.15, 16.5, 4.4, 0.65, 6.2, '#a7acb5', 0.03, parent);
    boxC(POS[0] + px - 1.35, POS[0] + px + 1.35, POS[1] + 15.15, POS[1] + 17.85, { maxY: 6.2 });
  }

  // 高架箱梁橋面與安全護欄
  block(0, 5.8, 16.5, 80, 0.8, 8.6, '#9fa5ad', 0.04, parent);
  block(0, 6.55, 20.6, 80, 0.75, 0.45, '#c8ccd4', 0.02, parent);
  block(0, 6.25, 12.6, 44, 0.16, 2.6, '#d9d8d0', 0.02, parent);
  block(0, 6.35, 13.75, 44, 0.08, 0.28, '#e86c00', 0.01, parent);

  // 月台現代雨遮（銜接車站南側）
  block(0, 10.6, 14.2, 42, 0.35, 5.6, '#e8eaee', 0.03, parent);
  for (const cx of [-18, -6, 6, 18]) {
    block(cx, 8.4, 13.0, 0.35, 4.4, 0.35, '#5c6676', 0.015, parent);
  }

  // 700T 高鐵列車（車頭朝西 -x 延伸至 x = -34，由西北側攝影機清晰可見）
  const train = new THREE.Group();
  train.position.set(0, 6.2, 17.0);
  parent.add(train);

  const bodyWinTex = createTrainWindowTex();
  const bodyWinMat = basic({ map: bodyWinTex });

  // 兩節客車廂（x = -23.5 .. +24.5）
  for (const cx of [-11.5, 12.5]) {
    // 轉向架輪組
    for (const bx of [-7.5, 7.5]) {
      block(cx + bx, 0.32, 0, 3.2, 0.64, 2.4, '#363a45', 0.02, train);
    }
    // 白色車身 + 橘色流線條紋 + 兩側車窗貼圖
    block(cx, 1.95, 0, 23.2, 2.7, 3.1, '#f8f7f2', 0.04, train);
    block(cx, 0.78, 0, 23.3, 0.42, 3.16, '#2a2c4a', 0.01, train);
    block(cx, 1.15, 0, 23.35, 0.24, 3.16, '#e86c00', 0.01, train);
    block(cx, 3.35, 0, 22.8, 0.28, 2.45, '#e2e5ec', 0.02, train);
    plane(22.4, 2.4, bodyWinMat, cx, 2.05, 1.57, 0, 0, train);
    plane(22.4, 2.4, bodyWinMat, cx, 2.05, -1.57, 0, Math.PI, train);
  }

  // 集電弓造型（車頂細節）
  block(0.5, 3.72, 0, 1.6, 0.46, 1.4, '#5c6676', 0.015, train);

  // 700T 經典鴨嘴式流線車頭（x = -23.1 .. -33.6，朝 -x）
  const noseSteps = [
    { x: -24.6, w: 3.1, h: 2.55, y: 1.92, sw: 3.04 },
    { x: -27.2, w: 5.2, h: 2.15, y: 1.72, sw: 2.68 },
    { x: -29.8, w: 4.4, h: 1.62, y: 1.45, sw: 2.18 },
    { x: -32.0, w: 3.2, h: 1.05, y: 1.15, sw: 1.54 },
    { x: -33.4, w: 1.6, h: 0.62, y: 0.92, sw: 0.96 },
  ];
  for (const seg of noseSteps) {
    block(seg.x, seg.y, 0, seg.w, seg.h, seg.sw, '#f8f7f2', 0.03, train);
    block(seg.x, 1.02, 0, seg.w + 0.06, 0.22, seg.sw + 0.06, '#e86c00', 0.01, train);
  }
  // 駕駛艙曲面深色擋風窗與雙頭燈
  block(-27.8, 2.58, 0, 3.4, 0.56, 2.15, '#263248', 0.02, train);
  const headlightMat = basic({ color: '#fff8c8' });
  for (const hz of [-0.62, 0.62]) {
    block(-31.8, 1.48, hz, 0.45, 0.22, 0.34, headlightMat, 0.01, train);
  }
}

function buildStationTerminal(parent) {
  // 站區主廣場基座與北側迎賓階梯平台
  flat(54, 34, '#d6d4cc', 0, 0.02, -2, parent);
  block(0, 0.22, 0, 43.2, 0.44, 23.6, '#c8c6be', 0.03, parent);
  block(0, 0.14, -13.2, 16.0, 0.28, 3.6, '#dcd8ce', 0.02, parent);

  // 大廳內部核（透過半透明玻璃帷幕提供空間層次與橘色服務櫃檯）
  block(0, 3.4, 0, 28.0, 6.2, 12.6, '#f0ece0', 0.03, parent);
  block(0, 2.1, -6.5, 16.0, 1.1, 1.6, '#e86c00', 0.02, parent);
  block(0, 7.2, 0, 32.0, 0.45, 15.6, '#d8dde6', 0.02, parent);

  // 半透明淺藍玻璃帷幕外牆（依規範不加描邊）
  const curtain = new THREE.Mesh(
    new THREE.BoxGeometry(39.6, 8.6, 21.0),
    toon('#88c8e8', { transparent: true, opacity: 0.58 })
  );
  curtain.position.set(0, 4.7, 0);
  curtain.castShadow = true;
  parent.add(curtain);

  // 結構鋼柱列與水平窗框桁架（深鐵灰 #5c6676 ＋ 銀白 #e8eaee）
  for (const px of [-20.0, -12.0, -4.0, 4.0, 12.0, 20.0]) {
    block(px, 4.9, -10.8, 0.65, 9.4, 0.65, '#e8eaee', 0.03, parent);
    block(px, 4.9, 10.8, 0.65, 9.4, 0.65, '#e8eaee', 0.03, parent);
  }
  for (const pz of [-6.0, 0, 6.0]) {
    block(-20.0, 4.9, pz, 0.55, 9.4, 0.55, '#5c6676', 0.025, parent);
    block(20.0, 4.9, pz, 0.55, 9.4, 0.55, '#5c6676', 0.025, parent);
  }
  for (const ly of [3.2, 6.2, 9.0]) {
    block(0, ly, -10.7, 40.6, 0.34, 0.42, '#5c6676', 0.02, parent);
    block(0, ly, 10.7, 40.6, 0.34, 0.42, '#5c6676', 0.02, parent);
    block(-20.0, ly, 0, 0.42, 0.34, 21.8, '#5c6676', 0.02, parent);
    block(20.0, ly, 0, 0.42, 0.34, 21.8, '#5c6676', 0.02, parent);
  }

  // 北側主入口雨遮與玻璃自動門門框
  block(0, 4.4, -12.4, 15.6, 0.42, 3.8, '#5c6676', 0.025, parent);
  block(0, 4.68, -12.4, 16.0, 0.18, 4.0, '#e86c00', 0.015, parent);
  for (const dx of [-5.2, 5.2]) {
    block(dx, 2.2, -13.6, 0.35, 4.4, 0.35, '#e8eaee', 0.02, parent);
  }

  // 翼展弧形／階梯狀銀白鋼構桁架屋頂（44m × 25m × 13.2m）
  const roofTiers = [
    { y: 9.5, w: 44.0, d: 24.8, h: 0.55, col: '#e8eaee' },
    { y: 10.6, w: 34.0, d: 22.8, h: 0.55, col: '#eef0f4' },
    { y: 11.7, w: 23.0, d: 20.6, h: 0.55, col: '#f3f5f8' },
    { y: 12.75, w: 12.0, d: 18.2, h: 0.52, col: '#f6f7fa' },
  ];
  for (const tier of roofTiers) {
    block(0, tier.y, 0, tier.w, tier.h, tier.d, tier.col, 0.045, parent);
    // 階梯間深鐵灰結構桁架樑
    block(0, tier.y - 0.36, 0, tier.w - 1.4, 0.3, tier.d - 1.2, '#5c6676', 0.02, parent);
  }
  // 中央脊線高鐵橘飾條與採光天窗帶
  block(0, 13.12, 0, 10.4, 0.2, 18.4, '#e86c00', 0.02, parent);
  for (const rx of [-14.0, -7.0, 0, 7.0, 14.0]) {
    block(rx, 9.15, 0, 0.45, 0.55, 24.4, '#5c6676', 0.02, parent);
  }

  // 醒目「台灣高鐵 台中站 THSR TAICHUNG」看板（北面正門、西側與南側）
  const signMat = basic({ map: createHsrSignTex() });
  plane(14.8, 3.05, signMat, 0, 7.45, -11.15, 0, Math.PI, parent);
  plane(12.4, 2.55, signMat, -20.38, 7.6, 0, 0, -Math.PI / 2, parent);
  plane(14.0, 2.9, signMat, 0, 7.55, 11.15, 0, 0, parent);

  // 固體站體碰撞盒（保留 [-3000, 15975] 互動區完全淨空可行走）
  boxC(POS[0] - 20.6, POS[0] + 20.6, POS[1] - 11.4, POS[1] + 11.4, { maxY: 13.5 });
}

function buildTaxiStand(parent) {
  // 連接招呼站 (-7, -85) 至高鐵站北口 (0, -25) 之寬敞人行步道與橘色導引帶
  flat(15.0, 74.0, '#dcd6c8', -3.5, 0.014, -50, parent);
  flat(0.6, 56.0, '#e86c00', -2.8, 0.02, -52, parent);

  // 北廣場排班計程車招呼站地坪與西側柏油車道
  flat(19.0, 26.0, '#d4cfc2', -11.0, 0.018, -86, parent);
  flat(5.2, 26.0, '#5b6270', -15.5, 0.024, -86, parent);
  flat(0.38, 24.0, '#ffd000', -12.7, 0.028, -86, parent);

  // 黃黑配色候車雨遮棚（設於 x = -12.8..-9.2，讓出生點 (-7, -85) 保持淨空）
  for (const pz of [-89.2, -80.8]) {
    block(-11.8, 1.65, pz, 0.3, 3.3, 0.3, '#363a45', 0.018, parent);
  }
  const glassWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 2.3, 8.0),
    toon('#88c8e8', { transparent: true, opacity: 0.55 })
  );
  glassWall.position.set(-11.8, 1.45, -85);
  parent.add(glassWall);

  // 候車長椅與站牌立柱
  block(-11.05, 0.45, -85, 0.65, 0.22, 4.4, '#e86c00', 0.015, parent);
  block(-11.05, 0.2, -86.6, 0.45, 0.4, 0.25, '#363a45', 0.01, parent);
  block(-11.05, 0.2, -83.4, 0.45, 0.4, 0.25, '#363a45', 0.01, parent);

  block(-11.0, 3.38, -85, 4.2, 0.28, 11.6, '#363a45', 0.025, parent);
  block(-11.0, 3.58, -85, 4.35, 0.24, 11.75, '#ffd000', 0.02, parent);

  const taxiSignMat = basic({ map: createTaxiSignTex() });
  plane(6.8, 1.45, taxiSignMat, -8.8, 3.45, -85, 0, Math.PI / 2, parent);
  plane(4.1, 0.95, taxiSignMat, -11.0, 3.45, -90.92, 0, Math.PI, parent);
  plane(4.1, 0.95, taxiSignMat, -11.0, 3.45, -79.08, 0, 0, parent);

  // 招呼站獨立指標立柱
  block(-11.8, 1.8, -78.4, 0.72, 3.6, 0.36, '#363a45', 0.02, parent);
  block(-11.8, 3.25, -78.4, 0.86, 0.86, 0.44, '#ffd000', 0.02, parent);

  // 3 台整齊排班之台灣小黃計程車（停於西側車道 x = -15.5）
  const checkerMat = basic({ map: createCheckerStripTex() });
  const taxiRoofMat = basic({ color: '#fff3a8' });
  for (const cz of [-93.2, -87.0, -80.8]) {
    buildYellowCab(-15.5, cz, 0, parent, checkerMat, taxiRoofMat);
  }

  // 候車棚立柱與長椅碰撞（不阻擋 [-3007, 15915]）
  boxC(POS[0] - 12.15, POS[0] - 10.65, POS[1] - 89.6, POS[1] - 80.4, { maxY: 3.7 });
  boxC(POS[0] - 12.25, POS[0] - 11.35, POS[1] - 78.8, POS[1] - 78.0, { maxY: 3.8 });
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  scene.add(g);

  buildStationTerminal(g);
  buildViaductAnd700T(g);
  buildTaxiStand(g);

  // 站區外圍綠化行道樹（遠離人行主軸與招呼站）
  for (const [tx, tz, sc] of [
    [-23, -24, 1.15],
    [23, -24, 1.15],
    [-23, -52, 1.1],
    [13, -52, 1.1],
    [13, -78, 1.05],
  ]) {
    toonTree(POS[0] + tx, POS[1] + tz, sc);
  }
}

export default defineObject({
  id: 'taichung-hsr',
  name: '高鐵台中站與計程車招呼站',
  category: 'landmark',
  interactive: true,
  position: POS,
  replacesOsmIds: [544377825],
  cameraView: {
    pos: [-3032, 18, 15905],
    target: [-3004, 5, 15960],
  },
  build,
  interactions: [
    {
      id: 'taichung-hsr-taxi',
      label: '搭乘排班計程車前往東海大學',
      position: TAXI_SPOT,
      radius: 7.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '高鐵台中站｜排班計程車招呼站',
          text:
            '位於高鐵台中站北側出入口廣場，整齊排班的台灣小黃隨時出發！\n' +
            '請選擇要搭乘計程車前往的目的地：',
          emptyTransitText: '位於高鐵台中站北側出入口廣場，目前尚無已開放可搭乘計程車前往的目的地（請先完成相關前置任務）。',
          choices: [
            {
              label: '東海大學・台灣大道校門',
              sub: '經國道與台灣大道直達東海大學正門計程車／公車招呼站',
              badge: 'TAXI',
              badgeColor: '#ffd000',
              transitTarget: { x: -4323.2, z: 8092.0, zoneId: 'tunghai' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(-4323.2, 8092.0, {
                  transitionLabel: '搭乘計程車｜高鐵台中站 ➔ 東海大學校門',
                });
              },
            },
            {
              label: '東海大學・路思義教堂',
              sub: '直達東海大學文理大道草坪與路思義教堂廣場',
              badge: 'TAXI',
              badgeColor: '#ffd000',
              transitTarget: { x: -4518, z: 8452, zoneId: 'tunghai' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(-4518, 8452, {
                  transitionLabel: '搭乘計程車｜高鐵台中站 ➔ 東海大學路思義教堂',
                });
              },
            },
          ],
          autoOpenUrl: false,
        });
      },
    },
    {
      id: 'taichung-hsr-rail',
      label: '搭乘台灣高鐵返回台北車站',
      position: RAIL_SPOT,
      radius: 9,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '台灣高鐵｜台中站（烏日站）',
          text:
            '歡迎來到台灣高鐵台中站！月台上停靠著流線型 700T 高鐵列車，\n' +
            '您可以搭乘台灣高鐵北上直達台北車站，轉乘台北捷運路網。',
          emptyTransitText: '歡迎來到台灣高鐵台中站！目前尚無已開放可搭乘的高鐵目的地（請先完成相關前置任務）。',
          choices: [
            {
              label: '台北車站（台灣高鐵北上直達）',
              sub: '搭乘 700T 高鐵列車返回台北車站（BL12 / R10）',
              badge: '高鐵',
              badgeColor: '#e86c00',
              transitTarget: { x: -1765.2, z: -739.0, zoneId: 'taipei-station', stationId: 'mrt:taipei-main' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(-1765.2, -739.0, {
                  transitionLabel: '搭乘台灣高鐵｜高鐵台中站 ➔ 台北車站',
                });
              },
            },
            {
              label: '高雄高鐵站／左營站（台灣高鐵南下直達）',
              sub: '搭乘 700T 高鐵列車南下高雄左營，可轉乘計程車往屏東科技大學',
              badge: '高鐵',
              badgeColor: '#e86c00',
              transitTarget: { x: -3000, z: 25115, zoneId: 'kaohsiung-hsr' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(-3000, 25115, {
                  transitionLabel: '搭乘台灣高鐵｜高鐵台中站 ➔ 高雄高鐵站（左營）',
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
      test: ({ x, z }) =>
        Math.hypot(x - POS[0], z - POS[1]) <= 75 ? '臺中・高鐵台中站' : null,
    },
  ],
});
