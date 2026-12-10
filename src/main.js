/**
 * 主進入點：初始化渲染引擎、主要場景、物件與室內房間、OSM 選取器、主角與主迴圈
 */
import * as THREE from 'three';
import './ui/styles.css';
import {
  camera,
  mountEngine,
  renderActiveScene,
  renderer,
  setPostProcessActive,
  syncPostProcessTheme,
} from './core/engine.js';
import { applyRenderTheme } from './render/kit.js';
import {
  getActiveTheme,
  getEffectiveNpcStyle,
  initWorldTheme,
  isPostProcessEnabled,
  setActiveTheme,
  setNpcStylePreference,
  setPostProcessEnabled,
  subscribeWorldTheme,
} from './render/themes/index.js';
import {
  getAtmosphereStatus,
  initAtmosphere,
  refreshLiveWeather,
  setTimeMode,
  setWeatherMode,
  updateAtmosphere,
} from './core/atmosphere.js';
import {
  GAME_CONFIG,
  getDefaultCameraConfig,
  getScreenshotPrefix,
  getStartPosition,
  getVictoryConfig,
  isVictoryConditionMet,
} from './core/game-config.js';
import { state } from './core/state.js';
import { isGodModeUri } from './core/god-mode.js';
import { initInput, syncDeviceInputMode } from './core/input.js';
import { isAutoLandscapeActive, mapClientOffsetFromRectCenter } from './core/fullscreen.js';
import { APP_VERSION } from './core/version.js';
import * as saveStore from './core/save-store.js';
import { clearSave, loadSave, writeSave } from './core/save-store.js';
import {
  clearRoomProps,
  enterRoom,
  exitRoom,
  exportRoomPropsSnippet,
  getActiveHeightAt,
  getActiveScene,
  getActiveZoneAt,
  getCurrentFloorKey,
  getRoom,
  getRoomCameraBounds,
  initRooms,
  placeRoomProp,
  setRoomTransitionHandler,
  switchRoomFloor,
  undoRoomProp,
  updateActiveRoom,
} from './core/rooms.js';
import {
  highlightOsmBuilding,
  mainScene,
  pickOsmBuilding,
  rayPickOsmBuilding,
  setGridVisible,
} from './world/scene/index.js';
import { clampPointToModeledZones, findZoneAtPoint } from './world/scene/data/zones-manifest.js';
import { openMrtTransferDialog } from './world/scene/data/taipei-mrt.js';
import { buildAllObjects, discoverObjects } from './world/objects/index.js';
import { discoverNpcs } from './world/npcs/index.js';
import { discoverQuests } from './world/quests/index.js';
import { registeredObjects, setMainScene, updateObjects } from './world/registry.js';
import {
  createPlayer,
  getPlayerRoot,
  hasExplicitPlayerModelPreference,
  initPlayerModelPreference,
  refreshPlayerTheme,
  setPlayerEnvCompensation,
  setPlayerModelPreference,
  updatePlayer,
} from './actors/player.js';
import {
  mountBirthdayPartyProps,
  unmountBirthdayPartyProps,
  updateBirthdayPartyProps,
} from './world/celebration-stage.js';
import {
  getNpcLoadStatus,
  preloadNearbyNpcs,
  refreshAllNpcTheme,
  resetNpcHighDetailQueueForLocation,
  setGlobalNpcStyle,
  updateIndoorNpcRigs,
} from './world/npc-kit.js';
import { playerModels, discoverPlayerModels } from './actors/player-models/index.js';
import {
  closeDialog,
  openDialog,
  openFloorSelectorDialog,
  registerSystemActions,
  selectDialogChoice,
  suppressAutoNpcNear,
  triggerInteraction,
  updateInteractions,
} from './systems/interact.js';
import * as questEngine from './systems/quests.js';
import { getQuestSnapshot, initQuests, reportQuestEvent, resetQuests, subscribeQuests } from './systems/quests.js';
import { getRelocatedNpcSummary, initNpcDirector } from './systems/npc-director.js';
import { initTransitLocks } from './systems/transit-locks.js';
import { createHud } from './ui/hud.js';
import { hideLoadingPage, showLoadingPage, updateLoadingPage } from './ui/loading-page.js';
import { createStartOverlay } from './ui/start-overlay.js';
import { createVictoryOverlay } from './ui/victory-overlay.js';

const appEl = document.getElementById('app');
mountEngine(appEl);

initWorldTheme();
applyRenderTheme(getActiveTheme());

discoverPlayerModels();
discoverObjects();
discoverNpcs();
discoverQuests();
const replacedOsmIds = new Set();
for (const obj of registeredObjects) {
  if (Array.isArray(obj.replacesOsmIds)) {
    for (const id of obj.replacesOsmIds) replacedOsmIds.add(id);
  }
}

setMainScene(mainScene);
mainScene.build(replacedOsmIds);
initAtmosphere();
refreshLiveWeather();
buildAllObjects();
initRooms();
initPlayerModelPreference();
createPlayer();
initQuests();
initNpcDirector();
initTransitLocks();
syncDeviceInputMode();
setPostProcessActive(isPostProcessEnabled(), getActiveTheme());
refreshPlayerTheme();
refreshAllNpcTheme(getActiveTheme());
setGlobalNpcStyle(getEffectiveNpcStyle());

subscribeWorldTheme(({ theme, effectiveNpcStyle, postProcessEnabled }) => {
  applyRenderTheme(theme);
  mainScene.ensureZoneOutlines?.();
  refreshPlayerTheme();
  refreshAllNpcTheme(theme);
  setGlobalNpcStyle(effectiveNpcStyle);
  setPostProcessActive(postProcessEnabled, theme);
  syncPostProcessTheme(theme);
});

const camTarget = new THREE.Vector3();
const desiredCamPos = new THREE.Vector3();
const desiredLookAt = new THREE.Vector3();

function clampIndoorCam(vec, playerY) {
  const b = getRoomCameraBounds(playerY);
  if (!b) return;
  vec.x = Math.max(b.minX, Math.min(b.maxX, vec.x));
  vec.z = Math.max(b.minZ, Math.min(b.maxZ, vec.z));
  vec.y = Math.max(b.minY, Math.min(b.maxY, vec.y));
}

function computeFollowCamera(p, outPos, outLook) {
  const { yaw, pitch, distance } = state.camera;
  if (state.currentRoom === 'world' && pitch < 0) {
    // 仰望天空視角：鏡頭保持在地面以上不穿地，注視點隨仰角順暢抬往高空
    const skyHoriz = Math.max(3.2, Math.cos(pitch) * Math.min(distance, 8.2));
    const camY = Math.max(p.y + 0.65, p.y + 1.05 + Math.sin(pitch) * 1.35);
    const lookDist = Math.max(5.5, distance * 0.95);
    const lookUp = Math.tan(-pitch) * lookDist;
    outLook.set(p.x, p.y + 1.05 + lookUp, p.z);
    outPos.set(
      p.x + Math.sin(yaw) * skyHoriz,
      camY,
      p.z + Math.cos(yaw) * skyHoriz
    );
    return;
  }

  const horiz = Math.cos(pitch) * distance;
  const vert = Math.sin(pitch) * distance;
  outLook.set(p.x, p.y + 1.05, p.z);
  outPos.set(
    p.x + Math.sin(yaw) * horiz,
    p.y + 1.05 + vert,
    p.z + Math.cos(yaw) * horiz
  );
  clampIndoorCam(outPos, p.y);
}

function snapFollowCamera() {
  computeFollowCamera(state.player, desiredCamPos, desiredLookAt);
  camera.position.copy(desiredCamPos);
  camTarget.copy(desiredLookAt);
  camera.lookAt(camTarget);
}

function lookAtSky() {
  if (state.currentRoom !== 'world') {
    exitRoom();
  }
  closeDialog();
  state.camera.override = null;
  state.camera.pitch = -0.54;
  state.camera.distance = 8.0;
}

async function teleport(x, z, opts = {}) {
  const moveDist = Math.hypot(x - state.player.x, z - state.player.z);
  const showTravelScreen = state.gameStarted && moveDist > 200;
  const activeHeroId = state.playerModelId || GAME_CONFIG.player?.defaultModelId || 'default-hero';
  if (showTravelScreen) {
    showLoadingPage({
      title: opts.transitionLabel || '前往新的旅程地點',
      subtitle: GAME_CONFIG.title,
      status: '載入目的地街道與地標中...',
      progress: 22,
      playerModelId: activeHeroId,
    });
  }
  try {
    if (state.currentRoom !== 'world') {
      exitRoom();
    }
    closeDialog();
    state.camera.override = null;
    if (typeof mainScene.ensureZonesNear === 'function') {
      await mainScene.ensureZonesNear(x, z);
    }
    state.player.x = x;
    state.player.z = z;
    state.player.y = getActiveHeightAt(x, z, 0);
    state.player.vy = 0;
    state.player.grounded = true;
    state.currentZone = getActiveZoneAt(x, z) || state.currentZone;
    snapFollowCamera();
    resetNpcHighDetailQueueForLocation(x, z, 'world');

    if (showTravelScreen) {
      updateLoadingPage({ status: '喚醒目的地旅人與街坊角色中...', progress: 55 });
      await preloadNearbyNpcs(x, z, {
        radius: 95,
        roomId: 'world',
        timeoutMs: 14000,
        onProgress: ({ loaded, total }) => {
          const pct = total > 0 ? Math.round(55 + (loaded / total) * 41) : 95;
          updateLoadingPage({
            status: total > 0 ? `喚醒目的地旅人中 (${loaded}/${total})...` : '準備抵達目的地...',
            progress: pct,
          });
        },
      });
      updateLoadingPage({ status: '已抵達目的地，祝旅途愉快…', progress: 100 });
      renderActiveScene(getActiveScene());
    } else {
      preloadNearbyNpcs(x, z, {
        radius: 95,
        roomId: 'world',
        timeoutMs: 25000,
      });
    }

    if (opts.transitionLabel) {
      hud?.showTransition(opts.transitionLabel);
    }
    saveNow(true);
  } finally {
    if (showTravelScreen) {
      hideLoadingPage();
    }
  }
}

async function teleportZone(zoneId) {
  const meta = await mainScene.loadZoneForTeleport?.(zoneId);
  if (!meta) return false;
  await teleport(meta.spawn[0], meta.spawn[1], {
    transitionLabel: `探索區域｜${meta.name}`,
  });
  return true;
}

function setCameraView(pos, target) {
  state.camera.override = {
    pos: [...pos],
    target: [...target],
  };
}

function focusPlayer() {
  const p = state.player;
  const dist = 3.2;
  setCameraView(
    [p.x + Math.sin(p.yaw) * dist, p.y + 1.15, p.z + Math.cos(p.yaw) * dist],
    [p.x, p.y + 0.78, p.z]
  );
}

function resetCamera() {
  const defaultCam = getDefaultCameraConfig();
  state.camera.override = null;
  state.camera.yaw = Number(defaultCam.yaw) || 0;
  state.camera.pitch =
    state.currentRoom === 'world'
      ? Number.isFinite(Number(defaultCam.pitch))
        ? Number(defaultCam.pitch)
        : 0.4
      : 0.24;
  state.camera.distance =
    state.currentRoom === 'world'
      ? Number.isFinite(Number(defaultCam.distance))
        ? Number(defaultCam.distance)
        : 13.5
      : 5.2;
}

function toggleGrid(forceValue) {
  state.showGrid = typeof forceValue === 'boolean' ? forceValue : !state.showGrid;
  setGridVisible(state.showGrid);
}

function capturePng() {
  renderActiveScene(getActiveScene());
  const url = renderer.domElement.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = `${getScreenshotPrefix()}-${Date.now()}.png`;
  a.click();
}

function saveNow(force = false) {
  if (!state.gameStarted) return false;
  const room = state.currentRoom !== 'world' ? getRoom(state.currentRoom) : null;
  const floorKey = room ? getCurrentFloorKey(room, state.player.y) : 1;
  return writeSave(
    {
      player: {
        x: state.player.x,
        y: state.player.y,
        z: state.player.z,
        yaw: state.player.yaw,
        modelId: state.playerModelId,
      },
      currentRoom: state.currentRoom,
      currentFloor: floorKey,
      currentZone: state.currentZone,
      camera: {
        yaw: state.camera.yaw,
        pitch: state.camera.pitch,
        distance: state.camera.distance,
      },
    },
    { force }
  );
}

async function preloadTargetNpcs(x, z, roomId = 'world', setStatus = null, { timeoutMs = 22000 } = {}) {
  await preloadNearbyNpcs(x, z, {
    radius: 95,
    roomId: roomId || 'world',
    timeoutMs,
    onProgress: ({ loaded, total }) => {
      const msg = total > 0 ? `喚醒附近旅人與街坊中 (${loaded}/${total})...` : '準備進入世界...';
      if (total > 0 && typeof setStatus === 'function') {
        setStatus(`載入角色模型中 (${loaded}/${total})...`);
      }
      const pct = total > 0 ? Math.round(48 + (loaded / total) * 48) : 95;
      updateLoadingPage({ status: msg, progress: pct });
    },
  });
}

async function startNewGame(_arg, { setStatus } = {}) {
  const startPos = getStartPosition();
  const sx = Number(startPos.x) || 0;
  const sz = Number(startPos.z) || 0;
  const syaw = Number.isFinite(Number(startPos.yaw)) ? Number(startPos.yaw) : Math.PI;
  showLoadingPage({
    title: GAME_CONFIG.title,
    subtitle: startPos.zoneName || GAME_CONFIG.subtitle,
    status: '載入實景街道與地形中...',
    progress: 22,
    playerModelId: state.playerModelId || GAME_CONFIG.player?.defaultModelId || 'default-hero',
  });
  try {
    if (state.currentRoom !== 'world') {
      exitRoom();
    }
    closeDialog();
    state.celebrating = false;
    state.camera.override = null;
    setStatus?.('載入場景中...');
    if (typeof mainScene.ensureZonesNear === 'function') {
      await mainScene.ensureZonesNear(sx, sz);
    }
    if (startPos.roomId && startPos.roomId !== 'world' && getRoom(startPos.roomId)) {
      enterRoom(startPos.roomId, { targetFloor: startPos.floor || 1 });
    } else {
      state.player.x = sx;
      state.player.z = sz;
      state.player.y = getActiveHeightAt(sx, sz, Number(startPos.y) || 0);
      state.player.yaw = syaw;
      state.player.vy = 0;
      state.player.grounded = true;
      state.currentZone = getActiveZoneAt(sx, sz) || startPos.zoneName || state.currentZone;
    }
    updateLoadingPage({ status: '喚醒附近旅人與街坊角色中...', progress: 48 });
    resetNpcHighDetailQueueForLocation(state.player.x, state.player.z, state.currentRoom);
    await preloadTargetNpcs(state.player.x, state.player.z, state.currentRoom, setStatus);
    resetCamera();
    suppressAutoNpcNear(state.player.x, state.player.z);
    state.gameStarted = true;
    saveNow(true);
    snapFollowCamera();
    renderActiveScene(getActiveScene());
    updateLoadingPage({ status: '旅程即將展開…', progress: 100 });
    hud?.showTransition(`歡迎來到${GAME_CONFIG.title}｜${state.currentZone || startPos.zoneName || ''}`);
  } finally {
    hideLoadingPage();
  }
}

async function restartGame(_arg, opts = {}) {
  unmountBirthdayPartyProps();
  pendingVictory = false;
  if (victoryTimer) {
    clearTimeout(victoryTimer);
    victoryTimer = 0;
  }
  state.celebrating = false;
  victoryOverlay?.clearSeen();
  victoryOverlay?.hide();
  clearSave();
  resetQuests();
  await startNewGame(undefined, opts);
}

async function continueGame(saved, { setStatus } = {}) {
  const startPos = getStartPosition();
  const rawTx = Number.isFinite(Number(saved?.player?.x)) ? Number(saved.player.x) : Number(startPos.x) || 0;
  const rawTz = Number.isFinite(Number(saved?.player?.z)) ? Number(saved.player.z) : Number(startPos.z) || 0;
  const clampedSave = clampPointToModeledZones(rawTx, rawTz);
  const tx = clampedSave.x;
  const tz = clampedSave.z;

  showLoadingPage({
    title: GAME_CONFIG.title,
    subtitle: saved?.currentZone || startPos.zoneName || GAME_CONFIG.subtitle,
    status: '重溫旅途與載入實景街道中...',
    progress: 22,
    playerModelId: state.playerModelId || GAME_CONFIG.player?.defaultModelId || 'default-hero',
  });
  try {
    closeDialog();
    if (isGodModeUri() && !hasExplicitPlayerModelPreference() && saved?.player?.modelId) {
      setPlayerModelPreference(saved.player.modelId, { persist: false });
    }

    setStatus?.('載入場景中...');
    if (typeof mainScene.ensureZonesNear === 'function') {
      await mainScene.ensureZonesNear(tx, tz);
    }

    if (saved?.currentRoom && saved.currentRoom !== 'world' && getRoom(saved.currentRoom)) {
      enterRoom(saved.currentRoom, { targetFloor: saved.currentFloor || 1 });
    } else {
      if (state.currentRoom !== 'world') {
        exitRoom();
      }
      state.player.x = tx;
      state.player.z = tz;
      state.player.y = getActiveHeightAt(tx, tz, 0);
      state.player.yaw = Number.isFinite(Number(saved?.player?.yaw))
        ? Number(saved.player.yaw)
        : Number(startPos.yaw ?? Math.PI);
      state.player.vy = 0;
      state.player.grounded = true;
      state.currentZone = getActiveZoneAt(tx, tz);
    }

    updateLoadingPage({ status: '喚醒附近旅人與街坊角色中...', progress: 48 });
    resetNpcHighDetailQueueForLocation(state.player.x, state.player.z, state.currentRoom);
    await preloadTargetNpcs(state.player.x, state.player.z, state.currentRoom, setStatus);

    const defaultCam = getDefaultCameraConfig();
    state.camera.override = null;
    state.camera.yaw = Number.isFinite(Number(saved?.camera?.yaw))
      ? Number(saved.camera.yaw)
      : Number(defaultCam.yaw || 0);
    state.camera.pitch = Number.isFinite(Number(saved?.camera?.pitch))
      ? Number(saved.camera.pitch)
      : state.currentRoom === 'world'
        ? Number(defaultCam.pitch ?? 0.4)
        : 0.24;
    state.camera.distance = Number.isFinite(Number(saved?.camera?.distance))
      ? Number(saved.camera.distance)
      : state.currentRoom === 'world'
        ? Number(defaultCam.distance ?? 13.5)
        : 5.2;

    suppressAutoNpcNear(state.player.x, state.player.z);
    state.gameStarted = true;
    saveNow(true);
    snapFollowCamera();
    renderActiveScene(getActiveScene());
    updateLoadingPage({ status: '歡迎回到旅程…', progress: 100 });
    hud?.showTransition(`歡迎回來｜${saved?.currentZone || state.currentZone || '繼續探索'}`);
  } finally {
    hideLoadingPage();
  }
}

let pickingBuilding = false;
const raycaster = new THREE.Raycaster();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const pointerNdc = new THREE.Vector2();
const hitVec = new THREE.Vector3();

const hud = createHud({
  onTeleport: teleport,
  onTeleportZone: teleportZone,
  onCameraView: setCameraView,
  onResetCamera: resetCamera,
  onLookAtSky: lookAtSky,
  onToggleGrid: () => toggleGrid(),
  onCapture: capturePng,
  onSelectPlayerModel: (id) => {
    setPlayerModelPreference(id);
    saveNow(true);
  },
  onFocusPlayer: focusPlayer,
  onTriggerInteraction: triggerInteraction,
  onSelectChoice: selectDialogChoice,
  onCloseDialog: closeDialog,
  onExitRoom: exitRoom,
  onOpenMrtMenu: () =>
    openMrtTransferDialog(null, { openDialog, closeDialog, teleport, bypassTransitLocks: true }),
  onPlaceProp: placeRoomProp,
  onUndoProp: undoRoomProp,
  onClearProps: clearRoomProps,
  onExportProps: () => exportRoomPropsSnippet(),
  onSetTimeMode: (m) => setTimeMode(m),
  onSetWeatherMode: (m) => setWeatherMode(m),
  onRefreshWeather: () => refreshLiveWeather(),
  onGetAtmosphereStatus: getAtmosphereStatus,
  onGetLoadedZoneIds: () => mainScene.getLoadedZoneIds?.() || [],
  onTogglePickBuilding: (active) => {
    pickingBuilding = active;
    renderer.domElement.style.cursor = active ? 'crosshair' : 'default';
    if (active) hud.showPickedBuilding(null);
    else {
      highlightOsmBuilding(null);
      hud.hidePickedBuilding();
    }
  },
  onOpenStartOverlay: () => {
    saveNow(true);
    unmountBirthdayPartyProps();
    state.gameStarted = false;
    state.celebrating = false;
    victoryOverlay?.hide();
    closeDialog();
    startOverlay.show(loadSave());
  },
  onOpenVictory: () => openVictoryCelebration({ manual: true }),
});

let pendingVictory = false;
let victoryTimer = 0;
let celebrateCamPhase = 0;

function getCompletionSignature(snapshot) {
  const triggerId = String(getVictoryConfig()?.triggerQuestId || '').trim();
  if (triggerId) {
    return isVictoryConditionMet(snapshot, getVictoryConfig()) ? `trigger:${triggerId}` : '';
  }
  return (snapshot?.completed || [])
    .map((q) => q.id)
    .sort()
    .join(',');
}

const victoryOverlay = createVictoryOverlay(document.getElementById('hud'), {
  onRestart: restartGame,
  onContinue: exitVictoryCelebration,
});

async function openVictoryCelebration({ manual = false } = {}) {
  const snap = getQuestSnapshot();
  const vCfg = getVictoryConfig();
  const victoryMet = isVictoryConditionMet(snap, vCfg);
  const sig = getCompletionSignature(snap);
  if (!manual && (!victoryMet || victoryOverlay.hasSeenCompletion(sig))) {
    return false;
  }
  pendingVictory = false;
  if (victoryTimer) {
    clearTimeout(victoryTimer);
    victoryTimer = 0;
  }
  if (state.dialog) closeDialog();
  state.camera.override = null;
  state.celebrating = true;
  celebrateCamPhase = 0;
  if (victoryMet && sig) {
    victoryOverlay.markSeenCompletion(sig);
  }

  const stage = vCfg?.stage;
  if (stage?.roomId) {
    const targetRoom = getRoom(stage.roomId);
    if (targetRoom) {
      const targetFloor = stage.floor ?? 1;
      if (state.currentRoom !== stage.roomId) {
        enterRoom(stage.roomId, { targetFloor });
      } else if (getCurrentFloorKey(targetRoom, state.player.y) !== String(targetFloor).toUpperCase()) {
        switchRoomFloor(targetFloor);
      }

      const activeRoom = getRoom(stage.roomId);
      const baseY = activeRoom?.activeFloorY ?? 0;
      const px = Number(stage.playerPos?.[0]) || 0;
      const pz = Number(stage.playerPos?.[1]) || 0;
      const pyaw = Number.isFinite(Number(stage.playerYaw)) ? Number(stage.playerYaw) : 0;
      state.player.x = px;
      state.player.y = baseY;
      state.player.z = pz;
      state.player.yaw = pyaw;
      state.player.vy = 0;
      state.player.grounded = true;
      const pRoot = getPlayerRoot();
      if (pRoot) {
        pRoot.position.set(px, baseY, pz);
        pRoot.rotation.y = pyaw;
      }

      mountBirthdayPartyProps(activeRoom?.scene, {
        baseY,
        cakePos: stage.cakePos,
        centerPos: stage.centerPos,
        balloons: stage.balloons,
      });

      if (stage.cameraPos && stage.cameraTarget) {
        camera.position.set(
          stage.cameraPos[0],
          baseY + stage.cameraPos[1],
          stage.cameraPos[2]
        );
        camTarget.set(
          stage.cameraTarget[0],
          baseY + stage.cameraTarget[1],
          stage.cameraTarget[2]
        );
        camera.lookAt(camTarget);
      }

      const cx = Number(stage.centerPos?.[0]) || px;
      const cz = Number(stage.centerPos?.[1]) || pz;
      await preloadNearbyNpcs(cx, cz, {
        radius: 85,
        roomId: stage.roomId,
        timeoutMs: 8000,
      });
    }
  }

  if (!state.celebrating) return false;
  victoryOverlay.show(snap);
  return true;
}

function exitVictoryCelebration() {
  unmountBirthdayPartyProps();
  state.celebrating = false;
  victoryOverlay.hide();
  state.camera.yaw = 0;
  suppressAutoNpcNear(state.player.x, state.player.z);
  saveNow(true);
}

function handleQuestSnapshotForVictory(snapshot) {
  if (isVictoryConditionMet(snapshot, getVictoryConfig())) {
    const sig = getCompletionSignature(snapshot);
    if (!victoryOverlay.hasSeenCompletion(sig)) {
      pendingVictory = true;
    }
  } else {
    pendingVictory = false;
    if (victoryTimer) {
      clearTimeout(victoryTimer);
      victoryTimer = 0;
    }
    victoryOverlay.clearSeen();
  }
}

handleQuestSnapshotForVictory(getQuestSnapshot());
subscribeQuests(handleQuestSnapshotForVictory);

const startOverlay = createStartOverlay(document.getElementById('hud'), {
  existingSave: loadSave(),
  onStartNew: startNewGame,
  onContinue: continueGame,
  onRestart: restartGame,
});

registerSystemActions({
  teleport,
  showTransition: (label) => hud.showTransition(label),
  openVictory: () => openVictoryCelebration({ manual: true }),
});

setRoomTransitionHandler((label) => {
  hud.showTransition(label);
  snapFollowCamera();
  if (state.currentRoom !== 'world') {
    preloadNearbyNpcs(state.player.x, state.player.z, {
      radius: 95,
      roomId: state.currentRoom,
      timeoutMs: 12000,
    });
  }
  if (state.gameStarted) {
    if (state.currentRoom !== 'world') {
      const room = getRoom(state.currentRoom);
      reportQuestEvent('enter_room', {
        roomId: state.currentRoom,
        floor: getCurrentFloorKey(room, state.player.y),
      });
    }
    saveNow(true);
  }
});

if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', () => saveNow(true));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveNow(true);
  });
}

let downX = 0;
let downY = 0;
renderer.domElement.addEventListener('pointerdown', (e) => {
  downX = e.clientX;
  downY = e.clientY;
});

renderer.domElement.addEventListener('click', (e) => {
  if (!pickingBuilding || state.currentRoom !== 'world') return;
  if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;

  const rect = renderer.domElement.getBoundingClientRect();
  const rotated = isAutoLandscapeActive();
  const stageW = Math.max(1, rotated ? rect.height : rect.width);
  const stageH = Math.max(1, rotated ? rect.width : rect.height);
  const { dx: offX, dy: offY } = mapClientOffsetFromRectCenter(e.clientX, e.clientY, rect);
  pointerNdc.x = offX / (stageW / 2);
  pointerNdc.y = -(offY / (stageH / 2));
  raycaster.setFromCamera(pointerNdc, camera);

  // 優先使用 3D 建物量體射線檢測，未命中建築再退回地面座標比對
  let info = rayPickOsmBuilding(raycaster.ray);
  let fallbackCoords = null;
  if (!info && raycaster.ray.intersectPlane(groundPlane, hitVec)) {
    fallbackCoords = {
      x: Math.round(hitVec.x * 100) / 100,
      z: Math.round(hitVec.z * 100) / 100,
    };
    info = pickOsmBuilding(hitVec.x, hitVec.z);
  }
  hud.showPickedBuilding(info, fallbackCoords);
});

initInput(renderer.domElement, {
  onToggleGrid: () => toggleGrid(),
  onResetCamera: resetCamera,
  onCapture: capturePng,
  onInteract: triggerInteraction,
  onSelectChoice: selectDialogChoice,
  onEscape: closeDialog,
});

snapFollowCamera();

window.__world = {
  get pos() {
    return { x: state.player.x, y: state.player.y, z: state.player.z };
  },
  get currentRoom() {
    return state.currentRoom;
  },
  teleport,
  teleportZone,
  getLoadedZones: () => mainScene.getLoadedZoneIds?.() || [],
  enterRoom,
  switchRoomFloor,
  exitRoom,
  openFloorSelectorDialog,
  openMrtTransferDialog: (id) => openMrtTransferDialog(id, { openDialog, closeDialog, teleport }),
  selectDialogChoice,
  placeRoomProp,
  undoRoomProp,
  clearRoomProps,
  exportRoomPropsSnippet,
  pickOsmBuilding,
  rayPickOsmBuilding,
  setCameraView,
  focusPlayer,
  lookAtSky,
  resetCamera,
  setTimeMode,
  setWeatherMode,
  refreshLiveWeather,
  getAtmosphereStatus,
  setGrid: toggleGrid,
  capturePng,
  triggerInteraction,
  setPlayerModel: setPlayerModelPreference,
  playerModels,
  scene: mainScene,
  objects: registeredObjects,
  saveStore,
    quests: questEngine,
  getNpcLoadStatus,
  getRelocatedNpcs: getRelocatedNpcSummary,
  startNewGame,
  restartGame,
  showVictoryScreen: () => openVictoryCelebration({ manual: true }),
  setTheme: setActiveTheme,
  getTheme: getActiveTheme,
  setNpcStyle: setNpcStylePreference,
  setPostProcess: setPostProcessEnabled,
  gameConfig: GAME_CONFIG,
  version: APP_VERSION,
  state,
};

let lastTime = performance.now();
let saveAccum = 0;
let questPosAccum = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  updatePlayer(dt);
  if (state.currentRoom === 'world') {
    mainScene.update?.(dt);
    mainScene.updateStreaming?.(state.player.x, state.player.z);
    updateObjects(dt);
    const atm = updateAtmosphere(dt, state.player.x, state.player.z, true);
    mainScene.setNightFactor?.(atm?.nightFactor ?? 0);
    setPlayerEnvCompensation(atm?.envBrightness ?? 1);
  } else {
    updateAtmosphere(dt, state.player.x, state.player.z, false);
    setPlayerEnvCompensation(1);
    updateIndoorNpcRigs(dt, state.currentRoom);
    updateActiveRoom(state.player.y);
  }
  updateInteractions();
  state.currentZone = getActiveZoneAt(state.player.x, state.player.z);

  if (state.gameStarted) {
    saveAccum += dt;
    if (saveAccum >= 1.5) {
      saveAccum = 0;
      saveNow(false);
    }

    questPosAccum += dt;
    if (questPosAccum >= 0.4) {
      questPosAccum = 0;
      const zoneId =
        state.currentRoom === 'world'
          ? findZoneAtPoint(state.player.x, state.player.z, 40)?.id || null
          : null;
      reportQuestEvent('position', {
        x: state.player.x,
        z: state.player.z,
        roomId: state.currentRoom,
        zoneId,
        zoneName: state.currentZone,
      });
    }
  }

  if (pendingVictory && state.gameStarted && !state.dialog && !state.celebrating && !victoryTimer) {
    victoryTimer = setTimeout(() => {
      victoryTimer = 0;
      if (pendingVictory && state.gameStarted && !state.dialog && !state.celebrating) {
        openVictoryCelebration();
      }
    }, 450);
  }

  if (state.celebrating) {
    celebrateCamPhase += dt;
    updateBirthdayPartyProps(dt);
    const vStage = getVictoryConfig()?.stage;
    if (vStage?.roomId && state.currentRoom === vStage.roomId && vStage.cameraPos && vStage.cameraTarget) {
      const activeRoom = getRoom(vStage.roomId);
      const baseY = activeRoom?.activeFloorY ?? state.player.y;
      const swayX = Math.sin(celebrateCamPhase * 0.65) * 0.26;
      desiredCamPos.set(
        vStage.cameraPos[0] + swayX,
        baseY + vStage.cameraPos[1],
        vStage.cameraPos[2]
      );
      desiredLookAt.set(
        vStage.cameraTarget[0],
        baseY + vStage.cameraTarget[1],
        vStage.cameraTarget[2]
      );
    } else {
      const p = state.player;
      const dist = state.currentRoom === 'world' ? 3.2 : 2.55;
      const sideOffset = Math.sin(celebrateCamPhase * 0.85) * 0.36;
      const sinY = Math.sin(p.yaw);
      const cosY = Math.cos(p.yaw);
      desiredCamPos.set(
        p.x + sinY * dist + cosY * sideOffset,
        p.y + 1.48,
        p.z + cosY * dist - sinY * sideOffset
      );
      desiredLookAt.set(p.x, p.y + 0.68, p.z);
    }
  } else if (state.camera.override) {
    const { pos, target } = state.camera.override;
    desiredCamPos.set(pos[0], pos[1], pos[2]);
    desiredLookAt.set(target[0], target[1], target[2]);
  } else {
    computeFollowCamera(state.player, desiredCamPos, desiredLookAt);
  }

  const lerpAlpha = Math.min(1, dt * 10);
  camera.position.lerp(desiredCamPos, lerpAlpha);
  if (!state.camera.override) {
    clampIndoorCam(camera.position, state.player.y);
  }
  camTarget.lerp(desiredLookAt, lerpAlpha);
  camera.lookAt(camTarget);

  const targetFov =
    state.currentRoom === 'world' && !state.camera.override
      ? 50 + (state.player.sprintBlend || 0) * 7.5
      : 50;
  if (Math.abs(camera.fov - targetFov) > 0.04) {
    camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 8);
    camera.updateProjectionMatrix();
  }

  hud.update();
  renderActiveScene(getActiveScene());
}

const initialSave = loadSave();
const initialStartPos = getStartPosition();
const rawInitX = initialSave?.player?.x ?? initialStartPos.x;
const rawInitZ = initialSave?.player?.z ?? initialStartPos.z;
const clampedInit = clampPointToModeledZones(Number(rawInitX) || 0, Number(rawInitZ) || 0);
const initRoomId =
  initialSave?.currentRoom && getRoom(initialSave.currentRoom)
    ? initialSave.currentRoom
    : initialStartPos.roomId && getRoom(initialStartPos.roomId)
      ? initialStartPos.roomId
      : 'world';

updateLoadingPage({
  title: GAME_CONFIG.title,
  subtitle: GAME_CONFIG.subtitle,
  status: '建置實景街道與地形中...',
  progress: 74,
  playerModelId: state.playerModelId || GAME_CONFIG.player?.defaultModelId || 'default-hero',
});

Promise.resolve(mainScene.ensureZonesNear?.(clampedInit.x, clampedInit.z)).finally(() => {
  snapFollowCamera();
  lastTime = performance.now();
  requestAnimationFrame(animate);
  preloadNearbyNpcs(clampedInit.x, clampedInit.z, {
    radius: 95,
    roomId: initRoomId,
    timeoutMs: 40000,
  });
  updateLoadingPage({ status: '世界已就緒，準備啟程…', progress: 100 });
  setTimeout(() => {
    if (!state.gameStarted) {
      hideLoadingPage();
    }
  }, 220);
});
