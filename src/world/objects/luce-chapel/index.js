/**
 * 東海大學・路思義教堂（Luce Memorial Chapel）與校園計程車招呼站
 * 貝聿銘與陳其寬設計：四片金黃琉璃菱形磚雙曲拋物面薄殼、十字天窗採光肋、青銅十字架與文理大道草坪
 */
import * as THREE from 'three';
import { scene } from '../../../core/engine.js';
import { boxC, circC } from '../../../core/collision.js';
import { GRAD, OUT, basic, block, canvasTex, flat, outline, plane, toon } from '../../../render/kit.js';
import { toonTree } from '../../building-kit.js';
import { defineObject } from '../../registry.js';

const POS = [-4545.2, 8462.8];
const CHAPEL_HEIGHT = 19.0;

/**
 * 繪製路思義教堂標誌性金黃琉璃菱形磚貼圖
 */
function createDiamondTileTex() {
  const tex = canvasTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#d9a036';
      ctx.fillRect(0, 0, w, h);

      const cols = 4;
      const rows = 4;
      const cw = w / cols;
      const ch = h / rows;
      const shades = ['#e8b84a', '#d9a036', '#eec359', '#d2972f'];

      for (let r = -1; r <= rows; r++) {
        for (let c = -1; c <= cols; c++) {
          const cx = (c + 0.5) * cw;
          const cy = (r + 0.5) * ch;
          ctx.fillStyle = shades[(Math.abs(r * 3 + c * 5)) % shades.length];
          ctx.beginPath();
          ctx.moveTo(cx, cy - ch * 0.5);
          ctx.lineTo(cx + cw * 0.5, cy);
          ctx.lineTo(cx, cy + ch * 0.5);
          ctx.lineTo(cx - cw * 0.5, cy);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#b47b20';
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      }
    },
    [5, 9]
  );
  return tex;
}

/**
 * 繪製「東海大學・路思義教堂 LUCE MEMORIAL CHAPEL」紀念碑牌貼圖
 */
function createMonumentSignTex() {
  return canvasTex(640, 224, (ctx, w, h) => {
    ctx.fillStyle = '#efe9dc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d9a036';
    ctx.fillRect(0, 0, w, 16);
    ctx.fillRect(0, h - 16, w, 16);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 44px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('東海大學・路思義教堂', w / 2, 86);

    ctx.fillStyle = '#8b6331';
    ctx.font = '900 28px "M PLUS Rounded 1c", sans-serif';
    ctx.fillText('LUCE MEMORIAL CHAPEL', w / 2, 148);
  });
}

/**
 * 繪製計程車招呼站站牌貼圖
 */
function createTaxiStopSignTex() {
  return canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#232a4d';
    ctx.fillRect(0, 0, w, 78);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#ffd000';
    ctx.font = '900 48px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAXI', w / 2, 42);

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 32px "Noto Sans TC", sans-serif';
    ctx.fillText('計程車招呼站', w / 2, 134);
    ctx.font = '700 22px "Noto Sans TC", sans-serif';
    ctx.fillText('東海大學・路思義教堂', w / 2, 194);
  });
}

/**
 * 繪製計程車車門黑黃棋盤格紋與「TAXI」字樣貼圖
 */
function createTaxiDoorTex() {
  return canvasTex(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 0, w, h);

    // 經典台灣計程車黑白／黑黃棋盤格腰線
    const sq = 16;
    for (let x = 0; x < w; x += sq) {
      for (let row = 0; row < 2; row++) {
        ctx.fillStyle = ((x / sq + row) % 2 === 0) ? '#232a4d' : '#fff7d6';
        ctx.fillRect(x, 76 + row * sq, sq, sq);
      }
    }

    ctx.fillStyle = '#232a4d';
    ctx.font = '900 38px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAXI', w / 2, 40);
  });
}

/**
 * 繪製計程車車頂燈箱貼圖
 */
function createTaxiRoofBoxTex() {
  return canvasTex(192, 96, (ctx, w, h) => {
    ctx.fillStyle = '#fff5b8';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#232a4d';
    ctx.font = '900 48px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAXI', w / 2, h / 2 + 2);
  });
}

/**
 * 依平滑頂點法線產生零反轉的 BackSide 外框網格（供內凹雙曲薄殼使用）
 */
function createNormalOutlineMesh(geometry, thickness) {
  const posAttr = geometry.getAttribute('position');
  const normAttr = geometry.getAttribute('normal');
  const smooth = new Map();
  const keyOf = (i) =>
    `${Math.round(posAttr.getX(i) * 1000)},${Math.round(posAttr.getY(i) * 1000)},${Math.round(posAttr.getZ(i) * 1000)}`;

  for (let i = 0; i < posAttr.count; i++) {
    const k = keyOf(i);
    let acc = smooth.get(k);
    if (!acc) {
      acc = new THREE.Vector3();
      smooth.set(k, acc);
    }
    acc.x += normAttr.getX(i);
    acc.y += normAttr.getY(i);
    acc.z += normAttr.getZ(i);
  }
  for (const v of smooth.values()) {
    if (v.lengthSq() > 1e-8) v.normalize();
  }

  const outGeo = geometry.clone();
  const outPos = outGeo.getAttribute('position');
  for (let i = 0; i < outPos.count; i++) {
    const n = smooth.get(keyOf(i));
    outPos.setXYZ(
      i,
      outPos.getX(i) + n.x * thickness,
      outPos.getY(i) + n.y * thickness,
      outPos.getZ(i) + n.z * thickness
    );
  }
  outPos.needsUpdate = true;

  const outMesh = new THREE.Mesh(outGeo, OUT);
  outMesh.castShadow = false;
  outMesh.receiveShadow = false;
  return outMesh;
}

/**
 * 建立單片象限雙曲拋物面薄殼（sx, sz ∈ {-1, +1}）
 * 底部寬展、隨高度呈雙曲線向中心頂脊優雅收束
 */
function buildShellGeometry(sx, sz) {
  const uSteps = 10;
  const vSteps = 12;

  function samplePoint(u, v, isInner) {
    const ang = u * (Math.PI / 2);
    const tap = Math.pow(1 - v, 1.38);

    // 底部前後門廊／側窗縫隙較寬，往上收斂成細長採光天窗肋
    const gapX = 0.92 - 0.64 * v;
    const gapZ = 0.78 - 0.52 * v;
    const maxX = 0.34 + 6.56 * tap;
    const maxZ = 0.42 + 6.78 * tap;

    const px = gapX + (maxX - gapX) * Math.pow(Math.sin(ang), 0.88);
    const pz = gapZ + (maxZ - gapZ) * Math.pow(Math.cos(ang), 0.88);
    const y = v * CHAPEL_HEIGHT;

    if (!isInner) {
      return [sx * px, y, sz * pz];
    }

    // 薄殼厚度從底部 0.58m 漸縮至頂部 0.34m，向中心內縮
    const thick = 0.58 - 0.24 * v;
    const len = Math.hypot(px, pz) || 1;
    const inX = Math.max(gapX * 0.86, px - (px / len) * thick);
    const inZ = Math.max(gapZ * 0.86, pz - (pz / len) * thick);
    return [sx * inX, y, sz * inZ];
  }

  const positions = [];
  const uvs = [];

  function pushTri(a, b, c, uva, uvb, uvc) {
    // 依象限符號鏡像時維持朝外繞序（sx * sz < 0 時反轉繞序）
    if (sx * sz < 0) {
      positions.push(...a, ...c, ...b);
      uvs.push(...uva, ...uvc, ...uvb);
    } else {
      positions.push(...a, ...b, ...c);
      uvs.push(...uva, ...uvb, ...uvc);
    }
  }

  function pushQuad(p00, p10, p11, p01, uv00, uv10, uv11, uv01) {
    pushTri(p00, p10, p11, uv00, uv10, uv11);
    pushTri(p00, p11, p01, uv00, uv11, uv01);
  }

  // 外牆面與內牆面
  for (let iv = 0; iv < vSteps; iv++) {
    const v0 = iv / vSteps;
    const v1 = (iv + 1) / vSteps;
    for (let iu = 0; iu < uSteps; iu++) {
      const u0 = iu / uSteps;
      const u1 = (iu + 1) / uSteps;

      const o00 = samplePoint(u0, v0, false);
      const o10 = samplePoint(u1, v0, false);
      const o11 = samplePoint(u1, v1, false);
      const o01 = samplePoint(u0, v1, false);
      pushQuad(o00, o10, o11, o01, [u0, v0], [u1, v0], [u1, v1], [u0, v1]);

      const i00 = samplePoint(u0, v0, true);
      const i10 = samplePoint(u1, v0, true);
      const i11 = samplePoint(u1, v1, true);
      const i01 = samplePoint(u0, v1, true);
      pushQuad(i00, i01, i11, i10, [u0, v0], [u0, v1], [u1, v1], [u1, v0]);
    }
  }

  // 底部與頂端封蓋
  for (let iu = 0; iu < uSteps; iu++) {
    const u0 = iu / uSteps;
    const u1 = (iu + 1) / uSteps;
    pushQuad(
      samplePoint(u0, 0, true),
      samplePoint(u1, 0, true),
      samplePoint(u1, 0, false),
      samplePoint(u0, 0, false),
      [u0, 0],
      [u1, 0],
      [u1, 0.05],
      [u0, 0.05]
    );
    pushQuad(
      samplePoint(u0, 1, false),
      samplePoint(u1, 1, false),
      samplePoint(u1, 1, true),
      samplePoint(u0, 1, true),
      [u0, 0.95],
      [u1, 0.95],
      [u1, 1],
      [u0, 1]
    );
  }

  // 兩側天窗邊緣封蓋（u = 0 與 u = 1）
  for (let iv = 0; iv < vSteps; iv++) {
    const v0 = iv / vSteps;
    const v1 = (iv + 1) / vSteps;
    pushQuad(
      samplePoint(0, v0, true),
      samplePoint(0, v0, false),
      samplePoint(0, v1, false),
      samplePoint(0, v1, true),
      [0, v0],
      [0.05, v0],
      [0.05, v1],
      [0, v1]
    );
    pushQuad(
      samplePoint(1, v0, false),
      samplePoint(1, v0, true),
      samplePoint(1, v1, true),
      samplePoint(1, v1, false),
      [0.95, v0],
      [1, v0],
      [1, v1],
      [0.95, v1]
    );
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/**
 * 建立四道垂直天窗採光肋與十字窗櫺（無描邊半透明玻璃）
 */
function buildSkylightRibs(parent) {
  const glassMat = toon('#9ed9f0', { transparent: true, opacity: 0.72 });
  const mullionMat = toon('#3f3a36');

  // 前後兩道縱向玻璃採光肋（沿 z 軸向頂脊傾斜）
  for (const sz of [-1, 1]) {
    const ribGroup = new THREE.Group();
    parent.add(ribGroup);

    const tiers = 7;
    for (let i = 0; i < tiers; i++) {
      const v0 = i / tiers;
      const v1 = (i + 1) / tiers;
      const vMid = (v0 + v1) * 0.5;
      const yMid = vMid * CHAPEL_HEIGHT;
      const tapMid = Math.pow(1 - vMid, 1.38);
      const zPos = sz * (0.36 + 6.45 * tapMid);
      const widthX = 2 * (0.92 - 0.64 * vMid);
      const segH = (CHAPEL_HEIGHT / tiers) + 0.35;

      const glass = new THREE.Mesh(new THREE.BoxGeometry(widthX, segH, 0.14), glassMat);
      glass.position.set(0, yMid, zPos);
      glass.rotation.x = sz * 0.34;
      ribGroup.add(glass);

      // 橫向深色窗櫺格條
      if (i > 0) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(widthX + 0.08, 0.12, 0.22), mullionMat);
        bar.position.set(0, v0 * CHAPEL_HEIGHT, sz * (0.36 + 6.45 * Math.pow(1 - v0, 1.38)));
        ribGroup.add(bar);
      }
    }

    // 入口門框立柱（-z 與 +z 地面大門處）
    for (const mx of [-0.46, 0.46]) {
      block(mx, 1.65, sz * 6.8, 0.14, 3.3, 0.18, mullionMat, 0.01, ribGroup);
    }
    block(0, 3.25, sz * 6.65, 1.8, 0.18, 0.22, mullionMat, 0.01, ribGroup);
  }

  // 左右兩道橫向玻璃採光肋（沿 x 軸向頂脊傾斜）
  for (const sx of [-1, 1]) {
    const ribGroup = new THREE.Group();
    parent.add(ribGroup);

    const tiers = 7;
    for (let i = 0; i < tiers; i++) {
      const v0 = i / tiers;
      const v1 = (i + 1) / tiers;
      const vMid = (v0 + v1) * 0.5;
      const yMid = vMid * CHAPEL_HEIGHT;
      const tapMid = Math.pow(1 - vMid, 1.38);
      const xPos = sx * (0.32 + 6.25 * tapMid);
      const widthZ = 2 * (0.78 - 0.52 * vMid);
      const segH = (CHAPEL_HEIGHT / tiers) + 0.35;

      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.14, segH, widthZ), glassMat);
      glass.position.set(xPos, yMid, 0);
      glass.rotation.z = -sx * 0.32;
      ribGroup.add(glass);

      if (i > 0) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, widthZ + 0.08), mullionMat);
        bar.position.set(sx * (0.32 + 6.25 * Math.pow(1 - v0, 1.38)), v0 * CHAPEL_HEIGHT, 0);
        ribGroup.add(bar);
      }
    }
  }

  // 頂部中央玻璃採光冠
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.45, 0.95), glassMat);
  topCap.position.set(0, CHAPEL_HEIGHT - 0.1, 0);
  parent.add(topCap);
}

/**
 * 建立頂端青銅十字架（橫樑位於 y = 20.5m）
 */
function buildBronzeCross(parent) {
  const bronze = '#9c7138';
  block(0, 19.05, 0, 0.62, 0.36, 0.62, '#7d5a2b', 0.02, parent);
  block(0, 20.25, 0, 0.18, 2.3, 0.18, bronze, 0.02, parent);
  block(0, 20.5, 0, 1.55, 0.18, 0.18, bronze, 0.02, parent);
}

/**
 * 建立「東海大學計程車招呼站」站牌與一台台灣小黃計程車
 * 招呼站世界座標 [-4518, 8452] -> 相對座標 (+27.2, 0, -10.8)
 */
function buildCampusTaxiStand(parent) {
  const standX = 27.2;
  const standZ = -10.8;

  // 招呼站柏油停車彎與黃線框（玩家站位 [-4518, 8452] 保持淨空）
  flat(9.0, 7.6, '#5b6270', standX + 1.0, 0.022, standZ, parent);
  flat(8.2, 0.22, '#ffd000', standX + 1.0, 0.026, standZ - 3.4, parent);
  flat(8.2, 0.22, '#ffd000', standX + 1.0, 0.026, standZ + 3.4, parent);

  // 黃色 TAXI 招呼站牌（設於互動點左後方，不阻擋站位）
  const signX = standX - 2.0;
  const signZ = standZ - 2.2;
  block(signX, 0.15, signZ, 0.65, 0.3, 0.65, '#b9b8b2', 0.015, parent);
  block(signX, 1.4, signZ, 0.12, 2.4, 0.12, '#4a5261', 0.012, parent);
  block(signX, 2.45, signZ, 0.96, 0.96, 0.1, '#ffd000', 0.015, parent);
  const stopMat = basic({ map: createTaxiStopSignTex() });
  plane(0.92, 0.92, stopMat, signX, 2.45, signZ + 0.06, 0, 0, parent);
  plane(0.92, 0.92, stopMat, signX, 2.45, signZ - 0.06, 0, Math.PI, parent);
  circC(POS[0] + signX, POS[1] + signZ, 0.35);

  // 一台賽璐珞風格台灣小黃計程車（停靠於互動點右側，保持 [-4518, 8452] 完全暢通）
  const cabX = standX + 2.7;
  const cabZ = standZ + 0.2;
  const cab = new THREE.Group();
  cab.position.set(cabX, 0, cabZ);
  parent.add(cab);

  // 車輪
  const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.26, 12);
  for (const [wx, wz] of [
    [-0.92, -1.3],
    [0.92, -1.3],
    [-0.92, 1.3],
    [0.92, 1.3],
  ]) {
    const tire = new THREE.Mesh(wheelGeo, toon('#2e3244'));
    tire.rotation.z = Math.PI / 2;
    tire.position.set(wx, 0.34, wz);
    tire.castShadow = true;
    outline(tire, 0.012);
    cab.add(tire);

    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.28, 10),
      toon('#d8dce2')
    );
    hub.rotation.z = Math.PI / 2;
    hub.position.set(wx, 0.34, wz);
    cab.add(hub);
  }

  // 車身底盤與黃色主車體
  block(0, 0.62, 0, 1.88, 0.66, 4.3, '#ffd000', 0.02, cab);
  block(0, 1.18, 0.15, 1.58, 0.56, 2.25, '#ffd000', 0.02, cab);

  // 車側棋盤格與 TAXI 字樣
  const doorMat = basic({ map: createTaxiDoorTex() });
  plane(2.3, 0.58, doorMat, 0.96, 0.65, 0.05, 0, Math.PI / 2, cab);
  plane(2.3, 0.58, doorMat, -0.96, 0.65, 0.05, 0, -Math.PI / 2, cab);

  // 前後擋風玻璃與側車窗
  const winMat = toon('#9ed9f0');
  block(0, 1.16, 0.15, 1.62, 0.42, 1.85, winMat, 0.01, cab);
  plane(1.38, 0.42, winMat, 0, 1.16, -0.99, 0, Math.PI, cab);
  plane(1.38, 0.42, winMat, 0, 1.16, 1.29, 0, 0, cab);

  // 車頂 TAXI 燈箱
  block(0, 1.58, 0.15, 0.72, 0.26, 0.32, '#fff5b8', 0.012, cab);
  const boxMat = basic({ map: createTaxiRoofBoxTex() });
  plane(0.68, 0.24, boxMat, 0, 1.58, 0.32, 0, 0, cab);
  plane(0.68, 0.24, boxMat, 0, 1.58, -0.02, 0, Math.PI, cab);

  // 頭燈與尾燈
  block(-0.62, 0.64, -2.16, 0.32, 0.16, 0.06, '#fff7cc', 0, cab);
  block(0.62, 0.64, -2.16, 0.32, 0.16, 0.06, '#fff7cc', 0, cab);
  block(-0.62, 0.66, 2.16, 0.34, 0.16, 0.06, '#e63946', 0, cab);
  block(0.62, 0.66, 2.16, 0.34, 0.16, 0.06, '#e63946', 0, cab);

  boxC(POS[0] + cabX - 1.05, POS[0] + cabX + 1.05, POS[1] + cabZ - 2.25, POS[1] + cabZ + 2.25, { maxY: 2.0 });
}

function build() {
  const g = new THREE.Group();
  g.position.set(POS[0], 0, POS[1]);
  scene.add(g);

  // 文理大道大草坪與教堂石材基座平台
  flat(34, 34, '#7bc058', 0, 0.018, 0, g);
  flat(16.2, 16.4, '#dcd5c6', 0, 0.024, 0, g);
  // 前方迎賓石板步道（延伸至 -19.5，涵蓋導覽站位 [-4545.2, 8445]）
  flat(4.4, 12.6, '#d6cebe', 0, 0.026, -13.2, g);
  flat(12.0, 2.0, '#c8c0b0', 18.0, 0.022, -10.8, g);

  // 教堂基礎石階台座
  block(0, 0.14, 0, 14.4, 0.28, 14.8, '#ccc4b4', 0.02, g);

  // 4 片金黃琉璃菱形磚雙曲拋物面薄殼
  const tileMat = new THREE.MeshToonMaterial({
    map: createDiamondTileTex(),
    gradientMap: GRAD,
  });

  for (const [sx, sz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]) {
    const shellGeo = buildShellGeometry(sx, sz);
    const shellMesh = new THREE.Mesh(shellGeo, tileMat);
    shellMesh.castShadow = true;
    shellMesh.receiveShadow = true;
    shellMesh.add(createNormalOutlineMesh(shellGeo, 0.03));
    g.add(shellMesh);
  }

  // 4 道半透明天藍色採光玻璃天窗肋與頂端青銅十字架
  buildSkylightRibs(g);
  buildBronzeCross(g);

  // 前方草坪紀念碑牌「東海大學・路思義教堂 LUCE MEMORIAL CHAPEL」
  const signX = -4.6;
  const signZ = -14.2;
  block(signX, 0.2, signZ, 3.3, 0.4, 0.85, '#b8b0a2', 0.02, g);
  block(signX, 1.0, signZ, 3.0, 1.2, 0.42, '#e6dfd0', 0.02, g);
  const signMat = basic({ map: createMonumentSignTex() });
  plane(2.9, 1.02, signMat, signX, 1.0, signZ + 0.23, 0, 0, g);
  plane(2.9, 1.02, signMat, signX, 1.0, signZ - 0.23, 0, Math.PI, g);
  boxC(POS[0] + signX - 1.65, POS[0] + signX + 1.65, POS[1] + signZ - 0.5, POS[1] + signZ + 0.5, { maxY: 1.8 });

  // 草坪四周校園樹群（以世界座標呼叫 toonTree，讓樹身與樹幹碰撞同步定位）
  for (const [tx, tz, sc] of [
    [-13.5, -13.0, 1.2],
    [13.5, -13.0, 1.15],
    [-14.2, -1.5, 1.3],
    [14.2, 1.5, 1.25],
    [-13.0, 13.0, 1.2],
    [13.0, 13.0, 1.3],
  ]) {
    toonTree(POS[0] + tx, POS[1] + tz, sc);
  }

  // 東海大學計程車招呼站
  buildCampusTaxiStand(g);

  // 教堂主體基座碰撞（±7m，保留 [-4545.2, 8445] 與 [-4518, 8452] 完全暢通）
  boxC(POS[0] - 7.0, POS[0] + 7.0, POS[1] - 7.0, POS[1] + 7.0, { maxY: 20.5 });
}

export default defineObject({
  id: 'luce-chapel',
  name: '東海大學・路思義教堂',
  category: 'landmark',
  interactive: true,
  position: POS,
  replacesOsmIds: [227101621],
  cameraView: {
    pos: [-4520, 15, 8425],
    target: [-4545.2, 7.5, 8462.8],
  },
  build,
  interactions: [
    {
      id: 'luce-chapel-guide',
      label: '東海大學・路思義教堂導覽',
      position: [-4545.2, 8445],
      radius: 7.5,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '東海大學｜路思義教堂（Luce Memorial Chapel）',
          text:
            '由建築大師貝聿銘與陳其寬於 1963 年設計建造的國定古蹟，是台灣現代主義建築最具代表性的地標之一！\n\n' +
            '四片金黃琉璃菱形面磚雙曲拋物面薄殼向上收束至 19 公尺高的頂脊，彼此以四道高挑天窗玻璃採光肋隔開，頂端豎立青銅十字架，前方即是開闊的文理大道與路思義草坪。',
          choices: [
            {
              label: '前往東海大學・台灣大道校門（計程車／公車招呼站）',
              sub: '校園巡禮｜漫步文理大道前往東海校門招呼站',
              badge: '校門',
              badgeColor: '#2f6f4f',
              transitTarget: { x: -4323.2, z: 8092.0, zoneId: 'tunghai' },
              onSelect: () => {
                closeDialog();
                teleport(-4323.2, 8092.0, { transitionLabel: '校園巡禮｜前往東海大學校門' });
              },
            },
            {
              label: '前往東海大學・乳品小棧',
              sub: '品嚐東海牧場鮮乳與實習冰淇淋（站點可雙向接駁返回）',
              badge: '乳品',
              badgeColor: '#2fc4ae',
              transitTarget: { x: -4067.7, z: 8385.9, zoneId: 'tunghai' },
              onSelect: () => {
                closeDialog();
                teleport(-4067.7, 8385.9, { transitionLabel: '校園巡禮｜前往東海乳品小棧' });
              },
            },
            {
              label: '搭計程車返回高鐵台中站',
              sub: '由教堂旁計程車招呼站出發，直達高鐵台中站轉乘台灣高鐵',
              badge: 'TAXI',
              badgeColor: '#e8a800',
              transitTarget: { x: -3007, z: 15915, zoneId: 'taichung-hsr' },
              onSelect: () => {
                closeDialog();
                teleport(-3007, 15915, { transitionLabel: '搭乘計程車｜東海大學 ➔ 高鐵台中站' });
              },
            },
          ],
          autoOpenUrl: false,
        });
      },
    },
    {
      id: 'tunghai-taxi-return',
      label: '搭計程車返回高鐵台中站',
      position: [-4518, 8452],
      radius: 6,
      onInteract: ({ openDialog, closeDialog, teleport }) => {
        openDialog({
          title: '東海大學｜計程車招呼站',
          text:
            '位於路思義教堂草坪東側的校園計程車招呼站。\n' +
            '可由此搭乘台灣小黃計程車沿台74線／台灣大道返回臺中烏日「高鐵台中站」，或接駁至東海校門與乳品小棧：',
          emptyTransitText: '位於路思義教堂草坪東側的校園計程車招呼站，目前尚無已開放可前往的目的地（請先完成相關前置任務）。',
          choices: [
            {
              label: '搭計程車返回高鐵台中站',
              sub: '直達高鐵台中站排班乘車區（[-3007, 15915]）',
              badge: 'TAXI',
              badgeColor: '#e8a800',
              transitTarget: { x: -3007, z: 15915, zoneId: 'taichung-hsr' },
              onSelect: () => {
                closeDialog();
                teleport(-3007, 15915, { transitionLabel: '搭乘計程車｜東海大學 ➔ 高鐵台中站' });
              },
            },
            {
              label: '前往東海大學・台灣大道校門（計程車／公車招呼站）',
              sub: '前往東海大學正門計程車／公車招呼站',
              badge: '校門',
              badgeColor: '#2f6f4f',
              transitTarget: { x: -4323.2, z: 8092.0, zoneId: 'tunghai' },
              onSelect: () => {
                closeDialog();
                teleport(-4323.2, 8092.0, { transitionLabel: '校園接駁｜路思義教堂 ➔ 東海大學校門' });
              },
            },
            {
              label: '前往東海大學・乳品小棧',
              sub: '前往東海大學乳品小棧接駁站',
              badge: '乳品',
              badgeColor: '#2fc4ae',
              transitTarget: { x: -4067.7, z: 8385.9, zoneId: 'tunghai' },
              onSelect: () => {
                closeDialog();
                teleport(-4067.7, 8385.9, { transitionLabel: '校園接駁｜路思義教堂 ➔ 東海乳品小棧' });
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
      priority: 80,
      test: ({ x, z }) =>
        Math.hypot(x - POS[0], z - POS[1]) <= 26 ? '東海大學・路思義教堂' : null,
    },
  ],
});
