/**
 * 主角物理與動態替換控制：支援上下左右 / WASD 移動、跳躍、碰撞、高度跟隨與即時切換主角模型
 */
import * as THREE from 'three';
import { scene } from '../core/engine.js';
import { GAME_CONFIG, getVictoryConfig } from '../core/game-config.js';
import { isGodModeUri } from '../core/god-mode.js';
import { state } from '../core/state.js';
import { keys } from '../core/input.js';
import { resolveCollision } from '../core/collision.js';
import { getActiveHeightAt, registerPlayerRoot } from '../core/rooms.js';
import { CHAR_OUT, OUT, PLAYER_GRAD, PLAYER_OUT, basic, mk, toon } from '../render/kit.js';
import { DEFAULT_PLAYER_MODEL_ID, getPlayerModel } from './player-models/index.js';

const PLAYER_MODEL_STORAGE_KEY = 'simple_rpg_engine.player_model.v1';

let root = null;
let currentDef = null;
let currentRig = null;
let walkPhase = 0;
let cheerPhase = 0;
const UNIT_SCALE = new THREE.Vector3(1, 1, 1);
let birthdayCakeGroup = null;
const birthdayCakeFlames = [];

function ensureBirthdayCakeGroup() {
  if (birthdayCakeGroup) return birthdayCakeGroup;
  const g = new THREE.Group();
  g.name = 'victory-birthday-cake';
  g.position.set(0.92, 0, 0.42);
  g.visible = false;

  const plateMat = toon('#fff2cf');
  const spongeMat = toon('#ffe2a8');
  const creamMat = toon('#fff7ec');
  const icingMat = toon('#ff98b5');
  const berryMat = toon('#e85370');
  const candleColors = ['#5ca4ea', '#73c68c', '#ffb627'];
  const flameOuterMat = basic({ color: '#ffcf33' });
  const flameInnerMat = basic({ color: '#fff9db' });

  mk(new THREE.CylinderGeometry(0.44, 0.36, 0.05, 18), plateMat, 0, 0.025, 0, { out: 0.012, parent: g });
  mk(new THREE.CylinderGeometry(0.35, 0.35, 0.24, 18), spongeMat, 0, 0.17, 0, { out: 0.014, parent: g });
  mk(new THREE.CylinderGeometry(0.365, 0.365, 0.075, 18), icingMat, 0, 0.29, 0, { out: 0.01, parent: g });

  mk(new THREE.CylinderGeometry(0.24, 0.24, 0.20, 18), creamMat, 0, 0.42, 0, { out: 0.012, parent: g });
  mk(new THREE.CylinderGeometry(0.252, 0.252, 0.06, 18), icingMat, 0, 0.52, 0, { out: 0.01, parent: g });

  const berryGeo = new THREE.SphereGeometry(0.036, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    mk(berryGeo, berryMat, Math.cos(ang) * 0.29, 0.335, Math.sin(ang) * 0.29, {
      out: 0.008,
      parent: g,
    });
  }

  const candleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.16, 10);
  const flameGeo = new THREE.SphereGeometry(0.032, 8, 6);
  const flameCoreGeo = new THREE.SphereGeometry(0.018, 8, 6);
  const candlePositions = [
    [-0.08, 0.63, 0.04],
    [0.0, 0.65, -0.06],
    [0.09, 0.63, 0.04],
  ];
  candlePositions.forEach(([cx, cy, cz], idx) => {
    mk(candleGeo, toon(candleColors[idx % candleColors.length]), cx, cy, cz, {
      out: 0.008,
      parent: g,
    });
    const flame = mk(flameGeo, flameOuterMat, cx, cy + 0.115, cz, {
      cast: false,
      receive: false,
      parent: g,
    });
    flame.scale.set(0.85, 1.35, 0.85);
    mk(flameCoreGeo, flameInnerMat, 0, -0.004, 0, {
      cast: false,
      receive: false,
      parent: flame,
    });
    birthdayCakeFlames.push(flame);
  });

  if (root) root.add(g);
  birthdayCakeGroup = g;
  return g;
}
let playerToonMats = [];
let lastEnvBrightness = 1;
let explicitModelPreference = false;
const modelListeners = new Set();

function safeGetStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // 忽略儲存存取異常
  }
  return null;
}

function readPlayerSearchParam() {
  if (typeof window === 'undefined') return null;
  try {
    const direct = new URLSearchParams(window.location.search).get('player');
    if (direct !== null) return direct;
    const hash = String(window.location.hash || '');
    const qIdx = hash.indexOf('?');
    if (qIdx >= 0) {
      return new URLSearchParams(hash.slice(qIdx)).get('player');
    }
  } catch {
    // 忽略查詢參數解析異常
  }
  return null;
}

function notifyPlayerModelListeners(modelId) {
  for (const fn of modelListeners) {
    try {
      fn(modelId);
    } catch (err) {
      console.error('[player] 主角模型訂閱回呼錯誤：', err);
    }
  }
}

export function subscribePlayerModel(fn) {
  if (typeof fn !== 'function') return () => {};
  modelListeners.add(fn);
  return () => modelListeners.delete(fn);
}

export function hasExplicitPlayerModelPreference() {
  return explicitModelPreference;
}

export function initPlayerModelPreference() {
  const allowLocalOverride = isGodModeUri();
  const urlId = String(readPlayerSearchParam() || '').trim();
  const savedId = String(safeGetStorage()?.getItem(PLAYER_MODEL_STORAGE_KEY) || '').trim();
  const fallbackId = GAME_CONFIG.player?.defaultModelId || DEFAULT_PLAYER_MODEL_ID;

  let chosenId = fallbackId;
  if (urlId && getPlayerModel(urlId)) {
    chosenId = urlId;
    explicitModelPreference = true;
  } else if (allowLocalOverride && savedId && getPlayerModel(savedId)) {
    chosenId = savedId;
    explicitModelPreference = true;
  } else {
    explicitModelPreference = false;
  }

  const def = getPlayerModel(chosenId) || getPlayerModel(DEFAULT_PLAYER_MODEL_ID);
  if (def) {
    state.playerModelId = def.id;
  }
  return state.playerModelId;
}

export function setPlayerModelPreference(modelId, { persist = true } = {}) {
  const def = swapPlayerModel(modelId);
  if (!def) return null;
  explicitModelPreference = true;
  if (persist) {
    try {
      safeGetStorage()?.setItem(PLAYER_MODEL_STORAGE_KEY, def.id);
    } catch {
      // 忽略寫入異常
    }
  }
  return def;
}

const DUST_GEO = new THREE.SphereGeometry(0.18, 8, 6);
const STREAK_GEO = new THREE.BoxGeometry(0.035, 0.035, 0.9);
const dustPool = [];
const speedStreaks = [];
let dustTimer = 0;
let dustCursor = 0;
let dustSide = 1;

function angleLerp(current, target, t) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * t;
}

function isolatePlayerMaterials(group) {
  for (const oldMat of playerToonMats) {
    oldMat.dispose?.();
  }
  playerToonMats = [];
  if (!group) return;

  const envComp = 0.08 + (1 - lastEnvBrightness) * 0.56;
  const cloneCache = new Map();
  group.traverse((child) => {
    if (!child.isMesh || !child.material) return;
    child.receiveShadow = false; // 主角不接受環境陰影壓暗

    const mats = Array.isArray(child.material) ? child.material : [child.material];
    const nextMats = mats.map((m) => {
      if (m === OUT || m === CHAR_OUT) return PLAYER_OUT;
      if (!m || !m.isMeshToonMaterial || m.side === THREE.BackSide) return m;
      if (cloneCache.has(m)) return cloneCache.get(m);

      const cloned = m.clone();
      // 清除可能從共用 toon() 繼承的世界主題著色器回呼，確保主角與主題徹底脫鉤
      cloned.onBeforeCompile = THREE.Material.prototype.onBeforeCompile;
      cloned.customProgramCacheKey = THREE.Material.prototype.customProgramCacheKey;

      const origColor = m.userData?.baseColor?.isColor ? m.userData.baseColor.clone() : m.color.clone();
      cloned.userData = {
        ...(cloned.userData || {}),
        baseColor: origColor,
        themeHooked: false,
        playerDecoupled: true,
      };
      delete cloned.userData.craftzColors;

      cloned.gradientMap = PLAYER_GRAD;
      cloned.color.copy(origColor);
      cloned.emissive.copy(origColor);
      if (cloned.map) cloned.emissiveMap = cloned.map;
      cloned.emissiveIntensity = envComp;
      cloned.needsUpdate = true;

      cloneCache.set(m, cloned);
      playerToonMats.push(cloned);
      return cloned;
    });
    child.material = Array.isArray(child.material) ? nextMats : nextMats[0];
  });
}

export function refreshPlayerTheme() {
  // 主角外觀與世界主題完全脫鉤，僅確保材質維持原始顏色設定
  for (const m of playerToonMats) {
    if (m?.userData?.baseColor) {
      m.color.copy(m.userData.baseColor);
      m.emissive.copy(m.userData.baseColor);
    }
  }
}

export function setPlayerEnvCompensation(envBrightness = 1) {
  lastEnvBrightness = Math.max(0.35, Math.min(1, envBrightness));
  const comp = 0.08 + (1 - lastEnvBrightness) * 0.56;
  for (const m of playerToonMats) {
    m.emissiveIntensity = comp;
  }
}

export function swapPlayerModel(modelId = state.playerModelId) {
  const def = getPlayerModel(modelId || DEFAULT_PLAYER_MODEL_ID);
  if (!def) {
    console.error(`[player] 找不到可用的主角模型：${modelId}`);
    return null;
  }

  if (currentRig?.group && root) {
    root.remove(currentRig.group);
  }

  currentDef = def;
  currentRig = def.build();
  state.playerModelId = def.id;
  isolatePlayerMaterials(currentRig?.group);

  if (root && currentRig?.group) {
    root.add(currentRig.group);
  }
  notifyPlayerModelListeners(def.id);
  return def;
}

export function createPlayer() {
  root = new THREE.Group();
  root.name = 'player';
  root.userData.noOcc = true;

  // 腳底圓形淡淡陰影提示（幫助跳躍落地對位）
  const shadowMat = new THREE.MeshBasicMaterial({
    color: '#232a4d',
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  const footDisc = new THREE.Mesh(new THREE.CircleGeometry(0.42, 16), shadowMat);
  footDisc.rotation.x = -Math.PI / 2;
  footDisc.position.y = 0.02;
  root.add(footDisc);

  swapPlayerModel(state.playerModelId);

  // 賽璐珞加速煙塵粒子池（加入世界場景）與左右速度線
  dustPool.length = 0;
  for (let i = 0; i < 10; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#fff8ec',
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(DUST_GEO, mat);
    mesh.visible = false;
    scene.add(mesh);
    dustPool.push({ mesh, mat, life: 0, maxLife: 0.42, vx: 0, vy: 0, vz: 0 });
  }

  speedStreaks.length = 0;
  for (const [sx, sy, sz] of [
    [-0.48, 0.72, -0.55],
    [0.48, 0.72, -0.55],
  ]) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const streak = new THREE.Mesh(STREAK_GEO, mat);
    streak.position.set(sx, sy, sz);
    streak.visible = false;
    root.add(streak);
    speedStreaks.push({ mesh: streak, mat, baseX: sx, baseY: sy, baseZ: sz });
  }

  root.position.set(state.player.x, state.player.y, state.player.z);
  root.rotation.y = state.player.yaw;
  scene.add(root);
  registerPlayerRoot(root);
  return root;
}

export function getPlayerRoot() {
  return root;
}

export function updatePlayer(dt) {
  if (!root) return;

  const p = state.player;
  const controlsLocked =
    Boolean(state.dialog) || !state.gameStarted || Boolean(state.celebrating);

  // 依攝影機水平偏航角換算「前後左右」移動方向（結合鍵盤與行動裝置虛擬搖桿，對話開啟、未開始或通關慶祝時暫停移動）
  let forward = 0;
  let right = 0;
  if (!controlsLocked) {
    if (keys.has('ArrowUp') || keys.has('KeyW')) forward += 1;
    if (keys.has('ArrowDown') || keys.has('KeyS')) forward -= 1;
    if (keys.has('ArrowRight') || keys.has('KeyD')) right += 1;
    if (keys.has('ArrowLeft') || keys.has('KeyA')) right -= 1;
    forward += state.input?.joyY || 0;
    right += state.input?.joyX || 0;
  }

  const inRoom = state.currentRoom !== 'world';
  const sprinting = keys.has('ShiftLeft') || keys.has('ShiftRight') || Boolean(state.input?.touchSprint);
  const joyMag = Math.min(1, Math.hypot(state.input?.joyX || 0, state.input?.joyY || 0));
  const rawMag = Math.hypot(forward, right);
  const moveScale = keys.has('ArrowUp') || keys.has('ArrowDown') || keys.has('ArrowLeft') || keys.has('ArrowRight') || keys.has('KeyW') || keys.has('KeyS') || keys.has('KeyA') || keys.has('KeyD')
    ? 1
    : joyMag > 0.08
      ? joyMag
      : 0;
  const speed = inRoom
    ? sprinting
      ? 11
      : 5.8
    : sprinting
      ? 22
      : 8.5;
  p.moving = rawMag > 0.08 && moveScale > 0;
  p.sprinting = p.moving && sprinting;
  p.sprintBlend = p.sprintBlend + ((p.sprinting ? 1 : 0) - (p.sprintBlend || 0)) * Math.min(1, dt * 9);

  if (p.moving) {
    const nf = forward / rawMag;
    const nr = right / rawMag;

    const camYaw = state.camera.yaw;
    const dirX = -Math.sin(camYaw) * nf + Math.cos(camYaw) * nr;
    const dirZ = -Math.cos(camYaw) * nf - Math.sin(camYaw) * nr;

    const moveDist = speed * moveScale * dt;
    const substeps = Math.max(1, Math.ceil(moveDist / 0.75));
    const stepX = (dirX * moveDist) / substeps;
    const stepZ = (dirZ * moveDist) / substeps;
    let curX = p.x;
    let curZ = p.z;
    for (let i = 0; i < substeps; i++) {
      const resolved = resolveCollision(curX + stepX, curZ + stepZ, 0.42, p.y);
      curX = resolved.x;
      curZ = resolved.z;
    }
    p.x = curX;
    p.z = curZ;

    const targetYaw = Math.atan2(dirX, dirZ);
    p.yaw = angleLerp(p.yaw, targetYaw, Math.min(1, dt * 14));
  }

  // 跳躍與重力（支援空白鍵與行動裝置跳躍按鈕）
  const wantsJump = keys.has('Space') || Boolean(state.input?.touchJump);
  if (state.input) state.input.touchJump = false;
  if (!controlsLocked && wantsJump && p.grounded) {
    p.vy = 7.2;
    p.grounded = false;
  }

  p.vy -= 20 * dt;
  p.y += p.vy * dt;

  const floorY = getActiveHeightAt(p.x, p.z, p.y);
  if (p.y <= floorY) {
    p.y = floorY;
    p.vy = 0;
    p.grounded = true;
  } else if (p.grounded && p.y - floorY <= 0.65) {
    // 沿樓梯往下走時平滑貼齊階面
    p.y = floorY;
    p.vy = 0;
  } else if (p.grounded && floorY - p.y <= 0.45) {
    p.y = floorY;
  }

  root.position.set(p.x, p.y, p.z);
  root.rotation.y = p.yaw;

  // 更新加速煙塵粒子與速度線特效
  const sb = p.sprintBlend || 0;
  const allowOutdoorVfx = state.currentRoom === 'world';
  if (allowOutdoorVfx && p.grounded && sb > 0.35 && p.moving) {
    dustTimer += dt;
    if (dustTimer >= 0.065) {
      dustTimer = 0;
      const item = dustPool[dustCursor];
      dustCursor = (dustCursor + 1) % dustPool.length;
      if (item) {
        dustSide *= -1;
        const sinY = Math.sin(p.yaw);
        const cosY = Math.cos(p.yaw);
        item.mesh.position.set(
          p.x - sinY * 0.45 + cosY * dustSide * 0.22,
          p.y + 0.14,
          p.z - cosY * 0.45 - sinY * dustSide * 0.22
        );
        item.vx = -sinY * (1.2 + Math.random() * 0.9);
        item.vy = 0.85 + Math.random() * 0.55;
        item.vz = -cosY * (1.2 + Math.random() * 0.9);
        item.maxLife = 0.38;
        item.life = item.maxLife;
        item.mesh.scale.setScalar(0.65);
        item.mesh.visible = true;
      }
    }
  } else {
    dustTimer = 0;
  }

  for (const item of dustPool) {
    if (!allowOutdoorVfx || item.life <= 0) {
      item.mesh.visible = false;
      item.life = 0;
      continue;
    }
    item.life -= dt;
    if (item.life <= 0) {
      item.mesh.visible = false;
      continue;
    }
    const progress = 1 - item.life / item.maxLife;
    item.mesh.position.x += item.vx * dt;
    item.mesh.position.y += item.vy * dt;
    item.mesh.position.z += item.vz * dt;
    const sc = 0.65 + progress * 1.15;
    item.mesh.scale.setScalar(sc);
    item.mat.opacity = 0.72 * (1 - progress);
  }

  const streakOpacity = allowOutdoorVfx && sb > 0.35 ? ((sb - 0.35) / 0.65) * 0.48 : 0;
  for (let i = 0; i < speedStreaks.length; i++) {
    const sItem = speedStreaks[i];
    if (streakOpacity <= 0.02) {
      sItem.mesh.visible = false;
      continue;
    }
    sItem.mesh.visible = true;
    const pulse = 0.8 + 0.3 * Math.sin(walkPhase * 1.6 + i * 2.1);
    sItem.mesh.scale.set(1, 1, 0.75 + sb * 0.55 * pulse);
    sItem.mesh.position.set(
      sItem.baseX,
      sItem.baseY + Math.sin(walkPhase + i) * 0.04,
      sItem.baseZ - 0.12 * pulse
    );
    sItem.mat.opacity = streakOpacity;
  }

  // 全任務通關慶祝：雙手高舉歡呼跳躍動畫（專屬室內慶祝舞台改由 celebration-stage 呈現大蛋糕，其餘情況於腳邊顯示 3D 小蛋糕）
  if (state.celebrating) {
    cheerPhase += dt * 7.5;
    const vCfg = getVictoryConfig();
    const hasDedicatedStage = Boolean(vCfg?.stage?.roomId && state.currentRoom === vCfg.stage.roomId);
    const isBirthday = vCfg.style === 'birthday' && !hasDedicatedStage;
    if (isBirthday) {
      const cake = ensureBirthdayCakeGroup();
      if (cake.parent !== root && root) root.add(cake);
      cake.visible = true;
      cake.position.y = 0.04 + Math.sin(cheerPhase * 0.5) * 0.03;
      cake.rotation.y = Math.sin(cheerPhase * 0.25) * 0.18;
      birthdayCakeFlames.forEach((flame, idx) => {
        const f = 0.88 + Math.sin(cheerPhase * 2.4 + idx * 1.9) * 0.2;
        flame.scale.set(0.85 * f, 1.35 * f, 0.85 * f);
        flame.rotation.z = Math.sin(cheerPhase * 1.7 + idx) * 0.15;
      });
    } else if (birthdayCakeGroup) {
      birthdayCakeGroup.visible = false;
    }

    if (currentRig) {
      const { bodyPivot, leftLeg, rightLeg, leftArm, rightArm, tail } = currentRig;
      const hop = Math.abs(Math.sin(cheerPhase));
      const wave = Math.sin(cheerPhase * 2) * 0.24;
      const sway = Math.sin(cheerPhase * 0.5) * 0.1;
      if (leftArm) {
        leftArm.rotation.z = -2.45 - wave;
        leftArm.rotation.x = -0.35 + Math.sin(cheerPhase) * 0.18;
      }
      if (rightArm) {
        rightArm.rotation.z = 2.45 + wave;
        rightArm.rotation.x = -0.35 - Math.sin(cheerPhase) * 0.18;
      }
      if (leftLeg) leftLeg.rotation.x = Math.sin(cheerPhase) * 0.26;
      if (rightLeg) rightLeg.rotation.x = -Math.sin(cheerPhase) * 0.26;
      if (bodyPivot) {
        bodyPivot.position.y = hop * 0.34;
        bodyPivot.rotation.z = sway;
        bodyPivot.rotation.x = -0.06 + hop * 0.08;
        bodyPivot.rotation.y = Math.sin(cheerPhase * 0.5) * 0.14;
        bodyPivot.scale.set(1 - hop * 0.06, 1 + hop * 0.09, 1 - hop * 0.06);
      }
      if (tail) {
        tail.position.x = Math.sin(cheerPhase * 2.5) * 0.06;
      }
    }
    return;
  } else if (birthdayCakeGroup) {
    birthdayCakeGroup.visible = false;
  }

  // 若主角模型有自訂 animate() 則優先呼叫；否則套用預設雙足擺臂動畫
  if (typeof currentDef?.animate === 'function') {
    currentDef.animate(dt, p, currentRig);
    return;
  }

  if (!currentRig) return;
  const { bodyPivot, leftLeg, rightLeg, leftArm, rightArm } = currentRig;

  if (p.moving && p.grounded) {
    walkPhase += dt * (12 + sb * 11);
    const s = Math.sin(walkPhase);
    const swing = s * (0.65 + sb * 0.45);
    if (leftLeg) leftLeg.rotation.x = swing;
    if (rightLeg) rightLeg.rotation.x = -swing;
    if (leftArm) {
      leftArm.rotation.x = -swing * 0.85 - sb * 0.25;
      leftArm.rotation.z *= 0.8;
    }
    if (rightArm) {
      rightArm.rotation.x = swing * 0.85 - sb * 0.25;
      rightArm.rotation.z *= 0.8;
    }
    if (bodyPivot) {
      bodyPivot.position.y = Math.abs(s) * (0.05 + sb * 0.06);
      bodyPivot.rotation.x = sb * 0.28;
      bodyPivot.rotation.y = s * sb * 0.09;
      bodyPivot.rotation.z *= 0.8;
      bodyPivot.scale.lerp(UNIT_SCALE, Math.min(1, dt * 10));
    }
  } else {
    walkPhase += dt * 2.5;
    if (leftLeg) leftLeg.rotation.x *= 0.8;
    if (rightLeg) rightLeg.rotation.x *= 0.8;
    if (leftArm) {
      leftArm.rotation.x *= 0.8;
      leftArm.rotation.z *= 0.8;
    }
    if (rightArm) {
      rightArm.rotation.x *= 0.8;
      rightArm.rotation.z *= 0.8;
    }
    if (bodyPivot) {
      bodyPivot.position.y = Math.sin(walkPhase) * 0.015;
      bodyPivot.rotation.x *= 0.8;
      bodyPivot.rotation.y *= 0.8;
      bodyPivot.rotation.z *= 0.8;
      bodyPivot.scale.lerp(UNIT_SCALE, Math.min(1, dt * 10));
    }
  }
}
