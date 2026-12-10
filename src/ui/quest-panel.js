/**
 * 右上角可收合任務面板：顯示進行中與已完成任務、可接任務數量提示，並顯示任務進度通知 Toast
 */
import { getSaveNamespace, getVictoryConfig, isVictoryConditionMet } from '../core/game-config.js';
import { state } from '../core/state.js';
import { getQuestSnapshot, subscribeQuests } from '../systems/quests.js';

const COLLAPSE_STORAGE_KEY = `${getSaveNamespace()}.quest_panel_collapsed`;

const CATEGORY_META = {
  main: { label: '主線', cls: 'main' },
  side: { label: '支線', cls: 'side' },
  explore: { label: '探索', cls: 'explore' },
};

function getInitialCollapsed() {
  try {
    const saved = window.localStorage?.getItem(COLLAPSE_STORAGE_KEY);
    if (saved === '1') return true;
    if (saved === '0') return false;
  } catch {
    // 忽略儲存讀取異常
  }
  const narrow = typeof window !== 'undefined' && window.innerWidth <= 768;
  return Boolean(state.input?.mobileMode || narrow);
}

function saveCollapsedPreference(collapsed) {
  try {
    window.localStorage?.setItem(COLLAPSE_STORAGE_KEY, collapsed ? '1' : '0');
  } catch {
    // 忽略儲存寫入異常
  }
}

function formatShortTime(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  } catch {
    return '';
  }
}

export function createQuestPanel(parentEl, { onOpenVictory } = {}) {
  const panel = document.createElement('div');
  panel.className = 'hud-card hud-quest-panel';
  panel.id = 'hud-quest-panel';
  panel.style.display = 'none';

  const toast = document.createElement('div');
  toast.className = 'hud-quest-toast';
  toast.id = 'hud-quest-toast';

  let collapsed = getInitialCollapsed();
  let activeTab = 'active'; // 'active' | 'completed'
  let toastTimer = 0;
  let hasCollapsedPreview = false;

  panel.innerHTML = `
    <div class="quest-header" id="quest-panel-header">
      <div class="quest-header-left">
        <span class="quest-title-icon">📋</span>
        <span class="quest-title-text">任務面板</span>
        <span class="quest-summary-pill" id="quest-summary-pill">0 進行・0 完成</span>
      </div>
      <div class="quest-header-actions">
        <button type="button" class="hud-btn quest-toggle-btn" id="btn-toggle-quest-panel">收合 ▾</button>
      </div>
    </div>
    <div class="quest-collapsed-preview" id="quest-collapsed-preview" role="button" tabindex="0" aria-label="展開任務面板"></div>
    <div class="quest-body" id="quest-panel-body">
      <div class="quest-available-banner" id="quest-available-banner" style="display: none"></div>
      <button type="button" class="quest-available-banner quest-victory-banner" id="quest-victory-banner" style="display: none">
        🎉 全任務達成！點此觀看通關歡呼／重新開始
      </button>
      <div class="quest-tabs" id="quest-tabs">
        <button type="button" class="quest-tab active" data-tab="active">進行中 (0)</button>
        <button type="button" class="quest-tab" data-tab="completed">已完成 (0)</button>
      </div>
      <div class="quest-list" id="quest-list"></div>
    </div>
  `;

  parentEl.append(panel, toast);

  const headerEl = panel.querySelector('#quest-panel-header');
  const toggleBtn = panel.querySelector('#btn-toggle-quest-panel');
  const summaryPill = panel.querySelector('#quest-summary-pill');
  const collapsedPreviewEl = panel.querySelector('#quest-collapsed-preview');
  const availableBannerEl = panel.querySelector('#quest-available-banner');
  const victoryBannerEl = panel.querySelector('#quest-victory-banner');
  const bodyEl = panel.querySelector('#quest-panel-body');
  const tabsEl = panel.querySelector('#quest-tabs');
  const listEl = panel.querySelector('#quest-list');

  function applyCollapsedState() {
    panel.classList.toggle('collapsed', collapsed);
    bodyEl.style.display = collapsed ? 'none' : 'flex';
    if (collapsedPreviewEl) {
      collapsedPreviewEl.style.display = collapsed && hasCollapsedPreview ? 'flex' : 'none';
    }
    toggleBtn.textContent = collapsed ? '展開 ▸' : '收合 ▾';
  }

  function toggleCollapsed(e) {
    e?.stopPropagation();
    collapsed = !collapsed;
    saveCollapsedPreference(collapsed);
    applyCollapsedState();
  }

  toggleBtn.addEventListener('click', toggleCollapsed);
  headerEl.addEventListener('click', (e) => {
    if (e.target === toggleBtn) return;
    toggleCollapsed();
  });
  collapsedPreviewEl?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleCollapsed(e);
  });
  collapsedPreviewEl?.addEventListener('keydown', (e) => {
    if (e.code === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      toggleCollapsed(e);
    }
  });

  victoryBannerEl?.addEventListener('click', (e) => {
    e.stopPropagation();
    onOpenVictory?.();
  });

  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.quest-tab');
    if (!btn) return;
    activeTab = btn.dataset.tab || 'active';
    render(getQuestSnapshot());
  });

  function renderQuestCard(q, mode) {
    const card = document.createElement('div');
    card.className = `quest-card quest-card-${mode}`;

    const cat = CATEGORY_META[q.category] || CATEGORY_META.side;
    const topRow = document.createElement('div');
    topRow.className = 'quest-card-top';

    const catBadge = document.createElement('span');
    catBadge.className = `quest-cat-badge ${cat.cls}`;
    catBadge.textContent = cat.label;

    const title = document.createElement('span');
    title.className = 'quest-card-title';
    title.textContent = q.title;
    topRow.append(catBadge, title);

    if (mode === 'completed') {
      const doneTag = document.createElement('span');
      doneTag.className = 'quest-done-tag';
      const t = formatShortTime(q.completedAt);
      doneTag.textContent = t ? `✓ ${t}` : '✓ 已完成';
      topRow.appendChild(doneTag);
    }

    const desc = document.createElement('div');
    desc.className = 'quest-card-desc';
    desc.textContent = q.description;

    const objList = document.createElement('ul');
    objList.className = 'quest-obj-list';
    for (const obj of q.objectives || []) {
      const li = document.createElement('li');
      li.className = `quest-obj-item${obj.done ? ' done' : ''}`;

      const mark = document.createElement('span');
      mark.className = 'quest-obj-mark';
      mark.textContent = obj.done ? '☑' : '☐';

      const textWrap = document.createElement('span');
      textWrap.className = 'quest-obj-text';
      textWrap.textContent =
        obj.target > 1 ? `${obj.label} (${obj.current}/${obj.target})` : obj.label;

      li.append(mark, textWrap);
      if (obj.hint && !obj.done) {
        const hint = document.createElement('span');
        hint.className = 'quest-obj-hint';
        hint.textContent = obj.hint;
        li.appendChild(hint);
      }
      objList.appendChild(li);
    }

    card.append(topRow, desc, objList);

    if (q.rewardLabel) {
      const foot = document.createElement('div');
      foot.className = 'quest-card-foot';
      const reward = document.createElement('span');
      reward.className = 'quest-reward-pill';
      reward.textContent = `🎁 ${q.rewardLabel}`;
      foot.appendChild(reward);
      card.appendChild(foot);
    }

    return card;
  }

  function renderCollapsedPreview(snapshot) {
    if (!collapsedPreviewEl) return;
    collapsedPreviewEl.innerHTML = '';
    const { counts } = snapshot;
    const activeItems = snapshot.active || [];

    const victoryReady = isVictoryConditionMet(snapshot, getVictoryConfig());
    const triggerQuestMode = Boolean(getVictoryConfig()?.triggerQuestId);

    if (activeItems.length > 0) {
      for (const q of activeItems) {
        const row = document.createElement('div');
        row.className = 'quest-collapsed-item';

        const cat = CATEGORY_META[q.category] || CATEGORY_META.side;
        const catBadge = document.createElement('span');
        catBadge.className = `quest-cat-badge ${cat.cls} compact`;
        catBadge.textContent = cat.label;

        const title = document.createElement('span');
        title.className = 'quest-collapsed-title';
        title.textContent = q.title;
        row.append(catBadge, title);

        const objs = q.objectives || [];
        if (objs.length > 0) {
          const doneCount = objs.filter((o) => o.done).length;
          const progress = document.createElement('span');
          progress.className = 'quest-collapsed-progress';
          progress.textContent = `${doneCount}/${objs.length}`;
          row.appendChild(progress);
        }

        collapsedPreviewEl.appendChild(row);
      }
      hasCollapsedPreview = true;
    } else if (victoryReady && counts.available === 0) {
      const note = document.createElement('div');
      note.className = 'quest-collapsed-note victory';
      note.textContent = triggerQuestMode
        ? '🎂 主線達成！點此前往慶生畫面'
        : '🎉 全任務達成！點此展開';
      collapsedPreviewEl.appendChild(note);
      hasCollapsedPreview = true;
    } else if (counts.available > 0) {
      const note = document.createElement('div');
      note.className = 'quest-collapsed-note';
      note.textContent = `💬 有 ${counts.available} 個可接任務`;
      collapsedPreviewEl.appendChild(note);
      hasCollapsedPreview = true;
    } else {
      hasCollapsedPreview = false;
    }

    collapsedPreviewEl.style.display = collapsed && hasCollapsedPreview ? 'flex' : 'none';
  }

  function render(snapshot) {
    if (!snapshot) return;
    const { counts } = snapshot;
    const victoryCfg = getVictoryConfig();
    const victoryReady = isVictoryConditionMet(snapshot, victoryCfg);
    summaryPill.textContent =
      counts.available > 0
        ? `${counts.active} 進行・${counts.completed} 完成・${counts.available} 可接`
        : `${counts.active} 進行・${counts.completed} 完成`;
    renderCollapsedPreview(snapshot);

    if (counts.available > 0) {
      availableBannerEl.style.display = 'block';
      availableBannerEl.textContent = `💬 可接任務：${counts.available} 個（與各地 NPC 對話後接取）`;
    } else {
      availableBannerEl.style.display = 'none';
      availableBannerEl.textContent = '';
    }
    if (victoryBannerEl) {
      victoryBannerEl.style.display = victoryReady ? 'block' : 'none';
      if (victoryCfg?.triggerQuestId) {
        victoryBannerEl.textContent = '🎂 主線達成！點此重播慶生畫面／重新開始';
      } else {
        victoryBannerEl.textContent = '🎉 全任務達成！點此觀看通關歡呼／重新開始';
      }
    }

    tabsEl.querySelectorAll('.quest-tab').forEach((btn) => {
      const tab = btn.dataset.tab;
      btn.classList.toggle('active', tab === activeTab);
      if (tab === 'active') btn.textContent = `進行中 (${counts.active})`;
      if (tab === 'completed') btn.textContent = `已完成 (${counts.completed})`;
    });

    listEl.innerHTML = '';
    const safeTab = activeTab === 'completed' ? 'completed' : 'active';
    const items = snapshot[safeTab] || [];
    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'quest-empty';
      empty.textContent =
        safeTab === 'active'
          ? counts.available > 0
            ? `目前沒有進行中的任務，還有 ${counts.available} 個可接任務，快去找各地 NPC 聊聊吧！`
            : '目前沒有進行中的任務，四處探索看看吧！'
          : '尚未完成任何任務，快去探索民輝公園和周邊街道吧！';
      listEl.appendChild(empty);
      return;
    }

    for (const q of items) {
      listEl.appendChild(renderQuestCard(q, safeTab));
    }
  }

  function showToast(message, kind = 'info') {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.className = `hud-quest-toast active toast-${kind}`;
    toastTimer = setTimeout(() => {
      toast.classList.remove('active');
    }, 3200);
  }

  applyCollapsedState();
  render(getQuestSnapshot());
  const unsubscribe = subscribeQuests(render);

  return {
    update() {
      panel.style.display = state.gameStarted && !state.celebrating ? 'flex' : 'none';
    },
    showToast,
    refresh() {
      render(getQuestSnapshot());
    },
    destroy() {
      unsubscribe();
      clearTimeout(toastTimer);
      panel.remove();
      toast.remove();
    },
  };
}
