/**
 * 建國啤酒廠・釀造大樓（1919 年原高砂麥酒株式會社）：
 * 紅磚與暖黃灰泥工業遺產立面、雙坡採光天窗屋頂、高聳紅磚煙囪與銅銀釀造圓槽（替換 OSM #1208976186）
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { polyC } from '../../../core/collision.js';
import { GRAD, basic, block, canvasTex, outline, plane, toon } from '../../../render/kit.js';
import { defineObject } from '../../registry.js';

const POS = [37.0, -760.4];
const YAW = 0.183;
const W = 21.5;
const D = 20.5;
const H = 9.4;

function createBreweryWallTex() {
  return canvasTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#e6d8bd';
      ctx.fillRect(0, 0, w, h);

      // 紅磚工業基座
      ctx.fillStyle = '#b45a46';
      ctx.fillRect(0, h - 64, w, 64);
      ctx.fillStyle = 'rgba(245, 232, 210, 0.22)';
      for (let y = h - 64; y < h; y += 12) {
        ctx.fillRect(0, y, w, 2);
      }

      // 工業拱頂與格子高窗
      for (const wx of [24, 96, 168]) {
        ctx.fillStyle = '#b45a46';
        ctx.fillRect(wx - 4, 34, 62, 128);
        ctx.fillStyle = '#4e6d85';
        ctx.fillRect(wx + 2, 42, 50, 114);
        ctx.fillStyle = '#d9cfb8';
        ctx.fillRect(wx + 25, 42, 4, 114);
        ctx.fillRect(wx + 2, 80, 50, 4);
        ctx.fillRect(wx + 2, 118, 50, 4);
      }
    },
    [2, 1]
  );
}

function createBrewerySignTex() {
  return canvasTex(480, 120, (ctx, w, h) => {
    ctx.fillStyle = '#2f5a44';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#f0c94a';
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#fffaf0';
    ctx.font = '900 38px "Noto Serif TC", "Noto Sans TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('建國啤酒廠・釀造大樓', w / 2, 44);
    ctx.fillStyle = '#f0c94a';
    ctx.font = '900 20px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('TAIPEI BREWERY ・ SINCE 1919', w / 2, 88);
  });
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  g.rotation.y = YAW;
  scene.add(g);

  // 主廠房量體
  const wallMat = new THREE.MeshToonMaterial({
    map: createBreweryWallTex(),
    gradientMap: GRAD,
  });
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), wallMat);
  mainBody.position.set(0, H / 2, 0);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  outline(mainBody, 0.05);
  g.add(mainBody);

  // 雙坡工業屋頂＋中央採光天窗帶
  block(0, H + 0.55, 0, W + 0.8, 1.1, D + 0.8, '#8d5345', 0.04, g);
  block(0, H + 1.85, 0, W - 3.5, 1.5, 5.2, '#b9b8b2', 0.03, g);
  block(0, H + 2.75, 0, W - 3.0, 0.35, 5.8, '#5c6670', 0.025, g);

  // 兩座銅／不鏽鋼發酵釀造圓槽（南側立面旁）
  for (const tx of [-5.2, -1.6]) {
    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(1.45, 1.45, 6.2, 14),
      toon('#c77b4b')
    );
    tank.position.set(tx, 3.6, D / 2 + 1.3);
    tank.castShadow = true;
    outline(tank, 0.03);
    g.add(tank);

    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(1.5, 1.1, 14),
      toon('#b6bcc4')
    );
    cap.position.set(tx, 7.25, D / 2 + 1.3);
    outline(cap, 0.02);
    g.add(cap);
  }

  // 高聳紅磚煙囪（工業園區遠景指標）
  const chimney = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 1.35, 21.0, 12),
    toon('#a84d3b')
  );
  chimney.position.set(7.6, 10.5, -6.5);
  chimney.castShadow = true;
  outline(chimney, 0.035);
  g.add(chimney);
  block(7.6, 20.6, -6.5, 2.0, 0.55, 2.0, '#3f3a36', 0.02, g);

  // 復古廠區看板
  plane(6.8, 1.7, basic({ map: createBrewerySignTex() }), 4.5, 4.8, D / 2 + 0.12, 0, 0, g);
  plane(6.8, 1.7, basic({ map: createBrewerySignTex() }), 0, 4.8, -D / 2 - 0.12, 0, Math.PI, g);

  // 旋轉後水平碰撞多邊形
  const cosY = Math.cos(YAW);
  const sinY = Math.sin(YAW);
  const hw = W / 2 + 0.4;
  const hd = D / 2 + 2.4;
  const pts = [
    [-hw, -D / 2 - 0.4],
    [hw, -D / 2 - 0.4],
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
  id: 'jianguo-brewery',
  name: '建國啤酒廠・釀造大樓',
  category: 'landmark',
  interactive: true,
  position: POS,
  replacesOsmIds: [1208976186],
  cameraView: {
    pos: [12, 16, -730],
    target: [POS[0], 6.5, POS[1]],
  },
  build,
  interactions: [
    {
      id: 'brewery-info',
      label: '查看建國啤酒廠歷史導覽',
      position: [39, -745],
      radius: 4.5,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: '建國啤酒廠（原高砂麥酒株式會社）',
          text: '創立於 1919 年，位於長安東路以南、建國北路以西與八德路二段之間，為臺灣歷史最悠久的啤酒釀造工場，保留紅磚釀造大樓、糖化室與銅製糖化釜等珍貴工業文化遺產！',
        });
      },
    },
  ],
  zones: [
    {
      priority: 72,
      test: ({ x, z }) => (Math.hypot(x - POS[0], z - POS[1]) <= 26 ? '建國啤酒廠園區' : null),
    },
  ],
});
