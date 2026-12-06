/**
 * 動態天空、日夜太陽／月亮／星空軌跡與台北即時氣象（雲量與雨景）模擬系統
 */
import * as THREE from 'three';
import {
  canvasTex,
  updateThemeLightUniforms,
  updateThemeTimeUniform,
  updateThemeWeatherUniforms,
} from '../render/kit.js';
import { getActiveTheme } from '../render/themes/index.js';
import { camera, envHandles, updatePostProcessAtmosphere, updateSunTarget } from './engine.js';
import {
  fetchTaipeiLiveWeather,
  getFallbackTaipeiWeather,
  getTaipeiClock,
} from './weather-gateway.js';

const TIME_PRESETS = {
  morning: 7.8,
  noon: 12.5,
  sunset: 17.5,
  night: 21.5,
};

const WEATHER_PRESETS = {
  clear: { condition: 'clear', label: '晴朗', cloudCover: 12, windKmh: 8 },
  cloudy: { condition: 'cloudy', label: '多雲', cloudCover: 82, windKmh: 14 },
  rain: { condition: 'rain', label: '下雨', cloudCover: 95, windKmh: 18 },
};

const GHIBLI_KEYFRAMES = [
  { h: 0, top: '#142b4f', mid: '#264b78', hor: '#4d7399', fog: '#385678', sunCol: '#cde0ff', sunInt: 1.0, hemiSky: '#8cb3de', hemiGnd: '#526168', hemiInt: 0.92, night: 1.0 },
  { h: 5.2, top: '#24477a', mid: '#567ea8', hor: '#c9a6a1', fog: '#8c8396', sunCol: '#ffd3a8', sunInt: 1.12, hemiSky: '#9ec0e6', hemiGnd: '#6b6d68', hemiInt: 0.90, night: 0.62 },
  { h: 6.8, top: '#2877cc', mid: '#80c4eb', hor: '#ffe2b8', fog: '#eae5cf', sunCol: '#ffe1a8', sunInt: 1.42, hemiSky: '#c4e6ff', hemiGnd: '#95ad72', hemiInt: 0.94, night: 0.12 },
  { h: 12.0, top: '#1c6ed6', mid: '#6cc4f2', hor: '#e6f5ea', fog: '#d5edf2', sunCol: '#ffe8b2', sunInt: 1.72, hemiSky: '#a8dcff', hemiGnd: '#8eb868', hemiInt: 0.98, night: 0.0 },
  { h: 16.5, top: '#2576d1', mid: '#7ac5eb', hor: '#f2ead2', fog: '#e3ebd8', sunCol: '#ffe0a3', sunInt: 1.56, hemiSky: '#b8e0f7', hemiGnd: '#96b36c', hemiInt: 0.95, night: 0.04 },
  { h: 17.8, top: '#315499', mid: '#d18a92', hor: '#ffba85', fog: '#e6c0a8', sunCol: '#ffb87d', sunInt: 1.32, hemiSky: '#e8b6a8', hemiGnd: '#807864', hemiInt: 0.90, night: 0.38 },
  { h: 19.2, top: '#19325c', mid: '#2f5282', hor: '#5b7ca1', fog: '#446082', sunCol: '#cde0ff', sunInt: 1.02, hemiSky: '#8cb3de', hemiGnd: '#56646c', hemiInt: 0.92, night: 0.90 },
  { h: 24.0, top: '#142b4f', mid: '#264b78', hor: '#4d7399', fog: '#385678', sunCol: '#cde0ff', sunInt: 1.0, hemiSky: '#8cb3de', hemiGnd: '#526168', hemiInt: 0.92, night: 1.0 },
];

const GHIBLI_OIL_KEYFRAMES = [
  { h: 0, top: '#020238', mid: '#093286', hor: '#264f94', fog: '#16356b', sunCol: '#bcd5ff', sunInt: 1.05, hemiSky: '#4370c4', hemiGnd: '#47575e', hemiInt: 0.94, night: 1.0 },
  { h: 5.2, top: '#244b8f', mid: '#5680b8', hor: '#d9b2a3', fog: '#8c8396', sunCol: '#ffd8a8', sunInt: 1.18, hemiSky: '#a8c8ed', hemiGnd: '#6b6d68', hemiInt: 0.94, night: 0.58 },
  { h: 6.8, top: '#1c77d6', mid: '#6bc4f0', hor: '#ffe6bd', fog: '#eadfc4', sunCol: '#ffe29e', sunInt: 1.50, hemiSky: '#c7e8ff', hemiGnd: '#87ab5e', hemiInt: 0.98, night: 0.10 },
  { h: 12.0, top: '#1462cc', mid: '#51b4eb', hor: '#dcf4eb', fog: '#cdecf2', sunCol: '#ffebb8', sunInt: 1.78, hemiSky: '#a8dfff', hemiGnd: '#7fb354', hemiInt: 1.02, night: 0.0 },
  { h: 16.5, top: '#1d6ec9', mid: '#66bde8', hor: '#f5e6c4', fog: '#e3e4ce', sunCol: '#ffe09c', sunInt: 1.62, hemiSky: '#b8e0f7', hemiGnd: '#88aa58', hemiInt: 0.98, night: 0.04 },
  { h: 17.8, top: '#be779d', mid: '#e08982', hor: '#ffd6a6', fog: '#ebb79e', sunCol: '#ff9568', sunInt: 1.42, hemiSky: '#ffdbbe', hemiGnd: '#7a6658', hemiInt: 0.94, night: 0.36 },
  { h: 19.2, top: '#093286', mid: '#234a94', hor: '#466899', fog: '#284578', sunCol: '#bcd5ff', sunInt: 1.08, hemiSky: '#587fc7', hemiGnd: '#4d5d66', hemiInt: 0.94, night: 0.90 },
  { h: 24.0, top: '#020238', mid: '#093286', hor: '#264f94', fog: '#16356b', sunCol: '#bcd5ff', sunInt: 1.05, hemiSky: '#4370c4', hemiGnd: '#47575e', hemiInt: 0.94, night: 1.0 },
];

const SHINKAI_KEYFRAMES = [
  { h: 0, top: '#050c2b', mid: '#0f2561', hor: '#274c8f', fog: '#19356b', sunCol: '#c6dcff', sunInt: 1.05, hemiSky: '#5882d1', hemiGnd: '#485970', hemiInt: 0.95, night: 1.0 },
  { h: 5.2, top: '#13317a', mid: '#4e79c7', hor: '#ffb8aa', fog: '#b59ec4', sunCol: '#ffd0ad', sunInt: 1.24, hemiSky: '#9ec2f5', hemiGnd: '#6b6f80', hemiInt: 0.95, night: 0.56 },
  { h: 6.8, top: '#0f5ad1', mid: '#56b4fa', hor: '#ffe3c9', fog: '#d7ebff', sunCol: '#ffe6b5', sunInt: 1.62, hemiSky: '#bae3ff', hemiGnd: '#8ba87a', hemiInt: 0.98, night: 0.10 },
  { h: 12.0, top: '#0a4ec4', mid: '#2ea2f5', hor: '#d4f3ff', fog: '#bce4ff', sunCol: '#fff4d6', sunInt: 1.92, hemiSky: '#9ed8ff', hemiGnd: '#80a672', hemiInt: 1.04, night: 0.0 },
  { h: 16.0, top: '#0e58c9', mid: '#43a9f5', hor: '#e3f1ff', fog: '#cbe6ff', sunCol: '#ffebc2', sunInt: 1.76, hemiSky: '#a8d9ff', hemiGnd: '#86a674', hemiInt: 1.00, night: 0.04 },
  { h: 17.6, top: '#24347a', mid: '#c46c99', hor: '#ffb178', fog: '#e6a89a', sunCol: '#ffa36e', sunInt: 1.48, hemiSky: '#f2b8ba', hemiGnd: '#78687a', hemiInt: 0.96, night: 0.36 },
  { h: 19.2, top: '#091645', mid: '#1d3678', hor: '#4862a1', fog: '#2a4278', sunCol: '#c6dcff', sunInt: 1.08, hemiSky: '#6890d8', hemiGnd: '#4f5e75', hemiInt: 0.95, night: 0.88 },
  { h: 24.0, top: '#050c2b', mid: '#0f2561', hor: '#274c8f', fog: '#19356b', sunCol: '#c6dcff', sunInt: 1.05, hemiSky: '#5882d1', hemiGnd: '#485970', hemiInt: 0.95, night: 1.0 },
];

const KEYFRAME_TABLES = {
  shinkai: SHINKAI_KEYFRAMES,
  ghibli: GHIBLI_KEYFRAMES,
  'ghibli-oil': GHIBLI_OIL_KEYFRAMES,
};

const cA = new THREE.Color();
const cB = new THREE.Color();
const cTmp = new THREE.Color();
const sunWorldVec = new THREE.Vector3();
const sunForwardVec = new THREE.Vector3();
const toSunVec = new THREE.Vector3();
const CLOUD_PUFF_GEO = new THREE.IcosahedronGeometry(1, 1);

let initialized = false;
let elapsedTime = 0;
let atmosphereGroup = null;
let sunDisc = null;
let sunHalo = null;
let moonDisc = null;
let windMotesGroup = null;
let windMotesPoints = null;
let windMotesPos = null;
const windStreaks = [];
let firefliesGroup = null;
let firefliesPoints = null;
let firefliesMat = null;
let firefliesPos = null;
let starField = null;
let starMat = null;
const clouds = [];
const cloudMats = [];
const cumulusTopMats = [];
const cumulusBaseMats = [];
let rainLines = null;
let rainMat = null;
let rainPositions = null;

let timeMode = 'live';
let weatherMode = 'live';
let liveWeather = getFallbackTaipeiWeather();
let lastNightFactor = 0;
let lightningTimer = 0;

function smoothstepVal(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-5, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function lerpColorHex(hexA, hexB, t, targetColor) {
  cA.set(hexA);
  cB.set(hexB);
  targetColor.copy(cA).lerp(cB, t);
  return targetColor;
}

function phaseLabelFor(hourFloat) {
  if (hourFloat >= 5.2 && hourFloat < 7.2) return '清晨';
  if (hourFloat >= 7.2 && hourFloat < 11.0) return '早晨';
  if (hourFloat >= 11.0 && hourFloat < 15.8) return '正午';
  if (hourFloat >= 15.8 && hourFloat < 18.6) return '黃昏';
  return '夜晚';
}

function buildClouds(parent) {
  clouds.length = 0;
  cloudMats.length = 0;
  cumulusTopMats.length = 0;
  cumulusBaseMats.length = 0;

  for (let i = 0; i < 24; i++) {
    const mat = new THREE.MeshToonMaterial({ color: '#ffffff' });
    cloudMats.push(mat);
    const topMat = new THREE.MeshBasicMaterial({ color: '#fffdf2', fog: false });
    const baseMat = new THREE.MeshBasicMaterial({ color: '#b8cde6', fog: false });
    cumulusTopMats.push(topMat);
    cumulusBaseMats.push(baseMat);

    const g = new THREE.Group();
    const angle = (i / 24) * Math.PI * 2 + (i % 3) * 0.21;
    const rad = 160 + (i % 5) * 95;
    const y = 128 + (i % 4) * 24;
    g.position.set(Math.cos(angle) * rad, y, Math.sin(angle) * rad);

    const scaleBase = 7 + (i % 4) * 3.5;
    const celGroup = new THREE.Group();
    const puffs = [
      [0, 0, 0, 1.35, 0.72, 0.95],
      [-1.05, -0.15, 0.2, 0.95, 0.58, 0.8],
      [1.1, -0.12, -0.15, 1.0, 0.6, 0.85],
      [0.25, 0.35, 0.15, 0.82, 0.55, 0.75],
    ];
    for (const [px, py, pz, sx, sy, sz] of puffs) {
      const m = new THREE.Mesh(CLOUD_PUFF_GEO, mat);
      m.position.set(px * scaleBase, py * scaleBase, pz * scaleBase);
      m.scale.set(sx * scaleBase, sy * scaleBase, sz * scaleBase);
      celGroup.add(m);
    }

    // 吉卜力多層次蓬鬆夏日積雨雲群（於 ghibli 主題下顯示）
    const cumulusGroup = new THREE.Group();
    cumulusGroup.visible = false;
    const basePuffs = [
      [0, -0.22, 0, 1.85, 0.56, 1.25],
      [-1.4, -0.28, 0.2, 1.25, 0.48, 1.05],
      [1.45, -0.25, -0.15, 1.3, 0.5, 1.05],
    ];
    for (const [px, py, pz, sx, sy, sz] of basePuffs) {
      const m = new THREE.Mesh(CLOUD_PUFF_GEO, baseMat);
      m.position.set(px * scaleBase, py * scaleBase, pz * scaleBase);
      m.scale.set(sx * scaleBase, sy * scaleBase, sz * scaleBase);
      cumulusGroup.add(m);
    }
    const topPuffs = [
      [0, 0.22, 0, 1.45, 0.95, 1.15],
      [-0.95, 0.1, 0.25, 1.05, 0.74, 0.92],
      [1.05, 0.14, -0.18, 1.12, 0.78, 0.95],
      [0.2, 0.78, 0.08, 0.92, 0.76, 0.85],
      [-0.45, 0.56, -0.12, 0.78, 0.65, 0.75],
    ];
    for (const [px, py, pz, sx, sy, sz] of topPuffs) {
      const m = new THREE.Mesh(CLOUD_PUFF_GEO, topMat);
      m.position.set(px * scaleBase, py * scaleBase, pz * scaleBase);
      m.scale.set(sx * scaleBase, sy * scaleBase, sz * scaleBase);
      cumulusGroup.add(m);
    }

    g.add(celGroup, cumulusGroup);
    parent.add(g);
    clouds.push({
      group: g,
      celGroup,
      cumulusGroup,
      speed: 2.2 + (i % 5) * 0.65,
      baseY: y,
      threshold: (i / 24) * 96,
    });
  }
}

function buildStars(parent) {
  const count = 240;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = (i * 2.399963) % (Math.PI * 2);
    const y = 0.16 + ((i * 73) % 100) / 118;
    const rXZ = Math.sqrt(Math.max(0.01, 1 - y * y));
    const dist = 1560;
    pos[i * 3] = Math.cos(theta) * rXZ * dist;
    pos[i * 3 + 1] = y * dist;
    pos[i * 3 + 2] = Math.sin(theta) * rXZ * dist;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  starMat = new THREE.PointsMaterial({
    color: '#fff8de',
    size: 7.5,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
  });
  starField = new THREE.Points(geo, starMat);
  parent.add(starField);
}

function buildRain(parent) {
  const drops = 320;
  rainPositions = new Float32Array(drops * 6);
  for (let i = 0; i < drops; i++) {
    const rx = (Math.random() - 0.5) * 84;
    const ry = Math.random() * 44;
    const rz = (Math.random() - 0.5) * 84;
    rainPositions[i * 6] = rx;
    rainPositions[i * 6 + 1] = ry;
    rainPositions[i * 6 + 2] = rz;
    rainPositions[i * 6 + 3] = rx - 0.25;
    rainPositions[i * 6 + 4] = ry - 1.65;
    rainPositions[i * 6 + 5] = rz - 0.15;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  rainMat = new THREE.LineBasicMaterial({
    color: '#cce6ff',
    transparent: true,
    opacity: 0.58,
  });
  rainLines = new THREE.LineSegments(geo, rainMat);
  rainLines.visible = false;
  parent.add(rainLines);
}

function buildWindMotes(parent) {
  windMotesGroup = new THREE.Group();
  windMotesGroup.visible = false;

  const count = 60;
  windMotesPos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    windMotesPos[i * 3] = (Math.random() - 0.5) * 76;
    windMotesPos[i * 3 + 1] = 0.8 + Math.random() * 11;
    windMotesPos[i * 3 + 2] = (Math.random() - 0.5) * 76;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(windMotesPos, 3));
  const mat = new THREE.PointsMaterial({
    color: '#fff8d4',
    size: 0.36,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  windMotesPoints = new THREE.Points(geo, mat);
  windMotesGroup.add(windMotesPoints);

  windStreaks.length = 0;
  const segs = 10;
  for (let i = 0; i < 8; i++) {
    const arr = new Float32Array((segs + 1) * 3);
    for (let j = 0; j <= segs; j++) {
      const t = j / segs;
      arr[j * 3] = t * 11;
      arr[j * 3 + 1] = Math.sin(t * Math.PI * 2) * 0.35;
      arr[j * 3 + 2] = Math.cos(t * Math.PI) * 0.45;
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const sMat = new THREE.LineBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    const line = new THREE.Line(sGeo, sMat);
    line.position.set(
      (Math.random() - 0.5) * 70,
      1.8 + Math.random() * 9,
      (Math.random() - 0.5) * 70
    );
    windMotesGroup.add(line);
    windStreaks.push({
      line,
      mat: sMat,
      speed: 7 + (i % 4) * 2.2,
      phase: i * 0.9,
      baseY: line.position.y,
    });
  }
  parent.add(windMotesGroup);
}

function buildFireflies(parent) {
  firefliesGroup = new THREE.Group();
  firefliesGroup.visible = false;

  const glowTex = canvasTex(64, 64, (g, w, h) => {
    const grad = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.4, 'rgba(255, 248, 210, 0.72)');
    grad.addColorStop(1, 'rgba(255, 240, 180, 0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  });

  const count = 48;
  firefliesPos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    firefliesPos[i * 3] = (Math.random() - 0.5) * 68;
    firefliesPos[i * 3 + 1] = 0.8 + Math.random() * 8.5;
    firefliesPos[i * 3 + 2] = (Math.random() - 0.5) * 68;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(firefliesPos, 3));
  firefliesMat = new THREE.PointsMaterial({
    map: glowTex,
    color: '#ffe59c',
    size: 0.82,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  firefliesPoints = new THREE.Points(geo, firefliesMat);
  firefliesGroup.add(firefliesPoints);
  parent.add(firefliesGroup);
}

function readAtmUrlParam(name) {
  if (typeof window === 'undefined') return null;
  try {
    const direct = new URLSearchParams(window.location.search).get(name);
    if (direct !== null) return direct;
    const hash = String(window.location.hash || '');
    const qIdx = hash.indexOf('?');
    if (qIdx >= 0) {
      return new URLSearchParams(hash.slice(qIdx)).get(name);
    }
  } catch {
    // 忽略查詢參數解析異常
  }
  return null;
}

export function initAtmosphere() {
  if (initialized) return;
  initialized = true;

  const urlTime = String(readAtmUrlParam('time') || '').trim().toLowerCase();
  if (urlTime === 'live' || TIME_PRESETS[urlTime] !== undefined) {
    timeMode = urlTime;
  }
  const urlWeather = String(readAtmUrlParam('weather') || '').trim().toLowerCase();
  if (urlWeather === 'live' || WEATHER_PRESETS[urlWeather]) {
    weatherMode = urlWeather;
  }

  atmosphereGroup = new THREE.Group();
  atmosphereGroup.name = 'taipei-atmosphere';
  envHandles.scene.add(atmosphereGroup);

  sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(48, 16, 12),
    new THREE.MeshBasicMaterial({ color: '#fff3b8', fog: false })
  );
  sunHalo = new THREE.Mesh(
    new THREE.SphereGeometry(76, 16, 12),
    new THREE.MeshBasicMaterial({
      color: '#ffd984',
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      fog: false,
    })
  );
  moonDisc = new THREE.Mesh(
    new THREE.SphereGeometry(36, 14, 12),
    new THREE.MeshBasicMaterial({ color: '#f5efd4', fog: false })
  );

  atmosphereGroup.add(sunDisc, sunHalo, moonDisc);
  buildWindMotes(atmosphereGroup);
  buildFireflies(atmosphereGroup);
  buildStars(atmosphereGroup);
  buildClouds(atmosphereGroup);
  buildRain(atmosphereGroup);
}

export async function refreshLiveWeather() {
  try {
    liveWeather = await fetchTaipeiLiveWeather();
  } catch {
    liveWeather = getFallbackTaipeiWeather();
  }
  return liveWeather;
}

export function setTimeMode(mode) {
  timeMode = mode === 'live' || TIME_PRESETS[mode] !== undefined ? mode : 'live';
}

export function setWeatherMode(mode) {
  weatherMode = mode === 'live' || WEATHER_PRESETS[mode] ? mode : 'live';
}

function getEffectiveHour() {
  if (timeMode !== 'live' && TIME_PRESETS[timeMode] !== undefined) {
    return TIME_PRESETS[timeMode];
  }
  return getTaipeiClock().hourFloat;
}

function getEffectiveWeather() {
  if (weatherMode !== 'live' && WEATHER_PRESETS[weatherMode]) {
    return {
      ...liveWeather,
      ...WEATHER_PRESETS[weatherMode],
    };
  }
  return liveWeather;
}

function sampleDaylightKeyframe(hourFloat, table = GHIBLI_KEYFRAMES) {
  const h = ((hourFloat % 24) + 24) % 24;
  for (let i = 0; i < table.length - 1; i++) {
    const a = table[i];
    const b = table[i + 1];
    if (h >= a.h && h <= b.h) {
      const t = (h - a.h) / Math.max(0.001, b.h - a.h);
      return { a, b, t };
    }
  }
  return { a: table[3], b: table[3], t: 0 };
}

function updateWindMotes(dt, active, windFactor) {
  if (!windMotesGroup) return;
  windMotesGroup.visible = active;
  if (!active) return;

  if (windMotesPos && windMotesPoints) {
    for (let i = 0; i < windMotesPos.length; i += 3) {
      windMotesPos[i] += (4.8 * windFactor) * dt;
      windMotesPos[i + 1] += Math.sin(elapsedTime * 1.6 + i) * 0.45 * dt;
      windMotesPos[i + 2] += (1.8 * windFactor) * dt;
      if (windMotesPos[i] > 38) windMotesPos[i] = -38;
      if (windMotesPos[i + 2] > 38) windMotesPos[i + 2] = -38;
    }
    windMotesPoints.geometry.attributes.position.needsUpdate = true;
  }

  for (const s of windStreaks) {
    s.line.position.x += s.speed * windFactor * dt;
    s.line.position.y = s.baseY + Math.sin(elapsedTime * 1.3 + s.phase) * 0.55;
    if (s.line.position.x > 42) s.line.position.x = -46;
    s.mat.opacity = 0.14 + 0.16 * (0.5 + 0.5 * Math.sin(elapsedTime * 2.0 + s.phase));
  }
}

function updateFireflies(dt, active, nightFactor) {
  if (!firefliesGroup) return;
  firefliesGroup.visible = active;
  if (!active || !firefliesPos || !firefliesPoints || !firefliesMat) return;

  for (let i = 0; i < firefliesPos.length; i += 3) {
    firefliesPos[i] += Math.cos(elapsedTime * 0.6 + i) * 0.8 * dt;
    firefliesPos[i + 1] += Math.sin(elapsedTime * 1.2 + i * 0.7) * 0.55 * dt;
    firefliesPos[i + 2] += Math.sin(elapsedTime * 0.55 + i) * 0.8 * dt;
    if (firefliesPos[i + 1] < 0.7) firefliesPos[i + 1] = 1.1;
    if (firefliesPos[i + 1] > 9.5) firefliesPos[i + 1] = 8.5;
  }
  firefliesPoints.geometry.attributes.position.needsUpdate = true;
  firefliesMat.color.set(nightFactor > 0.35 ? '#b8ffd8' : '#ffe59c');
  firefliesMat.opacity = (nightFactor > 0.35 ? 0.88 : 0.46) * (0.72 + 0.28 * Math.sin(elapsedTime * 2.4));
}

export function updateAtmosphere(dt = 0, playerX = 0, playerZ = 0, inOutdoor = true) {
  if (!initialized) initAtmosphere();

  elapsedTime += dt;
  updateThemeTimeUniform(elapsedTime);

  atmosphereGroup.position.set(playerX, 0, playerZ);
  atmosphereGroup.visible = Boolean(inOutdoor);
  if (!inOutdoor) {
    updateThemeLightUniforms([0.35, 0.85, 0.4], '#ffffff', 1.0);
    updateThemeWeatherUniforms({ wetness: 0, aerialStrength: 0 });
    updatePostProcessAtmosphere({ sunVisibility: 0 });
    return { nightFactor: 0, envBrightness: 1 };
  }

  const theme = getActiveTheme();
  const atmCfg = theme.atmosphere || {};
  const keyframeSet = atmCfg.keyframeSet || 'ghibli';
  const useCumulus = Boolean(atmCfg.cumulusEnabled);
  const table = KEYFRAME_TABLES[keyframeSet] || GHIBLI_KEYFRAMES;
  const hourFloat = getEffectiveHour();
  const wx = getEffectiveWeather();
  const { a, b, t } = sampleDaylightKeyframe(hourFloat, table);
  const nightFactor = a.night + (b.night - a.night) * t;
  lastNightFactor = nightFactor;

  const isRain = wx.condition === 'rain' || wx.condition === 'storm';
  const isOvercast = isRain || wx.condition === 'cloudy' || wx.condition === 'fog';
  const overcastAmt = isRain ? 0.55 : isOvercast ? 0.35 : 0;

  // 1. 天空穹頂與霧效漸層插值
  const { skyMat, hemiLight, sunLight, scene } = envHandles;
  lerpColorHex(a.top, b.top, t, skyMat.uniforms.topColor.value);
  lerpColorHex(a.mid, b.mid, t, skyMat.uniforms.midColor.value);
  lerpColorHex(a.hor, b.hor, t, skyMat.uniforms.horizonColor.value);
  lerpColorHex(a.fog, b.fog, t, scene.fog.color);

  if (overcastAmt > 0) {
    cTmp.set(nightFactor > 0.5 ? '#263047' : '#8e9eb0');
    skyMat.uniforms.topColor.value.lerp(cTmp, overcastAmt);
    skyMat.uniforms.midColor.value.lerp(cTmp, overcastAmt * 0.9);
    skyMat.uniforms.horizonColor.value.lerp(cTmp, overcastAmt * 0.75);
    scene.fog.color.lerp(cTmp, overcastAmt * 0.75);
  }

  const clearNear = atmCfg.clearFogNear ?? 180;
  const clearFar = atmCfg.clearFogFar ?? 1250;
  scene.fog.near = isRain ? 95 : wx.condition === 'fog' ? 70 : clearNear;
  scene.fog.far = isRain ? 720 : wx.condition === 'fog' ? 560 : clearFar;

  // 2. 日月軌道與陰影主光源
  const sunAngle = ((hourFloat - 6) / 12) * Math.PI; // 0 = 東升, π/2 = 正午, π = 西落
  const orbitDist = 1480;
  const sunX = Math.cos(sunAngle) * orbitDist * -0.95;
  const sunY = Math.sin(sunAngle) * orbitDist;
  const sunZ = -380;

  sunDisc.position.set(sunX, sunY, sunZ);
  sunHalo.position.copy(sunDisc.position);
  sunDisc.visible = sunY > -90 && !isRain;
  sunHalo.visible = sunDisc.visible;

  moonDisc.position.set(-sunX, -sunY, -sunZ * 0.6);
  moonDisc.visible = -sunY > -60 && !isRain;

  lerpColorHex(a.hemiSky, b.hemiSky, t, hemiLight.color);
  lerpColorHex(a.hemiGnd, b.hemiGnd, t, hemiLight.groundColor);
  hemiLight.intensity = (a.hemiInt + (b.hemiInt - a.hemiInt) * t) * (isRain ? 0.9 : 1);

  lerpColorHex(a.sunCol, b.sunCol, t, sunLight.color);
  let sunInt = (a.sunInt + (b.sunInt - a.sunInt) * t) * (isRain ? 0.84 : isOvercast ? 0.92 : 1);

  if (wx.condition === 'storm') {
    lightningTimer -= dt;
    if (lightningTimer <= 0) {
      lightningTimer = 4 + Math.random() * 8;
      sunInt += 1.4;
    }
  }
  sunLight.intensity = sunInt;
  const envBrightness = Math.max(0.45, Math.min(1, (sunInt + hemiLight.intensity) / (1.65 + 0.88)));

  // 更新天空太陽散射、地平線輝光與新海誠晴空積雲／飛機雲 uniforms
  const skySunDir = sunY > -90 ? sunDisc.position : moonDisc.position;
  skyMat.uniforms.uSunDir.value.copy(skySunDir).normalize();
  skyMat.uniforms.uSunGlowColor.value.copy(sunLight.color);
  skyMat.uniforms.uSunGlowStrength.value = (atmCfg.sunGlowStrength ?? 0.0) * (isRain ? 0.15 : isOvercast ? 0.45 : 1.0);
  skyMat.uniforms.uHorizonGlowColor.value.copy(skyMat.uniforms.horizonColor.value);
  skyMat.uniforms.uHorizonGlowStrength.value = (atmCfg.horizonGlowStrength ?? 0.0) * (isRain ? 0.2 : 1.0);

  const isShinkaiSky = atmCfg.skyStyle === 'shinkai';
  skyMat.uniforms.uShinkaiSky.value = isShinkaiSky ? 1.0 : 0.0;
  skyMat.uniforms.uTime.value = elapsedTime;
  const rawCover01 = Math.max(0.18, Math.min(0.96, (wx.cloudCover ?? 24) / 100));
  skyMat.uniforms.uCloudCover.value = isRain ? 0.92 : isOvercast ? 0.72 : Math.max(0.24, Math.min(0.48, rawCover01));
  skyMat.uniforms.uContrailStrength.value =
    isShinkaiSky && !isRain && !isOvercast && nightFactor < 0.45 ? 0.85 : 0.0;

  const isSunset = hourFloat > 16.4 && hourFloat < 18.8;
  skyMat.uniforms.uCloudSunColor.value.set(
    isRain ? '#95a3b5' : nightFactor > 0.6 ? '#6b84bd' : isSunset ? '#ffdbc2' : '#fffdf7'
  );
  skyMat.uniforms.uCloudShadowColor.value.set(
    isRain ? '#536278' : nightFactor > 0.6 ? '#2d3b66' : isSunset ? '#8e5992' : '#6c8fd4'
  );

  const wetness = isRain ? 0.85 : isOvercast ? 0.16 : 0.06;
  updateThemeWeatherUniforms({
    wetness,
    aerialColor: scene.fog.color,
    aerialStrength: theme.toonShader?.aerialStrength ?? 0.0,
  });

  // 陰影方向隨太陽／月亮位置平滑移動（保持一定仰角避免影長過度拉長）
  const activePos = sunY >= 80 ? sunDisc.position : moonDisc.position;
  const len = Math.max(1, Math.hypot(activePos.x, activePos.z));
  const shadowDirX = (activePos.x / len) * 58;
  const shadowDirZ = (activePos.z / len) * 58;
  const shadowY = Math.max(38, Math.min(82, Math.abs(activePos.y) * 0.06 + 34));
  updateSunTarget(playerX, playerZ, [shadowDirX, shadowY, shadowDirZ]);
  cTmp.set(
    nightFactor > 0.55
      ? '#9dbce8'
      : hourFloat > 16.5 && hourFloat < 18.8
        ? '#ffdcb8'
        : '#ffffff'
  );
  updateThemeLightUniforms([shadowDirX, shadowY, shadowDirZ], cTmp, envBrightness);

  // 投影太陽至螢幕空間提供給後處理 GodRays 與 Lens Flare
  if (sunDisc.visible) {
    sunWorldVec.copy(sunDisc.position).add(atmosphereGroup.position);
    camera.getWorldDirection(sunForwardVec);
    toSunVec.copy(sunWorldVec).sub(camera.position).normalize();
    const facing = toSunVec.dot(sunForwardVec);
    sunWorldVec.project(camera);
    const sunScreenX = Math.max(-0.35, Math.min(1.35, sunWorldVec.x * 0.5 + 0.5));
    const sunScreenY = Math.max(-0.35, Math.min(1.35, sunWorldVec.y * 0.5 + 0.5));
    const sunVis =
      facing > 0.15
        ? smoothstepVal(0.15, 0.55, facing) * (isOvercast ? 0.35 : 1.0)
        : 0;
    updatePostProcessAtmosphere({
      sunScreenPos: [sunScreenX, sunScreenY],
      sunVisibility: sunVis,
      sunColor: sunLight.color,
    });
  } else {
    updatePostProcessAtmosphere({ sunVisibility: 0 });
  }

  // 3. 夜間星空與主題專屬大氣裝飾（空月星環、流星、曠野風塵、夏日螢火蟲）
  if (starMat) {
    starMat.opacity = Math.max(0, (nightFactor - 0.35) * (isOvercast ? 0.25 : 1.15));
    starField.visible = starMat.opacity > 0.02;
  }
  const windFactor = Math.max(0.4, (wx.windKmh || 10) / 10);
  updateWindMotes(dt, Boolean(atmCfg.windMotesEnabled) && !isRain, windFactor);
  updateFireflies(dt, Boolean(atmCfg.firefliesEnabled) && !isRain, nightFactor);

  // 4. 吉卜力手繪／厚塗積雨雲群
  const cloudColor =
    isRain ? (nightFactor > 0.5 ? '#48546b' : '#9aa7b8') : nightFactor > 0.6 ? '#4f5e82' : hourFloat > 16.5 && hourFloat < 18.8 ? '#ffd3b5' : '#ffffff';
  for (const m of cloudMats) {
    m.color.set(cloudColor);
  }
  const isDramaticCloud = atmCfg.cloudStyle === 'dramatic';
  const cumTopColor = isRain
    ? '#9aa6b5'
    : nightFactor > 0.6
      ? (isDramaticCloud ? '#6e85bd' : '#6a82ad')
      : hourFloat > 16.5 && hourFloat < 18.8
        ? (isDramaticCloud ? '#ffd5b5' : '#ffe2c2')
        : (isDramaticCloud ? '#fffdf7' : '#fffdf2');
  const cumBaseColor = isRain
    ? '#6c7a8d'
    : nightFactor > 0.6
      ? (isDramaticCloud ? '#3a4875' : '#435578')
      : hourFloat > 16.5 && hourFloat < 18.8
        ? (isDramaticCloud ? '#8e558a' : '#cfa2ae')
        : (isDramaticCloud ? '#7f96cc' : '#b8cde6');
  for (const m of cumulusTopMats) m.color.set(cumTopColor);
  for (const m of cumulusBaseMats) m.color.set(cumBaseColor);

  const effectiveCloudCover = Math.max(wx.cloudCover ?? 40, atmCfg.cloudFloor ?? 0);
  for (const c of clouds) {
    c.celGroup.visible = !useCumulus;
    c.cumulusGroup.visible = useCumulus;
    c.group.visible = c.threshold <= effectiveCloudCover;
    if (c.group.visible) {
      c.group.position.x += c.speed * windFactor * dt;
      if (c.group.position.x > 460) c.group.position.x = -460;
    }
  }

  // 5. 雨景粒子
  if (rainLines && rainPositions) {
    rainLines.visible = isRain;
    if (isRain) {
      const fallSpeed = 28;
      for (let i = 0; i < rainPositions.length; i += 6) {
        rainPositions[i + 1] -= fallSpeed * dt;
        rainPositions[i + 4] -= fallSpeed * dt;
        if (rainPositions[i + 1] < 0) {
          const ry = 36 + Math.random() * 10;
          rainPositions[i + 1] = ry;
          rainPositions[i + 4] = ry - 1.65;
        }
      }
      rainLines.geometry.attributes.position.needsUpdate = true;
    }
  }

  return { nightFactor, envBrightness };
}

export function getAtmosphereStatus() {
  const hourFloat = getEffectiveHour();
  const wx = getEffectiveWeather();
  const clockText =
    timeMode === 'live'
      ? getTaipeiClock().timeText
      : `${String(Math.floor(hourFloat)).padStart(2, '0')}:${String(Math.round((hourFloat % 1) * 60)).padStart(2, '0')}`;
  return {
    timeText: clockText,
    phaseLabel: phaseLabelFor(hourFloat),
    weatherLabel: wx.label,
    temperatureC: wx.temperatureC,
    cloudCover: Math.round(wx.cloudCover ?? 0),
    source: weatherMode === 'live' ? wx.source : 'manual',
    timeMode,
    weatherMode,
    nightFactor: lastNightFactor,
  };
}
