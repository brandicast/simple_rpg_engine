import { createDialogEditor } from './dialog-editor.js';

function encodeSelectedPhotos(fileInput) {
  const files = [...(fileInput?.files || [])];
  return Promise.all(
    files.map(async (f) => {
      const buf = await f.arrayBuffer();
      const bytes = new Uint8Array(buf);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return { name: f.name, base64: btoa(bin) };
    })
  );
}

function normalizeFloorForForm(rawFloor) {
  const s = String(rawFloor ?? '1').trim().toUpperCase();
  if (s === 'RF' || s === 'ROOF' || s === '頂樓') return 'RF';
  const n = Number.parseInt(s.replace(/F$/i, ''), 10);
  return Number.isFinite(n) && n >= 1 ? `${n}F` : '1F';
}

function makeDefaultNpcItem(defaultDistrict = 'daan', seq = 1) {
  return {
    id: `npc-story-${Date.now().toString(36).slice(-4)}-${seq}`,
    name: `新劇情 NPC ${seq}`,
    category: 'npc',
    district: defaultDistrict || 'daan',
    appearAfterQuests: [],
    appearOnQuestActive: [],
    location: {
      coords: [0, 0],
      facing: 's',
      address: '',
    },
    appearance: {
      archetype: 'human',
      gender: 'female',
      description: '短髮女生，穿米白上衣與深藍長褲',
      animation: 'none',
    },
    interaction: {
      enabled: true,
      label: `與新劇情 NPC ${seq} 對話`,
      text: '',
    },
    dialog: {
      greeting: '你好！歡迎來到這裡。',
    },
  };
}

function cloneRawNpcItem(item) {
  return JSON.parse(JSON.stringify(item && typeof item === 'object' ? item : makeDefaultNpcItem()));
}

export function initStoryNpcsView({ apiJson, setStatus, onSynced } = {}) {
  const folderListEl = document.getElementById('sn-folder-list');
  const npcListEl = document.getElementById('sn-npc-list');
  const npcCountPill = document.getElementById('sn-npc-count');
  const chkForce = document.getElementById('npc-chk-force');

  const inpFolder = document.getElementById('sn-folder');
  const inpId = document.getElementById('sn-id');
  const inpName = document.getElementById('sn-name');
  const selDistrict = document.getElementById('sn-district');
  const inpNotes = document.getElementById('sn-notes');

  const selLocType = document.getElementById('sn-loc-type');
  const outdoorBox = document.getElementById('sn-loc-outdoor');
  const indoorBox = document.getElementById('sn-loc-indoor');
  const inpGpsPaste = document.getElementById('sn-gps-paste');
  const inpLat = document.getElementById('sn-lat');
  const inpLon = document.getElementById('sn-lon');
  const inpCoords = document.getElementById('sn-coords');
  const selRoom = document.getElementById('sn-room');
  const selFloor = document.getElementById('sn-floor');
  const inpRoomCoords = document.getElementById('sn-room-coords');
  const selFacing = document.getElementById('sn-facing');
  const inpAddress = document.getElementById('sn-address');

  const selArchetype = document.getElementById('sn-archetype');
  const selGender = document.getElementById('sn-gender');
  const selAnim = document.getElementById('sn-anim');
  const inpDesc = document.getElementById('sn-desc');

  const chkInterOn = document.getElementById('sn-inter-on');
  const inpInterLabel = document.getElementById('sn-inter-label');
  const inpInterText = document.getElementById('sn-inter-text');
  const questsBox = document.getElementById('sn-appear-quests');
  const activeQuestsBox = document.getElementById('sn-appear-active-quests');
  const photosListEl = document.getElementById('sn-photos-list');
  const inpPhotos = document.getElementById('sn-photos');

  const dialogContainer = document.getElementById('sn-dialog-editor');
  const cliLog = document.getElementById('sn-cli-log');
  const btnRemoveNpc = document.getElementById('btn-sn-remove-npc');
  const btnDelFolder = document.getElementById('btn-sn-del-folder');

  let workspace = {
    relRoot: '',
    npcsInbox: [],
    zones: [],
    rooms: [],
    mrtStations: [],
    quests: [],
  };
  let activeFolder = '';
  let currentFolderItems = [];
  let currentFolderWasArray = false;
  let selectedNpcIdx = 0;

  const dialogEditor = createDialogEditor({
    container: dialogContainer,
    getMeta: () => ({
      quests: workspace.quests || [],
      rooms: workspace.rooms || [],
      mrtStations: workspace.mrtStations || [],
    }),
    onChange: () => {
      if (currentFolderItems[selectedNpcIdx]) {
        currentFolderItems[selectedNpcIdx].dialog = dialogEditor.getValue();
        renderNpcListInFolder();
      }
    },
  });

  function renderDistrictOptions(selectedVal) {
    const val = String(selectedVal || 'daan').trim().toLowerCase() || 'daan';
    selDistrict.innerHTML = '';
    const seen = new Set();
    for (const z of workspace.zones || []) {
      seen.add(z.id);
      const opt = document.createElement('option');
      opt.value = z.id;
      opt.textContent = `${z.id}（${z.name}）`;
      selDistrict.appendChild(opt);
    }
    if (!seen.has(val)) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = `${val}（自訂分區）`;
      selDistrict.appendChild(opt);
    }
    selDistrict.value = val;
  }

  function renderRoomOptions(selectedRoomId, selectedFloor) {
    const rooms = workspace.rooms || [];
    selRoom.innerHTML = '';
    if (rooms.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = '（目前資料包無室內房間）';
      selRoom.appendChild(opt);
    }
    for (const r of rooms) {
      const opt = document.createElement('option');
      opt.value = r.id;
      const rfTxt = r.hasRooftop ? '+RF' : '';
      opt.textContent = `${r.name} (${r.id}・1F~${r.floors}F${rfTxt})`;
      selRoom.appendChild(opt);
    }
    if (selectedRoomId && !rooms.some((r) => r.id === selectedRoomId)) {
      const opt = document.createElement('option');
      opt.value = selectedRoomId;
      opt.textContent = `${selectedRoomId}（既有設定）`;
      selRoom.appendChild(opt);
    }
    selRoom.value = selectedRoomId || rooms[0]?.id || '';
    renderFloorOptions(selRoom.value, selectedFloor);
  }

  function renderFloorOptions(roomId, selectedFloor) {
    const rooms = workspace.rooms || [];
    const room = rooms.find((r) => r.id === roomId);
    const total = Math.max(1, Number(room?.floors) || 1);
    const labels = room?.floorLabels || {};
    selFloor.innerHTML = '';
    for (let i = 1; i <= total; i++) {
      const k = String(i);
      const val = `${i}F`;
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = labels[k] ? `${val} — ${labels[k]}` : val;
      selFloor.appendChild(opt);
    }
    if (room?.hasRooftop) {
      const rfOpt = document.createElement('option');
      rfOpt.value = 'RF';
      rfOpt.textContent = labels.RF ? `RF 頂樓 — ${labels.RF}` : 'RF 頂樓';
      selFloor.appendChild(rfOpt);
    }
    const targetFloor = normalizeFloorForForm(selectedFloor || '1F');
    if (![...selFloor.options].some((o) => o.value === targetFloor)) {
      const opt = document.createElement('option');
      opt.value = targetFloor;
      opt.textContent = targetFloor;
      selFloor.appendChild(opt);
    }
    selFloor.value = targetFloor;
  }

  function renderQuestCheckGroup(box, selectedIds = []) {
    if (!box) return;
    box.innerHTML = '';
    const quests = workspace.quests || [];
    const selected = new Set(Array.isArray(selectedIds) ? selectedIds : []);
    if (quests.length === 0) {
      box.textContent = '目前專案尚無任務可綁定。';
      return;
    }
    for (const q of quests) {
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

  function renderAppearQuestChecks(selectedIds = []) {
    renderQuestCheckGroup(questsBox, selectedIds);
  }

  function renderAppearActiveQuestChecks(selectedIds = []) {
    renderQuestCheckGroup(activeQuestsBox, selectedIds);
  }

  function getSelectedQuestGroup(box) {
    if (!box) return [];
    return [...box.querySelectorAll('input[type="checkbox"]:checked')]
      .map((el) => el.value)
      .filter(Boolean);
  }

  function getSelectedAppearQuests() {
    return getSelectedQuestGroup(questsBox);
  }

  function getSelectedAppearActiveQuests() {
    return getSelectedQuestGroup(activeQuestsBox);
  }

  function updateLocTypeVisibility() {
    const isIndoor = selLocType.value === 'indoor';
    outdoorBox.style.display = isIndoor ? 'none' : 'block';
    indoorBox.style.display = isIndoor ? 'block' : 'none';
  }

  function parseCoordsText(txt) {
    const nums = String(txt || '')
      .split(/[,，\s]+/)
      .map((s) => Number(s.trim()))
      .filter(Number.isFinite);
    return nums.length >= 2 ? [nums[0], nums[1]] : null;
  }

  function flushFormToCurrentNpc() {
    const raw = currentFolderItems[selectedNpcIdx];
    if (!raw) return;

    const name = inpName.value.trim() || '未命名 NPC';
    const id = inpId.value.trim();
    const district = selDistrict.value.trim() || 'daan';
    const appearAfterQuests = getSelectedAppearQuests();
    const appearOnQuestActive = getSelectedAppearActiveQuests();
    const facing = selFacing.value || 's';
    const address = inpAddress.value.trim();

    const prevLoc = raw.location && typeof raw.location === 'object' ? { ...raw.location } : {};
    let nextLoc;
    if (selLocType.value === 'indoor') {
      delete prevLoc.latlon;
      const rc = parseCoordsText(inpRoomCoords.value) || [0, 0];
      nextLoc = {
        ...prevLoc,
        roomId: selRoom.value.trim(),
        floor: selFloor.value || '1F',
        coords: rc,
        facing,
        ...(address ? { address } : {}),
      };
      if (!address) delete nextLoc.address;
    } else {
      delete prevLoc.roomId;
      delete prevLoc.floor;
      delete prevLoc.roomCoords;
      const coords = parseCoordsText(inpCoords.value);
      const lat = Number(inpLat.value.trim());
      const lon = Number(inpLon.value.trim());
      const hasLatLon =
        inpLat.value.trim() !== '' &&
        inpLon.value.trim() !== '' &&
        Number.isFinite(lat) &&
        Number.isFinite(lon);
      nextLoc = {
        ...prevLoc,
        ...(coords ? { coords } : {}),
        ...(hasLatLon ? { latlon: [lat, lon] } : {}),
        facing,
        ...(address ? { address } : {}),
      };
      if (!coords && !hasLatLon) nextLoc.coords = [0, 0];
      if (!coords) delete nextLoc.coords;
      if (!hasLatLon) delete nextLoc.latlon;
      if (!address) delete nextLoc.address;
    }

    const prevApp = raw.appearance && typeof raw.appearance === 'object' ? { ...raw.appearance } : {};
    delete prevApp.hairStyle;
    delete prevApp.colors;
    delete prevApp.accessories;

    const prevInter = raw.interaction && typeof raw.interaction === 'object' ? { ...raw.interaction } : {};
    const interLabel = inpInterLabel.value.trim() || `與 ${name} 對話`;
    const interText = inpInterText.value.trim();

    const nextObj = {
      ...raw,
      ...(id ? { id } : {}),
      name,
      category: 'npc',
      district,
      ...(appearAfterQuests.length > 0 ? { appearAfterQuests } : {}),
      ...(appearOnQuestActive.length > 0 ? { appearOnQuestActive } : {}),
      location: nextLoc,
      appearance: {
        ...prevApp,
        archetype: selArchetype.value || 'human',
        gender: selGender.value || 'neutral',
        description: inpDesc.value.trim(),
        animation: selAnim.value || 'none',
      },
      interaction: {
        ...prevInter,
        enabled: chkInterOn.checked,
        label: interLabel,
        ...(interText ? { text: interText } : {}),
      },
      dialog: dialogEditor.getValue(),
    };

    if (!id) delete nextObj.id;
    if (appearAfterQuests.length === 0) delete nextObj.appearAfterQuests;
    if (appearOnQuestActive.length === 0) delete nextObj.appearOnQuestActive;
    if (!interText) delete nextObj.interaction.text;
    const notesVal = inpNotes.value.trim();
    if (notesVal) nextObj.notes = notesVal;
    else delete nextObj.notes;

    currentFolderItems[selectedNpcIdx] = nextObj;
  }

  function loadNpcIntoForm(idx) {
    selectedNpcIdx = Math.max(0, Math.min(idx, currentFolderItems.length - 1));
    const item = currentFolderItems[selectedNpcIdx];
    if (!item) return;

    const loc = item.location && typeof item.location === 'object' ? item.location : {};
    const app = item.appearance && typeof item.appearance === 'object' ? item.appearance : {};
    const inter = item.interaction && typeof item.interaction === 'object' ? item.interaction : {};

    inpId.value = item.id || '';
    inpName.value = item.name || '';
    renderDistrictOptions(item.district || loc.district || 'daan');
    inpNotes.value = item.notes || '';

    const isIndoor = Boolean(loc.roomId || item.roomId);
    selLocType.value = isIndoor ? 'indoor' : 'outdoor';
    updateLocTypeVisibility();

    const coordsArr = Array.isArray(loc.coords) ? loc.coords : Array.isArray(item.coords) ? item.coords : null;
    const latlonArr = Array.isArray(loc.latlon) ? loc.latlon : Array.isArray(item.latlon) ? item.latlon : null;
    inpLat.value = latlonArr && latlonArr.length >= 2 ? String(latlonArr[0]) : '';
    inpLon.value = latlonArr && latlonArr.length >= 2 ? String(latlonArr[1]) : '';
    inpGpsPaste.value =
      latlonArr && latlonArr.length >= 2 ? `${latlonArr[0]}, ${latlonArr[1]}` : '';
    inpCoords.value = coordsArr && coordsArr.length >= 2 ? `${coordsArr[0]}, ${coordsArr[1]}` : '';

    renderRoomOptions(loc.roomId || item.roomId || '', loc.floor || item.floor || '1F');
    const rc = Array.isArray(loc.roomCoords) ? loc.roomCoords : coordsArr || [0, 0];
    inpRoomCoords.value = `${rc[0] ?? 0}, ${rc[1] ?? 0}`;

    const facingRaw = String(loc.facing || app.facing || item.facing || 's').toLowerCase();
    selFacing.value = ['n', 's', 'e', 'w'].includes(facingRaw) ? facingRaw : 's';
    inpAddress.value = loc.address || item.address || '';

    selArchetype.value = app.archetype || 'human';
    selGender.value = app.gender || 'neutral';
    selAnim.value = app.animation || 'none';
    inpDesc.value = app.description || '';

    chkInterOn.checked = inter.enabled !== false;
    inpInterLabel.value = inter.label || '';
    inpInterText.value = inter.text || '';

    const reqQuests = Array.isArray(item.appearAfterQuests)
      ? item.appearAfterQuests
      : item.appearAfterQuest
        ? [item.appearAfterQuest]
        : [];
    renderAppearQuestChecks(reqQuests);

    const reqActiveQuests = Array.isArray(item.appearOnQuestActive)
      ? item.appearOnQuestActive
      : item.appearAfterAcceptQuests
        ? item.appearAfterAcceptQuests
        : item.appearAfterAcceptQuest
          ? [item.appearAfterAcceptQuest]
          : [];
    renderAppearActiveQuestChecks(reqActiveQuests);

    dialogEditor.setValue(item.dialog || { greeting: inter.text || '' }, {
      npcName: item.name || 'NPC',
    });

    renderNpcListInFolder();
  }

  function renderFolderPhotos(photos = []) {
    photosListEl.innerHTML = '';
    if (!photos || photos.length === 0) {
      photosListEl.textContent = '目前尚無參考照片。';
      return;
    }
    for (const p of photos) {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = p;
      photosListEl.appendChild(chip);
    }
  }

  function renderFolderList() {
    folderListEl.innerHTML = '';
    const list = workspace.npcsInbox || [];
    if (list.length === 0) {
      folderListEl.textContent = '收件匣尚無 info.json 資料夾，點擊「+ 新建資料夾」開始建立。';
      return;
    }
    for (const entry of list) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `list-item${entry.folder === activeFolder ? ' active' : ''}`;
      const countTxt = entry.info?._parseError ? '格式錯誤' : `${entry.count} 位`;
      btn.textContent = `${entry.folder}（${countTxt}・照片 ${entry.photos.length} 張）`;
      btn.addEventListener('click', () => {
        selectFolder(entry);
      });
      folderListEl.appendChild(btn);
    }
  }

  function renderNpcListInFolder() {
    npcListEl.innerHTML = '';
    npcCountPill.textContent = `${currentFolderItems.length} 位`;
    btnRemoveNpc.disabled = currentFolderItems.length <= 1;

    currentFolderItems.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `quest-item${idx === selectedNpcIdx ? ' active' : ''}`;
      const isIndoor = Boolean(item.location?.roomId);
      const dlgNodes = item.dialog?.nodes && typeof item.dialog.nodes === 'object'
        ? Object.keys(item.dialog.nodes).filter((k) => !k.startsWith('_')).length
        : 0;
      const dlgTag = dlgNodes > 0 ? `多輪 ${dlgNodes} 節點` : '單輪';
      const locTag = isIndoor ? `室內 ${item.location.roomId}@${item.location.floor || '1F'}` : '室外';

      const t = document.createElement('div');
      t.className = 'quest-item-title';
      t.textContent = item.name || item.id || `NPC #${idx + 1}`;
      const m = document.createElement('div');
      m.className = 'quest-item-meta';
      m.textContent = `${item.id || '(自動 ID)'} ・ ${locTag} ・ ${dlgTag}`;
      btn.append(t, m);

      btn.addEventListener('click', () => {
        flushFormToCurrentNpc();
        loadNpcIntoForm(idx);
      });
      npcListEl.appendChild(btn);
    });
  }

  function selectFolder(entry) {
    activeFolder = entry.folder;
    inpFolder.value = entry.folder;
    btnDelFolder.disabled = false;
    renderFolderPhotos(entry.photos || []);

    if (entry.info?._parseError) {
      currentFolderWasArray = false;
      currentFolderItems = [makeDefaultNpcItem('daan', 1)];
      setStatus(`讀取 ${entry.folder}/info.json 失敗：${entry.info._parseError}`, 'error');
    } else if (Array.isArray(entry.info)) {
      currentFolderWasArray = true;
      currentFolderItems =
        entry.info.length > 0 ? entry.info.map(cloneRawNpcItem) : [makeDefaultNpcItem('daan', 1)];
    } else if (entry.info && typeof entry.info === 'object') {
      currentFolderWasArray = false;
      currentFolderItems = [cloneRawNpcItem(entry.info)];
    } else {
      currentFolderWasArray = false;
      currentFolderItems = [makeDefaultNpcItem('daan', 1)];
    }

    renderFolderList();
    loadNpcIntoForm(0);
    setStatus(`已載入 ${entry.folder}（共 ${currentFolderItems.length} 位 NPC）`, 'ok');
  }

  function startNewFolder() {
    activeFolder = '';
    const candidate = `new-story-npc-${Date.now().toString(36).slice(-4)}`;
    inpFolder.value = candidate;
    btnDelFolder.disabled = true;
    currentFolderWasArray = false;
    currentFolderItems = [makeDefaultNpcItem('daan', 1)];
    renderFolderPhotos([]);
    renderFolderList();
    loadNpcIntoForm(0);
    setStatus('已建立新資料夾草稿，編輯完成後點擊儲存即可寫入 info.json。');
  }

  async function refreshWorkspace({ preferredFolder = '' } = {}) {
    const ws = await apiJson('/api/models/workspace');
    workspace = ws;
    dialogEditor.refreshMeta();
    renderFolderList();

    const list = ws.npcsInbox || [];
    const targetFolder = preferredFolder || activeFolder;
    const matched = list.find((e) => e.folder === targetFolder) || list[0] || null;
    if (matched) {
      selectFolder(matched);
    } else if (currentFolderItems.length === 0) {
      startNewFolder();
    }
  }

  async function saveFolder(runSync) {
    flushFormToCurrentNpc();
    const folder = inpFolder.value.trim();
    if (!folder) {
      throw new Error('請填寫收件匣資料夾名稱');
    }
    if (currentFolderItems.length === 0) {
      throw new Error('資料夾至少需包含 1 位 NPC');
    }

    const warnings = dialogEditor.validate();
    if (runSync && warnings.some((w) => w.includes('不存在的節點') || w.includes('起始節點'))) {
      if (!window.confirm(`目前對話樹有錯誤提醒：\n- ${warnings.join('\n- ')}\n\n仍要寫入並同步嗎？`)) {
        return;
      }
    }

    const infoPayload =
      currentFolderItems.length === 1 && !currentFolderWasArray
        ? currentFolderItems[0]
        : currentFolderItems;

    const photos = await encodeSelectedPhotos(inpPhotos);
    setStatus(
      runSync
        ? `正在寫入 ${folder}/info.json 並執行 sync-inbox + check...`
        : `正在儲存 ${folder}/info.json...`
    );

    const res = await apiJson('/api/models/npcs/save', {
      method: 'POST',
      body: JSON.stringify({
        folder,
        info: infoPayload,
        photos,
        runSync,
        force: Boolean(chkForce?.checked),
      }),
    });

    inpPhotos.value = '';
    if (res.syncResult || res.checkResult) {
      cliLog.textContent =
        [
          res.syncResult?.stdout,
          res.syncResult?.stderr,
          res.checkResult?.stdout,
          res.checkResult?.stderr,
        ]
          .filter(Boolean)
          .join('\n') || '同步完成。';
    } else {
      cliLog.textContent = `已寫入 ${res.relRoot ? `${res.relRoot}/` : ''}photos-inbox/npcs/${res.folder}/info.json（共 ${currentFolderItems.length} 位 NPC）。`;
    }

    activeFolder = res.folder;
    await refreshWorkspace({ preferredFolder: res.folder });
    if (runSync && typeof onSynced === 'function') {
      await onSynced();
    }
    setStatus(
      `已儲存 ${res.relRoot ? `${res.relRoot}/` : ''}photos-inbox/npcs/${res.folder}/info.json${runSync ? ' 並完成同步檢查！' : ''}`,
      'ok'
    );
  }

  selLocType.addEventListener('change', updateLocTypeVisibility);
  selRoom.addEventListener('change', () => renderFloorOptions(selRoom.value, selFloor.value));
  inpName.addEventListener('input', () => {
    dialogEditor.setNpcName(inpName.value.trim() || 'NPC');
  });

  inpGpsPaste.addEventListener('input', () => {
    const nums = inpGpsPaste.value
      .replace(/[\[\]()（）]/g, '')
      .split(/[,，\s/]+/)
      .map((s) => s.trim())
      .filter((s) => s && Number.isFinite(Number(s)));
    if (nums.length >= 2) {
      inpLat.value = nums[0];
      inpLon.value = nums[1];
    }
  });

  document.getElementById('btn-sn-gps-convert').addEventListener('click', async () => {
    try {
      const lat = Number(inpLat.value.trim());
      const lon = Number(inpLon.value.trim());
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
        throw new Error('請先輸入有效的緯度與經度');
      }
      const res = await apiJson('/api/models/project-gps', {
        method: 'POST',
        body: JSON.stringify({ lat, lon }),
      });
      inpCoords.value = `${res.coords[0]}, ${res.coords[1]}`;
      setStatus(`已換算 GPS (${lat}, ${lon}) ➔ 世界座標 (${res.coords[0]}, ${res.coords[1]})`, 'ok');
    } catch (err) {
      setStatus(err.message, 'error');
    }
  });

  document.getElementById('btn-sn-refresh').addEventListener('click', () => {
    refreshWorkspace().catch((e) => setStatus(e.message, 'error'));
  });
  document.getElementById('btn-sn-new-folder').addEventListener('click', startNewFolder);

  btnDelFolder.addEventListener('click', async () => {
    const target = activeFolder || inpFolder.value.trim();
    if (!target) return;
    if (!window.confirm(`確定永久刪除收件匣資料夾「${target}」及其自動產生的遊戲 NPC 嗎？`)) {
      return;
    }
    try {
      setStatus(`正在刪除 ${target} 並同步清理遊戲 NPC...`);
      const res = await apiJson(
        `/api/models/npcs/folders?folder=${encodeURIComponent(target)}`,
        {
          method: 'DELETE',
          body: JSON.stringify({ force: Boolean(chkForce?.checked) }),
        }
      );
      cliLog.textContent =
        [
          res.syncResult?.stdout,
          res.syncResult?.stderr,
          res.checkResult?.stdout,
          res.checkResult?.stderr,
        ]
          .filter(Boolean)
          .join('\n') || `已刪除 ${target}。`;
      activeFolder = '';
      currentFolderItems = [];
      await refreshWorkspace();
      if (typeof onSynced === 'function') await onSynced();
      setStatus(`已刪除 ${target} 並同步更新遊戲資料包！`, 'ok');
    } catch (err) {
      setStatus(err.message, 'error');
    }
  });

  document.getElementById('btn-sn-add-npc').addEventListener('click', () => {
    flushFormToCurrentNpc();
    const nextItem = makeDefaultNpcItem(selDistrict.value || 'daan', currentFolderItems.length + 1);
    currentFolderItems.push(nextItem);
    loadNpcIntoForm(currentFolderItems.length - 1);
  });

  document.getElementById('btn-sn-dup-npc').addEventListener('click', () => {
    flushFormToCurrentNpc();
    const cur = currentFolderItems[selectedNpcIdx];
    if (!cur) return;
    const copy = cloneRawNpcItem(cur);
    copy.id = cur.id ? `${cur.id}-copy` : '';
    copy.name = `${cur.name || 'NPC'} (複製)`;
    currentFolderItems.push(copy);
    loadNpcIntoForm(currentFolderItems.length - 1);
  });

  btnRemoveNpc.addEventListener('click', () => {
    if (currentFolderItems.length <= 1) return;
    const cur = currentFolderItems[selectedNpcIdx];
    if (!window.confirm(`確定從此 info.json 移除「${cur?.name || cur?.id || 'NPC'}」嗎？（儲存並同步後會清理遊戲內對應 NPC）`)) {
      return;
    }
    currentFolderItems.splice(selectedNpcIdx, 1);
    loadNpcIntoForm(Math.min(selectedNpcIdx, currentFolderItems.length - 1));
  });

  document.getElementById('btn-sn-save').addEventListener('click', () => {
    saveFolder(false).catch((e) => setStatus(e.message, 'error'));
  });
  document.getElementById('btn-sn-save-sync').addEventListener('click', () => {
    saveFolder(true).catch((e) => setStatus(e.message, 'error'));
  });

  return {
    init: () => refreshWorkspace(),
    refresh: () => refreshWorkspace().catch(() => {}),
  };
}
