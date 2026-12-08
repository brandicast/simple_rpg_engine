/**
 * 臺北市立動物園大門入口廣場：石材迎賓門樓、《重返伊甸園》動物磁磚壁畫、售票亭、大貓熊與長頸鹿迎賓雕塑
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { boxC } from '../../../core/collision.js';
import { basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const POS = [4636, 4552];
const YAW = Math.PI; // 正門面朝 -z（新光路二段／捷運動物園站方向）

function createMainSignTex() {
  return canvasTex(768, 160, (ctx, w, h) => {
    ctx.fillStyle = '#4f6d54';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ece6d8';
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, w - 12, h - 12);

    // 左側幾何熊貓剪影徽章
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(82, h / 2, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#232a4d';
    ctx.beginPath();
    ctx.arc(54, 44, 15, 0, Math.PI * 2);
    ctx.arc(110, 44, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(66, 74, 11, 13, 0.2, 0, Math.PI * 2);
    ctx.ellipse(98, 74, 11, 13, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(82, 95, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fffaef';
    ctx.font = '900 54px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('臺北市立動物園', 152, 62);

    ctx.fillStyle = '#ffd166';
    ctx.font = '900 30px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('TAIPEI ZOO  ・  SINCE 1914', 154, 116);
  });
}

function createMosaicMuralTex(titleTag = '《重返伊甸園》') {
  return canvasTex(512, 224, (ctx, w, h) => {
    // 大地色與森林綠磁磚拼接背景
    const cols = ['#7eb670', '#a9d08e', '#76b5c5', '#f3c669', '#df8c6c'];
    const cw = w / 8;
    const ch = h / 4;
    for (let gx = 0; gx < 8; gx++) {
      for (let gy = 0; gy < 4; gy++) {
        ctx.fillStyle = cols[(gx * 3 + gy * 2) % cols.length];
        ctx.fillRect(gx * cw, gy * ch, cw, ch);
      }
    }
    ctx.fillStyle = 'rgba(255, 250, 239, 0.28)';
    ctx.fillRect(0, 0, w, h);

    // 幾何大貓熊
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(118, 128, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#232a4d';
    ctx.beginPath();
    ctx.arc(92, 94, 14, 0, Math.PI * 2);
    ctx.arc(144, 94, 14, 0, Math.PI * 2);
    ctx.arc(105, 124, 9, 0, Math.PI * 2);
    ctx.arc(131, 124, 9, 0, Math.PI * 2);
    ctx.fill();

    // 幾何長頸鹿剪影
    ctx.fillStyle = '#f5c142';
    ctx.fillRect(236, 62, 24, 118);
    ctx.fillRect(236, 46, 46, 22);
    ctx.fillStyle = '#8c5024';
    ctx.fillRect(242, 78, 12, 12);
    ctx.fillRect(240, 108, 14, 14);
    ctx.fillRect(244, 140, 12, 12);

    // 幾何亞洲象與企鵝剪影
    ctx.fillStyle = '#6c7a89';
    ctx.fillRect(324, 102, 74, 58);
    ctx.fillRect(392, 116, 16, 48);
    ctx.fillStyle = '#232a4d';
    ctx.fillRect(436, 108, 32, 62);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(444, 120, 16, 42);

    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#232a4d';
    ctx.font = '900 18px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(titleTag, w - 16, 28);
  });
}

function createPlazaTileTex() {
  return canvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#e6decb';
    ctx.fillRect(0, 0, w, h);
    const rings = [
      [230, '#d8c9ae'],
      [182, '#c8b28d'],
      [136, '#7eb670'],
      [96, '#f4e8cd'],
      [48, '#cf856b'],
    ];
    for (const [r, c] of rings) {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 182, 0, Math.PI * 2);
    ctx.arc(w / 2, h / 2, 96, 0, Math.PI * 2);
    ctx.stroke();
  });
}

function buildPandaStatue(x, z, parent) {
  const p = new THREE.Group();
  p.position.set(x, 0, z);
  parent.add(p);
  block(0, 0.22, 0, 1.8, 0.44, 1.8, '#c9bea9', 0.02, p);
  block(0, 0.9, 0, 1.05, 1.05, 0.9, '#f8f7f2', 0.02, p);
  block(0, 1.62, 0.05, 0.88, 0.78, 0.82, '#f8f7f2', 0.02, p);
  block(-0.34, 2.04, 0.02, 0.26, 0.26, 0.22, '#232a4d', 0.01, p);
  block(0.34, 2.04, 0.02, 0.26, 0.26, 0.22, '#232a4d', 0.01, p);
  block(-0.2, 1.66, 0.46, 0.18, 0.22, 0.06, '#232a4d', 0, p);
  block(0.2, 1.66, 0.46, 0.18, 0.22, 0.06, '#232a4d', 0, p);
  block(-0.46, 0.85, 0.26, 0.26, 0.56, 0.34, '#232a4d', 0.01, p);
  block(0.46, 0.85, 0.26, 0.26, 0.56, 0.34, '#232a4d', 0.01, p);
  // 手捧綠竹
  block(0.34, 1.08, 0.44, 0.1, 0.95, 0.1, '#4fa85a', 0.01, p);
}

function buildGiraffeStatue(x, z, parent) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  parent.add(g);
  block(0, 0.22, 0, 1.7, 0.44, 1.7, '#c9bea9', 0.02, g);
  block(0, 1.4, 0, 0.75, 0.82, 1.15, '#f5c142', 0.02, g);
  for (const [lx, lz] of [
    [-0.24, -0.35],
    [0.24, -0.35],
    [-0.24, 0.35],
    [0.24, 0.35],
  ]) {
    block(lx, 0.78, lz, 0.18, 0.76, 0.18, '#e3ae32', 0.01, g);
  }
  block(0, 2.7, 0.35, 0.34, 1.95, 0.36, '#f5c142', 0.02, g);
  block(0, 3.72, 0.54, 0.42, 0.36, 0.68, '#f5c142', 0.02, g);
  block(-0.1, 4.02, 0.42, 0.08, 0.24, 0.08, '#8c5024', 0, g);
  block(0.1, 4.02, 0.42, 0.08, 0.24, 0.08, '#8c5024', 0, g);
  // 斑點裝飾
  block(0.22, 2.55, 0.35, 0.06, 0.28, 0.22, '#9c5b28', 0, g);
  block(-0.22, 3.05, 0.35, 0.06, 0.24, 0.2, '#9c5b28', 0, g);
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  g.rotation.y = YAW;
  scene.add(g);

  // 入口《渾然天成》石磚幾何廣場地坪
  flat(26, 22, '#dcd2bd', 0, 0.015, 2.5, g);
  const plazaMat = basic({ map: createPlazaTileTex() });
  plane(13.5, 13.5, plazaMat, 0, 0.028, 7.2, -Math.PI / 2, 0, g);

  // 石材迎賓大門樓柱列（中央入口通道＋左右壁畫翼牆）
  for (const px of [-8.2, -4.6, 4.6, 8.2]) {
    block(px, 2.8, 0, 1.35, 5.6, 1.5, '#dfd5c3', 0.03, g);
    block(px, 0.45, 0, 1.55, 0.9, 1.72, '#a99f8e', 0.02, g);
  }

  // 上方雙層寬幅門樓屋頂＋園區綠飾帶
  block(0, 5.85, 0, 19.2, 1.45, 2.5, '#e8dfd0', 0.03, g);
  block(0, 6.72, 0, 20.6, 0.42, 3.3, '#5a7f61', 0.03, g);
  block(0, 7.05, 0, 14.5, 0.32, 2.7, '#cf856b', 0.02, g);

  // 中央主門牌：臺北市立動物園 TAIPEI ZOO
  const mainSignMat = basic({ map: createMainSignTex() });
  plane(11.4, 2.38, mainSignMat, 0, 5.85, 1.3, 0, 0, g);
  plane(11.4, 2.38, mainSignMat, 0, 5.85, -1.3, 0, Math.PI, g);

  // 左右翼《重返伊甸園》彩色動物磁磚壁畫牆
  const muralMat = basic({ map: createMosaicMuralTex('《重返伊甸園》') });
  for (const side of [-1, 1]) {
    const wx = side * 6.4;
    block(wx, 2.35, -0.1, 2.9, 4.7, 0.85, '#cbbba0', 0.02, g);
    plane(2.6, 1.35, muralMat, wx, 2.75, 0.38, 0, 0, g);
  }

  // 左右對稱售票亭（TICKETS）與入園閘門欄杆
  for (const side of [-1, 1]) {
    const tx = side * 6.6;
    block(tx, 1.55, 3.6, 2.8, 3.1, 2.6, '#ece4d3', 0.025, g);
    block(tx, 3.25, 3.6, 3.3, 0.32, 3.1, '#5a7f61', 0.02, g);
    const glass = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 1.25, 0.14),
      toon('#8ad0eb', { transparent: true, opacity: 0.72 })
    );
    glass.position.set(tx, 1.95, 4.92);
    outline(glass, 0.015);
    g.add(glass);
  }
  for (const gx of [-2.8, -1.4, 0, 1.4, 2.8]) {
    block(gx, 0.55, 0.5, 0.24, 1.1, 1.35, '#8a929e', 0.015, g);
  }

  // 廣場前大貓熊 & 長頸鹿迎賓雕塑＋園區大樹
  buildPandaStatue(-5.2, 8.2, g);
  buildGiraffeStatue(5.2, 8.2, g);
  toonTree(-11.2, 7.0, 1.15, g);
  toonTree(11.2, 7.0, 1.15, g);

  // 碰撞（保留中央入園動線開口，阻擋兩側柱體與售票亭）
  boxC(POS[0] - 9.2, POS[0] - 4.1, POS[1] - 5.1, POS[1] + 1.0, { maxY: 6.8 });
  boxC(POS[0] + 4.1, POS[0] + 9.2, POS[1] - 5.1, POS[1] + 1.0, { maxY: 6.8 });
}

export default defineObject({
  id: 'taipei-zoo-gate',
  name: '臺北市立動物園大門',
  category: 'landmark',
  interactive: true,
  position: POS,
  replacesOsmIds: [877544177],
  cameraView: {
    pos: [4636, 10.5, 4524],
    target: [4636, 3.4, 4552],
  },
  build,
  interactions: [
    {
      id: 'zoo-guide',
      label: '臺北市立動物園入口導覽',
      position: [4636, 4541],
      radius: 6.2,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '臺北市立動物園｜大門入口廣場',
          text:
            '創立於 1914 年、台灣面積最大的公立動物園！\n' +
            '大門前方為《渾然天成》同心圓廣場與可愛的大貓熊、長頸鹿迎賓雕塑；門樓兩側鑲嵌著《重返伊甸園》彩色動物磁磚壁畫。\n\n' +
            '往東進入園區可造訪大貓熊館、無尾熊館、昆蟲館與教育中心；往西南步行或搭車可轉乘「貓空纜車」！',
          choices: [
            {
              label: '前往貓空纜車動物園站',
              sub: '步行約 550 公尺｜搭「貓纜之眼」水晶車廂眺望山景',
              badge: '纜車',
              badgeColor: '#2fc4ae',
              transitTarget: { x: 4146, z: 4824, zoneId: 'taipei-zoo' },
              onSelect: () => {
                closeDialog();
                teleport(4146, 4824, { transitionLabel: '前往｜貓空纜車動物園站' });
              },
            },
            {
              label: '前往捷運動物園站（BR01）',
              sub: '搭台北捷運前往台北車站、政治大學或大安區',
              badge: 'BR01',
              badgeColor: '#c48c31',
              transitTarget: { x: 4534.1, z: 4570.4, zoneId: 'taipei-zoo', stationId: 'mrt:taipei-zoo' },
              onSelect: () => {
                closeDialog();
                teleport(4534.1, 4570.4, { transitionLabel: '前往｜捷運動物園站' });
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
      test: ({ x, z }) =>
        Math.hypot(x - POS[0], z - POS[1]) <= 18 ? '臺北市立動物園・大門廣場' : null,
    },
  ],
});
