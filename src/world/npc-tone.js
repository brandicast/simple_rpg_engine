/**
 * NPC 暖色膚質與明度正規化工具：
 * - 確保所有人類 NPC（VRM / GLB / storybook / blocky）無黑色或過深膚色
 * - 提亮過度陰暗的髮色與衣物，統一為溫暖明亮的動漫色調
 */
import * as THREE from 'three';

export const WARM_FAIR_SKIN_PALETTE = ['#fce5cf', '#fae0c8', '#f8d9be'];

const tmpColor = new THREE.Color();
const tmpTarget = new THREE.Color();
const tmpRgb = { r: 0, g: 0, b: 0 };
const targetRgb = { r: 0, g: 0, b: 0 };

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function safeSetColor(colorObj, hex, fallbackHex) {
  try {
    colorObj.set(hex || fallbackHex);
  } catch {
    colorObj.set(fallbackHex);
  }
}

export function pickWarmSkinHex(seed = 0.5) {
  const s = Number.isFinite(Number(seed)) ? Math.abs(Number(seed)) : 0.5;
  const idx = Math.floor(s * WARM_FAIR_SKIN_PALETTE.length) % WARM_FAIR_SKIN_PALETTE.length;
  return WARM_FAIR_SKIN_PALETTE[idx];
}

export function normalizeWarmSkinHex(hex, fallbackHex = '#fae0c8') {
  safeSetColor(tmpColor, hex, fallbackHex);
  tmpColor.getRGB(tmpRgb, THREE.SRGBColorSpace);

  const r = tmpRgb.r;
  const g = tmpRgb.g;
  const b = tmpRgb.b;
  const luma = 0.299 * r + 0.587 * g + 0.114 * b;

  safeSetColor(tmpTarget, fallbackHex, '#fae0c8');
  tmpTarget.getRGB(targetRgb, THREE.SRGBColorSpace);

  const needsFix = luma < 0.78 || r < g || r - b > 0.34;
  let nr = r;
  let ng = g;
  let nb = b;

  if (needsFix) {
    // 愈暗或愈偏離暖桃膚色，愈強混合向目標暖明亮膚色
    const darkFactor = clamp01((0.82 - luma) / 0.55);
    const toneFactor = r < g || r - b > 0.34 ? 0.65 : 0.0;
    const blend = Math.max(0.45, darkFactor, toneFactor);
    nr = r + (targetRgb.r - r) * blend;
    ng = g + (targetRgb.g - g) * blend;
    nb = b + (targetRgb.b - b) * blend;
  }

  let nextLuma = 0.299 * nr + 0.587 * ng + 0.114 * nb;
  if (nextLuma < 0.80) {
    // 若仍低於明亮門檻，再向暖白蜜桃色提亮確保 sRGB luma >= 0.80
    const remain = clamp01((0.82 - nextLuma) / Math.max(0.05, 0.89 - nextLuma));
    nr = nr + (targetRgb.r - nr) * remain;
    ng = ng + (targetRgb.g - ng) * remain;
    nb = nb + (targetRgb.b - nb) * remain;
    nextLuma = 0.299 * nr + 0.587 * ng + 0.114 * nb;
    if (nextLuma < 0.80 && nextLuma > 1e-4) {
      const boost = 0.81 / nextLuma;
      nr = clamp01(nr * boost);
      ng = clamp01(ng * boost);
      nb = clamp01(nb * boost);
    }
  }

  // 維持暖桃比例避免偏灰青
  if (nr < ng) nr = ng;
  if (ng < nb) ng = nb;

  tmpColor.setRGB(clamp01(nr), clamp01(ng), clamp01(nb), THREE.SRGBColorSpace);
  return `#${tmpColor.getHexString()}`;
}

export function liftWarmColorHex(hex, { minLuma = 0.26, warmMix = 0.12 } = {}) {
  safeSetColor(tmpColor, hex, '#808080');
  tmpColor.getRGB(tmpRgb, THREE.SRGBColorSpace);

  let r = tmpRgb.r;
  let g = tmpRgb.g;
  let b = tmpRgb.b;
  const luma = 0.299 * r + 0.587 * g + 0.114 * b;

  if (luma < minLuma) {
    if (luma < 0.03) {
      // 接近純黑時改給帶暖灰底的提亮色，保留可視層次
      const base = minLuma;
      r = clamp01(base * 1.04);
      g = clamp01(base * 0.99);
      b = clamp01(base * 0.94);
    } else {
      const ratio = minLuma / luma;
      const maxCh = Math.max(r, g, b);
      if (maxCh * ratio <= 1.0) {
        r *= ratio;
        g *= ratio;
        b *= ratio;
      } else {
        const t = clamp01((minLuma - luma) / Math.max(0.05, 0.92 - luma));
        r += (0.94 - r) * t;
        g += (0.92 - g) * t;
        b += (0.89 - b) * t;
      }
    }
  }

  if (warmMix > 0) {
    const wr = 1.0;
    const wg = 240 / 255;
    const wb = 220 / 255;
    const m = clamp01(warmMix);
    r = r + (wr - r) * m;
    g = g + (wg - g) * m;
    b = b + (wb - b) * m;
  }

  tmpColor.setRGB(clamp01(r), clamp01(g), clamp01(b), THREE.SRGBColorSpace);
  return `#${tmpColor.getHexString()}`;
}

export function createWarmSkinLiftedTexture(
  baseTex,
  cacheKey,
  {
    maxSize = 512,
    cacheMap = null,
    sharedSet = null,
    targetHex = '#fae0c8',
    minSkinLuma = 0.78,
  } = {}
) {
  if (!baseTex || !baseTex.isTexture || !baseTex.image) return baseTex;
  if (cacheMap?.has(cacheKey)) {
    return cacheMap.get(cacheKey);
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
  let skinSum = 0;
  let skinCount = 0;

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] <= 24) continue;
    const r = data[i] / 255;
    const g = data[i + 1] / 255;
    const b = data[i + 2] / 255;
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    if (luma > 0.13 && r >= g * 0.9 && g >= b * 0.82 && r - b < 0.48) {
      skinSum += luma;
      skinCount++;
    }
  }

  const avgSkinLuma = skinCount > 0 ? skinSum / skinCount : 1;
  const needsLift = skinCount > 0 && avgSkinLuma < minSkinLuma;

  safeSetColor(tmpTarget, targetHex, '#fae0c8');
  tmpTarget.getRGB(targetRgb, THREE.SRGBColorSpace);
  const tr = targetRgb.r * 255;
  const tg = targetRgb.g * 255;
  const tb = targetRgb.b * 255;
  const normBase = Math.max(0.18, avgSkinLuma);

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] <= 8) continue;
    let pr = data[i];
    let pg = data[i + 1];
    let pb = data[i + 2];
    const r = pr / 255;
    const g = pg / 255;
    const b = pb / 255;
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);

    // 保留黑色／深色瞳孔、眉毛、睫毛與描線筆觸不被洗白
    const isDarkDetail = luma <= 0.14 || (luma < 0.22 && chroma < 0.12);
    if (isDarkDetail) continue;

    if (needsLift && r >= g * 0.88 && g >= b * 0.8 && r - b < 0.5) {
      const ratio = Math.max(0.76, Math.min(1.16, luma / normBase));
      const lr = Math.min(255, tr * ratio);
      const lg = Math.min(255, tg * ratio);
      const lb = Math.min(255, tb * ratio);
      // 保留適度原生臉紅／鼻影層次，同時徹底將偏暗膚色拉升為溫暖明亮膚色
      const skinBlend = clamp01((minSkinLuma - avgSkinLuma) / 0.45 + 0.55);
      pr = pr + (lr - pr) * skinBlend;
      pg = pg + (lg - pg) * skinBlend;
      pb = pb + (lb - pb) * skinBlend;
    }

    // 全臉一致的柔和暖陽調（6% 向 #fff5e8）
    if (luma > 0.2) {
      pr = pr + (255 - pr) * 0.06;
      pg = pg + (245 - pg) * 0.06;
      pb = pb + (232 - pb) * 0.06;
    }

    data[i] = Math.min(255, Math.max(0, Math.round(pr)));
    data[i + 1] = Math.min(255, Math.max(0, Math.round(pg)));
    data[i + 2] = Math.min(255, Math.max(0, Math.round(pb)));
  }

  ctx.putImageData(imgData, 0, 0);

  const lifted = new THREE.CanvasTexture(canvas);
  lifted.colorSpace = baseTex.colorSpace || THREE.SRGBColorSpace;
  lifted.flipY = baseTex.flipY;
  lifted.wrapS = baseTex.wrapS;
  lifted.wrapT = baseTex.wrapT;
  lifted.repeat.copy(baseTex.repeat);
  lifted.offset.copy(baseTex.offset);
  lifted.needsUpdate = true;

  cacheMap?.set(cacheKey, lifted);
  sharedSet?.add(lifted);
  return lifted;
}
