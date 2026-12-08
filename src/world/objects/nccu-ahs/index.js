/**
 * 國立政治大學附屬高級中學（政大一街 353 號真實校區）：
 * 依 OSM 實景座標移至南側校園入口 [5052, 5822]，配合 OSM 實測教學樓 (#567855989) 屋頂看板與 4 座球場 (#582657452~#582657455)
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, plane } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const POS = [5052, 5822];
const YAW = 0.45;
const CAMPUS_CENTER = [5033, 5778];

const BASKETBALL_COURTS = [
  { x: 4981, z: 5712, w: 19, d: 19, rot: YAW }, // #582657452
  { x: 5021, z: 5745, w: 11, d: 14, rot: YAW }, // #582657453
  { x: 5029, z: 5731, w: 11, d: 15, rot: YAW }, // #582657454
  { x: 5037, z: 5744, w: 26, d: 32, rot: YAW }, // #582657455
];

function createAhsSignTex(subtitle = 'THE AFFILIATED HIGH SCHOOL OF NCCU') {
  return canvasTex(512, 136, (ctx, w, h) => {
    ctx.fillStyle = '#ece8dd';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1f3c8f';
    ctx.fillRect(0, 0, w, 14);
    ctx.fillRect(0, h - 14, w, 14);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#1f3c8f';
    ctx.font = '900 44px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('國立政大附中', w / 2, 52);

    ctx.fillStyle = '#3b2c20';
    ctx.font = '900 19px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText(subtitle, w / 2, 100);
  });
}

function createCourtTex() {
  return canvasTex(256, 320, (ctx, w, h) => {
    ctx.fillStyle = '#346d5f';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#bc6146';
    ctx.fillRect(16, 16, w - 32, h - 32);
    ctx.strokeStyle = '#f8f8f0';
    ctx.lineWidth = 3;
    ctx.strokeRect(16, 16, w - 32, h - 32);
    ctx.beginPath();
    ctx.moveTo(16, h / 2);
    ctx.lineTo(w - 16, h / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 26, 0, Math.PI * 2);
    ctx.stroke();
  });
}

function worldRectPoly(cx, cz, yaw, lx, lz, hw, hd) {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  return [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
  ].map(([px, pz]) => {
    const rx = lx + px;
    const rz = lz + pz;
    return [cx + rx * cosY + rz * sinY, cz - rx * sinY + rz * cosY];
  });
}

function build() {
  const g = new THREE.Group();
  scene.add(g);

  // 真實校門廣場 (#5052, 5822，依街廓旋轉 YAW = 0.45 rad)
  const gateGroup = new THREE.Group();
  gateGroup.position.set(POS[0], 0, POS[1]);
  gateGroup.rotation.y = YAW;
  g.add(gateGroup);

  flat(18, 10, '#dcd4c4', 0, 0.02, 0, gateGroup);

  // 開放式清水灰門柱＋暖木橫樑（只對左右門柱與牌座設碰撞，中央通道完全開放）
  for (const px of [-5.0, 5.0]) {
    block(px, 2.2, 0, 1.2, 4.4, 1.2, '#9c9e99', 0.025, gateGroup);
    block(px, 4.55, 0, 1.4, 0.35, 1.4, '#c77563', 0.02, gateGroup);
    polyC(worldRectPoly(POS[0], POS[1], YAW, px, 0, 0.68, 0.68));
  }
  block(0, 4.2, 0, 11.2, 0.55, 0.9, '#a57a4f', 0.02, gateGroup);

  // 校名石碑招牌
  const gateSignTex = createAhsSignTex();
  block(-7.8, 1.35, 0.2, 4.2, 2.7, 0.65, '#ece6d8', 0.025, gateGroup);
  plane(3.8, 1.0, basic({ map: gateSignTex }), -7.8, 1.45, 0.58, 0, 0, gateGroup);
  plane(3.8, 1.0, basic({ map: gateSignTex }), -7.8, 1.45, -0.18, 0, Math.PI, gateGroup);
  polyC(worldRectPoly(POS[0], POS[1], YAW, -7.8, 0.2, 2.15, 0.42));

  // 主教學樓 (#567855989) 屋頂雙面看板
  const roofSign = new THREE.Group();
  roofSign.position.set(CAMPUS_CENTER[0], 20.5, CAMPUS_CENTER[1]);
  roofSign.rotation.y = YAW;
  g.add(roofSign);
  block(0, 1.1, 0, 14.2, 2.2, 0.75, '#ece8dd', 0.02, roofSign);
  const roofTex = createAhsSignTex('文山區・政大一街 353 號');
  plane(13.6, 2.0, basic({ map: roofTex }), 0, 1.1, 0.42, 0, 0, roofSign);
  plane(13.6, 2.0, basic({ map: roofTex }), 0, 1.1, -0.42, 0, Math.PI, roofSign);

  // 校內 4 座 OSM 實測籃球場 (#582657452 ~ #582657455)
  const courtTex = createCourtTex();
  for (const c of BASKETBALL_COURTS) {
    const cg = new THREE.Group();
    cg.position.set(c.x, 0.03, c.z);
    cg.rotation.y = c.rot;
    g.add(cg);
    plane(c.w, c.d, basic({ map: courtTex }), 0, 0, 0, -Math.PI / 2, 0, cg);
  }

  toonTree(5044, 5816, 1.1);
  toonTree(5060, 5824, 1.15);
}

export default defineObject({
  id: 'nccu-ahs',
  name: '國立政大附中',
  category: 'landmark',
  interactive: true,
  position: POS,
  cameraView: {
    pos: [5074, 14, 5852],
    target: [5046, 5, 5810],
  },
  build,
  interactions: [
    {
      id: 'nccu-ahs-info',
      label: '查看政大附中校園導覽',
      position: [5050, 5830],
      radius: 4.2,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '國立政治大學附屬高級中學（政大附中）',
          text:
            '位於臺北市文山區政大一街 353 號的山坡開放校園，以「沒有圍牆與制服」的生態綠建築與開放式籃球場群聞名，沿政大一街下坡即可前往清溪綠地或政大正門。',
          choices: [
            {
              label: '前往清溪綠地（小坑溪親水文學步道）',
              sub: '沿政大一街下坡前往親水步道與百年老朴樹',
              badge: '綠地',
              badgeColor: '#365842',
              transitTarget: { x: 4836, z: 6085, zoneId: 'nccu-es' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4836, 6085, { transitionLabel: '前往｜文山區・清溪綠地' });
              },
            },
            {
              label: '前往國立政治大學正門',
              sub: '下山經指南路二段返回四維道校門',
              badge: '政大',
              badgeColor: '#8d2f2b',
              transitTarget: { x: 4134, z: 5805, zoneId: 'nccu' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4134, 5805, { transitionLabel: '前往｜政治大學正門' });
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
      priority: 74,
      test: ({ x, z }) =>
        Math.hypot(x - CAMPUS_CENTER[0], z - CAMPUS_CENTER[1]) <= 125 ? '文山區・政大附中' : null,
    },
  ],
});
