/**
 * 秀明路二段 175 號・臺北市私立大誠高級中學實景建模：
 * 依 OSM #397085522 旋轉對位 7 層教學大樓、163 巷口指標、主校門、三大球場與校園邊界圍牆（way#397085497）
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { circC, polyC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, plane } from '../../../render/kit.js';
import { buildPerimeterWall, toonTree, windowBlock } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const DACHENG_POS = [4386.38, 5400.58];
const DACHENG_YAW = 0.329;
const GATE_POS = [4339.5, 5420.8];
const LANE_SIGN_POS = [4225.2, 5433.6];

const OSM_397085522_POLYGON = [
  [4359.68, 5419.67],
  [4357.69, 5413.73],
  [4356.71, 5413.89],
  [4355.23, 5413.48],
  [4354.14, 5410.14],
  [4354.97, 5408.58],
  [4355.85, 5408.24],
  [4353.67, 5401.74],
  [4365.91, 5397.63],
  [4365.41, 5396.15],
  [4400.52, 5384.35],
  [4400.94, 5385.61],
  [4413.09, 5381.52],
  [4419.08, 5399.39],
  [4410.98, 5402.11],
  [4411.54, 5403.77],
  [4368.17, 5418.36],
  [4367.7, 5416.98],
];

const CAMPUS_BOUNDARY = [
  [4434.37, 5364.1],
  [4440.79, 5364.6],
  [4451.31, 5362.64],
  [4459.45, 5362.65],
  [4465.17, 5366.8],
  [4465.24, 5369.74],
  [4461.25, 5378.37],
  [4461.76, 5385.37],
  [4454.32, 5396.7],
  [4448.3, 5402.05],
  [4438.02, 5404.35],
  [4429.83, 5414.03],
  [4422.2, 5430.8],
  [4419.8, 5439.7],
  [4386.66, 5462.81],
  [4370.24, 5487.36],
  [4323.73, 5464.43],
  [4315.06, 5452.05],
  [4311.16, 5429.2],
  [4334.35, 5425.37],
  [4332.98, 5417.11],
  [4341.2, 5412.31],
  [4341.51, 5401.14],
  [4348.87, 5395.11],
  [4367.85, 5388.29],
  [4396.76, 5375.73],
  [4415.31, 5373.32],
  [4428.82, 5367.62],
];

function createSchoolSignTex(title, sub, bg = '#a6342c') {
  return canvasTex(512, 136, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ece6d8';
    ctx.lineWidth = 5;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 38px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, w / 2, 50);
    ctx.fillStyle = '#f0c94a';
    ctx.font = '900 18px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText(sub, w / 2, 98);
  });
}

function createCourtSurfaceTex(fillHex, lineHex = '#f8f6ee', type = 'basketball') {
  return canvasTex(256, 512, (ctx, w, h) => {
    ctx.fillStyle = fillHex;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = lineHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.beginPath();
    ctx.moveTo(12, h / 2);
    ctx.lineTo(w - 12, h / 2);
    ctx.stroke();

    if (type === 'basketball') {
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 34, 0, Math.PI * 2);
      ctx.stroke();
      for (const top of [true, false]) {
        const y0 = top ? 12 : h - 12;
        const dir = top ? 1 : -1;
        ctx.strokeRect(w / 2 - 36, top ? 12 : h - 104, 72, 92);
        ctx.beginPath();
        ctx.arc(w / 2, y0 + dir * 24, 78, top ? 0.15 : Math.PI + 0.15, top ? Math.PI - 0.15 : Math.PI * 2 - 0.15);
        ctx.stroke();
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(12, h / 3);
      ctx.lineTo(w - 12, h / 3);
      ctx.moveTo(12, (h * 2) / 3);
      ctx.lineTo(w - 12, (h * 2) / 3);
      ctx.stroke();
    }
  });
}

function addHoop(parent, x, z, facingSign) {
  block(x, 1.55, z, 0.16, 3.1, 0.16, '#232a4d', 0.015, parent);
  block(x, 3.05, z + facingSign * 0.45, 0.12, 0.12, 0.9, '#232a4d', 0.01, parent);
  block(x, 3.25, z + facingSign * 0.88, 1.45, 0.95, 0.08, '#f8f6ee', 0.015, parent);
  block(x, 2.95, z + facingSign * 1.05, 0.46, 0.06, 0.46, '#e26a2c', 0.01, parent);
}

function buildBasketballCourt(cx, cz, w, d, yaw, fillHex = '#3c8559') {
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  g.rotation.y = yaw;
  scene.add(g);

  flat(w + 2.4, d + 2.4, '#c77563', 0, 0.016, 0, g);
  flat(w, d, basic({ map: createCourtSurfaceTex(fillHex, '#f8f6ee', 'basketball') }), 0, 0.024, 0, g);

  const hoopOffset = d / 2 - 1.1;
  addHoop(g, 0, -hoopOffset, 1);
  addHoop(g, 0, hoopOffset, -1);

  const sin = Math.sin(yaw);
  const cos = Math.cos(yaw);
  for (const lz of [-hoopOffset, hoopOffset]) {
    circC(cx + lz * sin, cz + lz * cos, 0.25);
  }
}

function buildVolleyballCourt(cx, cz, w, d, yaw) {
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  g.rotation.y = yaw;
  scene.add(g);

  flat(w + 1.6, d + 1.6, '#d8d2c4', 0, 0.015, 0, g);
  flat(w, d, basic({ map: createCourtSurfaceTex('#397f8f', '#f8f6ee', 'volleyball') }), 0, 0.023, 0, g);
  for (const pz of [-d / 2 - 0.15, d / 2 + 0.15]) {
    block(0, 1.25, pz, 0.1, 2.5, 0.1, '#232a4d', 0.01, g);
  }
  block(0, 2.1, 0, 0.04, 0.65, d + 0.2, '#f8f6ee', 0.01, g);
}

function build() {
  // 1. 校園草地襯底與主球場鋪面
  const campusBase = new THREE.Group();
  campusBase.position.set(4376, 0, 5422);
  campusBase.rotation.y = DACHENG_YAW;
  scene.add(campusBase);
  flat(96, 84, '#86c35a', 0, 0.012, 0, campusBase);

  // 2. 大誠高中 7 層主教學大樓（精確旋轉對位 OSM #397085522）
  const dg = new THREE.Group();
  dg.position.set(DACHENG_POS[0], 0, DACHENG_POS[1]);
  dg.rotation.y = DACHENG_YAW;
  scene.add(dg);

  const W = 62.6;
  const D = 18.8;
  const H = 21.7;
  windowBlock(-W / 2, W / 2, 0, H, -D / 2, D / 2, { wall: '#f1ede3', frame: '#e8e2d5', sill: '#c77563' }, 3.4, 7, 0.05, dg);
  block(0, 0.45, 0, W + 0.5, 0.9, D + 0.5, '#b94c3d', 0.02, dg);
  block(0, H + 0.3, 0, W + 0.6, 0.6, D + 0.6, '#c77563', 0.035, dg);
  block(0, H + 0.68, 0, W - 0.4, 0.16, D - 0.4, '#cfc8bc', 0.02, dg);

  // 中央樓梯間屋突與一樓川堂雨遮（朝向南側球場）
  block(0, H + 1.9, 0, 10.5, 2.6, 7.2, '#e6dcc8', 0.025, dg);
  block(0, H + 3.3, 0, 11.1, 0.28, 7.8, '#b94c3d', 0.02, dg);
  block(0, 3.6, D / 2 + 1.1, 10.4, 0.4, 2.2, '#b94c3d', 0.02, dg);
  block(-4.2, 1.8, D / 2 + 1.8, 0.5, 3.6, 0.5, '#ece6d8', 0.015, dg);
  block(4.2, 1.8, D / 2 + 1.8, 0.5, 3.6, 0.5, '#ece6d8', 0.015, dg);

  const mainSignMat = basic({ map: createSchoolSignTex('臺北市私立大誠高級中學', 'DACHENG SENIOR HIGH SCHOOL') });
  plane(8.2, 2.15, mainSignMat, 0, 4.9, D / 2 + 0.18, 0, 0, dg);
  plane(5.8, 1.52, mainSignMat, -W / 2 - 0.18, 12.5, 0, 0, -Math.PI / 2, dg);
  polyC(OSM_397085522_POLYGON);

  // 3. 163 巷底校園主校門＋警衛室（避開球場與車道）
  const gateGroup = new THREE.Group();
  gateGroup.position.set(GATE_POS[0], 0, GATE_POS[1]);
  gateGroup.rotation.y = -Math.PI / 2 + 0.18;
  scene.add(gateGroup);

  flat(12, 10, '#d8d2c4', 0, 0.02, -2.5, gateGroup);
  for (const px of [-3.6, 3.6]) {
    block(px, 2.1, 0, 0.95, 4.2, 0.95, '#b94c3d', 0.025, gateGroup);
    block(px, 4.35, 0, 1.18, 0.3, 1.18, '#ece6d8', 0.02, gateGroup);
  }
  block(0, 4.45, 0, 8.8, 0.65, 1.05, '#ece6d8', 0.02, gateGroup);
  plane(5.2, 1.38, mainSignMat, 0, 4.48, 0.58, 0, 0, gateGroup);
  plane(5.2, 1.38, mainSignMat, 0, 4.48, -0.58, 0, Math.PI, gateGroup);

  // 警衛室設於門柱北側（局部 -X 外側）
  block(-5.6, 1.4, -0.9, 2.8, 2.8, 2.6, '#f1ede3', 0.025, gateGroup);
  block(-5.6, 2.9, -0.9, 3.1, 0.25, 2.9, '#b94c3d', 0.02, gateGroup);

  const gSin = Math.sin(gateGroup.rotation.y);
  const gCos = Math.cos(gateGroup.rotation.y);
  for (const px of [-3.6, 3.6]) {
    const wx = GATE_POS[0] + px * gCos;
    const wz = GATE_POS[1] - px * gSin;
    circC(wx, wz, 0.6);
  }
  const guardWx = GATE_POS[0] + -5.6 * gCos + -0.9 * gSin;
  const guardWz = GATE_POS[1] - -5.6 * gSin + -0.9 * gCos;
  polyC([
    [guardWx - 1.5, guardWz - 1.4],
    [guardWx + 1.5, guardWz - 1.4],
    [guardWx + 1.5, guardWz + 1.4],
    [guardWx - 1.5, guardWz + 1.4],
  ]);

  // 4. 秀明路二段 163 巷口校名指示柱（提示轉入 163 巷前往校門）
  const laneSign = new THREE.Group();
  laneSign.position.set(LANE_SIGN_POS[0], 0, LANE_SIGN_POS[1]);
  laneSign.rotation.y = -Math.PI / 2 + 0.2;
  scene.add(laneSign);
  block(0, 1.9, 0, 0.72, 3.8, 0.42, '#b94c3d', 0.02, laneSign);
  block(0, 3.9, 0, 0.86, 0.22, 0.54, '#ece6d8', 0.015, laneSign);
  const laneTex = createSchoolSignTex('大誠高中 163巷 →', '秀明路二段 175 號', '#a6342c');
  plane(2.6, 0.72, basic({ map: laneTex }), 0, 2.9, 0.24, 0, 0, laneSign);
  plane(2.6, 0.72, basic({ map: laneTex }), 0, 2.9, -0.24, 0, Math.PI, laneSign);
  circC(LANE_SIGN_POS[0], LANE_SIGN_POS[1], 0.48);

  // 5. 三座實景運動球場
  buildBasketballCourt(4372.89, 5432.73, 15.1, 25.3, DACHENG_YAW, '#3c8559');
  buildVolleyballCourt(4388.76, 5418.36, 13.4, 6.2, DACHENG_YAW);
  buildBasketballCourt(4364.22, 5468.07, 20.4, 23.6, -0.38, '#4a886b');

  // 6. OSM 校園圍牆（way#397085497），於 163 巷正門及北側階梯步道自動留設出入口
  buildPerimeterWall(CAMPUS_BOUNDARY, {
    closed: true,
    wallH: 1.0,
    railH: 1.75,
    wallColor: '#e8decb',
    capColor: '#b94c3d',
    railColor: '#2f6f4f',
    gates: [
      { x: 4339, z: 5420, radius: 10 },
      { x: 4345.5, z: 5388, radius: 5 },
    ],
  });

  // 7. 校園周邊喬木
  for (const [tx, tz, sc] of [
    [4348, 5434, 1.05],
    [4344, 5462, 1.15],
    [4404, 5424, 1.1],
    [4424, 5384, 1.15],
  ]) {
    toonTree(tx, tz, sc);
  }
}

export default defineObject({
  id: 'dacheng-high-school',
  name: '臺北市私立大誠高級中學',
  category: 'landmark',
  interactive: true,
  position: DACHENG_POS,
  replacesOsmIds: [397085522],
  cameraView: {
    pos: [4326, 18, 5444],
    target: [4380, 6, 5408],
  },
  build,
  interactions: [
    {
      id: 'dacheng-info',
      label: '查看大誠高中導覽',
      position: [4337.5, 5421.0],
      radius: 4.5,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: '臺北市私立大誠高級中學',
          text: '位於文山區秀明路二段 175 號（由秀明路二段 163 巷進入），包含 7 層紅白主教學大樓、兩座戶外籃球場與排球場；往西可經秀明路前往萬興國小與木柵新光路！',
        });
      },
    },
  ],
  zones: [
    {
      priority: 74,
      test: ({ x, z }) => {
        if (x >= 4310 && x <= 4466 && z >= 5360 && z <= 5488) return '秀明路・大誠高中';
        return null;
      },
    },
  ],
});
