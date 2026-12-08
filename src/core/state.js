/**
 * 全域共用遊戲與畫面狀態（初始出生點、預設角色與相機設定由目前啟用的遊戲資料包提供）
 */
import { GAME_CONFIG, getDefaultCameraConfig, getStartPosition } from './game-config.js';

const startPos = getStartPosition();
const defaultCam = getDefaultCameraConfig();

export const state = {
  player: {
    x: Number(startPos.x) || 0,
    y: Number(startPos.y) || 0,
    z: Number(startPos.z) || 0,
    yaw: Number.isFinite(Number(startPos.yaw)) ? Number(startPos.yaw) : Math.PI,
    vy: 0,
    grounded: true,
    moving: false,
    sprinting: false,
    sprintBlend: 0,
  },
  playerModelId: GAME_CONFIG.player?.defaultModelId || 'default-hero',
  camera: {
    yaw: Number(defaultCam.yaw) || 0,
    pitch: Number.isFinite(Number(defaultCam.pitch)) ? Number(defaultCam.pitch) : 0.4,
    distance: Number.isFinite(Number(defaultCam.distance)) ? Number(defaultCam.distance) : 13.5,
    override: null, // { pos: [x, y, z], target: [x, y, z] } | null
  },
  showGrid: false,
  isGodMode: false,
  miniMapMode: 'taipei', // 'taipei' | 'taiwan'
  currentRoom: 'world', // 'world' | <interior.id>
  currentZone: startPos.zoneName || '大安區・民輝公園',
  worldRadius: 460,
  worldBounds: {
    minX: -5600,
    maxX: 6200,
    minZ: -1600,
    maxZ: 36000,
  },
  activeInteraction: null, // { object, interaction, dist, label } | null
  dialog: null, // { title, text } | null
  boundaryHitAt: 0,
  gameStarted: false,
  celebrating: false,
  input: {
    isTouchDevice: false,
    mobileMode: false,
    joyX: 0,
    joyY: 0,
    touchSprint: false,
    touchJump: false,
  },
};
