/**
 * 吉卜力四階色塊主題（ghibli-4tone）：
 * 採用 MIT 開源 craftzdog/ghibli-style-shader（Lighting Boy Studio 風格）的
 * colorMap[4] 色相偏移四階色盤 + [0.6, 0.35, 0.001] 亮度門檻 + 無粗黑描邊設計
 */
import * as THREE from 'three';
import { GhibliShader } from '../vendor/ghibli-open-source/GhibliShader.js';

const tmpHsl = { h: 0, s: 0, l: 0 };
const warmSunTint = new THREE.Color('#fff4d4');
const coolTealShadow = new THREE.Color('#234549');
const deepIndigoShadow = new THREE.Color('#1e363f');

// CraftzDog GhibliShader 參考色盤（Scene.jsx 經典樹冠藍綠調色與亮度閥值）
export const CRAFTZDOG_THRESHOLDS = [0.6, 0.35, 0.001];
const CRAFTZ_PALETTE_A = ['#427062', '#33594e', '#234549', '#1e363f'].map((h) => new THREE.Color(h));
const CRAFTZ_PALETTE_B = ['#4a8d7e', '#377f6a', '#184f52', '#143b36'].map((h) => new THREE.Color(h));

void GhibliShader;

/**
 * 依單一基底色推算 CraftzDog 格式的 4 階色相偏移色票陣列：
 * [0] 受光高光（暖偏提亮）, [1] 受光主體, [2] 冷青次陰影, [3] 深靛青背光
 */
const tmpSrcColor = new THREE.Color();

export function buildCraftzColorMap4(baseColor, out4 = null) {
  const validOut =
    Array.isArray(out4) &&
    out4.length === 4 &&
    out4.every((c) => c && c.isColor && typeof c.copy === 'function');
  const target = validOut
    ? out4
    : [new THREE.Color(), new THREE.Color(), new THREE.Color(), new THREE.Color()];

  if (baseColor?.isColor) {
    tmpSrcColor.copy(baseColor);
  } else {
    tmpSrcColor.set(baseColor ?? '#ffffff');
  }

  target[0].copy(tmpSrcColor);
  target[0].getHSL(tmpHsl);
  const { h, s, l } = tmpHsl;

  if (s >= 0.14 && h >= 0.20 && h <= 0.46) {
    // 草木／綠葉：融合 CraftzDog 經典藍綠四階色盤，依原本草地／樹冠明暗保留層次
    const srcPal = l >= 0.42 ? CRAFTZ_PALETTE_B : CRAFTZ_PALETTE_A;
    const lift = l >= 0.48 ? 0.26 : l <= 0.28 ? -0.14 : 0.06;
    for (let i = 0; i < 4; i++) {
      target[i].copy(srcPal[i]);
      if (lift > 0) target[i].lerp(tmpSrcColor, lift);
      else if (lift < 0) target[i].multiplyScalar(1 + lift);
    }
    return target;
  }

  // 高光 [0]：色相略靠暖黃、提高明度
  const hWarm = (h + (h > 0.15 && h < 0.62 ? -0.02 : 0.015) + 1) % 1;
  target[0].setHSL(hWarm, Math.min(0.88, s * 1.06), Math.min(0.92, l * 1.12 + 0.06));
  target[0].lerp(warmSunTint, 0.12);

  // 主體 [1]：溫潤飽滿主色
  target[1].setHSL(h, Math.min(0.85, s * 1.02), Math.min(0.86, l * 1.02 + 0.01));

  // 中間陰影 [2]：下壓明度並往冷青藍 #234549 偏移
  target[2].setHSL(h, Math.min(0.8, s * 0.92), Math.max(0.12, l * 0.78));
  target[2].lerp(coolTealShadow, 0.26);

  // 最深背光 [3]：下壓明度並往深靛青 #1e363f 偏移
  target[3].setHSL(h, Math.min(0.75, s * 0.85), Math.max(0.08, l * 0.62));
  target[3].lerp(deepIndigoShadow, 0.38);

  return target;
}

export const ghibli4ToneTheme = {
  id: 'ghibli-4tone',
  name: '吉卜力四階色塊（CraftzDog）',
  outlineVisible: false,
  outlineColor: '#234549',
  npcStyleDefault: 'storybook',
  postprocessDefault: false,
  rampMode: 'ghibli',
  postprocess: {
    mode: 'watercolor',
    bloomStrength: 0.12,
    bloomThreshold: 0.92,
    kuwaharaStrength: 0.0,
    paperStrength: 0.0,
  },
  toonShader: {
    ghibliBlend: 0.0,
    oilBandBlend: 0.0,
    craftzMode: 1.0,
    craftzThresholds: [...CRAFTZDOG_THRESHOLDS],
    shadowTint: '#234549',
    highlightTint: '#fff4d4',
    brushStrength: 0.0,
  },
  colorTransform(baseColor, outColor) {
    const tmp = buildCraftzColorMap4(baseColor);
    outColor.copy(tmp[1]);
  },
  atmosphere: {
    keyframeSet: 'ghibli',
    clearFogNear: 150,
    clearFogFar: 1120,
    cumulusEnabled: true,
    cloudFloor: 36,
  },
  npcTag: {
    style: 'ghibli',
    bg: '#e5efe9',
    stripe: '#377f6a',
    border: '#1e363f',
    text: '#16292e',
    fontFamily: '"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
    icon: '🍃',
  },
};
