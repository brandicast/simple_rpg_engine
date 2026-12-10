/**
 * NPC 雙軌（照片＋文字規格）建模工具箱：
 * 支援原版積木（blocky）與方案 A 繪本圓潤版（storybook）即時切換，以及主題化名牌與多輪對話引擎
 */
import * as THREE from 'three';
import { camera, isCompactPerformanceDevice, renderer, scene } from '../core/engine.js';
import { state } from '../core/state.js';
import { circC, getActiveCollisionWorld } from '../core/collision.js';
import {
  CHAR_OUT,
  NPC_WARM_OUT,
  OUT,
  basic,
  block,
  canvasTex,
  mk,
  plane,
  toon,
  toonNpc,
  toonNpcMapped,
} from '../render/kit.js';
import { liftWarmColorHex, normalizeWarmSkinHex } from './npc-tone.js';
import {
  VALID_NPC_STYLES,
  getActiveTheme,
  getEffectiveNpcStyle,
} from '../render/themes/index.js';
import { getMrtStationById } from './scene/data/taipei-mrt.js';
import {
  disposeVrmNpcRig,
  getVrmAssetUrl,
  isVrmEligibleSpec,
  loadVrmNpcRig,
  prefetchVrmAsset,
  syncVrmTheme,
  updateVrmNpcRig,
} from './vrm-npc.js';
import {
  normalizeAnimation,
  normalizeArchetype,
  normalizeGender,
  parseAppearanceDescription,
} from './npc-appearance-parser.js';
import {
  disposeGlbRig,
  getGlbAssetUrl,
  isGlbAnimalSpec,
  isGlbElderSpec,
  loadGlbAnimalRig,
  loadGlbElderRig,
  prefetchGlbAsset,
  updateGlbAnimalRig,
  updateGlbElderRig,
} from './glb-npc.js';

function angleLerp(current, target, t) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * t;
}

/* ---------- 原版積木幾何快取 ---------- */
const HEAD_GEO = new THREE.SphereGeometry(0.28, 14, 12);
const EAR_GEO = new THREE.SphereGeometry(0.1, 10, 8);
const CAT_EAR_GEO = new THREE.ConeGeometry(0.09, 0.2, 4);
const HORN_GEO = new THREE.ConeGeometry(0.055, 0.2, 6);
const EYE_GEO = new THREE.SphereGeometry(0.036, 8, 8);
const NOSE_GEO = new THREE.SphereGeometry(0.045, 8, 8);
const TAIL_GEO = new THREE.CylinderGeometry(0.045, 0.06, 0.42, 8);
const LONG_TAIL_GEO = new THREE.CylinderGeometry(0.04, 0.075, 0.66, 8);
const CURL_TAIL_GEO = new THREE.TorusGeometry(0.09, 0.032, 6, 12, Math.PI * 1.45);

/* ---------- 方案 A 繪本圓潤幾何快取（Lathe / Capsule / 橢圓球） ---------- */
function createLatheProfile(points, segments = 16) {
  const vecs = points.map(([r, y]) => new THREE.Vector2(r, y));
  return new THREE.LatheGeometry(vecs, segments);
}

const STORY_HEAD_GEO = new THREE.SphereGeometry(0.225, 20, 16);
const STORY_HAIR_CAP_GEO = new THREE.SphereGeometry(0.242, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56);
const STORY_NECK_GEO = new THREE.CylinderGeometry(0.068, 0.082, 0.14, 12);
const STORY_TORSO_GEO = createLatheProfile([
  [0.01, 0.0],
  [0.175, 0.02],
  [0.168, 0.11],
  [0.152, 0.22],
  [0.188, 0.35],
  [0.195, 0.43],
  [0.155, 0.48],
  [0.082, 0.50],
]);
const STORY_SKIRT_GEO = createLatheProfile([
  [0.01, 0.0],
  [0.265, 0.01],
  [0.248, 0.11],
  [0.205, 0.22],
  [0.165, 0.32],
]);
const STORY_DRESS_GEO = createLatheProfile([
  [0.01, 0.0],
  [0.285, 0.01],
  [0.255, 0.14],
  [0.195, 0.28],
  [0.155, 0.40],
  [0.186, 0.54],
  [0.19, 0.62],
  [0.15, 0.67],
  [0.08, 0.69],
]);
const STORY_COAT_GEO = createLatheProfile([
  [0.01, 0.0],
  [0.245, 0.01],
  [0.228, 0.16],
  [0.196, 0.36],
  [0.206, 0.54],
  [0.195, 0.63],
  [0.088, 0.68],
]);
const STORY_LEG_GEO = new THREE.CapsuleGeometry(0.068, 0.34, 6, 10);
const STORY_ARM_GEO = new THREE.CapsuleGeometry(0.056, 0.28, 6, 10);
const STORY_HAND_GEO = new THREE.SphereGeometry(0.062, 10, 8);
const STORY_SHOE_GEO = new THREE.SphereGeometry(0.082, 12, 8);
const STORY_SPHERE_GEO = new THREE.SphereGeometry(1, 14, 12);
const STORY_CAPSULE_GEO = new THREE.CapsuleGeometry(0.5, 1.0, 6, 10);
const STORY_TORUS_GEO = new THREE.TorusGeometry(0.18, 0.036, 8, 18);
const BIKE_TIRE_GEO = new THREE.TorusGeometry(0.32, 0.042, 10, 24);
const BIKE_RIM_GEO = new THREE.TorusGeometry(0.285, 0.016, 6, 22);
const BIKE_TUBE_GEO = new THREE.CylinderGeometry(1, 1, 1, 8);
const CIG_SMOKE_GEO = new THREE.SphereGeometry(0.026, 8, 6);

const storyFaceMatCache = new Map();
const activeNpcInstances = new Set();
const npcRigById = new Map();
let currentBuildingNpcDef = null;

export function setBuildingNpcObject(def) {
  currentBuildingNpcDef = def || null;
}

export function getNpcRigById(npcId) {
  return npcRigById.get(npcId) || null;
}

function getStorybookFaceMat(skin, hair, isFemale) {
  const key = `${skin}|${hair}|${isFemale ? 'f' : 'm'}`;
  if (storyFaceMatCache.has(key)) return storyFaceMatCache.get(key);

  const tex = canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = skin;
    g.fillRect(0, 0, w, h);

    // 柔邊圓腮紅
    const cheekAlpha = isFemale ? 0.48 : 0.24;
    for (const cx of [100, 156]) {
      const grad = g.createRadialGradient(cx, 74, 2, cx, 74, 15);
      grad.addColorStop(0, `rgba(242, 126, 124, ${cheekAlpha})`);
      grad.addColorStop(1, 'rgba(242, 126, 124, 0)');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(cx, 74, 15, 0, Math.PI * 2);
      g.fill();
    }

    // 柔和眉毛
    g.strokeStyle = hair;
    g.lineWidth = 2.6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(104, 51);
    g.quadraticCurveTo(111, 47.5, 118, 50.5);
    g.moveTo(138, 50.5);
    g.quadraticCurveTo(145, 47.5, 152, 51);
    g.stroke();

    // 帶高光的圓潤眼睛
    for (const [ex, dir] of [
      [111, -1],
      [145, 1],
    ]) {
      g.fillStyle = '#2a2220';
      g.beginPath();
      g.ellipse(ex, 61, 4.3, 5.4, 0, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(ex - 1.4, 58.6, 1.8, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.arc(ex + 1.3, 63.2, 0.9, 0, Math.PI * 2);
      g.fill();

      if (isFemale) {
        g.strokeStyle = '#2a2220';
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(ex + dir * 3.5, 57.5);
        g.lineTo(ex + dir * 6.5, 55.2);
        g.stroke();
      }
    }

    // 小巧鼻影與微笑
    g.fillStyle = 'rgba(130, 78, 60, 0.25)';
    g.beginPath();
    g.arc(128, 67, 1.5, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = '#6e4338';
    g.lineWidth = 2.2;
    g.beginPath();
    g.arc(128, 71.5, 5.8, 0.22 * Math.PI, 0.78 * Math.PI);
    g.stroke();
  });

  const mat = toonNpcMapped(tex, { color: '#ffffff' });
  storyFaceMatCache.set(key, mat);
  return mat;
}

function drawRoundedRectPath(g, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rad, y);
  g.lineTo(x + w - rad, y);
  g.quadraticCurveTo(x + w, y, x + w, y + rad);
  g.lineTo(x + w, y + h - rad);
  g.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  g.lineTo(x + rad, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - rad);
  g.lineTo(x, y + rad);
  g.quadraticCurveTo(x, y, x + rad, y);
  g.closePath();
}

function createNpcTagTex(name, theme = getActiveTheme()) {
  const tagCfg = theme?.npcTag || {
    style: 'ghibli',
    bg: '#e9dfca',
    stripe: '#5f966e',
    border: '#5c4636',
    text: '#2d2016',
    fontFamily: '"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
    icon: '✦',
  };
  const fontSize = name.length > 8 ? 76 : 92;

  const tex = canvasTex(1024, 280, (g, w, h) => {
    g.clearRect(0, 0, w, h);

    // 圓角卡片底框
    drawRoundedRectPath(g, 12, 12, w - 24, h - 24, 34);
    g.fillStyle = tagCfg.bg;
    g.fill();

    // 左側飾條
    g.save();
    drawRoundedRectPath(g, 12, 12, w - 24, h - 24, 34);
    g.clip();
    g.fillStyle = tagCfg.stripe;
    g.fillRect(12, 12, 34, h - 24);
    g.restore();

    drawRoundedRectPath(g, 24, 24, w - 48, h - 48, 24);
    g.strokeStyle = 'rgba(130, 108, 82, 0.38)';
    g.lineWidth = 4;
    g.stroke();

    drawRoundedRectPath(g, 12, 12, w - 24, h - 24, 34);
    g.strokeStyle = tagCfg.border;
    g.lineWidth = 11;
    g.stroke();

    const labelText = `${tagCfg.icon} ${name}`;
    g.font = `900 ${fontSize}px ${tagCfg.fontFamily}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    g.strokeStyle = tagCfg.bg;
    g.lineWidth = 10;
    g.strokeText(labelText, w / 2 + 12, h / 2 + 2);
    g.fillStyle = tagCfg.text;
    g.fillText(labelText, w / 2 + 12, h / 2 + 2);
  });

  const maxAniso = renderer?.capabilities?.getMaxAnisotropy?.() || 8;
  tex.anisotropy = Math.min(16, maxAniso);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function createNpcTag(name, theme = getActiveTheme()) {
  const tex = createNpcTagTex(name, theme);
  return basic({
    map: tex,
    depthWrite: false,
    transparent: true,
    toneMapped: false,
  });
}

function addAccessories(headGroup, bodyGroup, accessories, accentColor) {
  const accSet = new Set((accessories || []).map((a) => String(a).trim().toLowerCase()));

  if (accSet.has('hat') || accSet.has('cap') || accSet.has('鴨舌帽') || accSet.has('帽子')) {
    block(0, 0.25, 0, 0.48, 0.14, 0.48, accentColor, 0.012, headGroup);
    block(0, 0.2, 0.28, 0.44, 0.05, 0.22, accentColor, 0.01, headGroup);
  }
  if (accSet.has('beret') || accSet.has('貝雷帽')) {
    const beret = block(0.03, 0.27, -0.02, 0.52, 0.11, 0.5, accentColor, 0.012, headGroup);
    beret.rotation.z = -0.14;
    block(0.05, 0.34, -0.02, 0.05, 0.05, 0.05, accentColor, 0.006, headGroup);
  }
  if (accSet.has('beanie') || accSet.has('毛帽')) {
    block(0, 0.23, 0, 0.5, 0.18, 0.5, accentColor, 0.012, headGroup);
    block(0, 0.16, 0, 0.53, 0.08, 0.53, '#fffdf6', 0.008, headGroup);
    mk(EAR_GEO, '#fffdf6', 0, 0.36, 0, { out: 0.008, parent: headGroup });
  }
  if (accSet.has('sunglasses') || accSet.has('墨鏡')) {
    block(-0.1, 0.03, 0.27, 0.17, 0.11, 0.04, '#1b1d2b', 0.006, headGroup);
    block(0.1, 0.03, 0.27, 0.17, 0.11, 0.04, '#1b1d2b', 0.006, headGroup);
    block(0, 0.04, 0.27, 0.1, 0.03, 0.03, '#2a2c4a', 0, headGroup);
  } else if (accSet.has('glasses') || accSet.has('眼鏡')) {
    block(-0.1, 0.03, 0.27, 0.14, 0.1, 0.03, '#2a2c4a', 0, headGroup);
    block(0.1, 0.03, 0.27, 0.14, 0.1, 0.03, '#2a2c4a', 0, headGroup);
    block(0, 0.04, 0.27, 0.08, 0.03, 0.02, '#2a2c4a', 0, headGroup);
  }
  if (accSet.has('mustache') || accSet.has('鬍子')) {
    block(0, -0.09, 0.28, 0.2, 0.055, 0.04, '#3a2c26', 0, headGroup);
  }
  if (accSet.has('headphones') || accSet.has('耳機')) {
    block(0, 0.3, 0, 0.58, 0.06, 0.1, '#2a2c4a', 0.008, headGroup);
    block(-0.29, 0.04, 0, 0.1, 0.22, 0.18, accentColor, 0.01, headGroup);
    block(0.29, 0.04, 0, 0.1, 0.22, 0.18, accentColor, 0.01, headGroup);
  }
  if (accSet.has('flower') || accSet.has('頭花') || accSet.has('花')) {
    block(0.24, 0.19, 0.12, 0.13, 0.13, 0.07, '#f47b8c', 0.008, headGroup);
    block(0.25, 0.19, 0.16, 0.06, 0.06, 0.04, '#ffd147', 0, headGroup);
  }
  if (accSet.has('scarf') || accSet.has('圍巾')) {
    block(0, 0.24, 0, 0.42, 0.12, 0.36, accentColor, 0.01, bodyGroup);
    block(0.14, 0.06, 0.18, 0.12, 0.28, 0.06, accentColor, 0.008, bodyGroup);
  }
  if (accSet.has('bowtie') || accSet.has('領結')) {
    block(-0.08, 0.92, 0.16, 0.1, 0.08, 0.04, accentColor, 0.006, bodyGroup);
    block(0.08, 0.92, 0.16, 0.1, 0.08, 0.04, accentColor, 0.006, bodyGroup);
    block(0, 0.92, 0.17, 0.06, 0.06, 0.05, accentColor, 0.006, bodyGroup);
  } else if (accSet.has('tie') || accSet.has('領帶')) {
    block(0, 0.88, 0.16, 0.07, 0.07, 0.04, accentColor, 0.006, bodyGroup);
    block(0, 0.72, 0.16, 0.06, 0.26, 0.03, accentColor, 0.006, bodyGroup);
  }
  if (accSet.has('apron') || accSet.has('圍裙')) {
    block(0, -0.02, 0.18, 0.4, 0.44, 0.05, '#fffaf0', 0.01, bodyGroup);
  }
  if (accSet.has('backpack') || accSet.has('後背包')) {
    block(0, 0.74, -0.22, 0.34, 0.4, 0.18, accentColor, 0.012, bodyGroup);
    block(0, 0.66, -0.32, 0.24, 0.2, 0.06, '#fff3dc', 0.008, bodyGroup);
  }
  if (accSet.has('bag') || accSet.has('斜背包')) {
    block(-0.24, -0.06, -0.02, 0.1, 0.24, 0.22, '#8a6a42', 0.01, bodyGroup);
  }
  if (accSet.has('cup') || accSet.has('咖啡杯')) {
    block(0.32, -0.04, 0.16, 0.12, 0.18, 0.12, '#ffffff', 0.008, bodyGroup);
    block(0.32, 0.06, 0.16, 0.14, 0.04, 0.14, '#2f6f4f', 0.006, bodyGroup);
  }
}

function addStoryAccessories(headGroup, bodyGroup, accessories, accentColor, isHuman) {
  const accSet = new Set((accessories || []).map((a) => String(a).trim().toLowerCase()));
  const headR = isHuman ? 0.22 : 0.25;
  const zFront = headR + 0.01;
  const shoulderY = isHuman ? 0.96 : 0.62;

  if (accSet.has('hat') || accSet.has('cap') || accSet.has('鴨舌帽') || accSet.has('帽子')) {
    const crown = mk(STORY_SPHERE_GEO, accentColor, 0, 0.17, 0, { out: 0.01, parent: headGroup });
    crown.scale.set(0.24, 0.11, 0.24);
    const brim = mk(STORY_CAPSULE_GEO, accentColor, 0, 0.14, 0.22, { out: 0.008, parent: headGroup });
    brim.rotation.z = Math.PI / 2;
    brim.scale.set(0.11, 0.18, 0.18);
  }
  if (accSet.has('beret') || accSet.has('貝雷帽')) {
    const beret = mk(STORY_SPHERE_GEO, accentColor, 0.03, 0.21, -0.02, { out: 0.01, parent: headGroup });
    beret.scale.set(0.26, 0.085, 0.25);
    beret.rotation.z = -0.16;
    const stem = mk(STORY_SPHERE_GEO, accentColor, 0.05, 0.28, -0.02, { out: 0.006, parent: headGroup });
    stem.scale.setScalar(0.03);
  }
  if (accSet.has('beanie') || accSet.has('毛帽')) {
    const cap = mk(STORY_SPHERE_GEO, accentColor, 0, 0.16, -0.01, { out: 0.01, parent: headGroup });
    cap.scale.set(0.25, 0.14, 0.25);
    const cuff = mk(STORY_TORUS_GEO, '#fffdf6', 0, 0.1, -0.01, { out: 0.006, parent: headGroup });
    cuff.rotation.x = Math.PI / 2;
    cuff.scale.set(1.26, 1.26, 0.85);
    const pom = mk(STORY_SPHERE_GEO, '#fffdf6', 0, 0.3, -0.02, { out: 0.006, parent: headGroup });
    pom.scale.setScalar(0.06);
  }
  if (accSet.has('sunglasses') || accSet.has('墨鏡')) {
    for (const sx of [-0.082, 0.082]) {
      const lens = mk(STORY_SPHERE_GEO, '#1b1d2b', sx, 0.02, zFront, { parent: headGroup });
      lens.scale.set(0.068, 0.048, 0.022);
    }
    block(0, 0.028, zFront, 0.07, 0.016, 0.018, '#3b332b', 0, headGroup);
  } else if (accSet.has('glasses') || accSet.has('眼鏡')) {
    for (const sx of [-0.08, 0.08]) {
      const frame = mk(STORY_TORUS_GEO, '#3b332b', sx, 0.02, zFront, { parent: headGroup });
      frame.scale.set(0.28, 0.28, 0.28);
    }
    block(0, 0.024, zFront, 0.055, 0.012, 0.012, '#3b332b', 0, headGroup);
  }
  if (accSet.has('mustache') || accSet.has('鬍子')) {
    for (const dir of [-1, 1]) {
      const m = mk(STORY_CAPSULE_GEO, '#3a2c26', dir * 0.046, -0.055, zFront, { parent: headGroup });
      m.rotation.z = Math.PI / 2 + dir * 0.16;
      m.scale.set(0.036, 0.055, 0.03);
    }
  }
  if (accSet.has('headphones') || accSet.has('耳機')) {
    const band = mk(STORY_TORUS_GEO, '#3b332b', 0, 0.08, 0, { out: 0.006, parent: headGroup });
    band.scale.set(1.36, 1.36, 0.7);
    for (const sx of [-0.24, 0.24]) {
      const cup = mk(STORY_SPHERE_GEO, accentColor, sx, 0.02, 0, { out: 0.008, parent: headGroup });
      cup.scale.set(0.055, 0.09, 0.085);
    }
  }
  if (accSet.has('flower') || accSet.has('頭花') || accSet.has('花')) {
    const petal = mk(STORY_SPHERE_GEO, '#f47b8c', 0.21, 0.14, 0.09, { out: 0.006, parent: headGroup });
    petal.scale.set(0.07, 0.07, 0.035);
    const center = mk(STORY_SPHERE_GEO, '#ffd147', 0.22, 0.14, 0.12, { parent: headGroup });
    center.scale.setScalar(0.032);
  }
  if (accSet.has('scarf') || accSet.has('圍巾')) {
    const ring = mk(STORY_TORUS_GEO, accentColor, 0, shoulderY, 0, { out: 0.008, parent: bodyGroup });
    ring.rotation.x = Math.PI / 2;
    ring.scale.set(0.86, 0.86, 1.15);
    const tail = mk(STORY_CAPSULE_GEO, accentColor, 0.1, shoulderY - 0.15, 0.14, { out: 0.008, parent: bodyGroup });
    tail.rotation.z = -0.18;
    tail.scale.set(0.09, 0.12, 0.055);
  }
  if (isHuman && (accSet.has('bowtie') || accSet.has('領結'))) {
    for (const dir of [-1, 1]) {
      const wing = mk(STORY_SPHERE_GEO, accentColor, dir * 0.055, 0.91, 0.16, { out: 0.005, parent: bodyGroup });
      wing.scale.set(0.055, 0.038, 0.025);
    }
  } else if (isHuman && (accSet.has('tie') || accSet.has('領帶'))) {
    const tie = mk(STORY_CAPSULE_GEO, accentColor, 0, 0.77, 0.165, { out: 0.005, parent: bodyGroup });
    tie.scale.set(0.055, 0.13, 0.035);
  }
  if (isHuman && (accSet.has('apron') || accSet.has('圍裙'))) {
    const apron = mk(STORY_CAPSULE_GEO, '#fffaf0', 0, 0.65, 0.15, { out: 0.008, parent: bodyGroup });
    apron.scale.set(0.28, 0.22, 0.08);
  }
  if (isHuman && (accSet.has('backpack') || accSet.has('後背包'))) {
    const pack = mk(STORY_SPHERE_GEO, accentColor, 0, 0.74, -0.2, { out: 0.01, parent: bodyGroup });
    pack.scale.set(0.16, 0.2, 0.11);
    const pocket = mk(STORY_SPHERE_GEO, '#fff3dc', 0, 0.67, -0.28, { out: 0.006, parent: bodyGroup });
    pocket.scale.set(0.11, 0.09, 0.045);
  }
  if (isHuman && (accSet.has('bag') || accSet.has('斜背包'))) {
    const pouch = mk(STORY_SPHERE_GEO, '#8a6a42', -0.22, 0.56, 0.02, { out: 0.008, parent: bodyGroup });
    pouch.scale.set(0.065, 0.11, 0.1);
  }
  if (isHuman && (accSet.has('cup') || accSet.has('咖啡杯'))) {
    const cup = mk(STORY_NECK_GEO, '#ffffff', 0.28, 0.63, 0.16, { out: 0.006, parent: bodyGroup });
    cup.scale.set(0.85, 0.95, 0.85);
    const lid = mk(STORY_SPHERE_GEO, '#2f6f4f', 0.28, 0.70, 0.16, { out: 0.005, parent: bodyGroup });
    lid.scale.set(0.068, 0.025, 0.068);
  }
}

function hasAccessory(accessories, ...keywords) {
  const set = new Set((accessories || []).map((a) => String(a).trim().toLowerCase()));
  return keywords.some((k) => set.has(k));
}

function attachCigaretteToHand(armPivot, handX, handY, handZ) {
  const smokePuffs = [];
  if (!armPivot) return smokePuffs;

  const cigGroup = new THREE.Group();
  cigGroup.position.set(handX, handY, handZ + 0.04);
  cigGroup.rotation.x = 0.22;
  cigGroup.rotation.z = -0.18;
  armPivot.add(cigGroup);

  const filter = mk(BIKE_TUBE_GEO, '#d4944c', 0, 0, 0.018, { parent: cigGroup });
  filter.rotation.x = Math.PI / 2;
  filter.scale.set(0.012, 0.036, 0.012);

  const paper = mk(BIKE_TUBE_GEO, '#faf8f2', 0, 0, 0.068, { parent: cigGroup });
  paper.rotation.x = Math.PI / 2;
  paper.scale.set(0.011, 0.068, 0.011);

  const ember = mk(CIG_SMOKE_GEO, basic({ color: '#ff5a1f', toneMapped: false }), 0, 0, 0.106, {
    cast: false,
    receive: false,
    parent: cigGroup,
  });
  ember.scale.setScalar(0.5);

  for (let i = 0; i < 3; i++) {
    const smokeMat = basic({
      color: '#ecebe6',
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      toneMapped: false,
    });
    const puff = new THREE.Mesh(CIG_SMOKE_GEO, smokeMat);
    puff.position.set(handX, handY + 0.05 + i * 0.08, handZ + 0.13);
    armPivot.add(puff);
    smokePuffs.push({ mesh: puff, mat: smokeMat, phase: i * 0.33, baseX: handX, baseY: handY + 0.04, baseZ: handZ + 0.13 });
  }
  return smokePuffs;
}

function addBikeTube(parent, x1, y1, z1, x2, y2, z2, radius, color) {
  const start = new THREE.Vector3(x1, y1, z1);
  const end = new THREE.Vector3(x2, y2, z2);
  const dir = new THREE.Vector3().subVectors(end, start);
  const len = Math.max(0.01, dir.length());
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
  const mesh = mk(BIKE_TUBE_GEO, color, mid.x, mid.y, mid.z, { out: 0.008, parent });
  mesh.scale.set(radius, len, radius);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

function buildBikeWheel(zPos, parent) {
  const wheelPivot = new THREE.Group();
  wheelPivot.position.set(0, 0.34, zPos);
  parent.add(wheelPivot);

  const tire = mk(BIKE_TIRE_GEO, '#2d3039', 0, 0, 0, { out: 0.01, parent: wheelPivot });
  tire.rotation.y = Math.PI / 2;
  const rim = mk(BIKE_RIM_GEO, '#d8dde6', 0, 0, 0, { parent: wheelPivot });
  rim.rotation.y = Math.PI / 2;

  for (let i = 0; i < 4; i++) {
    const spoke = mk(BIKE_TUBE_GEO, '#b8c0cc', 0, 0, 0, { cast: false, parent: wheelPivot });
    spoke.scale.set(0.007, 0.56, 0.007);
    spoke.rotation.x = (i * Math.PI) / 4;
  }
  const hub = mk(BIKE_TUBE_GEO, '#4d5461', 0, 0, 0, { parent: wheelPivot });
  hub.rotation.z = Math.PI / 2;
  hub.scale.set(0.036, 0.1, 0.036);
  return wheelPivot;
}

/**
 * 建立純程式賽璐珞／吉卜力復古單車架構，回傳前後輪、踏板曲柄與車座座標
 */
function buildBicycleRig(bodyPivot, frameColor = '#58a88d') {
  const bikeGroup = new THREE.Group();
  bodyPivot.add(bikeGroup);

  const frontWheelPivot = buildBikeWheel(0.56, bikeGroup);
  const rearWheelPivot = buildBikeWheel(-0.56, bikeGroup);

  // 復古鑽石車架
  addBikeTube(bikeGroup, 0, 0.38, -0.04, 0, 0.78, -0.22, 0.024, frameColor); // 座管
  addBikeTube(bikeGroup, 0, 0.76, -0.21, 0, 0.78, 0.38, 0.023, frameColor); // 上管
  addBikeTube(bikeGroup, 0, 0.38, -0.04, 0, 0.72, 0.4, 0.025, frameColor); // 下管
  addBikeTube(bikeGroup, 0, 0.34, -0.56, 0, 0.38, -0.04, 0.02, frameColor); // 後下叉
  addBikeTube(bikeGroup, 0, 0.34, -0.56, 0, 0.76, -0.22, 0.019, frameColor); // 後上叉
  addBikeTube(bikeGroup, 0, 0.34, 0.56, 0, 0.96, 0.33, 0.025, frameColor); // 前叉＆頭管

  // 把手與前車籃、頭燈
  addBikeTube(bikeGroup, -0.27, 0.97, 0.3, 0.27, 0.97, 0.3, 0.018, '#cfd6e0');
  block(-0.26, 0.97, 0.29, 0.1, 0.045, 0.045, '#593b28', 0.006, bikeGroup);
  block(0.26, 0.97, 0.29, 0.1, 0.045, 0.045, '#593b28', 0.006, bikeGroup);
  block(0, 0.78, 0.54, 0.28, 0.18, 0.22, '#c89b62', 0.01, bikeGroup);
  mk(CIG_SMOKE_GEO, '#ffe596', 0, 0.88, 0.44, { out: 0.007, parent: bikeGroup }).scale.setScalar(1.6);

  // 棕色坐墊
  block(0, 0.84, -0.24, 0.17, 0.06, 0.26, '#6e452b', 0.01, bikeGroup);

  // 中軸踏板曲柄
  const pedalPivot = new THREE.Group();
  pedalPivot.position.set(0, 0.38, -0.04);
  bikeGroup.add(pedalPivot);
  mk(BIKE_TUBE_GEO, '#3e4452', 0, 0, 0, { parent: pedalPivot }).scale.set(0.085, 0.025, 0.085);
  block(0.11, -0.1, 0.02, 0.09, 0.03, 0.07, '#2a2c38', 0.005, pedalPivot);
  block(-0.11, 0.1, -0.02, 0.09, 0.03, 0.07, '#2a2c38', 0.005, pedalPivot);

  return { bikeGroup, frontWheelPivot, rearWheelPivot, pedalPivot };
}

function buildBlockyBody(spec, bodyPivot) {
  const { name, archetype, gender, hairStyle, outfitStyle, colors, accessories } = spec;
  const skin = normalizeWarmSkinHex(colors.skin, '#fae0c8');
  const hair = liftWarmColorHex(colors.hair || '#3f3a36', { minLuma: 0.24, warmMix: 0.10 });
  const top = liftWarmColorHex(colors.top || '#2fc4ae', { minLuma: 0.28, warmMix: 0.10 });
  const bottom = liftWarmColorHex(colors.bottom || '#232a4d', { minLuma: 0.26, warmMix: 0.10 });
  const accent = liftWarmColorHex(colors.accent || '#f0c94a', { minLuma: 0.28, warmMix: 0.10 });
  const normGender = String(gender || 'neutral').toLowerCase();
  const isFemale = normGender === 'female' || normGender === 'f' || normGender.includes('女');
  const type = String(archetype || 'human').toLowerCase();

  const headPivot = new THREE.Group();
  let leftArmPivot = null;
  let rightArmPivot = null;
  let tailPivot = null;
  let bikeRig = null;
  let smokePuffs = [];
  let tagY = 1.95;
  let collisionRadius = 0.45;

  if (type === 'cat' || type === 'dog') {
    const fur = colors.top || (type === 'cat' ? '#e89d54' : '#c99b6b');
    const belly = colors.accent || '#fff5e1';

    block(0, 0.34, 0, 0.42, 0.38, 0.56, fur, 0.015, bodyPivot);
    block(0, 0.32, 0.18, 0.26, 0.28, 0.24, belly, 0.01, bodyPivot);
    for (const [lx, lz] of [
      [-0.14, 0.18],
      [0.14, 0.18],
      [-0.14, -0.18],
      [0.14, -0.18],
    ]) {
      block(lx, 0.11, lz, 0.11, 0.22, 0.11, fur, 0.01, bodyPivot);
    }

    headPivot.position.set(0, 0.72, 0.22);
    bodyPivot.add(headPivot);
    mk(HEAD_GEO, fur, 0, 0, 0, { out: 0.015, parent: headPivot });
    mk(EYE_GEO, '#232a4d', -0.1, 0.04, 0.23, { parent: headPivot });
    mk(EYE_GEO, '#232a4d', 0.1, 0.04, 0.23, { parent: headPivot });
    mk(NOSE_GEO, '#d87a82', 0, -0.04, 0.26, { parent: headPivot });

    if (type === 'cat') {
      const eL = mk(CAT_EAR_GEO, fur, -0.15, 0.27, 0, { out: 0.01, parent: headPivot });
      eL.rotation.z = 0.25;
      eL.rotation.y = Math.PI / 4;
      const eR = mk(CAT_EAR_GEO, fur, 0.15, 0.27, 0, { out: 0.01, parent: headPivot });
      eR.rotation.z = -0.25;
      eR.rotation.y = Math.PI / 4;
    } else {
      block(-0.24, -0.02, 0, 0.1, 0.26, 0.16, hair, 0.01, headPivot);
      block(0.24, -0.02, 0, 0.1, 0.26, 0.16, hair, 0.01, headPivot);
    }

    tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.42, -0.28);
    bodyPivot.add(tailPivot);
    const tailMesh = mk(TAIL_GEO, fur, 0, 0.18, -0.08, { out: 0.01, parent: tailPivot });
    tailMesh.rotation.x = -0.55;

    addAccessories(headPivot, bodyPivot, accessories, accent);
    tagY = 1.4;
  } else if (type === 'cow') {
    const coat = colors.top || '#f7f5ef';
    const patch = colors.accent || '#262938';
    const hoof = '#2c2d38';
    const muzzle = '#f3b7c0';

    block(0, 0.68, 0, 0.66, 0.56, 1.06, coat, 0.018, bodyPivot);
    block(-0.24, 0.78, 0.12, 0.22, 0.28, 0.36, patch, 0.008, bodyPivot);
    block(0.22, 0.64, -0.22, 0.26, 0.26, 0.34, patch, 0.008, bodyPivot);
    block(0.06, 0.88, -0.04, 0.32, 0.18, 0.32, patch, 0.008, bodyPivot);
    block(0, 0.36, -0.24, 0.32, 0.14, 0.26, muzzle, 0.008, bodyPivot);
    for (const [lx, lz] of [
      [-0.2, 0.35],
      [0.2, 0.35],
      [-0.2, -0.35],
      [0.2, -0.35],
    ]) {
      block(lx, 0.24, lz, 0.14, 0.36, 0.14, coat, 0.01, bodyPivot);
      block(lx, 0.05, lz, 0.15, 0.1, 0.15, hoof, 0.008, bodyPivot);
    }

    headPivot.position.set(0, 1.02, 0.56);
    bodyPivot.add(headPivot);
    block(0, 0, 0.06, 0.46, 0.42, 0.46, coat, 0.016, headPivot);
    block(-0.14, 0.08, 0.12, 0.2, 0.2, 0.22, patch, 0.008, headPivot);
    block(0, -0.1, 0.32, 0.36, 0.2, 0.18, muzzle, 0.012, headPivot);
    block(-0.08, -0.08, 0.42, 0.05, 0.06, 0.03, '#232a4d', 0, headPivot);
    block(0.08, -0.08, 0.42, 0.05, 0.06, 0.03, '#232a4d', 0, headPivot);
    mk(EYE_GEO, '#232a4d', -0.15, 0.08, 0.29, { parent: headPivot });
    mk(EYE_GEO, '#232a4d', 0.15, 0.08, 0.29, { parent: headPivot });
    block(-0.29, 0.08, 0.02, 0.18, 0.1, 0.12, patch, 0.01, headPivot);
    block(0.29, 0.08, 0.02, 0.18, 0.1, 0.12, coat, 0.01, headPivot);
    const hornL = mk(HORN_GEO, '#ead9b7', -0.16, 0.28, 0.02, { out: 0.01, parent: headPivot });
    hornL.rotation.z = 0.38;
    const hornR = mk(HORN_GEO, '#ead9b7', 0.16, 0.28, 0.02, { out: 0.01, parent: headPivot });
    hornR.rotation.z = -0.38;

    tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.84, -0.54);
    bodyPivot.add(tailPivot);
    const cowTail = mk(TAIL_GEO, coat, 0, -0.18, -0.04, { out: 0.008, parent: tailPivot });
    cowTail.rotation.x = 0.25;
    block(0, -0.38, -0.08, 0.1, 0.14, 0.1, patch, 0.008, tailPivot);

    addAccessories(headPivot, bodyPivot, accessories, accent);
    tagY = 1.78;
    collisionRadius = 0.62;
  } else if (type === 'horse') {
    const coat = colors.top || '#a86b3e';
    const mane = colors.hair || '#3a2920';
    const hoof = '#2a2625';
    const blaze = colors.accent || '#f4efe4';

    block(0, 0.92, 0, 0.56, 0.5, 1.18, coat, 0.018, bodyPivot);
    for (const [lx, lz] of [
      [-0.18, 0.4],
      [0.18, 0.4],
      [-0.18, -0.4],
      [0.18, -0.4],
    ]) {
      block(lx, 0.38, lz, 0.13, 0.68, 0.14, coat, 0.012, bodyPivot);
      block(lx, 0.05, lz, 0.14, 0.1, 0.16, hoof, 0.008, bodyPivot);
    }

    const neck = block(0, 1.32, 0.46, 0.26, 0.58, 0.3, coat, 0.015, bodyPivot);
    neck.rotation.x = 0.42;
    const maneNeck = block(0, 1.36, 0.34, 0.1, 0.56, 0.16, mane, 0.01, bodyPivot);
    maneNeck.rotation.x = 0.42;

    headPivot.position.set(0, 1.62, 0.66);
    bodyPivot.add(headPivot);
    block(0, 0, 0.06, 0.3, 0.32, 0.4, coat, 0.015, headPivot);
    block(0, -0.05, 0.3, 0.22, 0.22, 0.28, coat, 0.014, headPivot);
    block(0, 0.04, 0.27, 0.08, 0.18, 0.03, blaze, 0, headPivot);
    block(0, 0.19, 0.02, 0.12, 0.14, 0.28, mane, 0.01, headPivot);
    mk(EYE_GEO, '#232a4d', -0.15, 0.06, 0.18, { parent: headPivot });
    mk(EYE_GEO, '#232a4d', 0.15, 0.06, 0.18, { parent: headPivot });
    const earL = mk(CAT_EAR_GEO, coat, -0.11, 0.23, -0.02, { out: 0.01, parent: headPivot });
    earL.rotation.z = 0.14;
    const earR = mk(CAT_EAR_GEO, coat, 0.11, 0.23, -0.02, { out: 0.01, parent: headPivot });
    earR.rotation.z = -0.14;

    tailPivot = new THREE.Group();
    tailPivot.position.set(0, 1.06, -0.6);
    bodyPivot.add(tailPivot);
    const horseTail = mk(LONG_TAIL_GEO, mane, 0, -0.26, -0.1, { out: 0.01, parent: tailPivot });
    horseTail.rotation.x = 0.32;

    addAccessories(headPivot, bodyPivot, accessories, accent);
    tagY = 2.15;
    collisionRadius = 0.65;
  } else if (type === 'pig') {
    const coat = colors.top || '#f5a9b8';
    const snoutCol = colors.accent || '#f0899f';
    const hoof = '#c97b84';

    block(0, 0.38, 0, 0.52, 0.44, 0.68, coat, 0.016, bodyPivot);
    for (const [lx, lz] of [
      [-0.16, 0.22],
      [0.16, 0.22],
      [-0.16, -0.22],
      [0.16, -0.22],
    ]) {
      block(lx, 0.12, lz, 0.12, 0.18, 0.12, coat, 0.01, bodyPivot);
      block(lx, 0.03, lz, 0.12, 0.06, 0.12, hoof, 0.008, bodyPivot);
    }

    headPivot.position.set(0, 0.56, 0.36);
    bodyPivot.add(headPivot);
    block(0, 0, 0, 0.44, 0.4, 0.4, coat, 0.016, headPivot);
    block(0, -0.05, 0.24, 0.24, 0.16, 0.12, snoutCol, 0.012, headPivot);
    block(-0.05, -0.05, 0.31, 0.04, 0.055, 0.02, '#6a2d3a', 0, headPivot);
    block(0.05, -0.05, 0.31, 0.04, 0.055, 0.02, '#6a2d3a', 0, headPivot);
    mk(EYE_GEO, '#232a4d', -0.12, 0.07, 0.2, { parent: headPivot });
    mk(EYE_GEO, '#232a4d', 0.12, 0.07, 0.2, { parent: headPivot });
    const earL = block(-0.2, 0.18, 0.04, 0.14, 0.14, 0.12, snoutCol, 0.01, headPivot);
    earL.rotation.z = 0.45;
    const earR = block(0.2, 0.18, 0.04, 0.14, 0.14, 0.12, snoutCol, 0.01, headPivot);
    earR.rotation.z = -0.45;

    tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.44, -0.36);
    bodyPivot.add(tailPivot);
    const curlTail = mk(CURL_TAIL_GEO, snoutCol, 0, 0.03, -0.06, { out: 0.008, parent: tailPivot });
    curlTail.rotation.y = Math.PI / 2;

    addAccessories(headPivot, bodyPivot, accessories, accent);
    tagY = 1.32;
  } else if (type === 'panda') {
    const coat = '#f7f5ef';
    const patch = '#2b2d38';

    block(0, 0.56, 0, 0.62, 0.50, 0.94, coat, 0.016, bodyPivot);
    block(0, 0.64, 0.24, 0.64, 0.30, 0.28, patch, 0.01, bodyPivot);
    for (const [lx, lz] of [
      [-0.2, 0.30],
      [0.2, 0.30],
      [-0.2, -0.30],
      [0.2, -0.30],
    ]) {
      block(lx, 0.19, lz, 0.17, 0.38, 0.17, patch, 0.012, bodyPivot);
    }

    headPivot.position.set(0, 0.88, 0.50);
    bodyPivot.add(headPivot);
    block(0, 0, 0.04, 0.48, 0.42, 0.44, coat, 0.016, headPivot);
    block(-0.11, 0.04, 0.25, 0.13, 0.14, 0.04, patch, 0, headPivot);
    block(0.11, 0.04, 0.25, 0.13, 0.14, 0.04, patch, 0, headPivot);
    mk(EYE_GEO, '#ffffff', -0.1, 0.05, 0.275, { parent: headPivot });
    mk(EYE_GEO, '#ffffff', 0.1, 0.05, 0.275, { parent: headPivot });
    mk(NOSE_GEO, patch, 0, -0.05, 0.28, { parent: headPivot });
    block(-0.22, 0.24, 0.0, 0.14, 0.14, 0.08, patch, 0.01, headPivot);
    block(0.22, 0.24, 0.0, 0.14, 0.14, 0.08, patch, 0.01, headPivot);

    tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.58, -0.50);
    bodyPivot.add(tailPivot);
    mk(NOSE_GEO, coat, 0, 0, -0.04, { out: 0.008, parent: tailPivot }).scale.setScalar(1.6);

    addAccessories(headPivot, bodyPivot, accessories, accent);
    tagY = 1.45;
    collisionRadius = 0.68;
  } else if (type === 'robot') {
    block(-0.13, 0.22, 0, 0.16, 0.44, 0.18, '#5c7686', 0.012, bodyPivot);
    block(0.13, 0.22, 0, 0.16, 0.44, 0.18, '#5c7686', 0.012, bodyPivot);
    block(0, 0.72, 0, 0.56, 0.58, 0.36, top, 0.018, bodyPivot);
    block(0, 0.74, 0.19, 0.34, 0.28, 0.04, accent, 0.01, bodyPivot);

    leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.36, 0.92, 0);
    bodyPivot.add(leftArmPivot);
    block(0, -0.18, 0, 0.14, 0.42, 0.14, '#9d9fa3', 0.01, leftArmPivot);
    rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.36, 0.92, 0);
    bodyPivot.add(rightArmPivot);
    block(0, -0.18, 0, 0.14, 0.42, 0.14, '#9d9fa3', 0.01, rightArmPivot);

    headPivot.position.set(0, 1.24, 0);
    bodyPivot.add(headPivot);
    block(0, 0, 0, 0.5, 0.42, 0.42, top, 0.015, headPivot);
    block(0, 0.02, 0.22, 0.36, 0.16, 0.03, '#232a4d', 0, headPivot);
    block(-0.09, 0.02, 0.24, 0.08, 0.06, 0.02, '#2fc4ae', 0, headPivot);
    block(0.09, 0.02, 0.24, 0.08, 0.06, 0.02, '#2fc4ae', 0, headPivot);
    block(0, 0.3, 0, 0.05, 0.2, 0.05, '#3f3a36', 0.008, headPivot);
    mk(NOSE_GEO, '#ffb627', 0, 0.42, 0, { out: 0.008, parent: headPivot });
    addAccessories(headPivot, bodyPivot, accessories, accent);
    tagY = 1.95;
  } else if (type === 'plush') {
    const fur = colors.top || '#e4c392';
    block(-0.14, 0.18, 0.04, 0.18, 0.34, 0.22, fur, 0.015, bodyPivot);
    block(0.14, 0.18, 0.04, 0.18, 0.34, 0.22, fur, 0.015, bodyPivot);
    block(0, 0.58, 0, 0.56, 0.56, 0.44, fur, 0.02, bodyPivot);
    block(0, 0.54, 0.2, 0.34, 0.34, 0.08, '#fff3dc', 0.01, bodyPivot);

    leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.36, 0.72, 0);
    bodyPivot.add(leftArmPivot);
    block(0, -0.14, 0.04, 0.16, 0.32, 0.16, fur, 0.012, leftArmPivot);
    rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.36, 0.72, 0);
    bodyPivot.add(rightArmPivot);
    block(0, -0.14, 0.04, 0.16, 0.32, 0.16, fur, 0.012, rightArmPivot);

    headPivot.position.set(0, 1.1, 0);
    bodyPivot.add(headPivot);
    mk(HEAD_GEO, fur, 0, 0, 0, { out: 0.018, parent: headPivot });
    mk(EAR_GEO, fur, -0.2, 0.22, 0, { out: 0.012, parent: headPivot });
    mk(EAR_GEO, fur, 0.2, 0.22, 0, { out: 0.012, parent: headPivot });
    mk(EYE_GEO, '#232a4d', -0.1, 0.05, 0.24, { parent: headPivot });
    mk(EYE_GEO, '#232a4d', 0.1, 0.05, 0.24, { parent: headPivot });
    mk(NOSE_GEO, '#2a2c4a', 0, -0.04, 0.27, { parent: headPivot });
    addAccessories(headPivot, bodyPivot, accessories, accent);
    tagY = 1.82;
  } else {
    const outStyle = String(outfitStyle || 'default').toLowerCase();
    const isVest = outStyle === 'vest' || hasAccessory(accessories, 'vest', '背心', '吊嘎');
    const isCyclist =
      type === 'cyclist' || hasAccessory(accessories, 'bicycle', 'bike', '腳踏車', '單車');
    const useDress = !isCyclist && !isVest && outStyle === 'dress';
    const useSkirt = !isCyclist && !isVest && (outStyle === 'skirt' || (outStyle === 'default' && isFemale));
    const armMat = isVest ? skin : top;

    if (isCyclist) {
      bikeRig = buildBicycleRig(bodyPivot, accent || '#58a88d');
      const seatY = 0.88;
      const riderGroup = new THREE.Group();
      riderGroup.position.set(0, seatY - 0.52, -0.2);
      bodyPivot.add(riderGroup);

      // 坐姿雙腿前伸踩向踏板
      const legL = block(-0.11, 0.34, 0.14, 0.15, 0.44, 0.16, bottom, 0.012, riderGroup);
      legL.rotation.x = -0.62;
      const legR = block(0.11, 0.34, 0.16, 0.15, 0.44, 0.16, bottom, 0.012, riderGroup);
      legR.rotation.x = -0.35;

      block(0, 0.74, 0, 0.46, 0.54, 0.28, top, 0.016, riderGroup);
      leftArmPivot = new THREE.Group();
      leftArmPivot.position.set(-0.28, 0.94, 0.04);
      riderGroup.add(leftArmPivot);
      const bArmL = block(0, -0.18, 0.14, 0.13, 0.42, 0.13, armMat, 0.012, leftArmPivot);
      bArmL.rotation.x = -0.95;

      rightArmPivot = new THREE.Group();
      rightArmPivot.position.set(0.28, 0.94, 0.04);
      riderGroup.add(rightArmPivot);
      const bArmR = block(0, -0.18, 0.14, 0.13, 0.42, 0.13, armMat, 0.012, rightArmPivot);
      bArmR.rotation.x = -0.95;

      headPivot.position.set(0, 1.28, 0.04);
      riderGroup.add(headPivot);
      mk(HEAD_GEO, skin, 0, 0, 0, { out: 0.016, parent: headPivot });
      addAccessories(headPivot, riderGroup, accessories, accent);
      tagY = 2.24;
      collisionRadius = 0.68;
    } else {
      if (useDress) {
        block(-0.1, 0.16, 0, 0.14, 0.32, 0.16, skin, 0.01, bodyPivot);
        block(0.1, 0.16, 0, 0.14, 0.32, 0.16, skin, 0.01, bodyPivot);
        block(0, 0.42, 0, 0.52, 0.32, 0.36, top, 0.014, bodyPivot);
        block(0, 0.56, 0, 0.48, 0.06, 0.32, accent, 0.008, bodyPivot);
      } else if (useSkirt) {
        block(-0.1, 0.17, 0, 0.14, 0.34, 0.16, skin, 0.01, bodyPivot);
        block(0.1, 0.17, 0, 0.14, 0.34, 0.16, skin, 0.01, bodyPivot);
        block(0, 0.4, 0, 0.48, 0.26, 0.34, bottom, 0.012, bodyPivot);
      } else {
        block(-0.11, 0.24, 0, 0.16, 0.48, 0.18, bottom, 0.012, bodyPivot);
        block(0.11, 0.24, 0, 0.16, 0.48, 0.18, bottom, 0.012, bodyPivot);
      }
      block(0, 0.74, 0, 0.46, 0.54, 0.28, top, 0.016, bodyPivot);
      if (isVest) {
        block(0, 0.96, 0.14, 0.16, 0.1, 0.04, skin, 0, bodyPivot);
      } else if (outStyle === 'coat') {
        block(0, 0.48, -0.02, 0.5, 0.32, 0.31, top, 0.012, bodyPivot);
        block(-0.12, 0.82, 0.15, 0.1, 0.26, 0.04, accent, 0.006, bodyPivot);
        block(0.12, 0.82, 0.15, 0.1, 0.26, 0.04, accent, 0.006, bodyPivot);
      }

      leftArmPivot = new THREE.Group();
      leftArmPivot.position.set(-0.31, 0.94, 0);
      bodyPivot.add(leftArmPivot);
      block(0, -0.18, 0, 0.14, 0.44, 0.14, armMat, 0.012, leftArmPivot);
      rightArmPivot = new THREE.Group();
      rightArmPivot.position.set(0.31, 0.94, 0);
      bodyPivot.add(rightArmPivot);
      block(0, -0.18, 0, 0.14, 0.44, 0.14, armMat, 0.012, rightArmPivot);

      headPivot.position.set(0, 1.28, 0);
      bodyPivot.add(headPivot);
      mk(HEAD_GEO, skin, 0, 0, 0, { out: 0.016, parent: headPivot });
      tagY = 1.92;
    }

    const hs = String(hairStyle || (isFemale ? 'long' : 'short')).toLowerCase();
    if (hs !== 'bald') {
      block(0, 0.16, -0.02, 0.52, 0.22, 0.52, hair, 0.012, headPivot);
    }
    if (hs === 'twintails') {
      block(-0.29, -0.04, -0.08, 0.12, 0.44, 0.14, hair, 0.012, headPivot);
      block(0.29, -0.04, -0.08, 0.12, 0.44, 0.14, hair, 0.012, headPivot);
      block(-0.26, 0.14, -0.06, 0.09, 0.07, 0.09, accent, 0.006, headPivot);
      block(0.26, 0.14, -0.06, 0.09, 0.07, 0.09, accent, 0.006, headPivot);
    } else if (hs === 'bun') {
      mk(EAR_GEO, hair, 0, 0.34, -0.08, { out: 0.012, parent: headPivot });
      block(0, 0.26, -0.08, 0.18, 0.06, 0.18, accent, 0.006, headPivot);
    } else if (hs === 'double_bun') {
      for (const dir of [-1, 1]) {
        mk(EAR_GEO, hair, dir * 0.2, 0.32, -0.04, { out: 0.011, parent: headPivot });
        block(dir * 0.19, 0.25, -0.04, 0.14, 0.05, 0.14, accent, 0.006, headPivot);
      }
    } else if (hs === 'curly') {
      mk(EAR_GEO, hair, -0.22, 0.2, 0, { out: 0.01, parent: headPivot });
      mk(EAR_GEO, hair, 0.22, 0.2, 0, { out: 0.01, parent: headPivot });
      mk(EAR_GEO, hair, 0, 0.28, -0.1, { out: 0.01, parent: headPivot });
      block(0, 0.02, -0.24, 0.52, 0.32, 0.16, hair, 0.012, headPivot);
    } else if (hs === 'ponytail') {
      block(0, 0.06, -0.32, 0.2, 0.4, 0.18, hair, 0.012, headPivot);
    } else if (hs === 'bob') {
      block(0, -0.04, -0.22, 0.52, 0.34, 0.14, hair, 0.012, headPivot);
      block(-0.24, -0.04, 0, 0.1, 0.28, 0.3, hair, 0.01, headPivot);
      block(0.24, -0.04, 0, 0.1, 0.28, 0.3, hair, 0.01, headPivot);
    } else if (hs === 'long' || (isFemale && hs === 'default')) {
      block(0, -0.12, -0.23, 0.52, 0.5, 0.14, hair, 0.012, headPivot);
      block(-0.25, -0.08, 0.02, 0.1, 0.38, 0.24, hair, 0.01, headPivot);
      block(0.25, -0.08, 0.02, 0.1, 0.38, 0.24, hair, 0.01, headPivot);
    } else if (hs === 'spiky') {
      block(-0.1, 0.29, 0.04, 0.14, 0.1, 0.14, hair, 0.01, headPivot);
      block(0.1, 0.29, -0.04, 0.14, 0.1, 0.14, hair, 0.01, headPivot);
    }

    if (isFemale) {
      block(-0.16, -0.05, 0.24, 0.08, 0.04, 0.02, '#f49797', 0, headPivot);
      block(0.16, -0.05, 0.24, 0.08, 0.04, 0.02, '#f49797', 0, headPivot);
    }

    mk(EYE_GEO, '#232a4d', -0.09, 0.02, 0.25, { parent: headPivot });
    mk(EYE_GEO, '#232a4d', 0.09, 0.02, 0.25, { parent: headPivot });
    if (!isCyclist) {
      addAccessories(headPivot, bodyPivot, accessories, accent);
    }
    if (hasAccessory(accessories, 'cigarette', '煙', '香菸')) {
      smokePuffs = attachCigaretteToHand(leftArmPivot, 0, -0.37, 0.04);
    }
  }

  void name;
  return { headPivot, leftArmPivot, rightArmPivot, tailPivot, bikeRig, smokePuffs, tagY, collisionRadius };
}

function addStoryEyePair(headGroup, lx, rx, y, z, radius = 0.032) {
  for (const ex of [lx, rx]) {
    const eye = mk(STORY_SPHERE_GEO, '#26201e', ex, y, z, { parent: headGroup });
    eye.scale.set(radius, radius * 1.15, radius * 0.7);
    const gl = mk(STORY_SPHERE_GEO, '#ffffff', ex - radius * 0.28, y + radius * 0.35, z + radius * 0.55, {
      parent: headGroup,
    });
    gl.scale.setScalar(radius * 0.36);
  }
}

/**
 * 方案 A：純程式繪本圓潤版 NPC（3～3.5 頭身、Lathe 軀幹／裙裝、膠囊四肢、球殼瀏海髮型與高光臉部貼圖）
 */
function buildStorybookBody(spec, bodyPivot) {
  const { archetype, gender, hairStyle, outfitStyle, colors, accessories } = spec;
  const skin = normalizeWarmSkinHex(colors.skin, '#fae0c8');
  const hair = liftWarmColorHex(colors.hair || '#3f3a36', { minLuma: 0.24, warmMix: 0.10 });
  const top = liftWarmColorHex(colors.top || '#2fc4ae', { minLuma: 0.28, warmMix: 0.10 });
  const bottom = liftWarmColorHex(colors.bottom || '#232a4d', { minLuma: 0.26, warmMix: 0.10 });
  const accent = liftWarmColorHex(colors.accent || '#f0c94a', { minLuma: 0.28, warmMix: 0.10 });
  const normGender = String(gender || 'neutral').toLowerCase();
  const isFemale = normGender === 'female' || normGender === 'f' || normGender.includes('女');
  const type = String(archetype || 'human').toLowerCase();

  const headPivot = new THREE.Group();
  let leftArmPivot = null;
  let rightArmPivot = null;
  let tailPivot = null;
  let bikeRig = null;
  let smokePuffs = [];
  let tagY = 1.95;
  let collisionRadius = 0.45;

  if (type === 'cat' || type === 'dog') {
    const fur = colors.top || (type === 'cat' ? '#e89d54' : '#c99b6b');
    const belly = colors.accent || '#fff5e1';

    const torso = mk(STORY_CAPSULE_GEO, fur, 0, 0.36, -0.02, { out: 0.012, parent: bodyPivot });
    torso.rotation.x = Math.PI / 2;
    torso.scale.set(0.46, 0.32, 0.42);
    const bib = mk(STORY_SPHERE_GEO, belly, 0, 0.33, 0.16, { parent: bodyPivot });
    bib.scale.set(0.15, 0.16, 0.14);

    for (const [lx, lz] of [
      [-0.13, 0.16],
      [0.13, 0.16],
      [-0.13, -0.18],
      [0.13, -0.18],
    ]) {
      const leg = mk(STORY_CAPSULE_GEO, fur, lx, 0.13, lz, { out: 0.008, parent: bodyPivot });
      leg.scale.set(0.11, 0.12, 0.11);
      const paw = mk(STORY_SPHERE_GEO, belly, lx, 0.035, lz + 0.02, { out: 0.006, parent: bodyPivot });
      paw.scale.set(0.06, 0.035, 0.075);
    }

    headPivot.position.set(0, 0.68, 0.24);
    bodyPivot.add(headPivot);
    const head = mk(STORY_SPHERE_GEO, fur, 0, 0, 0, { out: 0.012, parent: headPivot });
    head.scale.set(0.25, 0.23, 0.24);
    const muzzle = mk(STORY_SPHERE_GEO, belly, 0, -0.06, 0.19, { parent: headPivot });
    muzzle.scale.set(0.11, 0.075, 0.08);
    const nose = mk(STORY_SPHERE_GEO, '#d87a82', 0, -0.02, 0.265, { parent: headPivot });
    nose.scale.set(0.038, 0.028, 0.025);
    addStoryEyePair(headPivot, -0.095, 0.095, 0.04, 0.22, 0.033);

    if (type === 'cat') {
      for (const dir of [-1, 1]) {
        const ear = mk(CAT_EAR_GEO, fur, dir * 0.14, 0.22, -0.01, { out: 0.009, parent: headPivot });
        ear.rotation.z = -dir * 0.26;
        ear.rotation.y = Math.PI / 4;
      }
    } else {
      for (const dir of [-1, 1]) {
        const ear = mk(STORY_CAPSULE_GEO, hair, dir * 0.22, -0.03, -0.01, { out: 0.008, parent: headPivot });
        ear.rotation.z = dir * 0.24;
        ear.scale.set(0.085, 0.12, 0.11);
      }
    }

    tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.4, -0.28);
    bodyPivot.add(tailPivot);
    const tail = mk(STORY_CAPSULE_GEO, fur, 0, 0.15, -0.08, { out: 0.008, parent: tailPivot });
    tail.rotation.x = -0.62;
    tail.scale.set(0.085, 0.18, 0.085);

    addStoryAccessories(headPivot, bodyPivot, accessories, accent, false);
    tagY = 1.38;
  } else if (type === 'cow') {
    const coat = colors.top || '#f7f5ef';
    const patch = colors.accent || '#262938';
    const hoof = '#3a3430';
    const muzzleCol = '#f3b7c0';

    const body = mk(STORY_CAPSULE_GEO, coat, 0, 0.68, 0, { out: 0.014, parent: bodyPivot });
    body.rotation.x = Math.PI / 2;
    body.scale.set(0.68, 0.52, 0.62);
    for (const [px, py, pz, rx, ry, rz] of [
      [-0.24, 0.78, 0.14, 0.14, 0.16, 0.2],
      [0.24, 0.64, -0.2, 0.15, 0.15, 0.18],
      [0.05, 0.9, -0.04, 0.18, 0.11, 0.18],
    ]) {
      const sp = mk(STORY_SPHERE_GEO, patch, px, py, pz, { parent: bodyPivot });
      sp.scale.set(rx, ry, rz);
    }
    const udder = mk(STORY_SPHERE_GEO, muzzleCol, 0, 0.39, -0.22, { out: 0.008, parent: bodyPivot });
    udder.scale.set(0.16, 0.09, 0.14);

    for (const [lx, lz] of [
      [-0.2, 0.34],
      [0.2, 0.34],
      [-0.2, -0.34],
      [0.2, -0.34],
    ]) {
      const leg = mk(STORY_CAPSULE_GEO, coat, lx, 0.25, lz, { out: 0.009, parent: bodyPivot });
      leg.scale.set(0.14, 0.2, 0.14);
      const hf = mk(STORY_SPHERE_GEO, hoof, lx, 0.045, lz, { out: 0.007, parent: bodyPivot });
      hf.scale.set(0.08, 0.05, 0.085);
    }

    headPivot.position.set(0, 0.98, 0.56);
    bodyPivot.add(headPivot);
    const hd = mk(STORY_SPHERE_GEO, coat, 0, 0, 0.05, { out: 0.014, parent: headPivot });
    hd.scale.set(0.24, 0.22, 0.24);
    const mz = mk(STORY_SPHERE_GEO, muzzleCol, 0, -0.1, 0.25, { out: 0.01, parent: headPivot });
    mz.scale.set(0.19, 0.11, 0.12);
    addStoryEyePair(headPivot, -0.14, 0.14, 0.07, 0.23, 0.032);
    for (const dir of [-1, 1]) {
      const ear = mk(STORY_CAPSULE_GEO, dir < 0 ? patch : coat, dir * 0.26, 0.05, 0, {
        out: 0.008,
        parent: headPivot,
      });
      ear.rotation.z = dir * 1.15;
      ear.scale.set(0.08, 0.09, 0.06);
      const horn = mk(HORN_GEO, '#ead9b7', dir * 0.14, 0.24, 0.02, { out: 0.008, parent: headPivot });
      horn.rotation.z = -dir * 0.4;
    }

    tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.8, -0.52);
    bodyPivot.add(tailPivot);
    const tail = mk(STORY_CAPSULE_GEO, coat, 0, -0.16, -0.05, { out: 0.008, parent: tailPivot });
    tail.rotation.x = 0.28;
    tail.scale.set(0.06, 0.18, 0.06);

    addStoryAccessories(headPivot, bodyPivot, accessories, accent, false);
    tagY = 1.76;
    collisionRadius = 0.62;
  } else if (type === 'horse') {
    const coat = colors.top || '#a86b3e';
    const mane = colors.hair || '#3a2920';
    const hoof = '#2e2724';
    const blaze = colors.accent || '#f4efe4';

    const body = mk(STORY_CAPSULE_GEO, coat, 0, 0.92, 0, { out: 0.014, parent: bodyPivot });
    body.rotation.x = Math.PI / 2;
    body.scale.set(0.58, 0.6, 0.54);
    for (const [lx, lz] of [
      [-0.17, 0.38],
      [0.17, 0.38],
      [-0.17, -0.38],
      [0.17, -0.38],
    ]) {
      const leg = mk(STORY_CAPSULE_GEO, coat, lx, 0.38, lz, { out: 0.01, parent: bodyPivot });
      leg.scale.set(0.12, 0.34, 0.12);
      const hf = mk(STORY_SPHERE_GEO, hoof, lx, 0.045, lz, { out: 0.007, parent: bodyPivot });
      hf.scale.set(0.075, 0.05, 0.085);
    }

    const neck = mk(STORY_CAPSULE_GEO, coat, 0, 1.32, 0.44, { out: 0.012, parent: bodyPivot });
    neck.rotation.x = 0.45;
    neck.scale.set(0.24, 0.28, 0.24);
    const maneNeck = mk(STORY_CAPSULE_GEO, mane, 0, 1.36, 0.32, { out: 0.008, parent: bodyPivot });
    maneNeck.rotation.x = 0.45;
    maneNeck.scale.set(0.11, 0.28, 0.14);

    headPivot.position.set(0, 1.6, 0.65);
    bodyPivot.add(headPivot);
    const hd = mk(STORY_SPHERE_GEO, coat, 0, 0, 0.06, { out: 0.012, parent: headPivot });
    hd.scale.set(0.17, 0.17, 0.22);
    const mz = mk(STORY_CAPSULE_GEO, coat, 0, -0.05, 0.26, { out: 0.01, parent: headPivot });
    mz.rotation.x = Math.PI / 2.2;
    mz.scale.set(0.18, 0.14, 0.16);
    const star = mk(STORY_SPHERE_GEO, blaze, 0, 0.06, 0.25, { parent: headPivot });
    star.scale.set(0.04, 0.085, 0.02);
    addStoryEyePair(headPivot, -0.14, 0.14, 0.06, 0.15, 0.03);
    for (const dir of [-1, 1]) {
      const ear = mk(CAT_EAR_GEO, coat, dir * 0.1, 0.22, -0.02, { out: 0.008, parent: headPivot });
      ear.rotation.z = -dir * 0.14;
    }

    tailPivot = new THREE.Group();
    tailPivot.position.set(0, 1.04, -0.58);
    bodyPivot.add(tailPivot);
    const tail = mk(STORY_CAPSULE_GEO, mane, 0, -0.25, -0.09, { out: 0.009, parent: tailPivot });
    tail.rotation.x = 0.32;
    tail.scale.set(0.1, 0.3, 0.1);

    addStoryAccessories(headPivot, bodyPivot, accessories, accent, false);
    tagY = 2.14;
    collisionRadius = 0.65;
  } else if (type === 'pig') {
    const coat = colors.top || '#f5a9b8';
    const snoutCol = colors.accent || '#f0899f';
    const hoof = '#c97b84';

    const body = mk(STORY_CAPSULE_GEO, coat, 0, 0.38, 0, { out: 0.014, parent: bodyPivot });
    body.rotation.x = Math.PI / 2;
    body.scale.set(0.54, 0.36, 0.48);
    for (const [lx, lz] of [
      [-0.16, 0.21],
      [0.16, 0.21],
      [-0.16, -0.21],
      [0.16, -0.21],
    ]) {
      const leg = mk(STORY_CAPSULE_GEO, coat, lx, 0.12, lz, { out: 0.008, parent: bodyPivot });
      leg.scale.set(0.11, 0.1, 0.11);
      const hf = mk(STORY_SPHERE_GEO, hoof, lx, 0.035, lz, { out: 0.006, parent: bodyPivot });
      hf.scale.set(0.062, 0.035, 0.065);
    }

    headPivot.position.set(0, 0.54, 0.34);
    bodyPivot.add(headPivot);
    const hd = mk(STORY_SPHERE_GEO, coat, 0, 0, 0, { out: 0.012, parent: headPivot });
    hd.scale.set(0.24, 0.21, 0.22);
    const snout = mk(STORY_SPHERE_GEO, snoutCol, 0, -0.04, 0.21, { out: 0.009, parent: headPivot });
    snout.scale.set(0.11, 0.075, 0.065);
    addStoryEyePair(headPivot, -0.11, 0.11, 0.07, 0.18, 0.03);
    for (const dir of [-1, 1]) {
      const ear = mk(STORY_SPHERE_GEO, snoutCol, dir * 0.19, 0.15, 0.03, { out: 0.008, parent: headPivot });
      ear.scale.set(0.075, 0.065, 0.055);
      ear.rotation.z = -dir * 0.45;
    }

    tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.44, -0.35);
    bodyPivot.add(tailPivot);
    const curlTail = mk(CURL_TAIL_GEO, snoutCol, 0, 0.03, -0.06, { out: 0.008, parent: tailPivot });
    curlTail.rotation.y = Math.PI / 2;

    addStoryAccessories(headPivot, bodyPivot, accessories, accent, false);
    tagY = 1.32;
  } else if (type === 'panda') {
    const coat = '#f7f5ef';
    const patch = '#2b2d38';

    const body = mk(STORY_CAPSULE_GEO, coat, 0, 0.54, 0, { out: 0.014, parent: bodyPivot });
    body.rotation.x = Math.PI / 2;
    body.scale.set(0.64, 0.48, 0.56);
    const chestBand = mk(STORY_CAPSULE_GEO, patch, 0, 0.62, 0.22, { out: 0.008, parent: bodyPivot });
    chestBand.rotation.z = Math.PI / 2;
    chestBand.scale.set(0.32, 0.24, 0.28);

    for (const [lx, lz] of [
      [-0.2, 0.28],
      [0.2, 0.28],
      [-0.2, -0.28],
      [0.2, -0.28],
    ]) {
      const leg = mk(STORY_CAPSULE_GEO, patch, lx, 0.18, lz, { out: 0.01, parent: bodyPivot });
      leg.scale.set(0.16, 0.17, 0.16);
    }

    headPivot.position.set(0, 0.88, 0.46);
    bodyPivot.add(headPivot);
    const hd = mk(STORY_SPHERE_GEO, coat, 0, 0, 0.02, { out: 0.014, parent: headPivot });
    hd.scale.set(0.27, 0.24, 0.24);
    for (const dir of [-1, 1]) {
      const patchEye = mk(STORY_SPHERE_GEO, patch, dir * 0.1, 0.03, 0.22, { parent: headPivot });
      patchEye.scale.set(0.068, 0.075, 0.028);
      patchEye.rotation.z = -dir * 0.25;
      const ear = mk(STORY_SPHERE_GEO, patch, dir * 0.2, 0.21, 0.0, { out: 0.01, parent: headPivot });
      ear.scale.set(0.078, 0.075, 0.055);
    }
    addStoryEyePair(headPivot, -0.1, 0.1, 0.04, 0.245, 0.028);
    const nose = mk(STORY_SPHERE_GEO, patch, 0, -0.05, 0.255, { parent: headPivot });
    nose.scale.set(0.045, 0.032, 0.03);

    tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.56, -0.46);
    bodyPivot.add(tailPivot);
    const tailBall = mk(STORY_SPHERE_GEO, coat, 0, 0, -0.03, { out: 0.008, parent: tailPivot });
    tailBall.scale.setScalar(0.085);

    addStoryAccessories(headPivot, bodyPivot, accessories, accent, false);
    tagY = 1.45;
    collisionRadius = 0.68;
  } else if (type === 'robot' || type === 'plush') {
    // 繪本圓潤玩偶／機器人
    const bodyCol = colors.top || (type === 'robot' ? '#5aa7c8' : '#e4c392');
    const bellyCol = type === 'robot' ? accent : '#fff3dc';
    for (const lx of [-0.13, 0.13]) {
      const leg = mk(STORY_CAPSULE_GEO, type === 'robot' ? '#6c8596' : bodyCol, lx, 0.2, 0.02, {
        out: 0.01,
        parent: bodyPivot,
      });
      leg.scale.set(0.15, 0.16, 0.16);
    }
    const torso = mk(STORY_SPHERE_GEO, bodyCol, 0, 0.62, 0, { out: 0.014, parent: bodyPivot });
    torso.scale.set(0.28, 0.3, 0.24);
    const belly = mk(STORY_SPHERE_GEO, bellyCol, 0, 0.6, 0.18, { out: 0.008, parent: bodyPivot });
    belly.scale.set(0.16, 0.17, 0.07);

    leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.29, 0.76, 0);
    bodyPivot.add(leftArmPivot);
    const lArm = mk(STORY_CAPSULE_GEO, type === 'robot' ? '#9d9fa3' : bodyCol, -0.03, -0.14, 0, {
      out: 0.009,
      parent: leftArmPivot,
    });
    lArm.rotation.z = -0.18;
    lArm.scale.set(0.13, 0.14, 0.13);

    rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.29, 0.76, 0);
    bodyPivot.add(rightArmPivot);
    const rArm = mk(STORY_CAPSULE_GEO, type === 'robot' ? '#9d9fa3' : bodyCol, 0.03, -0.14, 0, {
      out: 0.009,
      parent: rightArmPivot,
    });
    rArm.rotation.z = 0.18;
    rArm.scale.set(0.13, 0.14, 0.13);

    headPivot.position.set(0, 1.12, 0);
    bodyPivot.add(headPivot);
    const hd = mk(STORY_SPHERE_GEO, bodyCol, 0, 0, 0, { out: 0.014, parent: headPivot });
    hd.scale.set(0.26, 0.24, 0.24);
    if (type === 'robot') {
      const visor = mk(STORY_SPHERE_GEO, '#232a4d', 0, 0.02, 0.2, { parent: headPivot });
      visor.scale.set(0.18, 0.085, 0.06);
      const ant = mk(STORY_CAPSULE_GEO, '#3f3a36', 0, 0.29, 0, { out: 0.006, parent: headPivot });
      ant.scale.set(0.035, 0.09, 0.035);
      const bulb = mk(STORY_SPHERE_GEO, '#ffb627', 0, 0.39, 0, { out: 0.006, parent: headPivot });
      bulb.scale.setScalar(0.048);
    } else {
      for (const dir of [-1, 1]) {
        const ear = mk(STORY_SPHERE_GEO, bodyCol, dir * 0.2, 0.2, 0, { out: 0.01, parent: headPivot });
        ear.scale.setScalar(0.085);
      }
      addStoryEyePair(headPivot, -0.095, 0.095, 0.04, 0.22, 0.032);
      const nose = mk(STORY_SPHERE_GEO, '#3a2c26', 0, -0.03, 0.245, { parent: headPivot });
      nose.scale.set(0.045, 0.034, 0.03);
    }
    addStoryAccessories(headPivot, bodyPivot, accessories, accent, false);
    tagY = 1.85;
  } else {
    // 繪本 3.3 頭身圓潤人形（Lathe 軀幹/裙/洋裝/無袖背心/騎單車 + 膠囊四肢 + 脖子 + 鞋子手掌 + 貼合髮型 + 高光笑臉）
    const outStyle = String(outfitStyle || 'default').toLowerCase();
    const isVest = outStyle === 'vest' || hasAccessory(accessories, 'vest', '背心', '吊嘎');
    const isCyclist =
      type === 'cyclist' || hasAccessory(accessories, 'bicycle', 'bike', '腳踏車', '單車');
    const useDress = !isCyclist && !isVest && outStyle === 'dress';
    const useSkirt = !isCyclist && !isVest && (outStyle === 'skirt' || (outStyle === 'default' && isFemale));
    const armMat = isVest ? skin : top;
    const shoeColor = '#4b3a30';

    if (isCyclist) {
      bikeRig = buildBicycleRig(bodyPivot, accent || '#58a88d');
      const riderGroup = new THREE.Group();
      riderGroup.position.set(0, 0.38, -0.22);
      bodyPivot.add(riderGroup);

      // 雙腿與鞋子微前伸跨坐單車
      for (const dir of [-1, 1]) {
        const leg = mk(STORY_LEG_GEO, bottom, dir * 0.115, 0.34, 0.14, { out: 0.01, parent: riderGroup });
        leg.rotation.x = dir < 0 ? -0.58 : -0.35;
        const shoe = mk(STORY_SHOE_GEO, shoeColor, dir * 0.115, 0.12, 0.25, { out: 0.008, parent: riderGroup });
        shoe.scale.set(0.9, 0.62, 1.3);
      }

      mk(STORY_TORSO_GEO, top, 0, 0.54, 0, { out: 0.012, parent: riderGroup });
      mk(STORY_NECK_GEO, skin, 0, 1.06, 0, { out: 0.007, parent: riderGroup });

      leftArmPivot = new THREE.Group();
      leftArmPivot.position.set(-0.22, 0.98, 0.04);
      riderGroup.add(leftArmPivot);
      const lArm = mk(STORY_ARM_GEO, armMat, -0.02, -0.08, 0.18, { out: 0.009, parent: leftArmPivot });
      lArm.rotation.x = -0.95;
      mk(STORY_HAND_GEO, skin, -0.02, -0.18, 0.36, { out: 0.006, parent: leftArmPivot });

      rightArmPivot = new THREE.Group();
      rightArmPivot.position.set(0.22, 0.98, 0.04);
      riderGroup.add(rightArmPivot);
      const rArm = mk(STORY_ARM_GEO, armMat, 0.02, -0.08, 0.18, { out: 0.009, parent: rightArmPivot });
      rArm.rotation.x = -0.95;
      mk(STORY_HAND_GEO, skin, 0.02, -0.18, 0.36, { out: 0.006, parent: rightArmPivot });

      headPivot.position.set(0, 1.32, 0.04);
      riderGroup.add(headPivot);
      const faceMat = getStorybookFaceMat(skin, hair, isFemale);
      const headMesh = mk(STORY_HEAD_GEO, faceMat, 0, 0, 0, { out: 0.012, parent: headPivot });
      headMesh.rotation.y = -Math.PI / 2;

      addStoryAccessories(headPivot, riderGroup, accessories, accent, true);
      tagY = 2.24;
      collisionRadius = 0.68;
    } else {
      // 雙腿與圓頭鞋
      for (const dir of [-1, 1]) {
        const legMat = useDress || useSkirt ? skin : bottom;
        const leg = mk(STORY_LEG_GEO, legMat, dir * 0.095, 0.3, 0, { out: 0.01, parent: bodyPivot });
        leg.rotation.z = -dir * 0.035;
        const shoe = mk(STORY_SHOE_GEO, shoeColor, dir * 0.1, 0.052, 0.032, { out: 0.008, parent: bodyPivot });
        shoe.scale.set(0.95, 0.65, 1.35);
      }

      // Lathe 軀幹／裙裝／洋裝／長外套／背心
      if (useDress) {
        mk(STORY_DRESS_GEO, top, 0, 0.34, 0, { out: 0.012, parent: bodyPivot });
        const sash = mk(STORY_TORUS_GEO, accent, 0, 0.72, 0, { out: 0.007, parent: bodyPivot });
        sash.rotation.x = Math.PI / 2;
        sash.scale.set(0.9, 0.9, 1.1);
      } else if (useSkirt) {
        mk(STORY_SKIRT_GEO, bottom, 0, 0.33, 0, { out: 0.011, parent: bodyPivot });
        mk(STORY_TORSO_GEO, top, 0, 0.56, 0, { out: 0.012, parent: bodyPivot });
      } else if (outStyle === 'coat' && !isVest) {
        mk(STORY_COAT_GEO, top, 0, 0.36, 0, { out: 0.012, parent: bodyPivot });
        const lapel = mk(STORY_TORUS_GEO, accent, 0, 1.0, 0.02, { out: 0.007, parent: bodyPivot });
        lapel.rotation.x = Math.PI / 2.2;
        lapel.scale.set(0.75, 0.75, 1.0);
      } else {
        mk(STORY_TORSO_GEO, top, 0, 0.54, 0, { out: 0.012, parent: bodyPivot });
      }

      // 脖子與微領口（背心多加圓領皮膚微凹呈現無袖背心）
      mk(STORY_NECK_GEO, skin, 0, 1.06, 0, { out: 0.007, parent: bodyPivot });
      if (isVest) {
        const collar = mk(STORY_SPHERE_GEO, skin, 0, 0.99, 0.11, { parent: bodyPivot });
        collar.scale.set(0.085, 0.05, 0.055);
      }

      // 左右手臂（自然微張站姿 ＋ 圓手掌；背心則手臂直接呈現膚色）
      leftArmPivot = new THREE.Group();
      leftArmPivot.position.set(-0.22, 0.98, 0);
      bodyPivot.add(leftArmPivot);
      const lArm = mk(STORY_ARM_GEO, armMat, -0.04, -0.18, 0, { out: 0.009, parent: leftArmPivot });
      lArm.rotation.z = -0.17;
      mk(STORY_HAND_GEO, skin, -0.075, -0.37, 0.01, { out: 0.006, parent: leftArmPivot });

      rightArmPivot = new THREE.Group();
      rightArmPivot.position.set(0.22, 0.98, 0);
      bodyPivot.add(rightArmPivot);
      const rArm = mk(STORY_ARM_GEO, armMat, 0.04, -0.18, 0, { out: 0.009, parent: rightArmPivot });
      rArm.rotation.z = 0.17;
      mk(STORY_HAND_GEO, skin, 0.075, -0.37, 0.01, { out: 0.006, parent: rightArmPivot });

      // 圓潤頭部與高光表情貼圖
      headPivot.position.set(0, 1.32, 0);
      bodyPivot.add(headPivot);
      const faceMat = getStorybookFaceMat(skin, hair, isFemale);
      const headMesh = mk(STORY_HEAD_GEO, faceMat, 0, 0, 0, { out: 0.012, parent: headPivot });
      headMesh.rotation.y = -Math.PI / 2;
      addStoryAccessories(headPivot, bodyPivot, accessories, accent, true);
      tagY = 1.92;
    }

    // 貼合頭型的半球髮帽 ＋ 弧形瀏海 ＋ 髮型
    const hs = String(hairStyle || (isFemale ? 'long' : 'short')).toLowerCase();
    if (hs !== 'bald') {
      const cap = mk(STORY_HAIR_CAP_GEO, hair, 0, 0.01, -0.01, { out: 0.01, parent: headPivot });
      cap.rotation.x = -0.16;

      // 柔順弧形前瀏海
      for (const [bx, by, bz, rz, sx, sy] of [
        [-0.09, 0.14, 0.17, 0.42, 0.085, 0.08],
        [0.0, 0.15, 0.185, 0.06, 0.095, 0.085],
        [0.09, 0.14, 0.17, -0.42, 0.085, 0.08],
      ]) {
        const bang = mk(STORY_CAPSULE_GEO, hair, bx, by, bz, { out: 0.006, parent: headPivot });
        bang.rotation.z = rz;
        bang.rotation.x = 0.25;
        bang.scale.set(sx, sy, 0.06);
      }
    }

    if (hs === 'twintails') {
      for (const dir of [-1, 1]) {
        const tie = mk(STORY_SPHERE_GEO, accent, dir * 0.22, 0.09, -0.06, { out: 0.006, parent: headPivot });
        tie.scale.setScalar(0.045);
        const tail = mk(STORY_CAPSULE_GEO, hair, dir * 0.26, -0.12, -0.09, { out: 0.009, parent: headPivot });
        tail.rotation.z = dir * 0.16;
        tail.scale.set(0.11, 0.24, 0.11);
      }
    } else if (hs === 'bun') {
      const bun = mk(STORY_SPHERE_GEO, hair, 0, 0.26, -0.1, { out: 0.01, parent: headPivot });
      bun.scale.setScalar(0.11);
      const band = mk(STORY_TORUS_GEO, accent, 0, 0.22, -0.08, { out: 0.005, parent: headPivot });
      band.rotation.x = Math.PI / 3;
      band.scale.setScalar(0.42);
    } else if (hs === 'double_bun') {
      for (const dir of [-1, 1]) {
        const bun = mk(STORY_SPHERE_GEO, hair, dir * 0.17, 0.23, -0.04, { out: 0.01, parent: headPivot });
        bun.scale.setScalar(0.095);
        const band = mk(STORY_TORUS_GEO, accent, dir * 0.155, 0.20, -0.035, { out: 0.005, parent: headPivot });
        band.rotation.x = Math.PI / 2;
        band.rotation.y = dir * 0.5;
        band.scale.setScalar(0.36);
      }
    } else if (hs === 'curly') {
      for (const [cx, cy, cz, cr] of [
        [-0.2, 0.12, -0.02, 0.1],
        [0.2, 0.12, -0.02, 0.1],
        [-0.14, 0.21, -0.08, 0.105],
        [0.14, 0.21, -0.08, 0.105],
        [0, 0.05, -0.22, 0.15],
      ]) {
        const puff = mk(STORY_SPHERE_GEO, hair, cx, cy, cz, { out: 0.008, parent: headPivot });
        puff.scale.setScalar(cr);
      }
    } else if (hs === 'ponytail') {
      const tie = mk(STORY_SPHERE_GEO, accent, 0, 0.12, -0.22, { out: 0.006, parent: headPivot });
      tie.scale.setScalar(0.048);
      const tail = mk(STORY_CAPSULE_GEO, hair, 0, -0.06, -0.27, { out: 0.01, parent: headPivot });
      tail.rotation.x = 0.28;
      tail.scale.set(0.13, 0.24, 0.13);
    } else if (hs === 'bob') {
      const back = mk(STORY_SPHERE_GEO, hair, 0, -0.03, -0.08, { out: 0.01, parent: headPivot });
      back.scale.set(0.24, 0.21, 0.2);
    } else if (hs === 'long' || (isFemale && hs === 'default')) {
      const cascade = mk(STORY_CAPSULE_GEO, hair, 0, -0.14, -0.12, { out: 0.011, parent: headPivot });
      cascade.scale.set(0.38, 0.28, 0.22);
      for (const dir of [-1, 1]) {
        const side = mk(STORY_CAPSULE_GEO, hair, dir * 0.2, -0.08, 0.02, { out: 0.008, parent: headPivot });
        side.scale.set(0.09, 0.18, 0.11);
      }
    } else if (hs === 'spiky') {
      for (const [sx, sy, sz, rz] of [
        [-0.1, 0.25, 0.04, 0.35],
        [0.02, 0.27, 0.0, -0.1],
        [0.12, 0.24, -0.05, -0.4],
      ]) {
        const sp = mk(CAT_EAR_GEO, hair, sx, sy, sz, { out: 0.008, parent: headPivot });
        sp.rotation.z = rz;
      }
    }

    if (hasAccessory(accessories, 'cigarette', '煙', '香菸')) {
      smokePuffs = attachCigaretteToHand(leftArmPivot, -0.075, -0.37, 0.03);
    }
  }

  return { headPivot, leftArmPivot, rightArmPivot, tailPivot, bikeRig, smokePuffs, tagY, collisionRadius };
}

function toWarmNpcMaterial(m) {
  if (!m) return m;
  if (m === OUT || m === CHAR_OUT) return NPC_WARM_OUT;
  if (m.userData?.npcWarm || m.side === THREE.BackSide) return m;
  if (m.isMeshToonMaterial) {
    const hex = `#${(m.userData?.baseColor || m.color).getHexString()}`;
    if (m.map?.isTexture) {
      return toonNpcMapped(m.map, {
        color: hex,
        transparent: Boolean(m.transparent),
        opacity: m.opacity,
        side: m.side,
      });
    }
    return toonNpc(hex);
  }
  return m;
}

function buildBodyByStyle(style, spec, bodyPivot) {
  bodyPivot.clear();
  const rig = style === 'blocky'
    ? buildBlockyBody(spec, bodyPivot)
    : buildStorybookBody(spec, bodyPivot);
  bodyPivot.traverse((child) => {
    if (!child.isMesh || !child.material) return;
    child.receiveShadow = false;
    if (Array.isArray(child.material)) {
      child.material = child.material.map(toWarmNpcMaterial);
    } else {
      child.material = toWarmNpcMaterial(child.material);
    }
  });
  return rig;
}

function isHighDetailNpcEligible(spec) {
  return isGlbAnimalSpec(spec) || isGlbElderSpec(spec) || isVrmEligibleSpec(spec);
}

const COMPACT_DEVICE = isCompactPerformanceDevice();
const MAX_CONCURRENT_HIGH_DETAIL_LOADS = COMPACT_DEVICE ? 1 : 2;
const MAX_CONCURRENT_PREFETCHES = COMPACT_DEVICE ? 2 : 5;
const MAX_RESIDENT_HIGH_DETAIL_NPCS = COMPACT_DEVICE ? 14 : 20;
const HARD_RESIDENT_HIGH_DETAIL_CAP = MAX_RESIDENT_HIGH_DETAIL_NPCS + 6;
const HIGH_DETAIL_PREFETCH_RADIUS = 135;
const HIGH_DETAIL_LOAD_RADIUS = 95;
const HIGH_DETAIL_SPRINT_RADIUS = 55;
const HIGH_DETAIL_EVICT_RADIUS = 165;
const HIGH_DETAIL_LOAD_TIMEOUT_MS = 60000;
const HIGH_DETAIL_RETRY_COOLDOWN_MS = 12000;
const MAX_HIGH_DETAIL_RETRIES = 2;
const PENDING_PLACEHOLDER_DELAY_MS = 1800;

const highDetailQueue = new Map(); // inst -> { priority, anchorX, anchorZ, waiters: Set<Function> }
const prefetchQueue = new Map(); // url -> spec
const prefetchedUrls = new Set();
let inflightHighDetailCount = 0;
let inflightPrefetchCount = 0;
let pumpScheduled = false;
let lastEvictSweepAt = 0;
let activePreloadAnchor = null; // { x, z, roomId } | null

function estimateNpcMetrics(spec) {
  const type = String(spec?.archetype || 'human').toLowerCase();
  if (type === 'panda') return { tagY: 1.45, collisionRadius: 0.68 };
  if (type === 'cat' || type === 'dog') return { tagY: 1.38, collisionRadius: 0.48 };
  if (type === 'cow' || type === 'horse') return { tagY: 1.56, collisionRadius: 0.72 };
  if (type === 'pig') return { tagY: 1.24, collisionRadius: 0.56 };
  if (type === 'robot' || type === 'plush') return { tagY: 1.85, collisionRadius: 0.48 };
  if (type === 'cyclist' || hasAccessory(spec?.accessories, 'bicycle', 'bike', '腳踏車', '單車')) {
    return { tagY: 2.24, collisionRadius: 0.68 };
  }
  return { tagY: 1.92, collisionRadius: 0.48 };
}

function getHighDetailAssetUrl(spec) {
  return getGlbAssetUrl(spec) || getVrmAssetUrl(spec);
}

function prefetchHighDetailAsset(spec) {
  if (isGlbAnimalSpec(spec) || isGlbElderSpec(spec)) {
    return prefetchGlbAsset(spec);
  }
  if (isVrmEligibleSpec(spec)) {
    return prefetchVrmAsset(spec);
  }
  return Promise.resolve(null);
}

function pumpAssetPrefetchQueue() {
  while (inflightPrefetchCount < MAX_CONCURRENT_PREFETCHES && prefetchQueue.size > 0) {
    const nextEntry = prefetchQueue.entries().next().value;
    if (!nextEntry) break;
    const [url, spec] = nextEntry;
    prefetchQueue.delete(url);
    prefetchedUrls.add(url);
    inflightPrefetchCount++;
    prefetchHighDetailAsset(spec)
      .then((res) => {
        if (!res) {
          prefetchedUrls.delete(url);
        }
      })
      .catch(() => {
        prefetchedUrls.delete(url);
      })
      .finally(() => {
        inflightPrefetchCount = Math.max(0, inflightPrefetchCount - 1);
        pumpAssetPrefetchQueue();
      });
  }
}

function scheduleAssetPrefetch(spec) {
  const url = getHighDetailAssetUrl(spec);
  if (!url) return;
  if (prefetchedUrls.has(url) || prefetchQueue.has(url)) return;
  prefetchQueue.set(url, spec);
  pumpAssetPrefetchQueue();
}

function yieldOneFrame() {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const timer = setTimeout(finish, 32);
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => {
        clearTimeout(timer);
        finish();
      });
    }
  });
}

function resolveWaiters(waiters, result) {
  if (!waiters) return;
  for (const fn of waiters) {
    try {
      fn(result);
    } catch {
      // 忽略回呼異常
    }
  }
  waiters.clear();
}

function cancelQueuedHighDetailLoad(inst) {
  const entry = highDetailQueue.get(inst);
  if (!entry) return;
  highDetailQueue.delete(inst);
  resolveWaiters(entry.waiters, false);
}

function mountFallbackProceduralBody(inst, { keepPending = false } = {}) {
  if (!inst || !activeNpcInstances.has(inst)) return;
  if (inst.currentStyle !== 'vrm' || inst.vrmRig || inst.glbRig) return;
  if (!keepPending) {
    inst.vrmPending = false;
  }
  if (inst.fallbackBuilt) return;
  inst.rigParts = buildBodyByStyle('storybook', inst.spec, inst.bodyPivot);
  inst.fallbackBuilt = true;
  inst.tagBaseY = inst.rigParts.tagY * inst.sy + 0.16;
  inst.revealProgress = 1;
  inst.bodyPivot.scale.set(inst.sx, inst.sy, inst.sz);
  inst.bodyPivot.visible = true;
  inst.tagPlane.visible = true;
}

function getEffectiveEvictionAnchor(overridePx = null, overridePz = null) {
  if (Number.isFinite(overridePx) && Number.isFinite(overridePz)) {
    return { x: overridePx, z: overridePz, roomId: state.currentRoom };
  }
  if (!state.gameStarted && activePreloadAnchor) {
    return activePreloadAnchor;
  }
  return { x: state.player.x, z: state.player.z, roomId: state.currentRoom };
}

function isProtectedHighDetailNpc(
  inst,
  px = state.player.x,
  pz = state.player.z,
  activeRoom = state.currentRoom
) {
  const dlgSrc = state.dialog?.sourceObjectId;
  if (dlgSrc && inst.ownerId && dlgSrc === inst.ownerId) return true;
  if (inst.roomId !== 'world' && inst.roomId === activeRoom) return true;
  if (inst.roomId === 'world') {
    const dist = Math.hypot(px - inst.root.position.x, pz - inst.root.position.z);
    if (dist <= HIGH_DETAIL_SPRINT_RADIUS) return true;
  }
  return false;
}

function unloadHighDetailRig(inst) {
  if (!inst) return;
  cancelQueuedHighDetailLoad(inst);
  inst.vrmLoadToken++;
  inst.vrmLoading = false;
  inst.vrmLoadPromise = null;
  inst.vrmPrefetched = false;
  inst.vrmRetryCount = 0;
  inst.vrmRetryAfter = 0;
  inst.pendingVisibleSince = 0;
  if (inst.vrmRig) {
    disposeVrmNpcRig(inst.vrmRig);
    inst.vrmRig = null;
  }
  if (inst.glbRig) {
    disposeGlbRig(inst.glbRig);
    inst.glbRig = null;
  }
  inst.bodyPivot.clear();
  inst.rigParts = null;
  inst.fallbackBuilt = false;
  inst.revealProgress = 1;
  if (inst.currentStyle === 'vrm' && isHighDetailNpcEligible(inst.spec)) {
    inst.bodyPivot.visible = false;
    inst.tagPlane.visible = false;
    inst.vrmPending = true;
  }
}

function evictFarHighDetailNpcs({ force = false, px: overridePx = null, pz: overridePz = null } = {}) {
  const now = performance.now();
  if (!force && now - lastEvictSweepAt < 1000) return;
  lastEvictSweepAt = now;

  const anchor = getEffectiveEvictionAnchor(overridePx, overridePz);
  const px = anchor.x;
  const pz = anchor.z;
  const activeRoom = anchor.roomId;
  const residents = [];

  for (const inst of activeNpcInstances) {
    if (!inst.vrmRig && !inst.glbRig) {
      if (inst.fallbackBuilt && inst.vrmPending && inst.roomId === 'world') {
        const d = Math.hypot(px - inst.root.position.x, pz - inst.root.position.z);
        if (d > HIGH_DETAIL_EVICT_RADIUS) {
          unloadHighDetailRig(inst);
        }
      }
      continue;
    }
    const dist =
      inst.roomId === 'world'
        ? Math.hypot(px - inst.root.position.x, pz - inst.root.position.z)
        : inst.roomId === activeRoom
          ? 0
          : HIGH_DETAIL_EVICT_RADIUS + 50;
    const locked = isProtectedHighDetailNpc(inst, px, pz, activeRoom);
    if (!locked && inst.roomId === 'world' && dist > HIGH_DETAIL_EVICT_RADIUS) {
      unloadHighDetailRig(inst);
      continue;
    }
    const nearby = inst.roomId !== 'world' ? inst.roomId === activeRoom : dist <= HIGH_DETAIL_LOAD_RADIUS + 10;
    residents.push({ inst, dist, locked, nearby });
  }

  if (residents.length <= MAX_RESIDENT_HIGH_DETAIL_NPCS) return;

  const sortByEvictOrder = (a, b) => {
    if (Math.abs(b.dist - a.dist) > 2) return b.dist - a.dist;
    return (a.inst.lastUsedAt || 0) - (b.inst.lastUsedAt || 0);
  };

  let remaining = residents.length;
  const farEvictable = residents.filter((r) => !r.locked && !r.nearby).sort(sortByEvictOrder);
  for (const item of farEvictable) {
    if (remaining <= MAX_RESIDENT_HIGH_DETAIL_NPCS) break;
    unloadHighDetailRig(item.inst);
    remaining--;
  }

  if (remaining > HARD_RESIDENT_HIGH_DETAIL_CAP) {
    const nearEvictable = residents.filter((r) => !r.locked && r.nearby).sort(sortByEvictOrder);
    for (const item of nearEvictable) {
      if (remaining <= HARD_RESIDENT_HIGH_DETAIL_CAP) break;
      unloadHighDetailRig(item.inst);
      remaining--;
    }
  }
}

function handleHighDetailLoadFailure(inst) {
  inst.vrmRetryCount = (inst.vrmRetryCount || 0) + 1;
  if (inst.vrmRetryCount <= MAX_HIGH_DETAIL_RETRIES) {
    inst.vrmRetryAfter = performance.now() + HIGH_DETAIL_RETRY_COOLDOWN_MS;
    inst.vrmPrefetched = false;
    mountFallbackProceduralBody(inst, { keepPending: true });
  } else {
    mountFallbackProceduralBody(inst, { keepPending: false });
  }
}

function loadHighDetailForInstance(inst) {
  if (!inst || !activeNpcInstances.has(inst) || !inst.vrmPending || inst.vrmLoading) {
    return Promise.resolve(false);
  }
  inst.vrmLoading = true;
  const token = ++inst.vrmLoadToken;

  const loaderPromise = isGlbAnimalSpec(inst.spec)
    ? loadGlbAnimalRig(inst.spec)
    : isGlbElderSpec(inst.spec)
      ? loadGlbElderRig(inst.spec)
      : loadVrmNpcRig(inst.spec, getActiveTheme());

  let timeoutId = 0;
  const timeoutPromise = new Promise((resolve) => {
    timeoutId = setTimeout(() => resolve('__timeout__'), HIGH_DETAIL_LOAD_TIMEOUT_MS);
  });

  const task = Promise.race([loaderPromise, timeoutPromise])
    .then((result) => {
      if (timeoutId) clearTimeout(timeoutId);
      const timedOut = result === '__timeout__';
      const loadedRig = timedOut ? null : result;
      inst.vrmLoading = false;
      inst.vrmLoadPromise = null;

      if (!activeNpcInstances.has(inst) || inst.vrmLoadToken !== token || inst.currentStyle !== 'vrm') {
        if (loadedRig?.kind === 'animal' || loadedRig?.kind === 'elder') {
          disposeGlbRig(loadedRig);
        } else if (loadedRig) {
          disposeVrmNpcRig(loadedRig);
        }
        return false;
      }

      if (!loadedRig) {
        handleHighDetailLoadFailure(inst);
        return false;
      }

      inst.vrmPending = false;
      inst.vrmRetryCount = 0;
      inst.vrmRetryAfter = 0;
      inst.pendingVisibleSince = 0;
      if (Array.isArray(inst.rigParts?.smokePuffs)) {
        for (const p of inst.rigParts.smokePuffs) {
          p.mat?.dispose?.();
        }
      }
      inst.bodyPivot.clear();
      inst.bodyPivot.add(loadedRig.scene);
      inst.rigParts = null;
      inst.fallbackBuilt = false;
      if (loadedRig.kind === 'animal' || loadedRig.kind === 'elder') {
        inst.glbRig = loadedRig;
      } else {
        inst.vrmRig = loadedRig;
      }
      inst.tagBaseY = loadedRig.tagY * inst.sy + 0.16;
      inst.lastUsedAt = performance.now();
      inst.bodyPivot.visible = true;
      inst.tagPlane.visible = true;

      if (state.gameStarted) {
        inst.revealProgress = 0;
        inst.bodyPivot.scale.set(inst.sx * 0.86, inst.sy * 0.86, inst.sz * 0.86);
      } else {
        inst.revealProgress = 1;
        inst.bodyPivot.scale.set(inst.sx, inst.sy, inst.sz);
      }
      return true;
    })
    .catch(() => {
      if (timeoutId) clearTimeout(timeoutId);
      inst.vrmLoading = false;
      inst.vrmLoadPromise = null;
      if (activeNpcInstances.has(inst) && inst.vrmLoadToken === token && inst.currentStyle === 'vrm') {
        handleHighDetailLoadFailure(inst);
      }
      return false;
    });

  inst.vrmLoadPromise = task;
  return task;
}

function schedulePumpHighDetailQueue() {
  if (pumpScheduled || highDetailQueue.size === 0) return;
  pumpScheduled = true;
  queueMicrotask(() => {
    pumpScheduled = false;
    pumpHighDetailQueue();
  });
}

function pumpHighDetailQueue() {
  const now = performance.now();
  const liveAnchor = getEffectiveEvictionAnchor();
  while (inflightHighDetailCount < MAX_CONCURRENT_HIGH_DETAIL_LOADS && highDetailQueue.size > 0) {
    const candidates = [];
    for (const [inst, entry] of highDetailQueue.entries()) {
      if (
        !activeNpcInstances.has(inst) ||
        !inst.vrmPending ||
        inst.vrmLoading ||
        inst.currentStyle !== 'vrm' ||
        (inst.vrmRetryAfter && now < inst.vrmRetryAfter)
      ) {
        highDetailQueue.delete(inst);
        resolveWaiters(entry.waiters, false);
        continue;
      }
      const liveDist =
        inst.roomId === 'world'
          ? Math.hypot(liveAnchor.x - inst.root.position.x, liveAnchor.z - inst.root.position.z)
          : inst.roomId === liveAnchor.roomId
            ? 0
            : HIGH_DETAIL_EVICT_RADIUS + 50;
      if (liveDist > HIGH_DETAIL_EVICT_RADIUS) {
        highDetailQueue.delete(inst);
        resolveWaiters(entry.waiters, false);
        continue;
      }
      candidates.push({ inst, entry, liveDist });
    }

    if (candidates.length === 0) break;

    candidates.sort((a, b) => {
      if (b.entry.priority !== a.entry.priority) return b.entry.priority - a.entry.priority;
      return a.liveDist - b.liveDist;
    });

    const picked = candidates[0];
    const { inst, entry, liveDist } = picked;

    if (entry.priority === 0 && inst.roomId === 'world') {
      if (liveDist > HIGH_DETAIL_LOAD_RADIUS + 20) {
        highDetailQueue.delete(inst);
        resolveWaiters(entry.waiters, false);
        continue;
      }
      if (state.player.sprinting && liveDist > HIGH_DETAIL_SPRINT_RADIUS) {
        highDetailQueue.delete(inst);
        if (!inst.vrmPrefetched) {
          inst.vrmPrefetched = true;
          scheduleAssetPrefetch(inst.spec);
        }
        resolveWaiters(entry.waiters, false);
        continue;
      }
    }

    highDetailQueue.delete(inst);
    inflightHighDetailCount++;
    loadHighDetailForInstance(inst)
      .then((ok) => {
        resolveWaiters(entry.waiters, ok);
      })
      .catch(() => {
        resolveWaiters(entry.waiters, false);
      })
      .finally(async () => {
        inflightHighDetailCount = Math.max(0, inflightHighDetailCount - 1);
        evictFarHighDetailNpcs({ force: true });
        await yieldOneFrame();
        schedulePumpHighDetailQueue();
      });
  }
}

export function resetNpcHighDetailQueueForLocation(x, z, roomId = 'world') {
  activePreloadAnchor = { x, z, roomId };
  for (const [inst, entry] of highDetailQueue.entries()) {
    const outOfRoom = inst.roomId !== roomId;
    const outOfRange =
      roomId === 'world' &&
      inst.roomId === 'world' &&
      Math.hypot(x - inst.root.position.x, z - inst.root.position.z) > HIGH_DETAIL_EVICT_RADIUS;
    if (outOfRoom || outOfRange) {
      highDetailQueue.delete(inst);
      resolveWaiters(entry.waiters, false);
    }
  }
  evictFarHighDetailNpcs({ force: true, px: x, pz: z });
}

function enqueueHighDetailNpc(inst, { priority = 0, anchorX = null, anchorZ = null } = {}) {
  if (!inst || !activeNpcInstances.has(inst) || inst.currentStyle !== 'vrm') {
    return Promise.resolve(false);
  }
  if (inst.vrmLoading && inst.vrmLoadPromise) {
    return inst.vrmLoadPromise;
  }
  if (!inst.vrmPending) {
    return Promise.resolve(Boolean(inst.vrmRig || inst.glbRig));
  }

  return new Promise((resolve) => {
    let entry = highDetailQueue.get(inst);
    if (!entry) {
      entry = {
        priority,
        anchorX,
        anchorZ,
        waiters: new Set(),
      };
      highDetailQueue.set(inst, entry);
    } else {
      if (priority > entry.priority) entry.priority = priority;
      if (anchorX !== null) entry.anchorX = anchorX;
      if (anchorZ !== null) entry.anchorZ = anchorZ;
    }
    entry.waiters.add(resolve);
    schedulePumpHighDetailQueue();
  });
}

/**
 * 預載指定座標／空間半徑內的高精細（VRM / GLB）NPC：
 * - 依距離由近到遠以高優先權排入載入佇列
 * - 內建 timeoutMs 上限，若逾時或離線則安全退回程式化造型，絕不卡死載入畫面
 */
export async function preloadNearbyNpcs(
  x,
  z,
  { radius = HIGH_DETAIL_LOAD_RADIUS, roomId = 'world', timeoutMs = 10000, onProgress } = {}
) {
  activePreloadAnchor = { x, z, roomId };
  const candidates = [];
  for (const inst of activeNpcInstances) {
    if (inst.currentStyle !== 'vrm' || !isHighDetailNpcEligible(inst.spec)) continue;
    if (inst.roomId !== roomId) continue;
    if (!inst.vrmPending && !inst.vrmLoading) continue;
    const dist =
      roomId === 'world' ? Math.hypot(x - inst.root.position.x, z - inst.root.position.z) : 0;
    if (roomId === 'world' && dist > radius) continue;
    candidates.push({ inst, dist });
  }

  candidates.sort((a, b) => a.dist - b.dist);
  const total = candidates.length;
  if (total === 0) {
    onProgress?.({ loaded: 0, total: 0 });
    return { total: 0, loaded: 0, timedOut: false };
  }

  for (const { inst } of candidates) {
    inst.vrmPrefetched = true;
    scheduleAssetPrefetch(inst.spec);
  }

  let loaded = 0;
  let timedOut = false;
  onProgress?.({ loaded: 0, total });

  const tasks = candidates.map(({ inst }) =>
    enqueueHighDetailNpc(inst, { priority: 1000, anchorX: x, anchorZ: z }).then(() => {
      loaded++;
      if (!timedOut) {
        onProgress?.({ loaded, total });
      }
    })
  );

  let timerId = 0;
  const timeoutPromise = new Promise((resolve) => {
    timerId = setTimeout(() => resolve('timeout'), Math.max(500, Number(timeoutMs) || 10000));
  });

  const outcome = await Promise.race([
    Promise.all(tasks).then(() => 'done'),
    timeoutPromise,
  ]);
  if (timerId) clearTimeout(timerId);

  if (outcome === 'timeout') {
    timedOut = true;
    // 超過起始等候門檻時立即放行進入遊戲，但保留背景下載與佇列，完成後無縫替換為高精細模型
    for (const { inst } of candidates) {
      const entry = highDetailQueue.get(inst);
      if (entry && entry.priority > 10) {
        entry.priority = 10;
        entry.anchorX = null;
        entry.anchorZ = null;
      }
    }
    schedulePumpHighDetailQueue();
  }

  return { total, loaded, timedOut };
}

export function buildNpcFromSpec({
  name = 'NPC 居民',
  archetype = 'human',
  gender = 'neutral',
  description = '',
  appearance = '',
  appearanceSeed = 0,
  hairStyle,
  outfitStyle,
  bodyScale = null,
  colors,
  accessories,
  animation = 'idle',
  x = 0,
  z = 0,
  yaw = 0,
  withCollision = true,
  parent = null,
} = {}) {
  const descText = String(description || (typeof appearance === 'string' ? appearance : '') || '').trim();
  const normArch = normalizeArchetype(archetype, descText);
  const normGender = normalizeGender(gender, descText);
  const normAnim = normalizeAnimation(animation, 'idle');

  const explicit = { animation: normAnim };
  if (hairStyle && hairStyle !== 'default') explicit.hairStyle = hairStyle;
  if (outfitStyle && outfitStyle !== 'default') explicit.outfitStyle = outfitStyle;
  if (bodyScale) explicit.bodyScale = bodyScale;
  if (colors && typeof colors === 'object' && Object.keys(colors).length > 0) {
    explicit.colors = colors;
  }
  if (Array.isArray(accessories)) {
    explicit.accessories = accessories;
  }

  const resolved = parseAppearanceDescription(descText, {
    archetype: normArch,
    gender: normGender,
    name,
    explicit,
    seedOffset: Number.isFinite(Number(appearanceSeed)) ? Number(appearanceSeed) : 0,
  });

  const spec = {
    name,
    archetype: resolved.archetype,
    gender: resolved.gender,
    hairStyle: resolved.hairStyle || 'default',
    outfitStyle: resolved.outfitStyle || 'default',
    colors: resolved.colors || {},
    accessories: resolved.accessories || [],
    animation: resolved.animation,
    description: descText,
    ...(resolved.coatSpecified !== undefined ? { coatSpecified: resolved.coatSpecified } : {}),
    ...(resolved.coatPattern ? { coatPattern: resolved.coatPattern } : {}),
  };

  const root = new THREE.Group();
  root.position.set(x, 0, z);
  root.rotation.y = yaw;
  (parent || scene).add(root);

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const initialStyle = getEffectiveNpcStyle();
  const deferHighDetail = initialStyle === 'vrm' && isHighDetailNpcEligible(spec);
  const rigParts = deferHighDetail ? null : buildBodyByStyle(initialStyle, spec, bodyPivot);
  const estMetrics = rigParts || estimateNpcMetrics(spec);

  const resolvedScale = bodyScale || resolved.bodyScale;
  const clampScale = (v) => Math.max(0.65, Math.min(1.35, Number(v) || 1));
  const sx = resolvedScale ? clampScale(resolvedScale.x) : 1;
  const sy = resolvedScale ? clampScale(resolvedScale.y) : 1;
  const sz = resolvedScale ? clampScale(resolvedScale.z) : 1;
  if (sx !== 1 || sy !== 1 || sz !== 1) {
    bodyPivot.scale.set(sx, sy, sz);
  }

  const tagMat = createNpcTag(name);
  const tagBaseY = estMetrics.tagY * sy + 0.16;
  const tagPlane = plane(2.25, 0.62, tagMat, 0, tagBaseY, 0, 0, 0, root);
  tagPlane.material.side = THREE.DoubleSide;
  tagPlane.renderOrder = 3;

  if (deferHighDetail) {
    bodyPivot.visible = false;
    tagPlane.visible = false;
  }

  const collisionRadius = estMetrics.collisionRadius * Math.max(sx, sz);
  const initialCollider = withCollision ? circC(x, z, collisionRadius) : null;
  const initialColliderWorld = withCollision ? getActiveCollisionWorld() : null;
  const initialParent = parent || scene;

  const instance = {
    ownerId: currentBuildingNpcDef?.id || null,
    spec,
    root,
    bodyPivot,
    tagPlane,
    tagMat,
    sx,
    sy,
    sz,
    tagBaseY,
    rigParts,
    currentStyle: initialStyle,
    vrmRig: null,
    glbRig: null,
    vrmPending: deferHighDetail,
    vrmLoading: false,
    vrmLoadToken: 0,
    vrmLoadPromise: null,
    vrmPrefetched: false,
    vrmRetryCount: 0,
    vrmRetryAfter: 0,
    pendingVisibleSince: 0,
    fallbackBuilt: false,
    revealProgress: 1,
    lastUsedAt: 0,
    initialParent,
    initialPos: { x, y: 0, z },
    initialYaw: yaw,
    withCollision,
    collisionRadius,
    initialCollider,
    initialColliderWorld,
    roomId: 'world',
    floorKey: null,
    relocated: false,
    updateFn: null,
  };
  activeNpcInstances.add(instance);

  let t = 0;
  let baseYaw = yaw;
  let isMoving = false;
  let poseManaged = false;
  const animKind = String(spec.animation || 'none').toLowerCase();

  function setPose(nx, nz, nextYaw) {
    if (instance.relocated) return;
    poseManaged = true;
    root.position.set(nx, 0, nz);
    if (Number.isFinite(nextYaw)) {
      baseYaw = nextYaw;
      root.rotation.y = nextYaw;
    }
  }

  function setLocation({
    parent: nextParent = scene,
    roomId = 'world',
    floorKey = null,
    x: nx = 0,
    y: ny = 0,
    z: nz = 0,
    yaw: nextYaw = 0,
    relocated = true,
  } = {}) {
    if (root.parent && root.parent !== nextParent) {
      root.parent.remove(root);
    }
    if (nextParent && root.parent !== nextParent) {
      nextParent.add(root);
    }
    root.position.set(nx, ny, nz);
    if (Number.isFinite(nextYaw)) {
      baseYaw = nextYaw;
      root.rotation.y = nextYaw;
    }
    isMoving = false;
    instance.roomId = roomId;
    instance.floorKey = floorKey;
    instance.relocated = relocated;
  }

  function restoreInitialLocation() {
    setLocation({
      parent: instance.initialParent || scene,
      roomId: 'world',
      floorKey: null,
      x: instance.initialPos.x,
      y: instance.initialPos.y,
      z: instance.initialPos.z,
      yaw: instance.initialYaw,
      relocated: false,
    });
  }

  function setMoving(moving) {
    isMoving = Boolean(moving);
  }

  function update(dt) {
    t += dt;
    const curX = root.position.x;
    const curZ = root.position.z;

    const inSameSpace =
      instance.roomId === state.currentRoom &&
      (state.currentRoom === 'world' || Math.abs(state.player.y - root.position.y) < 2.2);

    const distToPlayer = Math.hypot(state.player.x - curX, state.player.z - curZ);
    const celebratingHere = Boolean(state.celebrating && inSameSpace);

    if (inSameSpace && !isMoving) {
      const desiredYaw =
        !celebratingHere && distToPlayer <= 6.2
          ? Math.atan2(state.player.x - curX, state.player.z - curZ)
          : baseYaw;
      root.rotation.y = angleLerp(root.rotation.y, desiredYaw, Math.min(1, dt * 8));
    }

    if (instance.revealProgress < 1) {
      instance.revealProgress = Math.min(1, instance.revealProgress + dt / 0.18);
      const factor = 0.86 + 0.14 * instance.revealProgress;
      bodyPivot.scale.set(instance.sx * factor, instance.sy * factor, instance.sz * factor);
    }

    if (instance.vrmPending && inSameSpace) {
      if (instance.roomId !== 'world' || distToPlayer <= HIGH_DETAIL_PREFETCH_RADIUS) {
        if (!instance.vrmPrefetched) {
          instance.vrmPrefetched = true;
          scheduleAssetPrefetch(instance.spec);
        }
      }
      const mountRadius =
        instance.roomId === 'world' && state.player.sprinting
          ? HIGH_DETAIL_SPRINT_RADIUS
          : HIGH_DETAIL_LOAD_RADIUS;
      if (instance.roomId !== 'world' || distToPlayer <= mountRadius) {
        const nowMs = performance.now();
        if (
          !instance.vrmLoading &&
          !highDetailQueue.has(instance) &&
          (!instance.vrmRetryAfter || nowMs >= instance.vrmRetryAfter)
        ) {
          enqueueHighDetailNpc(instance, { priority: 0 });
        }
      }
      if (
        !instance.vrmRig &&
        !instance.glbRig &&
        !instance.fallbackBuilt &&
        state.gameStarted &&
        (instance.roomId !== 'world' || distToPlayer <= HIGH_DETAIL_LOAD_RADIUS)
      ) {
        const nowMs = performance.now();
        if (!instance.pendingVisibleSince) {
          instance.pendingVisibleSince = nowMs;
        } else if (nowMs - instance.pendingVisibleSince >= PENDING_PLACEHOLDER_DELAY_MS) {
          mountFallbackProceduralBody(instance, { keepPending: true });
        }
      } else if (!instance.vrmPending || !inSameSpace || (instance.roomId === 'world' && distToPlayer > HIGH_DETAIL_LOAD_RADIUS)) {
        instance.pendingVisibleSince = 0;
      }
    } else if (instance.pendingVisibleSince) {
      instance.pendingVisibleSince = 0;
    }

    if (inSameSpace && (instance.glbRig || instance.vrmRig) && distToPlayer <= HIGH_DETAIL_LOAD_RADIUS) {
      instance.lastUsedAt = performance.now();
    }

    if (instance.roomId === 'world') {
      evictFarHighDetailNpcs();
    }

    if (instance.glbRig) {
      bodyPivot.position.y = 0;
      if (instance.glbRig.kind === 'animal') {
        updateGlbAnimalRig(instance.glbRig, dt, {
          t,
          animKind: celebratingHere ? 'bounce' : animKind,
          distToPlayer,
          inSameSpace,
        });
      } else {
        updateGlbElderRig(instance.glbRig, dt, {
          isMoving,
          distToPlayer,
          inSameSpace,
        });
      }
      tagPlane.position.y = instance.tagBaseY + Math.sin(t * 2.0) * 0.04;
      tagPlane.rotation.y = Math.atan2(camera.position.x - curX, camera.position.z - curZ) - root.rotation.y;
      void poseManaged;
      return;
    }

    if (instance.vrmRig) {
      bodyPivot.position.y = 0;
      updateVrmNpcRig(instance.vrmRig, dt, {
        t,
        animKind: celebratingHere ? 'cheer' : animKind,
        isMoving,
        distToPlayer,
        inSameSpace,
      });
      tagPlane.position.y = instance.tagBaseY + Math.sin(t * 2.0) * 0.04;
      tagPlane.rotation.y = Math.atan2(camera.position.x - curX, camera.position.z - curZ) - root.rotation.y;
      void poseManaged;
      return;
    }

    if (!instance.rigParts) {
      void poseManaged;
      return;
    }

    const activeAnimKind = celebratingHere ? 'cheer' : animKind;
    const { headPivot, leftArmPivot, rightArmPivot, tailPivot, bikeRig, smokePuffs } =
      instance.rigParts;
    if (leftArmPivot) leftArmPivot.rotation.set(0, 0, 0);
    if (rightArmPivot) rightArmPivot.rotation.set(0, 0, 0);
    headPivot.rotation.set(0, 0, 0);
    bodyPivot.position.y = 0;

    if (bikeRig && (isMoving || activeAnimKind === 'ride')) {
      const spinSpeed = isMoving ? 5.8 : 0.8;
      bikeRig.frontWheelPivot.rotation.x += spinSpeed * dt;
      bikeRig.rearWheelPivot.rotation.x += spinSpeed * dt;
      bikeRig.pedalPivot.rotation.x += spinSpeed * 0.75 * dt;
      bodyPivot.position.y = Math.sin(t * 6.5) * 0.014;
    } else if (activeAnimKind === 'none') {
      // 靜止無動作（僅維持靠近時轉身面向玩家）
    } else if (activeAnimKind === 'wave') {
      // 向外上方與略朝前 (+Z) 揮動右手，與 NPC 臉部正面方向一致
      if (rightArmPivot) {
        rightArmPivot.rotation.z = 2.45 + Math.sin(t * 5.0) * 0.3;
        rightArmPivot.rotation.x = 0.25;
      }
      if (leftArmPivot) {
        leftArmPivot.rotation.x = Math.sin(t * 2.1) * 0.04;
      }
      bodyPivot.position.y = Math.sin(t * 2.2) * 0.015;
    } else if (activeAnimKind === 'cheer') {
      if (rightArmPivot) {
        rightArmPivot.rotation.z = 2.55 + Math.sin(t * 5.4) * 0.22;
        rightArmPivot.rotation.x = 0.2;
      }
      if (leftArmPivot) {
        leftArmPivot.rotation.z = -2.55 - Math.sin(t * 5.4) * 0.22;
        leftArmPivot.rotation.x = 0.2;
      }
      bodyPivot.position.y = Math.abs(Math.sin(t * 5.4)) * 0.05;
    } else if (activeAnimKind === 'nod') {
      headPivot.rotation.x = Math.sin(t * 3.0) * 0.14;
      if (leftArmPivot) leftArmPivot.rotation.x = Math.sin(t * 2.1) * 0.04;
    } else if (activeAnimKind === 'look') {
      headPivot.rotation.y = Math.sin(t * 1.45) * 0.42;
      bodyPivot.position.y = Math.sin(t * 2.0) * 0.014;
    } else if (activeAnimKind === 'bounce') {
      bodyPivot.position.y = Math.abs(Math.sin(t * 3.2)) * 0.09;
      if (leftArmPivot) leftArmPivot.rotation.z = -0.18 - Math.abs(Math.sin(t * 3.2)) * 0.2;
      if (rightArmPivot) rightArmPivot.rotation.z = 0.18 + Math.abs(Math.sin(t * 3.2)) * 0.2;
    } else {
      bodyPivot.position.y = Math.sin(t * 2.2) * 0.018;
      if (leftArmPivot) leftArmPivot.rotation.x = Math.sin(t * 2.1) * 0.045;
    }

    if (Array.isArray(smokePuffs) && smokePuffs.length > 0) {
      for (const p of smokePuffs) {
        const cyc = (t * 0.55 + p.phase) % 1;
        p.mesh.position.set(
          p.baseX + Math.sin(t * 2.5 + p.phase * 6.28) * 0.025,
          p.baseY + cyc * 0.28,
          p.baseZ + cyc * 0.04
        );
        p.mesh.scale.setScalar(0.6 + cyc * 1.3);
        p.mat.opacity = (1 - cyc) * 0.42;
      }
    }

    if (tailPivot && animKind !== 'none') {
      tailPivot.rotation.y = Math.sin(t * 4.2) * 0.25;
    }
    tagPlane.position.y = instance.tagBaseY + Math.sin(t * 2.0) * 0.04;
    tagPlane.rotation.y = Math.atan2(camera.position.x - curX, camera.position.z - curZ) - root.rotation.y;
    void poseManaged;
  }

  instance.updateFn = update;
  const rig = {
    group: root,
    update,
    setPose,
    setLocation,
    restoreInitialLocation,
    isRelocated: () => instance.relocated,
    setMoving,
    tagMat,
    _instance: instance,
  };
  if (instance.ownerId) {
    npcRigById.set(instance.ownerId, rig);
  }
  return rig;
}

export function updateIndoorNpcRigs(dt, roomId) {
  if (!roomId || roomId === 'world') return;
  for (const inst of activeNpcInstances) {
    if (inst.roomId === roomId && typeof inst.updateFn === 'function') {
      inst.updateFn(dt);
    }
  }
}

export function refreshAllNpcTheme(theme = getActiveTheme()) {
  for (const inst of activeNpcInstances) {
    const nextTex = createNpcTagTex(inst.spec.name, theme);
    const oldTex = inst.tagMat.map;
    inst.tagMat.map = nextTex;
    inst.tagMat.needsUpdate = true;
    oldTex?.dispose?.();
    if (inst.vrmRig) {
      syncVrmTheme(inst.vrmRig, theme);
    }
  }
}

export function setGlobalNpcStyle(style) {
  const target = VALID_NPC_STYLES.includes(style) ? style : 'storybook';
  for (const inst of activeNpcInstances) {
    if (inst.currentStyle === target) continue;
    cancelQueuedHighDetailLoad(inst);
    inst.vrmLoadToken++;
    inst.vrmLoading = false;
    inst.vrmLoadPromise = null;
    if (inst.vrmRig) {
      disposeVrmNpcRig(inst.vrmRig);
      inst.vrmRig = null;
    }
    if (inst.glbRig) {
      disposeGlbRig(inst.glbRig);
      inst.glbRig = null;
    }
    if (Array.isArray(inst.rigParts?.smokePuffs)) {
      for (const p of inst.rigParts.smokePuffs) {
        p.mat?.dispose?.();
      }
    }
    const deferHighDetail = target === 'vrm' && isHighDetailNpcEligible(inst.spec);
    inst.currentStyle = target;
    inst.fallbackBuilt = false;
    inst.vrmPrefetched = false;
    inst.vrmRetryCount = 0;
    inst.vrmRetryAfter = 0;
    inst.pendingVisibleSince = 0;
    inst.revealProgress = 1;
    inst.bodyPivot.scale.set(inst.sx, inst.sy, inst.sz);
    if (deferHighDetail) {
      inst.bodyPivot.clear();
      inst.bodyPivot.visible = false;
      inst.tagPlane.visible = false;
      inst.rigParts = null;
      inst.vrmPending = true;
      inst.tagBaseY = estimateNpcMetrics(inst.spec).tagY * inst.sy + 0.16;
    } else {
      inst.rigParts = buildBodyByStyle(target, inst.spec, inst.bodyPivot);
      inst.bodyPivot.visible = true;
      inst.tagPlane.visible = true;
      inst.vrmPending = false;
      inst.tagBaseY = inst.rigParts.tagY * inst.sy + 0.16;
    }
  }
}

export function getNpcLoadStatus() {
  let loadedVrm = 0;
  let loadedGlb = 0;
  let tempFallback = 0;
  let permanentFallback = 0;
  let pending = 0;
  let loading = 0;
  for (const inst of activeNpcInstances) {
    if (inst.vrmRig) loadedVrm++;
    else if (inst.glbRig) loadedGlb++;
    else if (inst.fallbackBuilt && inst.vrmPending) tempFallback++;
    else if (inst.fallbackBuilt) permanentFallback++;
    if (inst.vrmPending) pending++;
    if (inst.vrmLoading) loading++;
  }
  return {
    total: activeNpcInstances.size,
    loadedVrm,
    loadedGlb,
    tempFallback,
    permanentFallback,
    pending,
    loading,
    queued: highDetailQueue.size,
    inflightLoads: inflightHighDetailCount,
    inflightPrefetches: inflightPrefetchCount,
    compactDevice: COMPACT_DEVICE,
  };
}

export function disposeNpcRig(rig) {
  if (!rig) return;
  if (rig._instance) {
    cancelQueuedHighDetailLoad(rig._instance);
    rig._instance.vrmLoadToken++;
    rig._instance.vrmLoading = false;
    rig._instance.vrmLoadPromise = null;
    rig._instance.vrmPending = false;
    if (rig._instance.vrmRig) {
      disposeVrmNpcRig(rig._instance.vrmRig);
      rig._instance.vrmRig = null;
    }
    if (rig._instance.glbRig) {
      disposeGlbRig(rig._instance.glbRig);
      rig._instance.glbRig = null;
    }
  }
  if (rig._instance?.ownerId && npcRigById.get(rig._instance.ownerId) === rig) {
    npcRigById.delete(rig._instance.ownerId);
  }
  if (rig._instance) {
    activeNpcInstances.delete(rig._instance);
  }
  if (rig.group?.parent) {
    rig.group.parent.remove(rig.group);
  }
  if (rig.tagMat?.map) {
    rig.tagMat.map.dispose();
  }
  if (rig.tagMat) {
    rig.tagMat.dispose();
  }
}

function executeOptionAction(actionStr, helpers) {
  const act = String(actionStr || '').trim();
  if (!act) return false;

  if (act.toLowerCase() === 'close') {
    helpers.closeDialog?.();
    return true;
  }

  if (act.toLowerCase() === 'victory' || act.toLowerCase() === 'celebrate') {
    helpers.closeDialog?.();
    helpers.openVictory?.();
    return true;
  }

  if (act.startsWith('teleport:')) {
    const parts = act.slice('teleport:'.length).split(',').map((n) => Number(n.trim()));
    if (parts.length >= 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
      helpers.closeDialog?.();
      helpers.teleport?.(parts[0], parts[1], {
        transitionLabel: `NPC 帶路傳送 ➔ (${parts[0]}, ${parts[1]})`,
      });
      return true;
    }
  }

  if (act.startsWith('mrt:')) {
    const stId = act.slice('mrt:'.length).trim();
    const st = getMrtStationById(stId);
    if (st) {
      helpers.closeDialog?.();
      helpers.teleport?.(st.spawn[0], st.spawn[1], {
        transitionLabel: `NPC 帶路 ➔ 台北捷運 ${st.name}`,
      });
      return true;
    }
  }

  if (act.startsWith('enter:')) {
    const rest = act.slice('enter:'.length).trim();
    const [roomId, rawFloor] = rest.split('@');
    const targetFloor = rawFloor ? (rawFloor.toUpperCase() === 'RF' ? 'RF' : Number(rawFloor)) : 1;
    helpers.closeDialog?.();
    helpers.enterRoom?.(roomId.trim(), { targetFloor });
    return true;
  }

  if (act.startsWith('quest:')) {
    const parts = act.slice('quest:'.length).split(':').map((s) => s.trim());
    const cmd = (parts[0] || '').toLowerCase();
    const questId = parts[1];
    if (cmd === 'accept' && questId) {
      helpers.quests?.acceptQuest?.(questId);
    } else if (cmd === 'complete' && questId) {
      helpers.quests?.completeQuest?.(questId);
    } else if (cmd === 'progress' && questId && parts[2]) {
      helpers.quests?.progressQuestObjective?.(questId, parts[2]);
    }
    return false;
  }

  return false;
}

export function createNpcDialogHandler({
  name = 'NPC',
  greeting = '你好！請問想聊些什麼？',
  options = [],
  steps = null,
  start = null,
  nodes = null,
} = {}) {
  const nodeMap = nodes && typeof nodes === 'object' ? nodes : null;
  const rootKey = start && nodeMap?.[start] ? start : nodeMap ? Object.keys(nodeMap)[0] : null;
  const fallbackNode = {
    title: name,
    text: greeting,
    steps: Array.isArray(steps) ? steps : [],
    options: Array.isArray(options) ? options : [],
  };

  const renderNode = (nodeInput, helpers, stepIndex = 0, stack = [], isInitialOpen = false) => {
    const srcId = helpers.object?.id || null;
    const resolved =
      typeof nodeInput === 'string'
        ? nodeMap?.[nodeInput] || fallbackNode
        : nodeInput || fallbackNode;
    const nodeKey = typeof nodeInput === 'string' ? nodeInput : null;

    const title = resolved.title || name;
    const stepList = Array.isArray(resolved.steps) ? resolved.steps.filter(Boolean) : [];
    const hasSteps = stepList.length > 0;
    const safeIdx = hasSteps ? Math.min(Math.max(0, stepIndex), stepList.length - 1) : 0;
    const isNodeFinalStep = !hasSteps || safeIdx >= stepList.length - 1;
    const text = hasSteps
      ? stepList[safeIdx]
      : resolved.text ?? resolved.greeting ?? greeting;

    const validOpts = Array.isArray(resolved.options)
      ? resolved.options.filter((opt) => opt && typeof opt.label === 'string' && opt.label.trim().length > 0)
      : [];

    let choices;
    if (hasSteps && safeIdx < stepList.length - 1) {
      choices = [
        {
          label: `繼續 (${safeIdx + 1}/${stepList.length})`,
          badge: '下一頁',
          badgeColor: '#2f6f4f',
          onSelect: (h) => renderNode(nodeInput, h, safeIdx + 1, stack, false),
        },
      ];
    } else {
      const nextStack = [...stack, { node: nodeInput, step: safeIdx }];
      choices = validOpts.map((opt) => ({
        label: opt.label,
        sub: opt.sub || '',
        badge: opt.badge || '',
        badgeColor: opt.badgeColor || '#1f3c8f',
        onSelect: (h) => {
          if (typeof opt.onSelect === 'function') {
            opt.onSelect(h, () => openRoot(h, { isInitialOpen: false }));
            return;
          }
          if (opt.next && typeof opt.next === 'string' && nodeMap?.[opt.next]) {
            if (opt.action && String(opt.action).toLowerCase() !== 'close') {
              if (executeOptionAction(opt.action, h)) return;
            }
            renderNode(opt.next, h, 0, nextStack, false);
            return;
          }
          if (opt.next && typeof opt.next === 'object') {
            if (opt.action && String(opt.action).toLowerCase() !== 'close') {
              if (executeOptionAction(opt.action, h)) return;
            }
            renderNode(opt.next, h, 0, nextStack, false);
            return;
          }
          if (opt.action) {
            const handled = executeOptionAction(opt.action, h);
            if (handled) return;
            if (String(opt.action).startsWith('quest:') && !opt.next && !opt.reply) {
              h.closeDialog?.();
              return;
            }
          }

          const replyChoices = [];
          const prevEntry = nextStack[nextStack.length - 1];
          if (prevEntry) {
            replyChoices.push({
              label: nodeKey === rootKey ? '詢問其他事情' : '返回上一段對話',
              badge: '返回',
              badgeColor: '#2f6f4f',
              onSelect: (innerH) => renderNode(prevEntry.node, innerH, prevEntry.step, stack, false),
            });
          }
          if (nodeKey !== rootKey) {
            replyChoices.push({
              label: '回到對話開頭',
              onSelect: (innerH) => openRoot(innerH, { isInitialOpen: false }),
            });
          }
          replyChoices.push({
            label: '結束對話',
            onSelect: (innerH) => innerH.closeDialog(),
          });

          const updater = h.updateDialog || h.openDialog;
          updater({
            title: `${name}｜${opt.label}`,
            text: opt.reply || '謝謝你的詢問！',
            sourceObjectId: srcId,
            choices: replyChoices,
          });
        },
      }));
    }

    const dialogFn = isInitialOpen ? helpers.openDialog : helpers.updateDialog || helpers.openDialog;
    dialogFn({
      title,
      text,
      choices,
      autoOpenUrl: false,
      sourceObjectId: srcId,
      dialogNodeId: nodeKey && isNodeFinalStep ? nodeKey : null,
    });
  };

  const openRoot = (helpers, { isInitialOpen = true } = {}) => {
    const firstNode = rootKey ? rootKey : fallbackNode;
    renderNode(firstNode, helpers, 0, [], isInitialOpen);
  };

  return openRoot;
}
