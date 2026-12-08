const OBJECTIVE_TYPES = [
  ['talk_npc', '與指定 NPC 對話 (talk_npc)'],
  ['talk_npc_any', '與任一 NPC 對話 (talk_npc_any)'],
  ['visit_zone', '抵達指定生活圈 (visit_zone)'],
  ['visit_zone_any', '抵達任一生活圈 (visit_zone_any)'],
  ['visit_coords', '走到世界座標附近 (visit_coords)'],
  ['enter_room', '進入建築室內樓層 (enter_room)'],
  ['interact', '與物件互動 (interact)'],
  ['custom', '自訂計數事件 (custom)'],
];

let meta = { npcs: [], objects: [], rooms: [], zones: [] };
let packs = [];
let activePackFile = '';
let selectedQuestIdx = -1;

const selectPack = document.getElementById('select-pack');
const questList = document.getElementById('quest-list');
const countPill = document.getElementById('quest-count-pill');
const emptyState = document.getElementById('editor-empty');
const formEl = document.getElementById('quest-form');
const statusBar = document.getElementById('status-bar');

const fId = document.getElementById('q-id');
const fTitle = document.getElementById('q-title');
const fCategory = document.getElementById('q-category');
const fGiver = document.getElementById('q-giver');
const fGiverNode = document.getElementById('q-giver-node');
const fReward = document.getElementById('q-reward');
const fAutoAccept = document.getElementById('q-auto-accept');
const fDesc = document.getElementById('q-desc');
const fPrereqs = document.getElementById('q-prereqs');
const fObjectives = document.getElementById('q-objectives');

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

function getActivePack() {
  return packs.find((p) => p.file === activePackFile) || null;
}

function getSelectedQuest() {
  const pack = getActivePack();
  if (!pack || selectedQuestIdx < 0 || selectedQuestIdx >= pack.quests.length) return null;
  return pack.quests[selectedQuestIdx];
}

function getAllQuestIds() {
  const list = [];
  for (const p of packs) {
    for (const q of p.quests) list.push({ id: q.id, title: q.title });
  }
  return list;
}

function renderPacksSelect() {
  selectPack.innerHTML = '';
  for (const p of packs) {
    const opt = document.createElement('option');
    opt.value = p.file;
    opt.textContent = `${p.file} (${p.quests.length})`;
    selectPack.appendChild(opt);
  }
  if (!packs.some((p) => p.file === activePackFile)) {
    activePackFile = packs[0]?.file || '';
  }
  selectPack.value = activePackFile;
  const pack = getActivePack();
  document.getElementById('btn-delete-pack').disabled = !pack || pack.protectedDelete;
}

function renderQuestList() {
  const pack = getActivePack();
  const quests = pack?.quests || [];
  countPill.textContent = `${quests.length} 筆`;
  questList.innerHTML = '';

  quests.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `quest-item${idx === selectedQuestIdx ? ' active' : ''}`;
    btn.innerHTML = `
      <div class="quest-item-title">${q.title || q.id}</div>
      <div class="quest-item-meta">${q.id} ・ ${q.category} ・ ${(q.objectives || []).length} 目標</div>
    `;
    btn.addEventListener('click', () => {
      selectedQuestIdx = idx;
      renderQuestList();
      renderQuestEditor();
    });
    questList.appendChild(btn);
  });
}

function populateDialogNodeSelect(sel, npcId, selectedNode, emptyLabel) {
  if (!sel) return;
  sel.innerHTML = '';
  const emptyOpt = document.createElement('option');
  emptyOpt.value = '';
  emptyOpt.textContent = emptyLabel;
  sel.appendChild(emptyOpt);

  const npcMeta = meta.npcs.find((n) => n.id === npcId);
  const nodes = Array.isArray(npcMeta?.dialogNodes) ? npcMeta.dialogNodes : [];
  for (const n of nodes) {
    const opt = document.createElement('option');
    opt.value = n.id;
    const hint = n.title || n.preview || '';
    opt.textContent = hint ? `${n.id} — ${hint}` : n.id;
    sel.appendChild(opt);
  }

  const cur = String(selectedNode || '').trim();
  if (cur && !nodes.some((n) => n.id === cur)) {
    const customOpt = document.createElement('option');
    customOpt.value = cur;
    customOpt.textContent = `${cur}（未在 NPC 節點清單找到）`;
    sel.appendChild(customOpt);
  }
  sel.value = cur;
  sel.disabled = !npcId;
}

function renderGiverOptions(selected) {
  fGiver.innerHTML = '<option value="">（無指定 NPC）</option>';
  for (const npc of meta.npcs) {
    const opt = document.createElement('option');
    opt.value = npc.id;
    opt.textContent = `${npc.name} (${npc.id})`;
    fGiver.appendChild(opt);
  }
  fGiver.value = selected || '';
}

function renderPrereqs(quest) {
  fPrereqs.innerHTML = '';
  const all = getAllQuestIds().filter((x) => x.id !== quest.id);
  if (all.length === 0) {
    fPrereqs.textContent = '目前沒有其他任務可設為前置。';
    return;
  }
  for (const item of all) {
    const lbl = document.createElement('label');
    lbl.className = 'chip-item';
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = (quest.prerequisites || []).includes(item.id);
    chk.addEventListener('change', () => {
      const set = new Set(quest.prerequisites || []);
      if (chk.checked) set.add(item.id);
      else set.delete(item.id);
      quest.prerequisites = [...set];
    });
    lbl.append(chk, document.createTextNode(`${item.title} (${item.id})`));
    fPrereqs.appendChild(lbl);
  }
}

function renderObjectives(quest) {
  fObjectives.innerHTML = '';
  const list = quest.objectives || [];
  list.forEach((obj, idx) => {
    const card = document.createElement('div');
    card.className = 'obj-card';

    const top = document.createElement('div');
    top.className = 'obj-card-top';
    top.innerHTML = `<strong>目標 #${idx + 1}</strong>`;
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-danger';
    delBtn.textContent = '移除目標';
    delBtn.addEventListener('click', () => {
      quest.objectives.splice(idx, 1);
      renderObjectives(quest);
      renderQuestList();
    });
    top.appendChild(delBtn);

    const grid = document.createElement('div');
    grid.className = 'grid-2';

    const makeInput = (labelText, value, onInput, placeholder = '') => {
      const lbl = document.createElement('label');
      lbl.className = 'field';
      lbl.innerHTML = `<span>${labelText}</span>`;
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.value = value ?? '';
      inp.placeholder = placeholder;
      inp.addEventListener('input', () => onInput(inp.value));
      lbl.appendChild(inp);
      return lbl;
    };

    grid.appendChild(makeInput('目標 ID', obj.id, (v) => { obj.id = v; }));
    grid.appendChild(makeInput('顯示描述', obj.label, (v) => { obj.label = v; }));

    const typeLbl = document.createElement('label');
    typeLbl.className = 'field';
    typeLbl.innerHTML = '<span>觸發類型</span>';
    const typeSel = document.createElement('select');
    for (const [val, txt] of OBJECTIVE_TYPES) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = txt;
      typeSel.appendChild(opt);
    }
    typeSel.value = obj.type || 'talk_npc';
    typeSel.addEventListener('change', () => {
      obj.type = typeSel.value;
      renderObjectives(quest);
    });
    typeLbl.appendChild(typeSel);
    grid.appendChild(typeLbl);

    grid.appendChild(makeInput('座標/提示 hint', obj.hint || '', (v) => { obj.hint = v; }, '例：(-4.5, 4.2)'));

    const extra = document.createElement('div');
    extra.className = 'grid-2';
    if (obj.type === 'talk_npc') {
      const lbl = document.createElement('label');
      lbl.className = 'field';
      lbl.innerHTML = '<span>目標 NPC</span>';
      const sel = document.createElement('select');
      for (const npc of meta.npcs) {
        const opt = document.createElement('option');
        opt.value = npc.id;
        opt.textContent = `${npc.name} (${npc.id})`;
        sel.appendChild(opt);
      }
      if (obj.npcId && !meta.npcs.some((n) => n.id === obj.npcId)) {
        const opt = document.createElement('option');
        opt.value = obj.npcId;
        opt.textContent = obj.npcId;
        sel.appendChild(opt);
      }
      sel.value = obj.npcId || meta.npcs[0]?.id || '';
      obj.npcId = sel.value;
      sel.addEventListener('change', () => {
        obj.npcId = sel.value;
        obj.dialogNode = '';
        renderObjectives(quest);
      });
      lbl.appendChild(sel);
      extra.appendChild(lbl);

      const nodeLbl = document.createElement('label');
      nodeLbl.className = 'field';
      nodeLbl.innerHTML = '<span>指定完成對話節點（選填）</span>';
      const nodeSel = document.createElement('select');
      populateDialogNodeSelect(nodeSel, obj.npcId, obj.dialogNode, '（不限，開啟對話即完成）');
      nodeSel.addEventListener('change', () => {
        obj.dialogNode = nodeSel.value;
      });
      nodeLbl.appendChild(nodeSel);
      extra.appendChild(nodeLbl);
    } else if (obj.type === 'talk_npc_any') {
      extra.appendChild(
        makeInput(
          'NPC ID 清單（逗號分隔）',
          (obj.npcIds || []).join(', '),
          (v) => {
            obj.npcIds = v.split(',').map((s) => s.trim()).filter(Boolean);
          },
          'npc-a, npc-b'
        )
      );
    } else if (obj.type === 'visit_zone') {
      const lbl = document.createElement('label');
      lbl.className = 'field';
      lbl.innerHTML = '<span>目標生活圈</span>';
      const sel = document.createElement('select');
      for (const z of meta.zones) {
        const opt = document.createElement('option');
        opt.value = z.id;
        opt.textContent = `${z.name} (${z.id})`;
        sel.appendChild(opt);
      }
      sel.value = obj.zoneId || meta.zones[0]?.id || 'daan';
      obj.zoneId = sel.value;
      sel.addEventListener('change', () => { obj.zoneId = sel.value; });
      lbl.appendChild(sel);
      extra.appendChild(lbl);
    } else if (obj.type === 'visit_zone_any') {
      extra.appendChild(
        makeInput(
          '生活圈 ID 清單（逗號分隔）',
          (obj.zoneIds || []).join(', '),
          (v) => {
            obj.zoneIds = v.split(',').map((s) => s.trim()).filter(Boolean);
          },
          'taipei-station, tunghai'
        )
      );
    } else if (obj.type === 'visit_coords') {
      const curLatLon = Array.isArray(obj.latlon) ? obj.latlon.join(', ') : '';
      const c = Array.isArray(obj.coords) ? obj.coords : [0, 0];
      const parsePair = (raw) =>
        String(raw || '')
          .replace(/[\[\]()（）]/g, '')
          .split(/[,，\s/]+/)
          .filter(Boolean)
          .map((s) => Number(s.trim()));

      const coordsLbl = makeInput(
        '世界座標 X, Z（由 GPS 自動換算或手動微調）',
        `${c[0]}, ${c[1]}`,
        (v) => {
          const parts = parsePair(v);
          obj.coords = [
            Number.isFinite(parts[0]) ? parts[0] : 0,
            Number.isFinite(parts[1]) ? parts[1] : 0,
          ];
          obj.useGps = false;
        },
        '-4.5, 4.2'
      );
      const coordsInp = coordsLbl.querySelector('input');

      const gpsLbl = makeInput(
        '目標 GPS（緯度, 經度，選填）',
        curLatLon,
        async (v) => {
          const pts = parsePair(v);
          if (pts.length >= 2 && Number.isFinite(pts[0]) && Number.isFinite(pts[1])) {
            obj.latlon = [pts[0], pts[1]];
            obj.useGps = true;
            try {
              const proj = await api('/api/project-gps', {
                method: 'POST',
                body: JSON.stringify({ lat: pts[0], lon: pts[1] }),
              });
              obj.coords = proj.coords;
              if (coordsInp) coordsInp.value = `${proj.coords[0]}, ${proj.coords[1]}`;
            } catch {
              // 忽略暫時輸入錯誤
            }
          } else if (!v.trim()) {
            delete obj.latlon;
            obj.useGps = false;
          }
        },
        '例：24.990818, 121.57519'
      );
      const gpsInp = gpsLbl.querySelector('input');

      if (coordsInp) {
        coordsInp.addEventListener('change', async () => {
          const pts = parsePair(coordsInp.value);
          if (
            pts.length >= 2 &&
            Number.isFinite(pts[0]) &&
            Number.isFinite(pts[1]) &&
            pts[0] >= 21 &&
            pts[0] <= 26 &&
            pts[1] >= 118 &&
            pts[1] <= 123
          ) {
            obj.latlon = [pts[0], pts[1]];
            obj.useGps = true;
            if (gpsInp) gpsInp.value = `${pts[0]}, ${pts[1]}`;
            try {
              const proj = await api('/api/project-gps', {
                method: 'POST',
                body: JSON.stringify({ lat: pts[0], lon: pts[1] }),
              });
              obj.coords = proj.coords;
              coordsInp.value = `${proj.coords[0]}, ${proj.coords[1]}`;
            } catch {
              // 忽略暫時網路錯誤
            }
          }
        });
      }

      extra.append(gpsLbl, coordsLbl);
      extra.appendChild(makeInput('觸發半徑 (m)', String(obj.radius ?? 12), (v) => {
        obj.radius = Number(v) || 12;
      }));
      const altLbl = document.createElement('label');
      altLbl.className = 'field';
      altLbl.innerHTML = '<span>替代室內房間 ID（選填）</span>';
      const altSel = document.createElement('select');
      const noneOpt = document.createElement('option');
      noneOpt.value = '';
      noneOpt.textContent = '（無）';
      altSel.appendChild(noneOpt);
      for (const r of meta.rooms) {
        const opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = `${r.name} (${r.id})`;
        altSel.appendChild(opt);
      }
      if (obj.altRoomId && !meta.rooms.some((r) => r.id === obj.altRoomId)) {
        const opt = document.createElement('option');
        opt.value = obj.altRoomId;
        opt.textContent = obj.altRoomId;
        altSel.appendChild(opt);
      }
      altSel.value = obj.altRoomId || '';
      altSel.addEventListener('change', () => { obj.altRoomId = altSel.value; });
      altLbl.appendChild(altSel);
      extra.appendChild(altLbl);
    } else if (obj.type === 'enter_room') {
      const lbl = document.createElement('label');
      lbl.className = 'field';
      lbl.innerHTML = '<span>目標室內房間</span>';
      const sel = document.createElement('select');
      if (meta.rooms.length === 0 && !obj.roomId) {
        const opt = document.createElement('option');
        opt.value = '';
        opt.textContent = '（尚未找到可進入的室內房間）';
        opt.disabled = true;
        sel.appendChild(opt);
      }
      for (const r of meta.rooms) {
        const opt = document.createElement('option');
        opt.value = r.id;
        const floorsText = r.floors > 1 ? `1F~${r.floors}F` : '1F';
        const rfText = r.hasRooftop ? '+RF' : '';
        opt.textContent = `${r.name} (${r.id}・${floorsText}${rfText})`;
        sel.appendChild(opt);
      }
      if (obj.roomId && !meta.rooms.some((r) => r.id === obj.roomId)) {
        const opt = document.createElement('option');
        opt.value = obj.roomId;
        opt.textContent = obj.roomId;
        sel.appendChild(opt);
      }
      sel.value = obj.roomId || meta.rooms[0]?.id || '';
      obj.roomId = sel.value;
      sel.addEventListener('change', () => {
        obj.roomId = sel.value;
        renderObjectives(quest);
      });
      lbl.appendChild(sel);
      extra.appendChild(lbl);

      const selectedRoom = meta.rooms.find((r) => r.id === obj.roomId);
      const floorLbl = document.createElement('label');
      floorLbl.className = 'field';
      floorLbl.innerHTML = '<span>指定樓層（選填）</span>';
      const floorSel = document.createElement('select');
      const anyOpt = document.createElement('option');
      anyOpt.value = '';
      anyOpt.textContent = '（不限樓層）';
      floorSel.appendChild(anyOpt);

      const totalFloors = Math.max(1, Number(selectedRoom?.floors) || 1);
      const floorLabels = selectedRoom?.floorLabels || {};
      const validFloorValues = new Set(['']);
      for (let i = 1; i <= totalFloors; i++) {
        const key = String(i);
        const opt = document.createElement('option');
        opt.value = key;
        opt.textContent = floorLabels[key] ? `${i}F — ${floorLabels[key]}` : `${i}F`;
        floorSel.appendChild(opt);
        validFloorValues.add(key);
      }
      if (selectedRoom?.hasRooftop) {
        const rfOpt = document.createElement('option');
        rfOpt.value = 'RF';
        rfOpt.textContent = floorLabels.RF ? `RF 頂樓 — ${floorLabels.RF}` : 'RF 頂樓';
        floorSel.appendChild(rfOpt);
        validFloorValues.add('RF');
      }
      const curFloor = obj.floor !== undefined && obj.floor !== null ? String(obj.floor).trim() : '';
      if (curFloor && !validFloorValues.has(curFloor)) {
        const extraOpt = document.createElement('option');
        extraOpt.value = curFloor;
        extraOpt.textContent = curFloor;
        floorSel.appendChild(extraOpt);
      }
      floorSel.value = curFloor;
      floorSel.addEventListener('change', () => {
        obj.floor = floorSel.value;
      });
      floorLbl.appendChild(floorSel);
      extra.appendChild(floorLbl);
    } else if (obj.type === 'interact') {
      extra.appendChild(makeInput('互動物件 ID (targetId)', obj.targetId || '', (v) => { obj.targetId = v; }));
      extra.appendChild(makeInput('或物件分類 (category)', obj.category || '', (v) => { obj.category = v; }));
    } else if (obj.type === 'custom') {
      extra.appendChild(makeInput('自訂事件鍵 (eventKey)', obj.eventKey || '', (v) => { obj.eventKey = v; }));
      extra.appendChild(makeInput('需要次數 (targetCount)', String(obj.targetCount || 1), (v) => {
        obj.targetCount = Math.max(1, Number(v) || 1);
      }));
    }

    card.append(top, grid, extra);
    fObjectives.appendChild(card);
  });
}

function renderQuestEditor() {
  const q = getSelectedQuest();
  if (!q) {
    emptyState.style.display = 'block';
    formEl.style.display = 'none';
    return;
  }
  emptyState.style.display = 'none';
  formEl.style.display = 'flex';

  fId.value = q.id || '';
  fTitle.value = q.title || '';
  fCategory.value = q.category || 'side';
  renderGiverOptions(q.giverNpcId);
  populateDialogNodeSelect(fGiverNode, q.giverNpcId, q.giverDialogNode, '（不限，結束任意對話即接取）');
  fReward.value = q.rewardLabel || '';
  fAutoAccept.checked = Boolean(q.autoAccept);
  fDesc.value = q.description || '';
  renderPrereqs(q);
  renderObjectives(q);
}

async function reloadAll() {
  setStatus('正在讀取專案任務資料...');
  const [m, p] = await Promise.all([api('/api/meta'), api('/api/packs')]);
  meta = m;
  packs = p.packs || [];
  renderPacksSelect();
  const active = getActivePack();
  selectedQuestIdx = active?.quests?.length ? 0 : -1;
  renderQuestList();
  renderQuestEditor();
  setStatus(
    `已載入 ${packs.length} 個任務包（共 ${meta.npcs.length} 位 NPC、${meta.rooms.length} 間室內房間、${meta.zones.length} 個生活圈）。`,
    'ok'
  );
}

selectPack.addEventListener('change', () => {
  activePackFile = selectPack.value;
  const pack = getActivePack();
  selectedQuestIdx = pack?.quests?.length ? 0 : -1;
  renderPacksSelect();
  renderQuestList();
  renderQuestEditor();
});

fId.addEventListener('input', () => { const q = getSelectedQuest(); if (q) { q.id = fId.value; renderQuestList(); } });
fTitle.addEventListener('input', () => { const q = getSelectedQuest(); if (q) { q.title = fTitle.value; renderQuestList(); } });
fCategory.addEventListener('change', () => { const q = getSelectedQuest(); if (q) { q.category = fCategory.value; renderQuestList(); } });
fGiver.addEventListener('change', () => {
  const q = getSelectedQuest();
  if (!q) return;
  q.giverNpcId = fGiver.value;
  const npcMeta = meta.npcs.find((n) => n.id === q.giverNpcId);
  const hasNode = (npcMeta?.dialogNodes || []).some((n) => n.id === q.giverDialogNode);
  if (!hasNode) q.giverDialogNode = '';
  populateDialogNodeSelect(fGiverNode, q.giverNpcId, q.giverDialogNode, '（不限，結束任意對話即接取）');
});
fGiverNode.addEventListener('change', () => { const q = getSelectedQuest(); if (q) q.giverDialogNode = fGiverNode.value; });
fReward.addEventListener('input', () => { const q = getSelectedQuest(); if (q) q.rewardLabel = fReward.value; });
fAutoAccept.addEventListener('change', () => { const q = getSelectedQuest(); if (q) q.autoAccept = fAutoAccept.checked; });
fDesc.addEventListener('input', () => { const q = getSelectedQuest(); if (q) q.description = fDesc.value; });

document.getElementById('btn-add-obj').addEventListener('click', () => {
  const q = getSelectedQuest();
  if (!q) return;
  q.objectives = q.objectives || [];
  q.objectives.push({
    id: `step-${q.objectives.length + 1}`,
    label: '新任務目標',
    type: 'talk_npc',
    npcId: meta.npcs[0]?.id || '',
  });
  renderObjectives(q);
  renderQuestList();
});

document.getElementById('btn-add-quest').addEventListener('click', () => {
  const pack = getActivePack();
  if (!pack) return;
  const idx = pack.quests.length + 1;
  pack.quests.push({
    id: `q-custom-${Date.now().toString(36)}`,
    title: `新探索任務 ${idx}`,
    category: 'side',
    description: '請輸入任務背景說明。',
    autoAccept: true,
    prerequisites: [],
    rewardLabel: '',
    objectives: [
      {
        id: 'step-1',
        label: '完成第一個目標',
        type: 'talk_npc',
        npcId: meta.npcs[0]?.id || '',
      },
    ],
  });
  selectedQuestIdx = pack.quests.length - 1;
  renderPacksSelect();
  renderQuestList();
  renderQuestEditor();
});

document.getElementById('btn-duplicate-quest').addEventListener('click', () => {
  const pack = getActivePack();
  const q = getSelectedQuest();
  if (!pack || !q) return;
  const copy = JSON.parse(JSON.stringify(q));
  copy.id = `${q.id}-copy`;
  copy.title = `${q.title} (複製)`;
  pack.quests.push(copy);
  selectedQuestIdx = pack.quests.length - 1;
  renderPacksSelect();
  renderQuestList();
  renderQuestEditor();
});

document.getElementById('btn-delete-quest').addEventListener('click', () => {
  const pack = getActivePack();
  if (!pack || selectedQuestIdx < 0) return;
  pack.quests.splice(selectedQuestIdx, 1);
  selectedQuestIdx = Math.min(selectedQuestIdx, pack.quests.length - 1);
  renderPacksSelect();
  renderQuestList();
  renderQuestEditor();
});

document.getElementById('btn-new-pack').addEventListener('click', async () => {
  const name = window.prompt('請輸入新任務包檔名（小寫英數與連字號，例：daan-bakery-quests.json）');
  if (!name) return;
  try {
    const res = await api('/api/packs', {
      method: 'POST',
      body: JSON.stringify({ file: name, quests: [] }),
    });
    activePackFile = res.file;
    await reloadAll();
    setStatus(`已建立任務包 ${res.questsDir || 'quests'}/${res.file}`, 'ok');
  } catch (err) {
    setStatus(err.message, 'error');
  }
});

document.getElementById('btn-delete-pack').addEventListener('click', async () => {
  const pack = getActivePack();
  if (!pack || pack.protectedDelete) return;
  if (!window.confirm(`確定永久刪除任務包 ${pack.file} 嗎？`)) return;
  try {
    await api(`/api/packs/${encodeURIComponent(pack.file)}`, { method: 'DELETE' });
    await reloadAll();
    setStatus(`已刪除任務包 ${pack.file}`, 'ok');
  } catch (err) {
    setStatus(err.message, 'error');
  }
});

document.getElementById('btn-save-pack').addEventListener('click', async () => {
  const pack = getActivePack();
  if (!pack) return;
  try {
    setStatus(`正在寫回 ${pack.file} 並執行規範檢查...`);
    const res = await api(`/api/packs/${encodeURIComponent(pack.file)}`, {
      method: 'PUT',
      body: JSON.stringify({ quests: pack.quests, runCheck: true }),
    });
    const checkMsg = res.check?.ok ? '｜npm run check 通過' : '';
    setStatus(`已直接寫回 ${res.questsDir || 'quests'}/${res.file}（${res.count} 個任務）${checkMsg}`, 'ok');
    await reloadAll();
  } catch (err) {
    setStatus(err.message, 'error');
  }
});

document.getElementById('btn-export-json').addEventListener('click', () => {
  const pack = getActivePack();
  if (!pack) return;
  const blob = new Blob([JSON.stringify(pack.quests, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${pack.file.replace(/\.(json|js)$/, '')}.json`;
  a.click();
});

document.getElementById('btn-reload').addEventListener('click', () => {
  reloadAll().catch((err) => setStatus(err.message, 'error'));
});

reloadAll().catch((err) => setStatus(err.message, 'error'));
