/**
 * 預設主角模型（Q 版賽璐珞角色）
 */
import * as THREE from 'three';
import { SPH, block, canvasTex, mk, plane } from '../../../render/kit.js';
import { definePlayerModel } from '../registry.js';

function build() {
  const group = new THREE.Group();
  const bodyPivot = new THREE.Group();
  group.add(bodyPivot);

  const buildLeg = (xOff) => {
    const g = new THREE.Group();
    g.position.set(xOff, 0.48, 0);
    block(0, -0.18, 0, 0.18, 0.34, 0.2, '#2f3446', 0.014, g);
    block(0, -0.39, 0.04, 0.2, 0.12, 0.28, '#2a2a2e', 0.012, g);
    bodyPivot.add(g);
    return g;
  };
  const leftLeg = buildLeg(-0.14);
  const rightLeg = buildLeg(0.14);

  // 軀幹與小背包
  block(0, 0.74, 0, 0.48, 0.52, 0.32, '#4a7ab5', 0.018, bodyPivot);
  block(0, 0.75, -0.22, 0.36, 0.4, 0.16, '#c69b3c', 0.014, bodyPivot);

  const buildArm = (xOff) => {
    const g = new THREE.Group();
    g.position.set(xOff, 0.94, 0);
    block(0, -0.18, 0, 0.16, 0.36, 0.16, '#5a7fb0', 0.012, g);
    block(0, -0.38, 0, 0.14, 0.12, 0.14, '#ffe1cc', 0.01, g);
    bodyPivot.add(g);
    return g;
  };
  const leftArm = buildArm(-0.34);
  const rightArm = buildArm(0.34);

  // 圓潤頭部與髮冠
  const head = mk(SPH, '#ffe1cc', 0, 1.32, 0, { out: 0.025, parent: bodyPivot });
  head.scale.set(0.35, 0.34, 0.34);

  const hair = mk(SPH, '#2f2933', 0, 1.39, -0.04, { out: 0.025, parent: bodyPivot });
  hair.scale.set(0.365, 0.31, 0.35);

  // 臉部表情貼圖（眼睛與微笑）
  const faceTex = canvasTex(128, 128, (g) => {
    g.clearRect(0, 0, 128, 128);
    g.fillStyle = '#232a4d';
    g.beginPath();
    g.arc(40, 56, 7, 0, Math.PI * 2);
    g.arc(88, 56, 7, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(232, 110, 100, 0.45)';
    g.beginPath();
    g.arc(28, 72, 8, 0, Math.PI * 2);
    g.arc(100, 72, 8, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#232a4d';
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(64, 72, 12, 0.2 * Math.PI, 0.8 * Math.PI);
    g.stroke();
  });
  const faceMat = new THREE.MeshBasicMaterial({ map: faceTex, transparent: true });
  plane(0.42, 0.42, faceMat, 0, 1.3, 0.345, 0, 0, bodyPivot);

  return { group, bodyPivot, leftLeg, rightLeg, leftArm, rightArm, head };
}

export default definePlayerModel({
  id: 'default-hero',
  name: '預設主角',
  build,
});
