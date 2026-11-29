/**
 * 秀明路二段 114 號・臺北市文山區萬興國民小學獨立實景建模：
 * 取代 OSM #511012209（教學大樓）、#511012211（活動中心）、#511012215/#511012216（地下停車場出入口），
 * 並含籃球場（#511012217）、東向秀明路正門牌樓（node#4999588541）與真實校園圍牆（way#71266550 / way#1021950737）
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { circC, polyC } from '../../../core/collision.js';
import { GRAD, basic, block, canvasTex, flat, plane, toon } from '../../../render/kit.js';
import { buildPerimeterWall, nameSign, toonTree, windowBlock } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const MAIN_GATE_POS = [4206.04, 5551.77];
const NE_GATE_POS = [4205.92, 5513.59];
const ACTIVITY_POS = [4174.3, 5571.29];
const ACTIVITY_YAW = 0.244;
const COURT_POS = [4160.39, 5527.26];
const COURT_YAW = 0.246;

const OSM_511012209_POLYGON = [
  [4200.93, 5510.12],
  [4196.01, 5505.99],
  [4170.26, 5485.36],
  [4120.77, 5517.71],
  [4126.16, 5525.6],
  [4113.18, 5533.55],
  [4116.18, 5538.17],
  [4109.53, 5542.14],
  [4096.64, 5524.21],
  [4102.65, 5520.02],
  [4098.79, 5513.69],
  [4159.87, 5473.42],
  [4174.9, 5467.83],
  [4204, 5493.11],
  [4201.77, 5496.02],
  [4204, 5497.44],
  [4204.27, 5508.47],
];

const OSM_511012211_POLYGON = [
  [4155.74, 5587.97],
  [4157.27, 5593.24],
  [4200.83, 5582.51],
  [4200.06, 5579.35],
  [4199.33, 5576.41],
  [4202.43, 5575.64],
  [4200.61, 5568.29],
  [4204.62, 5567.19],
  [4200.58, 5549.76],
  [4196.9, 5550.67],
  [4144.76, 5563.67],
  [4151.04, 5589.22],
];

const OSM_511012215_POLYGON = [
  [4194.85, 5518.8],
  [4201.24, 5518.7],
  [4201.36, 5525.62],
  [4201.47, 5532.47],
  [4195.08, 5532.58],
];

const OSM_511012216_POLYGON = [
  [4115.01, 5548.21],
  [4120.09, 5544.87],
  [4125.43, 5552.99],
  [4120.35, 5556.33],
  [4117.69, 5552.27],
];

const WALL_WAY_71266550 = [
  [4206.16, 5589.44],
  [4152.21, 5601.15],
  [4150.64, 5595.67],
  [4144.54, 5574.34],
  [4141.77, 5575.16],
  [4132.94, 5577.8],
  [4118.77, 5557.51],
  [4125.43, 5552.99],
  [4120.09, 5544.87],
  [4113.07, 5549.3],
  [4112.51, 5548.51],
  [4109.56, 5544.36],
  [4090.66, 5517.89],
  [4132.52, 5488.77],
  [4151.46, 5475.32],
  [4161.71, 5469.3],
  [4185.47, 5461.17],
  [4195.54, 5467.95],
];

const WALL_WAY_1021950737 = [
  [4195.54, 5467.95],
  [4205.8, 5474.85],
  [4206, 5486.27],
  [4205.92, 5513.59],
  [4205.93, 5518.47],
  [4194.85, 5518.8],
  [4195.08, 5532.58],
  [4205.98, 5532.36],
  [4206.04, 5551.77],
  [4206.16, 5589.44],
];

const CAMPUS_GATES = [
  { x: 4206.04, z: 5551.77, radius: 4.5 },
  { x: 4205.92, z: 5513.59, radius: 3.5 },
  { x: 4195.54, z: 5467.95, radius: 3.5 },
  { x: 4150.64, z: 5595.67, radius: 3.5 },
  { x: 4109.56, z: 5544.36, radius: 3.2 },
  { x: 4201.36, z: 5525.62, radius: 4.5 },
];

function shapeFromXZ(pts) {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], -pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    s.lineTo(pts[i][0], -pts[i][1]);
  }
  s.closePath();
  return s;
}

function createSignTex(title, sub, bg = '#2f6f4f') {
  return canvasTex(512, 136, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#f0c94a';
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

function createSchoolFacadeTex() {
  return canvasTex(
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#f2eadc';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(42, 44, 74, 0.14)';
      ctx.fillRect(0, h - 8, w, 6);
      for (const wx of [14, 72]) {
        ctx.fillStyle = '#5e9678';
        ctx.fillRect(wx, 18, 42, 68);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.fillRect(wx + 4, 22, 14, 58);
        ctx.fillStyle = '#bfa98a';
        ctx.fillRect(wx - 2, 86, 46, 7);
      }
    },
    [0.32, 0.32]
  );
}

function createCourtSurfaceTex() {
  return canvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#487aa1';
    ctx.fillRect(0, 0, w, h);
    // 兩座並列全場籃球場（各佔左右半邊）
    ctx.fillStyle = '#c2694f';
    ctx.fillRect(28, 28, w / 2 - 42, h - 56);
    ctx.fillRect(w / 2 + 14, 28, w / 2 - 42, h - 56);

    ctx.strokeStyle = '#f8f6ee';
    ctx.lineWidth = 5;
    for (const bx of [28, w / 2 + 14]) {
      const cw = w / 2 - 42;
      const ch = h - 56;
      ctx.strokeRect(bx, 28, cw, ch);
      ctx.beginPath();
      ctx.moveTo(bx, h / 2);
      ctx.lineTo(bx + cw, h / 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bx + cw / 2, h / 2, 26, 0, Math.PI * 2);
      ctx.stroke();
    }
  });
}

function addHoop(parent, x, z, facingSign) {
  block(x, 1.5, z, 0.15, 3.0, 0.15, '#232a4d', 0.015, parent);
  block(x, 2.95, z + facingSign * 0.42, 0.11, 0.11, 0.84, '#232a4d', 0.01, parent);
  block(x, 3.15, z + facingSign * 0.84, 1.35, 0.9, 0.08, '#f8f6ee', 0.015, parent);
  block(x, 2.86, z + facingSign * 1.0, 0.44, 0.06, 0.44, '#e26a2c', 0.01, parent);
}

function buildExtrudedBuilding(pts, height, wallMat, roofColor, outThreshold = 28) {
  const shape = shapeFromXZ(pts);
  const wallGeo = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
  wallGeo.rotateX(-Math.PI / 2);
  const wallMesh = new THREE.Mesh(wallGeo, wallMat);
  wallMesh.castShadow = true;
  wallMesh.receiveShadow = true;
  scene.add(wallMesh);

  const roofGeo = new THREE.ShapeGeometry(shape);
  roofGeo.rotateX(-Math.PI / 2);
  roofGeo.translate(0, height + 0.025, 0);
  const roofMesh = new THREE.Mesh(roofGeo, toon(roofColor));
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  scene.add(roofMesh);

  const edges = new THREE.EdgesGeometry(wallGeo, outThreshold);
  const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: '#2a2c4a' }));
  scene.add(line);
}

function buildParkingCanopy(cx, cz, w, d, yaw, polygon) {
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  g.rotation.y = yaw;
  scene.add(g);

  block(-w / 2 + 0.22, 1.35, 0, 0.35, 2.7, d - 0.6, '#d8d2c4', 0.02, g);
  block(w / 2 - 0.22, 1.35, 0, 0.35, 2.7, d - 0.6, '#d8d2c4', 0.02, g);
  block(0, 2.85, 0, w + 0.4, 0.32, d + 0.4, '#5c7686', 0.025, g);
  block(0, 3.05, 0, w + 0.5, 0.12, d + 0.5, '#f0c94a', 0.015, g);
  nameSign('P 地下停車場', 0, 2.35, d / 2 + 0.22, 's', {
    w: 2.8,
    h: 0.58,
    color: '#ffffff',
    plate: '#1f3c8f',
    parent: g,
  });
  polyC(polygon);
}

function build() {
  // 1. 校園中庭地坪與東門迎賓步道
  const yard = new THREE.Group();
  yard.position.set(4156, 0, 5532);
  yard.rotation.y = COURT_YAW;
  scene.add(yard);
  flat(92, 108, '#95c96b', 0, 0.01, 0, yard);
  flat(72, 68, '#dcd4c4', 4, 0.016, 0, yard);

  // 東大門至中庭入口鋪面（對應 node#4999588541 [4206.04, 5551.77]）
  const entryPad = new THREE.Group();
  entryPad.position.set(4195, 0, 5548);
  entryPad.rotation.y = COURT_YAW;
  scene.add(entryPad);
  flat(26, 12, '#e2d5bf', 0, 0.02, 0, entryPad);

  // 2. 教學大樓（OSM #511012209，4 層 L 型校舍，精確多邊形碰撞）
  const schoolMat = new THREE.MeshToonMaterial({ map: createSchoolFacadeTex(), gradientMap: GRAD });
  buildExtrudedBuilding(OSM_511012209_POLYGON, 13.2, schoolMat, '#cfc8bc');
  nameSign('萬興國小教學大樓', 4172, 5.2, 5488, 's', {
    w: 5.2,
    h: 0.9,
    color: '#ffffff',
    plate: '#2f6f4f',
  });
  polyC(OSM_511012209_POLYGON);

  // 3. 活動中心／萬興國小運動中心（OSM #511012211）
  const act = new THREE.Group();
  act.position.set(ACTIVITY_POS[0], 0, ACTIVITY_POS[1]);
  act.rotation.y = ACTIVITY_YAW;
  scene.add(act);

  const AW = 57.0;
  const AD = 25.8;
  const AH = 14.5;
  windowBlock(-AW / 2, AW / 2, 0, 10.6, -AD / 2, AD / 2, { wall: '#eadbc5', frame: '#f4f0e4', sill: '#c77563' }, 3.8, 3, 0.05, act);
  block(0, 12.5, 0, AW + 0.2, 3.8, AD + 0.2, '#5c7686', 0.03, act);
  block(0, AH + 0.25, 0, AW + 0.7, 0.5, AD + 0.7, '#d8d2c4', 0.025, act);
  block(0, AH + 1.1, 0, 34, 1.3, 12, '#85a7b8', 0.02, act);
  block(0, AH + 1.85, 0, 34.6, 0.24, 12.6, '#2f6f4f', 0.02, act);

  const actSignMat = basic({ map: createSignTex('萬興國小活動中心', 'SPORT & SWIMMING CENTER', '#1f3c8f') });
  plane(6.4, 1.65, actSignMat, AW / 2 + 0.2, 7.6, 0, 0, Math.PI / 2, act);
  plane(6.4, 1.65, actSignMat, 0, 7.6, -AD / 2 - 0.2, 0, Math.PI, act);
  polyC(OSM_511012211_POLYGON);

  // 4. 地下停車場出入口（OSM #511012215、#511012216，低矮 1 層遮棚）
  buildParkingCanopy(4198.2, 5525.6, 6.4, 13.8, 0, OSM_511012215_POLYGON);
  buildParkingCanopy(4120.2, 5550.6, 6.2, 9.8, -0.99, OSM_511012216_POLYGON);

  // 5. 中庭雙全場籃球場（OSM #511012217，hoops=4）
  const cg = new THREE.Group();
  cg.position.set(COURT_POS[0], 0, COURT_POS[1]);
  cg.rotation.y = COURT_YAW;
  scene.add(cg);

  const CW = 30.8;
  const CD = 29.2;
  flat(CW + 2.2, CD + 2.2, '#e2d5bf', 0, 0.018, 0, cg);
  flat(CW, CD, basic({ map: createCourtSurfaceTex() }), 0, 0.026, 0, cg);
  const cSin = Math.sin(COURT_YAW);
  const cCos = Math.cos(COURT_YAW);
  for (const hx of [-7.4, 7.4]) {
    for (const [hz, dir] of [
      [-13.0, 1],
      [13.0, -1],
    ]) {
      addHoop(cg, hx, hz, dir);
      circC(COURT_POS[0] + hx * cCos + hz * cSin, COURT_POS[1] - hx * cSin + hz * cCos, 0.24);
    }
  }

  // 6. 萬興國小東側正門牌樓（OSM node#4999588541 [4206.04, 5551.77]，朝東面向秀明路二段）
  const gate = new THREE.Group();
  gate.position.set(MAIN_GATE_POS[0], 0, MAIN_GATE_POS[1]);
  gate.rotation.y = Math.PI / 2;
  scene.add(gate);

  for (const px of [-3.6, 3.6]) {
    block(px, 1.95, 0, 0.9, 3.9, 0.9, '#f0c94a', 0.025, gate);
    block(px, 4.05, 0, 1.12, 0.28, 1.12, '#2f6f4f', 0.02, gate);
    circC(MAIN_GATE_POS[0], MAIN_GATE_POS[1] - px, 0.56);
  }
  block(0, 4.15, 0, 8.8, 0.65, 1.05, '#2f6f4f', 0.02, gate);
  const mainGateTex = createSignTex('臺北市萬興國民小學', 'WANXING ELEMENTARY SCHOOL', '#2f6f4f');
  plane(5.4, 1.4, basic({ map: mainGateTex }), 0, 4.18, 0.58, 0, 0, gate);
  plane(5.4, 1.4, basic({ map: mainGateTex }), 0, 4.18, -0.58, 0, Math.PI, gate);

  // 門房警衛亭設於正門北側（避開南方萬興國小公車站）
  block(5.4, 1.35, -0.6, 2.6, 2.7, 2.4, '#f2eadc', 0.02, gate);
  block(5.4, 2.8, -0.6, 2.9, 0.24, 2.7, '#2f6f4f', 0.015, gate);
  polyC([
    [4204.2, 5545.1],
    [4206.8, 5545.1],
    [4206.8, 5547.7],
    [4204.2, 5547.7],
  ]);

  // 東北側門門柱（OSM node#4999588540 [4205.92, 5513.59]）
  for (const dz of [-2.4, 2.4]) {
    block(NE_GATE_POS[0], 1.4, NE_GATE_POS[1] + dz, 0.6, 2.8, 0.6, '#f0c94a', 0.02);
    block(NE_GATE_POS[0], 2.9, NE_GATE_POS[1] + dz, 0.74, 0.2, 0.74, '#2f6f4f', 0.015);
    circC(NE_GATE_POS[0], NE_GATE_POS[1] + dz, 0.36);
  }

  // 7. 校園圍牆（OSM way#71266550 與 way#1021950737，全部出入口自動留空）
  const wallOpts = {
    closed: false,
    wallH: 1.05,
    railH: 1.78,
    wallColor: '#eee5d3',
    capColor: '#d99e4b',
    railColor: '#2f6f4f',
    gates: CAMPUS_GATES,
  };
  buildPerimeterWall(WALL_WAY_71266550, wallOpts);
  buildPerimeterWall(WALL_WAY_1021950737, wallOpts);

  // 8. 校園周邊喬木
  for (const [tx, tz, sc] of [
    [4201, 5562, 1.05],
    [4201, 5542, 1.05],
    [4188, 5518, 1.1],
    [4130, 5542, 1.0],
    [4136, 5572, 1.1],
  ]) {
    toonTree(tx, tz, sc);
  }
}

export default defineObject({
  id: 'wanxing-elementary-school',
  name: '臺北市文山區萬興國民小學',
  category: 'landmark',
  interactive: true,
  position: MAIN_GATE_POS,
  replacesOsmIds: [511012209, 511012211, 511012215, 511012216],
  cameraView: {
    pos: [4240, 16, 5562],
    target: [4175, 5, 5535],
  },
  build,
  interactions: [
    {
      id: 'wanxing-info',
      label: '查看萬興國小導覽',
      position: [4209.5, 5551.8],
      radius: 4.5,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: '臺北市文山區萬興國民小學',
          text: '位於文山區秀明路二段 114 號，包含 L 型教學大樓、活動中心（萬興國小運動中心／游泳池）與雙全場籃球場；正門外秀明路二段即設有「萬興國小公車站」可轉乘前往動物園與政大各校區！',
        });
      },
    },
  ],
  zones: [
    {
      priority: 74,
      test: ({ x, z }) => {
        if (x >= 4090 && x <= 4210 && z >= 5461 && z <= 5602) return '秀明路・萬興國小';
        return null;
      },
    },
  ],
});
