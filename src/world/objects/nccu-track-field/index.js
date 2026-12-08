/**
 * 國立政治大學操場・體育館園區：
 * 依 OSM 實景座標與多邊形建置 400m 田徑場 (#331698688)、司令台 (#223360208)、
 * 體育館 (#194445768)、四維網球場 (#222367235)、河堤棒球場 (#223359948) 與籃球場群
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { basic, block, canvasTex, outline, plane, toon } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const TRACK_CENTER = [3976.5, 6017.2];
const TRACK_YAW = 0.436;

const STAND_POLY = [
  [4023.1, 6001.7],
  [4016.5, 5988.2],
  [4027.9, 5982.6],
  [4034.5, 5996.2],
];

const GYM_POLY = [
  [3924.5, 6041.0],
  [3910.4, 6047.4],
  [3902.7, 6030.3],
  [3858.8, 6050.0],
  [3866.9, 6068.1],
  [3858.2, 6072.0],
  [3880.5, 6121.7],
  [3889.0, 6117.8],
  [3896.4, 6134.4],
  [3919.0, 6124.3],
  [3940.4, 6114.7],
  [3933.0, 6098.2],
  [3947.3, 6091.8],
  [3936.0, 6066.7],
];

function createTrackTex() {
  return canvasTex(512, 896, (ctx, w, h) => {
    ctx.fillStyle = '#7cb356';
    ctx.fillRect(0, 0, w, h);

    // 外圈紅磚色 PU 跑道體育場形
    const padX = 24;
    const padY = 24;
    const sw = w - padX * 2;
    const sh = h - padY * 2;
    const r = sw / 2;

    const stadiumPath = (inset) => {
      const x = padX + inset;
      const y = padY + inset;
      const cw = sw - inset * 2;
      const ch = sh - inset * 2;
      const cr = Math.max(8, r - inset);
      ctx.beginPath();
      ctx.arc(x + cr, y + cr, cr, Math.PI, 0);
      ctx.lineTo(x + cw, y + ch - cr);
      ctx.arc(x + cr, y + ch - cr, cr, 0, Math.PI);
      ctx.closePath();
    };

    ctx.fillStyle = '#b55240';
    stadiumPath(0);
    ctx.fill();

    // 8 道白色跑道線
    ctx.strokeStyle = 'rgba(255,255,255,0.72)';
    ctx.lineWidth = 2;
    for (let i = 1; i <= 7; i++) {
      stadiumPath(i * 10);
      ctx.stroke();
    }

    // 內圈足球場草皮（交替深淺草皮條紋）
    ctx.save();
    stadiumPath(84);
    ctx.fillStyle = '#5fa34b';
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = '#6ab252';
    for (let y = 100; y < h - 100; y += 44) {
      ctx.fillRect(0, y, w, 22);
    }
    ctx.restore();

    // 足球場邊線、中線與中圈
    ctx.strokeStyle = '#f8f8f2';
    ctx.lineWidth = 3;
    const fx = 128;
    const fy = 190;
    const fw = w - fx * 2;
    const fh = h - fy * 2;
    ctx.strokeRect(fx, fy, fw, fh);
    ctx.beginPath();
    ctx.moveTo(fx, h / 2);
    ctx.lineTo(fx + fw, h / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(w / 2 - 68, fy, 136, 56);
    ctx.strokeRect(w / 2 - 68, fy + fh - 56, 136, 56);
  });
}

function createTennisTex() {
  return canvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#356c54';
    ctx.fillRect(0, 0, w, h);

    // 2x2 共 4 面硬地網球場
    const cols = 2;
    const rows = 2;
    const pad = 28;
    const cw = (w - pad * 3) / cols;
    const ch = (h - pad * 3) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = pad + c * (cw + pad);
        const y = pad + r * (ch + pad);
        ctx.fillStyle = '#2f5a7a';
        ctx.fillRect(x, y, cw, ch);
        ctx.strokeStyle = '#f5f6ee';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, cw, ch);
        ctx.beginPath();
        ctx.moveTo(x, y + ch / 2);
        ctx.lineTo(x + cw, y + ch / 2);
        ctx.moveTo(x + cw * 0.14, y);
        ctx.lineTo(x + cw * 0.14, y + ch);
        ctx.moveTo(x + cw * 0.86, y);
        ctx.lineTo(x + cw * 0.86, y + ch);
        ctx.stroke();
      }
    }
  });
}

function createBaseballTex() {
  return canvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#62a44c';
    ctx.fillRect(0, 0, w, h);

    // 扇形外野邊線與內野紅土菱形
    ctx.fillStyle = '#c78858';
    ctx.beginPath();
    ctx.moveTo(96, h - 96);
    ctx.lineTo(290, h - 96);
    ctx.arc(96, h - 96, 194, 0, -Math.PI / 2, true);
    ctx.closePath();
    ctx.fill();

    // 內野草皮
    ctx.fillStyle = '#5a9c46';
    ctx.save();
    ctx.translate(185, h - 185);
    ctx.rotate(-Math.PI / 4);
    ctx.fillRect(-58, -58, 116, 116);
    ctx.restore();

    // 投手丘與本壘圈
    ctx.fillStyle = '#b97748';
    ctx.beginPath();
    ctx.arc(185, h - 185, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(96, h - 96, 26, 0, Math.PI * 2);
    ctx.fill();

    // 白線
    ctx.strokeStyle = '#f7f7f0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(96, h - 96);
    ctx.lineTo(w - 24, h - 96);
    ctx.moveTo(96, h - 96);
    ctx.lineTo(96, 24);
    ctx.stroke();
  });
}

function createBasketballTex() {
  return canvasTex(512, 320, (ctx, w, h) => {
    ctx.fillStyle = '#2d6d68';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b85c42';
    ctx.fillRect(24, 24, w - 48, h - 48);

    ctx.strokeStyle = '#f7f7f2';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, w - 48, h - 48);
    ctx.beginPath();
    ctx.moveTo(w / 2, 24);
    ctx.lineTo(w / 2, h - 24);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(24, h / 2 - 38, 72, 76);
    ctx.strokeRect(w - 96, h / 2 - 38, 72, 76);
  });
}

function createSignTex(title, subtitle, accent = '#20427a') {
  return canvasTex(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f4efe2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, w, 14);
    ctx.fillRect(0, h - 14, w, 14);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = accent;
    ctx.font = '900 42px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, w / 2, 48);

    ctx.fillStyle = '#4e463e';
    ctx.font = '700 20px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText(subtitle, w / 2, 96);
  });
}

function buildGymnasium(parent) {
  let sumX = 0;
  let sumZ = 0;
  for (const [x, z] of GYM_POLY) {
    sumX += x;
    sumZ += z;
  }
  const cx = sumX / GYM_POLY.length;
  const cz = sumZ / GYM_POLY.length;

  const shape = new THREE.Shape();
  GYM_POLY.forEach(([x, z], idx) => {
    const sx = x - cx;
    const sy = -(z - cz);
    if (idx === 0) shape.moveTo(sx, sy);
    else shape.lineTo(sx, sy);
  });
  shape.closePath();

  const gymH = 14.5;
  const bodyGeom = new THREE.ExtrudeGeometry(shape, { depth: gymH, bevelEnabled: false });
  bodyGeom.rotateX(-Math.PI / 2);
  const bodyMesh = new THREE.Mesh(bodyGeom, toon('#e5dfd2'));
  bodyMesh.position.set(cx, 0, cz);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  parent.add(bodyMesh);
  outline(bodyMesh);

  // 屋頂鋼構弧頂層與「政大體育館」屋頂看板（依主棟旋轉角度 0.436 rad 對齊）
  const roofGroup = new THREE.Group();
  roofGroup.position.set(cx, gymH, cz);
  roofGroup.rotation.y = TRACK_YAW;
  parent.add(roofGroup);

  block(0, 1.1, 0, 44, 2.2, 58, '#4b6982', 0.02, roofGroup);
  block(0, 2.6, 0, 32, 1.3, 48, '#5f7e98', 0.02, roofGroup);
  block(0, 3.8, 12, 16, 2.2, 0.9, '#f4efe2', 0.02, roofGroup);
  const signTex = createSignTex('國立政治大學 體育館', 'NCCU GYMNASIUM', '#20427a');
  plane(15.2, 2.0, basic({ map: signTex }), 0, 3.8, 12.52, 0, 0, roofGroup);
  plane(15.2, 2.0, basic({ map: signTex }), 0, 3.8, 11.48, 0, Math.PI, roofGroup);

  polyC(GYM_POLY);
}

function buildGrandstand(parent) {
  const g = new THREE.Group();
  g.position.set(4025.5, 0, 5992.2);
  g.rotation.y = TRACK_YAW;
  parent.add(g);

  // 階梯看台與頂部播報棚架
  block(0, 0.7, 0, 12.6, 1.4, 15.0, '#d8d2c5', 0.02, g);
  block(1.4, 2.0, 0, 9.6, 1.4, 15.0, '#ccc5b7', 0.02, g);
  block(2.8, 3.4, 0, 6.8, 1.8, 14.8, '#e8e2d5', 0.02, g);
  block(1.8, 5.2, 0, 9.2, 0.5, 15.6, '#395a7a', 0.02, g);

  const standTex = createSignTex('政大綜合運動場', 'NCCU TRACK & FIELD', '#b55240');
  plane(11.0, 1.35, basic({ map: standTex }), -2.85, 5.2, 0, 0, -Math.PI / 2, g);

  polyC(STAND_POLY);
}

function build() {
  const g = new THREE.Group();
  scene.add(g);

  // 400m 跑道與中央足球場 (#331698688)
  const trackGroup = new THREE.Group();
  trackGroup.position.set(TRACK_CENTER[0], 0.03, TRACK_CENTER[1]);
  trackGroup.rotation.y = TRACK_YAW;
  g.add(trackGroup);
  plane(74, 126, basic({ map: createTrackTex() }), 0, 0, 0, -Math.PI / 2, 0, trackGroup);

  // 司令台 (#223360208) 與 體育館 (#194445768)
  buildGrandstand(g);
  buildGymnasium(g);

  // 四維網球場 (#222367235)
  const tennisGroup = new THREE.Group();
  tennisGroup.position.set(4086, 0.03, 6041);
  tennisGroup.rotation.y = TRACK_YAW;
  g.add(tennisGroup);
  plane(48, 56, basic({ map: createTennisTex() }), 0, 0, 0, -Math.PI / 2, 0, tennisGroup);

  // 河堤棒球場 (#223359948)
  const baseballGroup = new THREE.Group();
  baseballGroup.position.set(3806, 0.03, 6152);
  g.add(baseballGroup);
  plane(86, 86, basic({ map: createBaseballTex() }), 0, 0, 0, -Math.PI / 2, 0, baseballGroup);

  // 河堤籃球場群 (#223359979, #223359980, #230992378)
  const bbTex = createBasketballTex();
  for (const [bx, bz, rot] of [
    [3815, 5975, 0],
    [3814, 6014, 0],
    [3949, 6125, TRACK_YAW],
  ]) {
    const bg = new THREE.Group();
    bg.position.set(bx, 0.03, bz);
    bg.rotation.y = rot;
    g.add(bg);
    plane(28, 16, basic({ map: bbTex }), 0, 0, 0, -Math.PI / 2, 0, bg);
  }

  // 環場樹蔭
  for (const [tx, tz, sc] of [
    [4035, 5972, 1.1],
    [4042, 6015, 1.05],
    [3965, 6085, 1.15],
  ]) {
    toonTree(tx, tz, sc);
  }
}

export default defineObject({
  id: 'nccu-track-field',
  name: '國立政治大學操場・體育館',
  category: 'landmark',
  interactive: true,
  position: TRACK_CENTER,
  replacesOsmIds: [194445768, 223360208],
  cameraView: {
    pos: [4055, 22, 6048],
    target: [3976, 3, 6017],
  },
  build,
  interactions: [
    {
      id: 'nccu-track-info',
      label: '查看政大操場・體育館導覽',
      position: [4026, 6008],
      radius: 4.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '國立政治大學｜綜合運動場・體育館園區',
          text:
            '緊鄰景美溪與環山一道的政大運動園區，涵蓋 400 公尺 8 道紅色 PU 田徑場、中央足球場、司令台、政大體育館、四維網球場及河堤棒壘／籃球場，是校隊訓練與師生傍晚慢跑的熱門地標。',
          choices: [
            {
              label: '前往國立政治大學正門（四維道）',
              sub: '返回指南路二段校門與校園中軸',
              badge: '政大',
              badgeColor: '#8d2f2b',
              transitTarget: { x: 4134, z: 5805, zoneId: 'nccu' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4134, 5805, { transitionLabel: '前往｜政治大學正門' });
              },
            },
            {
              label: '前往北政國中・政大實小生活圈',
              sub: '沿指南路三段造訪學區街道',
              badge: '學區',
              badgeColor: '#2f6f4f',
              transitTarget: { x: 4526, z: 6134, zoneId: 'nccu-es' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4526, 6134, { transitionLabel: '前往｜北政國中・政大實小' });
              },
            },
            {
              label: '前往臺北市立動物園站（文湖線）',
              sub: '沿新光路一段／二段前往捷運站與動物園',
              badge: 'BR01',
              badgeColor: '#c48c31',
              transitTarget: { x: 4480.76, z: 4605.34, zoneId: 'taipei-zoo', stationId: 'mrt:taipei-zoo' },
              onSelect: () => {
                closeDialog?.();
                teleport?.(4480.76, 4605.34, { transitionLabel: '前往｜動物園捷運站' });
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
      test: ({ x, z }) => (Math.hypot(x - TRACK_CENTER[0], z - TRACK_CENTER[1]) <= 95 ? '文山區・政大操場・體育館' : null),
    },
  ],
});
