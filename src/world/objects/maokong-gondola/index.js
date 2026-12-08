/**
 * 貓空纜車動物園站：現代鋼構桁架＋大面玻璃帷幕 4 層高站體、雙向鋼索塔柱與動態循環纜車（含貓纜之眼水晶車廂）
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { boxC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { defineObject } from '../../registry.js';

const POS = [4162.3, 4848.4];
// 依 OSM 纜線實景方位角：動物園站 [4162.3, 4848.4] -> Pylon #878896405 [4347.7, 4977.8]
const CABLE_YAW = Math.atan2(4347.7 - POS[0], 4977.8 - POS[1]);

const animatedCabins = [];
const CABLE_MIN_Z = -4;
const CABLE_MAX_Z = 98;
const CABLE_SPAN = CABLE_MAX_Z - CABLE_MIN_Z;

function createStationSignTex() {
  return canvasTex(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#253142';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2fc4ae';
    ctx.fillRect(0, 0, 18, h);
    ctx.strokeStyle = '#eef4f8';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 38px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('貓空纜車 動物園站', 38, 48);

    ctx.fillStyle = '#7ee8f0';
    ctx.font = '900 24px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('MAOKONG GONDOLA  ・  ZOO STATION', 40, 94);
  });
}

function cableHeightAt(localZ) {
  const t = Math.max(0, Math.min(1, (localZ - 4) / (CABLE_MAX_Z - 4)));
  const sag = Math.sin(t * Math.PI) * -1.4;
  return 11.2 + t * 11.8 + sag;
}

function createCableSpan(xOffset, zA, yA, zB, yB, parent) {
  const dz = zB - zA;
  const dy = yB - yA;
  const len = Math.hypot(dz, dy);
  const geo = new THREE.CylinderGeometry(0.06, 0.06, len, 6);
  const mesh = new THREE.Mesh(geo, basic({ color: '#2a2c4a' }));
  mesh.position.set(xOffset, (yA + yB) / 2, (zA + zB) / 2);
  mesh.rotation.x = Math.atan2(dz, dy);
  parent.add(mesh);
}

function buildPylon(zPos, height, parent) {
  const tower = new THREE.Group();
  tower.position.set(0, 0, zPos);
  parent.add(tower);

  block(0, 0.5, 0, 3.8, 1.0, 3.2, '#b9b6ae', 0.02, tower);
  for (const sx of [-1.0, 1.0]) {
    block(sx, height / 2, 0, 0.5, height, 0.55, '#596373', 0.02, tower);
  }
  for (let y = 3.5; y < height - 1.5; y += 3.6) {
    block(0, y, 0, 2.0, 0.28, 0.34, '#6e7785', 0.015, tower);
  }
  // 頂部雙向滑輪橫樑
  block(0, height - 0.3, 0, 6.2, 0.55, 0.9, '#4a5261', 0.02, tower);
  for (const wx of [-2.4, 2.4]) {
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 0.25, 14),
      toon('#ffb627')
    );
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, height + 0.12, 0);
    outline(wheel, 0.015);
    tower.add(wheel);
  }
}

function createGondolaCabin(isCrystal) {
  const c = new THREE.Group();
  // 懸吊鋼臂與握索器
  block(0, 1.25, 0, 0.14, 2.1, 0.14, '#3a424e', 0.01, c);
  block(0, 2.28, 0, 0.36, 0.22, 0.36, '#ffb627', 0.01, c);

  // 車廂上蓋與底盤（水晶車廂採用透亮淺青底板）
  block(0, 0.52, 0, 1.65, 0.18, 1.55, isCrystal ? '#2fc4ae' : '#f7f5ee', 0.015, c);
  block(0, -1.05, 0, 1.72, 0.24, 1.62, isCrystal ? '#7ee8f0' : '#f3efe6', 0.015, c);
  block(0, -0.82, 0, 1.74, 0.2, 1.64, isCrystal ? '#00a3c4' : '#2fc4ae', 0.01, c);

  // 四角立柱與圓弧透明車窗
  for (const [cx, cz] of [
    [-0.72, -0.68],
    [0.72, -0.68],
    [-0.72, 0.68],
    [0.72, 0.68],
  ]) {
    block(cx, -0.25, cz, 0.12, 1.38, 0.12, '#3a424e', 0, c);
  }
  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 1.15, 1.46),
    toon(isCrystal ? '#b3f5fa' : '#9ed9f0', { transparent: true, opacity: isCrystal ? 0.45 : 0.62 })
  );
  glass.position.set(0, -0.22, 0);
  outline(glass, 0.015);
  c.add(glass);

  return c;
}

function build() {
  animatedCabins.length = 0;

  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  g.rotation.y = CABLE_YAW;
  scene.add(g);

  // 站前磚面廣場＋高架基礎平台
  flat(22, 24, '#dad5c8', 0, 0.02, -2, g);
  block(0, 0.35, 0, 15.6, 0.7, 19.6, '#c4c0b6', 0.02, g);

  // 1F 入口大廳＋手扶梯與階梯意象
  block(0, 2.2, -1.5, 13.6, 3.8, 15.2, '#e8e4da', 0.02, g);
  block(0, 0.5, -10.5, 8.2, 0.9, 3.2, '#b9b5ab', 0.015, g);

  // 2F~4F 現代鐵灰鋼骨柱列與大面積玻璃帷幕月台
  for (const px of [-6.9, 0, 6.9]) {
    for (const pz of [-9.0, -3.0, 3.0, 9.0]) {
      block(px, 7.6, pz, 0.45, 14.8, 0.45, '#4a5261', 0.02, g);
    }
  }
  // 水平桁架樓層樑帶
  for (const ly of [4.2, 8.2, 11.8]) {
    block(0, ly, 0, 14.4, 0.38, 18.6, '#5c6676', 0.02, g);
  }
  // 玻璃帷幕外牆（採半透明淺藍賽璐珞玻璃）
  const curtain = new THREE.Mesh(
    new THREE.BoxGeometry(13.5, 8.2, 17.6),
    toon('#88c8e8', { transparent: true, opacity: 0.64 })
  );
  curtain.position.set(0, 8.2, 0);
  curtain.castShadow = true;
  outline(curtain, 0.03);
  g.add(curtain);

  // 4F 內部月台與迴轉機械室意象
  block(0, 10.6, 0.8, 11.4, 1.1, 14.5, '#d5d9e0', 0.015, g);

  // 現代雙層微斜鋼構屋頂雨遮
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(16.4, 0.46, 20.8),
    toon('#4a5261')
  );
  roof.position.set(0, 14.4, 0);
  roof.rotation.x = -0.08;
  roof.castShadow = true;
  outline(roof, 0.03);
  g.add(roof);

  // 站體兩側＋正門大型看板：「貓空纜車 動物園站 MAOKONG GONDOLA」
  const signMat = basic({ map: createStationSignTex() });
  plane(10.6, 2.6, signMat, 0, 5.1, -9.35, 0, Math.PI, g);
  plane(11.4, 2.8, signMat, 7.25, 12.6, 0, 0, Math.PI / 2, g);
  plane(11.4, 2.8, signMat, -7.25, 12.6, 0, 0, -Math.PI / 2, g);

  // 站外鋼構格柵塔柱 P1（z=34m）與 P2（z=98m）及雙向鋼索
  buildPylon(34, 15.2, g);
  buildPylon(CABLE_MAX_Z, 23.0, g);
  for (const cx of [-2.4, 2.4]) {
    createCableSpan(cx, CABLE_MIN_Z, 11.2, 34, 15.2, g);
    createCableSpan(cx, 34, 15.2, CABLE_MAX_Z, 23.0, g);
  }

  // 8 座動態循環車廂（4 去程上行、4 回程下行，偶數座為「貓纜之眼」水晶車廂）
  for (let i = 0; i < 8; i++) {
    const dir = i < 4 ? 1 : -1;
    const isCrystal = i % 2 === 1;
    const mesh = createGondolaCabin(isCrystal);
    mesh.position.x = dir > 0 ? 2.4 : -2.4;
    g.add(mesh);
    animatedCabins.push({
      mesh,
      dir,
      phase: (i % 4) / 4,
    });
  }

  // 旋轉包圍盒碰撞（確保安全不可穿牆）
  const cosY = Math.cos(CABLE_YAW);
  const sinY = Math.sin(CABLE_YAW);
  const wx = (lx, lz) => POS[0] + lx * cosY + lz * sinY;
  const wz = (lx, lz) => POS[1] - lx * sinY + lz * cosY;
  const corners = [wx(-7.8, -9.8), wx(7.8, -9.8), wx(-7.8, 9.8), wx(7.8, 9.8)];
  const zCorners = [wz(-7.8, -9.8), wz(7.8, -9.8), wz(-7.8, 9.8), wz(7.8, 9.8)];
  boxC(Math.min(...corners), Math.max(...corners), Math.min(...zCorners), Math.max(...zCorners), { maxY: 14.5 });
}

function update(dt) {
  for (const cab of animatedCabins) {
    cab.phase = (cab.phase + cab.dir * dt * 0.045 + 1) % 1;
    const zPos = CABLE_MIN_Z + cab.phase * CABLE_SPAN;
    const yPos = zPos <= 4 ? 11.2 : cableHeightAt(zPos);
    cab.mesh.position.z = zPos;
    cab.mesh.position.y = yPos - 2.3;
  }
}

export default defineObject({
  id: 'maokong-gondola',
  name: '貓空纜車動物園站',
  category: 'landmark',
  interactive: true,
  position: POS,
  replacesOsmIds: [371323778],
  cameraView: {
    pos: [4138, 15.5, 4820],
    target: [4172, 8.5, 4856],
  },
  build,
  update,
  interactions: [
    {
      id: 'gondola-ride',
      label: '貓空纜車動物園站乘車資訊',
      position: [4147, 4838],
      radius: 6.2,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '貓空纜車｜動物園站（起點站）',
          text:
            '全台最具代表性的高空觀光纜車系統，全長 4.03 公里，依序連接「動物園站 → 動物園南站 → 指南宮站 → 貓空站」。\n' +
            '採用現代鋼構桁架與玻璃帷幕車站設計，高空鋼索上交替行駛一般車廂與透明強化玻璃地板的「貓纜之眼」水晶車廂！',
          choices: [
            {
              label: '前往臺北市立動物園大門',
              sub: '參觀《重返伊甸園》壁畫、大貓熊與長頸鹿迎賓廣場',
              badge: '動物園',
              badgeColor: '#5a7f61',
              transitTarget: { x: 4636, z: 4541, zoneId: 'taipei-zoo' },
              onSelect: () => {
                closeDialog();
                teleport(4636, 4541, { transitionLabel: '前往｜臺北市立動物園大門' });
              },
            },
            {
              label: '前往捷運動物園站（BR01）',
              sub: '搭台北捷運前往台北車站、政治大學或大安區',
              badge: 'BR01',
              badgeColor: '#c48c31',
              transitTarget: { x: 4534.1, z: 4570.4, zoneId: 'taipei-zoo', stationId: 'mrt:taipei-zoo' },
              onSelect: () => {
                closeDialog();
                teleport(4534.1, 4570.4, { transitionLabel: '前往｜捷運動物園站' });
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
      priority: 75,
      test: ({ x, z }) =>
        Math.hypot(x - POS[0], z - POS[1]) <= 18 ? '貓空纜車・動物園站' : null,
    },
  ],
});
