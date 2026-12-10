/**
 * GLB 模型載入、賽璐珞卡通化、動畫播放與生命週期管理：
 * - 支援動物（貓／柴犬／臘腸犬／小狗／熊貓）、專屬長輩人物（含 Idle / Walk 動畫）與 3D 腳踏車
 * - 自動將 PBR 材質轉換為 toon() / toonMapped()，完整融入 shinkai 與吉卜力主題著色器
 * - 共享樣板幾何與貼圖快取，確保行動裝置與多實例零記憶體浪費
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { isCompactPerformanceDevice } from '../core/engine.js';
import {
  NPC_WARM_GRAD,
  applyThemeShaderHook,
  toon,
  toonMapped,
  toonNpc,
  toonNpcMapped,
} from '../render/kit.js';
import { createWarmSkinLiftedTexture, liftWarmColorHex, pickWarmSkinHex } from './npc-tone.js';

const BASE_URL = (import.meta.env?.BASE_URL || '/').replace(/\/?$/, '/');

const ANIMAL_VARIANTS = {
  cat: {
    key: 'cat',
    url: `${BASE_URL}models/animals/xup6pb1w.glb`,
    rotY: -Math.PI / 2,
    scale: 0.62,
    tagY: 0.90,
    collisionRadius: 0.34,
  },
  dog: {
    key: 'dog',
    url: `${BASE_URL}models/animals/gl1xu.glb`,
    rotY: 0,
    scale: 0.86,
    tagY: 0.98,
    collisionRadius: 0.38,
  },
  dachshund: {
    key: 'dachshund',
    url: `${BASE_URL}models/animals/t1cxio1f.glb`,
    rotY: 0,
    scale: 0.72,
    tagY: 0.84,
    collisionRadius: 0.38,
  },
  puppy: {
    key: 'puppy',
    url: `${BASE_URL}models/animals/pas04.glb`,
    rotY: 0,
    scale: 1.15,
    tagY: 0.76,
    collisionRadius: 0.32,
  },
  panda: {
    key: 'panda',
    url: `${BASE_URL}models/animals/giant-panda.glb`,
    rotY: -Math.PI / 2,
    scale: 1.05,
    tagY: 1.45,
    collisionRadius: 0.68,
  },
};

const ELDER_VARIANTS = {
  retired_man: {
    key: 'retired_man',
    url: `${BASE_URL}models/human/retired-man-in-sweater-vest.glb`,
    scale: 1.0,
    tagY: 2.08,
    collisionRadius: 0.46,
  },
  grandmother_glasses: {
    key: 'grandmother_glasses',
    url: `${BASE_URL}models/human/grandmother-with-glasses.glb`,
    scale: 1.0,
    tagY: 1.96,
    collisionRadius: 0.45,
  },
  older_woman_dress: {
    key: 'older_woman_dress',
    url: `${BASE_URL}models/human/older-woman-in-floral-dress.glb`,
    scale: 1.0,
    tagY: 1.96,
    collisionRadius: 0.45,
  },
};

const BIKE_VARIANTS = {
  city: {
    key: 'city',
    url: `${BASE_URL}models/vehicles/city-bike.glb`,
    scale: 1.0,
    saddleY: 0.85,
    saddleZ: -0.24,
    handleY: 1.04,
    handleZ: 0.25,
    crankY: 0.29,
    crankZ: -0.10,
  },
  enduro: {
    key: 'enduro',
    url: `${BASE_URL}models/vehicles/enduro-bike.glb`,
    scale: 1.0,
    saddleY: 0.90,
    saddleZ: -0.27,
    handleY: 1.05,
    handleZ: 0.28,
    crankY: 0.35,
    crankZ: -0.18,
  },
};

const COMPACT_DEVICE = isCompactPerformanceDevice();
const GLB_FETCH_TIMEOUT_MS = 60000;
const bufferPromiseCache = new Map();
const templateCache = new Map();
const sharedGlbTextureSet = new Set();
const warmGlbTexCache = new Map();
const animalCoatTexCache = new Map();
const warmEmissiveTint = new THREE.Color('#fff1e0');
const tmpTint = new THREE.Color();
const tmpBase = new THREE.Color();
const tmpPrimary = new THREE.Color();
const tmpPrimaryRgb = { r: 0, g: 0, b: 0 };
const tmpBox = new THREE.Box3();
const tmpVecA = new THREE.Vector3();
const tmpVecB = new THREE.Vector3();
const ELDER_NAME_REGEX = /(?:爺爺|奶奶|阿公|阿嬤|阿伯|伯伯|阿婆|長輩|老太太|老奶奶|老先生|老爺爺|老[鄭王張李陳林黃周吳])|伯$/;
const ELDER_DESC_REGEX = /(?:爺爺|奶奶|阿公|阿嬤|阿伯|伯伯|阿婆|長輩|老太太|老奶奶|老先生|老爺爺|老婦人|老人|老伯|年長|銀髮老人|拐杖|駝背)/;

function hashName(str) {
  let h = 2166136261;
  const s = String(str || 'npc');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

export function isGlbAnimalSpec(spec) {
  if (!spec) return false;
  const arch = String(spec.archetype || '').toLowerCase();
  return arch === 'cat' || arch === 'dog' || arch === 'panda';
}

export function isGlbElderSpec(spec) {
  if (!spec) return false;
  const arch = String(spec.archetype || 'human').toLowerCase();
  if (arch && arch !== 'human') return false;
  const anim = String(spec.animation || '').toLowerCase();
  if (anim === 'ride') return false;
  if (Array.isArray(spec.accessories)) {
    for (const acc of spec.accessories) {
      if (/bike|bicycle|單車|腳踏車/i.test(String(acc))) return false;
    }
  }
  const hair = String(spec.hairStyle || '').toLowerCase();
  const name = String(spec.name || '');
  const desc = String(spec.description || '');
  if (hair === 'bald' || /光頭|禿頭|光亮|和尚頭|光溜溜|平頭|\bbald\b/i.test(`${name} ${desc}`)) {
    return false;
  }
  return ELDER_NAME_REGEX.test(name) || ELDER_DESC_REGEX.test(desc);
}

function registerTexturesFromRoot(root) {
  root?.traverse?.((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const m of mats) {
      if (!m) continue;
      for (const k of ['map', 'emissiveMap', 'alphaMap', 'normalMap', 'roughnessMap', 'metalnessMap']) {
        if (m[k]?.isTexture) {
          sharedGlbTextureSet.add(m[k]);
        }
      }
    }
  });
}

function fetchGlbBuffer(url) {
  if (bufferPromiseCache.has(url)) {
    return bufferPromiseCache.get(url);
  }
  const promise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), GLB_FETCH_TIMEOUT_MS);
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
  bufferPromiseCache.set(url, promise);
  return promise;
}

function fetchAndParseGlbTemplate(url) {
  if (templateCache.has(url)) {
    return templateCache.get(url);
  }
  const promise = (async () => {
    try {
      const buf = await fetchGlbBuffer(url);
      if (!buf) {
        templateCache.delete(url);
        return null;
      }

      const loader = new GLTFLoader();
      const gltf = await loader.parseAsync(buf, url);
      if (!gltf?.scene) {
        templateCache.delete(url);
        return null;
      }
      registerTexturesFromRoot(gltf.scene);
      bufferPromiseCache.delete(url);
      return {
        scene: gltf.scene,
        animations: gltf.animations || [],
      };
    } catch {
      templateCache.delete(url);
      return null;
    }
  })();
  templateCache.set(url, promise);
  return promise;
}

function resolveTintForMaterial(matName, tintMap) {
  if (!tintMap || !matName) return null;
  const n = String(matName);
  if (/Skin|Face|Hair|Glasses|Frame|Pearl|Gold|Steel|Sole/i.test(n)) return null;
  if (/Vest|Cardigan|Blouse|Dress|Shirt/i.test(n) && tintMap.top) {
    return { hex: tintMap.top, mix: /Shirt/i.test(n) ? 0.25 : 0.45 };
  }
  if (/Slacks|Skirt|Tights|Trousers|Pants/i.test(n) && tintMap.bottom) {
    return { hex: tintMap.bottom, mix: 0.48 };
  }
  return null;
}

function liftCelCoatRgb(hex, minLuma = 0.19) {
  try {
    tmpPrimary.set(hex || '#d88c44');
  } catch {
    tmpPrimary.set('#d88c44');
  }
  tmpPrimary.getRGB(tmpPrimaryRgb, THREE.SRGBColorSpace);
  let { r, g, b } = tmpPrimaryRgb;
  const luma = 0.299 * r + 0.587 * g + 0.114 * b;
  if (luma < minLuma) {
    // 過深黑毛保留藍灰炭調明度，避免在賽璐珞著色下成純黑一團
    const t = Math.min(1, (minLuma - luma) / Math.max(0.08, 0.28 - luma));
    r = r + (0.20 - r) * t;
    g = g + (0.22 - g) * t;
    b = b + (0.27 - b) * t;
  }
  return [r * 255, g * 255, b * 255];
}

/**
 * 依敘述指定毛色與花斑樣式，於離屏 Canvas 動態重繪貓／狗貼圖並快取：
 * - 保留深色瞳孔、鼻頭與粉紅耳內／口腔細節
 * - 支援 solid、shiba、husky、tuxedo、calico、tabby 花色層次
 */
function createAnimalCoatTexture(
  baseTex,
  cacheKey,
  { primaryHex, secondaryHex = '#fff5e1', pattern = 'solid', maxSize = COMPACT_DEVICE ? 256 : 512 } = {}
) {
  if (!baseTex || !baseTex.isTexture || !baseTex.image) return baseTex;
  if (animalCoatTexCache.has(cacheKey)) {
    return animalCoatTexCache.get(cacheKey);
  }

  const img = baseTex.image;
  const imgW = img.width || img.naturalWidth || 0;
  const imgH = img.height || img.naturalHeight || 0;
  if (!imgW || !imgH) return baseTex;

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
  let furSum = 0;
  let furCount = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] <= 24) continue;
    const r = data[i] / 255;
    const g = data[i + 1] / 255;
    const b = data[i + 2] / 255;
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    if (luma <= 0.125 || (luma < 0.18 && chroma < 0.08)) continue;
    furSum += luma;
    furCount++;
  }
  const avgLuma = furCount > 0 ? Math.max(0.22, Math.min(0.82, furSum / furCount)) : 0.52;

  const [pr, pg, pb] = liftCelCoatRgb(primaryHex, 0.19);
  const [sr, sg, sb] = liftCelCoatRgb(secondaryHex || '#fff5e1', 0.22);
  const [calOrangeR, calOrangeG, calOrangeB] = liftCelCoatRgb('#dc7a38', 0.19);
  const [calDarkR, calDarkG, calDarkB] = liftCelCoatRgb('#333646', 0.20);
  const [calWhiteR, calWhiteG, calWhiteB] = liftCelCoatRgb('#f7f1e5', 0.22);

  const twoTone = pattern === 'shiba' || pattern === 'husky' || pattern === 'tuxedo';

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] <= 8) continue;
    const r = data[i] / 255;
    const g = data[i + 1] / 255;
    const b = data[i + 2] / 255;
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);

    // 保留極暗瞳孔／鼻頭／眼線與粉紅耳內或舌頭特徵
    if (luma <= 0.125 || (luma < 0.18 && chroma < 0.08)) continue;
    if (r > g + 0.16 && r > b + 0.12 && chroma > 0.18 && luma > 0.34) continue;

    const shadeRatio = Math.max(0.62, Math.min(1.26, 0.72 + (luma / avgLuma) * 0.28));
    let tr = pr;
    let tg = pg;
    let tb = pb;

    if (pattern === 'calico') {
      const px = (i >> 2) % w;
      const py = Math.floor((i >> 2) / w);
      const u = px / w;
      const v = py / h;
      const wave = Math.sin(u * 13.0 + v * 9.0) + Math.cos(u * 19.0 - v * 15.0);
      if (luma >= avgLuma * 1.12 && chroma < 0.16) {
        tr = calWhiteR;
        tg = calWhiteG;
        tb = calWhiteB;
      } else if (wave > 0.52) {
        tr = calOrangeR;
        tg = calOrangeG;
        tb = calOrangeB;
      } else if (wave < -0.62) {
        tr = calDarkR;
        tg = calDarkG;
        tb = calDarkB;
      } else {
        tr = calWhiteR;
        tg = calWhiteG;
        tb = calWhiteB;
      }
    } else if (twoTone) {
      const isBellyLight =
        (luma >= avgLuma * 1.12 && chroma < 0.16) ||
        (pattern === 'tuxedo' && luma >= Math.max(0.68, avgLuma * 1.18)) ||
        ((pattern === 'shiba' || pattern === 'husky') && luma >= 0.74 && chroma < 0.14);
      if (isBellyLight) {
        tr = sr;
        tg = sg;
        tb = sb;
      }
    } else if (pattern === 'tabby') {
      const px = (i >> 2) % w;
      const py = Math.floor((i >> 2) / w);
      const stripe = Math.sin(((px / w) * 26 + (py / h) * 8) * Math.PI);
      if (stripe > 0.45) {
        tr *= 0.70;
        tg *= 0.70;
        tb *= 0.70;
      }
    }

    data[i] = Math.min(255, Math.max(0, Math.round(tr * shadeRatio)));
    data[i + 1] = Math.min(255, Math.max(0, Math.round(tg * shadeRatio)));
    data[i + 2] = Math.min(255, Math.max(0, Math.round(tb * shadeRatio)));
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

  animalCoatTexCache.set(cacheKey, recolored);
  sharedGlbTextureSet.add(recolored);
  return recolored;
}

function convertMaterialToToon(origMat, opts, instanceMaterials) {
  if (!origMat) return origMat;
  if (origMat.isMeshToonMaterial) return origMat;

  const {
    tintMap = null,
    warmNpc = true,
    isElder = false,
    isAnimal = false,
    coat = null,
    seed = 0.5,
    variantKey = '',
  } = opts || {};

  const matName = String(origMat.name || '');

  if (origMat.color?.isColor) {
    tmpBase.copy(origMat.color);
  } else {
    tmpBase.set('#ffffff');
  }

  const tintInfo = resolveTintForMaterial(matName, tintMap);
  if (tintInfo) {
    tmpTint.set(tintInfo.hex);
    tmpBase.lerp(tmpTint, tintInfo.mix);
  }

  let hex = `#${tmpBase.getHexString()}`;
  let texMap = origMat.map?.isTexture ? origMat.map : null;

  if (isElder) {
    const skinHex = pickWarmSkinHex(seed);
    if (/^Skin/i.test(matName)) {
      hex = skinHex;
    } else if (/Tights/i.test(matName)) {
      hex = '#f4d8be';
    } else if (/^Face/i.test(matName) && texMap) {
      sharedGlbTextureSet.add(texMap);
      texMap = createWarmSkinLiftedTexture(texMap, `glb-face|${variantKey}|${matName}`, {
        maxSize: 512,
        cacheMap: warmGlbTexCache,
        sharedSet: sharedGlbTextureSet,
        targetHex: skinHex,
        minSkinLuma: 0.80,
      });
      hex = '#fffaf4';
    } else if (/^Hair/i.test(matName)) {
      hex = liftWarmColorHex(hex, { minLuma: 0.58, warmMix: 0.16 });
    } else {
      const isDetailTrim = /Glasses|Frame|Sole|Steel|Strap|Pearl|Gold/i.test(matName);
      hex = liftWarmColorHex(hex, {
        minLuma: isDetailTrim ? 0.18 : 0.28,
        warmMix: isDetailTrim ? 0.08 : 0.14,
      });
    }
  } else if (isAnimal) {
    if (texMap) {
      sharedGlbTextureSet.add(texMap);
      if (coat?.primaryHex) {
        const coatKey = `glb-animal|${variantKey}|${coat.primaryHex}|${coat.secondaryHex || ''}|${coat.pattern || 'solid'}|${COMPACT_DEVICE ? 256 : 512}`;
        texMap = createAnimalCoatTexture(texMap, coatKey, coat);
        hex = '#ffffff';
      } else {
        hex = '#fff6eb';
      }
    } else {
      hex = coat?.primaryHex
        ? liftWarmColorHex(coat.primaryHex, { minLuma: 0.22, warmMix: 0.10 })
        : liftWarmColorHex(hex, { minLuma: 0.30, warmMix: 0.14 });
    }
  } else if (!texMap) {
    hex = liftWarmColorHex(hex, { minLuma: 0.16, warmMix: 0.0 });
  }

  const isTransparent = Boolean(origMat.transparent) || (origMat.opacity !== undefined && origMat.opacity < 0.99);

  let nextMat;
  if (warmNpc) {
    if (texMap) {
      sharedGlbTextureSet.add(texMap);
      nextMat = toonNpcMapped(texMap, {
        color: hex,
        transparent: isTransparent,
        opacity: origMat.opacity ?? 1,
        side: origMat.side,
      });
      instanceMaterials.push(nextMat);
    } else if (!isTransparent && origMat.side === THREE.FrontSide) {
      nextMat = toonNpc(hex);
    } else {
      nextMat = new THREE.MeshToonMaterial({
        color: hex,
        gradientMap: NPC_WARM_GRAD,
        transparent: isTransparent,
        opacity: origMat.opacity ?? 1,
        side: origMat.side ?? THREE.FrontSide,
      });
      nextMat.userData.baseColor = nextMat.color.clone();
      nextMat.userData.npcWarm = true;
      nextMat.emissive.copy(nextMat.color).lerp(warmEmissiveTint, 0.2);
      nextMat.emissiveIntensity = 0.14;
      applyThemeShaderHook(nextMat);
      instanceMaterials.push(nextMat);
    }
  } else if (texMap) {
    sharedGlbTextureSet.add(texMap);
    nextMat = toonMapped(texMap, {
      color: hex,
      transparent: isTransparent,
      opacity: origMat.opacity ?? 1,
      side: origMat.side,
    });
    instanceMaterials.push(nextMat);
  } else if (!isTransparent && origMat.side === THREE.FrontSide) {
    nextMat = toon(hex);
  } else {
    nextMat = new THREE.MeshToonMaterial({
      color: hex,
      transparent: isTransparent,
      opacity: origMat.opacity ?? 1,
      side: origMat.side ?? THREE.FrontSide,
    });
    instanceMaterials.push(nextMat);
  }

  return nextMat;
}

export function convertGlbToToon(rootScene, opts = {}) {
  const { warmNpc = true } = opts || {};
  const instanceMaterials = [];
  const oldMaterials = new Set();

  rootScene?.traverse?.((obj) => {
    if (!obj.isMesh && !obj.isSkinnedMesh) return;
    obj.castShadow = true;
    obj.receiveShadow = !warmNpc;
    if (obj.isSkinnedMesh) {
      obj.frustumCulled = false;
    }
    if (!obj.material) return;
    if (Array.isArray(obj.material)) {
      obj.material = obj.material.map((m) => {
        if (m && !m.isMeshToonMaterial) oldMaterials.add(m);
        return convertMaterialToToon(m, opts, instanceMaterials);
      });
    } else {
      if (!obj.material.isMeshToonMaterial) oldMaterials.add(obj.material);
      obj.material = convertMaterialToToon(obj.material, opts, instanceMaterials);
    }
  });

  // 釋放複製體上暫時產生的原始 PBR 材質（不釋放共享貼圖）
  for (const m of oldMaterials) {
    m?.dispose?.();
  }
  return instanceMaterials;
}

function groundAndCenterScene(wrapper, modelRoot) {
  wrapper.updateMatrixWorld(true);
  tmpBox.setFromObject(modelRoot);
  if (!tmpBox.isEmpty()) {
    const cx = (tmpBox.min.x + tmpBox.max.x) * 0.5;
    const cz = (tmpBox.min.z + tmpBox.max.z) * 0.5;
    modelRoot.position.x -= cx;
    modelRoot.position.z -= cz;
    modelRoot.position.y -= tmpBox.min.y;
  }
}

function selectAnimalVariant(spec) {
  const arch = String(spec?.archetype || '').toLowerCase();
  const name = String(spec?.name || '');
  const combined = `${name} ${String(spec?.description || '')}`;

  if (arch === 'panda') return ANIMAL_VARIANTS.panda;
  if (arch === 'cat') return ANIMAL_VARIANTS.cat;
  if (/臘腸|dachshund/i.test(combined)) return ANIMAL_VARIANTS.dachshund;
  if (/小狗|幼犬|puppy/i.test(combined)) return ANIMAL_VARIANTS.puppy;
  return ANIMAL_VARIANTS.dog;
}

export async function loadGlbAnimalRig(spec) {
  if (!isGlbAnimalSpec(spec)) return null;
  const arch = String(spec?.archetype || '').toLowerCase();
  const name = String(spec.name || '');
  const variant = selectAnimalVariant(spec);

  const tpl = await fetchAndParseGlbTemplate(variant.url);
  if (!tpl) return null;

  const modelRoot = tpl.scene.clone(true);
  modelRoot.rotation.y = variant.rotY;
  modelRoot.scale.setScalar(variant.scale);

  const hasCoatSpec =
    spec.coatSpecified !== undefined ? Boolean(spec.coatSpecified) : Boolean(spec.colors?.top);
  const coat =
    hasCoatSpec && arch !== 'panda'
      ? {
          primaryHex: spec.colors?.top || '#d88c44',
          secondaryHex: spec.colors?.accent || '#fff5e1',
          pattern: spec.coatPattern || 'solid',
        }
      : null;

  const instanceMaterials = convertGlbToToon(modelRoot, {
    warmNpc: true,
    isAnimal: true,
    coat,
    variantKey: variant.key,
  });
  const wrapper = new THREE.Group();
  wrapper.add(modelRoot);
  groundAndCenterScene(wrapper, modelRoot);

  return {
    kind: 'animal',
    scene: wrapper,
    modelRoot,
    baseY: modelRoot.position.y,
    baseScale: variant.scale,
    phase: hashName(name) * Math.PI * 2,
    tagY: variant.tagY,
    collisionRadius: variant.collisionRadius,
    instanceMaterials,
    mixer: null,
  };
}

export function updateGlbAnimalRig(
  rig,
  dt,
  { t = 0, animKind = 'idle', distToPlayer = 999, inSameSpace = true } = {}
) {
  if (!rig?.modelRoot) return;
  if (!inSameSpace || distToPlayer > 75) return;

  const wt = t + rig.phase;
  const near = distToPlayer < 5.5;
  const s = rig.baseScale;

  if (animKind === 'bounce' || near) {
    const hop = Math.abs(Math.sin(wt * (near ? 4.4 : 3.4)));
    rig.modelRoot.position.y = rig.baseY + hop * (near ? 0.045 : 0.065);
    rig.modelRoot.scale.set(s * (1 + hop * 0.03), s * (1 - hop * 0.03), s * (1 + hop * 0.03));
    rig.modelRoot.rotation.z = Math.sin(wt * 3.4) * 0.035;
  } else if (animKind === 'look') {
    rig.modelRoot.position.y = rig.baseY;
    rig.modelRoot.scale.setScalar(s);
    rig.modelRoot.rotation.z = Math.sin(wt * 1.5) * 0.04;
  } else {
    const breath = Math.sin(wt * 2.2) * 0.025;
    rig.modelRoot.position.y = rig.baseY;
    rig.modelRoot.scale.set(s * (1 - breath * 0.4), s * (1 + breath), s * (1 - breath * 0.4));
    rig.modelRoot.rotation.z = 0;
  }
  void dt;
}

function selectElderVariant(spec) {
  const name = String(spec?.name || '');
  const combined = `${name} ${String(spec?.description || '')}`;
  const gender = String(spec?.gender || '').toLowerCase();
  const isFemale = gender === 'female' || gender.includes('女') || /奶奶|阿嬤|阿婆|老太太|老婦人/.test(combined);
  const accStr = Array.isArray(spec?.accessories) ? spec.accessories.join(' ').toLowerCase() : '';

  if (isFemale) {
    return accStr.includes('glasses') || /奶奶|阿嬤/.test(combined)
      ? ELDER_VARIANTS.grandmother_glasses
      : ELDER_VARIANTS.older_woman_dress;
  }
  return ELDER_VARIANTS.retired_man;
}

export function getGlbAssetUrl(spec) {
  if (isGlbAnimalSpec(spec)) {
    return selectAnimalVariant(spec).url;
  }
  if (isGlbElderSpec(spec)) {
    return selectElderVariant(spec).url;
  }
  return null;
}

/**
 * 背景僅預先下載 GLB 檔案至記憶體緩衝快取，不阻塞主執行緒執行 GLTF 解析
 */
export function prefetchGlbAsset(spec) {
  const url = getGlbAssetUrl(spec);
  if (!url) return Promise.resolve(null);
  if (templateCache.has(url)) {
    return templateCache.get(url);
  }
  return fetchGlbBuffer(url);
}

function attachElderBunHair(wrapper, modelRoot, spec, variant, { wantsDoubleBun, wantsBun }) {
  const attachedMeshes = [];
  if (!wantsDoubleBun && !wantsBun) return attachedMeshes;

  wrapper.updateMatrixWorld(true);
  tmpBox.setFromObject(modelRoot);
  if (tmpBox.isEmpty()) return attachedMeshes;

  const topY = tmpBox.max.y;
  const centerX = (tmpBox.min.x + tmpBox.max.x) * 0.5;
  const centerZ = (tmpBox.min.z + tmpBox.max.z) * 0.5;

  let headBone = null;
  modelRoot.traverse((obj) => {
    if (!headBone && obj.isBone && /(?:^|[:_])head$/i.test(String(obj.name || ''))) {
      headBone = obj;
    }
  });
  if (!headBone) {
    modelRoot.traverse((obj) => {
      if (!headBone && obj.isBone && /head/i.test(String(obj.name || ''))) {
        headBone = obj;
      }
    });
  }

  const desc = String(spec?.description || '');
  const hasExplicitHairDesc = /(?:白髮|銀髮|灰髮|黑髮|金髮|紅髮|棕髮|頭?髮|包包頭|包頭)/.test(desc);
  let hairHex = variant.key === 'older_woman_dress' ? '#c8cfdb' : '#dce2eb';
  if (hasExplicitHairDesc && spec?.colors?.hair) {
    hairHex = liftWarmColorHex(spec.colors.hair, { minLuma: 0.45, warmMix: 0.12 });
  }
  const accentHex = liftWarmColorHex(spec?.colors?.accent || '#4482c4', { minLuma: 0.28, warmMix: 0.10 });
  const hairMat = toonNpc(hairHex);
  const accentMat = toonNpc(accentHex);

  let parent = modelRoot;
  let invScale = 1;
  let anchorX = centerX;
  let anchorY = topY - 0.11;
  let anchorZ = centerZ;

  if (headBone) {
    headBone.getWorldPosition(tmpVecA);
    headBone.getWorldScale(tmpVecB);
    const avgScale = (Math.abs(tmpVecB.x) + Math.abs(tmpVecB.y) + Math.abs(tmpVecB.z)) / 3;
    if (avgScale > 1e-4 && tmpVecA.y > topY * 0.55 && tmpVecA.y < topY + 0.1) {
      parent = headBone;
      invScale = 1 / avgScale;
      anchorX = tmpVecA.x;
      anchorY = topY - 0.12;
      anchorZ = tmpVecA.z;
    }
  }

  const placeAtWorld = (geo, mat, wx, wy, wz, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => {
    const mesh = new THREE.Mesh(geo, mat);
    if (parent !== modelRoot) {
      tmpVecA.set(wx, wy, wz);
      parent.worldToLocal(tmpVecA);
      mesh.position.copy(tmpVecA);
      mesh.scale.set(sx * invScale, sy * invScale, sz * invScale);
    } else {
      mesh.position.set(wx, wy, wz);
      mesh.scale.set(sx, sy, sz);
    }
    mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = true;
    mesh.receiveShadow = false;
    parent.add(mesh);
    attachedMeshes.push(mesh);
    return mesh;
  };

  if (wantsDoubleBun) {
    for (const dir of [-1, 1]) {
      placeAtWorld(
        new THREE.SphereGeometry(0.074, 14, 12),
        hairMat,
        anchorX + dir * 0.112,
        topY + 0.012,
        anchorZ - 0.032,
        1.0,
        0.92,
        0.96
      );
      placeAtWorld(
        new THREE.TorusGeometry(0.052, 0.012, 8, 14),
        accentMat,
        anchorX + dir * 0.102,
        topY - 0.004,
        anchorZ - 0.028,
        1,
        1,
        1,
        Math.PI / 2,
        dir * 0.5,
        0
      );
    }
    return attachedMeshes;
  }

  placeAtWorld(
    new THREE.SphereGeometry(0.092, 16, 12),
    hairMat,
    anchorX,
    Math.max(anchorY + 0.09, topY - 0.015),
    anchorZ - 0.105,
    1.04,
    0.92,
    0.96
  );
  placeAtWorld(
    new THREE.TorusGeometry(0.066, 0.014, 8, 16),
    accentMat,
    anchorX,
    Math.max(anchorY + 0.076, topY - 0.032),
    anchorZ - 0.092,
    1,
    1,
    1,
    1.25,
    0,
    0
  );
  return attachedMeshes;
}

export async function loadGlbElderRig(spec) {
  if (!isGlbElderSpec(spec)) return null;
  const name = String(spec?.name || '');
  const hair = String(spec?.hairStyle || '').toLowerCase();
  const combined = `${name} ${String(spec?.description || '')}`;
  const wantsDoubleBun =
    hair === 'double_bun' ||
    /雙包包頭|雙包頭|雙丸子頭|雙髻|春麗頭|哪吒頭|double[_ -]?bun/i.test(combined);
  const wantsBun =
    !wantsDoubleBun &&
    (hair === 'bun' || /包包頭|丸子頭|包子頭|高包頭|低包頭|包頭|高盤髮|盤髮|髻|\bbun\b/i.test(combined));
  const variant = selectElderVariant(spec);

  const tpl = await fetchAndParseGlbTemplate(variant.url);
  if (!tpl) return null;

  const modelRoot = SkeletonUtils.clone(tpl.scene);
  const seed = hashName(name);
  const scaleFactor = variant.scale * (0.97 + seed * 0.06);
  modelRoot.scale.setScalar(scaleFactor);

  const c = spec?.colors || {};
  const instanceMaterials = convertGlbToToon(modelRoot, {
    tintMap: {
      top: c.top || null,
      bottom: c.bottom || null,
    },
    warmNpc: true,
    isElder: true,
    seed,
    variantKey: variant.key,
  });

  const wrapper = new THREE.Group();
  wrapper.add(modelRoot);
  groundAndCenterScene(wrapper, modelRoot);

  const attachedMeshes = attachElderBunHair(wrapper, modelRoot, spec, variant, {
    wantsDoubleBun,
    wantsBun,
  });

  let mixer = null;
  let idleAction = null;
  let walkAction = null;
  if (Array.isArray(tpl.animations) && tpl.animations.length > 0) {
    mixer = new THREE.AnimationMixer(modelRoot);
    const idleClip = tpl.animations.find((a) => /idle/i.test(a.name)) || tpl.animations[0];
    const walkClip = tpl.animations.find((a) => /walk/i.test(a.name)) || null;
    if (idleClip) {
      idleAction = mixer.clipAction(idleClip);
      idleAction.timeScale = 0.85;
      idleAction.play();
    }
    if (walkClip) {
      walkAction = mixer.clipAction(walkClip);
      walkAction.timeScale = 0.9;
    }
    mixer.update(seed * 2.0);
  }

  return {
    kind: 'elder',
    scene: wrapper,
    modelRoot,
    mixer,
    idleAction,
    walkAction,
    activeClip: 'idle',
    tagY: variant.tagY * scaleFactor,
    collisionRadius: variant.collisionRadius,
    instanceMaterials,
    attachedMeshes,
  };
}

export function updateGlbElderRig(
  rig,
  dt,
  { isMoving = false, distToPlayer = 999, inSameSpace = true } = {}
) {
  if (!rig?.mixer) return;
  if (!inSameSpace || distToPlayer > 75) return;

  if (rig.walkAction && rig.idleAction) {
    if (isMoving && rig.activeClip !== 'walk') {
      rig.walkAction.reset().play();
      rig.idleAction.crossFadeTo(rig.walkAction, 0.25, true);
      rig.activeClip = 'walk';
    } else if (!isMoving && rig.activeClip !== 'idle') {
      rig.idleAction.reset().play();
      rig.walkAction.crossFadeTo(rig.idleAction, 0.25, true);
      rig.activeClip = 'idle';
    }
  }

  rig.mixer.update(Math.min(Math.max(dt || 0, 0), 0.05));
}

export async function loadGlbBicycleRig(spec) {
  const name = String(spec?.name || '');
  const outfit = String(spec?.outfitStyle || '').toLowerCase();
  const isEnduro = /阿輪|運動|登山|enduro/i.test(name) || outfit === 'sport';
  const variant = isEnduro ? BIKE_VARIANTS.enduro : BIKE_VARIANTS.city;

  const tpl = await fetchAndParseGlbTemplate(variant.url);
  if (!tpl) return null;

  const bikeRoot = tpl.scene.clone(true);
  bikeRoot.scale.setScalar(variant.scale);
  const instanceMaterials = convertGlbToToon(bikeRoot, {
    warmNpc: false,
    variantKey: variant.key,
  });

  const wrapper = new THREE.Group();
  wrapper.add(bikeRoot);
  wrapper.updateMatrixWorld(true);
  tmpBox.setFromObject(bikeRoot);
  if (!tmpBox.isEmpty()) {
    bikeRoot.position.y -= tmpBox.min.y;
  }

  const frontWheel = bikeRoot.getObjectByName('Front_Wheel') || null;
  const rearWheel = bikeRoot.getObjectByName('Rear_Wheel') || null;
  const crank = bikeRoot.getObjectByName('Crank') || null;

  return {
    kind: 'bicycle',
    variant,
    scene: wrapper,
    bikeRoot,
    frontWheel,
    rearWheel,
    crank,
    instanceMaterials,
    pedalPhase: hashName(name) * Math.PI * 2,
  };
}

export function updateGlbBicycleRig(bikeRig, dt, isMoving = false) {
  if (!bikeRig) return;
  const clampedDt = Math.min(Math.max(dt || 0, 0), 0.05);
  const spinSpeed = isMoving ? 5.8 : 0.75;
  bikeRig.pedalPhase += spinSpeed * 0.72 * clampedDt;

  if (bikeRig.frontWheel) bikeRig.frontWheel.rotation.x += spinSpeed * clampedDt;
  if (bikeRig.rearWheel) bikeRig.rearWheel.rotation.x += spinSpeed * clampedDt;
  if (bikeRig.crank) bikeRig.crank.rotation.x = bikeRig.pedalPhase;
}

export function disposeGlbRig(rig) {
  if (!rig) return;
  rig.mixer?.stopAllAction?.();
  if (Array.isArray(rig.attachedMeshes)) {
    for (const mesh of rig.attachedMeshes) {
      mesh?.parent?.remove?.(mesh);
      mesh?.geometry?.dispose?.();
    }
  }
  if (rig.scene?.parent) {
    rig.scene.parent.remove(rig.scene);
  }
  if (Array.isArray(rig.instanceMaterials)) {
    for (const m of rig.instanceMaterials) {
      if (!m) continue;
      for (const k of ['map', 'emissiveMap', 'alphaMap']) {
        if (m[k]?.isTexture && !sharedGlbTextureSet.has(m[k])) {
          m[k].dispose?.();
        }
      }
      m.dispose?.();
    }
  }
}
