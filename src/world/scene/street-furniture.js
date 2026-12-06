/**
 * 台北街區道路鋪面材質、安全島、斑馬線、路燈與動態紅綠燈模組
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { scene } from '../../core/engine.js';
import { circC } from '../../core/collision.js';
import { GRAD, basic, block, canvasTex, flat, mk, toon, toonMapped } from '../../render/kit.js';
import { toonTree } from '../building-kit.js';

const POLE_GEO = new THREE.CylinderGeometry(0.08, 0.11, 5.4, 8);
const ARM_GEO = new THREE.BoxGeometry(1.5, 0.1, 0.1);
const LAMP_HEAD_GEO = new THREE.BoxGeometry(0.55, 0.14, 0.28);
const SIGNAL_BOX_GEO = new THREE.BoxGeometry(0.36, 0.96, 0.28);
const SIGNAL_BULB_GEO = new THREE.CylinderGeometry(0.09, 0.09, 0.08, 10);
const PED_BOX_GEO = new THREE.BoxGeometry(0.28, 0.44, 0.22);
const BUSH_GEO = new THREE.IcosahedronGeometry(0.52, 1);

const trafficGroups = [];
let signalTimer = 0;
let lastSignalPhase = -1;
let streetLampBulbMat = null;

export function setStreetLightsNightFactor(nightFactor = 0) {
  if (!streetLampBulbMat) return;
  const f = Math.max(0, Math.min(1, nightFactor));
  streetLampBulbMat.emissiveIntensity = 0.28 + f * 1.15;
}

const signalMats = {
  nsRed: new THREE.MeshToonMaterial({ color: '#e63946', gradientMap: GRAD, emissive: '#ff2e3b', emissiveIntensity: 0 }),
  nsYellow: new THREE.MeshToonMaterial({ color: '#f6c945', gradientMap: GRAD, emissive: '#ffd147', emissiveIntensity: 0 }),
  nsGreen: new THREE.MeshToonMaterial({ color: '#2ec486', gradientMap: GRAD, emissive: '#2ef29f', emissiveIntensity: 0.9 }),
  ewRed: new THREE.MeshToonMaterial({ color: '#e63946', gradientMap: GRAD, emissive: '#ff2e3b', emissiveIntensity: 0.9 }),
  ewYellow: new THREE.MeshToonMaterial({ color: '#f6c945', gradientMap: GRAD, emissive: '#ffd147', emissiveIntensity: 0 }),
  ewGreen: new THREE.MeshToonMaterial({ color: '#2ec486', gradientMap: GRAD, emissive: '#2ef29f', emissiveIntensity: 0 }),
};

/**
 * 依道路段幾何與 UV 產生帶重複貼圖的平滑路面網格
 */
export function buildTexturedRibbonMesh(
  segments,
  y,
  material,
  { tileLength = 12, receiveShadow = true } = {}
) {
  const positions = [];
  const normals = [];
  const uvs = [];

  for (const { a, b, width } of segments) {
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.05) continue;

    const nx = (-dz / len) * (width / 2);
    const nz = (dx / len) * (width / 2);
    const vLen = Math.max(0.25, len / tileLength);

    const p1 = [a[0] + nx, y, a[1] + nz];
    const p2 = [a[0] - nx, y, a[1] - nz];
    const p3 = [b[0] - nx, y, b[1] - nz];
    const p4 = [b[0] + nx, y, b[1] + nz];

    positions.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
    for (let k = 0; k < 6; k++) normals.push(0, 1, 0);
    uvs.push(0, 0, 1, 0, 1, vLen, 0, 0, 1, vLen, 0, vLen);
  }

  if (positions.length === 0) return null;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));

  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = receiveShadow;
  mesh.castShadow = false;
  return mesh;
}

function drawLaneArrow(g, cx, cy, dir) {
  g.fillStyle = '#f6f4ec';
  g.beginPath();
  if (dir < 0) {
    // 朝上箭頭 (⬆)
    g.moveTo(cx, cy - 26);
    g.lineTo(cx + 15, cy - 6);
    g.lineTo(cx + 6, cy - 6);
    g.lineTo(cx + 6, cy + 26);
    g.lineTo(cx - 6, cy + 26);
    g.lineTo(cx - 6, cy - 6);
    g.lineTo(cx - 15, cy - 6);
  } else {
    // 朝下箭頭 (⬇)
    g.moveTo(cx, cy + 26);
    g.lineTo(cx + 15, cy + 6);
    g.lineTo(cx + 6, cy + 6);
    g.lineTo(cx + 6, cy - 26);
    g.lineTo(cx - 6, cy - 26);
    g.lineTo(cx - 6, cy + 6);
    g.lineTo(cx - 15, cy + 6);
  }
  g.closePath();
  g.fill();
}

function paintAsphaltDetail(g, w, h, seedInit, baseHex, patchLightHex, patchDarkHex) {
  g.fillStyle = baseHex;
  g.fillRect(0, 0, w, h);

  let seed = seedInit >>> 0;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // 長方形柏油補丁色塊與接縫邊線（呼應新海誠街景路面質感）
  for (let i = 0; i < 6; i++) {
    const pw = 24 + Math.floor(rand() * (w * 0.16));
    const ph = 32 + Math.floor(rand() * (h * 0.24));
    const px = 28 + Math.floor(rand() * Math.max(12, w - pw - 56));
    const py = Math.floor(rand() * Math.max(12, h - ph));
    g.fillStyle = i % 2 === 0 ? patchLightHex : patchDarkHex;
    g.fillRect(px, py, pw, ph);
    g.strokeStyle = 'rgba(24, 30, 44, 0.32)';
    g.lineWidth = 1.5;
    g.strokeRect(px, py, pw, ph);
  }

  // 微細瀝青顆粒與輪胎磨耗淡軌
  g.fillStyle = 'rgba(220, 232, 248, 0.045)';
  g.fillRect(Math.round(w * 0.14), 0, Math.round(w * 0.12), h);
  g.fillRect(Math.round(w * 0.68), 0, Math.round(w * 0.12), h);
  for (let i = 0; i < 160; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(18,22,34,0.08)';
    g.fillRect(Math.floor(rand() * w), Math.floor(rand() * h), 2, 2);
  }

  // 縱向微裂縫
  g.strokeStyle = 'rgba(20, 25, 38, 0.42)';
  g.lineWidth = 1.4;
  for (let c = 0; c < 3; c++) {
    let cx = 36 + rand() * (w - 72);
    let cy = rand() * (h * 0.4);
    g.beginPath();
    g.moveTo(cx, cy);
    for (let s = 0; s < 5; s++) {
      cx += (rand() - 0.5) * 14;
      cy += 18 + rand() * 26;
      g.lineTo(cx, cy);
    }
    g.stroke();
  }
}

export function createRoadMaterials() {
  // 1. 主要幹道（四線道級：深柏油補丁裂縫＋排水溝格柵＋紅線緣邊＋白邊線＋白虛線分道＋方向箭頭＋中央雙黃線＋人孔蓋）
  const majorTex = canvasTex(
    512,
    512,
    (g, w, h) => {
      paintAsphaltDetail(g, w, h, 3101, '#3a404d', '#444b5a', '#323845');

      // 兩側深色路邊排水溝槽與間隔水溝蓋
      g.fillStyle = '#292e3a';
      g.fillRect(0, 0, 12, h);
      g.fillRect(w - 12, 0, 12, h);
      g.fillStyle = '#5f6878';
      for (let y = 26; y < h; y += 128) {
        g.fillRect(2, y, 8, 22);
        g.fillRect(w - 10, y + 48, 8, 22);
      }

      // 兩側台灣禁停紅線＋白色路面邊線
      g.fillStyle = '#de433c';
      g.fillRect(12, 0, 9, h);
      g.fillRect(w - 21, 0, 9, h);
      g.fillStyle = '#f6f4ec';
      g.fillRect(23, 0, 8, h);
      g.fillRect(w - 31, 0, 8, h);

      // 快慢車道白色虛線（左右各一條）
      g.fillStyle = '#f6f4ec';
      for (const lx of [Math.round(w * 0.28), Math.round(w * 0.72)]) {
        for (let y = 22; y < h; y += 128) {
          g.fillRect(lx - 4, y, 8, 76);
        }
      }

      // 道路圓形人孔蓋（增添真實柏油馬路細節）
      g.fillStyle = '#2c323e';
      g.beginPath();
      g.arc(Math.round(w * 0.37), Math.round(h * 0.16), 9, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#5c6473';
      g.lineWidth = 2;
      g.stroke();

      // 對向車道白色行車方向箭頭
      drawLaneArrow(g, Math.round(w * 0.175), Math.round(h * 0.26), -1);
      drawLaneArrow(g, Math.round(w * 0.39), Math.round(h * 0.76), -1);
      drawLaneArrow(g, Math.round(w * 0.61), Math.round(h * 0.26), 1);
      drawLaneArrow(g, Math.round(w * 0.825), Math.round(h * 0.76), 1);

      // 中央雙黃實線（台灣雙向幹道標線）
      g.fillStyle = '#f6c940';
      g.fillRect(w / 2 - 14, 0, 10, h);
      g.fillRect(w / 2 + 4, 0, 10, h);
    },
    [1, 1]
  );

  // 2. 次要幹道（雙線道級：深灰柏油＋排水溝＋紅線／白邊線＋中央雙黃線＋方向箭頭）
  const tertiaryTex = canvasTex(
    256,
    256,
    (g, w, h) => {
      paintAsphaltDetail(g, w, h, 4219, '#434a58', '#4d5565', '#39404e');

      // 排水溝邊帶
      g.fillStyle = '#2d3340';
      g.fillRect(0, 0, 7, h);
      g.fillRect(w - 7, 0, 7, h);

      // 兩側紅線與白色路面邊線
      g.fillStyle = '#de433c';
      g.fillRect(7, 0, 6, h);
      g.fillRect(w - 13, 0, 6, h);
      g.fillStyle = '#f6f4ec';
      g.fillRect(14, 0, 6, h);
      g.fillRect(w - 20, 0, 6, h);

      // 對向車道白箭頭
      drawLaneArrow(g, Math.round(w * 0.28), Math.round(h * 0.5), -1);
      drawLaneArrow(g, Math.round(w * 0.72), Math.round(h * 0.5), 1);

      // 中央雙黃實線
      g.fillStyle = '#f6c940';
      g.fillRect(w / 2 - 9, 0, 6, h);
      g.fillRect(w / 2 + 3, 0, 6, h);
    },
    [1, 1]
  );

  // 3. 巷弄街道：深灰柏油＋台灣綠色標線型人行道（含行人圖示）＋白色內邊線＋禁停紅線＋中央虛線
  const alleyTex = canvasTex(
    256,
    256,
    (g, w, h) => {
      paintAsphaltDetail(g, w, h, 5307, '#4e5665', '#586173', '#444b59');

      // 左側綠色標線型人行道（台北／台中巷弄特色）＋ 白色行人標誌
      g.fillStyle = '#3b9a62';
      g.fillRect(0, 0, 40, h);
      g.fillStyle = '#f6f4ec';
      g.fillRect(40, 0, 6, h);
      g.fillRect(17, 68, 6, 18);
      g.beginPath();
      g.arc(20, 60, 4.5, 0, Math.PI * 2);
      g.fill();

      // 右側禁停紅線與水溝
      g.fillStyle = '#2d3340';
      g.fillRect(w - 5, 0, 5, h);
      g.fillStyle = '#de433c';
      g.fillRect(w - 13, 0, 8, h);

      // 巷弄圓形人孔蓋
      g.fillStyle = '#373e4c';
      g.beginPath();
      g.arc(Math.round(w * 0.62), Math.round(h * 0.34), 7, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#687182';
      g.lineWidth = 1.5;
      g.stroke();

      // 中線微弱虛線導引
      g.fillStyle = '#d3d9e3';
      g.fillRect(w / 2 + 8, 20, 4, 72);
      g.fillRect(w / 2 + 8, 148, 4, 72);
    },
    [1, 1]
  );

  // 4. 獨立人行道與親水步道鋪面：暖米色連鎖方磚＋中央導盲磚
  const sidewalkTex = canvasTex(
    128,
    128,
    (g, w, h) => {
      g.fillStyle = '#e2d5bf';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#c0b095';
      g.lineWidth = 4;
      for (let k = 0; k <= 128; k += 32) {
        g.beginPath();
        g.moveTo(k, 0);
        g.lineTo(k, h);
        g.stroke();
        g.beginPath();
        g.moveTo(0, k);
        g.lineTo(w, k);
        g.stroke();
      }
      // 黃色導盲磚條帶
      g.fillStyle = '#ecc448';
      g.fillRect(w / 2 - 8, 0, 16, h);
      g.fillStyle = '#d1a42a';
      for (let y = 8; y < h; y += 16) {
        g.fillRect(w / 2 - 4, y, 8, 6);
      }
    },
    [1, 1]
  );

  // 5. 立體高架人行道頂面（u=0 靠車道緣石蓋板，u=1 靠建築側磚牆；含導盲磚條帶與人行道連鎖磚）
  const sidewalkTopTex = canvasTex(
    256,
    128,
    (g, w, h) => {
      g.fillStyle = '#e4d8c3';
      g.fillRect(0, 0, w, h);

      // 錯縫人行道紅米灰磚紋
      g.strokeStyle = '#c2b399';
      g.lineWidth = 3;
      for (let y = 0; y <= h; y += 32) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(w, y);
        g.stroke();
        const stagger = (Math.floor(y / 32) % 2) * 20;
        for (let x = stagger; x <= w; x += 40) {
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x, Math.min(h, y + 32));
          g.stroke();
        }
      }

      // 花崗岩路緣蓋板（u=0 臨車道側）
      g.fillStyle = '#8b93a2';
      g.fillRect(0, 0, 38, h);
      g.fillStyle = '#a4acb9';
      g.fillRect(4, 0, 28, h);
      g.strokeStyle = '#68707e';
      g.lineWidth = 3;
      for (let y = 0; y <= h; y += 64) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(38, y);
        g.stroke();
      }

      // 導盲磚（黃色盲人點字磚帶）
      g.fillStyle = '#ecc448';
      g.fillRect(72, 0, 22, h);
      g.fillStyle = '#cf9e24';
      for (let y = 8; y < h; y += 16) {
        g.fillRect(77, y, 5, 5);
        g.fillRect(85, y, 5, 5);
      }
    },
    [1, 1]
  );

  // 6. 立體人行道垂直水泥緣石立面
  const sidewalkCurbTex = canvasTex(
    128,
    64,
    (g, w, h) => {
      g.fillStyle = '#9aa2af';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#7e8694';
      g.fillRect(0, h - 14, w, 14);
      g.fillStyle = '#626a78';
      for (let x = 0; x < w; x += 32) {
        g.fillRect(x, 0, 3, h);
      }
    },
    [1, 1]
  );

  const sidewalkTopMat = toonMapped(sidewalkTopTex);
  const sidewalkCurbMat = toonMapped(sidewalkCurbTex);

  return {
    major: toonMapped(majorTex, { roadSheen: true }),
    tertiary: toonMapped(tertiaryTex, { roadSheen: true }),
    alley: toonMapped(alleyTex, { roadSheen: true }),
    sidewalk: toonMapped(sidewalkTex),
    sidewalkTop: sidewalkTopMat,
    sidewalkCurb: sidewalkCurbMat,
    sidewalkBorder: sidewalkTopMat,
  };
}

export function createYellowBoxMaterial() {
  const tex = canvasTex(
    256,
    256,
    (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.strokeStyle = '#f5c842';
      g.lineWidth = 12;
      g.strokeRect(10, 10, w - 20, h - 20);
      g.save();
      g.beginPath();
      g.rect(14, 14, w - 28, h - 28);
      g.clip();
      g.lineWidth = 8;
      for (let d = -w; d < w * 2; d += 44) {
        g.beginPath();
        g.moveTo(d, 0);
        g.lineTo(d + h, h);
        g.stroke();
        g.beginPath();
        g.moveTo(d + h, 0);
        g.lineTo(d, h);
        g.stroke();
      }
      g.restore();
    },
    [1, 1]
  );
  const mat = new THREE.MeshToonMaterial({
    map: tex,
    gradientMap: GRAD,
    transparent: true,
    alphaTest: 0.25,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  return { mat, tex };
}

/**
 * 依幹道（width >= 9m）左右兩側生成真正凸起 3D 人行道（頂面石磚＋水泥緣石側牆＋描邊頂線），於路口自動退縮避免穿插路面
 */
export function buildRaisedSidewalkMeshes(
  segments,
  { curbHeight = 0.08, sidewalkWidth = 2.1, topMat, curbMat, intersections = [] } = {}
) {
  const topPos = [];
  const topNorm = [];
  const topUv = [];

  const curbPos = [];
  const curbNorm = [];
  const curbUv = [];

  const lipPos = [];
  const lipNorm = [];
  const lipUv = [];

  const pushQuad = (posArr, normArr, uvArr, p1, p2, p3, p4, n, uMax = 1, vMax = 1, uMin = 0, vMin = 0) => {
    posArr.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
    for (let k = 0; k < 6; k++) normArr.push(n[0], n[1], n[2]);
    uvArr.push(uMin, vMin, uMax, vMin, uMax, vMax, uMin, vMin, uMax, vMax, uMin, vMax);
  };

  const nearIntersectionTrim = (px, pz, defaultTrim) => {
    for (const ix of intersections) {
      if (Math.hypot(px - ix.x, pz - ix.z) < ix.radius + 3.5) {
        return Math.max(defaultTrim, ix.radius * 0.55);
      }
    }
    return defaultTrim;
  };

  for (const { a, b, width } of segments) {
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 1.8) continue;

    const ux = dx / len;
    const uz = dz / len;
    const trimA = nearIntersectionTrim(a[0], a[1], len > 9 ? 0.45 : 0.05);
    const trimB = nearIntersectionTrim(b[0], b[1], len > 9 ? 0.45 : 0.05);
    const usable = len - trimA - trimB;
    if (usable < 1.2) continue;

    const sx = a[0] + ux * trimA;
    const sz = a[1] + uz * trimA;
    const ex = b[0] - ux * trimB;
    const ez = b[1] - uz * trimB;

    const rnx = -uz;
    const rnz = ux;
    const innerR = width / 2;
    const outerR = innerR + sidewalkWidth;
    const lipOuterR = innerR + 0.08;
    const vLen = Math.max(0.4, usable / 4.2);
    const baseY = 0.004;

    for (const side of [1, -1]) {
      const rx = rnx * side;
      const rz = rnz * side;

      const ai = [sx + rx * innerR, curbHeight, sz + rz * innerR];
      const ao = [sx + rx * outerR, curbHeight, sz + rz * outerR];
      const bi = [ex + rx * innerR, curbHeight, ez + rz * innerR];
      const bo = [ex + rx * outerR, curbHeight, ez + rz * outerR];

      if (side === 1) {
        pushQuad(topPos, topNorm, topUv, ai, ao, bo, bi, [0, 1, 0], 1, vLen);
      } else {
        pushQuad(topPos, topNorm, topUv, ai, bi, bo, ao, [0, 1, 0], 1, vLen);
      }

      const aiBot = [ai[0], baseY, ai[2]];
      const biBot = [bi[0], baseY, bi[2]];
      const aoBot = [ao[0], baseY, ao[2]];
      const boBot = [bo[0], baseY, bo[2]];
      if (side === 1) {
        pushQuad(curbPos, curbNorm, curbUv, aiBot, ai, bi, biBot, [-rx, 0, -rz], 1, vLen);
        pushQuad(curbPos, curbNorm, curbUv, ao, aoBot, boBot, bo, [rx, 0, rz], 1, vLen);
      } else {
        pushQuad(curbPos, curbNorm, curbUv, aiBot, biBot, bi, ai, [-rx, 0, -rz], 1, vLen);
        pushQuad(curbPos, curbNorm, curbUv, ao, bo, boBot, aoBot, [rx, 0, rz], 1, vLen);
      }

      const liA = [ai[0], curbHeight + 0.002, ai[2]];
      const liB = [bi[0], curbHeight + 0.002, bi[2]];
      const loA = [sx + rx * lipOuterR, curbHeight + 0.002, sz + rz * lipOuterR];
      const loB = [ex + rx * lipOuterR, curbHeight + 0.002, ez + rz * lipOuterR];
      if (side === 1) {
        pushQuad(lipPos, lipNorm, lipUv, liA, loA, loB, liB, [0, 1, 0], 1, vLen);
      } else {
        pushQuad(lipPos, lipNorm, lipUv, liA, liB, loB, loA, [0, 1, 0], 1, vLen);
      }
    }
  }

  const group = new THREE.Group();
  const geometries = [];
  const materials = [];

  if (topPos.length > 0) {
    const topGeo = new THREE.BufferGeometry();
    topGeo.setAttribute('position', new THREE.Float32BufferAttribute(topPos, 3));
    topGeo.setAttribute('normal', new THREE.Float32BufferAttribute(topNorm, 3));
    topGeo.setAttribute('uv', new THREE.Float32BufferAttribute(topUv, 2));
    const topMesh = new THREE.Mesh(topGeo, topMat);
    topMesh.receiveShadow = true;
    topMesh.castShadow = false;
    group.add(topMesh);
    geometries.push(topGeo);
  }

  if (curbPos.length > 0) {
    const curbGeo = new THREE.BufferGeometry();
    curbGeo.setAttribute('position', new THREE.Float32BufferAttribute(curbPos, 3));
    curbGeo.setAttribute('normal', new THREE.Float32BufferAttribute(curbNorm, 3));
    curbGeo.setAttribute('uv', new THREE.Float32BufferAttribute(curbUv, 2));
    const curbMesh = new THREE.Mesh(curbGeo, curbMat);
    curbMesh.receiveShadow = true;
    curbMesh.castShadow = false;
    group.add(curbMesh);
    geometries.push(curbGeo);
  }

  if (lipPos.length > 0) {
    const lipGeo = new THREE.BufferGeometry();
    lipGeo.setAttribute('position', new THREE.Float32BufferAttribute(lipPos, 3));
    lipGeo.setAttribute('normal', new THREE.Float32BufferAttribute(lipNorm, 3));
    lipGeo.setAttribute('uv', new THREE.Float32BufferAttribute(lipUv, 2));
    const lipMat = basic({ color: '#2a2c4a' });
    const lipMesh = new THREE.Mesh(lipGeo, lipMat);
    lipMesh.receiveShadow = false;
    group.add(lipMesh);
    geometries.push(lipGeo);
    materials.push(lipMat);
  }

  return { group, geometries, materials };
}

/**
 * 沿主要幹道緣石每隔一段距離合併建立單一 Draw Call 台北人行道防撞車阻（避開路口範圍）
 */
export function buildRoadsideBollardsMesh(
  segments,
  { spacing = 28, curbHeight = 0.08, intersections = [] } = {}
) {
  const postGeos = [];
  const bandGeos = [];
  const placed = [];

  const prep = (g) => {
    const out = g.index ? g.toNonIndexed() : g;
    if (!out.attributes.uv) {
      const c = out.attributes.position.count;
      out.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(c * 2), 2));
    }
    if (!out.attributes.normal) out.computeVertexNormals();
    return out;
  };

  for (const { a, b, width } of segments) {
    if (width < 11) continue;
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < spacing * 0.7) continue;

    const ux = dx / len;
    const uz = dz / len;
    const rnx = -uz;
    const rnz = ux;
    const offsetOut = width / 2 + 0.36;

    for (let dist = 14; dist <= len - 14; dist += spacing) {
      const cx = a[0] + ux * dist;
      const cz = a[1] + uz * dist;
      if (intersections.some((ix) => Math.hypot(cx - ix.x, cz - ix.z) < 19)) continue;

      for (const side of [1, -1]) {
        const px = cx + rnx * side * offsetOut;
        const pz = cz + rnz * side * offsetOut;
        if (placed.some((p) => Math.hypot(px - p[0], pz - p[1]) < 8)) continue;
        placed.push([px, pz]);

        const post = prep(new THREE.CylinderGeometry(0.065, 0.075, 0.66, 8));
        post.translate(px, curbHeight + 0.33, pz);
        postGeos.push(post);

        const band = prep(new THREE.CylinderGeometry(0.072, 0.072, 0.11, 8));
        band.translate(px, curbHeight + 0.56, pz);
        bandGeos.push(band);
      }
    }
  }

  const group = new THREE.Group();
  const geometries = [];
  const materials = [];

  if (postGeos.length > 0) {
    const mergedPost = mergeGeometries(postGeos, false);
    for (const g of postGeos) g.dispose();
    if (mergedPost) {
      const mat = toon('#3b4252');
      const mesh = new THREE.Mesh(mergedPost, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      geometries.push(mergedPost);
      materials.push(mat);
    }
  }

  if (bandGeos.length > 0) {
    const mergedBand = mergeGeometries(bandGeos, false);
    for (const g of bandGeos) g.dispose();
    if (mergedBand) {
      const mat = toon('#f5c842');
      const mesh = new THREE.Mesh(mergedBand, mat);
      mesh.castShadow = false;
      group.add(mesh);
      geometries.push(mergedBand);
      materials.push(mat);
    }
  }

  return { group, geometries, materials };
}

export function createCrosswalkMaterial() {
  const tex = canvasTex(
    256,
    96,
    (g, w, h) => {
      g.clearRect(0, 0, w, h);
      // 停止線（白色橫線）
      g.fillStyle = '#f6f4ec';
      g.fillRect(4, h - 10, w - 8, 6);
      // 斑馬線白枕木紋
      const stripes = 8;
      const step = w / stripes;
      for (let i = 0; i < stripes; i++) {
        g.fillRect(i * step + 4, 6, step * 0.56, h - 22);
      }
    },
    [1, 1]
  );
  const mat = new THREE.MeshToonMaterial({
    map: tex,
    gradientMap: GRAD,
    transparent: true,
    alphaTest: 0.25,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  return { mat, tex };
}

let sharedCrosswalkMat = null;
export function addCrosswalk(x, z, width, length, yaw, parent, disposables = null, y = 0.021) {
  if (!sharedCrosswalkMat) {
    sharedCrosswalkMat = createCrosswalkMaterial().mat;
  }
  const m = flat(width, length, sharedCrosswalkMat, x, y, z, parent);
  m.rotation.z = yaw;
  m.receiveShadow = false;
  if (disposables?.geometries) {
    disposables.geometries.push(m.geometry);
  }
  return m;
}

function addMedianSegment(a, b, width, curbMat, parent, { withTrees = true } = {}) {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const len = Math.hypot(dx, dz);
  if (len < 4) return;

  const cx = (a[0] + b[0]) / 2;
  const cz = (a[1] + b[1]) / 2;
  const yaw = Math.atan2(dx, dz);

  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  g.rotation.y = yaw;
  parent.add(g);

  // 低矮黃黑警示緣石（不加高牆阻擋，行人可直接跨越）
  block(0, 0.09, 0, width, 0.18, len, curbMat, 0.015, g);
  // 上層綠化草皮
  block(0, 0.21, 0, Math.max(0.6, width - 0.3), 0.08, Math.max(1, len - 0.4), '#76b852', 0.01, g);

  const sinY = Math.sin(yaw);
  const cosY = Math.cos(yaw);
  const toWorld = (lx, lz) => [cx + lx * cosY + lz * sinY, cz - lx * sinY + lz * cosY];

  if (withTrees) {
    const treeStep = 26;
    const count = Math.max(1, Math.floor((len - 8) / treeStep) + 1);
    for (let i = 0; i < count; i++) {
      const lz = count === 1 ? 0 : -len / 2 + 6 + (i * (len - 12)) / Math.max(1, count - 1);
      const [wx, wz] = toWorld(0, lz);
      toonTree(wx, wz, 0.72, parent);
    }
  }

  // 點綴低矮灌木（只作視覺裝飾，不堵住行人穿行）
  const bushCount = Math.max(1, Math.floor(len / 14));
  for (let i = 0; i < bushCount; i++) {
    const lz = -len / 2 + 3.5 + ((i + 0.5) * Math.max(2, len - 7)) / bushCount;
    const bush = mk(BUSH_GEO, '#5cb150', 0, 0.42, lz, { out: 0.015, parent: g });
    bush.scale.set(0.68, 0.48, 0.68);
  }
}

function addStreetLight(x, z, yaw, parent, bulbMat) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = yaw;
  parent.add(g);

  mk(POLE_GEO, '#3f3a36', 0, 2.7, 0, { out: 0.012, parent: g });
  mk(ARM_GEO, '#4d4843', 0.68, 5.25, 0, { out: 0.01, parent: g });
  mk(LAMP_HEAD_GEO, '#2a2c4a', 1.32, 5.15, 0, { out: 0.01, parent: g });
  block(1.32, 5.06, 0, 0.42, 0.06, 0.22, bulbMat, 0, g);
  circC(x, z, 0.14);
}

function addTrafficSignalPost(x, z, yaw, isNsFacing, parent) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = yaw;
  parent.add(g);

  // L 型懸臂號誌燈桿
  block(0, 2.4, 0, 0.22, 4.8, 0.22, '#3b3d48', 0.015, g);
  block(1.8, 4.68, 0, 3.6, 0.16, 0.16, '#3b3d48', 0.012, g);

  // 三色車道號誌燈箱
  mk(SIGNAL_BOX_GEO, '#232a4d', 2.6, 4.65, 0.16, { out: 0.012, parent: g });
  const redMat = isNsFacing ? signalMats.nsRed : signalMats.ewRed;
  const yelMat = isNsFacing ? signalMats.nsYellow : signalMats.ewYellow;
  const grnMat = isNsFacing ? signalMats.nsGreen : signalMats.ewGreen;

  const rMesh = mk(SIGNAL_BULB_GEO, redMat, 2.6, 4.94, 0.29, { parent: g });
  rMesh.rotation.x = Math.PI / 2;
  const yMesh = mk(SIGNAL_BULB_GEO, yelMat, 2.6, 4.65, 0.29, { parent: g });
  yMesh.rotation.x = Math.PI / 2;
  const gMesh = mk(SIGNAL_BULB_GEO, grnMat, 2.6, 4.36, 0.29, { parent: g });
  gMesh.rotation.x = Math.PI / 2;

  // 行人小綠人號誌箱
  mk(PED_BOX_GEO, '#232a4d', 0.22, 2.45, 0.14, { out: 0.01, parent: g });
  const pedMat = isNsFacing ? signalMats.nsGreen : signalMats.ewGreen;
  block(0.22, 2.45, 0.26, 0.16, 0.28, 0.04, pedMat, 0, g);

  circC(x, z, 0.18);
  trafficGroups.push(g);
}

export const DAAN_MAJOR_INTERSECTIONS = [
  { name: '新生南路 × 忠孝東路', x: -221, z: -304, w: 14, d: 14 },
  { name: '新生南路 × 濟南路', x: -224, z: -70, w: 12, d: 9 },
  { name: '新生南路 × 仁愛路', x: -227, z: 152, w: 13, d: 16 },
  { name: '建國南路 × 忠孝東路', x: 205, z: -244, w: 15, d: 13 },
  { name: '建國南路 × 濟南路', x: 266, z: -65, w: 14, d: 9 },
  { name: '建國南路 × 仁愛路', x: 286, z: 164, w: 14, d: 15 },
];

export function buildStreetFurniture(targetScene = scene) {
  trafficGroups.length = 0;
  signalTimer = 0;
  lastSignalPhase = -1;

  const group = new THREE.Group();
  group.name = 'street-furniture';
  targetScene.add(group);

  const curbTex = canvasTex(
    128,
    64,
    (g, w, h) => {
      g.fillStyle = '#f0c94a';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#2a2c4a';
      for (let x = -32; x < w + 32; x += 48) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x + 24, 0);
        g.lineTo(x + 4, h);
        g.lineTo(x - 20, h);
        g.closePath();
        g.fill();
      }
    },
    [12, 1]
  );
  const curbMat = toonMapped(curbTex);
  const bulbMat = toon('#fff6dc', { emissive: '#ffe082', emissiveIntensity: 0.4 });
  streetLampBulbMat = bulbMat;

  // 1. 主要道路安全島（依雙向車道中軸分段配置，路口與巷口留空暢通）
  // 1a. 新生南路一段（南北向，x 隨 z 微斜）
  const xinshengX = (z) => -223.8 - (z / 360) * 5.2;
  const xinshengSpans = [
    [-350, -324],
    [-280, -198],
    [-166, -138],
    [-110, -88],
    [-50, 18],
    [50, 122],
    [182, 232],
    [296, 344],
  ];
  for (const [z0, z1] of xinshengSpans) {
    addMedianSegment([xinshengX(z0), z0], [xinshengX(z1), z1], 1.8, curbMat, group);
  }

  // 1b. 忠孝東路三段（東西向，雙向中軸分段）
  const zhongxiaoWestZ = (x) => -271.5 + (x / 200) * 32.0;
  const zhongxiaoWestSpans = [
    [-196, -162],
    [-132, -52],
    [-22, 54],
    [82, 162],
  ];
  for (const [x0, x1] of zhongxiaoWestSpans) {
    addMedianSegment([x0, zhongxiaoWestZ(x0)], [x1, zhongxiaoWestZ(x1)], 2.0, curbMat, group);
  }
  const zhongxiaoEastSpans = [
    [252, 344],
    [376, 430],
  ];
  for (const [x0, x1] of zhongxiaoEastSpans) {
    addMedianSegment([x0, -236.5], [x1, -235.5], 2.0, curbMat, group);
  }

  // 1c. 仁愛路三段林蔭安全島（中央分隔與南北綠帶）
  const renaiSpans = [
    [-196, -174],
    [-146, -34],
    [-6, 72],
    [102, 244],
  ];
  for (const [x0, x1] of renaiSpans) {
    const zMid = 158 + (x0 / 400) * 4;
    addMedianSegment([x0, zMid], [x1, zMid], 2.0, curbMat, group, { withTrees: true });
  }

  // 1d. 建國南路一段中央綠化帶（避開忠孝、濟南、仁愛路口）
  const jianguoSpans = [
    [-345, -276],
    [-208, -144],
    [-42, 30],
    [192, 286],
  ];
  for (const [z0, z1] of jianguoSpans) {
    const xOf = (z) => (z < -100 ? 228 + (z + 250) * 0.14 : 284 + Math.sin(z * 0.01) * 4);
    addMedianSegment([xOf(z0), z0], [xOf(z1), z1], 2.2, curbMat, group);
  }

  // 2. 路燈配置（沿主要幹道兩側／安全島每隔 ~42m）
  for (let z = -320; z <= 320; z += 44) {
    if (Math.abs(z + 304) < 16 || Math.abs(z + 70) < 16 || Math.abs(z - 152) < 20) continue;
    const cx = xinshengX(z);
    addStreetLight(cx - 12.2, z, 0, group, bulbMat);
    addStreetLight(cx + 12.2, z, Math.PI, group, bulbMat);
  }
  for (let x = -180; x <= 410; x += 46) {
    if (Math.abs(x - 205) < 35) continue;
    const cz = x < 190 ? zhongxiaoWestZ(x) : -236;
    addStreetLight(x, cz - 14.5, -Math.PI / 2, group, bulbMat);
    addStreetLight(x, cz + 14.5, Math.PI / 2, group, bulbMat);
  }
  for (let x = -185; x <= 250; x += 48) {
    if (Math.abs(x - 16) < 14) continue;
    const cz = -67 + (x / 300) * 2.5;
    addStreetLight(x, cz - 6.2, -Math.PI / 2, group, bulbMat);
  }
  for (let x = -180; x <= 380; x += 50) {
    if (Math.abs(x - 285) < 30) continue;
    const cz = 158 + (x / 400) * 4;
    addStreetLight(x, cz - 24, -Math.PI / 2, group, bulbMat);
    addStreetLight(x, cz + 24, Math.PI / 2, group, bulbMat);
  }

  // 3. 六大主要十字路口：斑馬線與動態紅綠燈
  for (const ix of DAAN_MAJOR_INTERSECTIONS) {
    // 四向斑馬線
    addCrosswalk(ix.x, ix.z - ix.d - 2.5, ix.w * 1.4, 3.2, 0, group);
    addCrosswalk(ix.x, ix.z + ix.d + 2.5, ix.w * 1.4, 3.2, 0, group);
    addCrosswalk(ix.x - ix.w - 2.5, ix.z, ix.d * 1.4, 3.2, Math.PI / 2, group);
    addCrosswalk(ix.x + ix.w + 2.5, ix.z, ix.d * 1.4, 3.2, Math.PI / 2, group);

    // 對角 2 組 L 型紅綠燈（分別控制南北與東西向）
    addTrafficSignalPost(ix.x - ix.w + 1.5, ix.z - ix.d + 1.5, 0, true, group);
    addTrafficSignalPost(ix.x + ix.w - 1.5, ix.z + ix.d - 1.5, Math.PI / 2, false, group);
  }

  updateStreetFurniture(0);
  return group;
}

export function updateStreetFurniture(dt = 0) {
  signalTimer = (signalTimer + dt) % 24;
  // 0~10s: 南北綠 / 東西紅 | 10~12s: 南北黃 / 東西紅 | 12~22s: 南北紅 / 東西綠 | 22~24s: 南北紅 / 東西黃
  let phase = 0;
  if (signalTimer >= 22) phase = 3;
  else if (signalTimer >= 12) phase = 2;
  else if (signalTimer >= 10) phase = 1;

  if (phase === lastSignalPhase) return;
  lastSignalPhase = phase;

  signalMats.nsGreen.emissiveIntensity = phase === 0 ? 0.95 : 0.05;
  signalMats.nsYellow.emissiveIntensity = phase === 1 ? 0.95 : 0.05;
  signalMats.nsRed.emissiveIntensity = phase >= 2 ? 0.95 : 0.05;

  signalMats.ewRed.emissiveIntensity = phase <= 1 ? 0.95 : 0.05;
  signalMats.ewGreen.emissiveIntensity = phase === 2 ? 0.95 : 0.05;
  signalMats.ewYellow.emissiveIntensity = phase === 3 ? 0.95 : 0.05;
}
