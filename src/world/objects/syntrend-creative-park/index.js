/**
 * 三創生活園區 SYNTREND（市民大道三段 2 號）：
 * 層疊銀灰金屬格柵、藍灰玻璃帷幕、橘藍科技飾條與街角主看板（替換 OSM #139190958）
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { GRAD, basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { defineObject } from '../../registry.js';

const POS = [-394.61, -628.63];
const YAW = -0.264;
const W = 58;
const D = 44;
const H = 37.2;

function createCurtainTex() {
  return canvasTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#3b4a5e';
      ctx.fillRect(0, 0, w, h);

      // 銀灰水平科技格柵帶
      ctx.fillStyle = '#bfc8d1';
      ctx.fillRect(0, 0, w, 40);
      ctx.fillRect(0, 128, w, 38);

      // 垂直帷幕分割與亮藍高光玻璃
      for (let x = 10; x < w; x += 48) {
        ctx.fillStyle = '#6290b5';
        ctx.fillRect(x, 42, 36, 82);
        ctx.fillRect(x, 168, 36, 82);
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.fillRect(x + 4, 46, 10, 74);
        ctx.fillRect(x + 4, 172, 10, 74);
      }

      // 科技橘線飾條
      ctx.fillStyle = '#f27c38';
      ctx.fillRect(0, 38, w, 4);
      ctx.fillRect(0, 164, w, 4);
    },
    [4, 4]
  );
}

function createSyntrendSignTex() {
  return canvasTex(512, 144, (ctx, w, h) => {
    ctx.fillStyle = '#1b2238';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f27c38';
    ctx.fillRect(0, 0, w, 12);
    ctx.fillStyle = '#32b3c2';
    ctx.fillRect(0, h - 12, w, 12);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 46px "M PLUS Rounded 1c", "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SYNTREND 三創生活', w / 2, 58);

    ctx.fillStyle = '#f0c94a';
    ctx.font = '900 20px "Noto Sans TC", sans-serif';
    ctx.fillText('數位科技 ・ 動漫文化 ・ 創客生活園區', w / 2, 106);
  });
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  g.rotation.y = YAW;
  scene.add(g);

  // 街角廣場基座
  flat(W + 6, D + 6, '#cbc7be', 0, 0.02, 0, g);

  // 一至四樓挑高商業裙樓
  const podiumH = 12.4;
  block(0, podiumH / 2, 0, W, podiumH, D, '#c4ccd4', 0.05, g);
  block(0, podiumH - 0.4, 0, W + 0.5, 0.7, D + 0.5, '#f27c38', 0.025, g);

  // 五至十二樓玻璃帷幕與科技格柵主體
  const towerH = H - podiumH;
  const curtainMat = new THREE.MeshToonMaterial({
    map: createCurtainTex(),
    gradientMap: GRAD,
  });
  const towerMesh = new THREE.Mesh(new THREE.BoxGeometry(W - 4, towerH, D - 4), curtainMat);
  towerMesh.position.set(0, podiumH + towerH / 2, 0);
  towerMesh.castShadow = true;
  towerMesh.receiveShadow = true;
  outline(towerMesh, 0.055);
  g.add(towerMesh);

  // 屋頂機電冠層與藍橘裝飾帶
  block(0, H + 0.9, 0, W - 8, 1.8, D - 8, '#9aa4b0', 0.04, g);
  block(0, H + 2.0, 0, 26, 0.6, 12, '#32b3c2', 0.02, g);

  // 東南與西北雙向主看板
  const signMat = basic({ map: createSyntrendSignTex() });
  plane(14.5, 4.1, signMat, 0, 9.2, D / 2 + 0.15, 0, 0, g);
  plane(14.5, 4.1, signMat, W / 2 + 0.15, 9.2, 0, 0, Math.PI / 2, g);

  // 旋轉碰撞多邊形
  const cosY = Math.cos(YAW);
  const sinY = Math.sin(YAW);
  const hw = W / 2 + 0.4;
  const hd = D / 2 + 0.4;
  const pts = [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
  ].map(([lx, lz]) => [
    POS[0] + lx * cosY + lz * sinY,
    POS[1] - lx * sinY + lz * cosY,
  ]);
  const xs = pts.map((p) => p[0]);
  const zs = pts.map((p) => p[1]);
  polyC(pts, [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]);
}

export default defineObject({
  id: 'syntrend-creative-park',
  name: '三創生活園區 SYNTREND',
  category: 'landmark',
  interactive: true,
  position: POS,
  replacesOsmIds: [139190958],
  cameraView: {
    pos: [-345, 32, -552],
    target: [POS[0], 16, POS[1]],
  },
  build,
  interactions: [
    {
      id: 'syntrend-info',
      label: '查看三創生活園區介紹',
      position: [-366, -610],
      radius: 5.5,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: '三創生活園區 SYNTREND',
          text: '位於市民大道三段與新生北路交會處（緊鄰光華數位新天地與臺北科技大學），匯聚 3C 旗艦體驗、電競動漫、黑膠音樂與親子文創空間，是臺北著名的科技潮流地標！',
        });
      },
    },
  ],
  zones: [
    {
      priority: 72,
      test: ({ x, z }) => (Math.hypot(x - POS[0], z - POS[1]) <= 40 ? '三創生活園區・光華商圈' : null),
    },
  ],
});
