/**
 * 室內空間建構套件（支援 1F～12F 封閉室內＋露天 RF 頂樓＋分層店面／照片客製／擺設系統，每層皆獨立由室外進入且可直接回到門口）
 */
import * as THREE from 'three';
import { boxC } from '../core/collision.js';
import { GRAD, basic, block, canvasTex, flat, mk, plane, toon } from '../render/kit.js';
import { nameSign } from './building-kit.js';
import { buildInteriorProp } from './interior-props.js';

export const FLOOR_HEIGHT = 3.4;

const WATER_TANK_GEO = new THREE.CylinderGeometry(0.65, 0.65, 1.5, 14);
const TANK_LEG_GEO = new THREE.CylinderGeometry(0.06, 0.06, 0.5, 8);
const POT_GEO = new THREE.CylinderGeometry(0.28, 0.22, 0.42, 10);
const PLANT_GEO = new THREE.IcosahedronGeometry(0.42, 1);

function normalizeFloorKey(key) {
  const s = String(key ?? '').trim().toUpperCase();
  if (s === 'RF' || s === 'ROOF' || s === '頂樓') return 'RF';
  const n = Number.parseInt(s.replace(/F$/i, ''), 10);
  return Number.isFinite(n) && n >= 1 ? String(n) : '1';
}

function buildShopFloorContent(fg, { floorKey, floorNum, baseY, halfW, halfD, stairX0, accentColor, cfg, floorLabel, objectName }) {
  const shopAccent = cfg.accentColor || '#2f6f4f';
  const shopName = cfg.signText || cfg.label || `${objectName}・${floorLabel}店面`;

  // 店面招牌與暖色營業燈條
  nameSign(shopName, -1.5, baseY + 2.88, -halfD + 0.18, '+z', {
    w: Math.min(halfW * 2 - 5.5, Math.max(2.6, shopName.length * 0.68)),
    h: 0.62,
    color: '#ffffff',
    plate: shopAccent,
    parent: fg,
  });

  // 1. 左側收銀吧台＋甜點展示櫃
  const counterX = -halfW + 1.65;
  buildInteriorProp('counter', {
    x: counterX,
    y: baseY,
    z: -1.6,
    rotY: Math.PI / 2,
    parent: fg,
  });
  buildInteriorProp('display-case', {
    x: counterX,
    y: baseY,
    z: 0.9,
    rotY: Math.PI / 2,
    parent: fg,
  });

  // 2. 後牆商品陳列貨架
  const shelfX = Math.min(-0.6, stairX0 - 2.3);
  buildInteriorProp('shelf', {
    x: shelfX,
    y: baseY,
    z: -halfD + 0.85,
    rotY: 0,
    parent: fg,
  });

  // 3. 客席區（靠中右）與立式看板（1F 避開大門動線）
  const seatZ = floorNum === 1 ? -0.4 : 0.6;
  buildInteriorProp('table', { x: -1.4, y: baseY, z: seatZ, parent: fg });
  buildInteriorProp('chair', { x: -2.4, y: baseY, z: seatZ, rotY: Math.PI / 2, parent: fg });
  buildInteriorProp('chair', { x: -0.4, y: baseY, z: seatZ, rotY: -Math.PI / 2, parent: fg });
  buildInteriorProp('sign-board', {
    x: -halfW + 1.5,
    y: baseY,
    z: halfD - 1.5,
    rotY: 0.4,
    label: cfg.boardText || '招牌熱賣',
    parent: fg,
  });

  const shopText =
    cfg.description ||
    `歡迎來到「${shopName}」！本樓層為店面空間，設有吧台、玻璃展示櫃、商品貨架與內用座位區。${cfg.hasPhotos ? '\n（本樓層已附照片圖資，可隨時精雕外觀與陳設）' : ''}`;

  return {
    id: `shop-interact-${floorKey}`,
    floor: floorKey,
    minY: baseY - 0.5,
    maxY: baseY + FLOOR_HEIGHT - 0.3,
    label: `查看 ${floorLabel} 店面介紹（${cfg.label || '店面'}）`,
    position: [counterX + 1.4, -0.4],
    radius: 2.8,
    onInteract: ({ openDialog }) => {
      openDialog({
        title: `${objectName}・${floorLabel}（${cfg.label || '店面'}）`,
        text: shopText,
      });
    },
  };
}

function buildDefaultFloorContent(fg, { f, floorKey, floorLabel, baseY, halfW, halfD, stairX0, accentColor, objectName, cfg }) {
  if (f === 0) {
    const titleText = cfg.signText || cfg.label || objectName;
    nameSign(titleText, -1.5, 2.95, -halfD + 0.18, '+z', {
      w: Math.min(halfW * 2 - 6, Math.max(2.6, titleText.length * 0.72)),
      h: 0.68,
      parent: fg,
    });
    const counterX = -halfW + 1.55;
    block(counterX, 0.52, -0.8, 1.2, 1.04, 3.2, '#8a6a42', 0.02, fg);
    block(counterX, 1.07, -0.8, 1.32, 0.08, 3.32, '#f4f0e4', 0.015, fg);
    boxC(counterX - 0.65, counterX + 0.65, -2.45, 0.85, { minY: 0, maxY: 1.4 });

    block(-1.6, 0.74, 0.6, 1.5, 0.08, 1.1, '#a57a4f', 0.015, fg);
    block(-1.6, 0.37, 0.6, 0.2, 0.74, 0.2, '#3f3a36', 0.01, fg);
    boxC(-2.4, -0.8, 0.0, 1.2, { minY: 0, maxY: 1.0 });
    return null;
  }

  // 2F 以上預設配置（無提供圖資時的預設住家/辦公佈置）
  const color = cfg.accentColor || accentColor;
  if (cfg.type === 'living') {
    buildInteriorProp('rug', { x: -1.6, y: baseY, z: 0.2, parent: fg });
    buildInteriorProp('sofa', { x: -1.6, y: baseY, z: -1.2, parent: fg });
    buildInteriorProp('table', { x: -1.6, y: baseY, z: 0.4, parent: fg });
    buildInteriorProp('plant', { x: -halfW + 1.2, y: baseY, z: -halfD + 1.2, parent: fg });
  } else if (cfg.type === 'office' || cfg.type === 'study') {
    buildInteriorProp('desk', { x: -halfW + 2.0, y: baseY, z: -1.2, rotY: Math.PI / 2, parent: fg });
    buildInteriorProp('bookshelf', { x: Math.min(-0.8, stairX0 - 2.2), y: baseY, z: -halfD + 0.85, parent: fg });
    buildInteriorProp('lamp', { x: -halfW + 1.2, y: baseY, z: 1.4, parent: fg });
  } else {
    block(-halfW + 1.5, baseY + 0.4, -1.2, 1.1, 0.8, 2.6, color, 0.018, fg);
    boxC(-halfW + 0.9, -halfW + 2.1, -2.5, 0.1, { minY: baseY - 0.1, maxY: baseY + 1.4 });
  }

  if (cfg.label || cfg.description) {
    return {
      id: `floor-info-${floorKey}`,
      floor: floorKey,
      minY: baseY - 0.5,
      maxY: baseY + FLOOR_HEIGHT - 0.3,
      label: `查看 ${floorLabel} 空間資訊（${cfg.label || '室內'}）`,
      position: [-halfW + 2.2, -0.8],
      radius: 2.6,
      onInteract: ({ openDialog }) => {
        openDialog({
          title: `${objectName}・${floorLabel}`,
          text:
            cfg.description ||
            `這裡是「${objectName}」的 ${floorLabel}（${cfg.label || '標準配置'}）。`,
        });
      },
    };
  }
  return null;
}

export function buildStandardInterior(
  roomScene,
  {
    name = '室內空間',
    width = 12,
    depth = 10,
    floors = 1,
    hasStairs = false,
    hasRooftop = false,
    wallColor = '#f4efe4',
    floorColor = '#d8c3a5',
    accentColor = '#2f6f4f',
    floorConfigs = {},
    floorProps = [],
  } = {}
) {
  const W = Math.max(12, width);
  const D = Math.max(10, depth);
  const halfW = W / 2;
  const halfD = D / 2;
  const indoorFloors = Math.max(1, Math.min(12, Number(floors) || 1));
  const roofEnabled = Boolean(hasRooftop);
  const totalLevels = roofEnabled ? indoorFloors + 1 : indoorFloors;
  const rooftopY = indoorFloors * FLOOR_HEIGHT;
  const wallH = roofEnabled ? rooftopY : rooftopY + 0.6;
  const wallT = 0.28;
  const usableRightX = halfW - 0.5;

  const normalizedConfigs = {};
  if (Array.isArray(floorConfigs)) {
    for (const item of floorConfigs) {
      if (!item) continue;
      normalizedConfigs[normalizeFloorKey(item.floor ?? item.level ?? '1')] = item;
    }
  } else if (floorConfigs && typeof floorConfigs === 'object') {
    for (const [k, v] of Object.entries(floorConfigs)) {
      if (v) normalizedConfigs[normalizeFloorKey(k)] = v;
    }
  }

  // 1. 地板格線與磨砂窗貼圖
  const floorTex = canvasTex(
    256,
    256,
    (g, w, h) => {
      g.fillStyle = floorColor;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(42, 44, 74, 0.14)';
      g.lineWidth = 4;
      for (let k = 0; k <= 256; k += 64) {
        g.beginPath();
        g.moveTo(k, 0);
        g.lineTo(k, h);
        g.stroke();
        g.beginPath();
        g.moveTo(0, k);
        g.lineTo(w, k);
        g.stroke();
      }
    },
    [Math.round(W / 3), Math.round(D / 3)]
  );
  const floorMat = new THREE.MeshToonMaterial({ map: floorTex, gradientMap: GRAD });

  const winTex = canvasTex(
    128,
    128,
    (g, w, h) => {
      g.fillStyle = '#f4f4ee';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#9fb3bd';
      g.fillRect(10, 12, w - 20, h - 24);
      g.fillStyle = 'rgba(255,255,255,0.32)';
      g.fillRect(10, 12, w - 20, 22);
    },
    [1, 1]
  );
  const winMat = basic({ map: winTex });

  // 2. 四面封閉連續外牆（每層皆在南牆內側獨立設置可回到大樓門口的出口）
  block(0, wallH / 2, -halfD, W, wallH, wallT, wallColor, 0.03, roomScene);
  boxC(-halfW, halfW, -halfD - wallT / 2, -halfD + wallT / 2);

  block(-halfW, wallH / 2, 0, wallT, wallH, D, wallColor, 0.03, roomScene);
  boxC(-halfW - wallT / 2, -halfW + wallT / 2, -halfD, halfD);

  block(halfW, wallH / 2, 0, wallT, wallH, D, wallColor, 0.03, roomScene);
  boxC(halfW - wallT / 2, halfW + wallT / 2, -halfD, halfD);

  block(0, wallH / 2, halfD, W, wallH, wallT, wallColor, 0.03, roomScene);
  boxC(-halfW, halfW, halfD - wallT / 2, halfD + wallT / 2);

  const floorGroups = [];
  const floorDirectory = [];
  const floorInteractions = [];
  const lightMat = toon('#fff6dc', { emissive: '#ffe6a8', emissiveIntensity: 0.65 });
  const glassDoorMat = toon('#9fb3bd', { transparent: true, opacity: 0.45 });

  function buildFloorExitDoor(fg, baseY, doorZ) {
    const doorHalf = 1.4;
    block(-doorHalf, baseY + 1.4, doorZ, 0.14, 2.8, 0.22, '#2f6f4f', 0.01, fg);
    block(doorHalf, baseY + 1.4, doorZ, 0.14, 2.8, 0.22, '#2f6f4f', 0.01, fg);
    block(0, baseY + 2.8, doorZ, doorHalf * 2 + 0.14, 0.16, 0.22, '#2f6f4f', 0.01, fg);
    plane(doorHalf * 2, 2.7, glassDoorMat, 0, baseY + 1.35, doorZ - 0.02, 0, Math.PI, fg);
    nameSign('EXIT 回到門口', 0, baseY + 2.95, doorZ - 0.14, '-z', {
      w: 2.6,
      h: 0.5,
      color: '#ffffff',
      plate: '#2f6f4f',
      parent: fg,
    });
    flat(2.6, 1.4, '#ffb627', 0, baseY + 0.02, halfD - 0.85, fg);
  }

  // 3. 多樓層＋頂樓配置（無樓梯，每層各自獨立且皆設有回到大樓門口的出口）
  for (let f = 0; f < totalLevels; f++) {
    const isRooftopLevel = roofEnabled && f === indoorFloors;
    const floorKey = isRooftopLevel ? 'RF' : String(f + 1);
    const floorLabel = isRooftopLevel ? 'RF 頂樓' : `${f + 1}F`;
    const cfg = normalizedConfigs[floorKey] || {};
    const fg = new THREE.Group();
    const baseY = f * FLOOR_HEIGHT;
    roomScene.add(fg);
    floorGroups.push(fg);

    const floorType = isRooftopLevel ? 'rooftop' : cfg.type || 'default';
    floorDirectory.push({
      key: floorKey,
      floorNumber: isRooftopLevel ? totalLevels : f + 1,
      label: floorLabel,
      type: floorType,
      name: cfg.label || (isRooftopLevel ? '露天頂樓' : floorType === 'shop' || floorType === 'cafe' ? '店面空間' : '標準空間'),
      hasPhotos: Boolean(cfg.hasPhotos),
      isCustom: typeof cfg.customBuilder === 'function',
      baseY,
    });

    const slabColor = isRooftopLevel ? '#c4c7c0' : cfg.floorColor || floorColor;

    // 完整樓板
    if (f === 0) {
      flat(W - 0.2, D - 0.2, floorMat, 0, baseY + 0.01, 0, fg);
    } else {
      block(0, baseY - 0.08, 0, W - 0.2, 0.16, D - 0.2, slabColor, 0.015, fg);
      if (!isRooftopLevel && !cfg.floorColor) {
        flat(W - 0.2, D - 0.2, floorMat, 0, baseY + 0.01, 0, fg);
      }
    }

    if (!isRooftopLevel) {
      block(-1.5, baseY + FLOOR_HEIGHT - 0.16, 0, 2.2, 0.08, 1.2, lightMat, 0, fg);
      plane(W - 0.2, D - 0.2, toon('#f4efe4'), 0, baseY + FLOOR_HEIGHT - 0.05, 0, Math.PI / 2, 0, fg);

      nameSign(floorLabel, halfW - 1.8, baseY + 2.15, -halfD + 0.18, '+z', {
        w: 1.35,
        h: 0.62,
        color: '#ffffff',
        plate: cfg.accentColor || accentColor,
        parent: fg,
      });
      plane(2.4, 1.4, winMat, -halfW + 0.18, baseY + 1.9, 0.4, 0, Math.PI / 2, fg);
      plane(2.4, 1.4, winMat, -halfW + 0.18, baseY + 1.9, -2.5, 0, Math.PI / 2, fg);
      buildFloorExitDoor(fg, baseY, halfD - wallT / 2 - 0.04);

      if (typeof cfg.customBuilder === 'function') {
        const customInteractions = cfg.customBuilder(fg, {
          floorKey,
          floorLabel,
          baseY,
          width: W,
          depth: D,
          halfW,
          halfD,
          stairX0: usableRightX,
          cfg,
        });
        if (Array.isArray(customInteractions)) {
          for (const it of customInteractions) {
            floorInteractions.push({
              floor: floorKey,
              minY: baseY - 0.5,
              maxY: baseY + FLOOR_HEIGHT - 0.3,
              ...it,
            });
          }
        }
      } else if (floorType === 'shop' || floorType === 'cafe') {
        const shopInteract = buildShopFloorContent(fg, {
          floorKey,
          floorNum: f + 1,
          floorLabel,
          baseY,
          halfW,
          halfD,
          stairX0: usableRightX,
          accentColor,
          cfg,
          objectName: name,
        });
        if (shopInteract) floorInteractions.push(shopInteract);
      } else {
        const defInteract = buildDefaultFloorContent(fg, {
          f,
          floorKey,
          floorLabel,
          baseY,
          halfW,
          halfD,
          stairX0: usableRightX,
          accentColor,
          objectName: name,
          cfg,
        });
        if (defInteract) floorInteractions.push(defInteract);
      }
    } else {
      // RF 露天頂樓（無樓梯間，南側設有回到大樓門口的出口）
      const paraH = 1.15;
      block(0, baseY + paraH / 2, -halfD, W, paraH, wallT, '#d6d2c8', 0.02, fg);
      block(0, baseY + paraH / 2, halfD, W, paraH, wallT, '#d6d2c8', 0.02, fg);
      block(-halfW, baseY + paraH / 2, 0, wallT, paraH, D, '#d6d2c8', 0.02, fg);
      block(halfW, baseY + paraH / 2, 0, wallT, paraH, D, '#d6d2c8', 0.02, fg);

      nameSign('RF 頂樓', 0, baseY + 1.55, -halfD + 0.22, '+z', {
        w: 2.1,
        h: 0.62,
        color: '#ffffff',
        plate: '#2f6f4f',
        parent: fg,
      });
      buildFloorExitDoor(fg, baseY, halfD - 0.24);

      const tankX = -halfW + 1.8;
      const tankZ = -halfD + 1.8;
      mk(WATER_TANK_GEO, '#b8bec4', tankX, baseY + 1.25, tankZ, { out: 0.02, parent: fg });
      mk(TANK_LEG_GEO, '#3f3a36', tankX - 0.35, baseY + 0.25, tankZ - 0.35, { parent: fg });
      mk(TANK_LEG_GEO, '#3f3a36', tankX + 0.35, baseY + 0.25, tankZ + 0.35, { parent: fg });
      boxC(tankX - 0.72, tankX + 0.72, tankZ - 0.72, tankZ + 0.72, {
        minY: baseY - 0.1,
        maxY: baseY + 2.5,
      });

      block(-1.5, baseY + 0.38, -halfD + 1.4, 2.4, 0.42, 0.7, '#a57a4f', 0.018, fg);
      boxC(-2.7, -0.3, -halfD + 1.05, -halfD + 1.75, { minY: baseY - 0.1, maxY: baseY + 1.2 });
      for (const pz of [-1.2, 1.8]) {
        mk(POT_GEO, '#c77563', -halfW + 1.1, baseY + 0.21, pz, { out: 0.015, parent: fg });
        mk(PLANT_GEO, '#5cb150', -halfW + 1.1, baseY + 0.7, pz, { out: 0.02, parent: fg });
        boxC(-halfW + 0.7, -halfW + 1.5, pz - 0.4, pz + 0.4, { minY: baseY - 0.1, maxY: baseY + 1.4 });
      }
    }

    // 樓層自訂擺設（來自 floorConfigs[key].props）
    if (Array.isArray(cfg.props)) {
      for (const p of cfg.props) {
        buildInteriorProp(p.type, {
          x: p.x ?? 0,
          y: baseY,
          z: p.z ?? 0,
          rotY: p.rotY ?? 0,
          label: p.label || '',
          parent: fg,
        });
      }
    }
  }

  // 額外傳入的 floorProps 陣列
  if (Array.isArray(floorProps)) {
    for (const p of floorProps) {
      if (!p) continue;
      const key = normalizeFloorKey(p.floor ?? 1);
      const idx = key === 'RF' ? (roofEnabled ? indoorFloors : indoorFloors - 1) : Math.max(0, Math.min(indoorFloors - 1, Number(key) - 1));
      const fg = floorGroups[idx];
      if (!fg) continue;
      buildInteriorProp(p.type, {
        x: p.x ?? 0,
        y: idx * FLOOR_HEIGHT,
        z: p.z ?? 0,
        rotY: p.rotY ?? 0,
        label: p.label || '',
        parent: fg,
      });
    }
  }

  function updateVisibility(playerY = 0) {
    const curFloor = Math.max(0, Math.min(totalLevels - 1, Math.round(playerY / FLOOR_HEIGHT)));
    floorGroups.forEach((g, idx) => {
      g.visible = idx === curFloor;
    });
  }

  function getFloorSpawn(targetFloor = 1) {
    const key = normalizeFloorKey(targetFloor);
    const entry = floorDirectory.find((d) => d.key === key) || floorDirectory[0];
    return {
      x: 0,
      y: entry?.baseY ?? 0,
      z: halfD - 1.6,
      yaw: Math.PI,
    };
  }

  function heightAt(_x, _z, currentY = 0) {
    const curFloor = Math.max(0, Math.min(totalLevels - 1, Math.round(currentY / FLOOR_HEIGHT)));
    return curFloor * FLOOR_HEIGHT;
  }

  updateVisibility(0);

  return {
    floorHeight: FLOOR_HEIGHT,
    floors: indoorFloors,
    hasRooftop: roofEnabled,
    rooftopY,
    totalLevels,
    floorDirectory,
    floorGroups,
    floorInteractions,
    getFloorSpawn,
    roomBounds: {
      minX: -halfW + 0.35,
      maxX: halfW - 0.35,
      minZ: -halfD + 0.35,
      maxZ: halfD - 0.35,
    },
    heightAt,
    updateVisibility,
    bounds: {
      minX: -halfW + 0.5,
      maxX: halfW - 0.5,
      minZ: -halfD + 0.5,
      maxZ: halfD - 0.5,
    },
    spawn: {
      x: 0,
      y: 0,
      z: halfD - 1.5,
      yaw: Math.PI,
    },
    exit: {
      pos: [0, halfD - 0.75],
      radius: 2.1,
    },
  };
}
