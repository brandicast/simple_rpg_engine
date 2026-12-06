/**
 * 開場對話框介面：
 * 1. 依終端使用裝置（手機 / 平板 / 電腦）提供對應的操作說明
 * 2. 區分「首次進入（開始遊戲）」與「已有存檔（繼續上次位置 / 重新開始）」
 */
import { state } from '../core/state.js';
import { GAME_CONFIG, getStartPosition } from '../core/game-config.js';
import { blurActiveElement, getDeviceProfile } from '../core/input.js';
import { requestAppFullscreen } from '../core/fullscreen.js';
import { formatSaveSummary } from '../core/save-store.js';
import { APP_VERSION } from '../core/version.js';
import { playerModels } from '../actors/player-models/index.js';
import { WORLD_THEMES, getActiveThemeId, setActiveTheme } from '../render/themes/index.js';

const DEVICE_GUIDES = {
  phone: {
    pill: '📱 手機觸控模式',
    pillCls: 'touch',
    tips: [
      ['🕹️ 左下虛擬搖桿', '360° 移動主角'],
      ['🏃 右下動作按鈕', '加速・跳躍・互動'],
      ['👆 單指滑動畫面', '旋轉視角與仰望天空'],
      ['🤏 雙指捏合', '縮放鏡頭距離'],
      ['🗺️ 左下小地圖', '單指拖曳俯視區域'],
      ['📋 任務面板', '點標題展開／收合任務'],
    ],
  },
  tablet: {
    pill: '📱 平板觸控模式',
    pillCls: 'touch',
    tips: [
      ['🕹️ 左下虛擬搖桿', '360° 平滑移動'],
      ['🏃 右下動作按鈕', '加速・跳躍・互動進門'],
      ['👆 單指滑動畫面', '旋轉視角與仰望天空'],
      ['🤏 雙指捏合', '縮放鏡頭遠近'],
      ['🗺️ 左下小地圖', '拖曳俯視其他生活圈'],
      ['📋 右上任務面板', '點標題展開或收合'],
    ],
  },
  desktop: {
    pill: '🖥️ 電腦鍵盤滑鼠模式',
    pillCls: 'desktop',
    tips: [
      ['⌨️ WASD / 方向鍵', '移動主角'],
      ['⚡ Shift / 空白鍵', '高速衝刺・跳躍'],
      ['💬 E / 1~9 / Esc', '互動進門・選選項・關閉'],
      ['🖱️ 滑鼠拖曳 / 滾輪', '轉視角仰望天空・縮放'],
      ['🗺️ 左下小地圖', '拖曳俯視與滾輪縮放'],
      ['📋 右上任務面板', '查看任務進度與目標'],
    ],
  },
};

function renderTipsHtml(guide, compact = false) {
  const list = compact ? guide.tips.slice(0, 4) : guide.tips;
  const items = list
    .map(
      ([key, desc]) =>
        `<div class="start-tip-item"><strong>${key}</strong><span>${desc}</span></div>`
    )
    .join('');
  return `<div class="start-tips-grid${compact ? ' compact' : ''}">${items}</div>`;
}

function renderCustomizeBoxHtml(activeThemeId, activePlayerId) {
  const themeOpts = WORLD_THEMES.map(
    (t) => `<option value="${t.id}"${t.id === activeThemeId ? ' selected' : ''}>${t.name}</option>`
  ).join('');
  const playerOpts = playerModels
    .map(
      (m) => `<option value="${m.id}"${m.id === activePlayerId ? ' selected' : ''}>${m.name}</option>`
    )
    .join('');

  return `
    <div class="start-customize-box">
      <div class="start-customize-title">自由搭配：世界風格 × 主角模型（主角外觀獨立於主題）</div>
      <div class="start-customize-grid">
        <label class="start-customize-field">
          <span>世界視覺風格</span>
          <select class="hud-select" id="start-select-theme">${themeOpts}</select>
        </label>
        <label class="start-customize-field">
          <span>主角模型</span>
          <select class="hud-select" id="start-select-player">${playerOpts}</select>
        </label>
      </div>
    </div>
  `;
}

export function createStartOverlay(
  parentEl,
  { existingSave = null, onStartNew, onContinue, onRestart, onSelectPlayerModel, onSelectTheme } = {}
) {
  const overlay = document.createElement('div');
  overlay.className = 'start-overlay';
  overlay.id = 'start-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');

  let open = false;
  let busy = false;
  let currentSave = existingSave;

  function render() {
    const isReturning = Boolean(currentSave);
    const summary = isReturning ? formatSaveSummary(currentSave) : null;
    const profile = getDeviceProfile();
    const guide = DEVICE_GUIDES[profile] || DEVICE_GUIDES.desktop;
    const isTouch = profile !== 'desktop';

    const startPos = getStartPosition();
    const startZone = startPos.zoneName || '大安區・民輝公園';
    const startCoordsText = `(${Number(startPos.x) || 0}, ${Number(startPos.z) || 0})`;
    const startLabel = startPos.locationLabel || `${startZone} ${startCoordsText}`;
    const gameTitle = GAME_CONFIG.title || '實景探險世界';
    const returningBadge = GAME_CONFIG.returningBadge || `${gameTitle}・歡迎回來`;
    const mainBadge = GAME_CONFIG.badge || `${gameTitle}・3D 實景探索`;
    const welcomeTitle = GAME_CONFIG.welcomeTitle || `歡迎來到${gameTitle}`;
    const welcomeDesc =
      GAME_CONFIG.description ||
      `你將從 ${startLabel} 出發，拜訪街坊 NPC、搭大眾運輸跨生活圈探索！`;
    const customizeHtml = renderCustomizeBoxHtml(getActiveThemeId(), state.playerModelId);

    overlay.innerHTML = isReturning
      ? `
        <div class="start-dialog-card">
          <div class="start-header-row">
            <div class="start-badge">${returningBadge}</div>
            <div class="start-device-pill ${guide.pillCls}">${guide.pill}</div>
          </div>
          <h1 class="start-title">要從上次的位置繼續嗎？</h1>
          <p class="start-desc">
            偵測到你上次的探索紀錄！可以直接回到上次停留的位置繼續冒險，或從 ${startLabel} 重新出發。
          </p>
          <div class="start-save-box">
            <div class="start-save-row"><strong>上次所在位置：</strong><span>${summary?.zoneLabel || startZone}</span></div>
            <div class="start-save-row"><strong>空間與座標：</strong><span>${summary?.floorLabel || '室外'}・${summary?.coordsText || startCoordsText}</span></div>
            ${summary?.timeText ? `<div class="start-save-row"><strong>紀錄時間：</strong><span>${summary.timeText}</span></div>` : ''}
          </div>
          ${renderTipsHtml(guide, true)}
          ${customizeHtml}
          <div class="start-actions">
            <button type="button" class="start-btn start-btn-primary" id="btn-continue-game">
              繼續遊戲（從上次位置開始）
            </button>
            <button type="button" class="start-btn start-btn-secondary" id="btn-restart-game">
              <span>重新開始</span>
              <span class="start-btn-sub">回到 ${startLabel} 起點並重置任務進度</span>
            </button>
          </div>
          <div class="start-version-bar">版本 ${APP_VERSION.version}</div>
        </div>
      `
      : `
        <div class="start-dialog-card">
          <div class="start-header-row">
            <div class="start-badge">${mainBadge}</div>
            <div class="start-device-pill ${guide.pillCls}">${guide.pill}</div>
          </div>
          <h1 class="start-title">${welcomeTitle}</h1>
          <p class="start-desc">
            ${welcomeDesc}${isTouch ? ' 已自動為你切換橫向全螢幕觸控配置（點擊開始後自動隱藏工具列）：' : ' 可使用以下鍵盤與滑鼠操作：'}
          </p>
          ${renderTipsHtml(guide, false)}
          ${customizeHtml}
          <div class="start-actions">
            <button type="button" class="start-btn start-btn-primary" id="btn-start-game">
              開始遊戲
            </button>
          </div>
          <div class="start-version-bar">版本 ${APP_VERSION.version}</div>
        </div>
      `;

    const themeSel = overlay.querySelector('#start-select-theme');
    const playerSel = overlay.querySelector('#start-select-player');
    themeSel?.addEventListener('change', (e) => {
      if (typeof onSelectTheme === 'function') {
        onSelectTheme(e.target.value);
      } else {
        setActiveTheme(e.target.value);
      }
    });
    playerSel?.addEventListener('change', (e) => {
      onSelectPlayerModel?.(e.target.value);
    });

    const primaryBtn = overlay.querySelector('#btn-start-game, #btn-continue-game');
    const restartBtn = overlay.querySelector('#btn-restart-game');

    async function runAction(btn, handler, arg) {
      if (busy || typeof handler !== 'function') return;
      busy = true;
      if (isTouch) {
        requestAppFullscreen();
      }
      blurActiveElement();
      overlay.querySelectorAll('button').forEach((b) => {
        b.disabled = true;
      });
      if (btn) btn.dataset.prevText = btn.textContent;
      if (btn && btn.id !== 'btn-restart-game') {
        btn.textContent = '載入場景中...';
      }
      try {
        await handler(arg);
        hide();
      } catch (err) {
        console.error('[start-overlay] 啟動遊戲失敗：', err);
        busy = false;
        overlay.querySelectorAll('button').forEach((b) => {
          b.disabled = false;
        });
        if (btn?.dataset.prevText) btn.textContent = btn.dataset.prevText;
      }
    }

    if (isReturning) {
      primaryBtn?.addEventListener('click', () => runAction(primaryBtn, onContinue, currentSave));
      restartBtn?.addEventListener('click', () => runAction(restartBtn, onRestart));
    } else {
      primaryBtn?.addEventListener('click', () => runAction(primaryBtn, onStartNew));
    }
  }

  function onKeyDown(e) {
    if (!open || busy) return;
    if (getDeviceProfile() !== 'desktop') return;
    if (e.code === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      const primaryBtn = overlay.querySelector('#btn-start-game, #btn-continue-game');
      primaryBtn?.click();
    }
  }

  function show(saveOverride = undefined) {
    if (saveOverride !== undefined) {
      currentSave = saveOverride;
    }
    busy = false;
    render();
    if (!overlay.parentElement && parentEl) {
      parentEl.appendChild(overlay);
    }
    overlay.style.display = 'flex';
    if (!open) {
      open = true;
      window.addEventListener('keydown', onKeyDown, true);
    }
  }

  function hide() {
    blurActiveElement();
    open = false;
    busy = false;
    overlay.style.display = 'none';
    window.removeEventListener('keydown', onKeyDown, true);
  }

  function destroy() {
    hide();
    overlay.remove();
  }

  show(existingSave);

  return {
    show,
    hide,
    destroy,
    isOpen: () => open,
  };
}
