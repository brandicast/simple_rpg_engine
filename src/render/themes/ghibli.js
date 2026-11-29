/**
 * 吉卜力手繪水彩主題（ghibli）：柔和多階水彩漸層、暖棕墨線、夏空草綠與粉彩調和濾鏡
 */
import * as THREE from 'three';

const tmpHsl = { h: 0, s: 0, l: 0 };
const warmCream = new THREE.Color('#f7edd8');
const warmSepia = new THREE.Color('#3d3530');
const warmWash = new THREE.Color('#fff5df');

export const ghibliTheme = {
  id: 'ghibli',
  name: '吉卜力手繪水彩',
  outlineColor: '#4a382b',
  npcStyleDefault: 'storybook',
  postprocessDefault: true,
  rampMode: 'ghibli',
  postprocess: {
    mode: 'watercolor',
    bloomStrength: 0.2,
    bloomThreshold: 0.87,
    kuwaharaStrength: 0.0,
    paperStrength: 0.015,
  },
  toonShader: {
    ghibliBlend: 1.0,
    oilBandBlend: 0.0,
    shadowTint: '#627aa8',
    highlightTint: '#fff2cf',
    brushStrength: 0.045,
  },
  colorTransform(baseColor, outColor) {
    outColor.copy(baseColor);
    outColor.getHSL(tmpHsl);
    let { h, s, l } = tmpHsl;

    if (s >= 0.14 && h >= 0.20 && h <= 0.44) {
      // 草地與樹冠：略微轉向明亮溫潤的夏日嫩草綠
      h = Math.max(0.14, h - 0.025);
      s = Math.min(0.76, s * 1.08);
      l = Math.min(0.86, l + 0.03);
      outColor.setHSL(h, s, l);
    } else if (s >= 0.14 && h >= 0.48 && h <= 0.69) {
      // 冷藍／青色：柔化螢光感、靠向清透天青水彩
      h = Math.max(0.45, h - 0.015);
      s = s * 0.86;
      l = Math.min(0.88, l + 0.04);
      outColor.setHSL(h, s, l);
    } else if (s < 0.14 && l > 0.45) {
      // 中性淺色牆面與石磚：帶入淡雅水彩米白紙底
      outColor.lerp(warmCream, 0.12);
    } else if (l < 0.28) {
      // 深色結構與柏油：提亮並加入暖棕墨韻避免死黑
      outColor.lerp(warmSepia, 0.14);
    } else {
      // 其餘色系：輕柔收斂飽和度並加一點暖光底色
      s = Math.min(0.78, s * 0.96);
      outColor.setHSL(h, s, l);
      outColor.lerp(warmWash, 0.05);
    }
  },
  atmosphere: {
    keyframeSet: 'ghibli',
    clearFogNear: 135,
    clearFogFar: 1020,
    cumulusEnabled: true,
    cloudFloor: 42,
  },
  npcTag: {
    style: 'ghibli',
    bg: '#e9dfca',
    stripe: '#5f966e',
    border: '#5c4636',
    text: '#2d2016',
    fontFamily: '"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
    icon: '✦',
  },
};
