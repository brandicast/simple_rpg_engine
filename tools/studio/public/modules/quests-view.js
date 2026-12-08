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

export function initQuestsView({ apiJson, setStatus }) {
  let meta = { npcs: [], objects: [], rooms: [], zones: [] };
  let packs = [];
  let activePackFile = '';
  let selectedQuestIdx = -1;

  const selectPack = document.getElementById('q-select-pack');
  const questList = document.getElementById('q-list');
  const countPill = document.getElementById('q-count-pill');
  const emptyState = document.getElementById('q-empty');
  const formEl = document.getElementById('q-form');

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
  const fNpcMoves = document.getElementById('q-npc-moves');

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

  function makeTextInput(labelText, value, onInput, placeholder = '') {
    const lbl = document.createElement('label');
    lbl.className = 'field';
    const sp = document.createElement('span');
    sp.textContent = labelText;
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.value = value ?? '';
    inp.placeholder = placeholder;
    inp.addEventListener('input', () => onInput(inp.value));
    lbl.append(sp, inp);
    return { lbl, inp };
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
    document.getElementById('btn-q-delete-pack').disabled = !pack || pack.protectedDelete;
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
      const moveCount = (q.onCompleteNpcMoves || []).length;
      const moveSuffix = moveCount > 0 ? ` ・ ${moveCount} 條移動` : '';
      const tDiv = document.createElement('div');
      tDiv.className = 'quest-item-title';
      tDiv.textContent = q.title || q.id;
      const mDiv = document.createElement('div');
      mDiv.className = 'quest-item-meta';
      mDiv.textContent = `${q.id} ・ ${q.category} ・ ${(q.objectives || []).length} 目標${moveSuffix}`;
      btn.append(tDiv, mDiv);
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
      const strong = document.createElement('strong');
      strong.textContent = `目標 #${idx + 1}`;
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-sm btn-danger';
      delBtn.textContent = '移除目標';
      delBtn.addEventListener('click', () => {
        quest.objectives.splice(idx, 1);
        renderObjectives(quest);
        renderQuestList();
      });
      top.append(strong, delBtn);

      const grid = document.createElement('div');
      grid.className = 'grid-2';
      grid.appendChild(makeTextInput('目標 ID', obj.id, (v) => { obj.id = v; }).lbl);
      grid.appendChild(makeTextInput('顯示描述', obj.label, (v) => { obj.label = v; }).lbl);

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
      grid.appendChild(makeTextInput('座標/提示 hint', obj.hint || '', (v) => { obj.hint = v; }, '例：(-4.5, 4.2)').lbl);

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
          makeTextInput('NPC ID 清單（逗號分隔）', (obj.npcIds || []).join(', '), (v) => {
            obj.npcIds = v.split(',').map((s) => s.trim()).filter(Boolean);
          }, 'npc-a, npc-b').lbl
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
          makeTextInput('生活圈 ID 清單（逗號分隔）', (obj.zoneIds || []).join(', '), (v) => {
            obj.zoneIds = v.split(',').map((s) => s.trim()).filter(Boolean);
          }, 'taipei-station, tunghai').lbl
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

        const coordsField = makeTextInput(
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

        const gpsField = makeTextInput(
          '目標 GPS（緯度, 經度，選填）',
          curLatLon,
          async (v) => {
            const pts = parsePair(v);
            if (pts.length >= 2 && Number.isFinite(pts[0]) && Number.isFinite(pts[1])) {
              obj.latlon = [pts[0], pts[1]];
              obj.useGps = true;
              try {
                const proj = await apiJson('/api/quests/project-gps', {
                  method: 'POST',
                  body: JSON.stringify({ lat: pts[0], lon: pts[1] }),
                });
                obj.coords = proj.coords;
                coordsField.inp.value = `${proj.coords[0]}, ${proj.coords[1]}`;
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

        coordsField.inp.addEventListener('change', async () => {
          const pts = parsePair(coordsField.inp.value);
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
            gpsField.inp.value = `${pts[0]}, ${pts[1]}`;
            try {
              const proj = await apiJson('/api/quests/project-gps', {
                method: 'POST',
                body: JSON.stringify({ lat: pts[0], lon: pts[1] }),
              });
              obj.coords = proj.coords;
              coordsField.inp.value = `${proj.coords[0]}, ${proj.coords[1]}`;
            } catch {
              // 忽略暫時網路錯誤
            }
          }
        });

        extra.append(gpsField.lbl, coordsField.lbl);
        extra.appendChild(makeTextInput('觸發半徑 (m)', String(obj.radius ?? 12), (v) => {
          obj.radius = Number(v) || 12;
        }).lbl);
        const altLbl = document.createElement('label');
        altLbl.className = 'field';
        altLbl.innerHTML = '<span>替代室內房間 ID（選填）</span>';
        const altSel = document.createElement('select');
        altSel.innerHTML = '<option value="">（無）</option>';
        for (const r of meta.rooms) {
          const opt = document.createElement('option');
          opt.value = r.id;
          opt.textContent = `${r.name} (${r.id})`;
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
        for (const r of meta.rooms) {
          const opt = document.createElement('option');
          opt.value = r.id;
          const rfText = r.hasRooftop ? '+RF' : '';
          opt.textContent = `${r.name} (${r.id}・1F~${r.floors}F${rfText})`;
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
        floorSel.innerHTML = '<option value="">（不限樓層）</option>';
        const totalFloors = Math.max(1, Number(selectedRoom?.floors) || 1);
        const floorLabels = selectedRoom?.floorLabels || {};
        for (let i = 1; i <= totalFloors; i++) {
          const k = String(i);
          const opt = document.createElement('option');
          opt.value = k;
          opt.textContent = floorLabels[k] ? `${i}F — ${floorLabels[k]}` : `${i}F`;
          floorSel.appendChild(opt);
        }
        if (selectedRoom?.hasRooftop) {
          const rfOpt = document.createElement('option');
          rfOpt.value = 'RF';
          rfOpt.textContent = floorLabels.RF ? `RF 頂樓 — ${floorLabels.RF}` : 'RF 頂樓';
          floorSel.appendChild(rfOpt);
        }
        floorSel.value = obj.floor !== undefined && obj.floor !== null ? String(obj.floor).trim() : '';
        floorSel.addEventListener('change', () => { obj.floor = floorSel.value; });
        floorLbl.appendChild(floorSel);
        extra.appendChild(floorLbl);
      } else if (obj.type === 'interact') {
        extra.appendChild(makeTextInput('互動物件 ID (targetId)', obj.targetId || '', (v) => { obj.targetId = v; }).lbl);
        extra.appendChild(makeTextInput('或物件分類 (category)', obj.category || '', (v) => { obj.category = v; }).lbl);
      } else if (obj.type === 'custom') {
        extra.appendChild(makeTextInput('自訂事件鍵 (eventKey)', obj.eventKey || '', (v) => { obj.eventKey = v; }).lbl);
        extra.appendChild(makeTextInput('需要次數 (targetCount)', String(obj.targetCount || 1), (v) => {
          obj.targetCount = Math.max(1, Number(v) || 1);
        }).lbl);
      }

      card.append(top, grid, extra);
      fObjectives.appendChild(card);
    });
  }

  function renderNpcMoves(quest) {
    fNpcMoves.innerHTML = '';
    const moves = quest.onCompleteNpcMoves || [];
    if (moves.length === 0) {
      const hint = document.createElement('div');
      hint.className = 'muted-hint';
      hint.textContent = '尚未設定任務完成後 NPC 移動規則。點擊右側「+ 新增 NPC 移動規則」即可複選 NPC 並指定新位置與對話。';
      fNpcMoves.appendChild(hint);
      return;
    }

    moves.forEach((rule, idx) => {
      const card = document.createElement('div');
      card.className = 'obj-card';

      const top = document.createElement('div');
      top.className = 'obj-card-top';
      const title = document.createElement('strong');
      title.textContent = `NPC 移動規則 #${idx + 1}（已選 ${(rule.npcIds || []).length} 位 NPC）`;
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-sm btn-danger';
      delBtn.textContent = '移除此規則';
      delBtn.addEventListener('click', () => {
        quest.onCompleteNpcMoves.splice(idx, 1);
        renderNpcMoves(quest);
        renderQuestList();
      });
      top.append(title, delBtn);

      // 1. 複選 NPC 清單（含搜尋、全選、清空）
      const npcWrap = document.createElement('div');
      npcWrap.className = 'field';
      const toolbar = document.createElement('div');
      toolbar.className = 'npc-multi-toolbar';
      const filterInp = document.createElement('input');
      filterInp.type = 'search';
      filterInp.placeholder = '篩選 NPC 名稱或 ID...';
      const selAllBtn = document.createElement('button');
      selAllBtn.type = 'button';
      selAllBtn.className = 'btn btn-sm';
      selAllBtn.textContent = '全選';
      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'btn btn-sm';
      clearBtn.textContent = '清除';
      toolbar.append(filterInp, selAllBtn, clearBtn);

      const chipGrid = document.createElement('div');
      chipGrid.className = 'chip-grid';

      const drawNpcChips = (kw = '') => {
        chipGrid.innerHTML = '';
        const q = kw.trim().toLowerCase();
        const selectedSet = new Set(rule.npcIds || []);
        const filtered = meta.npcs.filter(
          (n) => !q || n.name.toLowerCase().includes(q) || n.id.toLowerCase().includes(q) || (n.district || '').toLowerCase().includes(q)
        );
        for (const npc of filtered) {
          const lbl = document.createElement('label');
          lbl.className = 'chip-item';
          const chk = document.createElement('input');
          chk.type = 'checkbox';
          chk.checked = selectedSet.has(npc.id);
          chk.addEventListener('change', () => {
            const nextSet = new Set(rule.npcIds || []);
            if (chk.checked) nextSet.add(npc.id);
            else nextSet.delete(npc.id);
            rule.npcIds = [...nextSet];
            title.textContent = `NPC 移動規則 #${idx + 1}（已選 ${rule.npcIds.length} 位 NPC）`;
          });
          lbl.append(chk, document.createTextNode(`${npc.name} (${npc.id})`));
          chipGrid.appendChild(lbl);
        }
      };

      filterInp.addEventListener('input', () => drawNpcChips(filterInp.value));
      selAllBtn.addEventListener('click', () => {
        const q = filterInp.value.trim().toLowerCase();
        const nextSet = new Set(rule.npcIds || []);
        meta.npcs
          .filter((n) => !q || n.name.toLowerCase().includes(q) || n.id.toLowerCase().includes(q))
          .forEach((n) => nextSet.add(n.id));
        rule.npcIds = [...nextSet];
        title.textContent = `NPC 移動規則 #${idx + 1}（已選 ${rule.npcIds.length} 位 NPC）`;
        drawNpcChips(filterInp.value);
      });
      clearBtn.addEventListener('click', () => {
        rule.npcIds = [];
        title.textContent = `NPC 移動規則 #${idx + 1}（已選 0 位 NPC）`;
        drawNpcChips(filterInp.value);
      });
      drawNpcChips();
      const npcHead = document.createElement('span');
      npcHead.textContent = '複選要移動的 NPC';
      npcWrap.append(npcHead, toolbar, chipGrid);

      // 2. 室外 / 室內地點類型切換 + 面向
      const rowType = document.createElement('div');
      rowType.className = 'grid-2';

      const locTypeLbl = document.createElement('label');
      locTypeLbl.className = 'field';
      locTypeLbl.innerHTML = '<span>新地點類型</span>';
      const locTypeSel = document.createElement('select');
      locTypeSel.innerHTML = `
        <option value="outdoor">室外地點（outdoor・GPS / 世界座標）</option>
        <option value="indoor">室內地點（indoor・指定建築房間與樓層）</option>
      `;
      locTypeSel.value = rule.locationType === 'indoor' ? 'indoor' : 'outdoor';
      locTypeSel.addEventListener('change', () => {
        rule.locationType = locTypeSel.value;
        if (rule.locationType === 'indoor' && !rule.roomId) {
          rule.roomId = meta.rooms[0]?.id || '';
          rule.floor = rule.floor || '1';
          rule.roomCoords = rule.roomCoords || [0, 0];
        }
        renderNpcMoves(quest);
      });
      locTypeLbl.appendChild(locTypeSel);
      rowType.appendChild(locTypeLbl);

      const facingLbl = document.createElement('label');
      facingLbl.className = 'field';
      facingLbl.innerHTML = '<span>到達後面向 (facing)</span>';
      const facingSel = document.createElement('select');
      facingSel.innerHTML = `
        <option value="s">s（南 +Z）</option>
        <option value="n">n（北 -Z）</option>
        <option value="e">e（東 +X）</option>
        <option value="w">w（西 -X）</option>
      `;
      facingSel.value = ['n', 's', 'e', 'w'].includes(rule.facing) ? rule.facing : 's';
      facingSel.addEventListener('change', () => { rule.facing = facingSel.value; });
      facingLbl.appendChild(facingSel);
      rowType.appendChild(facingLbl);

      // 3. 室外或室內專用位置設定
      const locDetail = document.createElement('div');
      locDetail.className = 'grid-3';

      if (rule.locationType === 'indoor') {
        const roomLbl = document.createElement('label');
        roomLbl.className = 'field';
        roomLbl.innerHTML = '<span>目標室內房間</span>';
        const roomSel = document.createElement('select');
        for (const r of meta.rooms) {
          const opt = document.createElement('option');
          opt.value = r.id;
          opt.textContent = `${r.name} (${r.id})`;
          roomSel.appendChild(opt);
        }
        if (rule.roomId && !meta.rooms.some((r) => r.id === rule.roomId)) {
          const opt = document.createElement('option');
          opt.value = rule.roomId;
          opt.textContent = rule.roomId;
          roomSel.appendChild(opt);
        }
        roomSel.value = rule.roomId || meta.rooms[0]?.id || '';
        rule.roomId = roomSel.value;
        roomSel.addEventListener('change', () => {
          rule.roomId = roomSel.value;
          renderNpcMoves(quest);
        });
        roomLbl.appendChild(roomSel);
        locDetail.appendChild(roomLbl);

        const selRoom = meta.rooms.find((r) => r.id === rule.roomId);
        const floorLbl = document.createElement('label');
        floorLbl.className = 'field';
        floorLbl.innerHTML = '<span>目標樓層</span>';
        const floorSel = document.createElement('select');
        const totalFloors = Math.max(1, Number(selRoom?.floors) || 1);
        const fLabels = selRoom?.floorLabels || {};
        for (let i = 1; i <= totalFloors; i++) {
          const k = String(i);
          const opt = document.createElement('option');
          opt.value = k;
          opt.textContent = fLabels[k] ? `${i}F — ${fLabels[k]}` : `${i}F`;
          floorSel.appendChild(opt);
        }
        if (selRoom?.hasRooftop) {
          const rfOpt = document.createElement('option');
          rfOpt.value = 'RF';
          rfOpt.textContent = fLabels.RF ? `RF 頂樓 — ${fLabels.RF}` : 'RF 頂樓';
          floorSel.appendChild(rfOpt);
        }
        floorSel.value = String(rule.floor || '1').toUpperCase();
        rule.floor = floorSel.value || '1';
        floorSel.addEventListener('change', () => { rule.floor = floorSel.value; });
        floorLbl.appendChild(floorSel);
        locDetail.appendChild(floorLbl);

        const rc = Array.isArray(rule.roomCoords) ? rule.roomCoords : [0, 0];
        locDetail.appendChild(
          makeTextInput('室內局部座標 X, Z', `${rc[0]}, ${rc[1]}`, (v) => {
            const pts = v.split(',').map((n) => Number(n.trim()));
            rule.roomCoords = [Number.isFinite(pts[0]) ? pts[0] : 0, Number.isFinite(pts[1]) ? pts[1] : 0];
          }, '0, 0').lbl
        );
      } else {
        const curLatLon = Array.isArray(rule.latlon) ? rule.latlon.join(', ') : '';
        const curCoords = Array.isArray(rule.coords) ? rule.coords : [0, 0];
        const coordsField = makeTextInput('世界座標 X, Z（由 GPS 自動換算或手動微調）', `${curCoords[0]}, ${curCoords[1]}`, (v) => {
          const pts = v.split(',').map((n) => Number(n.trim()));
          rule.coords = [Number.isFinite(pts[0]) ? pts[0] : 0, Number.isFinite(pts[1]) ? pts[1] : 0];
          rule.useGps = false;
        }, '-4.5, 4.2');

        const gpsField = makeTextInput('室外 GPS（緯度, 經度，選填）', curLatLon, async (v) => {
          const pts = v.replace(/[\[\]()（）]/g, '').split(/[,，\s/]+/).map((s) => Number(s.trim()));
          if (pts.length >= 2 && Number.isFinite(pts[0]) && Number.isFinite(pts[1])) {
            rule.latlon = [pts[0], pts[1]];
            rule.useGps = true;
            try {
              const proj = await apiJson('/api/quests/project-gps', {
                method: 'POST',
                body: JSON.stringify({ lat: pts[0], lon: pts[1] }),
              });
              rule.coords = proj.coords;
              coordsField.inp.value = `${proj.coords[0]}, ${proj.coords[1]}`;
            } catch {
              // 忽略暫時輸入錯誤
            }
          } else if (!v.trim()) {
            delete rule.latlon;
            rule.useGps = false;
          }
        }, '例：25.039621, 121.535158');

        locDetail.append(gpsField.lbl, coordsField.lbl);
      }

      // 4. 完成後對話設定（預設使用預設對話）
      const dialogRow = document.createElement('div');
      dialogRow.className = 'grid-2';

      const dlgModeLbl = document.createElement('label');
      dlgModeLbl.className = 'field';
      dlgModeLbl.innerHTML = '<span>移動後對話設定</span>';
      const dlgModeSel = document.createElement('select');
      dlgModeSel.innerHTML = `
        <option value="default">使用預設對話（default）</option>
        <option value="keep">沿用該 NPC 原本對話（keep）</option>
      `;
      dlgModeSel.value = rule.dialogMode === 'keep' ? 'keep' : 'default';
      dlgModeSel.addEventListener('change', () => {
        rule.dialogMode = dlgModeSel.value;
        dlgTextArea.disabled = rule.dialogMode === 'keep';
      });
      dlgModeLbl.appendChild(dlgModeSel);
      dialogRow.appendChild(dlgModeLbl);

      const dlgTextLbl = document.createElement('label');
      dlgTextLbl.className = 'field';
      dlgTextLbl.innerHTML = '<span>預設對話內容（留空則套用系統預設完成問候語）</span>';
      const dlgTextArea = document.createElement('textarea');
      dlgTextArea.rows = 2;
      dlgTextArea.value = rule.dialogText || '';
      dlgTextArea.placeholder = '例：多虧你幫忙完成任務，我現在搬到這裡準備新開店面囉！';
      dlgTextArea.disabled = dlgModeSel.value === 'keep';
      dlgTextArea.addEventListener('input', () => { rule.dialogText = dlgTextArea.value; });
      dlgTextLbl.appendChild(dlgTextArea);
      dialogRow.appendChild(dlgTextLbl);

      card.append(top, npcWrap, rowType, locDetail, dialogRow);
      fNpcMoves.appendChild(card);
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
    renderNpcMoves(q);
  }

  async function refreshMeta() {
    meta = await apiJson('/api/quests/meta');
    if (getSelectedQuest()) {
      renderQuestEditor();
    }
  }

  async function reloadAll() {
    setStatus('正在讀取專案任務資料...');
    const [m, p] = await Promise.all([apiJson('/api/quests/meta'), apiJson('/api/quests/packs')]);
    meta = m;
    packs = p.packs || [];
    renderPacksSelect();
    const active = getActivePack();
    selectedQuestIdx = active?.quests?.length ? 0 : -1;
    renderQuestList();
    renderQuestEditor();
    setStatus(
      `已載入 ${packs.length} 個任務包（${meta.npcs.length} 位 NPC、${meta.rooms.length} 間室內房間、${meta.zones.length} 個生活圈）。`,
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

  document.getElementById('btn-q-add-obj').addEventListener('click', () => {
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

  document.getElementById('btn-q-add-move').addEventListener('click', () => {
    const q = getSelectedQuest();
    if (!q) return;
    q.onCompleteNpcMoves = q.onCompleteNpcMoves || [];
    q.onCompleteNpcMoves.push({
      id: `move-${q.onCompleteNpcMoves.length + 1}`,
      npcIds: [],
      locationType: 'outdoor',
      coords: [0, 0],
      facing: 's',
      dialogMode: 'default',
      dialogText: '',
    });
    renderNpcMoves(q);
    renderQuestList();
  });

  document.getElementById('btn-q-add-quest').addEventListener('click', () => {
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
      onCompleteNpcMoves: [],
    });
    selectedQuestIdx = pack.quests.length - 1;
    renderPacksSelect();
    renderQuestList();
    renderQuestEditor();
  });

  document.getElementById('btn-q-dup').addEventListener('click', () => {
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

  document.getElementById('btn-q-del').addEventListener('click', () => {
    const pack = getActivePack();
    if (!pack || selectedQuestIdx < 0) return;
    pack.quests.splice(selectedQuestIdx, 1);
    selectedQuestIdx = Math.min(selectedQuestIdx, pack.quests.length - 1);
    renderPacksSelect();
    renderQuestList();
    renderQuestEditor();
  });

  document.getElementById('btn-q-new-pack').addEventListener('click', async () => {
    const name = window.prompt('請輸入新任務包檔名（小寫英數與連字號，例：daan-bakery-quests.json）');
    if (!name) return;
    try {
      const res = await apiJson('/api/quests/packs', {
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

  document.getElementById('btn-q-delete-pack').addEventListener('click', async () => {
    const pack = getActivePack();
    if (!pack || pack.protectedDelete) return;
    if (!window.confirm(`確定永久刪除任務包 ${pack.file} 嗎？`)) return;
    try {
      await apiJson(`/api/quests/packs/${encodeURIComponent(pack.file)}`, { method: 'DELETE' });
      await reloadAll();
      setStatus(`已刪除任務包 ${pack.file}`, 'ok');
    } catch (err) {
      setStatus(err.message, 'error');
    }
  });

  document.getElementById('btn-q-save-pack').addEventListener('click', async () => {
    const pack = getActivePack();
    if (!pack) return;
    try {
      setStatus(`正在寫回 ${pack.file} 並執行規範檢查...`);
      const res = await apiJson(`/api/quests/packs/${encodeURIComponent(pack.file)}`, {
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

  document.getElementById('btn-q-export-json').addEventListener('click', () => {
    const pack = getActivePack();
    if (!pack) return;
    const blob = new Blob([JSON.stringify(pack.quests, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${pack.file.replace(/\.(json|js)$/, '')}.json`;
    a.click();
  });

  document.getElementById('btn-q-reload').addEventListener('click', () => {
    reloadAll().catch((err) => setStatus(err.message, 'error'));
  });

  return {
    init: reloadAll,
    refreshMeta: () => refreshMeta().catch(() => {}),
  };
}
