/**
 * PWA 註冊、版號自動檢查／自動更新與安裝引導工具：
 * 沿用 src/core/version.js 的 APP_VERSION 作為單一版號來源，
 * 於啟動、從背景喚醒與定時輪詢時比對伺服器 version.json，偵測到新版即自動清快取並重整套用。
 */
import { detectMobileDevice, isAppleTouchDevice, isStandalonePwa } from './fullscreen.js';
import { APP_VERSION } from './version.js';

const CURRENT_APP_VERSION = String(APP_VERSION?.version || '').trim();
const VERSION_CHECK_TIMEOUT_MS = 8000;
const VERSION_CHECK_MIN_INTERVAL_MS = 15000;
const VERSION_POLL_INTERVAL_MS = 5 * 60 * 1000;
const RELOAD_GUARD_KEY = 'simple_rpg_engine.pwa_reload_target';

let updaterInitialized = false;
let swRegistration = null;
let lastCheckAt = 0;
let checkingPromise = null;
let reloadingForUpdate = false;

function readReloadGuard() {
  try {
    return window.sessionStorage?.getItem(RELOAD_GUARD_KEY) || '';
  } catch {
    return '';
  }
}

function writeReloadGuard(value) {
  try {
    if (!window.sessionStorage) return;
    if (value) window.sessionStorage.setItem(RELOAD_GUARD_KEY, value);
    else window.sessionStorage.removeItem(RELOAD_GUARD_KEY);
  } catch {
    // 忽略儲存存取失敗
  }
}

function showUpdatingBanner(versionLabel) {
  if (typeof document === 'undefined' || !document.body) return;
  let toast = document.getElementById('pwa-update-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'pwa-update-toast';
    toast.className = 'pwa-update-toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.textContent = `🔄 偵測到新版本 ${versionLabel}，更新完成後將返回遊戲大廳…`;
}

function buildLandingUrl() {
  if (typeof window === 'undefined') return './';
  const url = new URL(window.location.href);
  url.searchParams.delete('pack');
  if (url.hash) {
    const qIdx = url.hash.indexOf('?');
    if (qIdx >= 0) {
      const prefix = url.hash.slice(0, qIdx);
      const hashParams = new URLSearchParams(url.hash.slice(qIdx + 1));
      hashParams.delete('pack');
      const nextHashQuery = hashParams.toString();
      url.hash = nextHashQuery ? `${prefix}?${nextHashQuery}` : prefix;
    }
  }
  return url.toString();
}

async function clearAllCachesSafe() {
  try {
    swRegistration?.active?.postMessage({ type: 'CLEAR_CACHES' });
  } catch {
    // 忽略訊息傳送異常
  }
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const keys = await window.caches.keys();
    await Promise.all(
      keys
        .filter((key) => !key.startsWith('simple-rpg-engine-models-'))
        .map((key) => window.caches.delete(key))
    );
  } catch {
    // 忽略清除快取失敗
  }
}

async function fetchLatestVersionMeta() {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), VERSION_CHECK_TIMEOUT_MS) : 0;
  try {
    const url = new URL(`./version.json?t=${Date.now()}`, window.location.href).toString();
    const res = await fetch(url, {
      cache: 'no-store',
      signal: controller?.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || typeof data.version !== 'string') return null;
    return data;
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function applyAutoUpdate(remoteVersion, shortLabel) {
  if (reloadingForUpdate) return;
  if (readReloadGuard() === remoteVersion) return;
  reloadingForUpdate = true;
  writeReloadGuard(remoteVersion);
  showUpdatingBanner(shortLabel || remoteVersion);

  await clearAllCachesSafe();

  const targetUrl = buildLandingUrl();
  const reloadCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const reloadTimer = reloadCtrl ? setTimeout(() => reloadCtrl.abort(), 3000) : 0;
  try {
    await fetch(targetUrl, {
      cache: 'reload',
      signal: reloadCtrl?.signal,
    });
  } catch {
    // 忽略預熱失敗，仍執行重載
  } finally {
    if (reloadTimer) clearTimeout(reloadTimer);
  }

  setTimeout(() => {
    if (targetUrl && targetUrl !== window.location.href) {
      window.location.replace(targetUrl);
    } else {
      window.location.reload();
    }
  }, 450);
}

export async function checkForAppUpdate({ force = false } = {}) {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  if (!import.meta.env?.PROD || reloadingForUpdate || !CURRENT_APP_VERSION) return false;
  if (navigator.onLine === false) return false;

  const now = Date.now();
  if (!force && now - lastCheckAt < VERSION_CHECK_MIN_INTERVAL_MS) return false;
  if (checkingPromise) return checkingPromise;

  lastCheckAt = now;
  checkingPromise = (async () => {
    try {
      swRegistration?.update().catch(() => {});
      const remote = await fetchLatestVersionMeta();
      const remoteVersion = String(remote?.version || '').trim();
      if (!remoteVersion) return false;

      if (remoteVersion === CURRENT_APP_VERSION) {
        if (readReloadGuard()) writeReloadGuard('');
        return false;
      }

      await applyAutoUpdate(remoteVersion, remote?.shortVersion || remoteVersion);
      return true;
    } finally {
      checkingPromise = null;
    }
  })();

  return checkingPromise;
}

function setupServiceWorkerRegistration() {
  if (!('serviceWorker' in navigator)) return;
  const hadController = Boolean(navigator.serviceWorker.controller);

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !reloadingForUpdate) {
      checkForAppUpdate({ force: true });
    }
  });

  navigator.serviceWorker
    .register('./sw.js', { scope: './', updateViaCache: 'none' })
    .then((registration) => {
      swRegistration = registration;
      if (registration.waiting) {
        registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      }
      registration.addEventListener('updatefound', () => {
        const nextWorker = registration.installing;
        if (!nextWorker) return;
        nextWorker.addEventListener('statechange', () => {
          if (nextWorker.state === 'installed' && navigator.serviceWorker.controller) {
            nextWorker.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      });
    })
    .catch(() => {
      // 忽略不支援或純 HTTP（非 HTTPS）環境下的 SW 註冊失敗；version.json 檢查仍會持續運作
    });
}

export function registerPwaServiceWorker() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
  if (!import.meta.env?.PROD || updaterInitialized) return;
  updaterInitialized = true;

  const start = () => {
    setupServiceWorkerRegistration();
    checkForAppUpdate({ force: true });
  };

  if (document.readyState === 'complete') {
    start();
  } else {
    window.addEventListener('load', start, { once: true });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkForAppUpdate();
    }
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      checkForAppUpdate({ force: true });
    }
  });

  window.addEventListener('focus', () => {
    checkForAppUpdate();
  });

  window.addEventListener('online', () => {
    checkForAppUpdate({ force: true });
  });

  setInterval(() => {
    if (document.visibilityState === 'visible') {
      checkForAppUpdate();
    }
  }, VERSION_POLL_INTERVAL_MS);
}

export function getPwaInstallTip() {
  if (typeof window === 'undefined') return '';
  if (isAppleTouchDevice() && !isStandalonePwa()) {
    return '💡 iPad / iPhone 建議點瀏覽器「分享 ➔ 加入主畫面」以無工具列全螢幕遊玩';
  }
  return '';
}

/**
 * 供大廳首頁渲染高能見度「加入主畫面」教學卡片的結構化資訊；
 * 已於獨立 PWA 視窗開啟或桌機環境回傳 null。
 */
export function getPwaInstallGuide() {
  if (typeof window === 'undefined' || isStandalonePwa()) return null;
  if (isAppleTouchDevice()) {
    return {
      badge: '📱 iPad / iPhone 全螢幕推薦',
      title: '把遊戲「加入主畫面」，享受無工具列真全螢幕！',
      subtitle:
        '加到主畫面並從桌面小熊圖示開啟，即可隱藏 Safari 網址列與下方工具列，獲得完整大畫面體驗。',
      steps: [
        '① 點 Safari「分享 ⬆️」',
        '② 選「加入主畫面 ➕」',
        '③ 點「新增」後從桌面開啟',
      ],
      iconUrl: './icons/apple-touch-icon.png?v=2',
    };
  }
  if (detectMobileDevice()) {
    return {
      badge: '📱 平板 / 手機全螢幕推薦',
      title: '把遊戲「加入主畫面」，享受無工具列真全螢幕！',
      subtitle:
        '加到主畫面並從桌面小熊圖示開啟，即可隱藏瀏覽器網址列，獲得滿版順暢的操作空間。',
      steps: [
        '① 點右上選單「⋮」',
        '② 選「加到主畫面 / 安裝應用程式」',
        '③ 從桌面小熊圖示開啟',
      ],
      iconUrl: './icons/icon-192.png?v=2',
    };
  }
  return null;
}
