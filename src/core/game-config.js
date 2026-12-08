/**
 * 執行期遊戲資料包設定介面（從無環葉節點 virtual:game-pack-config 讀取目前設定）
 */
import { gameConfig, isStandaloneMode } from 'virtual:game-pack-config';

export const IS_STANDALONE_MODE = Boolean(isStandaloneMode);

export const GAME_CONFIG = gameConfig || {
  id: 'standalone',
  title: 'simple_rpg_engine',
  subtitle: '3D 實景探索引擎・預設參考模型',
  badge: 'simple_rpg_engine・參考模式',
  returningBadge: 'simple_rpg_engine・歡迎回來',
  welcomeTitle: '歡迎來到 simple_rpg_engine',
  description: '目前以 simple_rpg_engine 純主程式引擎獨立運行（內建預設參考主角 default-hero、參考涼亭 sample-pavilion 與共享台灣實景底圖）。',
  saveNamespace: 'simple_rpg_engine_ref',
  screenshotPrefix: 'simple-rpg-engine',
  player: {
    defaultModelId: 'default-hero',
    startPosition: {
      x: 0,
      y: 0,
      z: 0,
      yaw: Math.PI,
      zoneName: '大安區・民輝公園',
      locationLabel: '臺北市大安區・民輝公園 (0, 0)',
      roomId: 'world',
      floor: 1,
    },
  },
  home: {
    objectId: '',
    roomId: '',
    name: '',
    floor: 1,
    coords: null,
  },
  camera: {
    yaw: 0,
    pitch: 0.4,
    distance: 13.5,
  },
  transitLocks: {
    zones: {},
    stations: {},
  },
};

export function getSaveNamespace() {
  return GAME_CONFIG.saveNamespace || GAME_CONFIG.id || 'game_world';
}

export function getStartPosition() {
  return GAME_CONFIG.player?.startPosition || {
    x: 0,
    y: 0,
    z: 0,
    yaw: Math.PI,
    zoneName: '大安區・民輝公園',
    locationLabel: '臺北市大安區・民輝公園 (0, 0)',
    roomId: 'world',
    floor: 1,
  };
}

export function getHomeConfig() {
  return GAME_CONFIG.home || { objectId: '', roomId: '', name: '', floor: 1, coords: null };
}

export function getDefaultCameraConfig() {
  return GAME_CONFIG.camera || { yaw: 0, pitch: 0.4, distance: 13.5 };
}

export function getScreenshotPrefix() {
  return GAME_CONFIG.screenshotPrefix || GAME_CONFIG.id || 'game-world';
}

export function getTransitLocksConfig() {
  return GAME_CONFIG.transitLocks || { zones: {}, stations: {} };
}
