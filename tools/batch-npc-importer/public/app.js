const fileListEl = document.getElementById('file-list');
const fileNameInp = document.getElementById('input-filename');
const uploadInp = document.getElementById('input-upload');
const textInp = document.getElementById('input-text');
const previewBody = document.getElementById('preview-body');
const previewCount = document.getElementById('preview-count');
const cliLog = document.getElementById('cli-log');
const statusBar = document.getElementById('status-bar');
const chkForce = document.getElementById('chk-force');
const chkReroll = document.getElementById('chk-reroll');

let uploadedXlsxBase64 = '';
let uploadedXlsxName = '';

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
    throw new Error(data.error || '請求失敗');
  }
  return data;
}

function renderPreview(items) {
  previewCount.textContent = `${items.length} 位 NPC`;
  previewBody.innerHTML = '';
  for (const row of items) {
    const tr = document.createElement('tr');
    const colors = row.look?.colors || {};
    const swatches = ['skin', 'hair', 'top', 'bottom', 'accent']
      .filter((k) => colors[k])
      .map((k) => `<span class="swatch" style="background:${colors[k]}" title="${k}:${colors[k]}"></span>`)
      .join('');
    const tags = [
      ...(Array.isArray(row.appearAfterQuests) && row.appearAfterQuests.length > 0
        ? [`前置任務: ${row.appearAfterQuests.join(', ')}`]
        : []),
      ...(Array.isArray(row.appearOnQuestActive) && row.appearOnQuestActive.length > 0
        ? [`接取現身: ${row.appearOnQuestActive.join(', ')}`]
        : []),
      ...(row.look?.summaryTags || []),
    ]
      .map((t) => `<span class="chip">${t}</span>`)
      .join('');
    const gpsLine = Array.isArray(row.latlon)
      ? `GPS (${row.latlon.map((n) => Number(n).toFixed(6)).join(', ')})<br>➔ 世界 (${(row.coords || [0, 0]).join(', ')})`
      : `世界 (${(row.coords || [0, 0]).join(', ')})`;
    tr.innerHTML = `
      <td><strong>${row.name || '-'}</strong><br><small>${row.greeting || ''}</small></td>
      <td>${row.district || 'daan'}・${row.facing || 's'}<br><small>${gpsLine}</small></td>
      <td>${row.archetype || 'human'} / ${row.look?.gender || row.gender || 'neutral'}</td>
      <td><code>${row.look?.animation || row.animation || 'none'}</code></td>
      <td><div>${swatches}</div><div>${tags || '<span class="chip">預設造型</span>'}</div></td>
    `;
    previewBody.appendChild(tr);
  }
}

async function refreshFiles() {
  const data = await api('/api/files');
  fileListEl.innerHTML = '';
  for (const f of data.files) {
    const div = document.createElement('div');
    div.className = 'file-item';
    const left = document.createElement('span');
    left.textContent = `${f.name}${f.isTemplate ? ' (範本)' : ''}`;
    const btns = document.createElement('div');
    btns.style.display = 'flex';
    btns.style.gap = '6px';

    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.className = 'btn';
    loadBtn.textContent = '載入';
    loadBtn.addEventListener('click', async () => {
      const res = await api(`/api/files/${encodeURIComponent(f.name)}`);
      uploadedXlsxBase64 = '';
      uploadedXlsxName = '';
      if (!f.isTemplate) fileNameInp.value = f.name;
      if (res.text) textInp.value = res.text;
      renderPreview(res.preview || []);
      setStatus(`已載入 ${f.name} 預覽。`, 'ok');
    });
    btns.appendChild(loadBtn);

    if (!f.isTemplate) {
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger';
      delBtn.textContent = '刪除';
      delBtn.addEventListener('click', async () => {
        if (!window.confirm(`確定刪除 ${f.name} 並清理其生成的 NPC 嗎？`)) return;
        const delRes = await api(`/api/files/${encodeURIComponent(f.name)}`, { method: 'DELETE' });
        cliLog.textContent = delRes.importResult?.stdout || '已刪除並重整批次 NPC。';
        await refreshFiles();
        setStatus(`已刪除 ${f.name}`, 'ok');
      });
      btns.appendChild(delBtn);
    }
    div.append(left, btns);
    fileListEl.appendChild(div);
  }
}

async function runPreview() {
  const payload = uploadedXlsxBase64
    ? { fileName: uploadedXlsxName, base64: uploadedXlsxBase64 }
    : { fileName: fileNameInp.value || 'preview.csv', text: textInp.value };
  const res = await api('/api/preview', { method: 'POST', body: JSON.stringify(payload) });
  renderPreview(res.preview || []);
  setStatus(`預覽完成：共 ${res.count} 位 NPC（預設未指定動作皆為 none）。`, 'ok');
}

async function loadTemplate() {
  const data = await api('/api/template');
  uploadedXlsxBase64 = '';
  uploadedXlsxName = '';
  textInp.value = data.csv;
  await runPreview();
}

uploadInp.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const safeTarget = file.name.startsWith('_') ? file.name.slice(1) : file.name;
  fileNameInp.value = safeTarget;

  if (file.name.toLowerCase().endsWith('.xlsx')) {
    const buf = await file.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    uploadedXlsxBase64 = btoa(bin);
    uploadedXlsxName = file.name;
    textInp.value = `（已選取二進位 Excel 檔案：${file.name}，共 ${bytes.length} bytes，可直接點預覽或寫入匯入）`;
  } else {
    uploadedXlsxBase64 = '';
    uploadedXlsxName = '';
    textInp.value = await file.text();
  }
  await runPreview().catch((err) => setStatus(err.message, 'error'));
});

document.getElementById('btn-preview').addEventListener('click', () => {
  runPreview().catch((err) => setStatus(err.message, 'error'));
});
document.getElementById('btn-load-template').addEventListener('click', () => {
  loadTemplate().catch((err) => setStatus(err.message, 'error'));
});
document.getElementById('btn-refresh-files').addEventListener('click', () => {
  refreshFiles().catch((err) => setStatus(err.message, 'error'));
});

document.getElementById('btn-save-import').addEventListener('click', async () => {
  try {
    setStatus('正在寫入收件匣並執行 batch-import-npcs + check...');
    const payload = {
      fileName: fileNameInp.value.trim(),
      force: chkForce.checked,
      reroll: chkReroll.checked,
      ...(uploadedXlsxBase64
        ? { base64: uploadedXlsxBase64 }
        : { text: textInp.value }),
    };
    const res = await api('/api/save-and-import', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    cliLog.textContent = [
      res.importResult?.stdout,
      res.importResult?.stderr,
      res.checkResult?.stdout,
      res.checkResult?.stderr,
    ]
      .filter(Boolean)
      .join('\n');
    await refreshFiles();
    setStatus(`已寫入 ${res.batchDir || 'photos-inbox/npcs/batch'}/${res.fileName} 並完成匯入！`, 'ok');
  } catch (err) {
    setStatus(err.message, 'error');
  }
});

document.getElementById('btn-run-existing').addEventListener('click', async () => {
  try {
    setStatus('正在重跑既有批次匯入與檢查...');
    const res = await api('/api/run-batch', {
      method: 'POST',
      body: JSON.stringify({ force: chkForce.checked, reroll: chkReroll.checked }),
    });
    cliLog.textContent = [res.importResult?.stdout, res.checkResult?.stdout].filter(Boolean).join('\n');
    setStatus('已完成既有批次檔同步與檢查。', 'ok');
  } catch (err) {
    setStatus(err.message, 'error');
  }
});

refreshFiles().then(loadTemplate).catch((err) => setStatus(err.message, 'error'));
