/**
 * 國立臺北科技大學・紅樓（1926 年建，臺北市市定古蹟）：
 * 紅磚砌體、白色石材水平腰帶（倫巴底裝飾帶）、凸出壁柱、木格窗與深灰瓦四坡屋頂（替換 OSM #244010238）
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { GRAD, basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { defineObject } from '../../registry.js';

const POS = [-52.88, -402.31];
const YAW = 0.01;
const W = 13.6;
const D = 8.6;

function createRedBrickFacadeTex() {
  return canvasTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#b95443';
      ctx.fillRect(0, 0, w, h);

      // 水平磚縫與交錯深淺紅磚
      ctx.fillStyle = 'rgba(235, 224, 206, 0.25)';
      for (let y = 0; y < h; y += 16) {
        ctx.fillRect(0, y, w, 2);
      }
      ctx.fillStyle = '#9f4234';
      ctx.fillRect(16, 18, 28, 12);
      ctx.fillRect(150, 50, 32, 12);
      ctx.fillRect(72, 146, 30, 12);
      ctx.fillRect(200, 194, 28, 12);

      // 白色石材水平腰帶與倫巴底裝飾帶
      ctx.fillStyle = '#ece6d8';
      ctx.fillRect(0, 118, w, 12);
      ctx.fillRect(0, 228, w, 12);
      ctx.fillStyle = '#d3cbb8';
      for (let x = 8; x < w; x += 24) {
        ctx.fillRect(x, 240, 12, 8);
      }

      // 兩層細長木框窗格＋窗下通風口
      for (const wx of [34, 108, 182]) {
        for (const wy of [26, 146]) {
          ctx.fillStyle = '#ece6d8';
          ctx.fillRect(wx - 4, wy - 6, 46, 8);
          ctx.fillStyle = '#5c4636';
          ctx.fillRect(wx, wy, 38, 66);
          ctx.fillStyle = '#6f8fa6';
          ctx.fillRect(wx + 4, wy + 4, 13, 56);
          ctx.fillRect(wx + 21, wy + 4, 13, 56);
          ctx.fillStyle = '#ece6d8';
          ctx.fillRect(wx - 2, wy + 66, 42, 6);
          // 窗下鐵藝通風孔
          ctx.fillStyle = '#3f3a36';
          ctx.fillRect(wx + 11, wy + 76, 16, 8);
        }
      }
    },
    [2, 1]
  );
}

function createPlaqueTex() {
  return canvasTex(384, 104, (ctx, w, h) => {
    ctx.fillStyle = '#3b2c20';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c69b3c';
    ctx.lineWidth = 5;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = '#fffaef';
    ctx.font = '900 34px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('紅樓・市定古蹟', w / 2, 40);
    ctx.fillStyle = '#f0c94a';
    ctx.font = '900 18px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('TAIPEI INDUSTRIAL INSTITUTE (1926)', w / 2, 78);
  });
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  g.rotation.y = YAW;
  scene.add(g);

  // 石材台基與入口階梯
  flat(W + 3.2, D + 3.6, '#d6cfc2', 0, 0.02, 0.4, g);
  block(0, 0.25, 0, W + 0.5, 0.5, D + 0.5, '#b9b8b2', 0.03, g);
  block(0, 0.14, D / 2 + 1.0, 4.4, 0.28, 1.5, '#c4bfb4', 0.02, g);

  // 二層紅磚主量體（帶磚紋與腰帶貼圖）
  const wallH = 6.4;
  const brickMat = new THREE.MeshToonMaterial({
    map: createRedBrickFacadeTex(),
    gradientMap: GRAD,
  });
  const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(W, wallH, D), brickMat);
  bodyMesh.position.set(0, 0.5 + wallH / 2, 0);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  outline(bodyMesh, 0.045);
  g.add(bodyMesh);

  // 外牆凸出紅磚壁柱（表現立面垂直節奏）
  for (const px of [-W / 2 + 0.25, -2.3, 2.3, W / 2 - 0.25]) {
    block(px, 0.5 + wallH / 2, D / 2 + 0.08, 0.52, wallH, 0.22, '#a84738', 0.02, g);
    block(px, 0.5 + wallH / 2, -D / 2 - 0.08, 0.52, wallH, 0.22, '#a84738', 0.02, g);
  }
  // 屋簷石材線腳
  block(0, 0.5 + wallH + 0.14, 0, W + 0.65, 0.28, D + 0.65, '#ece6d8', 0.025, g);

  // 四坡深灰文化瓦廡殿屋頂＋屋脊裝飾
  const roofGeo = new THREE.ConeGeometry(Math.hypot(W, D) * 0.54, 2.5, 4);
  roofGeo.rotateY(Math.PI / 4);
  const roof = new THREE.Mesh(roofGeo, toon('#4e5463'));
  roof.position.set(0, 0.5 + wallH + 0.28 + 1.25, 0);
  roof.scale.set(W / Math.max(W, D), 1, D / Math.max(W, D));
  roof.castShadow = true;
  outline(roof, 0.04);
  g.add(roof);
  block(0, 0.5 + wallH + 2.65, 0, 5.2, 0.24, 0.34, '#3f3a36', 0.015, g);

  // 南向正門入口門廊與拱門意象
  block(0, 1.85, D / 2 + 0.75, 3.8, 2.7, 1.4, '#b95443', 0.03, g);
  block(0, 3.3, D / 2 + 0.8, 4.3, 0.3, 1.7, '#ece6d8', 0.025, g);
  block(0, 1.55, D / 2 + 1.46, 1.9, 2.1, 0.14, '#5c4636', 0.015, g);
  plane(3.2, 0.86, basic({ map: createPlaqueTex() }), 0, 2.82, D / 2 + 1.54, 0, 0, g);

  // 水平碰撞盒
  const hw = W / 2 + 0.35;
  const hd = D / 2 + 0.9;
  const pts = [
    [POS[0] - hw, POS[1] - hd],
    [POS[0] + hw, POS[1] - hd],
    [POS[0] + hw, POS[1] + hd],
    [POS[0] - hw, POS[1] + hd],
  ];
  polyC(pts, [POS[0] - hw, POS[0] + hw, POS[1] - hd, POS[1] + hd]);
}

export default defineObject({
  id: 'ntut-red-house',
  name: '北科大紅樓',
  category: 'landmark',
  interactive: true,
  position: POS,
  replacesOsmIds: [244010238],
  cameraView: {
    pos: [-40, 8.5, -384],
    target: [POS[0], 4.0, POS[1]],
  },
  build,
  interactions: [
    {
      id: 'red-house-info',
      label: '查看紅樓古蹟導覽',
      position: [POS[0], POS[1] + D / 2 + 2.6],
      radius: 3.0,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: '北科大紅樓（臺北市市定古蹟）',
          text: '建於 1926 年（大正 15 年），原為臺北工業學校圖書室，由建築、土木、機械、電氣四科師生協力設計施工。外觀為典雅二層紅磚砌體搭配白色水平倫巴底裝飾帶與校徽鐵藝通風孔，現為校史館與思賢樓！',
        });
      },
    },
  ],
  zones: [
    {
      priority: 72,
      test: ({ x, z }) => (Math.hypot(x - POS[0], z - POS[1]) <= 14 ? '臺北科技大學・紅樓古蹟' : null),
    },
  ],
});
