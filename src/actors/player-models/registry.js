/**
 * 主角模型登記處：管理所有可用的主角外觀模組（預設模型由資料包設定決定，並以 default-hero 保底）
 */
import { GAME_CONFIG } from '../../core/game-config.js';

export const FALLBACK_PLAYER_MODEL_ID = 'default-hero';
export const DEFAULT_PLAYER_MODEL_ID =
  GAME_CONFIG.player?.defaultModelId || FALLBACK_PLAYER_MODEL_ID;
export const playerModels = [];

export function definePlayerModel(def) {
  return def;
}

export function registerPlayerModel(def) {
  if (!def || !def.id || typeof def.build !== 'function') return;
  const idx = playerModels.findIndex((m) => m.id === def.id);
  if (idx >= 0) playerModels[idx] = def;
  else playerModels.push(def);
}

export function getPlayerModel(id) {
  return (
    playerModels.find((m) => m.id === id) ||
    playerModels.find((m) => m.id === DEFAULT_PLAYER_MODEL_ID) ||
    playerModels.find((m) => m.id === FALLBACK_PLAYER_MODEL_ID) ||
    playerModels[0] ||
    null
  );
}
