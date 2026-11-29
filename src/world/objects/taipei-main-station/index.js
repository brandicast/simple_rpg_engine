/**
 * 第四代臺北車站主體建築（1989 沈祖海・陳其寬・郭茂林設計）：
 * 單檐廡殿頂＋盝頂陶瓦大屋頂、中央採光天井、暖石紅陶對稱柱列與四鐵共構南門廣場互動
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { GRAD, basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { defineObject } from '../../registry.js';
import { openMrtTransferDialog } from '../../scene/data/taipei-mrt.js';

const POS = [-1807.35, -907.74];
const YAW = -0.1979; // 依 OSM #23641610 實景定向 (-11.34°)

const W = 148;
const D = 118;
const WALL_H = 14.5;

function createStationFacadeTex() {
  return canvasTex(
    512,
    256,
    (ctx, w, h) => {
      // 暖石米花崗岩基牆與橫向紅陶飾帶
      ctx.fillStyle = '#dfd7c7';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#c5886c';
      ctx.fillRect(0, 0, w, 26);
      ctx.fillRect(0, h - 22, w, 22);

      // 柱列陰影分隔與上下兩段玻璃窗帶
      const bays = 6;
      const bw = w / bays;
      for (let i = 0; i < bays; i++) {
        const bx = i * bw;
        // 垂直柱體
        ctx.fillStyle = '#ece5d6';
        ctx.fillRect(bx, 22, 16, h - 40);
        // 深框玻璃窗格
        ctx.fillStyle = '#3d5870';
        ctx.fillRect(bx + 20, 38, bw - 28, 78);
        ctx.fillRect(bx + 20, 134, bw - 28, 86);
        ctx.fillStyle = 'rgba(175, 224, 248, 0.35)';
        ctx.fillRect(bx + 24, 42, (bw - 36) * 0.45, 70);
        ctx.fillRect(bx + 24, 138, (bw - 36) * 0.45, 78);
        ctx.strokeStyle = '#2a2c4a';
        ctx.lineWidth = 3;
        ctx.strokeRect(bx + 20, 38, bw - 28, 78);
        ctx.strokeRect(bx + 20, 134, bw - 28, 86);
      }
    },
    [4, 1]
  );
}

function createRoofTileTex() {
  return canvasTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#4b505c';
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 16) {
        ctx.fillStyle = (x / 16) % 2 === 0 ? '#555b68' : '#404550';
        ctx.fillRect(x, 0, 14, h);
      }
      ctx.strokeStyle = 'rgba(28, 30, 44, 0.32)';
      ctx.lineWidth = 3;
      for (let y = 0; y < h; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    },
    [12, 4]
  );
}

function createStationNameTex() {
  return canvasTex(640, 128, (ctx, w, h) => {
    ctx.fillStyle = '#ece5d6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c5886c';
    ctx.fillRect(0, 0, w, 12);
    ctx.fillRect(0, h - 12, w, 12);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 5;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 50px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('臺 北 車 站', w / 2, 52);

    ctx.fillStyle = '#6e4e3f';
    ctx.font = '900 22px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('TAIPEI MAIN STATION', w / 2, 98);
  });
}

function buildLuDingRoofGeometry() {
  const bx = (W + 8) / 2; // 飛簷底座寬 156m
  const bz = (D + 8) / 2; // 飛簷底座深 126m
  const tx = 50; // 盝頂上緣 100m
  const tz = 35; // 盝頂上緣 70m
  const y0 = WALL_H + 0.4;
  const y1 = 24.4;

  const p0 = [-bx, y0, -bz];
  const p1 = [bx, y0, -bz];
  const p2 = [bx, y0, bz];
  const p3 = [-bx, y0, bz];

  const t0 = [-tx, y1, -tz];
  const t1 = [tx, y1, -tz];
  const t2 = [tx, y1, tz];
  const t3 = [-tx, y1, tz];

  const pos = [];
  const uvs = [];
  function quad(a, b, c, d, uScale = 1) {
    pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    uvs.push(0, 0, uScale, 0, uScale, 1, 0, 0, uScale, 1, 0, 1);
  }
  // 四面廡殿坡面 + 頂面 + 底面封口
  quad(p3, p2, t2, t3, 2);
  quad(p2, p1, t1, t2, 1.6);
  quad(p1, p0, t0, t1, 2);
  quad(p0, p3, t3, t0, 1.6);
  quad(t3, t2, t1, t0, 1);
  quad(p0, p1, p2, p3, 1);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  g.rotation.y = YAW;
  scene.add(g);

  // 站前石磚基座廣場
  flat(W + 10, D + 10, '#ded6c6', 0, 0.025, 0, g);
  block(0, 0.35, 0, W + 4, 0.7, D + 4, '#c7bfb0', 0.04, g);

  // 對稱主體立面量體（貼上 4 面節奏柱列長窗紋理）
  const facadeMat = new THREE.MeshToonMaterial({
    map: createStationFacadeTex(),
    gradientMap: GRAD,
  });
  const bodyGeo = new THREE.BoxGeometry(W, WALL_H, D);
  const bodyMesh = new THREE.Mesh(bodyGeo, facadeMat);
  bodyMesh.position.set(0, WALL_H / 2 + 0.6, 0);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  outline(bodyMesh, 0.08);
  g.add(bodyMesh);

  // 四角紅陶花崗石轉角塔柱與立面垂直分隔柱列
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      block(sx * (W / 2 - 2.2), WALL_H / 2 + 0.6, sz * (D / 2 - 2.2), 5.6, WALL_H + 0.4, 5.6, '#c5886c', 0.05, g);
    }
  }

  // 南北主門廊（南二門 / 北二門）與東西側門廊突出量體＋書法門牌
  const signMat = basic({ map: createStationNameTex() });
  for (const sz of [-1, 1]) {
    const mz = sz * (D / 2 + 2.2);
    block(0, 5.2, mz, 34, 9.2, 5.2, '#e6ded0', 0.05, g);
    block(0, 9.9, mz, 36.4, 0.8, 6.2, '#4b505c', 0.04, g);
    // 挑高入口暗色玻璃大門
    block(0, 3.0, mz + sz * 2.2, 22, 5.6, 1.0, '#2e3e52', 0.02, g);
    plane(18.5, 3.7, signMat, 0, 8.1, mz + sz * 2.75, 0, sz > 0 ? 0 : Math.PI, g);
  }
  for (const sx of [-1, 1]) {
    const mx = sx * (W / 2 + 2.0);
    block(mx, 5.0, 0, 4.8, 8.8, 28, '#e6ded0', 0.04, g);
    block(mx, 9.6, 0, 5.8, 0.8, 30, '#4b505c', 0.04, g);
    block(mx + sx * 2.0, 2.8, 0, 1.0, 5.2, 18, '#2e3e52', 0.02, g);
  }

  // 經典單檐廡殿頂＋盝頂大屋頂（斜坡陶瓦 + 四角飛簷 + 金色垂脊邊線）
  const roofGeo = buildLuDingRoofGeometry();
  const roofMat = new THREE.MeshToonMaterial({
    map: createRoofTileTex(),
    gradientMap: GRAD,
  });
  const roofMesh = new THREE.Mesh(roofGeo, roofMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  g.add(roofMesh);
  g.add(new THREE.LineSegments(new THREE.EdgesGeometry(roofGeo, 20), new THREE.LineBasicMaterial({ color: '#2a2c4a' })));

  // 飛簷下緣斗拱／屋簷邊框＋盝頂正脊金邊
  block(0, WALL_H + 0.35, 0, W + 8.6, 0.7, D + 8.6, '#393e48', 0.05, g);
  block(0, 24.55, 0, 101.5, 0.55, 71.5, '#d6a354', 0.04, g);

  // 中央採光天井（Luminous Atrium Skylight Crown）
  block(0, 25.4, 0, 58, 1.4, 34, '#e6ded0', 0.04, g);
  const skylight = new THREE.Mesh(
    new THREE.BoxGeometry(54, 1.9, 30),
    toon('#9ed9f0', { transparent: true, opacity: 0.74 })
  );
  skylight.position.set(0, 26.2, 0);
  outline(skylight, 0.03);
  g.add(skylight);

  // 旋轉包圍多邊形碰撞（與實景街廓貼合不溢入忠孝西路或市民大道）
  const cosY = Math.cos(YAW);
  const sinY = Math.sin(YAW);
  const corners = [
    [-W / 2 - 0.5, -D / 2 - 0.5],
    [W / 2 + 0.5, -D / 2 - 0.5],
    [W / 2 + 0.5, D / 2 + 0.5],
    [-W / 2 - 0.5, D / 2 + 0.5],
  ].map(([lx, lz]) => [
    POS[0] + lx * cosY + lz * sinY,
    POS[1] - lx * sinY + lz * cosY,
  ]);
  const xs = corners.map((c) => c[0]);
  const zs = corners.map((c) => c[1]);
  polyC(corners, [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]);
}

export default defineObject({
  id: 'taipei-main-station',
  name: '臺北車站（四鐵共構主體建築）',
  category: 'building',
  interactive: true,
  position: POS,
  replacesOsmIds: [23641610],
  cameraView: {
    pos: [-1835, 36, -772],
    target: [-1807, 13, -908],
  },
  build,
  interactions: [
    {
      id: 'taipei-main-concourse',
      label: '臺北車站大廳與高鐵／捷運轉乘',
      position: [-1820, -838],
      radius: 10.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openMrtTransferDialog('taipei-main', { openDialog, closeDialog, teleport });
      },
    },
  ],
  zones: [
    {
      priority: 76,
      test: ({ x, z }) =>
        Math.hypot(x - POS[0], z - POS[1]) <= 92 ? '中正區・臺北車站廣場' : null,
    },
  ],
});
