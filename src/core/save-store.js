/**
 * 玩家位置與進度本地存檔管理（localStorage，依目前資料包 saveNamespace 隔離）
 */
import { GAME_CONFIG, getDefaultCameraConfig, getSaveNamespace, getStartPosition } from './game-config.js';

const SAVE_KEY = `${getSaveNamespace()}.save.v1`;

let lastWritten = null;

function safeGetStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // 隱私瀏覽或禁用儲存時安全退回
  }
  return null;
}

/**
 * 讀取並驗證玩家上次存檔，無有效存檔時回傳 null
 */
export function loadSave() {
  const storage = safeGetStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.version !== 1 || !data.player) return null;
    const px = Number(data.player.x);
    const pz = Number(data.player.z);
    if (!Number.isFinite(px) || !Number.isFinite(pz)) return null;
    const py = Number(data.player.y);
    const pyaw = Number(data.player.yaw);
    const camYaw = Number(data.camera?.yaw);
    const camPitch = Number(data.camera?.pitch);
    const camDist = Number(data.camera?.distance);

    const startPos = getStartPosition();
    const defaultCam = getDefaultCameraConfig();
    const defaultModel = GAME_CONFIG.player?.defaultModelId || 'default-hero';

    return {
      version: 1,
      savedAt: typeof data.savedAt === 'string' ? data.savedAt : new Date().toISOString(),
      player: {
        x: px,
        y: Number.isFinite(py) ? py : 0,
        z: pz,
        yaw: Number.isFinite(pyaw) ? pyaw : Number(startPos.yaw ?? Math.PI),
        modelId: typeof data.player.modelId === 'string' ? data.player.modelId : defaultModel,
      },
      currentRoom: typeof data.currentRoom === 'string' && data.currentRoom ? data.currentRoom : 'world',
      currentFloor:
        data.currentFloor === 'RF' || Number.isFinite(Number(data.currentFloor))
          ? data.currentFloor === 'RF'
            ? 'RF'
            : Number(data.currentFloor)
          : 1,
      currentZone: typeof data.currentZone === 'string' ? data.currentZone : startPos.zoneName || '大安區・民輝公園',
      camera: {
        yaw: Number.isFinite(camYaw) ? camYaw : Number(defaultCam.yaw || 0),
        pitch: Number.isFinite(camPitch) ? camPitch : Number(defaultCam.pitch ?? 0.4),
        distance: Number.isFinite(camDist) ? camDist : Number(defaultCam.distance ?? 13.5),
      },
    };
  } catch {
    return null;
  }
}

export function hasExistingSave() {
  return Boolean(loadSave());
}

/**
 * 寫入目前玩家狀態至 localStorage（位置未顯著變動且非強制時略過寫入）
 */
export function writeSave(snapshot, { force = false } = {}) {
  const storage = safeGetStorage();
  if (!storage || !snapshot?.player) return false;
  const px = Number(snapshot.player.x);
  const py = Number(snapshot.player.y) || 0;
  const pz = Number(snapshot.player.z);
  const pyaw = Number(snapshot.player.yaw);
  if (!Number.isFinite(px) || !Number.isFinite(pz)) return false;

  const startPos = getStartPosition();
  const defaultCam = getDefaultCameraConfig();
  const defaultModel = GAME_CONFIG.player?.defaultModelId || 'default-hero';

  const normalized = {
    version: 1,
    savedAt: new Date().toISOString(),
    player: {
      x: Math.round(px * 100) / 100,
      y: Math.round(py * 100) / 100,
      z: Math.round(pz * 100) / 100,
      yaw: Math.round((Number.isFinite(pyaw) ? pyaw : Number(startPos.yaw ?? Math.PI)) * 1000) / 1000,
      modelId: snapshot.player.modelId || defaultModel,
    },
    currentRoom: snapshot.currentRoom || 'world',
    currentFloor: snapshot.currentFloor ?? 1,
    currentZone: snapshot.currentZone || startPos.zoneName || '大安區・民輝公園',
    camera: {
      yaw: Math.round((Number(snapshot.camera?.yaw) || Number(defaultCam.yaw || 0)) * 1000) / 1000,
      pitch: Math.round((Number(snapshot.camera?.pitch) || Number(defaultCam.pitch ?? 0.4)) * 1000) / 1000,
      distance: Math.round((Number(snapshot.camera?.distance) || Number(defaultCam.distance ?? 13.5)) * 100) / 100,
    },
  };

  if (!force && lastWritten) {
    const posDelta = Math.hypot(
      normalized.player.x - lastWritten.player.x,
      normalized.player.z - lastWritten.player.z
    );
    const yawDelta = Math.abs(normalized.player.yaw - lastWritten.player.yaw);
    if (
      normalized.currentRoom === lastWritten.currentRoom &&
      normalized.currentFloor === lastWritten.currentFloor &&
      normalized.currentZone === lastWritten.currentZone &&
      normalized.player.modelId === lastWritten.player.modelId &&
      posDelta < 0.35 &&
      yawDelta < 0.25
    ) {
      return false;
    }
  }

  try {
    storage.setItem(SAVE_KEY, JSON.stringify(normalized));
    lastWritten = normalized;
    return true;
  } catch {
    return false;
  }
}

export function clearSave() {
  lastWritten = null;
  const storage = safeGetStorage();
  if (!storage) return;
  try {
    storage.removeItem(SAVE_KEY);
  } catch {
    // 忽略儲存清理異常
  }
}

/**
 * 將存檔資料格式化為簡明易讀的繁體中文摘要
 */
export function formatSaveSummary(save) {
  if (!save) return null;
  const zoneLabel = save.currentZone || '大安區・民輝公園';
  const isIndoor = save.currentRoom && save.currentRoom !== 'world';
  const floorLabel = isIndoor
    ? `室內 ${save.currentFloor === 'RF' ? 'RF 頂樓' : `${save.currentFloor}F`}`
    : '室外街道';
  const coordsText = `(${Number(save.player.x).toFixed(1)}, ${Number(save.player.z).toFixed(1)})`;

  let timeText = '';
  try {
    const d = new Date(save.savedAt);
    if (!Number.isNaN(d.getTime())) {
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const hh = String(d.getHours()).padStart(2, '0');
      const mi = String(d.getMinutes()).padStart(2, '0');
      timeText = `${yyyy}/${mm}/${dd} ${hh}:${mi}`;
    }
  } catch {
    timeText = '';
  }

  return {
    zoneLabel,
    floorLabel,
    coordsText,
    timeText,
    line: `${zoneLabel}（${floorLabel}）・座標 ${coordsText}`,
  };
}
