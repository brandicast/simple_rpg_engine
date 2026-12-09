/**
 * 全任務通關慶祝畫面：
 * 顯示於畫面下方，保留上方視野讓玩家欣賞主角在 3D 世界中開心歡呼，
 * 並提供「重新開始冒險」與「繼續自由探索」兩個選項。
 */
import { GAME_CONFIG, getSaveNamespace, getStartPosition, getVictoryConfig } from '../core/game-config.js';
import { blurActiveElement } from '../core/input.js';

const CONFETTI_COLORS = ['#ffb627', '#4ecdc4', '#ff6b6b', '#6fa87f', '#5ca4ea', '#f7d060'];
const CONFETTI_COUNT = 26;
const BIRTHDAY_ICONS = ['🎈', '🎂', '🎉', '✨', '🎁'];
const BIRTHDAY_FLOAT_COUNT = 10;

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

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderConfettiHtml(isBirthday = false) {
  const pieces = [];
  for (let i = 0; i < CONFETTI_COUNT; i++) {
    const left = ((i * 37 + 7) % 96) + 2;
    const delay = ((i * 19) % 24) * 0.12;
    const duration = 3.2 + (i % 5) * 0.45;
    const width = 7 + (i % 3) * 3;
    const height = 10 + (i % 4) * 3;
    const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    const radius = i % 3 === 0 ? '999px' : '2px';
    pieces.push(
      `<span class="victory-confetti" style="left:${left}%;width:${width}px;height:${height}px;background:${color};border-radius:${radius};animation-delay:-${delay.toFixed(2)}s;animation-duration:${duration.toFixed(2)}s"></span>`
    );
  }
  if (isBirthday) {
    for (let i = 0; i < BIRTHDAY_FLOAT_COUNT; i++) {
      const left = ((i * 43 + 5) % 92) + 4;
      const delay = ((i * 17) % 20) * 0.25;
      const duration = 5.2 + (i % 4) * 0.85;
      const icon = BIRTHDAY_ICONS[i % BIRTHDAY_ICONS.length];
      pieces.push(
        `<span class="victory-balloon" style="left:${left}%;animation-delay:-${delay.toFixed(2)}s;animation-duration:${duration.toFixed(2)}s">${icon}</span>`
      );
    }
  }
  return pieces.join('');
}

export function createVictoryOverlay(parentEl, { onRestart, onContinue } = {}) {
  const seenKey = `${getSaveNamespace()}.victory_seen.v1`;

  const overlay = document.createElement('div');
  overlay.className = 'victory-overlay';
  overlay.id = 'victory-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.style.display = 'none';

  let open = false;
  let busy = false;

  function hasSeenCompletion(signature) {
    if (!signature) return false;
    const storage = safeGetStorage();
    if (!storage) return false;
    try {
      return storage.getItem(seenKey) === signature;
    } catch {
      return false;
    }
  }

  function markSeenCompletion(signature) {
    if (!signature) return;
    const storage = safeGetStorage();
    if (!storage) return;
    try {
      storage.setItem(seenKey, signature);
    } catch {
      // 忽略容量限制異常
    }
  }

  function clearSeen() {
    const storage = safeGetStorage();
    if (!storage) return;
    try {
      storage.removeItem(seenKey);
    } catch {
      // 忽略清理異常
    }
  }

  function render(snapshot = null) {
    const startPos = getStartPosition();
    const startZone = startPos.zoneName || '大安區・民輝公園';
    const startCoordsText = `(${Number(startPos.x) || 0}, ${Number(startPos.z) || 0})`;
    const startLabel = startPos.locationLabel || `${startZone} ${startCoordsText}`;
    const gameTitle = GAME_CONFIG.title || '實景探險世界';
    const vCfg = getVictoryConfig();
    const isBirthday = vCfg.style === 'birthday';
    const badgeText =
      vCfg.badge || (isBirthday ? '🎂 生日快樂・全任務圓滿通關' : '🎉 全任務達成・冒險圓滿通關');
    const titleText =
      vCfg.title ||
      (isBirthday ? '🎂 生日快樂！！' : `太棒了！你完成了《${gameTitle}》的所有任務！`);
    const descText =
      vCfg.message ||
      (isBirthday
        ? `恭喜完成《${gameTitle}》的所有任務！要回到 ${startLabel} 重新開始冒險，還是保留紀錄繼續自由探索？`
        : `主角正為這趟精彩旅程開心歡呼！要回到 ${startLabel} 重新開始冒險，還是保留通關紀錄繼續自由探索？`);
    const completedCount = snapshot?.counts?.completed ?? snapshot?.completed?.length ?? 0;
    const totalCount = snapshot?.counts?.total ?? completedCount;

    overlay.classList.toggle('victory-birthday', isBirthday);
    overlay.innerHTML = `
      <div class="victory-confetti-layer" aria-hidden="true">${renderConfettiHtml(isBirthday)}</div>
      <div class="victory-card">
        <div class="start-header-row">
          <div class="start-badge">${escapeHtml(badgeText)}</div>
          <div class="victory-count-pill">已完成 ${completedCount} / ${totalCount} 項任務</div>
        </div>
        <h2 class="victory-title">${escapeHtml(titleText)}</h2>
        <p class="victory-desc">${escapeHtml(descText)}</p>
        <div class="victory-actions">
          <button type="button" class="start-btn start-btn-primary" id="btn-victory-restart">
            <span>🔄 重新開始冒險</span>
            <span class="start-btn-sub">清除存檔並重置全部任務進度</span>
          </button>
          <button type="button" class="start-btn start-btn-secondary" id="btn-victory-continue">
            <span>🌿 繼續自由探索</span>
            <span class="start-btn-sub">保留已完成進度，繼續漫步世界</span>
          </button>
        </div>
      </div>
    `;

    const restartBtn = overlay.querySelector('#btn-victory-restart');
    const continueBtn = overlay.querySelector('#btn-victory-continue');

    restartBtn?.addEventListener('click', async () => {
      if (busy || typeof onRestart !== 'function') return;
      busy = true;
      blurActiveElement();
      overlay.querySelectorAll('button').forEach((b) => {
        b.disabled = true;
      });
      const mainSpan = restartBtn.querySelector('span');
      const prevText = mainSpan ? mainSpan.textContent : '';
      if (mainSpan) mainSpan.textContent = '重置冒險中...';
      try {
        await onRestart();
        hide();
      } catch (err) {
        console.error('[victory-overlay] 重新開始失敗：', err);
        busy = false;
        overlay.querySelectorAll('button').forEach((b) => {
          b.disabled = false;
        });
        if (mainSpan && prevText) mainSpan.textContent = prevText;
      }
    });

    continueBtn?.addEventListener('click', () => {
      if (busy) return;
      blurActiveElement();
      if (typeof onContinue === 'function') {
        onContinue();
      } else {
        hide();
      }
    });
  }

  function onKeyDown(e) {
    if (!open || busy) return;
    if (e.code === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      if (typeof onContinue === 'function') {
        onContinue();
      } else {
        hide();
      }
    }
  }

  function show(snapshot = null) {
    busy = false;
    render(snapshot);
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

  return {
    show,
    hide,
    destroy,
    isOpen: () => open,
    hasSeenCompletion,
    markSeenCompletion,
    clearSeen,
  };
}
