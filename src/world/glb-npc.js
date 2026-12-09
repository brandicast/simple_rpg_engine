/**
 * GLB 模型載入、賽璐珞卡通化、動畫播放與生命週期管理：
 * - 支援動物（貓／柴犬／臘腸犬／小狗／熊貓）、專屬長輩人物（含 Idle / Walk 動畫）與 3D 腳踏車
 * - 自動將 PBR 材質轉換為 toon() / toonMapped()，完整融入 shinkai 與吉卜力主題著色器
 * - 共享樣板幾何與貼圖快取，確保行動裝置與多實例零記憶體浪費
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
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

const templateCache = new Map();
const sharedGlbTextureSet = new Set();
const warmGlbTexCache = new Map();
const warmEmissiveTint = new THREE.Color('#fff1e0');
const tmpTint = new THREE.Color();
const tmpBase = new THREE.Color();
const tmpBox = new THREE.Box3();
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
  const name = String(spec.name || '');
  const desc = String(spec.description || '');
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

function fetchAndParseGlbTemplate(url) {
  if (templateCache.has(url)) {
    return templateCache.get(url);
  }
  const promise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) {
        templateCache.delete(url);
        return null;
      }
      const buf = await res.arrayBuffer();
      if (!buf || buf.byteLength < 20) {
        templateCache.delete(url);
        return null;
      }
      const magic = new DataView(buf).getUint32(0, true);
      if (magic !== 0x46546c67) {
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
      return {
        scene: gltf.scene,
        animations: gltf.animations || [],
      };
    } catch {
      templateCache.delete(url);
      return null;
    } finally {
      clearTimeout(timer);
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

function convertMaterialToToon(origMat, opts, instanceMaterials) {
  if (!origMat) return origMat;
  if (origMat.isMeshToonMaterial) return origMat;

  const {
    tintMap = null,
    warmNpc = true,
    isElder = false,
    isAnimal = false,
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
      hex = '#fff6eb';
    } else {
      hex = liftWarmColorHex(hex, { minLuma: 0.30, warmMix: 0.14 });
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
  const name = String(spec.name || '');
  const variant = selectAnimalVariant(spec);

  const tpl = await fetchAndParseGlbTemplate(variant.url);
  if (!tpl) return null;

  const modelRoot = tpl.scene.clone(true);
  modelRoot.rotation.y = variant.rotY;
  modelRoot.scale.setScalar(variant.scale);

  const instanceMaterials = convertGlbToToon(modelRoot, {
    warmNpc: true,
    isAnimal: true,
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

/**
 * 預熱 GLB 動物／長輩樣板快取（僅下載與快取樣板，不立即複製實例）
 */
export function prefetchGlbAsset(spec) {
  if (isGlbAnimalSpec(spec)) {
    return fetchAndParseGlbTemplate(selectAnimalVariant(spec).url);
  }
  if (isGlbElderSpec(spec)) {
    return fetchAndParseGlbTemplate(selectElderVariant(spec).url);
  }
  return Promise.resolve(null);
}

export async function loadGlbElderRig(spec) {
  if (!isGlbElderSpec(spec)) return null;
  const name = String(spec?.name || '');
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
