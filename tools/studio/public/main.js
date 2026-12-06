import { initModelsView } from './modules/models-view.js';
import { initNpcsView } from './modules/npcs-view.js';
import { initPackView } from './modules/pack-view.js';
import { initQuestsView } from './modules/quests-view.js';
import { initStoryNpcsView } from './modules/story-npcs-view.js';

const statusEl = document.getElementById('studio-status');

function setStatus(msg, kind = '') {
  statusEl.textContent = msg;
  statusEl.className = `status-bar ${kind}`.trim();
}

async function apiJson(url, opts = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });
  const data = await res.json();
  if (!res.ok || data.ok === false) {
    throw new Error(data.error || '操作失敗');
  }
  return data;
}

const npcsView = initNpcsView({ apiJson, setStatus });
const questsView = initQuestsView({ apiJson, setStatus });
const modelsView = initModelsView({ apiJson, setStatus });
const storyNpcsView = initStoryNpcsView({
  apiJson,
  setStatus,
  onSynced: async () => {
    await Promise.allSettled([
      questsView.refreshMeta?.(),
      modelsView.refreshWorkspace?.(),
    ]);
  },
});
const packView = initPackView({
  apiJson,
  setStatus,
  onPackChanged: async () => {
    await Promise.allSettled([
      npcsView.init(),
      storyNpcsView.init(),
      questsView.init(),
      modelsView.init(),
    ]);
  },
});

const navButtons = [...document.querySelectorAll('.nav-btn')];
const modulePanels = [...document.querySelectorAll('.module-panel')];

function activateModule(modId, { updateHash = true } = {}) {
  const target = ['pack', 'npcs', 'quests', 'models'].includes(modId) ? modId : 'npcs';
  navButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.module === target));
  modulePanels.forEach((p) => p.classList.toggle('active', p.id === `module-${target}`));
  if (updateHash && window.location.hash !== `#${target}`) {
    window.history.replaceState(null, '', `#${target}`);
  }
  if (target === 'pack') {
    packView.refresh?.();
  } else if (target === 'quests') {
    questsView.refreshMeta?.();
  } else if (target === 'models') {
    modelsView.refreshWorkspace?.();
  } else if (target === 'npcs') {
    npcsView.refreshQuests?.();
    storyNpcsView.refresh?.();
  }
}

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => activateModule(btn.dataset.module));
});

const initialHash = window.location.hash.replace(/^#/, '');
if (initialHash) {
  activateModule(initialHash, { updateHash: false });
}

Promise.allSettled([
  packView.init(),
  npcsView.init(),
  storyNpcsView.init(),
  questsView.init(),
  modelsView.init(),
]).then((results) => {
  const rejected = results.find((r) => r.status === 'rejected');
  if (rejected) {
    setStatus(`部分模組初始化失敗：${rejected.reason?.message || rejected.reason}`, 'error');
  }
});
