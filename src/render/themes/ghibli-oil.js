/**
 * 吉卜力油畫厚塗主題（ghibli-oil）：
 * 結合 MIT 開源 GhibliShader 的 4 階亮度閾值調色概念與 GPU 4 象限 Kuwahara 油畫筆觸後處理
 */
import * as THREE from 'three';
import { GhibliShader } from '../vendor/ghibli-open-source/GhibliShader.js';

const tmpHsl = { h: 0, s: 0, l: 0 };
const warmOchre = new THREE.Color('#f4e2bc');
const deepUmber = new THREE.Color('#35261a');
const sunlitWash = new THREE.Color('#ffecc2');

const rawThresholds = GhibliShader?.uniforms?.brightnessThresholds?.value || [0.9, 0.45, 0.001];

export const ghibliOilTheme = {
  id: 'ghibli-oil',
  name: '吉卜力油畫厚塗（開源著色器）',
  outlineColor: '#3a2b1e',
  npcStyleDefault: 'storybook',
  postprocessDefault: true,
  rampMode: 'ghibli-oil',
  postprocess: {
    mode: 'kuwahara-oil',
    bloomStrength: 0.16,
    bloomThreshold: 0.88,
    kuwaharaStrength: 0.72,
    paperStrength: 0.022,
  },
  toonShader: {
    ghibliBlend: 1.0,
    oilBandBlend: 1.0,
    thresholds: [...rawThresholds],
    shadowTint: '#486796',
    highlightTint: '#ffe8b8',
    brushStrength: 0.085,
  },
  colorTransform(baseColor, outColor) {
    outColor.copy(baseColor);
    outColor.getHSL(tmpHsl);
    let { h, s, l } = tmpHsl;

    if (s >= 0.14 && h >= 0.20 && h <= 0.45) {
      // 草地與林蔭：濃郁溫潤的吉卜力油畫厚塗森林綠
      h = Math.max(0.14, h - 0.02);
      s = Math.min(0.84, s * 1.15);
      l = Math.max(0.24, Math.min(0.80, l * 0.98 + 0.01));
      outColor.setHSL(h, s, l);
    } else if (s >= 0.14 && h >= 0.48 && h <= 0.70) {
      // 水系與藍色建材：厚實水粉色調
      h = Math.max(0.46, h - 0.01);
      s = Math.min(0.82, s * 0.94);
      l = Math.min(0.84, l + 0.02);
      outColor.setHSL(h, s, l);
    } else if (s < 0.14 && l > 0.45) {
      // 中性淺色立面：帶有亞麻畫布暖米色底韻
      outColor.lerp(warmOchre, 0.16);
    } else if (l < 0.28) {
      // 深色邊構與柏油：呈現赭褐油畫暗部而非灰黑
      outColor.lerp(deepUmber, 0.20);
    } else {
      // 其他暖色屋瓦與招牌：維持高彩度油畫厚重質感
      s = Math.min(0.85, s * 1.04);
      outColor.setHSL(h, s, l);
      outColor.lerp(sunlitWash, 0.07);
    }
  },
  atmosphere: {
    keyframeSet: 'ghibli-oil',
    clearFogNear: 120,
    clearFogFar: 940,
    cumulusEnabled: true,
    cloudFloor: 48,
  },
  npcTag: {
    style: 'ghibli',
    bg: '#e7d9bc',
    stripe: '#b8763c',
    border: '#4a3525',
    text: '#2b1d12',
    fontFamily: '"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
    icon: '✿',
  },
};
