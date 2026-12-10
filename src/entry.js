/**
 * 瀏覽器進入點：
 * 1. 未帶 ?pack=<id> 時於首頁顯示輕量化遊戲大廳（Landing Page），不預載 Three.js 與遊戲包內容
 * 2. 選定遊戲資料包（或處於單包 / standalone 模式）後，才動態載入對應資料包與 3D 主程式
 */
import './ui/styles.css';
import {
  catalogEntries,
  defaultPackId,
  forceSinglePack,
  landingConfig,
  loadPackContent,
  loadPackMeta,
} from 'virtual:game-pack-catalog';
import {
  setActivePackContent,
  setActivePackMeta,
  setLandingAvailable,
} from './core/pack-runtime.js';
import { initMobileViewportSync } from './core/fullscreen.js';
import { registerPwaServiceWorker } from './core/pwa.js';
import { hideLoadingPage, showLoadingPage, updateLoadingPage } from './ui/loading-page.js';
import { renderLandingPage } from './ui/landing-page.js';

registerPwaServiceWorker();

function readRequestedPackId() {
  if (typeof window === 'undefined') return '';
  try {
    const direct = new URLSearchParams(window.location.search).get('pack');
    if (direct) return String(direct).trim();
    const hash = String(window.location.hash || '');
    const qIdx = hash.indexOf('?');
    if (qIdx >= 0) {
      return String(new URLSearchParams(hash.slice(qIdx)).get('pack') || '').trim();
    }
  } catch {
    // 忽略網址參數解析異常
  }
  return '';
}

function navigateToPack(packId) {
  const url = new URL(window.location.href);
  url.searchParams.set('pack', packId);
  window.location.assign(url.toString());
}

async function bootPack(packId, { showBackToLobby = false } = {}) {
  const stopBootViewportSync = initMobileViewportSync();
  const hudEl = document.getElementById('hud');
  if (hudEl) {
    hudEl.innerHTML = '';
  }

  const previewEntry = catalogEntries.find((e) => e.id === packId) || null;
  const initialHeroId = previewEntry?.defaultPlayerModelId || 'default-hero';
  showLoadingPage({
    title: previewEntry?.title || '載入冒險世界',
    subtitle: previewEntry?.subtitle || '踏上屬於你的 3D 實景探索旅程',
    status: '讀取遊戲資料包設定...',
    progress: 12,
    playerModelId: initialHeroId,
  });

  try {
    setLandingAvailable(showBackToLobby);
    const meta = await loadPackMeta(packId);
    setActivePackMeta(meta);

    if (typeof document !== 'undefined' && meta?.gameConfig) {
      const cfg = meta.gameConfig;
      document.title = `${cfg.title} — ${cfg.subtitle}`;
      const appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
      if (appleTitle) appleTitle.setAttribute('content', cfg.title);
      updateLoadingPage({
        title: cfg.title,
        subtitle: cfg.subtitle,
        status: '載入世界地圖與角色清單...',
        progress: 30,
        playerModelId: cfg.player?.defaultModelId || initialHeroId,
      });
    } else {
      updateLoadingPage({
        status: '載入世界地圖與角色清單...',
        progress: 30,
        playerModelId: initialHeroId,
      });
    }

    const content = await loadPackContent(packId);
    setActivePackContent(content);
    updateLoadingPage({ status: '啟動 3D 繪本渲染引擎...', progress: 52 });
    await import('./main.js');
  } catch (err) {
    hideLoadingPage({ immediate: true });
    throw err;
  } finally {
    stopBootViewportSync?.();
  }
}

const requestedId = readRequestedPackId();
const matchedEntry = requestedId ? catalogEntries.find((e) => e.id === requestedId) : null;

if (forceSinglePack) {
  bootPack(defaultPackId, { showBackToLobby: false });
} else if (matchedEntry) {
  bootPack(matchedEntry.id, { showBackToLobby: true });
} else {
  const stopViewportSync = initMobileViewportSync();
  if (typeof document !== 'undefined') {
    document.title = `${landingConfig.landingTitle} — ${landingConfig.landingSubtitle}`;
  }
  const hudEl = document.getElementById('hud');
  renderLandingPage(hudEl, {
    landingConfig,
    entries: catalogEntries,
    onSelectPack: (packId) => {
      stopViewportSync?.();
      navigateToPack(packId);
    },
  });
}
