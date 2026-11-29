/**
 * 賽璐珞＆水彩可切換建模工具箱：toon 材質、動態漸層 ramp、主題著色器濾鏡、描邊與 Canvas 貼圖
 */
import * as THREE from 'three';
import { scene } from '../core/engine.js';
import { buildCraftzColorMap4 } from './themes/ghibli-4tone.js';
import { getActiveTheme } from './themes/index.js';

const RAMP_LEN = 256;

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-5, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildGhibliRampData() {
  const d = new Uint8Array(RAMP_LEN * 4);
  for (let i = 0; i < RAMP_LEN; i++) {
    const x = i / (RAMP_LEN - 1);
    // 柔和四階水彩明暗過渡（無死黑、邊緣羽化）
    const s1 = smoothstep(0.14, 0.36, x);
    const s2 = smoothstep(0.38, 0.64, x);
    const s3 = smoothstep(0.76, 0.96, x);
    const v = 0.57 + 0.17 * s1 + 0.20 * s2 + 0.06 * s3;
    const c = Math.min(255, Math.round(v * 255));
    d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = c;
    d[i * 4 + 3] = 255;
  }
  return d;
}

function buildGhibliOilRampData() {
  const d = new Uint8Array(RAMP_LEN * 4);
  for (let i = 0; i < RAMP_LEN; i++) {
    const x = i / (RAMP_LEN - 1);
    // 參考開源 GhibliShader 4 階亮度閾值，呈現厚塗色塊漸層
    const b1 = smoothstep(0.08, 0.16, x);
    const b2 = smoothstep(0.36, 0.45, x);
    const b3 = smoothstep(0.74, 0.84, x);
    const v = 0.48 + 0.18 * b1 + 0.22 * b2 + 0.12 * b3;
    const c = Math.min(255, Math.round(v * 255));
    d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = c;
    d[i * 4 + 3] = 255;
  }
  return d;
}

const GHIBLI_RAMP_DATA = buildGhibliRampData();
const GHIBLI_OIL_RAMP_DATA = buildGhibliOilRampData();

const RAMP_DATA_MAP = {
  ghibli: GHIBLI_RAMP_DATA,
  'ghibli-oil': GHIBLI_OIL_RAMP_DATA,
};

function createRampTexture() {
  const buf = new Uint8Array(GHIBLI_RAMP_DATA);
  const t = new THREE.DataTexture(buf, RAMP_LEN, 1, THREE.RGBAFormat);
  t.minFilter = THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
}

export const GRAD = createRampTexture();

/* ---------- 共用動態主題 Uniforms（切換主題時零重建即時反應於所有物件） ---------- */
const THEME_SHADER_UNIFORMS = {
  uTime: { value: 0.0 },
  uGhibliBlend: { value: 0.0 },
  uOilBandBlend: { value: 0.0 },
  uOilThresholds: { value: new THREE.Vector3(0.9, 0.45, 0.001) },
  uGhibliShadowTint: { value: new THREE.Color('#627aa8') },
  uShadowTintStrength: { value: 0.40 },
  uGhibliHighlightTint: { value: new THREE.Color('#fff2cf') },
  uHighlightBoost: { value: 0.24 },
  uShadowLift: { value: 0.0 },
  uAnimeRimStrength: { value: 0.0 },
  uAnimeRimColor: { value: new THREE.Color('#eef7ff') },
  uSpecularStrength: { value: 0.0 },
  uSpecularCutoff: { value: 0.90 },
  uCloudShadowStrength: { value: 0.0 },
  uCloudShadowScale: { value: 0.014 },
  uGrassShimmerStrength: { value: 0.0 },
  uGhibliBrushStrength: { value: 0.0 },
  uCraftzMode: { value: 0.0 },
  uCraftzThresholds: { value: new THREE.Vector3(0.6, 0.35, 0.001) },
  uSunDir: { value: new THREE.Vector3(0.48, 0.78, 0.38).normalize() },
  uCraftzEnvTint: { value: new THREE.Color('#ffffff') },
  uCraftzEnvBrightness: { value: 1.0 },
};

export function updateThemeTimeUniform(elapsedSec) {
  const t = Number(elapsedSec);
  if (Number.isFinite(t)) {
    THEME_SHADER_UNIFORMS.uTime.value = t;
  }
}

export function updateThemeLightUniforms(sunDir, envTintHexOrColor = '#ffffff', envBrightness = 1.0) {
  if (Array.isArray(sunDir) && sunDir.length >= 3) {
    THEME_SHADER_UNIFORMS.uSunDir.value.set(sunDir[0], sunDir[1], sunDir[2]).normalize();
  } else if (sunDir && typeof sunDir.x === 'number') {
    THEME_SHADER_UNIFORMS.uSunDir.value.copy(sunDir).normalize();
  }
  if (envTintHexOrColor) {
    THEME_SHADER_UNIFORMS.uCraftzEnvTint.value.set(envTintHexOrColor);
  }
  if (Number.isFinite(Number(envBrightness))) {
    THEME_SHADER_UNIFORMS.uCraftzEnvBrightness.value = Math.max(0.35, Math.min(1.2, Number(envBrightness)));
  }
}

const materialCraftzMap = new WeakMap();

export function syncMaterialCraftzColors(mat) {
  if (!mat) return null;
  let colors = materialCraftzMap.get(mat);
  if (!Array.isArray(colors) || colors.length !== 4 || !colors.every((c) => c && c.isColor)) {
    colors = [
      new THREE.Color(),
      new THREE.Color(),
      new THREE.Color(),
      new THREE.Color(),
    ];
    materialCraftzMap.set(mat, colors);
  }
  if (mat.userData && 'craftzColors' in mat.userData) {
    delete mat.userData.craftzColors;
  }
  const srcColor = mat.userData?.baseColor || mat.color;
  if (srcColor) {
    buildCraftzColorMap4(srcColor, colors);
  }
  return colors;
}

/**
 * 為 MeshToonMaterial 掛載主題邊緣光、陰影冷暖染色、4 階油畫閾值分區與 CraftzDog 4 階色塊著色
 */
export function applyThemeShaderHook(mat) {
  if (!mat || mat.userData?.themeHooked) return mat;
  mat.userData = mat.userData || {};
  mat.userData.themeHooked = true;
  const craftzColors = syncMaterialCraftzColors(mat);
  mat.customProgramCacheKey = () => 'simple-rpg-engine-toon-theme-v4';
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = THEME_SHADER_UNIFORMS.uTime;
    shader.uniforms.uGhibliBlend = THEME_SHADER_UNIFORMS.uGhibliBlend;
    shader.uniforms.uOilBandBlend = THEME_SHADER_UNIFORMS.uOilBandBlend;
    shader.uniforms.uOilThresholds = THEME_SHADER_UNIFORMS.uOilThresholds;
    shader.uniforms.uGhibliShadowTint = THEME_SHADER_UNIFORMS.uGhibliShadowTint;
    shader.uniforms.uShadowTintStrength = THEME_SHADER_UNIFORMS.uShadowTintStrength;
    shader.uniforms.uGhibliHighlightTint = THEME_SHADER_UNIFORMS.uGhibliHighlightTint;
    shader.uniforms.uHighlightBoost = THEME_SHADER_UNIFORMS.uHighlightBoost;
    shader.uniforms.uShadowLift = THEME_SHADER_UNIFORMS.uShadowLift;
    shader.uniforms.uAnimeRimStrength = THEME_SHADER_UNIFORMS.uAnimeRimStrength;
    shader.uniforms.uAnimeRimColor = THEME_SHADER_UNIFORMS.uAnimeRimColor;
    shader.uniforms.uSpecularStrength = THEME_SHADER_UNIFORMS.uSpecularStrength;
    shader.uniforms.uSpecularCutoff = THEME_SHADER_UNIFORMS.uSpecularCutoff;
    shader.uniforms.uCloudShadowStrength = THEME_SHADER_UNIFORMS.uCloudShadowStrength;
    shader.uniforms.uCloudShadowScale = THEME_SHADER_UNIFORMS.uCloudShadowScale;
    shader.uniforms.uGrassShimmerStrength = THEME_SHADER_UNIFORMS.uGrassShimmerStrength;
    shader.uniforms.uGhibliBrushStrength = THEME_SHADER_UNIFORMS.uGhibliBrushStrength;
    shader.uniforms.uCraftzMode = THEME_SHADER_UNIFORMS.uCraftzMode;
    shader.uniforms.uCraftzThresholds = THEME_SHADER_UNIFORMS.uCraftzThresholds;
    shader.uniforms.uSunDir = THEME_SHADER_UNIFORMS.uSunDir;
    shader.uniforms.uCraftzEnvTint = THEME_SHADER_UNIFORMS.uCraftzEnvTint;
    shader.uniforms.uCraftzEnvBrightness = THEME_SHADER_UNIFORMS.uCraftzEnvBrightness;
    shader.uniforms.uCraftzColors = { value: craftzColors };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vBwWorldNormal;
        varying vec3 vBwWorldPos;`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        vec3 bwObjNorm = objectNormal;
        #ifdef USE_INSTANCING
          bwObjNorm = mat3( instanceMatrix ) * bwObjNorm;
        #endif
        vBwWorldNormal = normalize( mat3( modelMatrix ) * bwObjNorm );`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vec4 bwWorldPos = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          bwWorldPos = instanceMatrix * bwWorldPos;
        #endif
        bwWorldPos = modelMatrix * bwWorldPos;
        vBwWorldPos = bwWorldPos.xyz;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vBwWorldNormal;
        varying vec3 vBwWorldPos;
        uniform float uTime;
        uniform float uGhibliBlend;
        uniform float uOilBandBlend;
        uniform vec3 uOilThresholds;
        uniform vec3 uGhibliShadowTint;
        uniform float uShadowTintStrength;
        uniform vec3 uGhibliHighlightTint;
        uniform float uHighlightBoost;
        uniform float uShadowLift;
        uniform float uAnimeRimStrength;
        uniform vec3 uAnimeRimColor;
        uniform float uSpecularStrength;
        uniform float uSpecularCutoff;
        uniform float uCloudShadowStrength;
        uniform float uCloudShadowScale;
        uniform float uGrassShimmerStrength;
        uniform float uGhibliBrushStrength;
        uniform float uCraftzMode;
        uniform vec3 uCraftzThresholds;
        uniform vec3 uSunDir;
        uniform vec3 uCraftzEnvTint;
        uniform float uCraftzEnvBrightness;
        uniform vec3 uCraftzColors[4];
        float bwBrushNoise(vec2 p) {
          vec2 q = vec2(p.x * 0.14 + p.y * 0.05, p.y * 0.22 - p.x * 0.03);
          float w = sin(q.x * 1.7 + sin(q.y * 1.3)) * 0.5 + 0.5;
          float g = fract(sin(dot(floor(p * 0.45), vec2(12.9898, 78.233))) * 43758.5453);
          return mix(w, g, 0.35);
        }
        float bwHash2(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float bwValueNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(bwHash2(i + vec2(0.0, 0.0)), bwHash2(i + vec2(1.0, 0.0)), u.x),
            mix(bwHash2(i + vec2(0.0, 1.0)), bwHash2(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float bwCloudNoise(vec2 p) {
          return bwValueNoise(p) * 0.65 + bwValueNoise(p * 2.13 + vec2(5.2, 1.3)) * 0.35;
        }`
      )
      .replace(
        '#include <opaque_fragment>',
        `{
          if (uCraftzMode > 0.5) {
            float czBright = dot(normalize(vBwWorldNormal), normalize(uSunDir));
            vec3 lumaW = vec3(0.299, 0.587, 0.114);
            float baseLuma = max(0.06, dot(diffuseColor.rgb, lumaW));
            float outLuma = dot(outgoingLight, lumaW);
            float castShadowMask = smoothstep(0.32, 0.72, outLuma / baseLuma);
            float effBright = mix(min(czBright, -0.05), czBright, castShadowMask);

            vec3 bandCol;
            if (effBright > uCraftzThresholds.x) {
              bandCol = uCraftzColors[0];
            } else if (effBright > uCraftzThresholds.y) {
              bandCol = uCraftzColors[1];
            } else if (effBright > uCraftzThresholds.z) {
              bandCol = uCraftzColors[2];
            } else {
              bandCol = uCraftzColors[3];
            }

            #ifdef USE_MAP
              vec3 ratioTint = bandCol / max(uCraftzColors[1], vec3(0.06));
              outgoingLight = diffuseColor.rgb * ratioTint * uCraftzEnvTint * uCraftzEnvBrightness;
            #else
              outgoingLight = bandCol * uCraftzEnvTint * uCraftzEnvBrightness;
            #endif
          } else {
            float rimD = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
            float celRim = smoothstep(0.62, 0.80, rimD) * 0.30 * clamp(normal.y * 0.5 + 0.6, 0.0, 1.0);
            float ghibliRim = smoothstep(0.48, 0.78, rimD) * 0.28 * clamp(normal.y * 0.55 + 0.65, 0.0, 1.0);
            vec3 rimCol = mix(vec3(1.0, 0.95, 0.86), uGhibliHighlightTint, uGhibliBlend);
            outgoingLight += diffuseColor.rgb * rimCol * mix(celRim, ghibliRim, uGhibliBlend);

            if (uGhibliBlend > 0.001) {
              vec3 lumaW = vec3(0.299, 0.587, 0.114);
              float baseLuma = max(0.08, dot(diffuseColor.rgb, lumaW));
              float outLuma = dot(outgoingLight, lumaW);
              float litRatio = clamp(outLuma / baseLuma, 0.0, 1.5);
              float shadowAmt = 1.0 - smoothstep(0.55, 0.88, litRatio);
              float litAmt = smoothstep(0.84, 1.05, litRatio);

              if (uOilBandBlend > 0.001) {
                float tLow = clamp(uOilThresholds.z + 0.52, 0.45, 0.72);
                float tMid = clamp(uOilThresholds.y + 0.32, 0.68, 0.92);
                float tHigh = clamp(uOilThresholds.x + 0.14, 0.90, 1.18);
                float bandGain = mix(0.68, 0.86, smoothstep(tLow - 0.04, tLow + 0.04, litRatio));
                bandGain = mix(bandGain, 1.04, smoothstep(tMid - 0.04, tMid + 0.04, litRatio));
                bandGain = mix(bandGain, 1.16, smoothstep(tHigh - 0.05, tHigh + 0.05, litRatio));
                vec3 oilLit = diffuseColor.rgb * bandGain;
                outgoingLight = mix(outgoingLight, oilLit, 0.36 * uOilBandBlend);
              }

              vec3 tintedShadow = outgoingLight * mix(vec3(1.0), uGhibliShadowTint * 1.36, uShadowTintStrength);
              outgoingLight = mix(outgoingLight, tintedShadow, shadowAmt * uGhibliBlend);
              outgoingLight += diffuseColor.rgb * (uGhibliHighlightTint - vec3(0.88)) * (litAmt * uHighlightBoost * uGhibliBlend);

              float brush = bwBrushNoise(gl_FragCoord.xy);
              outgoingLight *= 1.0 + (brush - 0.5) * uGhibliBrushStrength * uGhibliBlend;
            }

            vec3 bwWorldN = normalize(vBwWorldNormal);
            vec3 bwSun = normalize(uSunDir);
            if (uSpecularStrength > 0.001) {
              vec3 bwViewDir = normalize(cameraPosition - vBwWorldPos);
              vec3 bwH = normalize(bwSun + bwViewDir);
              float bwNdotH = max(dot(bwWorldN, bwH), 0.0);
              float bwNdotL = dot(bwWorldN, bwSun);
              float specStep = smoothstep(uSpecularCutoff - 0.03, uSpecularCutoff + 0.03, bwNdotH) * smoothstep(0.15, 0.45, bwNdotL);
              outgoingLight += mix(diffuseColor.rgb, uGhibliHighlightTint, 0.65) * specStep * uSpecularStrength;
            }
            if (uAnimeRimStrength > 0.001) {
              float animeRim = smoothstep(0.56, 0.72, rimD) * clamp(dot(bwWorldN, bwSun) * 0.55 + 0.55, 0.2, 1.0);
              outgoingLight += mix(diffuseColor.rgb, uAnimeRimColor, 0.55) * animeRim * uAnimeRimStrength;
            }
            if (uCloudShadowStrength > 0.001 || uGrassShimmerStrength > 0.001) {
              vec2 cloudUv = vBwWorldPos.xz * uCloudShadowScale + vec2(uTime * 0.045, uTime * 0.024);
              float cloudMask = smoothstep(0.46, 0.76, bwCloudNoise(cloudUv));
              float upMask = smoothstep(0.05, 0.75, bwWorldN.y);
              if (uCloudShadowStrength > 0.001) {
                vec3 cloudShaded = outgoingLight * mix(vec3(1.0), vec3(0.58, 0.74, 0.90), 0.55);
                outgoingLight = mix(outgoingLight, cloudShaded, cloudMask * upMask * uCloudShadowStrength);
              }
              if (uGrassShimmerStrength > 0.001) {
                float greenness = clamp((diffuseColor.g - max(diffuseColor.r, diffuseColor.b)) * 4.5, 0.0, 1.0);
                float windWave = sin(vBwWorldPos.x * 0.22 + vBwWorldPos.z * 0.17 - uTime * 2.1 + bwCloudNoise(vBwWorldPos.xz * 0.04) * 3.0) * 0.5 + 0.5;
                float sunLit = (1.0 - cloudMask * 0.85) * smoothstep(0.15, 0.65, dot(bwWorldN, bwSun));
                outgoingLight += vec3(0.18, 0.24, 0.04) * (greenness * windWave * sunLit * upMask * uGrassShimmerStrength);
              }
            }
            if (uShadowLift > 0.001) {
              outgoingLight += diffuseColor.rgb * uShadowLift;
            }
          }
        }
        #include <opaque_fragment>`
      );
  };
  return mat;
}

export function transformColorForActiveTheme(baseColor, outColor) {
  const theme = getActiveTheme();
  if (typeof theme?.colorTransform === 'function') {
    theme.colorTransform(baseColor, outColor);
  } else {
    outColor.copy(baseColor);
  }
}

/* ---------- 共用材質與描邊 ---------- */
const matCache = {};
export function toon(color, extra) {
  const key = color + JSON.stringify(extra || {});
  if (!matCache[key]) {
    const mat = new THREE.MeshToonMaterial(
      Object.assign({ color, gradientMap: GRAD }, extra || {})
    );
    mat.userData.baseColor = mat.color.clone();
    transformColorForActiveTheme(mat.userData.baseColor, mat.color);
    applyThemeShaderHook(mat);
    matCache[key] = mat;
  }
  return matCache[key];
}

export function basic(opts) {
  return new THREE.MeshBasicMaterial(opts);
}

export const OUT = new THREE.MeshBasicMaterial({
  color: '#2a2c4a',
  side: THREE.BackSide,
});

export function applyRenderTheme(theme = getActiveTheme()) {
  if (!theme) return;
  const srcRamp = RAMP_DATA_MAP[theme.rampMode] || GHIBLI_RAMP_DATA;
  GRAD.image.data.set(srcRamp);
  GRAD.needsUpdate = true;

  OUT.visible = theme.outlineVisible !== false;
  OUT.color.set(theme.outlineColor || '#2a2c4a');

  const sh = theme.toonShader || {};
  THEME_SHADER_UNIFORMS.uGhibliBlend.value = sh.ghibliBlend ?? 0.0;
  THEME_SHADER_UNIFORMS.uOilBandBlend.value = sh.oilBandBlend ?? 0.0;
  THEME_SHADER_UNIFORMS.uCraftzMode.value = sh.craftzMode ?? 0.0;
  if (Array.isArray(sh.thresholds) && sh.thresholds.length >= 3) {
    THEME_SHADER_UNIFORMS.uOilThresholds.value.set(
      Number(sh.thresholds[0]) || 0.9,
      Number(sh.thresholds[1]) || 0.45,
      Number(sh.thresholds[2]) || 0.001
    );
  }
  if (Array.isArray(sh.craftzThresholds) && sh.craftzThresholds.length >= 3) {
    THEME_SHADER_UNIFORMS.uCraftzThresholds.value.set(
      Number(sh.craftzThresholds[0]) || 0.6,
      Number(sh.craftzThresholds[1]) || 0.35,
      Number(sh.craftzThresholds[2]) || 0.001
    );
  }
  THEME_SHADER_UNIFORMS.uGhibliShadowTint.value.set(sh.shadowTint || '#627aa8');
  THEME_SHADER_UNIFORMS.uShadowTintStrength.value = sh.shadowTintStrength ?? 0.40;
  THEME_SHADER_UNIFORMS.uGhibliHighlightTint.value.set(sh.highlightTint || '#fff2cf');
  THEME_SHADER_UNIFORMS.uHighlightBoost.value = sh.highlightBoost ?? 0.24;
  THEME_SHADER_UNIFORMS.uShadowLift.value = sh.shadowLift ?? 0.0;
  THEME_SHADER_UNIFORMS.uAnimeRimStrength.value = sh.animeRimStrength ?? 0.0;
  THEME_SHADER_UNIFORMS.uAnimeRimColor.value.set(sh.animeRimColor || '#eef7ff');
  THEME_SHADER_UNIFORMS.uSpecularStrength.value = sh.specularStrength ?? 0.0;
  THEME_SHADER_UNIFORMS.uSpecularCutoff.value = sh.specularCutoff ?? 0.90;
  THEME_SHADER_UNIFORMS.uCloudShadowStrength.value = sh.cloudShadowStrength ?? 0.0;
  THEME_SHADER_UNIFORMS.uCloudShadowScale.value = sh.cloudShadowScale ?? 0.014;
  THEME_SHADER_UNIFORMS.uGrassShimmerStrength.value = sh.grassShimmerStrength ?? 0.0;
  THEME_SHADER_UNIFORMS.uGhibliBrushStrength.value = sh.brushStrength ?? 0.0;

  for (const mat of Object.values(matCache)) {
    if (mat?.userData?.baseColor) {
      transformColorForActiveTheme(mat.userData.baseColor, mat.color);
      syncMaterialCraftzColors(mat);
    }
  }
}

export function outline(mesh, thickness) {
  const g = mesh.geometry;
  if (!g.boundingBox) g.computeBoundingBox();
  const s = new THREE.Vector3();
  g.boundingBox.getSize(s);
  const o = new THREE.Mesh(g, OUT);
  if (thickness > 0) {
    o.scale.set(
      1 + (2 * thickness) / Math.max(s.x, 0.01),
      1 + (2 * thickness) / Math.max(s.y, 0.01),
      1 + (2 * thickness) / Math.max(s.z, 0.01)
    );
  }
  o.castShadow = false;
  o.receiveShadow = false;
  mesh.add(o);
  return o;
}

/* ---------- 共用幾何與建構函式 ---------- */
export const BOX = new THREE.BoxGeometry(1, 1, 1);
export const SPH = new THREE.IcosahedronGeometry(1, 1);

export function mk(geo, mat, x, y, z, opts = {}) {
  const m = new THREE.Mesh(geo, typeof mat === 'string' ? toon(mat) : mat);
  m.position.set(x, y, z);
  m.castShadow = opts.cast !== false;
  m.receiveShadow = opts.receive !== false;
  if (opts.out) outline(m, opts.out);
  (opts.parent || scene).add(m);
  return m;
}

export function block(x, y, z, sx, sy, sz, mat, out = 0, parent = null) {
  const m = mk(BOX, mat, x, y, z, { parent });
  m.scale.set(sx, sy, sz);
  if (out) {
    const o = outline(m, 0);
    o.scale.set(1 + (2 * out) / sx, 1 + (2 * out) / sy, 1 + (2 * out) / sz);
  }
  return m;
}

export function plane(w, h, mat, x, y, z, rx = 0, ry = 0, parent = null) {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    typeof mat === 'string' ? toon(mat) : mat
  );
  m.position.set(x, y, z);
  m.rotation.x = rx;
  m.rotation.y = ry;
  m.receiveShadow = true;
  (parent || scene).add(m);
  return m;
}

export function flat(w, d, colorOrMat, x, y, z, parent = null) {
  const mat = typeof colorOrMat === 'string' ? toon(colorOrMat) : colorOrMat;
  return plane(w, d, mat, x, y, z, -Math.PI / 2, 0, parent);
}

/* ---------- Canvas 貼圖與文字招牌 ---------- */
export function canvasTex(w, h, draw, rep = null) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (rep) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rep[0], rep[1]);
  }
  return t;
}

export function hText(txt, color, font, w, h, spacing = 12) {
  return canvasTex(w, h, (g) => {
    g.font = font;
    g.textBaseline = 'middle';
    g.fillStyle = color;
    g.shadowColor = 'rgba(0,0,0,0.3)';
    g.shadowOffsetY = 3;
    const chars = [...txt];
    const step = (w - spacing * 2) / (chars.length - 1 || 1);
    chars.forEach((c, i) => {
      const m = g.measureText(c).width;
      const cx = chars.length === 1 ? w / 2 : spacing + i * step;
      g.fillText(c, cx - m / 2, h / 2 + 4);
    });
  });
}

export function vText(txt, color, font, cw, ch) {
  return canvasTex(cw, ch * txt.length + 20, (g, w) => {
    g.font = font;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = color;
    g.shadowColor = 'rgba(0,0,0,0.35)';
    g.shadowOffsetY = 3;
    [...txt].forEach((c, i) => g.fillText(c, w / 2, 10 + ch * i + ch / 2));
  });
}
