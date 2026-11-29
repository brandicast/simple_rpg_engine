/**
 * 台北捷運（Taipei Metro）大安區出入口群與跨站傳送系統（僅在目前圖資範圍內建立站點）
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { boxC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, plane, toon } from '../../../render/kit.js';
import { defineObject } from '../../registry.js';
import {
  MRT_LINES,
  getActiveMrtStations,
  openMrtTransferDialog,
} from '../../scene/data/taipei-mrt.js';

function createMrtSignTex(station) {
  return canvasTex(384, 128, (g, w, h) => {
    g.fillStyle = '#1e2742';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#eef2f7';
    g.lineWidth = 6;
    g.strokeRect(4, 4, w - 8, h - 8);

    g.fillStyle = '#0070bd';
    g.beginPath();
    g.arc(46, h / 2, 26, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#008659';
    g.beginPath();
    g.moveTo(28, h / 2 - 4);
    g.lineTo(64, h / 2 - 4);
    g.lineTo(46, h / 2 + 22);
    g.closePath();
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = '900 26px "Noto Sans TC", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('M', 46, h / 2 - 2);

    let bx = 88;
    station.codes.forEach((code, idx) => {
      const lineId = station.lines[idx] || station.lines[0];
      const lineColor = MRT_LINES[lineId]?.color || '#0070bd';
      g.fillStyle = lineColor;
      g.fillRect(bx, 18, 72, 28);
      g.fillStyle = lineId === 'O' || lineId === 'Y' ? '#232a4d' : '#ffffff';
      g.font = '900 18px "Noto Sans TC", sans-serif';
      g.textAlign = 'center';
      g.fillText(code, bx + 36, 33);
      bx += 80;
    });

    g.fillStyle = '#ffffff';
    g.font = '900 34px "Noto Sans TC", sans-serif';
    g.textAlign = 'left';
    g.fillText(station.name, 88, 84);
  });
}

function buildStationEntrance(station) {
  const [x, z] = station.pos;
  const yawMap = { '+z': 0, '-z': Math.PI, '+x': Math.PI / 2, '-x': -Math.PI / 2 };
  const yaw = yawMap[station.facing] ?? 0;

  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = yaw;
  scene.add(g);

  const primaryLine = MRT_LINES[station.lines[0]] || MRT_LINES.BL;

  block(0, 0.12, 0, 5.4, 0.24, 5.2, '#b9b8b2', 0.02, g);
  block(0, 0.25, -0.35, 3.4, 0.06, 3.0, '#2a2c4a', 0, g);
  for (let i = 0; i < 4; i++) {
    block(0, 0.28 + i * 0.06, 0.7 - i * 0.38, 3.0, 0.08, 0.34, '#9d9fa3', 0.01, g);
  }

  for (const [px, pz] of [
    [-2.2, -2.0],
    [2.2, -2.0],
    [-2.2, 2.0],
    [2.2, 2.0],
  ]) {
    block(px, 1.85, pz, 0.22, 3.4, 0.22, '#3f3a36', 0.02, g);
  }

  block(0, 1.3, -2.0, 4.4, 2.3, 0.2, '#d8d2c5', 0.02, g);
  block(-2.2, 0.85, 0, 0.16, 1.4, 4.0, '#8a929a', 0.015, g);
  block(2.2, 0.85, 0, 0.16, 1.4, 4.0, '#8a929a', 0.015, g);

  const canopy = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.14, 5.4),
    toon('#7dc4e4', { transparent: true, opacity: 0.72 })
  );
  canopy.position.set(0, 3.7, 0);
  canopy.rotation.x = -0.1;
  canopy.castShadow = true;
  g.add(canopy);
  block(0, 3.45, 2.35, 5.5, 0.22, 0.18, primaryLine.color, 0.02, g);

  const signTex = createMrtSignTex(station);
  const signMat = basic({ map: signTex });
  plane(3.6, 1.2, signMat, 0, 3.0, 2.48, 0, 0, g);
  plane(3.6, 1.2, signMat, 0, 3.0, 2.32, 0, Math.PI, g);

  flat(3.0, 1.3, '#f0c94a', 0, 0.03, 3.25, g);

  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const worldPt = (lx, lz) => [x + lx * cosY + lz * sinY, z - lx * sinY + lz * cosY];
  const corners = [
    worldPt(-2.55, -2.35),
    worldPt(2.55, -2.35),
    worldPt(-2.55, 2.15),
    worldPt(2.55, 2.15),
  ];
  const xs = corners.map((c) => c[0]);
  const zs = corners.map((c) => c[1]);
  boxC(Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs));
}

const activeStations = getActiveMrtStations();

function build() {
  for (const st of activeStations) {
    buildStationEntrance(st);
  }
}

export default defineObject({
  id: 'taipei-mrt',
  name: '台北捷運五區路網',
  category: 'landmark',
  interactive: activeStations.length > 0,
  ignoreMapBounds: true,
  position: activeStations[0]?.pos || [-204, -278],
  cameraView: {
    pos: [(activeStations[0]?.pos[0] ?? -204) + 16, 9, (activeStations[0]?.pos[1] ?? -278) + 16],
    target: [activeStations[0]?.pos[0] ?? -204, 2.4, activeStations[0]?.pos[1] ?? -278],
  },
  build,
  interactions: activeStations.map((st) => ({
    id: `mrt-${st.id}`,
    label: `搭乘台北捷運（${st.name}）`,
    position: st.spawn,
    radius: 4.2,
    onInteract: ({ openDialog, closeDialog, teleport }) => {
      openMrtTransferDialog(st.id, { openDialog, closeDialog, teleport });
    },
  })),
  zones: activeStations.map((st) => ({
    priority: 72,
    test: ({ x, z }) =>
      Math.hypot(x - st.pos[0], z - st.pos[1]) <= 6.5 ? `台北捷運｜${st.name}` : null,
  })),
});
