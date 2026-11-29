/**
 * 行動裝置偵測、自動橫向舞台轉換、全螢幕切換與動態視口（visualViewport）同步工具：
 * 隱藏支援裝置的瀏覽器網址列與工具列，並在行動裝置為直向時自動轉為橫向探索畫面
 */

let autoLandscapeActive = false;
let pseudoFullscreenActive = false;

export function isAppleTouchDevice() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const touchPoints = navigator.maxTouchPoints || 0;
  return /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && touchPoints > 1);
}

export function usesPseudoFullscreen() {
  return isAppleTouchDevice();
}

export function isPseudoFullscreenActive() {
  return pseudoFullscreenActive;
}

export function detectMobileDevice() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const touchPoints = navigator.maxTouchPoints || 0;
  const coarse = Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);
  const mobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Tablet|Mobile/i.test(ua);
  const iPadDesktopUa = navigator.platform === 'MacIntel' && touchPoints > 1;
  return mobileUa || iPadDesktopUa || (coarse && touchPoints > 0);
}

export function getDeviceProfile() {
  if (!detectMobileDevice()) return 'desktop';
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  const touchPoints = typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0;
  const iPadDesktopUa = typeof navigator !== 'undefined' && navigator.platform === 'MacIntel' && touchPoints > 1;
  const minSide =
    typeof window !== 'undefined' ? Math.min(window.innerWidth || 0, window.innerHeight || 0) : 0;
  if (/iPad|Tablet/i.test(ua) || iPadDesktopUa || minSide >= 600) {
    return 'tablet';
  }
  return 'phone';
}

export function isAutoLandscapeActive() {
  return autoLandscapeActive;
}

export function getStageSize() {
  if (typeof window === 'undefined') return { width: 1280, height: 720, rotated: false };
  const vv = window.visualViewport;
  const rawW = Math.max(1, Math.round(vv?.width || window.innerWidth || 1280));
  const rawH = Math.max(1, Math.round(vv?.height || window.innerHeight || 720));
  if (autoLandscapeActive) {
    return { width: rawH, height: rawW, rotated: true };
  }
  return { width: rawW, height: rawH, rotated: false };
}

export function mapClientDeltaToStage(dx, dy, rotated = autoLandscapeActive) {
  if (!rotated) return { dx, dy };
  return { dx: dy, dy: -dx };
}

export function mapClientOffsetFromRectCenter(clientX, clientY, rect, rotated = autoLandscapeActive) {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  return mapClientDeltaToStage(clientX - cx, clientY - cy, rotated);
}

export async function lockLandscapeOrientation() {
  if (typeof screen === 'undefined' || !screen.orientation || typeof screen.orientation.lock !== 'function') {
    return false;
  }
  for (const mode of ['landscape', 'landscape-primary']) {
    try {
      await screen.orientation.lock(mode);
      return true;
    } catch {
      // 瀏覽器或裝置未在支援全螢幕下時會拒絕鎖定，改由 CSS 自動旋轉保底
    }
  }
  return false;
}

export function isStandalonePwa() {
  if (typeof window === 'undefined') return false;
  try {
    if (window.matchMedia?.('(display-mode: fullscreen)')?.matches) return true;
    if (window.matchMedia?.('(display-mode: standalone)')?.matches) return true;
    if (window.navigator?.standalone === true) return true;
  } catch {
    // 忽略媒體查詢異常
  }
  return false;
}

export function isFullscreenSupported() {
  if (typeof document === 'undefined') return false;
  const el = document.documentElement;
  if (!el) return false;
  if (document.fullscreenEnabled === false) return false;
  return Boolean(el.requestFullscreen || el.webkitRequestFullscreen);
}

export function isFullscreenActive() {
  if (typeof document === 'undefined') return false;
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

/**
 * 必須在使用者點擊／觸控事件內同步呼叫，以進入無瀏覽器工具列的全螢幕模式
 */
export function requestAppFullscreen() {
  const isMobile = detectMobileDevice();
  if (usesPseudoFullscreen()) {
    pseudoFullscreenActive = true;
    if (typeof document !== 'undefined') {
      document.body?.classList.add('pseudo-fullscreen');
    }
    if (typeof window !== 'undefined') {
      try {
        window.scrollTo(0, 1);
      } catch {
        // 忽略捲動列隱藏異常
      }
      window.dispatchEvent(new Event('resize'));
    }
    if (isMobile) lockLandscapeOrientation();
    return Promise.resolve(true);
  }
  if (typeof document === 'undefined' || isStandalonePwa() || isFullscreenActive()) {
    if (isMobile) lockLandscapeOrientation();
    return Promise.resolve(true);
  }
  const el = document.documentElement;
  if (!el) return Promise.resolve(false);

  try {
    if (typeof el.requestFullscreen === 'function') {
      let res;
      try {
        res = el.requestFullscreen({ navigationUI: 'hide' });
      } catch {
        res = el.requestFullscreen();
      }
      return Promise.resolve(res)
        .then(() => {
          if (isMobile) lockLandscapeOrientation();
          return true;
        })
        .catch(() => false);
    }
    if (typeof el.webkitRequestFullscreen === 'function') {
      el.webkitRequestFullscreen();
      if (isMobile) lockLandscapeOrientation();
      return Promise.resolve(true);
    }
  } catch {
    // 部分行動瀏覽器（如 iOS Safari 分頁）不允許網頁 Fullscreen API，安全退回
  }
  return Promise.resolve(false);
}

export function exitAppFullscreen() {
  if (pseudoFullscreenActive) {
    pseudoFullscreenActive = false;
    if (typeof document !== 'undefined') {
      document.body?.classList.remove('pseudo-fullscreen');
    }
    return Promise.resolve(true);
  }
  if (typeof document === 'undefined' || !isFullscreenActive()) {
    return Promise.resolve(false);
  }
  try {
    if (typeof document.exitFullscreen === 'function') {
      return Promise.resolve(document.exitFullscreen())
        .then(() => true)
        .catch(() => false);
    }
    if (typeof document.webkitExitFullscreen === 'function') {
      document.webkitExitFullscreen();
      return Promise.resolve(true);
    }
  } catch {
    // 忽略退出異常
  }
  return Promise.resolve(false);
}

export async function toggleAppFullscreen() {
  if (isFullscreenActive()) {
    await exitAppFullscreen();
    return { supported: isFullscreenSupported(), active: isFullscreenActive() };
  }
  const supported = isFullscreenSupported();
  const ok = await requestAppFullscreen();
  return { supported: supported && ok, active: isFullscreenActive() };
}

export function initMobileViewportSync(onResizeCallback) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};

  if (detectMobileDevice()) {
    lockLandscapeOrientation();
  }

  let settleTimerShort = 0;
  let settleTimerLong = 0;

  const sync = () => {
    const vv = window.visualViewport;
    const rawW = Math.round(vv?.width || window.innerWidth || 0);
    const rawH = Math.round(vv?.height || window.innerHeight || 0);
    const offsetX = Math.round(vv?.offsetLeft || 0);
    const offsetY = Math.round(vv?.offsetTop || 0);
    const isMobile = detectMobileDevice();
    const appleTouch = isAppleTouchDevice();
    if (appleTouch) {
      pseudoFullscreenActive = true;
    }
    const rotated = isMobile && rawH > rawW && rawW > 0;
    autoLandscapeActive = rotated;

    if (document.body) {
      document.body.classList.toggle('mobile-auto-landscape', rotated);
      document.body.classList.toggle('mobile-landscape', isMobile);
      document.body.classList.toggle('apple-touch', appleTouch);
      document.body.classList.toggle('pseudo-fullscreen', pseudoFullscreenActive);
      document.body.classList.toggle('app-fullscreen', isFullscreenActive());
    }

    const stageW = rotated ? rawH : rawW;
    const stageH = rotated ? rawW : rawH;
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--app-offset-x', `${offsetX}px`);
    rootStyle.setProperty('--app-offset-y', `${offsetY}px`);
    if (rawW > 0) rootStyle.setProperty('--app-width', `${rawW}px`);
    if (rawH > 0) rootStyle.setProperty('--app-height', `${rawH}px`);
    if (stageW > 0) rootStyle.setProperty('--stage-width', `${stageW}px`);
    if (stageH > 0) rootStyle.setProperty('--stage-height', `${stageH}px`);
    onResizeCallback?.();
  };

  const clearSettleTimers = () => {
    if (settleTimerShort) {
      window.clearTimeout(settleTimerShort);
      settleTimerShort = 0;
    }
    if (settleTimerLong) {
      window.clearTimeout(settleTimerLong);
      settleTimerLong = 0;
    }
  };

  const scheduleSettledSync = () => {
    sync();
    clearSettleTimers();
    settleTimerShort = window.setTimeout(sync, 120);
    settleTimerLong = window.setTimeout(sync, 350);
  };

  sync();
  window.addEventListener('resize', sync);
  window.addEventListener('orientationchange', scheduleSettledSync);
  document.addEventListener('fullscreenchange', scheduleSettledSync);
  document.addEventListener('webkitfullscreenchange', scheduleSettledSync);
  window.visualViewport?.addEventListener('resize', sync);
  window.visualViewport?.addEventListener('scroll', sync);

  return () => {
    clearSettleTimers();
    window.removeEventListener('resize', sync);
    window.removeEventListener('orientationchange', scheduleSettledSync);
    document.removeEventListener('fullscreenchange', scheduleSettledSync);
    document.removeEventListener('webkitfullscreenchange', scheduleSettledSync);
    window.visualViewport?.removeEventListener('resize', sync);
    window.visualViewport?.removeEventListener('scroll', sync);
  };
}
