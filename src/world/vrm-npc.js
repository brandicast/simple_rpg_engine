/**
 * VRM 1.0 / 0.0 多原型動漫人物系統：
 * - 依 NPC 性別、年齡（長輩）、職業與服裝／髮型描述智慧分派 8 款未合併 VRoid 原型
 * - 離屏 Canvas 亮度正規化獨立部位換色（頭髮＋眉毛／上衣／領帶點綴／下身／鞋子），保留手繪筆觸與膚色五官
 * - 原生人形骨骼外掛 3D 配件（帽子／貝雷帽／眼鏡／圍裙／背包／圍巾／長輩手杖）與長輩微駝背體態
 * - 跨實例 GPU 貼圖去重、85m 懶載入與行動裝置跳過 SpringBone 效能守衛
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';
import { isCompactPerformanceDevice } from '../core/engine.js';
import { toonNpc } from '../render/kit.js';
import { getActiveTheme } from '../render/themes/index.js';
import { createWarmSkinLiftedTexture, liftWarmColorHex } from './npc-tone.js';
import {
  disposeGlbRig,
  isGlbElderSpec,
  loadGlbBicycleRig,
  updateGlbBicycleRig,
} from './glb-npc.js';

const BASE_URL = (import.meta.env?.BASE_URL || '/').replace(/\/?$/, '/');
const COMPACT_DEVICE = isCompactPerformanceDevice();
const VRM_FETCH_TIMEOUT_MS = 60000;
const MAX_VRM_BUFFER_CACHE = COMPACT_DEVICE ? 5 : 12;

export const VRM_VARIANTS = {
  student_female: {
    key: 'student_female',
    url: `${BASE_URL}models/vrm/student_sample_female.vrm`,
    tagY: 1.92,
    collisionRadius: 0.44,
    hasBuiltInGlasses: false,
    hasNativeLongHair: false,
  },
  student_female_long: {
    key: 'student_female_long',
    url: `${BASE_URL}models/vrm/student_sample_female_longhair.vrm`,
    tagY: 1.96,
    collisionRadius: 0.44,
    hasBuiltInGlasses: false,
    hasNativeLongHair: true,
  },
  female_dress: {
    key: 'female_dress',
    url: `${BASE_URL}models/vrm/sample_female_dress.vrm`,
    tagY: 2.10,
    collisionRadius: 0.45,
    hasBuiltInGlasses: false,
    hasNativeLongHair: false,
  },
  female_ponytail: {
    key: 'female_ponytail',
    url: `${BASE_URL}models/vrm/sample_female_ponytail.vrm`,
    tagY: 2.12,
    collisionRadius: 0.45,
    hasBuiltInGlasses: false,
    hasNativeLongHair: false,
  },
  student_male: {
    key: 'student_male',
    url: `${BASE_URL}models/vrm/student_sample_male.vrm`,
    tagY: 2.08,
    collisionRadius: 0.46,
    hasBuiltInGlasses: false,
    hasNativeLongHair: false,
  },
  student_male_short: {
    key: 'student_male_short',
    url: `${BASE_URL}models/vrm/student_sample_male_short.vrm`,
    tagY: 2.07,
    collisionRadius: 0.46,
    hasBuiltInGlasses: false,
    hasNativeLongHair: false,
  },
  male_suit: {
    key: 'male_suit',
    url: `${BASE_URL}models/vrm/sample_male_with_suit.vrm`,
    tagY: 2.16,
    collisionRadius: 0.47,
    hasBuiltInGlasses: true,
    hasNativeLongHair: false,
  },
  male_tshirt: {
    key: 'male_tshirt',
    url: `${BASE_URL}models/vrm/sample_male_with_tshirt.vrm`,
    tagY: 2.12,
    collisionRadius: 0.46,
    hasBuiltInGlasses: false,
    hasNativeLongHair: false,
  },
};

const MTOON_TEX_SLOTS = [
  'map',
  'normalMap',
  'emissiveMap',
  'shadeMultiplyTexture',
  'shadingShiftTexture',
  'matcapTexture',
  'rimMultiplyTexture',
  'outlineWidthMultiplyTexture',
  'uvAnimationMaskTexture',
];

const HAIR_PALETTE = ['#2c262b', '#4b362b', '#384152', '#6b4938', '#2a3446', '#7d5642'];
const ELDER_HAIR_PALETTE = ['#c4ccd6', '#aeb7c4', '#d4dae2'];
const TOP_PALETTE = ['#4f7eb8', '#d97159', '#4a967c', '#e6b85c', '#63769e', '#5897b8', '#c9687c', '#749e5c'];
const BOTTOM_PALETTE = ['#29344d', '#3e4756', '#4a413b', '#2e4a47', '#353e59'];
const SHOE_PALETTE = ['#2d3342', '#4f3b31', '#3b4252', '#5e463a'];
const ACCENT_PALETTE = ['#d85848', '#4482c4', '#e0a938', '#4aa382'];

const bufferPromiseCache = new Map();
const sharedTextureCache = new Map();
const recolorTexCache = new Map();
const recolorLumaCache = new Map();
const sharedTextureSet = new Set();
const vrmMatBaseMap = new WeakMap();

const tmpColor = new THREE.Color();
const tmpRgb = { r: 0, g: 0, b: 0 };
const X_AXIS = new THREE.Vector3(1, 0, 0);
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);
const qRoll = new THREE.Quaternion();
const qLift = new THREE.Quaternion();
const qFwd = new THREE.Quaternion();

function setUpperArmPose(bone, rollX, liftZ, fwdY) {
  if (!bone) return;
  qRoll.setFromAxisAngle(X_AXIS, rollX);
  qLift.setFromAxisAngle(Z_AXIS, liftZ);
  qFwd.setFromAxisAngle(Y_AXIS, fwdY);
  bone.quaternion.copy(qFwd).multiply(qLift).multiply(qRoll);
}

function hashName(str) {
  let h = 2166136261;
  const s = String(str || 'npc');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function colorLumaSrgb(hex) {
  tmpColor.set(hex || '#808080');
  tmpColor.getRGB(tmpRgb, THREE.SRGBColorSpace);
  return 0.299 * tmpRgb.r + 0.587 * tmpRgb.g + 0.114 * tmpRgb.b;
}

export function detectNpcRole(spec) {
  const name = String(spec?.name || '');
  const desc = String(spec?.description || '');
  const combined = `${name} ${desc}`;
  const outfit = String(spec?.outfitStyle || '').toLowerCase();
  const hair = String(spec?.hairStyle || '').toLowerCase();
  const accStr = Array.isArray(spec?.accessories) ? spec.accessories.join(' ').toLowerCase() : '';

  const isElder =
    /(?:爺爺|奶奶|阿公|阿嬤|阿伯|伯伯|阿婆|長輩|老太太|老奶奶|老先生|老爺爺|老婦人|老人|老伯|年長|老[鄭王張李陳林黃周吳])/.test(
      combined
    ) || /伯$/.test(name);
  const isAdultRole =
    /(?:老師|教授|師傅|老闆|管理員|司機|上班族|公務員|站務|里長|警衛|說書|主任|外傭|觀光客|遊客|中年)/.test(
      combined
    );
  const isStudent =
    (!isElder &&
      !isAdultRole &&
      /(?:學生|同學|大學|高中|國中|建中|北一女|政大|哥哥|弟弟|妹妹|小晴|少年|少女|制服|校服)/.test(
        combined
      )) ||
    outfit === 'uniform';
  const isFormal =
    /(?:管理員|里長|司機|老師|教授|警衛|說書|主任|西裝|上班族|公務員|站務)/.test(combined) ||
    /^(?:suit|coat|jacket)$/.test(outfit);
  const hasPantsOrSport =
    /^(?:sport|pants)$/.test(outfit) ||
    /(?:運動上衣|運動長褲|運動褲|長褲|牛仔褲|西裝褲|褲子)/.test(combined);
  const isPainterOrFlorist =
    /(?:畫家|花店)/.test(combined) && !/(?:長褲|運動褲|牛仔褲|西裝褲|白襯衫|白色上衣)/.test(combined);
  const isDress =
    /^(?:dress|skirt)$/.test(outfit) ||
    /(?:洋裝|連身裙|連身衣|長裙|短裙|百褶裙|裙子|禮服)/.test(combined) ||
    isPainterOrFlorist;
  const isSporty =
    /(?:晨跑|慢跑|運動|帽\s*t|t\s*-?\s*shirt)/i.test(combined) || outfit === 'sport';
  const hasApron = accStr.includes('apron') || /(?:阿煎|阿包|水煎包|咖啡|店主|圍裙)/.test(combined);
  const isFemale =
    String(spec?.gender || '').toLowerCase() === 'female' ||
    String(spec?.gender || '').includes('女');

  const wantsBald =
    hair === 'bald' || /光頭|禿頭|光亮|和尚頭|光溜溜|平頭|\bbald\b/i.test(combined);
  const wantsDoubleBun =
    !wantsBald &&
    (hair === 'double_bun' ||
      /雙包包頭|雙包頭|雙丸子頭|雙髻|春麗頭|哪吒頭|double[_ -]?bun/i.test(combined));
  const wantsBun =
    !wantsBald &&
    !wantsDoubleBun &&
    (hair === 'bun' || /包包頭|丸子頭|包子頭|高包頭|低包頭|包頭|高盤髮|盤髮|髻|\bbun\b/i.test(combined));
  const wantsTwintails =
    !wantsBald && (hair === 'twintails' || /雙馬尾|双马尾|twintails?/i.test(combined));
  const wantsPonytail =
    !wantsBald &&
    !wantsTwintails &&
    (hair === 'ponytail' || /馬尾|马尾|ponytail/i.test(combined));
  const wantsLongHair =
    !wantsBald &&
    !wantsTwintails &&
    !wantsPonytail &&
    !wantsBun &&
    !wantsDoubleBun &&
    (hair === 'long' ||
      hair === 'wavy' ||
      /長頭?髮|很長的頭?髮|留長頭?髮|長直髮|長捲髮|披肩頭?髮|過肩頭?髮|及腰|中長髮|long\s*hair/i.test(
        combined
      ));
  const wantsShortHair =
    !wantsBald &&
    !wantsLongHair &&
    !wantsPonytail &&
    !wantsTwintails &&
    !wantsBun &&
    !wantsDoubleBun &&
    (hair === 'short' || hair === 'bob' || /短頭?髮|鮑伯|short\s*hair/i.test(combined));
  const isExtraLongHair = /很長的頭?髮|及腰|長馬尾|超長/.test(combined);

  return {
    name,
    desc,
    combined,
    outfit,
    hair,
    accStr,
    isElder,
    isStudent,
    isFormal,
    isDress,
    hasPantsOrSport,
    isSporty,
    hasApron,
    isFemale,
    wantsBald,
    wantsDoubleBun,
    wantsBun,
    wantsTwintails,
    wantsPonytail,
    wantsLongHair,
    wantsShortHair,
    isExtraLongHair,
  };
}

export function isVrmCyclistSpec(spec) {
  if (!spec) return false;
  const arch = String(spec.archetype || 'human').toLowerCase();
  if (arch === 'cyclist') return true;
  if (arch && arch !== 'human') return false;
  if (String(spec.animation || '').toLowerCase() === 'ride') return true;
  if (Array.isArray(spec.accessories)) {
    for (const acc of spec.accessories) {
      if (/bike|bicycle|單車|腳踏車/i.test(String(acc))) return true;
    }
  }
  return false;
}

export function isVrmEligibleSpec(spec) {
  if (!spec) return false;
  if (isGlbElderSpec(spec)) return false;
  if (isVrmCyclistSpec(spec)) return true;
  const arch = String(spec.archetype || 'human').toLowerCase();
  return !arch || arch === 'human';
}

export function selectVrmVariant(spec) {
  const role = detectNpcRole(spec);
  const seed = hashName(role.name);

  if (role.isFemale) {
    if (role.wantsBald || role.wantsBun || role.wantsDoubleBun) {
      if (role.isStudent && !role.isDress) {
        return VRM_VARIANTS.student_female;
      }
      return VRM_VARIANTS.female_dress;
    }
    if (role.isDress) {
      if (role.isStudent && role.wantsShortHair && /制服|校服|學生裙|百褶裙/.test(role.combined)) {
        return VRM_VARIANTS.student_female;
      }
      return VRM_VARIANTS.female_dress;
    }
    if (role.isStudent) {
      if (role.wantsLongHair) {
        return VRM_VARIANTS.student_female_long;
      }
      return VRM_VARIANTS.student_female;
    }
    if (role.wantsLongHair && !role.hasPantsOrSport) {
      return VRM_VARIANTS.student_female_long;
    }
    if (role.wantsLongHair || role.wantsPonytail || role.hasPantsOrSport || role.wantsShortHair) {
      return VRM_VARIANTS.female_ponytail;
    }
    return seed < 0.5 ? VRM_VARIANTS.female_dress : VRM_VARIANTS.female_ponytail;
  }

  if (role.isStudent) {
    if (/弟弟/.test(role.name) || role.isSporty) {
      return VRM_VARIANTS.student_male_short;
    }
    return VRM_VARIANTS.student_male;
  }
  if (role.isSporty) {
    return VRM_VARIANTS.student_male_short;
  }
  if (role.isFormal || (role.isElder && !role.hasApron)) {
    return VRM_VARIANTS.male_suit;
  }
  return VRM_VARIANTS.male_tshirt;
}

const VRM_WARM_CLOTH_MULT = new THREE.Color('#fff0df');
const VRM_WARM_OUTLINE = new THREE.Color('#3b2d26');

export function resolveNpcPalette(spec, isElder) {
  const c = spec?.colors || {};
  const h = hashName(spec?.name);
  const idx = (arr, offset = 0) => arr[Math.floor(((h * 97 + offset) % 1) * arr.length) % arr.length];

  let rawHair = c.hair || (isElder ? idx(ELDER_HAIR_PALETTE, 0.13) : idx(HAIR_PALETTE, 0.13));
  if (isElder && colorLumaSrgb(rawHair) < 0.36) {
    rawHair = idx(ELDER_HAIR_PALETTE, 0.19);
  }

  const hair = liftWarmColorHex(rawHair, { minLuma: isElder ? 0.52 : 0.24, warmMix: 0.12 });
  const top = liftWarmColorHex(c.top || idx(TOP_PALETTE, 0.31), { minLuma: 0.30, warmMix: 0.12 });
  const bottom = liftWarmColorHex(c.bottom || idx(BOTTOM_PALETTE, 0.47), { minLuma: 0.30, warmMix: 0.12 });
  const accent = liftWarmColorHex(c.accent || idx(ACCENT_PALETTE, 0.61), { minLuma: 0.30, warmMix: 0.12 });
  const shoes = liftWarmColorHex(c.shoes || idx(SHOE_PALETTE, 0.79), { minLuma: 0.24, warmMix: 0.12 });
  const inner = '#fffaf2';

  return { hair, top, bottom, accent, shoes, inner };
}

function classifyMaterialSlot(matName) {
  const n = String(matName || '');
  if (!n) return null;
  if (/(?:_SKIN\b|FaceMouth|EyeIris|EyeHighlight|EyeWhite|FaceEyelash|FaceEyeline|Glasses)/i.test(n)) {
    return null;
  }
  if (/(?:_HAIR\b|HairBack|FaceBrow)/i.test(n)) return 'hair';
  if (/Accessory_Tie|Tops_01_CLOTH_03/i.test(n)) return 'accent';
  if (/Tops_01_CLOTH_02/i.test(n)) return 'inner';
  if (/(?:_Tops_|_Onepiece_)/i.test(n)) return 'top';
  if (/_Bottoms_/i.test(n)) return 'bottom';
  if (/_Shoes_/i.test(n)) return 'shoes';
  return null;
}

function createRecoloredTexture(baseTex, targetHex, { variantKey, matName, slotName, isShade = false }) {
  if (!baseTex || !baseTex.isTexture || !baseTex.image) return baseTex;
  const img = baseTex.image;
  const imgW = img.width || img.naturalWidth || 0;
  const imgH = img.height || img.naturalHeight || 0;
  if (!imgW || !imgH) return baseTex;

  const maxSize = isShade ? 256 : COMPACT_DEVICE ? 256 : 512;
  const cacheKey = `${variantKey}|${matName}|${slotName}|${targetHex}|${isShade ? 1 : 0}|${maxSize}`;
  if (recolorTexCache.has(cacheKey)) {
    return recolorTexCache.get(cacheKey);
  }

  const scale = Math.min(1, maxSize / Math.max(imgW, imgH));
  const w = Math.max(1, Math.round(imgW * scale));
  const h = Math.max(1, Math.round(imgH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return baseTex;

  ctx.drawImage(img, 0, 0, w, h);
  let imgData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch {
    return baseTex;
  }

  const data = imgData.data;
  const lumaKey = `${variantKey}|${matName}|${slotName}|${maxSize}`;
  let avgLuma = recolorLumaCache.get(lumaKey);
  if (avgLuma === undefined) {
    let sumLuma = 0;
    let opaqueCount = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] > 24) {
        sumLuma += (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        opaqueCount++;
      }
    }
    avgLuma = opaqueCount > 0 ? Math.max(0.16, Math.min(0.85, sumLuma / opaqueCount)) : 0.5;
    recolorLumaCache.set(lumaKey, avgLuma);
  }

  tmpColor.set(targetHex);
  tmpColor.getRGB(tmpRgb, THREE.SRGBColorSpace);
  const tr = tmpRgb.r * 255 * (isShade ? 0.88 : 1.0);
  const tg = tmpRgb.g * 255 * (isShade ? 0.80 : 1.0);
  const tb = tmpRgb.b * 255 * (isShade ? 0.74 : 1.0);

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] <= 8) continue;
    const pixLuma = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
    const ratio = Math.max(0.36, Math.min(1.48, pixLuma / avgLuma));
    data[i] = Math.min(255, Math.round(tr * ratio));
    data[i + 1] = Math.min(255, Math.round(tg * ratio));
    data[i + 2] = Math.min(255, Math.round(tb * ratio));
  }
  ctx.putImageData(imgData, 0, 0);

  const recolored = new THREE.CanvasTexture(canvas);
  recolored.colorSpace = baseTex.colorSpace || THREE.SRGBColorSpace;
  recolored.flipY = baseTex.flipY;
  recolored.wrapS = baseTex.wrapS;
  recolored.wrapT = baseTex.wrapT;
  recolored.repeat.copy(baseTex.repeat);
  recolored.offset.copy(baseTex.offset);
  recolored.needsUpdate = true;

  recolorTexCache.set(cacheKey, recolored);
  sharedTextureSet.add(recolored);
  return recolored;
}

function applyNpcSlotColors(mats, palette, variantKey, { skipHairBack = false } = {}) {
  for (const mat of mats) {
    if (skipHairBack && /HairBack/i.test(String(mat?.name || ''))) continue;
    const slot = classifyMaterialSlot(mat.name);
    if (!slot || !palette[slot]) continue;
    const targetHex = palette[slot];

    if (mat.map?.isTexture) {
      mat.map = createRecoloredTexture(mat.map, targetHex, {
        variantKey,
        matName: mat.name,
        slotName: slot,
        isShade: false,
      });
    } else if (mat.litFactor?.isColor) {
      mat.litFactor.set(targetHex);
    } else if (mat.color?.isColor) {
      mat.color.set(targetHex);
    }

    if (mat.shadeMultiplyTexture?.isTexture) {
      mat.shadeMultiplyTexture = createRecoloredTexture(mat.shadeMultiplyTexture, targetHex, {
        variantKey,
        matName: mat.name,
        slotName: slot,
        isShade: true,
      });
    }
    mat.needsUpdate = true;
  }
}

function applyWarmSkinNormalization(mats, variantKey) {
  const maxSize = COMPACT_DEVICE ? 256 : 512;
  for (const mat of mats) {
    const name = String(mat?.name || '');
    if (!/(?:_SKIN\b|Face_00_SKIN|Body_00_SKIN)/i.test(name)) continue;
    let changed = false;
    if (mat.map?.isTexture) {
      mat.map = createWarmSkinLiftedTexture(mat.map, `vrm-skin|${variantKey}|${name}`, {
        maxSize,
        cacheMap: recolorTexCache,
        sharedSet: sharedTextureSet,
        targetHex: '#fae0c8',
        minSkinLuma: 0.80,
      });
      changed = true;
    }
    if (mat.shadeMultiplyTexture?.isTexture) {
      mat.shadeMultiplyTexture = createWarmSkinLiftedTexture(
        mat.shadeMultiplyTexture,
        `vrm-skin-shade|${variantKey}|${name}`,
        {
          maxSize,
          cacheMap: recolorTexCache,
          sharedSet: sharedTextureSet,
          targetHex: '#f6d1b6',
          minSkinLuma: 0.74,
        }
      );
      changed = true;
    }
    if (changed) {
      mat.needsUpdate = true;
    }
  }
}

function attachVrmAccessories(vrm, spec, variant, palette, isElder) {
  const attached = [];
  const hum = vrm?.humanoid;
  if (!hum) return attached;

  const accList = Array.isArray(spec?.accessories) ? spec.accessories.map((a) => String(a).toLowerCase()) : [];
  const hasAcc = (...kws) => accList.some((a) => kws.some((k) => a.includes(k)));
  const addPart = (bone, geo, color, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    const mesh = new THREE.Mesh(geo, toonNpc(color));
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.scale.set(sx, sy, sz);
    mesh.castShadow = true;
    mesh.receiveShadow = false;
    bone.add(mesh);
    attached.push(mesh);
    return mesh;
  };

  const headBone = hum.getRawBoneNode('head');
  if (headBone) {
    if (hasAcc('beret') || /畫家/.test(spec?.name || '')) {
      addPart(headBone, new THREE.SphereGeometry(0.135, 12, 8), palette.accent, 0.015, 0.19, -0.01, 0, 0, -0.14, 1.06, 0.40, 1.06);
      addPart(headBone, new THREE.CylinderGeometry(0.012, 0.015, 0.035, 6), palette.accent, 0.025, 0.245, -0.01);
    } else if (hasAcc('hat', 'cap', '帽')) {
      addPart(headBone, new THREE.SphereGeometry(0.118, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), palette.accent, 0, 0.165, -0.005);
      addPart(headBone, new THREE.BoxGeometry(0.16, 0.018, 0.095), palette.accent, 0, 0.168, 0.115, 0.14, 0, 0);
    }

    if (hasAcc('glasses', '眼鏡') && !variant.hasBuiltInGlasses) {
      for (const sx of [-0.036, 0.036]) {
        addPart(headBone, new THREE.TorusGeometry(0.024, 0.004, 6, 14), '#232a4d', sx, 0.072, 0.095);
      }
      addPart(headBone, new THREE.BoxGeometry(0.024, 0.005, 0.005), '#232a4d', 0, 0.074, 0.095);
    }
  }

  const chestBone = hum.getRawBoneNode('chest') || hum.getRawBoneNode('spine');
  if (chestBone) {
    if (hasAcc('apron', '圍裙')) {
      addPart(chestBone, new THREE.BoxGeometry(0.24, 0.42, 0.024), palette.accent, 0, 0.01, 0.122);
      addPart(chestBone, new THREE.BoxGeometry(0.27, 0.036, 0.21), palette.accent, 0, 0.08, 0.0);
    }
    if (hasAcc('backpack', 'bag', '背包', '書包')) {
      addPart(chestBone, new THREE.BoxGeometry(0.23, 0.29, 0.105), palette.accent, 0, 0.04, -0.145);
      addPart(chestBone, new THREE.BoxGeometry(0.19, 0.08, 0.025), '#e8eef5', 0, 0.09, -0.198);
    }
    if (hasAcc('scarf', '圍巾')) {
      addPart(chestBone, new THREE.TorusGeometry(0.082, 0.024, 6, 14), palette.accent, 0, 0.165, 0.005, Math.PI / 2, 0, 0);
      addPart(chestBone, new THREE.BoxGeometry(0.055, 0.17, 0.022), palette.accent, 0.045, 0.06, 0.092, -0.12, 0, -0.08);
    }
  }

  const anim = String(spec?.animation || '').toLowerCase();
  const useLeftHandCane = anim === 'wave';
  const caneHandBone = anim === 'cheer' ? null : hum.getRawBoneNode(useLeftHandCane ? 'leftHand' : 'rightHand');
  if (caneHandBone && isElder && !hasAcc('cigarette')) {
    const caneGroup = new THREE.Group();
    caneGroup.rotation.z = useLeftHandCane ? -(Math.PI - 1.18) : Math.PI - 1.18;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.010, 0.86, 7), toonNpc('#785236'));
    shaft.position.set(0, 0.40, 0.02);
    shaft.castShadow = true;
    shaft.receiveShadow = false;
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.022, 0.024), toonNpc('#5a3d28'));
    handle.position.set(useLeftHandCane ? -0.025 : 0.025, -0.02, 0.02);
    handle.receiveShadow = false;
    caneGroup.add(shaft, handle);
    caneHandBone.add(caneGroup);
    attached.push(shaft, handle);
  }

  return attached;
}

function sampleInterpolatedRadius(radii, u) {
  if (!Array.isArray(radii) || radii.length === 0) return 0.02;
  if (radii.length === 1) return radii[0];
  const scaled = Math.max(0, Math.min(1, u)) * (radii.length - 1);
  const idx = Math.min(radii.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  return radii[idx] + (radii[idx + 1] - radii[idx]) * frac;
}

function buildTaperedHairStrandGeometry(
  points,
  radii,
  { tubularSegments = 14, radialSegments = 8, flattenZ = 0.62 } = {}
) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
  );
  const positions = [];
  const indices = [];
  const tangent = new THREE.Vector3();
  const center = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const binormal = new THREE.Vector3();
  const stride = radialSegments + 1;

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    curve.getPointAt(u, center);
    curve.getTangentAt(u, tangent).normalize();
    const refAxis = Math.abs(tangent.z) < 0.9 ? Z_AXIS : X_AXIS;
    normal.crossVectors(refAxis, tangent).normalize();
    binormal.crossVectors(tangent, normal).normalize();

    const r = Math.max(0.001, sampleInterpolatedRadius(radii, u));
    for (let j = 0; j <= radialSegments; j++) {
      const theta = (j / radialSegments) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const px = center.x + normal.x * (cosT * r) + binormal.x * (sinT * r * flattenZ);
      const py = center.y + normal.y * (cosT * r) + binormal.y * (sinT * r * flattenZ);
      const pz = center.z + normal.z * (cosT * r) + binormal.z * (sinT * r * flattenZ);
      positions.push(px, py, pz);
    }
  }

  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  // 封閉起點與尾端蓋面，避免空心穿幫
  const startCenterIdx = positions.length / 3;
  const p0 = curve.getPointAt(0);
  positions.push(p0.x, p0.y, p0.z);
  for (let j = 0; j < radialSegments; j++) {
    indices.push(startCenterIdx, j + 1, j);
  }

  const endCenterIdx = positions.length / 3;
  const p1 = curve.getPointAt(1);
  positions.push(p1.x, p1.y, p1.z);
  const lastRingOffset = tubularSegments * stride;
  for (let j = 0; j < radialSegments; j++) {
    indices.push(endCenterIdx, lastRingOffset + j, lastRingOffset + j + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function applyVrmHairMaskAndBaldScalp(vrm, mats, role) {
  const hideOuterHair = Boolean(role.wantsBald || role.wantsBun || role.wantsDoubleBun);
  if (hideOuterHair) {
    vrm?.scene?.traverse?.((obj) => {
      if (!obj.isMesh && !obj.isSkinnedMesh) return;
      const objName = String(obj.name || '');
      if (/hair/i.test(objName) && !/hairback/i.test(objName)) {
        obj.visible = false;
      }
    });
  }

  if (role.wantsBald) {
    for (const mat of mats) {
      if (!/HairBack/i.test(String(mat?.name || ''))) continue;
      mat.map = null;
      mat.shadeMultiplyTexture = null;
      if (mat.color?.isColor) mat.color.set('#fae0c8');
      if (mat.litFactor?.isColor) mat.litFactor.set('#fae0c8');
      if (mat.shadeColorFactor?.isColor) mat.shadeColorFactor.set('#ffe2ca');
      mat.userData.baldScalp = true;
      mat.needsUpdate = true;
    }
  }
}

function attachVrmHairExtension(vrm, role, variant, palette, attached) {
  if (role?.wantsBald) return null;
  const hum = vrm?.humanoid;
  const headBone = hum?.getRawBoneNode?.('head');
  if (!headBone) return null;

  const hairMat = toonNpc(palette.hair);
  const accentMat = toonNpc(palette.accent);
  const addHairMesh = (parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.scale.set(sx, sy, sz);
    mesh.castShadow = true;
    mesh.receiveShadow = false;
    parent.add(mesh);
    attached.push(mesh);
    return mesh;
  };

  // 包包頭／雙包包頭男女老少通用（不限 isFemale），先加貼合圓潤盤髮頂冠再掛立體丸子與髮圈
  if (role?.wantsDoubleBun || role?.wantsBun) {
    const crownGeo = new THREE.SphereGeometry(0.118, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56);
    addHairMesh(headBone, crownGeo, hairMat, 0, 0.088, -0.008, -0.14, 0, 0, 1.02, 0.96, 1.06);

    if (role.wantsDoubleBun) {
      for (const sx of [-1, 1]) {
        addHairMesh(
          headBone,
          new THREE.SphereGeometry(0.078, 14, 12),
          hairMat,
          sx * 0.115,
          0.205,
          -0.032,
          0,
          0,
          -sx * 0.22,
          1.0,
          0.92,
          0.98
        );
        addHairMesh(
          headBone,
          new THREE.TorusGeometry(0.056, 0.013, 8, 14),
          accentMat,
          sx * 0.104,
          0.188,
          -0.028,
          Math.PI / 2,
          sx * 0.55,
          0
        );
      }
      return null;
    }

    const bunY = role.isElder ? 0.168 : 0.215;
    const bunZ = role.isElder ? -0.108 : -0.075;
    addHairMesh(
      headBone,
      new THREE.SphereGeometry(0.094, 16, 12),
      hairMat,
      0,
      bunY,
      bunZ,
      0,
      0,
      0,
      1.04,
      0.92,
      0.96
    );
    addHairMesh(
      headBone,
      new THREE.TorusGeometry(0.068, 0.014, 8, 16),
      accentMat,
      0,
      bunY - 0.018,
      bunZ + 0.016,
      role.isElder ? 1.25 : Math.PI / 2.7,
      0,
      0
    );
    return null;
  }

  if (!role?.isFemale) return null;

  if (role.wantsTwintails) {
    const swayPivot = new THREE.Group();
    swayPivot.position.set(0, 0.125, -0.035);
    headBone.add(swayPivot);
    const len = role.isExtraLongHair ? 0.44 : 0.36;
    for (const sx of [-1, 1]) {
      addHairMesh(
        swayPivot,
        new THREE.TorusGeometry(0.022, 0.008, 6, 12),
        accentMat,
        sx * 0.108,
        0,
        0,
        0,
        Math.PI / 2,
        0
      );
      const tailGeo = buildTaperedHairStrandGeometry(
        [
          [sx * 0.108, 0.0, 0.0],
          [sx * 0.165, -0.05, -0.025],
          [sx * 0.185, -len * 0.55, -0.035],
          [sx * 0.16, -len, -0.015],
        ],
        [0.018, 0.034, 0.028, 0.005],
        { tubularSegments: 12, radialSegments: 8, flattenZ: 0.72 }
      );
      addHairMesh(swayPivot, tailGeo, hairMat);
    }
    return swayPivot;
  }

  if (role.wantsPonytail) {
    const swayPivot = new THREE.Group();
    swayPivot.position.set(0, 0.125, -0.112);
    headBone.add(swayPivot);

    addHairMesh(
      swayPivot,
      new THREE.TorusGeometry(0.028, 0.011, 6, 12),
      accentMat,
      0,
      0,
      0,
      0.35,
      0,
      0
    );

    const len = role.isExtraLongHair ? 0.44 : 0.34;
    const mainGeo = buildTaperedHairStrandGeometry(
      [
        [0, 0.005, 0.01],
        [0, -0.03, -0.055],
        [0, -len * 0.42, -0.092],
        [0, -len * 0.75, -0.096],
        [0, -len, -0.078],
      ],
      [0.022, 0.044, 0.038, 0.024, 0.005],
      { tubularSegments: 14, radialSegments: 9, flattenZ: 0.65 }
    );
    addHairMesh(swayPivot, mainGeo, hairMat);

    for (const sx of [-1, 1]) {
      const sideGeo = buildTaperedHairStrandGeometry(
        [
          [0, 0, 0.005],
          [sx * 0.024, -0.04, -0.048],
          [sx * 0.038, -len * 0.48, -0.072],
          [sx * 0.025, -len * 0.86, -0.062],
        ],
        [0.014, 0.024, 0.018, 0.004],
        { tubularSegments: 12, radialSegments: 7, flattenZ: 0.62 }
      );
      addHairMesh(swayPivot, sideGeo, hairMat);
    }
    return swayPivot;
  }

  if (role.wantsLongHair && !variant.hasNativeLongHair) {
    const swayPivot = new THREE.Group();
    swayPivot.position.set(0, 0.10, -0.085);
    headBone.add(swayPivot);

    const len = role.isExtraLongHair ? 0.50 : 0.40;
    const xOffsets = [-0.082, -0.042, 0, 0.042, 0.082];
    xOffsets.forEach((ox, idx) => {
      const centerBoost = idx === 2 ? 0.018 : Math.abs(ox) * 0.15;
      const tipLen = len * (idx === 0 || idx === 4 ? 0.92 : 1.0);
      const backZ = -0.022 - (2 - Math.abs(idx - 2)) * 0.012;
      const strandGeo = buildTaperedHairStrandGeometry(
        [
          [ox * 0.75, 0.01, 0.018],
          [ox * 0.92, -0.08, backZ - 0.035],
          [ox * 1.05, -tipLen * 0.52, backZ - 0.055],
          [ox * 1.12, -tipLen, backZ - 0.045 + centerBoost * 0.3],
        ],
        [0.026, 0.036, 0.033, 0.008],
        { tubularSegments: 14, radialSegments: 8, flattenZ: 0.52 }
      );
      addHairMesh(swayPivot, strandGeo, hairMat);
    });

    // 左右臉側過肩長髮，確保正面視角也能明確看出長髮輪廓
    const sideLen = role.isExtraLongHair ? 0.36 : 0.30;
    for (const sx of [-1, 1]) {
      const lockGeo = buildTaperedHairStrandGeometry(
        [
          [sx * 0.102, 0.05, 0.012],
          [sx * 0.114, -0.08, 0.025],
          [sx * 0.118, -sideLen * 0.72, 0.038],
          [sx * 0.108, -sideLen, 0.032],
        ],
        [0.016, 0.022, 0.018, 0.004],
        { tubularSegments: 10, radialSegments: 7, flattenZ: 0.65 }
      );
      addHairMesh(headBone, lockGeo, hairMat);
    }
    return swayPivot;
  }

  return null;
}

function stabilizeVrmSpringBones(vrm) {
  const manager = vrm?.springBoneManager;
  if (!manager?.joints) return;
  const joints = [...manager.joints];
  for (const joint of joints) {
    const boneName = String(joint?.bone?.name || '');
    if (/skirt|dress|onepiece|upperleg/i.test(boneName)) {
      joint.reset?.();
      if (typeof manager.deleteJoint === 'function') {
        manager.deleteJoint(joint);
      } else {
        joint.colliderGroups = [];
        if (joint.settings) {
          joint.settings.stiffness = 999;
          joint.settings.dragForce = 1;
          joint.settings.gravityPower = 1;
        }
      }
      continue;
    }

    if (joint.settings) {
      joint.settings.dragForce = Math.max(joint.settings.dragForce ?? 0.4, 0.52);
      joint.settings.stiffness = Math.max(joint.settings.stiffness ?? 0.8, 0.95);
      joint.settings.gravityPower = Math.max(joint.settings.gravityPower ?? 0, 0.25);
      if (joint.settings.gravityDir?.isVector3) {
        joint.settings.gravityDir.set(0, -1, 0);
      }
    }
  }
  manager.setInitState?.();
}

function rememberVrmBufferPromise(url, promise) {
  if (bufferPromiseCache.has(url)) {
    bufferPromiseCache.delete(url);
  }
  while (bufferPromiseCache.size >= MAX_VRM_BUFFER_CACHE) {
    const oldestKey = bufferPromiseCache.keys().next().value;
    if (!oldestKey) break;
    bufferPromiseCache.delete(oldestKey);
  }
  bufferPromiseCache.set(url, promise);
  return promise;
}

function fetchVrmBuffer(url) {
  if (bufferPromiseCache.has(url)) {
    const existing = bufferPromiseCache.get(url);
    bufferPromiseCache.delete(url);
    bufferPromiseCache.set(url, existing);
    return existing;
  }
  const promise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), VRM_FETCH_TIMEOUT_MS);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) {
        bufferPromiseCache.delete(url);
        return null;
      }
      const buf = await res.arrayBuffer();
      if (!buf || buf.byteLength < 20) {
        bufferPromiseCache.delete(url);
        return null;
      }
      const magic = new DataView(buf).getUint32(0, true);
      if (magic !== 0x46546c67) {
        bufferPromiseCache.delete(url);
        return null;
      }
      return buf;
    } catch {
      bufferPromiseCache.delete(url);
      return null;
    } finally {
      clearTimeout(timer);
    }
  })();
  return rememberVrmBufferPromise(url, promise);
}

export function getVrmAssetUrl(spec) {
  if (!isVrmEligibleSpec(spec)) return null;
  return selectVrmVariant(spec).url;
}

/**
 * 背景僅預先下載 VRM 檔案至記憶體快取，不執行主執行緒解析與貼圖重繪
 */
export function prefetchVrmAsset(spec) {
  const url = getVrmAssetUrl(spec);
  if (!url) return Promise.resolve(null);
  return fetchVrmBuffer(url);
}

function collectVrmMaterials(vrm) {
  const mats = new Set();
  if (Array.isArray(vrm?.materials)) {
    for (const m of vrm.materials) {
      if (m) mats.add(m);
    }
  }
  vrm?.scene?.traverse?.((obj) => {
    if (!obj.isMesh || !obj.material) return;
    if (Array.isArray(obj.material)) {
      for (const m of obj.material) if (m) mats.add(m);
    } else {
      mats.add(obj.material);
    }
  });
  return [...mats];
}

function dedupeVrmTextures(mats, variantKey) {
  mats.forEach((mat, matIdx) => {
    for (const slot of MTOON_TEX_SLOTS) {
      const tex = mat[slot];
      if (!tex || !tex.isTexture) continue;
      const cacheKey = `${variantKey}|${matIdx}|${slot}`;
      if (sharedTextureCache.has(cacheKey)) {
        const shared = sharedTextureCache.get(cacheKey);
        if (tex !== shared) {
          mat[slot] = shared;
          mat.needsUpdate = true;
          tex.dispose?.();
        }
      } else {
        sharedTextureCache.set(cacheKey, tex);
        sharedTextureSet.add(tex);
      }
    }
  });
}

function snapshotBaseMaterialProps(mats) {
  for (const mat of mats) {
    if (vrmMatBaseMap.has(mat)) continue;
    vrmMatBaseMap.set(mat, {
      isOutline: Boolean(mat.isOutline),
      isMToon: Boolean(mat.isMToonMaterial),
      shadeColor: mat.shadeColorFactor?.isColor ? mat.shadeColorFactor.clone() : null,
      shadingShift: mat.shadingShiftFactor ?? 0,
      giEqualization: mat.giEqualizationFactor ?? 0.9,
      rimColor: mat.parametricRimColorFactor?.isColor ? mat.parametricRimColorFactor.clone() : null,
      rimPower: mat.parametricRimFresnelPowerFactor ?? 100,
      rimLift: mat.parametricRimLiftFactor ?? 0.1,
      outlineWidth: mat.outlineWidthFactor ?? 0.0006,
      outlineColor: mat.outlineColorFactor?.isColor ? mat.outlineColorFactor.clone() : null,
    });
  }
}

export function syncVrmTheme(vrmRig, theme = getActiveTheme()) {
  void theme;
  const vrm = vrmRig?.vrm || vrmRig;
  if (!vrm) return;
  const mats = collectVrmMaterials(vrm);
  snapshotBaseMaterialProps(mats);

  for (const mat of mats) {
    const base = vrmMatBaseMap.get(mat);
    if (!base || !base.isMToon) continue;

    const matName = String(mat.name || '');
    const isSkinMat = /(?:_SKIN\b|Face_00)/i.test(matName) || Boolean(mat.userData?.baldScalp);

    if (isSkinMat) {
      if (mat.shadeColorFactor?.isColor) {
        mat.shadeColorFactor.set('#ffe2ca');
      }
      if (typeof mat.shadingShiftFactor === 'number') {
        mat.shadingShiftFactor = /Face_00_SKIN/i.test(matName)
          ? Math.max(base.shadingShift, 0.48)
          : Math.max(base.shadingShift, 0.18);
      }
      if (typeof mat.giEqualizationFactor === 'number') {
        mat.giEqualizationFactor = 0.95;
      }
      if (mat.parametricRimColorFactor?.isColor) {
        mat.parametricRimColorFactor.set('#5a432b');
        mat.parametricRimFresnelPowerFactor = 6.5;
        mat.parametricRimLiftFactor = 0.08;
      }
    } else {
      if (base.shadeColor && mat.shadeColorFactor?.isColor) {
        mat.shadeColorFactor.copy(base.shadeColor).multiply(VRM_WARM_CLOTH_MULT);
        mat.shadeColorFactor.r = Math.max(mat.shadeColorFactor.r, 0.55);
        mat.shadeColorFactor.g = Math.max(mat.shadeColorFactor.g, 0.55);
        mat.shadeColorFactor.b = Math.max(mat.shadeColorFactor.b, 0.55);
      }
      if (typeof mat.giEqualizationFactor === 'number') {
        mat.giEqualizationFactor = 0.92;
      }
      if (mat.parametricRimColorFactor?.isColor) {
        mat.parametricRimColorFactor.set('#4f3c28');
        mat.parametricRimFresnelPowerFactor = 7.2;
        mat.parametricRimLiftFactor = 0.06;
      }
    }

    if (typeof mat.outlineWidthFactor === 'number') {
      mat.outlineWidthFactor = base.outlineWidth > 0 ? Math.max(base.outlineWidth, 0.0012) : 0.0011;
    }
    if (mat.outlineColorFactor?.isColor) {
      mat.outlineColorFactor.copy(VRM_WARM_OUTLINE);
    }
  }
}

export async function loadVrmNpcRig(spec, theme = getActiveTheme()) {
  if (!isVrmEligibleSpec(spec)) return null;
  const role = detectNpcRole(spec);
  const variant = selectVrmVariant(spec);
  const buffer = await fetchVrmBuffer(variant.url);
  if (!buffer) return null;

  const loader = new GLTFLoader();
  loader.register((parser) => new VRMLoaderPlugin(parser));

  let gltf;
  try {
    gltf = await loader.parseAsync(buffer.slice(0), '');
  } catch (err) {
    console.warn('[vrm-npc] 解析 VRM 失敗，將退回程式化造型：', err);
    return null;
  }

  const vrm = gltf?.userData?.vrm;
  if (!vrm || !vrm.scene) return null;

  try {
    const isVrm0 = vrm.meta?.metaVersion === '0';
    if (isVrm0 && typeof VRMUtils?.rotateVRM0 === 'function') {
      VRMUtils.rotateVRM0(vrm);
    }
    if (isVrm0 && typeof VRMUtils?.removeUnnecessaryVertices === 'function') {
      VRMUtils.removeUnnecessaryVertices(vrm.scene);
    }
    if (typeof VRMUtils?.combineSkeletons === 'function') {
      VRMUtils.combineSkeletons(vrm.scene);
    }
  } catch {
    // 忽略最佳化工具非致命錯誤
  }

  const mats = collectVrmMaterials(vrm);
  dedupeVrmTextures(mats, variant.key);
  const palette = resolveNpcPalette(spec, role.isElder);
  applyNpcSlotColors(mats, palette, variant.key, { skipHairBack: role.wantsBald });
  applyVrmHairMaskAndBaldScalp(vrm, mats, role);
  applyWarmSkinNormalization(mats, variant.key);
  snapshotBaseMaterialProps(mats);

  vrm.scene.traverse((obj) => {
    if (obj.isMesh || obj.isSkinnedMesh) {
      obj.castShadow = true;
      obj.receiveShadow = false;
      obj.frustumCulled = false;
    }
  });

  const isCyclist = isVrmCyclistSpec(spec);
  let bikeRig = null;
  if (isCyclist) {
    bikeRig = await loadGlbBicycleRig(spec);
  }

  const seed = hashName(spec.name);
  const scaleFactor = (role.isElder ? 0.94 : 0.96) + seed * 0.08;
  vrm.scene.scale.setScalar(scaleFactor);

  const attachedObjects = attachVrmAccessories(vrm, spec, variant, palette, role.isElder && !isCyclist);
  const hairSwayPivot = attachVrmHairExtension(vrm, role, variant, palette, attachedObjects);

  const hum = vrm.humanoid;
  const bones = hum
    ? {
        hips: hum.getNormalizedBoneNode('hips'),
        spine: hum.getNormalizedBoneNode('spine'),
        chest: hum.getNormalizedBoneNode('chest'),
        neck: hum.getNormalizedBoneNode('neck'),
        head: hum.getNormalizedBoneNode('head'),
        leftUpperArm: hum.getNormalizedBoneNode('leftUpperArm'),
        leftLowerArm: hum.getNormalizedBoneNode('leftLowerArm'),
        leftHand: hum.getNormalizedBoneNode('leftHand'),
        rightUpperArm: hum.getNormalizedBoneNode('rightUpperArm'),
        rightLowerArm: hum.getNormalizedBoneNode('rightLowerArm'),
        rightHand: hum.getNormalizedBoneNode('rightHand'),
        leftUpperLeg: hum.getNormalizedBoneNode('leftUpperLeg'),
        leftLowerLeg: hum.getNormalizedBoneNode('leftLowerLeg'),
        rightUpperLeg: hum.getNormalizedBoneNode('rightUpperLeg'),
        rightLowerLeg: hum.getNormalizedBoneNode('rightLowerLeg'),
      }
    : {};

  const hipsBaseY = bones.hips ? bones.hips.position.y : 0;
  if (bones.leftUpperArm) bones.leftUpperArm.rotation.z = -1.18;
  if (bones.rightUpperArm) bones.rightUpperArm.rotation.z = 1.18;
  if (bones.leftLowerArm) bones.leftLowerArm.rotation.y = -0.18;
  if (bones.rightLowerArm) bones.rightLowerArm.rotation.y = 0.18;
  if (role.isElder && !isCyclist) {
    if (bones.spine) bones.spine.rotation.x = 0.12;
    if (bones.chest) bones.chest.rotation.x = 0.08;
    if (bones.neck) bones.neck.rotation.x = -0.10;
  }
  stabilizeVrmSpringBones(vrm);
  vrm.update(0);

  let rootScene = vrm.scene;
  if (bikeRig) {
    const wrapper = new THREE.Group();
    wrapper.add(bikeRig.scene);
    vrm.scene.position.set(0, bikeRig.variant.saddleY - 0.86 * scaleFactor, bikeRig.variant.saddleZ);
    wrapper.add(vrm.scene);
    rootScene = wrapper;
  }

  const vrmRig = {
    vrm,
    scene: rootScene,
    bikeRig,
    isCyclist,
    variantKey: variant.key,
    isElder: role.isElder && !isCyclist,
    bones,
    hipsBaseY,
    scaleFactor,
    phase: seed * Math.PI * 2,
    tagY: isCyclist ? Math.max(variant.tagY * scaleFactor, 2.15) : variant.tagY * scaleFactor,
    collisionRadius: isCyclist ? 0.85 : variant.collisionRadius,
    attachedObjects,
    hairSwayPivot,
    springsNeedReset: true,
    wasSkippingSprings: true,
  };

  syncVrmTheme(vrmRig, theme);
  return vrmRig;
}

export function updateVrmNpcRig(
  vrmRig,
  dt,
  { t = 0, animKind = 'idle', isMoving = false, distToPlayer = 999, inSameSpace = true } = {}
) {
  if (!vrmRig?.vrm) return;
  if (!inSameSpace || distToPlayer > 75) return;

  const { vrm, bones, hipsBaseY, phase, isElder } = vrmRig;
  const pace = isElder ? 0.78 : 1.0;
  const wt = t * pace + phase;

  if (bones.hips) bones.hips.position.y = hipsBaseY;
  if (bones.spine) bones.spine.rotation.set(isElder ? 0.12 : 0, 0, 0);
  if (bones.chest) bones.chest.rotation.set(isElder ? 0.08 : 0, 0, 0);
  if (bones.neck) bones.neck.rotation.set(isElder ? -0.10 : 0, 0, 0);
  if (bones.head) bones.head.rotation.set(0, 0, 0);
  if (bones.leftUpperArm) bones.leftUpperArm.rotation.set(0, 0, -1.18);
  if (bones.rightUpperArm) bones.rightUpperArm.rotation.set(0, 0, 1.18);
  if (bones.leftLowerArm) bones.leftLowerArm.rotation.set(0, -0.18, 0);
  if (bones.rightLowerArm) bones.rightLowerArm.rotation.set(0, 0.18, 0);
  if (bones.leftHand) bones.leftHand.rotation.set(0, 0, 0);
  if (bones.rightHand) bones.rightHand.rotation.set(0, 0, 0);
  if (bones.leftUpperLeg) bones.leftUpperLeg.rotation.set(0, 0, 0);
  if (bones.rightUpperLeg) bones.rightUpperLeg.rotation.set(0, 0, 0);
  if (bones.leftLowerLeg) bones.leftLowerLeg.rotation.set(0, 0, 0);
  if (bones.rightLowerLeg) bones.rightLowerLeg.rotation.set(0, 0, 0);

  let happyWeight = distToPlayer < 5.5 ? 0.35 : 0.0;

  if (vrmRig.bikeRig) {
    updateGlbBicycleRig(vrmRig.bikeRig, dt, isMoving);
    const p = vrmRig.bikeRig.pedalPhase;
    if (bones.spine) bones.spine.rotation.set(0.24, 0, 0);
    if (bones.chest) bones.chest.rotation.set(0.16, 0, 0);
    if (bones.neck) bones.neck.rotation.set(-0.22, 0, 0);
    setUpperArmPose(bones.leftUpperArm, -Math.PI * 0.22, -0.42, -1.15);
    setUpperArmPose(bones.rightUpperArm, -Math.PI * 0.22, 0.42, 1.15);
    if (bones.leftLowerArm) bones.leftLowerArm.rotation.set(0, -0.38, 0);
    if (bones.rightLowerArm) bones.rightLowerArm.rotation.set(0, 0.38, 0);
    if (bones.leftUpperLeg) bones.leftUpperLeg.rotation.x = -0.82 + Math.sin(p) * 0.32;
    if (bones.leftLowerLeg) bones.leftLowerLeg.rotation.x = 1.08 - Math.sin(p) * 0.40;
    if (bones.rightUpperLeg) bones.rightUpperLeg.rotation.x = -0.82 - Math.sin(p) * 0.32;
    if (bones.rightLowerLeg) bones.rightLowerLeg.rotation.x = 1.08 + Math.sin(p) * 0.40;
  } else if (isMoving) {
    const walkT = wt * 6.4;
    const legSwing = Math.sin(walkT) * 0.42;
    if (bones.leftUpperLeg) bones.leftUpperLeg.rotation.x = -legSwing;
    if (bones.rightUpperLeg) bones.rightUpperLeg.rotation.x = legSwing;
    if (bones.leftLowerLeg) bones.leftLowerLeg.rotation.x = Math.max(0, Math.sin(walkT)) * 0.48;
    if (bones.rightLowerLeg) bones.rightLowerLeg.rotation.x = Math.max(0, -Math.sin(walkT)) * 0.48;
    if (bones.leftUpperArm) bones.leftUpperArm.rotation.y = -legSwing * 0.85;
    if (bones.rightUpperArm) bones.rightUpperArm.rotation.y = -legSwing * 0.85;
    if (bones.hips) bones.hips.position.y = hipsBaseY + Math.abs(Math.cos(walkT)) * 0.028;
    if (bones.chest) bones.chest.rotation.x += 0.04;
  } else if (animKind === 'wave') {
    const w = Math.sin(wt * 4.2);
    const wristLag = Math.sin(wt * 4.2 - 0.55);
    setUpperArmPose(bones.rightUpperArm, -Math.PI * 0.48, -0.22 - w * 0.08, 0.36);
    if (bones.rightLowerArm) bones.rightLowerArm.rotation.set(0, 1.42 + w * 0.28, 0);
    if (bones.rightHand) bones.rightHand.rotation.set(0, wristLag * 0.16, 0);
    if (bones.leftUpperArm) bones.leftUpperArm.rotation.z = -1.18 - Math.sin(wt * 1.9) * 0.025;
    if (bones.chest) bones.chest.rotation.x += Math.sin(wt * 2.1) * 0.025;
    if (bones.head) bones.head.rotation.z = -0.04 + w * 0.03;
    happyWeight = Math.max(happyWeight, 0.72);
  } else if (animKind === 'cheer') {
    const swing = Math.sin(wt * 4.8) * 0.10;
    setUpperArmPose(bones.leftUpperArm, -Math.PI * 0.44, 0.92 + swing, -0.26);
    setUpperArmPose(bones.rightUpperArm, -Math.PI * 0.44, -0.92 - swing, 0.26);
    if (bones.leftLowerArm) bones.leftLowerArm.rotation.set(0, -0.32 - swing * 0.4, 0);
    if (bones.rightLowerArm) bones.rightLowerArm.rotation.set(0, 0.32 + swing * 0.4, 0);
    if (bones.hips) bones.hips.position.y = hipsBaseY + Math.abs(Math.sin(wt * 4.8)) * 0.04;
    happyWeight = 0.85;
  } else if (animKind === 'nod') {
    if (bones.head) bones.head.rotation.x = Math.sin(wt * 3.0) * 0.15;
    if (bones.neck) bones.neck.rotation.x += Math.sin(wt * 3.0) * 0.06;
  } else if (animKind === 'look') {
    if (bones.head) bones.head.rotation.y = Math.sin(wt * 1.45) * 0.36;
    if (bones.neck) bones.neck.rotation.y = Math.sin(wt * 1.45) * 0.12;
  } else if (animKind === 'bounce') {
    const b = Math.abs(Math.sin(wt * 3.2));
    if (bones.hips) bones.hips.position.y = hipsBaseY + b * 0.055;
    if (bones.leftUpperArm) bones.leftUpperArm.rotation.z = -1.06 - b * 0.16;
    if (bones.rightUpperArm) bones.rightUpperArm.rotation.z = 1.06 + b * 0.16;
    happyWeight = Math.max(happyWeight, 0.5);
  } else {
    const breath = Math.sin(wt * 1.85);
    if (bones.chest) bones.chest.rotation.x += breath * 0.025;
    if (bones.leftUpperArm) bones.leftUpperArm.rotation.z = -1.18 - breath * 0.025;
    if (bones.rightUpperArm) bones.rightUpperArm.rotation.z = 1.18 + breath * 0.025;
  }

  const expr = vrm.expressionManager;
  if (expr) {
    const blinkCycle = wt % 3.9;
    const blinkVal = blinkCycle < 0.14 ? Math.sin((blinkCycle / 0.14) * Math.PI) : 0;
    expr.setValue('blink', blinkVal);
    expr.setValue('happy', happyWeight);
  }

  const clampedDt = Math.min(Math.max(dt || 0, 0), 0.05);
  if (vrmRig.hairSwayPivot) {
    const hairAmp = isMoving ? 0.045 : 0.016;
    const hairFreq = isMoving ? 5.2 : 1.7;
    vrmRig.hairSwayPivot.rotation.x = Math.sin(wt * hairFreq) * hairAmp;
    vrmRig.hairSwayPivot.rotation.z = Math.cos(wt * hairFreq * 0.7) * hairAmp * 0.45;
  }

  const skipSprings = COMPACT_DEVICE || distToPlayer > 30;
  if (skipSprings) {
    vrmRig.wasSkippingSprings = true;
    vrm.humanoid?.update();
    vrm.expressionManager?.update();
    vrm.nodeConstraintManager?.update();
  } else {
    if (vrmRig.springsNeedReset || vrmRig.wasSkippingSprings) {
      vrm.humanoid?.update();
      vrm.scene.updateMatrixWorld(true);
      vrm.springBoneManager?.reset?.();
      vrmRig.springsNeedReset = false;
      vrmRig.wasSkippingSprings = false;
    }
    vrm.update(clampedDt);
  }
}

export function disposeVrmNpcRig(vrmRig) {
  if (!vrmRig?.vrm) return;
  if (Array.isArray(vrmRig.attachedObjects)) {
    for (const mesh of vrmRig.attachedObjects) {
      mesh?.parent?.remove?.(mesh);
      mesh?.geometry?.dispose?.();
    }
  }
  if (vrmRig.bikeRig) {
    disposeGlbRig(vrmRig.bikeRig);
  }
  if (vrmRig.scene?.parent) {
    vrmRig.scene.parent.remove(vrmRig.scene);
  }
  const vrmRoot = vrmRig.vrm.scene;
  if (vrmRoot?.parent) {
    vrmRoot.parent.remove(vrmRoot);
  }
  vrmRoot?.traverse?.((obj) => {
    if (obj.geometry) {
      obj.geometry.dispose?.();
    }
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!m) continue;
        for (const slot of MTOON_TEX_SLOTS) {
          const tex = m[slot];
          if (tex && tex.isTexture && !sharedTextureSet.has(tex)) {
            tex.dispose?.();
          }
        }
        m.dispose?.();
      }
    }
  });
}
