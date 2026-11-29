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

export const renderer = new THREE.WebGLRenderer({
  antialias: true,
  preserveDrawingBuffer: true, // 確保隨時按下截圖鍵都能擷取到畫面
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

/* ---------- 三色漸層天空穹頂（支持早晨／正午／黃昏／夜晚／雨天與太陽散射光暈動態過渡） ---------- */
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
    varying vec3 vLocalDir;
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
sunLight.shadow.mapSize.set(2048, 2048);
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
    postProcessor = createPostProcessor(renderer, camera, scene);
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
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  postProcessor?.resize(w, h);
}

export function mountEngine(container) {
  container.appendChild(renderer.domElement);
  return initMobileViewportSync(resizeEngine);
}
