/**
 * 北政國中・政大實小學區地標群：
 * 依 OSM 實景座標建置北政國中校門 ([4362, 6088])、教學樓頂招牌 (#397087654)、球場 (#397087641)，
 * 與政大附設實驗小學門 ([4522, 6133])、操場球場 (#397087643)
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, plane } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const BEIZHENG_GATE = [4362, 6088];
const BEIZHENG_YAW = 0.35;
const NCCUES_GATE = [4522, 6133];
const NCCUES_YAW = Math.PI / 2 + 0.25;

function createSchoolSignTex(title, subtitle, bg, bar, titleColor) {
  return canvasTex(512, 136, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = bar;
    ctx.fillRect(0, 0, w, 14);
    ctx.fillRect(0, h - 14, w, 14);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = titleColor;
    ctx.font = '900 42px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, w / 2, 50);

    ctx.fillStyle = '#4c463d';
    ctx.font = '700 20px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText(subtitle, w / 2, 98);
  });
}

function createCourtTex(primary, secondary) {
  return canvasTex(512, 320, (ctx, w, h) => {
    ctx.fillStyle = secondary;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = primary;
    ctx.fillRect(24, 24, w - 48, h - 48);
    ctx.strokeStyle = '#f8f8f0';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, w - 48, h - 48);
    ctx.beginPath();
    ctx.moveTo(w / 2, 24);
    ctx.lineTo(w / 2, h - 24);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(24, h / 2 - 36, 68, 72);
    ctx.strokeRect(w - 92, h / 2 - 36, 68, 72);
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

function buildGate(parent, pos, yaw, opts) {
  const g = new THREE.Group();
  g.position.set(pos[0], 0, pos[1]);
  g.rotation.y = yaw;
  parent.add(g);

  flat(16, 8, '#ddd5c6', 0, 0.02, 0, g);

  // 左右雙石柱（僅對兩側石柱設碰撞，中央 7.4m 留空通行）
  for (const px of [-4.4, 4.4]) {
    block(px, 2.1, 0, 1.15, 4.2, 1.15, opts.pillarColor, 0.02, g);
    block(px, 4.35, 0, 1.35, 0.35, 1.35, opts.accentColor, 0.02, g);
    polyC(worldRectPoly(pos[0], pos[1], yaw, px, 0, 0.65, 0.65));
  }

  // 校門門楣與雙面校名牌
  block(0, 3.85, 0, 10.2, 1.05, 0.85, opts.lintelColor, 0.02, g);
  const signTex = createSchoolSignTex(opts.title, opts.subtitle, opts.signBg, opts.accentColor, opts.titleColor);
  plane(7.6, 1.4, basic({ map: signTex }), 0, 3.88, 0.48, 0, 0, g);
  plane(7.6, 1.4, basic({ map: signTex }), 0, 3.88, -0.48, 0, Math.PI, g);

  // 側邊矮牆圍欄
  for (const wx of [-6.8, 6.8]) {
    block(wx, 0.8, 0, 3.4, 1.6, 0.5, opts.pillarColor, 0.02, g);
    polyC(worldRectPoly(pos[0], pos[1], yaw, wx, 0, 1.75, 0.35));
  }
}

function build() {
  const g = new THREE.Group();
  scene.add(g);

  // 北政國中校門 ([4362, 6088])
  buildGate(g, BEIZHENG_GATE, BEIZHENG_YAW, {
    pillarColor: '#e7e1d4',
    accentColor: '#b45f4c',
    lintelColor: '#dcd3c3',
    signBg: '#f6f1e4',
    titleColor: '#7a2d22',
    title: '臺北市立北政國民中學',
    subtitle: 'BEIZHENG JUNIOR HIGH SCHOOL',
  });

  // 北政國中教學樓 (#397087654) 屋頂雙面識別看板
  const bzSignGroup = new THREE.Group();
  bzSignGroup.position.set(4331, 14.5, 6118);
  bzSignGroup.rotation.y = BEIZHENG_YAW;
  g.add(bzSignGroup);
  block(0, 1.1, 0, 12.6, 2.2, 0.7, '#f6f1e4', 0.02, bzSignGroup);
  const bzRoofTex = createSchoolSignTex('臺北市立北政國中', '文山區・指南路三段', '#f6f1e4', '#b45f4c', '#7a2d22');
  plane(12.0, 2.0, basic({ map: bzRoofTex }), 0, 1.1, 0.4, 0, 0, bzSignGroup);
  plane(12.0, 2.0, basic({ map: bzRoofTex }), 0, 1.1, -0.4, 0, Math.PI, bzSignGroup);

  // 北政國中校園運動場 (#397087641)
  const bzCourt = new THREE.Group();
  bzCourt.position.set(4330, 0.03, 6125);
  bzCourt.rotation.y = BEIZHENG_YAW;
  g.add(bzCourt);
  plane(26, 15, basic({ map: createCourtTex('#c1614b', '#3b735a') }), 0, 0, 0, -Math.PI / 2, 0, bzCourt);

  // 政大附設實驗小學門 ([4522, 6133])
  buildGate(g, NCCUES_GATE, NCCUES_YAW, {
    pillarColor: '#f1e5c8',
    accentColor: '#3d7a5c',
    lintelColor: '#c48e4c',
    signBg: '#faf5e6',
    titleColor: '#255c40',
    title: '政大附設實驗小學',
    subtitle: 'NCCU EXPERIMENTAL ELEMENTARY SCHOOL',
  });

  // 政大實小彩繪球場 (#397087643)
  const esCourt = new THREE.Group();
  esCourt.position.set(4491, 0.03, 6105);
  esCourt.rotation.y = 0.25;
  g.add(esCourt);
  plane(24, 14, basic({ map: createCourtTex('#4a83aa', '#6ab05a') }), 0, 0, 0, -Math.PI / 2, 0, esCourt);

  // 兩校入口綠蔭
  for (const [tx, tz, sc] of [
    [4355, 6084, 1.0],
    [4369, 6093, 1.05],
    [4518, 6124, 1.05],
    [4524, 6142, 1.0],
  ]) {
    toonTree(tx, tz, sc);
  }
}

export default defineObject({
  id: 'beizheng-nccu-es',
  name: '北政國中・政大附設實驗小學',
  category: 'landmark',
  interactive: true,
  position: [4442, 6110],
  cameraView: {
    pos: [4455, 22, 6165],
    target: [4425, 4, 6112],
  },
  build,
  interactions: [
    {
      id: 'beizheng-jhs-info',
      label: '查看北政國中校園導覽',
      position: [4366, 6090],
      radius: 4.0,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '臺北市立北政國民中學',
          text:
            '位於文山區指南路三段 2 巷的山坡綠意校園，緊鄰政大操場與小坑溪水岸，校舍順應山勢而建並設有綜合運動場與開放學習空間。',
          choices: [
            {
              label: '前往政大實小校門（指南路三段）',
              sub: '沿巷口前往緊鄰的政大附設實驗小學',
              badge: '實小',
              badgeColor: '#3d7a5c',
              transitTarget: { x: 4526, z: 6134, zoneId: 'nccu-es' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4526, 6134, { transitionLabel: '前往｜政大附設實驗小學' });
              },
            },
            {
              label: '前往政大操場・體育館',
              sub: '步行前往景美溪畔田徑場與體育館',
              badge: '運動',
              badgeColor: '#c85038',
              transitTarget: { x: 4026, z: 6008, zoneId: 'nccu' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4026, 6008, { transitionLabel: '前往｜政大操場・體育館' });
              },
            },
            {
              label: '前往清溪綠地（親水文學步道）',
              sub: '探訪小坑溪畔百年老朴樹與石板土地公廟',
              badge: '綠地',
              badgeColor: '#365842',
              transitTarget: { x: 4836, z: 6085, zoneId: 'nccu-es' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4836, 6085, { transitionLabel: '前往｜文山區・清溪綠地' });
              },
            },
          ],
          autoOpenUrl: false,
        });
      },
    },
    {
      id: 'nccu-es-info',
      label: '查看政大實小校園導覽',
      position: [4526, 6134],
      radius: 4.0,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '國立政治大學附設實驗國民小學（政大實小）',
          text:
            '創校於政大南側指南路三段的知名實驗小學，融合自然生態與開放式主題教學，校門面向指南路三段並可向東散步前往清溪綠地。',
          choices: [
            {
              label: '前往清溪綠地（小坑溪親水文學步道）',
              sub: '沿指南路三段漫步至親水公園',
              badge: '綠地',
              badgeColor: '#365842',
              transitTarget: { x: 4836, z: 6085, zoneId: 'nccu-es' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4836, 6085, { transitionLabel: '前往｜文山區・清溪綠地' });
              },
            },
            {
              label: '前往北政國中校門',
              sub: '沿指南路三段 2 巷拜訪鄰近學區',
              badge: '國中',
              badgeColor: '#7a2d22',
              transitTarget: { x: 4366, z: 6090, zoneId: 'nccu' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4366, 6090, { transitionLabel: '前往｜北政國中' });
              },
            },
            {
              label: '返回國立政治大學正門',
              sub: '沿指南路二段返回四維道校門',
              badge: '政大',
              badgeColor: '#8d2f2b',
              transitTarget: { x: 4134, z: 5805, zoneId: 'nccu' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4134, 5805, { transitionLabel: '前往｜政治大學' });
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
      test: ({ x, z }) => {
        if (Math.hypot(x - 4338, z - 6108) <= 45) return '文山區・北政國中';
        if (Math.hypot(x - 4500, z - 6118) <= 42) return '文山區・政大實小';
        return null;
      },
    },
  ],
});
