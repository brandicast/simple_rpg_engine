/**
 * 民輝公園涼亭（Prototype Pavilion）：座落於民輝公園東側草地（13, -3），保留 (0, 0) 出生空地
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { boxC, circC } from '../../../core/collision.js';
import { GRAD, SPH, block, mk } from '../../../render/kit.js';
import { hipRoof, nameSign } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const X = 13;
const Z = -3;

const PILLAR_GEO = new THREE.CylinderGeometry(0.18, 0.2, 3.0, 10);
const POST_GEO = new THREE.CylinderGeometry(0.06, 0.07, 1.0, 8);

let lanternOn = true;
let lanternPivot = null;
let lanternBulbMat = null;
let swayTime = 0;

function updateLanternAppearance() {
  if (!lanternBulbMat) return;
  if (lanternOn) {
    lanternBulbMat.color.set('#fff3c4');
    lanternBulbMat.emissive.set('#ffb627');
    lanternBulbMat.emissiveIntensity = 0.85;
  } else {
    lanternBulbMat.color.set('#d8d2c5');
    lanternBulbMat.emissive.set('#000000');
    lanternBulbMat.emissiveIntensity = 0;
  }
}

function build() {
  // 兩階可走上去的石磚基座
  block(X, 0.125, Z, 6.2, 0.25, 6.2, '#9d9fa3', 0.02);
  block(X, 0.375, Z, 5.2, 0.25, 5.2, '#b9b8b2', 0.02);
  block(X, 0.51, Z, 5.0, 0.03, 5.0, '#dcdcd6');

  // 四角原木柱與柱體碰撞
  const offsets = [
    [-2.1, -2.1],
    [2.1, -2.1],
    [-2.1, 2.1],
    [2.1, 2.1],
  ];
  for (const [dx, dz] of offsets) {
    mk(PILLAR_GEO, '#8a6a42', X + dx, 2.0, Z + dz, { out: 0.025 });
    circC(X + dx, Z + dz, 0.24);
  }

  // 橫樑與四坡屋頂
  block(X, 3.55, Z, 4.9, 0.28, 4.9, '#7a5a43', 0.03);
  mk(hipRoof(6.6, 6.6, 1.85, 0.6), '#2f6f4f', X, 3.68, Z, { out: 0.05 });
  block(X, 5.6, Z, 0.35, 0.24, 0.35, '#c69b3c', 0.02);

  // 亭內長椅（可繞行、帶低矮碰撞）
  block(X, 0.72, Z - 1.35, 2.6, 0.44, 0.72, '#a57a4f', 0.02);
  boxC(X - 1.3, X + 1.3, Z - 1.71, Z - 0.99, { minY: 0.5, maxY: 1.0 });

  // 正面匾額（懸掛於橫樑下方，避免被屋簷遮擋）
  nameSign('民輝公園涼亭', X, 3.16, Z + 2.48, '+z', { w: 2.4, h: 0.52 });

  // 入口右側小型解說牌（互動點 1：閱讀說明）
  mk(POST_GEO, '#3f3a36', X + 2.1, 0.5, Z + 3.4, { out: 0.015 });
  block(X + 2.1, 1.05, Z + 3.4, 0.72, 0.46, 0.08, '#f4f0e4', 0.015);
  circC(X + 2.1, Z + 3.4, 0.25);

  // 亭中央懸掛燈籠（互動點 2：開關燈光 + 輕微擺動）
  lanternPivot = new THREE.Group();
  lanternPivot.position.set(X, 3.5, Z);
  lanternPivot.userData.noOcc = true;
  scene.add(lanternPivot);

  block(0, -0.22, 0, 0.04, 0.44, 0.04, '#3f3a36', 0, lanternPivot);
  lanternBulbMat = new THREE.MeshToonMaterial({
    color: '#fff3c4',
    gradientMap: GRAD,
    emissive: '#ffb627',
    emissiveIntensity: 0.85,
  });
  const bulb = mk(SPH, lanternBulbMat, 0, -0.58, 0, { out: 0.02, parent: lanternPivot });
  bulb.scale.set(0.26, 0.32, 0.26);
  block(0, -0.32, 0, 0.24, 0.07, 0.24, '#d8433f', 0.01, lanternPivot);
  block(0, -0.86, 0, 0.24, 0.07, 0.24, '#d8433f', 0.01, lanternPivot);
  updateLanternAppearance();
}

function update(dt) {
  if (!lanternPivot) return;
  swayTime += dt;
  lanternPivot.rotation.z = Math.sin(swayTime * 1.8) * 0.06;
  lanternPivot.rotation.x = Math.cos(swayTime * 1.3) * 0.04;
}

function heightAt(x, z) {
  const dx = Math.abs(x - X);
  const dz = Math.abs(z - Z);
  if (dx <= 2.6 && dz <= 2.6) return 0.52;
  if (dx <= 3.1 && dz <= 3.1) return 0.25;
  return null;
}

export default defineObject({
  id: 'sample-pavilion',
  name: '民輝公園涼亭',
  category: 'landmark',
  interactive: true,
  position: [X, Z],
  cameraView: {
    pos: [5, 4.5, 7],
    target: [X, 2.2, Z],
  },
  build,
  update,
  heightAt,
  interactions: [
    {
      id: 'read-plaque',
      label: '閱讀民輝公園涼亭說明',
      position: [X + 2.1, Z + 3.4],
      radius: 2.5,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: '民輝公園涼亭',
          text: '這邊蚊子很多，小朋友喜歡來這裡，不相信你看 https://youtu.be/GNFQQ43hDJw ',
        });
      },
    },
    {
      id: 'toggle-lantern',
      label: () => (lanternOn ? '關閉涼亭燈籠' : '點亮涼亭燈籠'),
      position: [X, Z],
      radius: 3.4,
      onInteract: () => {
        lanternOn = !lanternOn;
        updateLanternAppearance();
      },
    },
  ],
  zones: [
    {
      priority: 60,
      test: ({ x, z }) => (Math.abs(x - X) <= 3.4 && Math.abs(z - Z) <= 3.4 ? '民輝公園・民輝公園涼亭' : null),
    },
  ],
});
