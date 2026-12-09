/**
 * 世界視覺主題與 NPC 造型切換中心：
 * 支援新海誠晴空動畫（shinkai，預設）與吉卜力三風格（ghibli、ghibli-4tone、ghibli-oil），
 * 並支援網址參數與 localStorage 記憶偏好
 */
import { getDefaultThemeId } from '../../core/game-config.js';
import { isGodModeUri } from '../../core/god-mode.js';
import { ghibli4ToneTheme } from './ghibli-4tone.js';
import { ghibliOilTheme } from './ghibli-oil.js';
import { ghibliTheme } from './ghibli.js';
import { shinkaiTheme } from './shinkai.js';

export const WORLD_THEMES = [
  shinkaiTheme,
  ghibliTheme,
  ghibli4ToneTheme,
  ghibliOilTheme,
];
const THEME_MAP = {
  shinkai: shinkaiTheme,
  ghibli: ghibliTheme,
  'ghibli-4tone': ghibli4ToneTheme,
  'ghibli-oil': ghibliOilTheme,
};

export const VALID_NPC_STYLES = ['vrm', 'storybook', 'blocky'];

const THEME_STORAGE_KEY = 'simple_rpg_engine.theme.v1';
const NPC_STYLE_STORAGE_KEY = 'simple_rpg_engine.npc_style.v1';
const POSTPROCESS_STORAGE_KEY = 'simple_rpg_engine.postprocess.v1';

let activeThemeId = 'shinkai';
let npcStylePreference = 'auto'; // 'auto' | 'blocky' | 'storybook'
let postProcessEnabled = true;
const listeners = new Set();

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

function readSearchParam(name) {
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

function applyBodyThemeClass() {
  if (typeof document === 'undefined' || !document.body) return;
  document.body.classList.toggle('theme-shinkai', activeThemeId === 'shinkai');
  document.body.classList.toggle(
    'theme-ghibli',
    activeThemeId === 'ghibli' || activeThemeId === 'ghibli-oil' || activeThemeId === 'ghibli-4tone'
  );
  document.body.classList.toggle('theme-ghibli-oil', activeThemeId === 'ghibli-oil');
  document.body.classList.toggle('theme-ghibli-4tone', activeThemeId === 'ghibli-4tone');
}

function notify() {
  const payload = {
    theme: getActiveTheme(),
    themeId: activeThemeId,
    npcStylePreference,
    effectiveNpcStyle: getEffectiveNpcStyle(),
    postProcessEnabled,
  };
  for (const fn of listeners) {
    try {
      fn(payload);
    } catch (err) {
      console.error('[themes] 主題訂閱回呼錯誤：', err);
    }
  }
}

export function getActiveTheme() {
  return THEME_MAP[activeThemeId] || ghibliTheme;
}

export function getActiveThemeId() {
  return activeThemeId;
}

export function getNpcStylePreference() {
  return npcStylePreference;
}

export function getEffectiveNpcStyle() {
  if (VALID_NPC_STYLES.includes(npcStylePreference)) {
    return npcStylePreference;
  }
  return getActiveTheme().npcStyleDefault || 'blocky';
}

export function isPostProcessEnabled() {
  return postProcessEnabled;
}

/**
 * 依網址參數（?theme=ghibli&npcStyle=storybook&post=1）或 localStorage 初始化主題
 */
export function initWorldTheme() {
  const storage = safeGetStorage();

  const allowLocalOverride = isGodModeUri();
  const urlTheme = String(readSearchParam('theme') || '').trim().toLowerCase();
  const savedTheme = String(storage?.getItem(THEME_STORAGE_KEY) || '').trim().toLowerCase();
  const packDefaultTheme = String(getDefaultThemeId() || '').trim().toLowerCase();
  if (THEME_MAP[urlTheme]) {
    activeThemeId = urlTheme;
  } else if (allowLocalOverride && THEME_MAP[savedTheme]) {
    activeThemeId = savedTheme;
  } else if (THEME_MAP[packDefaultTheme]) {
    activeThemeId = packDefaultTheme;
  } else {
    activeThemeId = 'shinkai';
  }

  const urlNpc = String(readSearchParam('npcStyle') || '').trim().toLowerCase();
  const savedNpc = String(storage?.getItem(NPC_STYLE_STORAGE_KEY) || '').trim().toLowerCase();
  const allowedNpcPrefs = ['auto', ...VALID_NPC_STYLES];
  if (allowedNpcPrefs.includes(urlNpc)) {
    npcStylePreference = urlNpc;
  } else if (allowedNpcPrefs.includes(savedNpc)) {
    npcStylePreference = savedNpc;
  } else {
    npcStylePreference = 'auto';
  }

  const urlPost = readSearchParam('post');
  const savedPost = storage?.getItem(POSTPROCESS_STORAGE_KEY);
  if (urlPost === '1' || urlPost === 'true') {
    postProcessEnabled = true;
  } else if (urlPost === '0' || urlPost === 'false') {
    postProcessEnabled = false;
  } else if (savedPost === '1' || savedPost === '0') {
    postProcessEnabled = savedPost === '1';
  } else {
    postProcessEnabled = Boolean(getActiveTheme().postprocessDefault);
  }

  applyBodyThemeClass();
  notify();

  return {
    theme: getActiveTheme(),
    themeId: activeThemeId,
    npcStylePreference,
    effectiveNpcStyle: getEffectiveNpcStyle(),
    postProcessEnabled,
  };
}

export function setActiveTheme(id, { persist = true, syncPost = true } = {}) {
  const nextId = THEME_MAP[id] ? id : 'shinkai';
  activeThemeId = nextId;
  if (syncPost) {
    postProcessEnabled = Boolean(THEME_MAP[nextId].postprocessDefault);
  }
  const storage = safeGetStorage();
  if (persist && storage) {
    try {
      storage.setItem(THEME_STORAGE_KEY, nextId);
      if (syncPost) {
        storage.setItem(POSTPROCESS_STORAGE_KEY, postProcessEnabled ? '1' : '0');
      }
    } catch {
      // 忽略寫入異常
    }
  }
  applyBodyThemeClass();
  notify();
  return getActiveTheme();
}

export function setNpcStylePreference(mode, { persist = true } = {}) {
  const next = mode === 'auto' || VALID_NPC_STYLES.includes(mode) ? mode : 'auto';
  npcStylePreference = next;
  const storage = safeGetStorage();
  if (persist && storage) {
    try {
      storage.setItem(NPC_STYLE_STORAGE_KEY, next);
    } catch {
      // 忽略寫入異常
    }
  }
  notify();
  return next;
}

export function setPostProcessEnabled(flag, { persist = true } = {}) {
  postProcessEnabled = Boolean(flag);
  const storage = safeGetStorage();
  if (persist && storage) {
    try {
      storage.setItem(POSTPROCESS_STORAGE_KEY, postProcessEnabled ? '1' : '0');
    } catch {
      // 忽略寫入異常
    }
  }
  notify();
  return postProcessEnabled;
}

export function subscribeWorldTheme(fn) {
  if (typeof fn !== 'function') return () => {};
  listeners.add(fn);
  return () => listeners.delete(fn);
}
