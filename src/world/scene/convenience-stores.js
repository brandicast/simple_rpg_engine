/**
 * 台北各區便利商店（7-ELEVEN、全家 FamilyMart、萊爾富 Hi-Life、OKmart）自動擬真賽璐珞店面建構器
 * 全程採用 toon() / basic() / canvasTex() 與 #2a2c4a 描邊，並將所有幾何／材質／貼圖登錄於區域 disposables 以利卸載釋放
 */
import * as THREE from 'three';
import { boxC } from '../../core/collision.js';
import { basic, block, canvasTex, plane, toon } from '../../render/kit.js';

const STORE_W = 5.6;
const STORE_H = 3.55;
const STORE_D = 2.4;

const BRAND_META = {
  '7-eleven': {
    label: '7-ELEVEN',
    stripeColors: ['#f47920', '#008060', '#ee1c25'],
    roofColor: '#f5f2ea',
    bodyColor: '#fbf8f1',
    trimColor: '#008060',
    tagLine: 'CITY CAFE・ATM・微波鮮食 24H',
  },
  familymart: {
    label: '全家 FamilyMart',
    stripeColors: ['#009944', '#ffffff', '#008cd6'],
    roofColor: '#f4f8f5',
    bodyColor: '#f8fbf9',
    trimColor: '#008cd6',
    tagLine: "Let's Café・Fami!ce 霜淇淋・網購取貨",
  },
  hilife: {
    label: '萊爾富 Hi-Life',
    stripeColors: ['#d71920', '#f7f5f0', '#b5151b'],
    roofColor: '#faf5f4',
    bodyColor: '#fcf9f7',
    trimColor: '#d71920',
    tagLine: 'Hi Café・Life-ET・24H 便利服務',
  },
  okmart: {
    label: 'OKmart',
    stripeColors: ['#e50012', '#6f747e', '#e50012'],
    roofColor: '#f6f6f7',
    bodyColor: '#fafafb',
    trimColor: '#e50012',
    tagLine: 'OK Café・哈燒炸雞・24H 超商',
  },
  other: {
    label: '便利商店',
    stripeColors: ['#2fc4ae', '#fffaef', '#1f3c8f'],
    roofColor: '#f5f4ee',
    bodyColor: '#faf8f2',
    trimColor: '#1f3c8f',
    tagLine: '24H 生活便利站・飲料零食・包裹代收',
  },
};

function drawBrandFasciaCanvas(ctx, w, h, brand) {
  if (brand === '7-eleven') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f47920';
    ctx.fillRect(0, 10, w, 26);
    ctx.fillStyle = '#008060';
    ctx.fillRect(0, 44, w, 40);
    ctx.fillStyle = '#ee1c25';
    ctx.fillRect(0, 92, w, 24);

    // 中央白色圓角識別牌＋7-ELEVEN 字樣
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(w / 2 - 150, 14, 300, 98);
    ctx.strokeStyle = '#2a2c4a';
    ctx.lineWidth = 4;
    ctx.strokeRect(w / 2 - 150, 14, 300, 98);

    ctx.fillStyle = '#f47920';
    ctx.font = '900 66px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('7', w / 2 - 130, 66);

    ctx.fillStyle = '#008060';
    ctx.font = '900 38px "Noto Sans TC", sans-serif';
    ctx.fillText('ELEVEN', w / 2 - 78, 64);

    ctx.fillStyle = '#ee1c25';
    ctx.fillRect(w / 2 - 80, 86, 198, 7);

    // 左右側 Open / 24H 標誌
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 22px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('24H', 48, 64);
    ctx.fillText('CITY CAFE', w - 76, 64);
    return;
  }

  if (brand === 'familymart') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#009944';
    ctx.fillRect(0, 0, w, 34);
    ctx.fillStyle = '#008cd6';
    ctx.fillRect(0, h - 32, w, 32);

    ctx.fillStyle = '#008cd6';
    ctx.font = '900 44px "M PLUS Rounded 1c", "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FamilyMart 全家', w / 2, h / 2 + 2);
    return;
  }

  if (brand === 'hilife') {
    ctx.fillStyle = '#d71920';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(10, 14, w - 20, h - 28);
    ctx.fillStyle = '#d71920';
    ctx.fillRect(26, 28, 70, 72);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 36px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Hi', 61, 66);
    ctx.fillStyle = '#d71920';
    ctx.font = '900 42px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Hi-Life 萊爾富', 114, h / 2 + 2);
    return;
  }

  if (brand === 'okmart') {
    ctx.fillStyle = '#5c6270';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 18, w, h - 36);
    ctx.fillStyle = '#e50012';
    ctx.beginPath();
    ctx.arc(82, h / 2, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 32px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('OK', 82, h / 2 + 2);
    ctx.fillStyle = '#e50012';
    ctx.font = '900 44px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('OKmart 超商', 138, h / 2 + 2);
    return;
  }

  ctx.fillStyle = '#1f3c8f';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#2fc4ae';
  ctx.fillRect(0, h - 20, w, 20);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 44px "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('24H 便利商店', w / 2, h / 2 - 4);
}

function drawBladeCanvas(ctx, w, h, brand) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#2a2c4a';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, w - 6, h - 6);

  if (brand === '7-eleven') {
    ctx.fillStyle = '#f47920';
    ctx.fillRect(6, 12, w - 12, 26);
    ctx.fillStyle = '#008060';
    ctx.fillRect(6, 44, w - 12, 68);
    ctx.fillStyle = '#ee1c25';
    ctx.fillRect(6, 118, w - 12, 24);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(20, 32, w - 40, 86);
    ctx.fillStyle = '#f47920';
    ctx.font = '900 54px "M PLUS Rounded 1c", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('7-11', w / 2, 76);
    ctx.fillStyle = '#232a4d';
    ctx.font = '900 24px "Noto Sans TC", sans-serif';
    ctx.fillText('OPEN 24H', w / 2, 166);
    return;
  }

  const meta = BRAND_META[brand] || BRAND_META.other;
  ctx.fillStyle = meta.stripeColors[0];
  ctx.fillRect(6, 6, w - 12, 42);
  ctx.fillStyle = meta.stripeColors[2];
  ctx.fillRect(6, h - 42, w - 12, 36);
  ctx.fillStyle = '#232a4d';
  ctx.font = '900 28px "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(meta.label.split(' ')[0], w / 2, h / 2 - 4);
  ctx.font = '900 20px "Noto Sans TC", sans-serif';
  ctx.fillText('24H', w / 2, h - 24);
}

function createZoneStoreAssets(disposables) {
  const map = new Map();
  const doorMat = toon('#353b4a');
  const glassMat = basic({ color: '#fff2cf', transparent: true, opacity: 0.72 });
  const interiorBackMat = basic({ color: '#ffe9b8' });
  const shelfMat = toon('#7e8494');
  const goodsMatA = toon('#ffb627');
  const goodsMatB = toon('#56b89e');
  const atmMat = toon('#3f6bb8');
  const outlineMat = new THREE.LineBasicMaterial({ color: '#2a2c4a' });
  disposables.materials.push(doorMat, glassMat, interiorBackMat, shelfMat, goodsMatA, goodsMatB, atmMat, outlineMat);

  function addTrackedBlock(parent, w, h, d, x, y, z, color) {
    const mesh = block(x, y, z, w, h, d, color, 0, parent);
    disposables.geometries.push(mesh.geometry);
    disposables.materials.push(mesh.material);
    return mesh;
  }

  function getBrandAssets(brand) {
    const key = BRAND_META[brand] ? brand : 'other';
    if (map.has(key)) return map.get(key);

    const fasciaTex = canvasTex(512, 128, (ctx, w, h) => drawBrandFasciaCanvas(ctx, w, h, key));
    const bladeTex = canvasTex(160, 192, (ctx, w, h) => drawBladeCanvas(ctx, w, h, key));
    const fasciaMat = basic({ map: fasciaTex });
    const bladeMat = basic({ map: bladeTex });
    bladeMat.side = THREE.DoubleSide;

    disposables.textures.push(fasciaTex, bladeTex);
    disposables.materials.push(fasciaMat, bladeMat);

    const meta = BRAND_META[key];
    const bodyMat = toon(meta.bodyColor);
    const roofMat = toon(meta.roofColor);
    const trimMat = toon(meta.trimColor);
    disposables.materials.push(bodyMat, roofMat, trimMat);

    const entry = { key, meta, fasciaMat, bladeMat, bodyMat, roofMat, trimMat };
    map.set(key, entry);
    return entry;
  }

  return {
    getBrandAssets,
    addTrackedBlock,
    doorMat,
    glassMat,
    interiorBackMat,
    shelfMat,
    goodsMatA,
    goodsMatB,
    atmMat,
  };
}

function buildOneStore(store, assets, parent, disposables) {
  const brandAssets = assets.getBrandAssets(store.brand);
  const g = new THREE.Group();
  g.position.set(store.x, 0, store.z);
  g.rotation.y = store.yaw || 0;
  parent.add(g);

  // 主體店鋪量體與挑高屋簷招牌帶
  assets.addTrackedBlock(g, STORE_W, STORE_H, STORE_D, 0, STORE_H / 2, 0, brandAssets.meta.bodyColor);
  assets.addTrackedBlock(g, STORE_W + 0.24, 0.24, STORE_D + 0.34, 0, STORE_H + 0.08, 0.08, brandAssets.meta.roofColor);

  // 店面發光玻璃櫥窗與室內貨架剪影
  const frontZ = STORE_D / 2 + 0.02;
  const backPlane = plane(STORE_W - 0.65, 2.05, assets.interiorBackMat, 0, 1.15, frontZ - 0.01, 0, 0, g);
  const glassPane = plane(STORE_W - 0.55, 2.15, assets.glassMat, 0, 1.18, frontZ + 0.04, 0, 0, g);
  disposables.geometries.push(backPlane.geometry, glassPane.geometry);

  // 貨架層板與飲料櫃色塊（正面視覺豐富度）
  for (const sx of [-1.8, -0.95, 1.55]) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.25, 0.1), assets.shelfMat);
    shelf.position.set(sx, 0.9, frontZ + 0.01);
    g.add(shelf);
    disposables.geometries.push(shelf.geometry);
  }
  const warmCounter = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.72, 0.14), assets.goodsMatA);
  warmCounter.position.set(-1.35, 0.52, frontZ + 0.02);
  const drinkCooler = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.45, 0.12), assets.goodsMatB);
  drinkCooler.position.set(1.85, 0.98, frontZ + 0.02);
  g.add(warmCounter, drinkCooler);
  disposables.geometries.push(warmCounter.geometry, drinkCooler.geometry);

  // 自動門框與歡迎踏墊
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.58, 2.2, 0.12), assets.doorMat);
  doorFrame.position.set(0.15, 1.12, frontZ + 0.02);
  const matMesh = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.04, 0.75), brandAssets.trimMat);
  matMesh.position.set(0.15, 0.02, frontZ + 0.42);
  g.add(doorFrame, matMesh);
  disposables.geometries.push(doorFrame.geometry, matMesh.geometry);

  // 正面上方大型超商橫式看板＋突出遮雨棚唇緣
  assets.addTrackedBlock(g, STORE_W + 0.18, 0.95, 0.24, 0, STORE_H - 0.48, frontZ + 0.08, '#ffffff');
  const fascia = plane(STORE_W + 0.06, 0.88, brandAssets.fasciaMat, 0, STORE_H - 0.48, frontZ + 0.22, 0, 0, g);
  disposables.geometries.push(fascia.geometry);

  // 街角垂直雙面突伸小燈箱
  const pole = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.48), assets.doorMat);
  pole.position.set(STORE_W / 2 + 0.2, STORE_H - 0.55, frontZ - 0.15);
  const blade = plane(0.76, 0.92, brandAssets.bladeMat, STORE_W / 2 + 0.58, STORE_H - 0.58, frontZ + 0.05, 0, Math.PI / 2, g);
  g.add(pole);
  disposables.geometries.push(pole.geometry, blade.geometry);

  // 牆邊迷你提款機 / 咖啡海報柱
  const atm = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.55, 0.25), assets.atmMat);
  atm.position.set(-STORE_W / 2 + 0.46, 0.85, frontZ + 0.08);
  g.add(atm);
  disposables.geometries.push(atm.geometry);

  // 旋轉後包圍盒碰撞（在 withZoneCollision 內呼叫，卸載該區時自動釋放）
  const cosY = Math.cos(store.yaw || 0);
  const sinY = Math.sin(store.yaw || 0);
  const hw = STORE_W / 2;
  const hd = STORE_D / 2;
  const wx = (lx, lz) => store.x + lx * cosY + lz * sinY;
  const wz = (lx, lz) => store.z - lx * sinY + lz * cosY;
  const pts = [wx(-hw, -hd), wx(hw, -hd), wx(-hw, hd), wx(hw, hd)];
  const zPts = [wz(-hw, -hd), wz(hw, -hd), wz(-hw, hd), wz(hw, hd)];
  boxC(Math.min(...pts), Math.max(...pts), Math.min(...zPts), Math.max(...zPts), { maxY: STORE_H });

  const doorWorldX = Math.round((store.x + sinY * (STORE_D / 2 + 2.1)) * 100) / 100;
  const doorWorldZ = Math.round((store.z + cosY * (STORE_D / 2 + 2.1)) * 100) / 100;

  return {
    id: `conv-${store.id}`,
    brand: brandAssets.key,
    brandLabel: brandAssets.meta.label,
    name: store.name || brandAssets.meta.label,
    branch: store.branch || '',
    tagLine: brandAssets.meta.tagLine,
    position: [doorWorldX, doorWorldZ],
    radius: 3.6,
  };
}

export function buildZoneConvenienceStores(stores, parent, disposables) {
  if (!Array.isArray(stores) || stores.length === 0) return [];
  const assets = createZoneStoreAssets(disposables);
  const interactions = [];
  for (const s of stores) {
    interactions.push(buildOneStore(s, assets, parent, disposables));
  }
  return interactions;
}
