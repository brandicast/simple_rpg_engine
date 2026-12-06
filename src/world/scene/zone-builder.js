/**
 * 分區實景建構與記憶體釋放器：依 OSM 道路、公園與建築基本資訊（分類/名稱/樓層）建立賽璐珞街區並支援完整 dispose()
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { scene } from '../../core/engine.js';
import { boxC, circC, polyC, withZoneCollision } from '../../core/collision.js';
import {
  ENV_LINE_OUT,
  GRAD,
  basic,
  block,
  canvasTex,
  flat,
  plane,
  toon,
  toonMapped,
} from '../../render/kit.js';
import { nameSign, toonTree } from '../building-kit.js';
import { buildZoneConvenienceStores } from './convenience-stores.js';
import { ZONES_MANIFEST, getZoneOuterBoundarySegments } from './data/zones-manifest.js';
import {
  DAAN_MAJOR_INTERSECTIONS,
  addCrosswalk,
  buildRaisedSidewalkMeshes,
  buildRoadsideBollardsMesh,
  buildStreetFurniture,
  buildTexturedRibbonMesh,
  createRoadMaterials,
  createYellowBoxMaterial,
} from './street-furniture.js';
import { buildTaiwanZoneDetails } from './taiwan-street-details.js';

const ALWAYS_SKIP_OSM_IDS = new Set([
  772602547,
  1509745616,
  1540952393,
  1435816507,
  1435816519,
  890753107,
  1381294164,
]);

let sharedRoadMats = null;
function getSharedRoadMaterials() {
  if (!sharedRoadMats) sharedRoadMats = createRoadMaterials();
  return sharedRoadMats;
}

let sharedFacadeMats = null;
function getSharedFacadePalette(category) {
  if (!sharedFacadeMats) {
    const makeResidentialTex = () =>
      canvasTex(
        512,
        512,
        (ctx, w, h) => {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);

          // 台灣常見二丁掛長條磁磚格紋
          ctx.fillStyle = 'rgba(54, 66, 92, 0.065)';
          for (let y = 0; y < h; y += 16) {
            ctx.fillRect(0, y, w, 2);
          }
          for (let row = 0; row < h / 16; row++) {
            const xOff = (row % 2) * 24;
            for (let x = xOff; x < w; x += 48) {
              ctx.fillRect(x, row * 16, 2, 16);
            }
          }

          // 水平樓層線條＋微弱冷色層間陰影
          ctx.fillStyle = 'rgba(42, 62, 102, 0.14)';
          ctx.fillRect(0, h - 18, w, 12);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.30)';
          ctx.fillRect(0, 0, w, 6);

          // 兩組深凹窗框、亮藍天空反光玻璃與細微雨水漬
          for (const wx of [44, 288]) {
            ctx.fillStyle = 'rgba(38, 56, 88, 0.14)';
            ctx.fillRect(wx - 8, 58, 196, 294);

            ctx.fillStyle = '#d9dee6';
            ctx.fillRect(wx - 4, 54, 188, 282);

            ctx.fillStyle = '#2d4466';
            ctx.fillRect(wx, 60, 180, 270);

            // 玻璃分格與新海誠風格斜向天光反光帶
            ctx.fillStyle = '#538ec4';
            ctx.fillRect(wx + 8, 68, 76, 254);
            ctx.fillRect(wx + 96, 68, 76, 254);

            ctx.fillStyle = 'rgba(205, 238, 255, 0.42)';
            ctx.beginPath();
            ctx.moveTo(wx + 12, 72);
            ctx.lineTo(wx + 66, 72);
            ctx.lineTo(wx + 24, 260);
            ctx.lineTo(wx + 12, 260);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(wx + 100, 72);
            ctx.lineTo(wx + 150, 72);
            ctx.lineTo(wx + 114, 240);
            ctx.lineTo(wx + 100, 240);
            ctx.closePath();
            ctx.fill();

            // 上氣窗橫條與中梃
            ctx.fillStyle = '#e8edf5';
            ctx.fillRect(wx, 126, 180, 7);
            ctx.fillRect(wx + 87, 60, 6, 270);

            // 凸窗台＋下方冷藍陰影
            ctx.fillStyle = '#cfd5df';
            ctx.fillRect(wx - 10, 332, 200, 18);
            ctx.fillStyle = 'rgba(42, 66, 112, 0.22)';
            ctx.fillRect(wx - 6, 350, 192, 14);
            ctx.fillStyle = 'rgba(54, 72, 108, 0.08)';
            ctx.fillRect(wx - 4, 364, 12, 76);
            ctx.fillRect(wx + 172, 364, 12, 76);
          }
        },
        [0.32, 0.32]
      );

    const makeCommercialTex = () =>
      canvasTex(
        512,
        512,
        (ctx, w, h) => {
          ctx.fillStyle = '#e8eff7';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#536885';
          ctx.fillRect(0, 0, w, 46);
          ctx.fillRect(0, h - 54, w, 54);

          // 玻璃帷幕四格連窗＋斜向日光反射
          for (let i = 0; i < 4; i++) {
            const gx = 16 + i * 124;
            ctx.fillStyle = '#335c85';
            ctx.fillRect(gx, 52, 108, h - 114);
            ctx.fillStyle = i % 2 === 0 ? '#5ea2d6' : '#4a89bd';
            ctx.fillRect(gx + 4, 58, 100, h - 126);
            ctx.fillStyle = 'rgba(220, 244, 255, 0.36)';
            ctx.fillRect(gx + 10, 64, 34, h - 144);
          }
          ctx.fillStyle = 'rgba(255, 236, 178, 0.22)';
          ctx.fillRect(144, 240, 100, 96);
        },
        [0.32, 0.32]
      );

    const makeSchoolTex = () =>
      canvasTex(
        512,
        512,
        (ctx, w, h) => {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = 'rgba(92, 74, 54, 0.08)';
          for (let y = 0; y < h; y += 24) {
            ctx.fillRect(0, y, w, 3);
          }
          ctx.fillStyle = 'rgba(46, 66, 98, 0.14)';
          ctx.fillRect(0, h - 22, w, 16);

          for (const wx of [34, 268]) {
            ctx.fillStyle = '#e3e8ee';
            ctx.fillRect(wx - 4, 72, 214, 248);
            ctx.fillStyle = '#407068';
            ctx.fillRect(wx, 78, 206, 234);
            ctx.fillStyle = '#6da69e';
            ctx.fillRect(wx + 6, 84, 92, 222);
            ctx.fillRect(wx + 108, 84, 92, 222);
            ctx.fillStyle = 'rgba(225, 248, 255, 0.32)';
            ctx.fillRect(wx + 12, 90, 28, 180);
            ctx.fillStyle = '#c4baa8';
            ctx.fillRect(wx - 8, 314, 222, 16);
          }
        },
        [0.32, 0.32]
      );

    sharedFacadeMats = {
      residential: makeResidentialTex(),
      commercial: makeCommercialTex(),
      school: makeSchoolTex(),
    };
  }
  if (category === 'commercial' || category === 'station' || category === 'shop') {
    return sharedFacadeMats.commercial;
  }
  if (category === 'school' || category === 'public') {
    return sharedFacadeMats.school;
  }
  return sharedFacadeMats.residential;
}

let sharedWaterMat = null;
let sharedBankMat = null;
let sharedBridgeDeckMat = null;
function getTerrainMaterials() {
  if (!sharedWaterMat) {
    const waterTex = canvasTex(
      128,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#58b4e3';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#7fc9ee';
        ctx.fillRect(14, 18, 22, 6);
        ctx.fillRect(68, 52, 26, 6);
        ctx.fillRect(28, 96, 20, 6);
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillRect(10, 0, 5, h);
        ctx.fillRect(w - 15, 0, 5, h);
      },
      [1, 1]
    );
    const bankTex = canvasTex(
      64,
      64,
      (ctx, w, h) => {
        ctx.fillStyle = '#a9a295';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#979082';
        ctx.fillRect(4, 10, 24, 18);
        ctx.fillRect(36, 36, 22, 18);
      },
      [1, 1]
    );
    const bridgeTex = canvasTex(
      128,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#c9bfae';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#7f654a';
        ctx.fillRect(0, 0, 10, h);
        ctx.fillRect(w - 10, 0, 10, h);
        ctx.fillStyle = 'rgba(42, 44, 74, 0.14)';
        for (let y = 0; y < h; y += 24) {
          ctx.fillRect(10, y, w - 20, 3);
        }
      },
      [1, 1]
    );
    sharedWaterMat = toonMapped(waterTex, { roadSheen: true });
    sharedBankMat = toonMapped(bankTex);
    sharedBridgeDeckMat = toonMapped(bridgeTex);
  }
  return { waterMat: sharedWaterMat, bankMat: sharedBankMat, bridgeDeckMat: sharedBridgeDeckMat };
}

const CATEGORY_PALETTES = {
  station: ['#cf856b', '#e2d7c5'],
  public: ['#cf856b', '#e5ded0'],
  school: ['#e6d2b5', '#d6b896'],
  commercial: ['#bcccd6', '#f2eadc'],
  shop: ['#f2eadc', '#e6d6be'],
  residential: ['#ece6d8', '#e3dcd0', '#d8d1c4', '#f1ede3'],
};

function shapeFromXZ(pts) {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], -pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    s.lineTo(pts[i][0], -pts[i][1]);
  }
  s.closePath();
  return s;
}

function prepForMerge(geo, { keepUv = false } = {}) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (!keepUv && g.attributes.uv) g.deleteAttribute('uv');
  if (keepUv && !g.attributes.uv) {
    const count = g.attributes.position.count;
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(count * 2), 2));
  }
  if (!g.attributes.normal) g.computeVertexNormals();
  return g;
}

function buildStreetSign(text, x, z, color, parent, disposables) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  block(0, 1.75, 0, 0.14, 3.5, 0.14, '#7d8691', 0.015, g);
  const tex = canvasTex(360, 100, (ctx, w, h) => {
    ctx.fillStyle = color;
    ctx.fillRect(4, 4, w - 8, h - 8);
    ctx.strokeStyle = '#f8f6ee';
    ctx.lineWidth = 5;
    ctx.strokeRect(9, 9, w - 18, h - 18);
    ctx.font = '900 36px "Noto Sans TC", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2 + 1);
  });
  const mat = basic({ map: tex });
  mat.side = THREE.DoubleSide;
  const board = plane(3.1, 0.86, mat, 0, 3.22, 0, 0, 0, g);
  disposables.textures.push(tex);
  disposables.materials.push(mat);
  disposables.geometries.push(board.geometry);
  circC(x, z, 0.15);
  parent.add(g);
}

/**
 * 依 OSM 幹道節點自動於所有開放生活圈主要路口配置路口柏油襯墊、黃色網狀線與斑馬線／停止線，並回傳路口幾何清單
 */
function addIntersectionDetails(roads, parent, disposables, zoneId) {
  const nodeMap = new Map();
  const addArm = (x, z, ux, uz, width, armLen) => {
    const key = `${Math.round(x / 3) * 3},${Math.round(z / 3) * 3}`;
    let entry = nodeMap.get(key);
    if (!entry) {
      entry = { x, z, arms: [] };
      nodeMap.set(key, entry);
    }
    const duplicateAngle = entry.arms.find((a) => a.ux * ux + a.uz * uz > 0.94);
    if (!duplicateAngle) {
      entry.arms.push({ ux, uz, width, segLen: armLen });
    } else {
      duplicateAngle.width = Math.max(duplicateAngle.width, width);
      duplicateAngle.segLen = Math.max(duplicateAngle.segLen, armLen);
    }
  };

  const walkArm = (pts, startIdx, dir) => {
    const origin = pts[startIdx];
    let dist = 0;
    let target = origin;
    for (let i = startIdx; dir > 0 ? i < pts.length - 1 : i > 0; i += dir) {
      const a = pts[i];
      const b = pts[i + dir];
      dist += Math.hypot(b[0] - a[0], b[1] - a[1]);
      target = b;
      if (dist >= 14) break;
    }
    const dx = target[0] - origin[0];
    const dz = target[1] - origin[1];
    const chord = Math.hypot(dx, dz);
    if (chord < 3 || dist < 6) return null;
    return { ux: dx / chord, uz: dz / chord, len: dist };
  };

  for (const road of roads) {
    if (road.isBridge || road.width < 5.5) continue;
    const pts = road.points || [];
    if (pts.length < 2) continue;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (i < pts.length - 1) {
        const arm = walkArm(pts, i, 1);
        if (arm) addArm(p[0], p[1], arm.ux, arm.uz, road.width, arm.len);
      }
      if (i > 0) {
        const arm = walkArm(pts, i, -1);
        if (arm) addArm(p[0], p[1], arm.ux, arm.uz, road.width, arm.len);
      }
    }
  }

  const yellowBoxRes = createYellowBoxMaterial();
  disposables.materials.push(yellowBoxRes.mat);
  disposables.textures.push(yellowBoxRes.tex);

  const junctionPadMat = toon('#3a404d');
  disposables.materials.push(junctionPadMat);

  const placedNodes = [];
  for (const node of nodeMap.values()) {
    if (node.arms.length < 3) continue;
    const maxW = Math.max(...node.arms.map((a) => a.width));
    if (maxW < 8.5) continue;
    if (placedNodes.some((p) => Math.hypot(node.x - p.x, node.z - p.z) < 22)) {
      continue;
    }

    const padSize = Math.min(Math.max(maxW * 1.15, 11.5), 18);
    placedNodes.push({ x: node.x, z: node.z, radius: padSize * 0.55 });

    // 路口柏油中央圓順墊片（避免多條道路斜交產生鋸齒接縫）
    const pad = flat(padSize, padSize, junctionPadMat, node.x, 0.0156, node.z, parent);
    pad.rotation.z = Math.atan2(node.arms[0].ux, node.arms[0].uz);
    disposables.geometries.push(pad.geometry);

    // 大型四向幹道口鋪設台灣黃色網狀線
    if (node.arms.length >= 4 && maxW >= 11) {
      const boxMesh = flat(maxW * 0.85, maxW * 0.85, yellowBoxRes.mat, node.x, 0.0168, node.z, parent);
      boxMesh.rotation.z = Math.atan2(node.arms[0].ux, node.arms[0].uz);
      boxMesh.receiveShadow = false;
      disposables.geometries.push(boxMesh.geometry);
    }

    const nearDaanMajor =
      zoneId === 'daan' &&
      DAAN_MAJOR_INTERSECTIONS.some((ix) => Math.hypot(node.x - ix.x, node.z - ix.z) < 34);
    if (nearDaanMajor) continue;

    for (const arm of node.arms.slice(0, 4)) {
      if (arm.width < 5.5 || arm.segLen < 8) continue;
      const setback = Math.min(Math.max(arm.width * 0.65, 6.2), 11.2);
      const cx = node.x + arm.ux * setback;
      const cz = node.z + arm.uz * setback;
      const yaw = Math.atan2(arm.ux, arm.uz);
      addCrosswalk(cx, cz, arm.width * 0.94, 3.0, yaw, parent, disposables, 0.02);
    }
  }

  return placedNodes;
}

function buildMinhuiParkProps(parent) {
  flat(3.0, 26, '#dccdb5', 3.5, 0.028, 3.5, parent);
  flat(30, 3.0, '#dccdb5', 3.5, 0.029, 3.5, parent);

  block(-10.5, 0.9, -10.5, 2.8, 1.8, 0.55, '#a6a8ac', 0.03, parent);
  nameSign('民輝公園', -10.5, 1.05, -10.2, '+z', {
    w: 2.3,
    h: 0.62,
    color: '#232a4d',
    plate: '#ece6d8',
    parent,
  });
  boxC(-11.9, -9.1, -10.8, -10.2);

  const trees = [
    [-12.5, -4.5, 1.0],
    [-12.5, 14.5, 1.1],
    [-3.5, 16.5, 0.95],
    [18.5, 15.0, 1.05],
    [19.5, -10.0, 1.0],
    [3.5, -11.5, 0.9],
  ];
  for (const [tx, tz, ts] of trees) {
    toonTree(tx, tz, ts, parent);
  }

  for (const [bx, bz] of [
    [-4.5, -5.2],
    [8.2, 11.5],
  ]) {
    block(bx, 0.42, bz, 2.2, 0.44, 0.65, '#a57a4f', 0.02, parent);
    block(bx, 0.78, bz - 0.28, 2.2, 0.36, 0.1, '#8a6a42', 0.015, parent);
    boxC(bx - 1.1, bx + 1.1, bz - 0.35, bz + 0.35, { maxY: 0.9 });
  }

  const px = -8.5;
  const pz = 10.5;
  block(px, 0.8, pz, 1.6, 1.6, 1.6, '#f0c94a', 0.025, parent);
  block(px, 2.2, pz, 1.85, 0.3, 1.85, '#d8433f', 0.025, parent);
  const slideGeo = new THREE.BoxGeometry(0.95, 0.16, 2.2);
  const slide = new THREE.Mesh(slideGeo, toon('#2fc4ae'));
  slide.position.set(px + 1.45, 0.72, pz);
  slide.rotation.y = Math.PI / 2;
  slide.rotation.x = 0.58;
  slide.castShadow = true;
  slide.receiveShadow = true;
  parent.add(slide);
  boxC(px - 0.85, px + 2.2, pz - 0.85, pz + 0.85);
}

function addLandmarkRooftopBadges(buildings, replacedOsmIds, parent, disposables) {
  const named = [];
  for (const b of buildings) {
    if (!b.name || replacedOsmIds.has(b.id) || ALWAYS_SKIP_OSM_IDS.has(b.id)) continue;
    const [x0, x1, z0, z1] = b.bbox;
    const area = (x1 - x0) * (z1 - z0);
    named.push({ b, area, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2 });
  }
  named.sort((a, b) => b.area - a.area);

  for (const item of named.slice(0, 16)) {
    const { b, cx, cz } = item;
    const label = b.name.length > 10 ? `${b.name.slice(0, 9)}…` : b.name;
    const plateColor =
      b.category === 'station'
        ? '#1f3c8f'
        : b.category === 'school'
          ? '#2f6f4f'
          : b.category === 'commercial' || b.category === 'shop'
            ? '#c69b3c'
            : '#3f3a36';
    const w = Math.min(8.5, Math.max(2.8, label.length * 0.72));
    const sign = nameSign(label, cx, b.height + 1.35, cz, '+z', {
      w,
      h: 0.9,
      color: '#ffffff',
      plate: plateColor,
      parent,
    });
    sign.material.side = THREE.DoubleSide;
    disposables.geometries.push(sign.geometry);
    disposables.materials.push(sign.material);
    if (sign.material.map) disposables.textures.push(sign.material.map);
  }
}

function buildZoneBoundaryBarriers(zoneId, parent, disposables) {
  const segments = getZoneOuterBoundarySegments(zoneId);
  if (segments.length === 0) return;

  const hazardTex = canvasTex(
    128,
    64,
    (ctx, w, h) => {
      ctx.fillStyle = '#f0c94a';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#232a4d';
      for (let x = -h; x < w + h; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 16, 0);
        ctx.lineTo(x - 12, h);
        ctx.lineTo(x - 28, h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.strokeStyle = '#2a2c4a';
      ctx.lineWidth = 4;
      ctx.strokeRect(0, 0, w, h);
    },
    [1, 1]
  );
  const railMat = new THREE.MeshToonMaterial({ map: hazardTex, gradientMap: GRAD });
  const postMat = toon('#232a4d');
  const capMat = toon('#f0c94a');
  disposables.textures.push(hazardTex);
  disposables.materials.push(railMat);

  const railGeos = [];
  const postGeos = [];
  const capGeos = [];

  for (const seg of segments) {
    const outX = seg.side === 'w' ? -0.48 : seg.side === 'e' ? 0.48 : 0;
    const outZ = seg.side === 'n' ? -0.48 : seg.side === 's' ? 0.48 : 0;
    const x1 = seg.x1 + outX;
    const z1 = seg.z1 + outZ;
    const x2 = seg.x2 + outX;
    const z2 = seg.z2 + outZ;
    const len = Math.hypot(x2 - x1, z2 - z1);
    if (len < 2) continue;

    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    const horizontal = seg.side === 'n' || seg.side === 's';
    const rg = prepForMerge(
      new THREE.BoxGeometry(horizontal ? len : 0.22, 0.34, horizontal ? 0.22 : len),
      { keepUv: true }
    );
    const uvAttr = rg.attributes.uv;
    if (uvAttr) {
      const rep = Math.max(1, len / 4);
      for (let i = 0; i < uvAttr.count; i++) {
        uvAttr.setX(i, uvAttr.getX(i) * rep);
      }
    }
    rg.translate(cx, 0.56, cz);
    railGeos.push(rg);

    const postCount = Math.max(2, Math.floor(len / 32) + 1);
    for (let i = 0; i < postCount; i++) {
      const t = i / (postCount - 1);
      const px = x1 + (x2 - x1) * t;
      const pz = z1 + (z2 - z1) * t;
      const pg = prepForMerge(new THREE.BoxGeometry(0.34, 0.96, 0.34));
      pg.translate(px, 0.48, pz);
      postGeos.push(pg);
      const cg = prepForMerge(new THREE.BoxGeometry(0.4, 0.16, 0.4));
      cg.translate(px, 1.02, pz);
      capGeos.push(cg);
    }
  }

  if (railGeos.length > 0) {
    const mergedRail = mergeGeometries(railGeos, false);
    for (const g of railGeos) g.dispose();
    if (mergedRail) {
      const m = new THREE.Mesh(mergedRail, railMat);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      disposables.geometries.push(mergedRail);
    }
  }
  if (postGeos.length > 0) {
    const mergedPost = mergeGeometries(postGeos, false);
    for (const g of postGeos) g.dispose();
    if (mergedPost) {
      const m = new THREE.Mesh(mergedPost, postMat);
      m.castShadow = true;
      parent.add(m);
      disposables.geometries.push(mergedPost);
    }
  }
  if (capGeos.length > 0) {
    const mergedCap = mergeGeometries(capGeos, false);
    for (const g of capGeos) g.dispose();
    if (mergedCap) {
      const m = new THREE.Mesh(mergedCap, capMat);
      parent.add(m);
      disposables.geometries.push(mergedCap);
    }
  }
}

export function buildZoneGroup(zoneData, { replacedOsmIds = new Set(), targetScene = scene } = {}) {
  const zoneId = zoneData.id || 'daan';
  const group = new THREE.Group();
  group.name = `zone-${zoneId}`;
  targetScene.add(group);

  const disposables = {
    geometries: [],
    materials: [],
    textures: [],
  };
  const zoneResult = { interactions: [] };

  const [minX, maxX, minZ, maxZ] = zoneData.bbox;
  const cx = (minX + maxX) / 2;
  const cz = (minZ + maxZ) / 2;
  const spanW = maxX - minX;
  const spanD = maxZ - minZ;

  withZoneCollision(zoneId, () => {
    // 1. 區域外圍草地襯底（非大安區時提供陸地草坪底襯，依索引分層避免交界 Z-fighting）與精準對齊 bbox 的街廓底板
    if (zoneId !== 'daan') {
      const zoneIdx = Math.max(0, ZONES_MANIFEST.findIndex((z) => z.id === zoneId));
      const grassY = -0.055 - zoneIdx * 0.002;
      const grassBase = flat(spanW + 284, spanD + 284, '#8ec865', cx, grassY, cz, group);
      disposables.geometries.push(grassBase.geometry);
    }
    const streetBase = flat(spanW, spanD, '#dcd6ca', cx, -0.02, cz, group);
    disposables.geometries.push(streetBase.geometry);

    // 2. 帶 UV 路面貼圖的道路網、立體高架人行道（含緣石與導盲磚）與橋梁
    const majorSegs = [];
    const tertiarySegs = [];
    const alleySegs = [];
    const footSegs = [];
    const bridgeSegs = [];
    const arterialSegs = [];

    for (const road of zoneData.roads || []) {
      let target = alleySegs;
      if (road.isBridge) target = bridgeSegs;
      else if (road.width >= 11) target = majorSegs;
      else if (road.width >= 9) target = tertiarySegs;
      else if (road.width <= 3) target = footSegs;

      const hasRaisedSidewalk = !road.isBridge && road.width >= 9;
      for (let i = 0; i < road.points.length - 1; i++) {
        const seg = { a: road.points[i], b: road.points[i + 1], width: road.width };
        target.push(seg);
        if (hasRaisedSidewalk) arterialSegs.push(seg);
      }
    }

    const roadMats = getSharedRoadMaterials();
    const { waterMat, bankMat, bridgeDeckMat } = getTerrainMaterials();

    // 溪流與河岸護坡地形（小坑溪、指南溪、大坑溪）
    const waterSegs = [];
    const bankSegs = [];
    for (const ww of zoneData.waterways || []) {
      for (let i = 0; i < ww.points.length - 1; i++) {
        waterSegs.push({ a: ww.points[i], b: ww.points[i + 1], width: ww.width });
        bankSegs.push({ a: ww.points[i], b: ww.points[i + 1], width: ww.width + 2.4 });
      }
    }
    const bankMesh = buildTexturedRibbonMesh(bankSegs, 0.004, bankMat, { tileLength: 6 });
    if (bankMesh) {
      group.add(bankMesh);
      disposables.geometries.push(bankMesh.geometry);
    }
    const waterMesh = buildTexturedRibbonMesh(waterSegs, 0.009, waterMat, { tileLength: 8 });
    if (waterMesh) {
      group.add(waterMesh);
      disposables.geometries.push(waterMesh.geometry);
    }

    for (const [segs, y, mat, tileLen] of [
      [majorSegs, 0.015, roadMats.major, 14],
      [tertiarySegs, 0.014, roadMats.tertiary, 12],
      [alleySegs, 0.012, roadMats.alley, 8],
      [footSegs, 0.018, roadMats.sidewalk, 4],
      [bridgeSegs, 0.024, bridgeDeckMat, 5],
    ]) {
      const m = buildTexturedRibbonMesh(segs, y, mat, { tileLength: tileLen });
      if (m) {
        group.add(m);
        disposables.geometries.push(m.geometry);
      }
    }

    // 先配置路口襯墊、黃色網狀線與斑馬線／停止線，再沿非路口幹道建立立體 3D 人行道與車阻
    const intersections = addIntersectionDetails(zoneData.roads || [], group, disposables, zoneId);
    const raisedSidewalk = buildRaisedSidewalkMeshes(arterialSegs, {
      curbHeight: 0.08,
      sidewalkWidth: 2.1,
      topMat: roadMats.sidewalkTop,
      curbMat: roadMats.sidewalkCurb,
      intersections,
    });
    group.add(raisedSidewalk.group);
    disposables.geometries.push(...raisedSidewalk.geometries);
    disposables.materials.push(...raisedSidewalk.materials);

    const bollards = buildRoadsideBollardsMesh(majorSegs, {
      spacing: 28,
      curbHeight: 0.08,
      intersections,
    });
    group.add(bollards.group);
    disposables.geometries.push(...bollards.geometries);
    disposables.materials.push(...bollards.materials);

    // 3. 合併公園與山坡林地、自然樹叢
    const parkGeos = [];
    for (const park of zoneData.parks || []) {
      const g = prepForMerge(new THREE.ShapeGeometry(shapeFromXZ(park.polygon)));
      g.rotateX(-Math.PI / 2);
      parkGeos.push(g);
    }
    if (parkGeos.length > 0) {
      const mergedParks = mergeGeometries(parkGeos, false);
      for (const g of parkGeos) g.dispose();
      if (mergedParks) {
        const pm = new THREE.Mesh(mergedParks, toon('#86c35a'));
        pm.position.y = 0.022;
        pm.receiveShadow = true;
        group.add(pm);
        disposables.geometries.push(mergedParks);
      }
    }

    const woodGeos = [];
    for (const wood of zoneData.woods || []) {
      const g = prepForMerge(new THREE.ShapeGeometry(shapeFromXZ(wood.polygon)));
      g.rotateX(-Math.PI / 2);
      woodGeos.push(g);
    }
    if (woodGeos.length > 0) {
      const mergedWoods = mergeGeometries(woodGeos, false);
      for (const g of woodGeos) g.dispose();
      if (mergedWoods) {
        const wm = new THREE.Mesh(mergedWoods, toon('#6aa84f'));
        wm.position.y = 0.016;
        wm.receiveShadow = true;
        group.add(wm);
        disposables.geometries.push(mergedWoods);
      }

      // 依大型林坡區域散佈最多 16 棵低面數賽璐珞喬木（檢查避開道路與建物，卸載分區時隨 group 移除）
      const woodCandidates = (zoneData.woods || [])
        .map((w) => {
          const [x0, x1, z0, z1] = w.bbox;
          return {
            cx: (x0 + x1) / 2,
            cz: (z0 + z1) / 2,
            area: (x1 - x0) * (z1 - z0),
          };
        })
        .sort((a, b) => b.area - a.area)
        .slice(0, 16);

      for (const item of woodCandidates) {
        let blocked = false;
        for (const r of zoneData.roads || []) {
          for (const [rx, rz] of r.points) {
            if (Math.hypot(item.cx - rx, item.cz - rz) < r.width / 2 + 2.5) {
              blocked = true;
              break;
            }
          }
          if (blocked) break;
        }
        if (blocked) continue;
        for (const b of zoneData.buildings || []) {
          const [bx0, bx1, bz0, bz1] = b.bbox;
          if (item.cx >= bx0 - 2 && item.cx <= bx1 + 2 && item.cz >= bz0 - 2 && item.cz <= bz1 + 2) {
            blocked = true;
            break;
          }
        }
        if (!blocked) {
          toonTree(item.cx, item.cz, 1.1, group);
        }
      }
    }

    // 4. 依建築分類合併帶窗格立面紋理的賽璐珞建築＋純色屋頂蓋＋描邊＋區域碰撞
    const wallBuckets = new Map();
    const roofCapGeos = [];
    const outlineWallGeos = [];

    (zoneData.buildings || []).forEach((b, idx) => {
      if (replacedOsmIds.has(b.id) || ALWAYS_SKIP_OSM_IDS.has(b.id)) return;
      const palette = CATEGORY_PALETTES[b.category] || CATEGORY_PALETTES.residential;
      const color = palette[idx % palette.length];
      const texGroup =
        b.category === 'commercial' || b.category === 'station' || b.category === 'shop'
          ? 'commercial'
          : b.category === 'school' || b.category === 'public'
            ? 'school'
            : 'residential';
      const bucketKey = `${texGroup}:${color}`;
      if (!wallBuckets.has(bucketKey)) {
        wallBuckets.set(bucketKey, { texGroup, color, geos: [] });
      }

      const shape = shapeFromXZ(b.polygon);
      const wallGeo = prepForMerge(
        new THREE.ExtrudeGeometry(shape, {
          depth: b.height,
          bevelEnabled: false,
        }),
        { keepUv: true }
      );
      wallGeo.rotateX(-Math.PI / 2);
      wallBuckets.get(bucketKey).geos.push(wallGeo);

      const roofGeo = prepForMerge(new THREE.ShapeGeometry(shape));
      roofGeo.rotateX(-Math.PI / 2);
      roofGeo.translate(0, b.height + 0.025, 0);
      roofCapGeos.push(roofGeo);

      const outGeo = prepForMerge(
        new THREE.ExtrudeGeometry(shape, {
          depth: b.height,
          bevelEnabled: false,
        }),
        { keepUv: false }
      );
      outGeo.rotateX(-Math.PI / 2);
      outlineWallGeos.push(outGeo);

      polyC(b.polygon, b.bbox);
    });

    for (const { texGroup, color, geos } of wallBuckets.values()) {
      if (geos.length === 0) continue;
      const merged = mergeGeometries(geos, false);
      for (const g of geos) g.dispose();
      if (!merged) continue;
      const mat = toonMapped(getSharedFacadePalette(texGroup), { color });
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      disposables.geometries.push(merged);
      disposables.materials.push(mat);
    }

    if (roofCapGeos.length > 0) {
      const mergedRoofs = mergeGeometries(roofCapGeos, false);
      for (const g of roofCapGeos) g.dispose();
      if (mergedRoofs) {
        const roofMesh = new THREE.Mesh(mergedRoofs, toon('#cfc8bc'));
        roofMesh.castShadow = true;
        roofMesh.receiveShadow = true;
        group.add(roofMesh);
        disposables.geometries.push(mergedRoofs);
      }
    }

    if (outlineWallGeos.length > 0) {
      const fullBuildings = mergeGeometries(outlineWallGeos, false);
      for (const g of outlineWallGeos) g.dispose();
      if (fullBuildings) {
        const edges = new THREE.EdgesGeometry(fullBuildings, 28);
        fullBuildings.dispose();
        const line = new THREE.LineSegments(edges, ENV_LINE_OUT);
        group.add(line);
        disposables.geometries.push(edges);
      }
    }

    // 5. 路名指示牌
    for (const lbl of zoneData.streetLabels || []) {
      const isAlley = lbl.name.includes('巷') || lbl.name.includes('弄');
      const offset = isAlley ? 2.8 : 7.2;
      buildStreetSign(
        lbl.name,
        lbl.x + offset,
        lbl.z - offset * 0.4,
        isAlley ? '#2f6f4f' : '#1f3c8f',
        group,
        disposables
      );
    }

    // 6. 大安區專屬：民輝公園細節與街區安全島/路燈/紅綠燈；其餘區域：重點建築地標看板
    if (zoneId === 'daan') {
      buildMinhuiParkProps(group);
      buildStreetFurniture(group);
    } else {
      addLandmarkRooftopBadges(zoneData.buildings || [], replacedOsmIds, group, disposables);
    }

    // 7. 分區便利商店（7-ELEVEN / 全家 / 萊爾富 / OKmart）自動擬真店面與互動
    const interactions = buildZoneConvenienceStores(
      zoneData.convenienceStores || [],
      group,
      disposables
    );

    // 7.5 台灣街景微細節（遮雨棚、鐵窗、冷氣、水塔、電線桿與懸垂電線）
    buildTaiwanZoneDetails({
      zoneId,
      roads: zoneData.roads || [],
      buildings: zoneData.buildings || [],
      replacedOsmIds,
      intersections,
      parent: group,
      disposables,
    });

    // 8. 未開放／未建模區外圍警戒護欄與界樁（相鄰已建模分區自動留空互通）
    buildZoneBoundaryBarriers(zoneId, group, disposables);

    zoneResult.interactions = interactions;
  });

  function dispose() {
    targetScene.remove(group);
    for (const geo of disposables.geometries) geo?.dispose?.();
    for (const tex of disposables.textures) tex?.dispose?.();
    for (const mat of disposables.materials) mat?.dispose?.();
  }

  return { group, dispose, interactions: zoneResult.interactions };
}
