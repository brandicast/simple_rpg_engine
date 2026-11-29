/**
 * 臺北科技大學・校園噴水池（25.043606, 121.533628）：
 * 平緩綠地廣場、暖石噴水池池壁、雙層水盤噴泉、動態水柱水花與校園木長椅
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { circC } from '../../../core/collision.js';
import { block, flat, outline, toon } from '../../../render/kit.js';
import { defineObject } from '../../registry.js';

const POS = [-141.8, -450.1];
let waterJet = null;
let splashRing = null;
let animT = 0;

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  scene.add(g);

  // 周圍平坦綠地與圓形石材廣場地坪
  flat(16, 16, '#86c35a', 0, 0.014, 0, g);
  const plaza = new THREE.Mesh(
    new THREE.CylinderGeometry(5.6, 5.6, 0.06, 20),
    toon('#d8d0c0')
  );
  plaza.position.set(0, 0.03, 0);
  plaza.receiveShadow = true;
  g.add(plaza);

  // 噴水池外圈石砌池壁與清澈池水
  const basinWall = new THREE.Mesh(
    new THREE.CylinderGeometry(3.25, 3.45, 0.56, 20),
    toon('#ece6d8')
  );
  basinWall.position.set(0, 0.3, 0);
  basinWall.castShadow = true;
  basinWall.receiveShadow = true;
  outline(basinWall, 0.03);
  g.add(basinWall);

  const waterPool = new THREE.Mesh(
    new THREE.CylinderGeometry(2.92, 2.92, 0.44, 20),
    toon('#58b4e3', { transparent: true, opacity: 0.88 })
  );
  waterPool.position.set(0, 0.34, 0);
  g.add(waterPool);

  // 中央石柱與雙層承水盤
  const pillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.58, 2.1, 14),
    toon('#dfd6c5')
  );
  pillar.position.set(0, 1.15, 0);
  pillar.castShadow = true;
  outline(pillar, 0.025);
  g.add(pillar);

  const lowerBowl = new THREE.Mesh(
    new THREE.CylinderGeometry(1.55, 0.95, 0.28, 16),
    toon('#ece6d8')
  );
  lowerBowl.position.set(0, 1.35, 0);
  lowerBowl.castShadow = true;
  outline(lowerBowl, 0.02);
  g.add(lowerBowl);

  const upperBowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.52, 0.24, 14),
    toon('#ece6d8')
  );
  upperBowl.position.set(0, 2.18, 0);
  upperBowl.castShadow = true;
  outline(upperBowl, 0.02);
  g.add(upperBowl);

  // 動態噴泉水柱與池面水花波紋
  waterJet = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.34, 1.25, 10),
    toon('#bce6fb', { transparent: true, opacity: 0.78 })
  );
  waterJet.position.set(0, 2.85, 0);
  g.add(waterJet);

  splashRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.4, 0.06, 8, 20),
    toon('#eef8fe', { transparent: true, opacity: 0.75 })
  );
  splashRing.rotation.x = Math.PI / 2;
  splashRing.position.set(0, 0.58, 0);
  g.add(splashRing);

  // 四向校園木長椅（保留寬敞步道）
  for (const [bx, bz, ry] of [
    [0, 4.5, 0],
    [0, -4.5, Math.PI],
    [4.5, 0, Math.PI / 2],
    [-4.5, 0, -Math.PI / 2],
  ]) {
    const bench = new THREE.Group();
    bench.position.set(bx, 0, bz);
    bench.rotation.y = ry;
    block(0, 0.42, 0, 1.8, 0.14, 0.56, '#a57a4f', 0.015, bench);
    block(-0.7, 0.2, 0, 0.14, 0.4, 0.44, '#3f3a36', 0.01, bench);
    block(0.7, 0.2, 0, 0.14, 0.4, 0.44, '#3f3a36', 0.01, bench);
    g.add(bench);
  }

  circC(POS[0], POS[1], 3.6);
}

function update(dt) {
  animT += dt;
  if (waterJet) {
    const s = 0.92 + Math.sin(animT * 5.2) * 0.14;
    waterJet.scale.set(1, s, 1);
    waterJet.position.y = 2.3 + 0.58 * s;
  }
  if (splashRing) {
    const r = 0.9 + ((animT * 0.75) % 0.85);
    splashRing.scale.set(r, r, 1);
    splashRing.material.opacity = Math.max(0.15, 0.8 - (r - 0.9) * 0.7);
  }
}

export default defineObject({
  id: 'ntut-fountain',
  name: '北科大校園噴水池',
  category: 'landmark',
  interactive: true,
  position: POS,
  cameraView: {
    pos: [-130, 6.5, -438],
    target: [POS[0], 1.4, POS[1]],
  },
  build,
  update,
  interactions: [
    {
      id: 'ntut-fountain-info',
      label: '欣賞北科大校園噴水池',
      position: [POS[0], POS[1] + 4.8],
      radius: 3.4,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: '臺北科技大學・校園噴水池',
          text: '位於北科大校園教學大樓旁綠地的景觀噴水池，雙層暖石水盤伴隨清涼水花與周圍木長椅，是師生下課休憩散步的小天地！',
        });
      },
    },
  ],
  zones: [
    {
      priority: 74,
      test: ({ x, z }) => (Math.hypot(x - POS[0], z - POS[1]) <= 10 ? '臺北科技大學・噴水池廣場' : null),
    },
  ],
});
