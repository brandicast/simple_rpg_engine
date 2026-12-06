const statusBar = document.getElementById('status-bar');
const cliLog = document.getElementById('cli-log');
const chkForceSync = document.getElementById('chk-force-sync');

function setStatus(msg, kind = '') {
  statusBar.textContent = msg;
  statusBar.className = `status-bar ${kind}`.trim();
}

async function api(url, opts = {}) {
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

async function encodeSelectedPhotos(fileInput) {
  const files = [...(fileInput?.files || [])];
  const out = [];
  for (const f of files) {
    const buf = await f.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    out.push({ name: f.name, base64: btoa(bin) });
  }
  return out;
}

function logResults(...results) {
  const lines = [];
  for (const r of results) {
    if (!r) continue;
    if (r.stdout) lines.push(r.stdout);
    if (r.stderr) lines.push(r.stderr);
  }
  cliLog.textContent = lines.join('\n') || '完成。';
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
  });
});

let availableQuests = [];

function renderQuestChecksBox(boxId, selectedIds = []) {
  const box = document.getElementById(boxId);
  if (!box) return;
  box.innerHTML = '';
  const selected = new Set(Array.isArray(selectedIds) ? selectedIds : []);
  if (availableQuests.length === 0) {
    box.textContent = '目前專案尚無任務可綁定。';
    return;
  }
  for (const q of availableQuests) {
    const lbl = document.createElement('label');
    lbl.className = 'chk-inline';
    lbl.style.background = '#fff';
    lbl.style.border = '1px solid #8a735e';
    lbl.style.borderRadius = '6px';
    lbl.style.padding = '3px 7px';
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.value = q.id;
    chk.checked = selected.has(q.id);
    lbl.append(chk, document.createTextNode(`${q.title} (${q.id})`));
    box.appendChild(lbl);
  }
}

function renderNpcQuestChecks(selectedIds = []) {
  renderQuestChecksBox('n-appear-quests', selectedIds);
}

function renderNpcActiveQuestChecks(selectedIds = []) {
  renderQuestChecksBox('n-appear-active-quests', selectedIds);
}

function getSelectedBoxQuests(boxId) {
  const box = document.getElementById(boxId);
  if (!box) return [];
  return [...box.querySelectorAll('input[type="checkbox"]:checked')].map((el) => el.value).filter(Boolean);
}

function getSelectedNpcQuests() {
  return getSelectedBoxQuests('n-appear-quests');
}

function getSelectedNpcActiveQuests() {
  return getSelectedBoxQuests('n-appear-active-quests');
}

async function refreshWorkspace() {
  const ws = await api('/api/workspace');
  availableQuests = Array.isArray(ws.quests) ? ws.quests : [];
  renderNpcQuestChecks(getSelectedNpcQuests());
  renderNpcActiveQuestChecks(getSelectedNpcActiveQuests());
  const mList = document.getElementById('models-inbox-list');
  mList.innerHTML = '';
  for (const item of ws.modelsInbox || []) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'list-item';
    btn.textContent = `${item.folder}（照片 ${item.photos.length} 張）`;
    btn.addEventListener('click', () => {
      const info = item.info || {};
      document.getElementById('m-folder').value = item.folder;
      document.getElementById('m-id').value = info.id || '';
      document.getElementById('m-name').value = info.name || item.folder;
      document.getElementById('m-category').value = info.category || 'building';
      document.getElementById('m-district').value = info.district || 'daan';
      document.getElementById('m-facing').value = info.appearance?.facing || info.location?.facing || 's';
      document.getElementById('m-coords').value = Array.isArray(info.location?.coords) ? info.location.coords.join(', ') : '0, 0';
      document.getElementById('m-osmid').value = info.location?.osmId || '';
      document.getElementById('m-size').value = Array.isArray(info.appearance?.size) ? info.appearance.size.join(', ') : '';
      document.getElementById('m-color').value = info.appearance?.color || '#f4ead5';
      document.getElementById('m-desc').value = info.appearance?.description || '';
      document.getElementById('m-inter-on').checked = info.interaction?.enabled !== false;
      document.getElementById('m-inter-label').value = info.interaction?.label || '';
      document.getElementById('m-inter-text').value = info.interaction?.text || '';
      document.getElementById('m-enterable').checked = Boolean(info.interior?.enterable);
      document.getElementById('m-floors').value = info.interior?.floors || 1;
      document.getElementById('m-stairs').checked = Boolean(info.interior?.hasStairs);
      document.getElementById('m-rooftop').checked = Boolean(info.interior?.hasRooftop);
      setStatus(`已載入物件資料夾：${item.folder}`, 'ok');
    });
    mList.appendChild(btn);
  }

  const nList = document.getElementById('npcs-inbox-list');
  nList.innerHTML = '';
  for (const item of ws.npcsInbox || []) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'list-item';
    btn.textContent = `${item.folder}（照片 ${item.photos.length} 張）`;
    btn.addEventListener('click', () => {
      const first = Array.isArray(item.info) ? item.info[0] : item.info || {};
      document.getElementById('n-folder').value = item.folder;
      document.getElementById('n-id').value = first.id || '';
      document.getElementById('n-name').value = first.name || item.folder;
      document.getElementById('n-district').value = first.district || 'daan';
      document.getElementById('n-coords').value = Array.isArray(first.location?.coords) ? first.location.coords.join(', ') : '0, 0';
      document.getElementById('n-facing').value = first.location?.facing || first.appearance?.facing || 's';
      document.getElementById('n-archetype').value = first.appearance?.archetype || 'human';
      document.getElementById('n-gender').value = first.appearance?.gender || 'neutral';
      document.getElementById('n-anim').value = first.appearance?.animation || 'none';
      document.getElementById('n-desc').value = first.appearance?.description || '';
      document.getElementById('n-greeting').value = first.dialog?.greeting || first.interaction?.text || '';
      const req = Array.isArray(first.appearAfterQuests)
        ? first.appearAfterQuests
        : first.appearAfterQuest
          ? [first.appearAfterQuest]
          : [];
      renderNpcQuestChecks(req);
      const reqActive = Array.isArray(first.appearOnQuestActive)
        ? first.appearOnQuestActive
        : first.appearAfterAcceptQuests
          ? first.appearAfterAcceptQuests
          : first.appearAfterAcceptQuest
            ? [first.appearAfterAcceptQuest]
            : [];
      renderNpcActiveQuestChecks(reqActive);
      setStatus(`已載入 NPC 資料夾：${item.folder}`, 'ok');
    });
    nList.appendChild(btn);
  }

  const pList = document.getElementById('built-players-list');
  pList.innerHTML = '';
  for (const id of ws.builtPlayers || []) {
    const div = document.createElement('div');
    div.className = 'list-item';
    div.textContent = id;
    pList.appendChild(div);
  }
}

async function saveModel(runSync) {
  const coords = document.getElementById('m-coords').value.split(',').map((s) => Number(s.trim())).filter(Number.isFinite);
  const size = document.getElementById('m-size').value.split(',').map((s) => Number(s.trim())).filter(Number.isFinite);
  const osmVal = Number(document.getElementById('m-osmid').value);
  const info = {
    id: document.getElementById('m-id').value.trim(),
    name: document.getElementById('m-name').value.trim(),
    category: document.getElementById('m-category').value,
    district: document.getElementById('m-district').value.trim() || 'daan',
    location: {
      ...(Number.isFinite(osmVal) && osmVal > 0 ? { osmId: osmVal, snapOsm: true } : {}),
      coords: coords.length >= 2 ? [coords[0], coords[1]] : [0, 0],
      facing: document.getElementById('m-facing').value,
    },
    appearance: {
      facing: document.getElementById('m-facing').value,
      ...(size.length >= 3 ? { size: [size[0], size[1], size[2]] } : {}),
      color: document.getElementById('m-color').value.trim() || '#f4ead5',
      description: document.getElementById('m-desc').value.trim(),
    },
    interaction: {
      enabled: document.getElementById('m-inter-on').checked,
      label: document.getElementById('m-inter-label').value.trim(),
      text: document.getElementById('m-inter-text').value.trim(),
    },
    interior: {
      enterable: document.getElementById('m-enterable').checked,
      floors: Math.max(1, Number(document.getElementById('m-floors').value) || 1),
      hasStairs: document.getElementById('m-stairs').checked,
      hasRooftop: document.getElementById('m-rooftop').checked,
    },
  };
  const photos = await encodeSelectedPhotos(document.getElementById('m-photos'));
  const res = await api('/api/models/save', {
    method: 'POST',
    body: JSON.stringify({
      folder: document.getElementById('m-folder').value.trim(),
      info,
      photos,
      runSync,
      force: chkForceSync.checked,
    }),
  });
  logResults(res.syncResult, res.checkResult);
  await refreshWorkspace();
  setStatus(`已寫入 ${res.relRoot ? `${res.relRoot}/` : ''}photos-inbox/models/${res.folder}/info.json${runSync ? ' 並完成同步檢查' : ''}`, 'ok');
}

async function saveNpc(runSync) {
  const coords = document.getElementById('n-coords').value.split(',').map((s) => Number(s.trim())).filter(Number.isFinite);
  const name = document.getElementById('n-name').value.trim();
  const appearAfterQuests = getSelectedNpcQuests();
  const appearOnQuestActive = getSelectedNpcActiveQuests();
  const info = {
    id: document.getElementById('n-id').value.trim(),
    name,
    category: 'npc',
    district: document.getElementById('n-district').value,
    ...(appearAfterQuests.length > 0 ? { appearAfterQuests } : {}),
    ...(appearOnQuestActive.length > 0 ? { appearOnQuestActive } : {}),
    location: {
      coords: coords.length >= 2 ? [coords[0], coords[1]] : [0, 0],
      facing: document.getElementById('n-facing').value,
    },
    appearance: {
      archetype: document.getElementById('n-archetype').value,
      gender: document.getElementById('n-gender').value,
      animation: document.getElementById('n-anim').value || 'none',
      description: document.getElementById('n-desc').value.trim(),
    },
    interaction: {
      enabled: true,
      label: `和${name}聊天`,
    },
    dialog: {
      greeting: document.getElementById('n-greeting').value.trim(),
    },
  };
  const photos = await encodeSelectedPhotos(document.getElementById('n-photos'));
  const res = await api('/api/npcs/save', {
    method: 'POST',
    body: JSON.stringify({
      folder: document.getElementById('n-folder').value.trim(),
      info,
      photos,
      runSync,
      force: chkForceSync.checked,
    }),
  });
  logResults(res.syncResult, res.checkResult);
  await refreshWorkspace();
  setStatus(`已寫入 ${res.relRoot ? `${res.relRoot}/` : ''}photos-inbox/npcs/${res.folder}/info.json${runSync ? ' 並完成同步檢查' : ''}`, 'ok');
}

document.getElementById('btn-save-model').addEventListener('click', () => saveModel(false).catch((e) => setStatus(e.message, 'error')));
document.getElementById('btn-save-sync-model').addEventListener('click', () => saveModel(true).catch((e) => setStatus(e.message, 'error')));
document.getElementById('btn-save-npc').addEventListener('click', () => saveNpc(false).catch((e) => setStatus(e.message, 'error')));
document.getElementById('btn-save-sync-npc').addEventListener('click', () => saveNpc(true).catch((e) => setStatus(e.message, 'error')));

document.getElementById('btn-scaf-obj').addEventListener('click', async () => {
  try {
    const res = await api('/api/scaffold-object', {
      method: 'POST',
      body: JSON.stringify({
        id: document.getElementById('scaf-id').value.trim(),
        name: document.getElementById('scaf-name').value.trim(),
        x: Number(document.getElementById('scaf-x').value),
        z: Number(document.getElementById('scaf-z').value),
        category: document.getElementById('scaf-cat').value,
        interactive: document.getElementById('scaf-inter').checked,
      }),
    });
    logResults(res.scaffoldResult, res.checkResult);
    setStatus('已建立物件手寫骨架。', 'ok');
  } catch (e) {
    setStatus(e.message, 'error');
  }
});

document.getElementById('btn-scaf-player').addEventListener('click', async () => {
  try {
    const photos = await encodeSelectedPhotos(document.getElementById('p-photos'));
    const res = await api('/api/player/scaffold', {
      method: 'POST',
      body: JSON.stringify({
        id: document.getElementById('p-id').value.trim(),
        name: document.getElementById('p-name').value.trim(),
        photos,
      }),
    });
    logResults(res.scaffoldResult, res.checkResult);
    await refreshWorkspace();
    setStatus('已建立主角模型模板並驗證通過！', 'ok');
  } catch (e) {
    setStatus(e.message, 'error');
  }
});

document.getElementById('btn-sync-inbox').addEventListener('click', async () => {
  try {
    setStatus('正在執行 sync-inbox + check...');
    const res = await api('/api/sync', {
      method: 'POST',
      body: JSON.stringify({ force: chkForceSync.checked }),
    });
    logResults(res.syncResult, res.checkResult);
    await refreshWorkspace();
    setStatus('sync-inbox 與 check 完成！', 'ok');
  } catch (e) {
    setStatus(e.message, 'error');
  }
});

document.getElementById('btn-refresh').addEventListener('click', () => refreshWorkspace().catch((e) => setStatus(e.message, 'error')));

refreshWorkspace().catch((e) => setStatus(e.message, 'error'));
