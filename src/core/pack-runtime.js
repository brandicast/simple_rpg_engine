/**
 * 執行期資料包中繼容器（零外部 import 葉節點）：
 * 由 src/entry.js 在啟動 main.js 前注入選定的遊戲資料包設定與資源，
 * 避免靜態捆綁全部資料包，確保 Landing Page 輕量化與各遊戲包按需載入。
 */

let activeMeta = {
  gameConfig: null,
  isStandaloneMode: true,
};

let activeContent = {
  quests: [],
  players: [],
  objects: [],
  npcs: [],
};

let landingAvailable = false;

export function setActivePackMeta({ gameConfig = null, isStandaloneMode = true } = {}) {
  activeMeta = {
    gameConfig,
    isStandaloneMode: Boolean(isStandaloneMode),
  };
}

export function getActivePackMeta() {
  return activeMeta;
}

export function setActivePackContent({
  quests = [],
  players = [],
  objects = [],
  npcs = [],
} = {}) {
  activeContent = {
    quests: Array.isArray(quests) ? quests : [],
    players: Array.isArray(players) ? players : [],
    objects: Array.isArray(objects) ? objects : [],
    npcs: Array.isArray(npcs) ? npcs : [],
  };
}

export function getActivePackContent() {
  return activeContent;
}

export function setLandingAvailable(available) {
  landingAvailable = Boolean(available);
}

export function isLandingAvailable() {
  return landingAvailable;
}
