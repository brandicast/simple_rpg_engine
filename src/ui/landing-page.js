/**
 * 遊戲大廳首頁（Landing Page）：
 * 列出 game-packs/packs.json 中所有已上架資料包與本地存檔摘要，
 * 玩家點選任一資料包後才按需載入該遊戲的 3D 資源與開場畫面。
 */
import { APP_VERSION } from '../core/version.js';
import { getPwaInstallGuide } from '../core/pwa.js';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function readPackSaveBadge(saveNamespace, questCount) {
  if (typeof window === 'undefined' || !window.localStorage || !saveNamespace) {
    return { text: '尚未開始冒險', hasSave: false };
  }
  try {
    const hasSave = Boolean(window.localStorage.getItem(`${saveNamespace}.save.v1`));
    const rawQuests = window.localStorage.getItem(`${saveNamespace}.quests.v1`);
    let completed = 0;
    if (rawQuests) {
      const parsed = JSON.parse(rawQuests);
      const statuses = parsed?.statuses && typeof parsed.statuses === 'object' ? parsed.statuses : {};
      for (const entry of Object.values(statuses)) {
        if (entry?.status === 'completed') completed++;
      }
    }
    if (completed > 0 && questCount > 0) {
      return {
        text: completed >= questCount ? `🏆 全任務通關 (${completed}/${questCount})` : `進度 ${completed}/${questCount} 任務`,
        hasSave: true,
      };
    }
    if (hasSave) {
      return { text: '💾 有探索存檔・可繼續', hasSave: true };
    }
  } catch {
    // 忽略儲存讀取異常
  }
  return { text: '✨ 全新冒險', hasSave: false };
}

export function renderLandingPage(
  parentEl,
  { landingConfig = {}, entries = [], onSelectPack } = {}
) {
  if (!parentEl) return null;
  parentEl.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.className = 'landing-overlay';
  wrap.id = 'landing-overlay';

  const title = landingConfig?.landingTitle || '3D 實景探險遊戲大廳';
  const subtitle = landingConfig?.landingSubtitle || '選擇一款遊戲資料包，展開你的吉卜力手繪 3D 冒險旅程';
  const pwaGuide = getPwaInstallGuide();

  const pwaBannerHtml = pwaGuide
    ? `
      <section class="landing-pwa-banner" aria-label="加入主畫面全螢幕教學">
        <div class="landing-pwa-icon-wrap">
          <img class="landing-pwa-icon" src="${escapeHtml(pwaGuide.iconUrl)}" alt="主畫面小熊圖示" />
          <span class="landing-pwa-icon-label">主畫面圖示</span>
        </div>
        <div class="landing-pwa-body">
          <div class="landing-pwa-badge">${escapeHtml(pwaGuide.badge)}</div>
          <h2 class="landing-pwa-title">${escapeHtml(pwaGuide.title)}</h2>
          <p class="landing-pwa-subtitle">${escapeHtml(pwaGuide.subtitle)}</p>
          <div class="landing-pwa-steps">
            ${pwaGuide.steps
              .map((step) => `<span class="landing-pwa-step">${escapeHtml(step)}</span>`)
              .join('')}
          </div>
        </div>
      </section>
    `
    : '';

  const gridClass = entries.length === 1 ? 'landing-grid landing-grid--single' : 'landing-grid landing-grid--multi';

  const cardsHtml = entries
    .map((entry) => {
      const saveInfo = readPackSaveBadge(entry.saveNamespace, entry.questCount);
      const chips = [entry.startZone ? `起點：${entry.startZone}` : ''];
      if (!entry.isStandalone) {
        chips.push(`任務 ${entry.questCount}`);
        chips.push(`NPC ${entry.npcCount}`);
      } else {
        chips.push('純引擎參考模式');
      }
      const chipsHtml = chips
        .filter(Boolean)
        .map((c) => `<span class="landing-card-chip">${escapeHtml(c)}</span>`)
        .join('');

      return `
        <article class="landing-card" data-pack-id="${escapeHtml(entry.id)}" tabindex="0" role="button" aria-label="進入 ${escapeHtml(entry.title)}">
          <div class="landing-card-top">
            <span class="start-badge">${escapeHtml(entry.badge || entry.title)}</span>
            <span class="landing-save-pill${saveInfo.hasSave ? ' saved' : ''}">${escapeHtml(saveInfo.text)}</span>
          </div>
          <h2 class="landing-card-title">${escapeHtml(entry.title)}</h2>
          <div class="landing-card-subtitle">${escapeHtml(entry.subtitle)}</div>
          <p class="landing-card-desc">${escapeHtml(entry.description)}</p>
          <div class="landing-card-chips">${chipsHtml}</div>
          <div class="landing-card-foot">
            <span class="landing-enter-btn">${saveInfo.hasSave ? '繼續／進入遊戲 →' : '進入遊戲 →'}</span>
          </div>
        </article>
      `;
    })
    .join('');

  wrap.innerHTML = `
    <div class="landing-shell">
      <header class="landing-header">
        <div class="landing-header-row">
          <span class="start-badge">simple_rpg_engine・遊戲大廳</span>
          <span class="landing-version-pill">${escapeHtml(APP_VERSION.version)}</span>
        </div>
        <h1 class="landing-title">${escapeHtml(title)}</h1>
        <p class="landing-subtitle">${escapeHtml(subtitle)}</p>
      </header>

      <div class="${gridClass}">
        ${cardsHtml || '<div class="landing-empty">目前尚未在 game-packs/packs.json 啟用任何遊戲資料包。</div>'}
      </div>

      ${pwaBannerHtml}
    </div>
  `;

  parentEl.appendChild(wrap);

  wrap.querySelectorAll('.landing-card').forEach((card) => {
    const packId = card.dataset.packId;
    const trigger = () => {
      if (packId) onSelectPack?.(packId);
    };
    card.addEventListener('click', trigger);
    card.addEventListener('keydown', (e) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        trigger();
      }
    });
  });

  return {
    destroy() {
      wrap.remove();
    },
  };
}
