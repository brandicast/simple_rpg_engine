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

export function initModelsView({ apiJson, setStatus }) {
  const cliLog = document.getElementById('m-cli-log');
  const chkForceSync = document.getElementById('m-chk-force-sync');

  const subBtns = [...document.querySelectorAll('[data-model-tab]')];
  const panes = {
    object: document.getElementById('model-pane-object'),
    npc: document.getElementById('model-pane-npc'),
    player: document.getElementById('model-pane-player'),
  };
  subBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.modelTab;
      subBtns.forEach((b) => b.classList.toggle('active', b === btn));
      Object.entries(panes).forEach(([k, p]) => p.classList.toggle('active', k === target));
    });
  });

  function logResults(...results) {
    const lines = [];
    for (const r of results) {
      if (!r) continue;
      if (r.stdout) lines.push(r.stdout);
      if (r.stderr) lines.push(r.stderr);
    }
    cliLog.textContent = lines.join('\n') || '完成。';
  }

  let availableQuests = [];

  function renderQuestCheckBox(boxId, selectedIds = []) {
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
      lbl.className = 'chip-item';
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.value = q.id;
      chk.checked = selected.has(q.id);
      lbl.append(chk, document.createTextNode(`${q.title} (${q.id})`));
      box.appendChild(lbl);
    }
  }

  function renderNpcQuestChecks(selectedIds = []) {
    renderQuestCheckBox('mn-appear-quests', selectedIds);
  }

  function renderNpcActiveQuestChecks(selectedIds = []) {
    renderQuestCheckBox('mn-appear-active-quests', selectedIds);
  }

  function getSelectedBoxQuests(boxId) {
    const box = document.getElementById(boxId);
    if (!box) return [];
    return [...box.querySelectorAll('input[type="checkbox"]:checked')].map((el) => el.value).filter(Boolean);
  }

  function getSelectedNpcQuests() {
    return getSelectedBoxQuests('mn-appear-quests');
  }

  function getSelectedNpcActiveQuests() {
    return getSelectedBoxQuests('mn-appear-active-quests');
  }

  async function refreshWorkspace() {
    const ws = await apiJson('/api/models/workspace');
    availableQuests = Array.isArray(ws.quests) ? ws.quests : [];
    renderNpcQuestChecks(getSelectedNpcQuests());
    renderNpcActiveQuestChecks(getSelectedNpcActiveQuests());

    const mList = document.getElementById('m-inbox-list');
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

    const nList = document.getElementById('mn-inbox-list');
    nList.innerHTML = '';
    for (const item of ws.npcsInbox || []) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'list-item';
      btn.textContent = `${item.folder}（照片 ${item.photos.length} 張）`;
      btn.addEventListener('click', () => {
        const first = Array.isArray(item.info) ? item.info[0] : item.info || {};
        document.getElementById('mn-folder').value = item.folder;
        document.getElementById('mn-id').value = first.id || '';
        document.getElementById('mn-name').value = first.name || item.folder;
        document.getElementById('mn-district').value = first.district || 'daan';
        document.getElementById('mn-coords').value = Array.isArray(first.location?.coords) ? first.location.coords.join(', ') : '0, 0';
        document.getElementById('mn-facing').value = first.location?.facing || first.appearance?.facing || 's';
        document.getElementById('mn-archetype').value = first.appearance?.archetype || 'human';
        document.getElementById('mn-gender').value = first.appearance?.gender || 'neutral';
        document.getElementById('mn-anim').value = first.appearance?.animation || 'none';
        document.getElementById('mn-desc').value = first.appearance?.description || '';
        document.getElementById('mn-greeting').value = first.dialog?.greeting || first.interaction?.text || '';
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

    const pList = document.getElementById('mp-built-list');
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
    const res = await apiJson('/api/models/models/save', {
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
    const coords = document.getElementById('mn-coords').value.split(',').map((s) => Number(s.trim())).filter(Number.isFinite);
    const name = document.getElementById('mn-name').value.trim();
    const appearAfterQuests = getSelectedNpcQuests();
    const appearOnQuestActive = getSelectedNpcActiveQuests();
    const info = {
      id: document.getElementById('mn-id').value.trim(),
      name,
      category: 'npc',
      district: document.getElementById('mn-district').value,
      ...(appearAfterQuests.length > 0 ? { appearAfterQuests } : {}),
      ...(appearOnQuestActive.length > 0 ? { appearOnQuestActive } : {}),
      location: {
        coords: coords.length >= 2 ? [coords[0], coords[1]] : [0, 0],
        facing: document.getElementById('mn-facing').value,
      },
      appearance: {
        archetype: document.getElementById('mn-archetype').value,
        gender: document.getElementById('mn-gender').value,
        animation: document.getElementById('mn-anim').value || 'none',
        description: document.getElementById('mn-desc').value.trim(),
      },
      interaction: {
        enabled: true,
        label: `和${name}聊天`,
      },
      dialog: {
        greeting: document.getElementById('mn-greeting').value.trim(),
      },
    };
    const photos = await encodeSelectedPhotos(document.getElementById('mn-photos'));
    const res = await apiJson('/api/models/npcs/save', {
      method: 'POST',
      body: JSON.stringify({
        folder: document.getElementById('mn-folder').value.trim(),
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

  document.getElementById('btn-m-save-model').addEventListener('click', () => saveModel(false).catch((e) => setStatus(e.message, 'error')));
  document.getElementById('btn-m-save-sync-model').addEventListener('click', () => saveModel(true).catch((e) => setStatus(e.message, 'error')));
  document.getElementById('btn-m-save-npc').addEventListener('click', () => saveNpc(false).catch((e) => setStatus(e.message, 'error')));
  document.getElementById('btn-m-save-sync-npc').addEventListener('click', () => saveNpc(true).catch((e) => setStatus(e.message, 'error')));

  document.getElementById('btn-m-scaf-obj').addEventListener('click', async () => {
    try {
      const res = await apiJson('/api/models/scaffold-object', {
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

  document.getElementById('btn-m-scaf-player').addEventListener('click', async () => {
    try {
      const photos = await encodeSelectedPhotos(document.getElementById('mp-photos'));
      const res = await apiJson('/api/models/player/scaffold', {
        method: 'POST',
        body: JSON.stringify({
          id: document.getElementById('mp-id').value.trim(),
          name: document.getElementById('mp-name').value.trim(),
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

  document.getElementById('btn-m-sync-inbox').addEventListener('click', async () => {
    try {
      setStatus('正在執行 sync-inbox + check...');
      const res = await apiJson('/api/models/sync', {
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

  document.getElementById('btn-m-refresh').addEventListener('click', () => refreshWorkspace().catch((e) => setStatus(e.message, 'error')));

  return {
    init: refreshWorkspace,
    refreshWorkspace: () => refreshWorkspace().catch(() => {}),
  };
}
