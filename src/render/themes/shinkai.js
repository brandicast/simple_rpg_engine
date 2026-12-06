/**
 * 新海誠晴空動畫主題（shinkai）：
 * 鈷藍晴空漸層、逆光高聳積雲與飛機雲、環境無描邊＋角色細緻動漫線條、
 * 冷藍陰影／暖金受光高光、遠景空氣透視霧化與微光澤柏油街道
 */
import * as THREE from 'three';

const tmpHsl = { h: 0, s: 0, l: 0 };
const cleanIvory = new THREE.Color('#f8f6f0');
const coolSlateBlue = new THREE.Color('#384866');
const sunlitGold = new THREE.Color('#fff4d8');

export const shinkaiTheme = {
  id: 'shinkai',
  name: '新海誠晴空動畫',
  outlineVisible: false,
  envOutlineVisible: false,
  charOutlineVisible: true,
  charOutlineColor: '#1d2438',
  outlineColor: '#2a3a5c',
  npcStyleDefault: 'vrm',
  postprocessDefault: true,
  rampMode: 'shinkai',
  postprocess: {
    mode: 'shinkai',
    bloomStrength: 0.24,
    bloomRadius: 0.72,
    bloomThreshold: 0.84,
    kuwaharaStrength: 0.0,
    paperStrength: 0.0,
    warmTint: [1.05, 1.01, 0.94],
    shadowLiftTint: [0.90, 0.97, 1.12],
    shadowLiftAdd: [0.012, 0.022, 0.045],
    contrastMix: 0.14,
    saturation: 1.14,
    vignetteStrength: 0.09,
    godRaysStrength: 0.22,
    lensFlareStrength: 0.34,
    chromaticStrength: 0.0018,
  },
  toonShader: {
    ghibliBlend: 1.0,
    oilBandBlend: 0.0,
    craftzMode: 0.0,
    shinkaiFactor: 1.0,
    shadowTint: '#5078cc',
    shadowTintStrength: 0.58,
    highlightTint: '#fff5d8',
    highlightBoost: 0.34,
    shadowLift: 0.045,
    animeRimStrength: 0.34,
    animeRimColor: '#fff6de',
    specularStrength: 0.24,
    specularCutoff: 0.88,
    cloudShadowStrength: 0.14,
    cloudShadowScale: 0.008,
    grassShimmerStrength: 0.28,
    brushStrength: 0.0,
    aerialStrength: 0.32,
  },
  colorTransform(baseColor, outColor) {
    outColor.copy(baseColor);
    outColor.getHSL(tmpHsl);
    let { h, s, l } = tmpHsl;

    if (s < 0.05 && l > 0.96) {
      // 貼圖乘色用純白保持原色清澈
      return;
    }

    if (s >= 0.14 && h >= 0.20 && h <= 0.46) {
      // 草木：日照通透翠綠
      h = Math.max(0.22, Math.min(0.39, h + 0.01));
      s = Math.min(0.84, s * 1.14);
      l = Math.min(0.82, l + 0.03);
      outColor.setHSL(h, s, l);
    } else if (s >= 0.14 && h >= 0.48 && h <= 0.70) {
      // 天藍／玻璃／水系：保持晶透清澈高彩度
      s = Math.min(0.90, s * 1.10);
      l = Math.min(0.86, l + 0.04);
      outColor.setHSL(h, s, l);
    } else if (s < 0.14 && l > 0.45) {
      // 中性淺色牆面：去灰黃、轉乾淨暖白／象牙白
      outColor.lerp(cleanIvory, 0.26);
    } else if (l < 0.34) {
      // 柏油與深色鋼構：轉向清透藍灰，避免混濁泥黑
      outColor.lerp(coolSlateBlue, 0.22);
    } else {
      // 其他招牌與暖色飾條：提亮並保有一點陽光金調
      s = Math.min(0.88, s * 1.06);
      l = Math.min(0.88, l + 0.02);
      outColor.setHSL(h, s, l);
      outColor.lerp(sunlitGold, 0.05);
    }
  },
  atmosphere: {
    keyframeSet: 'shinkai',
    skyStyle: 'shinkai',
    clearFogNear: 110,
    clearFogFar: 740,
    sunGlowStrength: 0.85,
    horizonGlowStrength: 0.65,
    cumulusEnabled: true,
    cloudStyle: 'dramatic',
    cloudFloor: 48,
    windMotesEnabled: true,
  },
  npcTag: {
    style: 'shinkai',
    bg: '#f2f7ff',
    stripe: '#2d82e6',
    border: '#24416b',
    text: '#162742',
    fontFamily: '"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
    icon: '✦',
  },
};
