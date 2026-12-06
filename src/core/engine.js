/**
 * 3D 渲染引擎：建立場景、相機、WebGLRenderer、三色天空穹頂與跟隨主角的動態太陽陰影
 */
import * as THREE from 'three';
import { createPostProcessor } from '../render/postprocess.js';
import { getStageSize, initMobileViewportSync } from './fullscreen.js';

export const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#cfe8f7', 180, 1250);

export const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.2,
  2600
);

export function isCompactPerformanceDevice() {
  if (typeof window === 'undefined') return false;
  const coarse = Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);
  const touchPts = Number(navigator?.maxTouchPoints || 0) > 0;
  const smallViewport = Math.min(window.innerWidth || 1280, window.innerHeight || 720) <= 1080;
  const lowCores = Number(navigator?.hardwareConcurrency || 8) <= 4;
  return (coarse || touchPts) && (smallViewport || lowCores);
}

const COMPACT_DEVICE = isCompactPerformanceDevice();

export const renderer = new THREE.WebGLRenderer({
  antialias: true,
  preserveDrawingBuffer: true, // 確保隨時按下截圖鍵都能擷取到畫面
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, COMPACT_DEVICE ? 1.35 : 1.85));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

/* ---------- 三色漸層天空穹頂（支持早晨／正午／黃昏／夜晚／雨天、新海誠積雲與飛機雲） ---------- */
const skyGeo = new THREE.SphereGeometry(1800, 28, 18);
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  fog: false,
  uniforms: {
    topColor: { value: new THREE.Color('#3d8ae6') },
    midColor: { value: new THREE.Color('#7eb9ee') },
    horizonColor: { value: new THREE.Color('#d4ebf7') },
    uSunDir: { value: new THREE.Vector3(0.45, 0.72, -0.3).normalize() },
    uSunGlowColor: { value: new THREE.Color('#fff2c4') },
    uSunGlowStrength: { value: 0.0 },
    uHorizonGlowColor: { value: new THREE.Color('#ffd0a6') },
    uHorizonGlowStrength: { value: 0.0 },
    uShinkaiSky: { value: 0.0 },
    uCloudCover: { value: 0.25 },
    uTime: { value: 0.0 },
    uCloudSunColor: { value: new THREE.Color('#fffdf6') },
    uCloudShadowColor: { value: new THREE.Color('#6f8fd1') },
    uContrailStrength: { value: 0.75 },
  },
  vertexShader: `
    varying vec3 vLocalDir;
    void main() {
      vLocalDir = normalize(position);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: `
    uniform vec3 topColor;
    uniform vec3 midColor;
    uniform vec3 horizonColor;
    uniform vec3 uSunDir;
    uniform vec3 uSunGlowColor;
    uniform float uSunGlowStrength;
    uniform vec3 uHorizonGlowColor;
    uniform float uHorizonGlowStrength;
    uniform float uShinkaiSky;
    uniform float uCloudCover;
    uniform float uTime;
    uniform vec3 uCloudSunColor;
    uniform vec3 uCloudShadowColor;
    uniform float uContrailStrength;
    varying vec3 vLocalDir;

    float skyHash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }
    float skyNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(skyHash(i + vec2(0.0, 0.0)), skyHash(i + vec2(1.0, 0.0)), u.x),
        mix(skyHash(i + vec2(0.0, 1.0)), skyHash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }
    float skyFbm(vec2 p) {
      float v = 0.0;
      v += skyNoise(p) * 0.58;
      v += skyNoise(p * 2.15 + vec2(4.7, 1.9)) * 0.28;
      v += skyNoise(p * 4.45 + vec2(9.2, 5.4)) * 0.14;
      return v;
    }

    void main() {
      vec3 dir = normalize(vLocalDir);
      float h = clamp(dir.y, 0.0, 1.0);
      vec3 lowMix = mix(horizonColor, midColor, smoothstep(0.0, 0.28, h));
      vec3 fullMix = mix(lowMix, topColor, smoothstep(0.22, 0.85, h));

      if (uHorizonGlowStrength > 0.001) {
        float hBand = exp(-abs(dir.y - 0.02) * 8.5);
        fullMix = mix(fullMix, uHorizonGlowColor, hBand * uHorizonGlowStrength * 0.48);
      }

      if (uSunGlowStrength > 0.001) {
        float sunCos = max(dot(dir, normalize(uSunDir)), 0.0);
        float mieWide = pow(sunCos, 6.0) * 0.28;
        float mieCore = pow(sunCos, 42.0) * 0.65;
        fullMix += uSunGlowColor * (mieWide + mieCore) * uSunGlowStrength;
      }

      if (uShinkaiSky > 0.001 && dir.y > 0.005) {
        float horizonFade = smoothstep(0.015, 0.14, dir.y);
        vec2 cuv = dir.xz / max(dir.y + 0.16, 0.08);

        float cirrus = skyNoise(cuv * vec2(1.4, 0.32) + vec2(3.1, uTime * 0.002));
        float cirrusAlpha = smoothstep(0.64, 0.88, cirrus) * smoothstep(0.16, 0.45, dir.y) * 0.22;
        fullMix = mix(fullMix, uCloudSunColor, cirrusAlpha * uShinkaiSky);

        if (uContrailStrength > 0.005) {
          float lineDist = abs(dir.x * 0.62 + dir.z * 0.45 - 0.12 - dir.y * 0.35);
          float contrail = exp(-lineDist * 260.0) * smoothstep(0.18, 0.38, dir.y) * smoothstep(0.95, 0.55, dir.y);
          contrail *= 0.65 + 0.35 * skyNoise(dir.xz * 28.0);
          fullMix = mix(fullMix, vec3(0.98, 0.99, 1.0), clamp(contrail * 0.65 * uContrailStrength * uShinkaiSky, 0.0, 0.7));
        }

        float f = skyFbm(cuv * 0.42 + vec2(uTime * 0.004, uTime * 0.0015));
        float threshold = mix(0.62, 0.34, clamp(uCloudCover, 0.0, 1.0));
        float cloudAlpha = smoothstep(threshold, threshold + 0.16, f) * horizonFade;
        float sunSide = clamp(dot(dir, normalize(uSunDir)) * 0.5 + 0.5, 0.0, 1.0);
        float cloudTop = smoothstep(threshold, threshold + 0.28, f) * 0.55 + dir.y * 0.45;
        float rimLight = pow(sunSide, 3.0) * smoothstep(threshold + 0.18, threshold, f);
        vec3 cloudCol = mix(uCloudShadowColor, uCloudSunColor, clamp(cloudTop * 0.75 + sunSide * 0.38, 0.0, 1.0));
        cloudCol += uSunGlowColor * rimLight * 0.38;
        fullMix = mix(fullMix, cloudCol, cloudAlpha * 0.92 * uShinkaiSky);
      }

      gl_FragColor = vec4(fullMix, 1.0);
    }
  `,
});
const skyDome = new THREE.Mesh(skyGeo, skyMat);
skyDome.name = 'sky-dome';
scene.add(skyDome);

/* ---------- 統一戶外光照（天光 + 動態跟隨太陽／月光陰影） ---------- */
const hemiLight = new THREE.HemisphereLight('#bfe0ff', '#a89a7a', 0.88);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight('#fff2d6', 1.65);
sunLight.position.set(45, 72, 30);
sunLight.castShadow = true;
const shadowMapRes = COMPACT_DEVICE ? 1024 : 2048;
sunLight.shadow.mapSize.set(shadowMapRes, shadowMapRes);
sunLight.shadow.camera.near = 5;
sunLight.shadow.camera.far = 220;
sunLight.shadow.camera.left = -80;
sunLight.shadow.camera.right = 80;
sunLight.shadow.camera.top = 80;
sunLight.shadow.camera.bottom = -80;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);
scene.add(sunLight.target);

export const envHandles = {
  scene,
  skyMat,
  skyDome,
  hemiLight,
  sunLight,
  renderer,
};

export function updateSunTarget(x, z, sunOffset = [45, 72, 30]) {
  sunLight.position.set(x + sunOffset[0], sunOffset[1], z + sunOffset[2]);
  sunLight.target.position.set(x, 0, z);
  skyDome.position.set(x, 0, z);
}

let postProcessor = null;
let usePostProcess = false;

export function syncPostProcessTheme(theme) {
  if (postProcessor && theme) {
    postProcessor.applyTheme?.(theme);
  }
}

export function updatePostProcessAtmosphere(params) {
  if (postProcessor && usePostProcess) {
    postProcessor.updateAtmosphere?.(params);
  }
}

export function setPostProcessActive(enabled, theme = null) {
  usePostProcess = Boolean(enabled);
  if (usePostProcess && !postProcessor) {
    postProcessor = createPostProcessor(renderer, camera, scene, { compact: COMPACT_DEVICE });
    const { width: w, height: h } = getStageSize();
    postProcessor.resize(w, h);
  }
  if (theme) {
    syncPostProcessTheme(theme);
  }
}

export function renderActiveScene(activeScene = scene) {
  if (usePostProcess && postProcessor) {
    postProcessor.render(activeScene);
    return;
  }
  renderer.render(activeScene, camera);
}

export function resizeEngine() {
  const { width: w, height: h } = getStageSize();
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, COMPACT_DEVICE ? 1.35 : 1.85));
  renderer.setSize(w, h, false);
  postProcessor?.resize(w, h);
}

export function mountEngine(container) {
  container.appendChild(renderer.domElement);
  return initMobileViewportSync(resizeEngine);
}
