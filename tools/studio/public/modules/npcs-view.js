function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPreviewRows(tbodyEl, items, { onEdit, onDelete } = {}) {
  tbodyEl.innerHTML = '';
  items.forEach((row, idx) => {
    const tr = document.createElement('tr');
    const colors = row.look?.colors || {};
    const swatches = ['skin', 'hair', 'top', 'bottom', 'accent']
      .filter((k) => colors[k])
      .map((k) => `<span class="swatch" style="background:${esc(colors[k])}" title="${esc(k)}:${esc(colors[k])}"></span>`)
      .join('');
    const tags = [
      ...(Array.isArray(row.appearAfterQuests) && row.appearAfterQuests.length > 0
        ? [`🔒 前置: ${row.appearAfterQuests.join(', ')}`]
        : []),
      ...(Array.isArray(row.appearOnQuestActive) && row.appearOnQuestActive.length > 0
        ? [`🔓 接取現身: ${row.appearOnQuestActive.join(', ')}`]
        : []),
      ...(row.look?.summaryTags || []),
    ]
      .map((t) => `<span class="chip">${esc(t)}</span>`)
      .join('');
    const gpsLine = Array.isArray(row.latlon)
      ? `GPS (${row.latlon.map((n) => Number(n).toFixed(6)).join(', ')})<br>➔ 世界 (${(row.coords || [0, 0]).join(', ')})`
      : `世界 (${(row.coords || [0, 0]).join(', ')})`;

    const actionCell = onEdit || onDelete
      ? `<td class="row-actions">
          <button type="button" class="btn btn-sm" data-act="edit">編輯</button>
          <button type="button" class="btn btn-sm btn-danger" data-act="delete">刪除</button>
        </td>`
      : '';

    tr.innerHTML = `
      ${onEdit || onDelete ? `<td>${idx + 1}</td>` : ''}
      <td><strong>${esc(row.name || '-')}</strong><br><small>${esc(row.greeting || '')}</small></td>
      <td>${esc(row.district || 'daan')}・${esc(row.facing || 's')}<br><small>${gpsLine}</small></td>
      <td>${esc(row.archetype || 'human')} / ${esc(row.look?.gender || row.gender || 'neutral')}<br><code>${esc(row.look?.animation || row.animation || 'none')}</code></td>
      ${onEdit || onDelete ? '' : `<td><code>${esc(row.look?.animation || row.animation || 'none')}</code></td>`}
      <td><div>${swatches}</div><div>${tags || '<span class="chip">預設造型</span>'}</div></td>
      ${actionCell}
    `;

    if (onEdit) {
      tr.querySelector('[data-act="edit"]')?.addEventListener('click', () => onEdit(idx));
    }
    if (onDelete) {
      tr.querySelector('[data-act="delete"]')?.addEventListener('click', () => onDelete(idx));
    }
    tbodyEl.appendChild(tr);
  });
}

function renderBatchTableRows(tbodyEl, items) {
  tbodyEl.innerHTML = '';
  for (const row of items) {
    const tr = document.createElement('tr');
    const colors = row.look?.colors || {};
    const swatches = ['skin', 'hair', 'top', 'bottom', 'accent']
      .filter((k) => colors[k])
      .map((k) => `<span class="swatch" style="background:${esc(colors[k])}" title="${esc(k)}:${esc(colors[k])}"></span>`)
      .join('');
    const tags = [
      ...(Array.isArray(row.appearAfterQuests) && row.appearAfterQuests.length > 0
        ? [`🔒 前置: ${row.appearAfterQuests.join(', ')}`]
        : []),
      ...(Array.isArray(row.appearOnQuestActive) && row.appearOnQuestActive.length > 0
        ? [`🔓 接取現身: ${row.appearOnQuestActive.join(', ')}`]
        : []),
      ...(row.look?.summaryTags || []),
    ]
      .map((t) => `<span class="chip">${esc(t)}</span>`)
      .join('');
    const gpsLine = Array.isArray(row.latlon)
      ? `GPS (${row.latlon.map((n) => Number(n).toFixed(6)).join(', ')})<br>➔ 世界 (${(row.coords || [0, 0]).join(', ')})`
      : `世界 (${(row.coords || [0, 0]).join(', ')})`;
    tr.innerHTML = `
      <td><strong>${esc(row.name || '-')}</strong><br><small>${esc(row.greeting || '')}</small></td>
      <td>${esc(row.district || 'daan')}・${esc(row.facing || 's')}<br><small>${gpsLine}</small></td>
      <td>${esc(row.archetype || 'human')} / ${esc(row.look?.gender || row.gender || 'neutral')}</td>
      <td><code>${esc(row.look?.animation || row.animation || 'none')}</code></td>
      <td><div>${swatches}</div><div>${tags || '<span class="chip">預設造型</span>'}</div></td>
    `;
    tbodyEl.appendChild(tr);
  }
}

export function initNpcsView({ apiJson, setStatus }) {
  const chkForce = document.getElementById('npc-chk-force');
  const chkReroll = document.getElementById('npc-chk-reroll');

  // 子分頁切換
  const subBtns = [...document.querySelectorAll('[data-npc-tab]')];
  const npcPanes = {
    single: document.getElementById('npc-pane-single'),
    batch: document.getElementById('npc-pane-batch'),
    story: document.getElementById('npc-pane-story'),
  };
  subBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.npcTab;
      subBtns.forEach((b) => b.classList.toggle('active', b === btn));
      Object.entries(npcPanes).forEach(([k, pane]) => {
        if (pane) pane.classList.toggle('active', k === target);
      });
    });
  });

  // ===== 單一新增 NPC（資料包 data/*.csv）=====
  const sCsvSelect = document.getElementById('s-csv-select');
  const sCsvName = document.getElementById('s-csv-name');
  const sName = document.getElementById('s-name');
  const sGender = document.getElementById('s-gender');
  const sGpsPaste = document.getElementById('s-gps-paste');
  const sLat = document.getElementById('s-lat');
  const sLon = document.getElementById('s-lon');
  const sFacing = document.getElementById('s-facing');
  const sArchetype = document.getElementById('s-archetype');
  const sAnim = document.getElementById('s-anim');
  const sDistrict = document.getElementById('s-district');
  const sGreeting = document.getElementById('s-greeting');
  const sAppearance = document.getElementById('s-appearance');
  const sAppearQuests = document.getElementById('s-appear-quests');
  const sAppearActiveQuests = document.getElementById('s-appear-active-quests');
  const sTableTitle = document.getElementById('s-table-title');
  const sRowCount = document.getElementById('s-row-count');
  const sTableBody = document.getElementById('s-table-body');
  const npcCliLog = document.getElementById('npc-cli-log');
  const editBadge = document.getElementById('single-edit-badge');
  const btnCancelEdit = document.getElementById('btn-s-cancel-edit');
  const btnSave = document.getElementById('btn-s-save');
  const btnSaveSync = document.getElementById('btn-s-save-sync');

  let currentRows = [];
  let availableQuests = [];
  let editingRowIndex = -1;

  function renderQuestCheckBoxGroup(box, selectedIds = []) {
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

  function renderAppearQuestChecks(selectedIds = []) {
    renderQuestCheckBoxGroup(sAppearQuests, selectedIds);
  }

  function renderAppearActiveQuestChecks(selectedIds = []) {
    renderQuestCheckBoxGroup(sAppearActiveQuests, selectedIds);
  }

  function getSelectedBoxQuests(box) {
    if (!box) return [];
    return [...box.querySelectorAll('input[type="checkbox"]:checked')].map((el) => el.value).filter(Boolean);
  }

  function getSelectedAppearQuests() {
    return getSelectedBoxQuests(sAppearQuests);
  }

  function getSelectedAppearActiveQuests() {
    return getSelectedBoxQuests(sAppearActiveQuests);
  }

  async function refreshQuests() {
    const res = await apiJson('/api/npcs/quests');
    availableQuests = Array.isArray(res.quests) ? res.quests : [];
    renderAppearQuestChecks(getSelectedAppearQuests());
    renderAppearActiveQuestChecks(getSelectedAppearActiveQuests());
  }

  function setEditingRow(idx) {
    editingRowIndex = idx;
    const isEdit = idx >= 0;
    editBadge.style.display = isEdit ? 'inline-block' : 'none';
    editBadge.textContent = isEdit ? `編輯第 ${idx + 1} 列` : '';
    btnCancelEdit.style.display = isEdit ? 'inline-block' : 'none';
    btnSave.textContent = isEdit ? '✅ 更新此列並寫回 CSV' : '➕ 寫回 data/*.csv';
    btnSaveSync.textContent = isEdit ? '💾 更新 CSV 並匯入遊戲' : '💾 寫回 CSV 並匯入遊戲';
  }

  function clearSingleForm() {
    sName.value = '';
    sGender.value = '男';
    sGpsPaste.value = '';
    sLat.value = '';
    sLon.value = '';
    sFacing.value = 's';
    sArchetype.value = 'human';
    sAnim.value = 'none';
    sGreeting.value = '';
    sAppearance.value = '';
    renderAppearQuestChecks([]);
    renderAppearActiveQuestChecks([]);
    setEditingRow(-1);
  }

  sGpsPaste.addEventListener('input', () => {
    const nums = sGpsPaste.value
      .replace(/[\[\]()（）]/g, '')
      .split(/[,，\s/]+/)
      .map((s) => s.trim())
      .filter((s) => s && Number.isFinite(Number(s)));
    if (nums.length >= 2) {
      sLat.value = nums[0];
      sLon.value = nums[1];
    }
  });

  function collectSinglePayload() {
    return {
      name: sName.value.trim(),
      gender: sGender.value,
      lat: sLat.value.trim(),
      lon: sLon.value.trim(),
      facing: sFacing.value,
      greeting: sGreeting.value.trim(),
      archetype: sArchetype.value,
      appearance: sAppearance.value.trim(),
      animation: sAnim.value,
      district: sDistrict.value || 'daan',
      appearAfterQuests: getSelectedAppearQuests(),
      appearOnQuestActive: getSelectedAppearActiveQuests(),
    };
  }

  async function loadZones() {
    const res = await apiJson('/api/npcs/zones');
    sDistrict.innerHTML = '';
    for (const z of res.zones || []) {
      const opt = document.createElement('option');
      opt.value = z.id;
      opt.textContent = `${z.id}（${z.name}）`;
      sDistrict.appendChild(opt);
    }
    if ([...sDistrict.options].some((o) => o.value === 'daan')) {
      sDistrict.value = 'daan';
    }
  }

  async function loadDataCsv(fileName) {
    const target = (fileName || sCsvName.value || 'daan.csv').trim();
    const res = await apiJson(`/api/npcs/data-files/${encodeURIComponent(target)}`);
    const dataDir = res.dataDir || 'data';
    currentRows = res.rows || [];
    sCsvName.value = res.fileName;
    sTableTitle.textContent = `${dataDir}/${res.fileName} 內容預覽`;
    sRowCount.textContent = `${currentRows.length} 筆`;
    renderPreviewRows(sTableBody, res.preview || [], {
      onEdit: (idx) => {
        const r = currentRows[idx];
        if (!r) return;
        sName.value = r.name || '';
        sGender.value = ['男', '女', '中性'].includes(r.gender) ? r.gender : '中性';
        sLat.value = r.lat || '';
        sLon.value = r.lon || '';
        sGpsPaste.value = r.lat && r.lon ? `${r.lat}, ${r.lon}` : '';
        sFacing.value = ['n', 's', 'e', 'w'].includes(String(r.facing).toLowerCase()) ? String(r.facing).toLowerCase() : 's';
        sArchetype.value = r.archetype || 'human';
        sAnim.value = r.animation || 'none';
        sGreeting.value = r.greeting || '';
        sAppearance.value = r.appearance || '';
        if (r.district && [...sDistrict.options].some((o) => o.value === r.district)) {
          sDistrict.value = r.district;
        }
        renderAppearQuestChecks(Array.isArray(r.appearAfterQuests) ? r.appearAfterQuests : []);
        renderAppearActiveQuestChecks(Array.isArray(r.appearOnQuestActive) ? r.appearOnQuestActive : []);
        setEditingRow(idx);
        setStatus(`正在編輯 ${dataDir}/${res.fileName} 第 ${idx + 1} 列：${r.name}`);
      },
      onDelete: async (idx) => {
        const targetRow = currentRows[idx];
        if (
          !window.confirm(
            `確定從 ${dataDir}/${res.fileName} 刪除第 ${idx + 1} 列「${targetRow?.name || ''}」並同步更新遊戲資料包嗎？`
          )
        ) {
          return;
        }
        try {
          setStatus(`正在刪除「${targetRow?.name || ''}」並同步更新遊戲資料包（batch-npcs + check）...`);
          const delRes = await apiJson(
            `/api/npcs/data-files/${encodeURIComponent(res.fileName)}/rows/${idx}`,
            {
              method: 'DELETE',
              body: JSON.stringify({
                syncToGame: true,
                force: chkForce.checked,
                reroll: chkReroll.checked,
              }),
            }
          );
          if (delRes.importResult || delRes.checkResult) {
            npcCliLog.textContent = [
              delRes.importResult?.stdout,
              delRes.importResult?.stderr,
              delRes.checkResult?.stdout,
              delRes.checkResult?.stderr,
            ]
              .filter(Boolean)
              .join('\n');
          }
          if (editingRowIndex === idx) {
            clearSingleForm();
          } else {
            setEditingRow(-1);
          }
          await Promise.all([refreshDataFiles(res.fileName), refreshBatchFiles()]);
          setStatus(
            `已刪除第 ${idx + 1} 列「${targetRow?.name || ''}」，並同步更新 ${dataDir}/${res.fileName} 與遊戲資料包！`,
            'ok'
          );
        } catch (err) {
          setStatus(err.message, 'error');
        }
      },
    });
  }

  async function refreshDataFiles(preferredFile = '') {
    const res = await apiJson('/api/npcs/data-files');
    const files = res.files || [];
    sCsvSelect.innerHTML = '';
    for (const f of files) {
      const opt = document.createElement('option');
      opt.value = f.name;
      opt.textContent = `${f.name} (${f.rowCount} 筆)`;
      sCsvSelect.appendChild(opt);
    }
    const pick = preferredFile && files.some((f) => f.name === preferredFile)
      ? preferredFile
      : sCsvName.value && files.some((f) => f.name === sCsvName.value)
        ? sCsvName.value
        : files[0]?.name || 'daan.csv';
    if (files.some((f) => f.name === pick)) {
      sCsvSelect.value = pick;
      sCsvName.value = pick;
      await loadDataCsv(pick);
    } else {
      currentRows = [];
      sRowCount.textContent = '0 筆';
      sTableBody.innerHTML = '';
    }
  }

  sCsvSelect.addEventListener('change', () => {
    sCsvName.value = sCsvSelect.value;
    setEditingRow(-1);
    loadDataCsv(sCsvSelect.value).catch((err) => setStatus(err.message, 'error'));
  });

  btnCancelEdit.addEventListener('click', clearSingleForm);
  document.getElementById('btn-s-reset').addEventListener('click', clearSingleForm);
  document.getElementById('btn-s-refresh').addEventListener('click', () => {
    refreshDataFiles(sCsvName.value.trim()).catch((err) => setStatus(err.message, 'error'));
  });

  async function submitSingleNpc(syncToGame) {
    const fileName = sCsvName.value.trim() || 'daan.csv';
    const npc = collectSinglePayload();
    const isEdit = editingRowIndex >= 0;
    const url = isEdit
      ? `/api/npcs/data-files/${encodeURIComponent(fileName)}/rows/${editingRowIndex}`
      : `/api/npcs/data-files/${encodeURIComponent(fileName)}/rows`;
    const method = isEdit ? 'PUT' : 'POST';

    setStatus(syncToGame ? '正在寫回資料包 CSV 並匯入遊戲（batch-npcs + check）...' : '正在寫回資料包 CSV...');
    const res = await apiJson(url, {
      method,
      body: JSON.stringify({
        npc,
        syncToGame,
        force: chkForce.checked,
        reroll: chkReroll.checked,
      }),
    });

    const dataDir = res.dataDir || 'data';
    if (res.importResult || res.checkResult) {
      npcCliLog.textContent = [
        res.importResult?.stdout,
        res.importResult?.stderr,
        res.checkResult?.stdout,
        res.checkResult?.stderr,
      ]
        .filter(Boolean)
        .join('\n');
    } else {
      npcCliLog.textContent = `已寫回 ${dataDir}/${res.fileName}（目前共 ${res.rows?.length ?? 0} 筆 NPC）。`;
    }

    clearSingleForm();
    if (syncToGame) {
      await Promise.all([refreshDataFiles(res.fileName), refreshBatchFiles()]);
    } else {
      await refreshDataFiles(res.fileName);
    }
    setStatus(
      `已${isEdit ? '更新' : '新增'}「${npc.name}」至 ${dataDir}/${res.fileName}${syncToGame ? ' 並完成匯入！' : ''}`,
      'ok'
    );
  }

  btnSave.addEventListener('click', () => submitSingleNpc(false).catch((e) => setStatus(e.message, 'error')));
  btnSaveSync.addEventListener('click', () => submitSingleNpc(true).catch((e) => setStatus(e.message, 'error')));

  document.getElementById('btn-s-import-file').addEventListener('click', async () => {
    const fileName = sCsvName.value.trim() || 'daan.csv';
    try {
      setStatus(`正在將 ${fileName} 同步匯入遊戲...`);
      const res = await apiJson(`/api/npcs/data-files/${encodeURIComponent(fileName)}/import`, {
        method: 'POST',
        body: JSON.stringify({ force: chkForce.checked, reroll: chkReroll.checked }),
      });
      npcCliLog.textContent = [
        res.importResult?.stdout,
        res.importResult?.stderr,
        res.checkResult?.stdout,
        res.checkResult?.stderr,
      ]
        .filter(Boolean)
        .join('\n');
      await Promise.all([refreshDataFiles(res.fileName), refreshBatchFiles()]);
      setStatus(`已完成 ${res.dataDir || 'data'}/${res.fileName} 匯入與 check 檢查！`, 'ok');
    } catch (err) {
      setStatus(err.message, 'error');
    }
  });

  // ===== 批次匯入 NPC（photos-inbox/npcs/batch/）=====
  const bFileListEl = document.getElementById('b-file-list');
  const bFileNameInp = document.getElementById('b-filename');
  const bUploadInp = document.getElementById('b-upload');
  const bTextInp = document.getElementById('b-text');
  const bPreviewBody = document.getElementById('b-preview-body');
  const bPreviewCount = document.getElementById('b-preview-count');
  const bCliLog = document.getElementById('b-cli-log');

  let uploadedXlsxBase64 = '';
  let uploadedXlsxName = '';

  async function refreshBatchFiles() {
    const data = await apiJson('/api/npcs/files');
    bFileListEl.innerHTML = '';
    for (const f of data.files || []) {
      const div = document.createElement('div');
      div.className = 'file-item';
      const left = document.createElement('span');
      left.textContent = `${f.name}${f.isTemplate ? ' (範本)' : ''}`;
      const btns = document.createElement('div');
      btns.className = 'row-actions';

      const loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'btn btn-sm';
      loadBtn.textContent = '載入';
      loadBtn.addEventListener('click', async () => {
        const res = await apiJson(`/api/npcs/files/${encodeURIComponent(f.name)}`);
        uploadedXlsxBase64 = '';
        uploadedXlsxName = '';
        if (!f.isTemplate) bFileNameInp.value = f.name;
        if (res.text) bTextInp.value = res.text;
        bPreviewCount.textContent = `${(res.preview || []).length} 位 NPC`;
        renderBatchTableRows(bPreviewBody, res.preview || []);
        setStatus(`已載入批次檔 ${f.name} 預覽。`, 'ok');
      });
      btns.appendChild(loadBtn);

      if (!f.isTemplate) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn btn-sm btn-danger';
        delBtn.textContent = '刪除';
        delBtn.addEventListener('click', async () => {
          if (!window.confirm(`確定刪除 ${f.name} 並清理其生成的 NPC 嗎？`)) return;
          const delRes = await apiJson(`/api/npcs/files/${encodeURIComponent(f.name)}`, { method: 'DELETE' });
          bCliLog.textContent = delRes.importResult?.stdout || '已刪除並重整批次 NPC。';
          await refreshBatchFiles();
          setStatus(`已刪除 ${f.name}`, 'ok');
        });
        btns.appendChild(delBtn);
      }

      div.append(left, btns);
      bFileListEl.appendChild(div);
    }
  }

  async function runBatchPreview() {
    const payload = uploadedXlsxBase64
      ? { fileName: uploadedXlsxName, base64: uploadedXlsxBase64 }
      : { fileName: bFileNameInp.value || 'preview.csv', text: bTextInp.value };
    const res = await apiJson('/api/npcs/preview', { method: 'POST', body: JSON.stringify(payload) });
    bPreviewCount.textContent = `${res.count} 位 NPC`;
    renderBatchTableRows(bPreviewBody, res.preview || []);
    setStatus(`預覽完成：共 ${res.count} 位 NPC。`, 'ok');
  }

  async function loadBatchTemplate() {
    const data = await apiJson('/api/npcs/template');
    uploadedXlsxBase64 = '';
    uploadedXlsxName = '';
    bTextInp.value = data.csv;
    await runBatchPreview();
  }

  bUploadInp.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    bFileNameInp.value = file.name.startsWith('_') ? file.name.slice(1) : file.name;
    if (file.name.toLowerCase().endsWith('.xlsx')) {
      const buf = await file.arrayBuffer();
      const bytes = new Uint8Array(buf);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      uploadedXlsxBase64 = btoa(bin);
      uploadedXlsxName = file.name;
      bTextInp.value = `（已選取二進位 Excel：${file.name}，共 ${bytes.length} bytes）`;
    } else {
      uploadedXlsxBase64 = '';
      uploadedXlsxName = '';
      bTextInp.value = await file.text();
    }
    await runBatchPreview().catch((err) => setStatus(err.message, 'error'));
  });

  document.getElementById('btn-b-preview').addEventListener('click', () => runBatchPreview().catch((e) => setStatus(e.message, 'error')));
  document.getElementById('btn-b-template').addEventListener('click', () => loadBatchTemplate().catch((e) => setStatus(e.message, 'error')));
  document.getElementById('btn-b-refresh').addEventListener('click', () => refreshBatchFiles().catch((e) => setStatus(e.message, 'error')));

  document.getElementById('btn-b-save-import').addEventListener('click', async () => {
    try {
      setStatus('正在寫入批次收件匣並執行 batch-import-npcs + check...');
      const payload = {
        fileName: bFileNameInp.value.trim(),
        force: chkForce.checked,
        reroll: chkReroll.checked,
        ...(uploadedXlsxBase64 ? { base64: uploadedXlsxBase64 } : { text: bTextInp.value }),
      };
      const res = await apiJson('/api/npcs/save-and-import', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      bCliLog.textContent = [
        res.importResult?.stdout,
        res.importResult?.stderr,
        res.checkResult?.stdout,
        res.checkResult?.stderr,
      ]
        .filter(Boolean)
        .join('\n');
      await Promise.all([refreshDataFiles(), refreshBatchFiles()]);
      setStatus(`已寫入 ${res.batchDir || 'photos-inbox/npcs/batch'}/${res.fileName} 並完成匯入！`, 'ok');
    } catch (err) {
      setStatus(err.message, 'error');
    }
  });

  document.getElementById('btn-b-run-existing').addEventListener('click', async () => {
    try {
      setStatus('正在重跑既有批次匯入與檢查...');
      const res = await apiJson('/api/npcs/run-batch', {
        method: 'POST',
        body: JSON.stringify({ force: chkForce.checked, reroll: chkReroll.checked }),
      });
      bCliLog.textContent = [res.importResult?.stdout, res.checkResult?.stdout].filter(Boolean).join('\n');
      setStatus('已完成既有批次檔同步與檢查。', 'ok');
    } catch (err) {
      setStatus(err.message, 'error');
    }
  });

  return {
    async init() {
      await Promise.all([loadZones(), refreshQuests()]);
      await Promise.all([refreshDataFiles(), refreshBatchFiles().then(loadBatchTemplate)]);
    },
    refreshQuests: () => refreshQuests().catch(() => {}),
  };
}
