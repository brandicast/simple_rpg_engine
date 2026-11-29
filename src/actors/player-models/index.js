/**
 * 合併載入引擎內建主角模型與目前遊戲資料包自訂主角模型
 */
import { packPlayerModelEntries } from 'virtual:game-pack-players';
import {
  DEFAULT_PLAYER_MODEL_ID,
  getPlayerModel,
  playerModels,
  registerPlayerModel,
} from './registry.js';

const engineModules = import.meta.glob('./*/index.js', { eager: true });

for (const [path, mod] of Object.entries(engineModules).sort(([a], [b]) => a.localeCompare(b))) {
  const def = mod?.default;
  if (!def || typeof def.build !== 'function') {
    console.warn(`[player-models] 略過無效引擎主角模組：${path}`);
    continue;
  }
  registerPlayerModel(def);
}

for (const entry of packPlayerModelEntries || []) {
  const def = entry?.def;
  if (!def || typeof def.build !== 'function') {
    console.warn(`[player-models] 略過無效資料包主角模組：${entry?.id}`);
    continue;
  }
  registerPlayerModel(def);
}

playerModels.sort((a, b) => {
  if (a.id === DEFAULT_PLAYER_MODEL_ID) return -1;
  if (b.id === DEFAULT_PLAYER_MODEL_ID) return 1;
  return a.id.localeCompare(b.id);
});

export { DEFAULT_PLAYER_MODEL_ID, getPlayerModel, playerModels };
