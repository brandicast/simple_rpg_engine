export function initPackView({ apiJson, setStatus, onPackChanged }) {
  const selectPack = document.getElementById('p-select-pack');
  const activeBadgeEl = document.getElementById('studio-active-pack-badge');
  const packListEl = document.getElementById('p-pack-list');

  const cfgTitle = document.getElementById('p-cfg-title');
  const cfgSubtitle = document.getElementById('p-cfg-subtitle');
  const cfgWelcome = document.getElementById('p-cfg-welcome');
  const cfgNamespace = document.getElementById('p-cfg-namespace');
  const cfgDesc = document.getElementById('p-cfg-desc');
  const cfgModel = document.getElementById('p-cfg-model');
  const cfgTheme = document.getElementById('p-cfg-theme');
  const cfgGps = document.getElementById('p-cfg-gps');
  const cfgX = document.getElementById('p-cfg-x');
  const cfgZ = document.getElementById('p-cfg-z');
  const cfgYaw = document.getElementById('p-cfg-yaw');
  const cfgZone = document.getElementById('p-cfg-zone');
  const cfgRoom = document.getElementById('p-cfg-room');
  const cfgFloor = document.getElementById('p-cfg-floor');
  const cfgHomeObj = document.getElementById('p-cfg-home-obj');
  const cfgHomeRoom = document.getElementById('p-cfg-home-room');
  const cfgHomeName = document.getElementById('p-cfg-home-name');
  const cfgHomeFloor = document.getElementById('p-cfg-home-floor');
  const cfgVictoryStyle = document.getElementById('p-cfg-victory-style');
  const cfgVictoryBadge = document.getElementById('p-cfg-victory-badge');
  const cfgVictoryTitle = document.getElementById('p-cfg-victory-title');
  const cfgVictoryMessage = document.getElementById('p-cfg-victory-message');

  const newId = document.getElementById('p-new-id');
  const newTitle = document.getElementById('p-new-title');
  const newX = document.getElementById('p-new-x');
  const newZ = document.getElementById('p-new-z');
  const newZone = document.getElementById('p-new-zone');
  const newActivate = document.getElementById('p-new-activate');

  const packTabButtons = [...document.querySelectorAll('[data-pack-tab]')];
  const packTabPanels = {
    general: document.getElementById('pack-tab-general'),
    transit: document.getElementById('pack-tab-transit'),
    catalog: document.getElementById('pack-tab-catalog'),
  };
  const catTitleEl = document.getElementById('p-cat-title');
  const catSubtitleEl = document.getElementById('p-cat-subtitle');
  const catStandaloneEl = document.getElementById('p-cat-standalone');
  const catPacksEl = document.getElementById('p-cat-packs');
  const saveCatalogBtn = document.getElementById('p-btn-save-catalog');
  const transitSummaryPill = document.getElementById('p-transit-summary-pill');
  const transitListEl = document.getElementById('p-transit-list');
  const transitEditorTitle = document.getElementById('p-transit-editor-title');
  const transitEditorEl = document.getElementById('p-transit-editor');
  const transitEmptyEl = document.getElementById('p-transit-empty');
  const transitInfoEl = document.getElementById('p-transit-info');
  const transitMatchEl = document.getElementById('p-transit-match');
  const transitQuestsEl = document.getElementById('p-transit-quests');
  const clearTransitBtn = document.getElementById('p-btn-clear-transit');

  let currentConfig = null;
  let currentCatalog = { landingTitle: '', landingSubtitle: '', includeStandalone: false, packs: [] };
  let knownPacks = [];
  let transitLocks = { zones: {}, stations: {} };
  let transitMeta = { zones: [], mrtStations: [], busStops: [] };
  let packQuests = [];
  let selectedTarget = null; // { kind: 'zone'|'station', key: string }

  function sanitizeClientTransitLocks(raw) {
    const out = { zones: {}, stations: {} };
    for (const scope of ['zones', 'stations']) {
      const src = raw?.[scope];
      if (!src || typeof src !== 'object') continue;
      for (const [k, rule] of Object.entries(src)) {
        const reqs = [...new Set((Array.isArray(rule?.requireQuests) ? rule.requireQuests : []).map((s) => String(s || '').trim()).filter(Boolean))];
        if (reqs.length === 0) continue;
        out[scope][k] = {
          requireQuests: reqs,
          match: rule?.match === 'any' ? 'any' : 'all',
        };
      }
    }
    return out;
  }

  function updateTransitSummaryPill() {
    if (!transitSummaryPill) return;
    const zCount = Object.keys(transitLocks.zones || {}).length;
    const sCount = Object.keys(transitLocks.stations || {}).length;
    transitSummaryPill.textContent = `已設 ${zCount + sCount} 項規則（生活圈 ${zCount}・單站 ${sCount}）`;
  }

  function getTargetMeta(target) {
    if (!target) return null;
    if (target.kind === 'zone') {
      return (transitMeta.zones || []).find((z) => z.id === target.key) || null;
    }
    return (
      (transitMeta.mrtStations || []).find((m) => m.key === target.key) ||
      (transitMeta.busStops || []).find((b) => b.key === target.key) ||
      null
    );
  }

  function getZoneLabel(zoneId) {
    if (!zoneId) return '未歸類生活圈';
    const z = (transitMeta.zones || []).find((item) => item.id === zoneId);
    return z ? `${z.shortName || z.name} (${z.id})` : zoneId;
  }

  function setTargetRule(target, rule) {
    if (!target) return;
    const bucket = target.kind === 'zone' ? 'zones' : 'stations';
    const reqs = [...new Set((Array.isArray(rule?.requireQuests) ? rule.requireQuests : []).map((s) => String(s || '').trim()).filter(Boolean))];
    if (reqs.length === 0) {
      delete transitLocks[bucket][target.key];
    } else {
      transitLocks[bucket][target.key] = {
        requireQuests: reqs,
        match: rule?.match === 'any' ? 'any' : 'all',
      };
    }
    updateTransitSummaryPill();
    renderTransitList();
  }

  function renderTransitList() {
    if (!transitListEl) return;
    transitListEl.innerHTML = '';

    const appendGroupHeader = (label) => {
      const h = document.createElement('div');
      h.className = 'subtitle';
      h.style.cssText = 'font-weight:800;margin:6px 0 2px;color:#4b392b;';
      h.textContent = label;
      transitListEl.appendChild(h);
    };

    const appendItem = ({ kind, key, title, sub }) => {
      const bucket = kind === 'zone' ? transitLocks.zones : transitLocks.stations;
      const rule = bucket[key];
      const count = rule?.requireQuests?.length || 0;
      let statusLabel = '🔓 開放';
      if (count > 0) {
        statusLabel = `🔒 ${count} 任務`;
      } else if (kind === 'station') {
        const meta = getTargetMeta({ kind, key });
        const inherited = meta?.zoneId && transitLocks.zones?.[meta.zoneId]?.requireQuests?.length > 0;
        if (inherited) statusLabel = '↳ 繼承生活圈';
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      const isActive = selectedTarget && selectedTarget.kind === kind && selectedTarget.key === key;
      btn.className = `quest-item${isActive ? ' active' : ''}`;

      const tDiv = document.createElement('div');
      tDiv.className = 'quest-item-title';
      tDiv.textContent = `${title}  ${statusLabel}`;
      const mDiv = document.createElement('div');
      mDiv.className = 'quest-item-meta';
      mDiv.textContent = sub;
      btn.append(tDiv, mDiv);
      btn.addEventListener('click', () => {
        selectedTarget = { kind, key };
        renderTransitList();
        renderTransitEditor();
      });
      transitListEl.appendChild(btn);
    };

    appendGroupHeader('🗺️ 生活圈主規則（套用至該區內所有傳送）');
    for (const z of transitMeta.zones || []) {
      appendItem({
        kind: 'zone',
        key: z.id,
        title: z.shortName || z.name,
        sub: `${z.id} ・ ${z.name}`,
      });
    }

    appendGroupHeader('🚇 台北捷運站（單站覆寫・選填）');
    for (const st of transitMeta.mrtStations || []) {
      appendItem({
        kind: 'station',
        key: st.key,
        title: st.name,
        sub: `${st.key} ・ ${(st.codes || []).join('/')} ・ 所屬：${getZoneLabel(st.zoneId)}`,
      });
    }

    appendGroupHeader('🚌 公車站牌（單站覆寫・選填）');
    for (const stop of transitMeta.busStops || []) {
      appendItem({
        kind: 'station',
        key: stop.key,
        title: stop.name,
        sub: `${stop.key} ・ ${stop.districtLabel} ・ 所屬：${getZoneLabel(stop.zoneId)}`,
      });
    }
  }

  function renderTransitEditor() {
    if (!transitEditorEl || !transitEmptyEl) return;
    const meta = getTargetMeta(selectedTarget);
    if (!selectedTarget || !meta) {
      transitEditorEl.style.display = 'none';
      transitEmptyEl.style.display = 'block';
      if (transitEditorTitle) transitEditorTitle.textContent = '🚆 請從左側選擇生活圈或交通站點';
      if (clearTransitBtn) clearTransitBtn.disabled = true;
      return;
    }

    transitEditorEl.style.display = 'flex';
    transitEmptyEl.style.display = 'none';

    const bucket = selectedTarget.kind === 'zone' ? transitLocks.zones : transitLocks.stations;
    const rule = bucket[selectedTarget.key] || { requireQuests: [], match: 'all' };
    const reqSet = new Set(rule.requireQuests || []);

    if (transitEditorTitle) {
      const kindLabel = selectedTarget.kind === 'zone' ? '生活圈主規則' : '單站覆寫規則';
      transitEditorTitle.textContent = `🚆 ${kindLabel}｜${meta.shortName || meta.name}`;
    }
    if (clearTransitBtn) clearTransitBtn.disabled = reqSet.size === 0;

    if (transitInfoEl) {
      transitInfoEl.innerHTML = '';
      const left = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = meta.name;
      const sub = document.createElement('div');
      sub.style.cssText = 'font-size:12px;color:#6b5342;margin-top:2px;';
      if (selectedTarget.kind === 'zone') {
        sub.textContent = `目標鍵：zones["${selectedTarget.key}"]（影響此生活圈內所有捷運、高鐵、計程車、公車與地標傳送）`;
      } else {
        const zoneRule = meta.zoneId ? transitLocks.zones?.[meta.zoneId] : null;
        const inheritNote =
          reqSet.size === 0 && zoneRule?.requireQuests?.length > 0
            ? `目前未覆寫，將繼承所屬生活圈「${getZoneLabel(meta.zoneId)}」的 ${zoneRule.requireQuests.length} 個前置任務`
            : `所屬生活圈：${getZoneLabel(meta.zoneId)}（若此處設定了任務，將優先覆寫生活圈規則）`;
        sub.textContent = `目標鍵：stations["${selectedTarget.key}"] ・ ${inheritNote}`;
      }
      left.append(strong, sub);
      transitInfoEl.appendChild(left);
    }

    if (transitMatchEl) {
      transitMatchEl.value = rule.match === 'any' ? 'any' : 'all';
    }

    if (transitQuestsEl) {
      transitQuestsEl.innerHTML = '';
      if (packQuests.length === 0) {
        transitQuestsEl.textContent = '目前資料包尚未定義任務，請先至「📋 任務編輯器」新增任務。';
      } else {
        for (const q of packQuests) {
          const lbl = document.createElement('label');
          lbl.className = 'chip-item';
          const chk = document.createElement('input');
          chk.type = 'checkbox';
          chk.checked = reqSet.has(q.id);
          chk.addEventListener('change', () => {
            const next = new Set(
              (selectedTarget.kind === 'zone' ? transitLocks.zones : transitLocks.stations)[selectedTarget.key]
                ?.requireQuests || []
            );
            if (chk.checked) next.add(q.id);
            else next.delete(q.id);
            setTargetRule(selectedTarget, {
              requireQuests: [...next],
              match: transitMatchEl?.value || 'all',
            });
            if (clearTransitBtn) clearTransitBtn.disabled = next.size === 0;
          });
          lbl.append(chk, document.createTextNode(`${q.title} (${q.id})`));
          transitQuestsEl.appendChild(lbl);
        }
      }
    }
  }

  packTabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.packTab || 'general';
      packTabButtons.forEach((b) => b.classList.toggle('active', b === btn));
      Object.entries(packTabPanels).forEach(([k, el]) => {
        if (el) el.classList.toggle('active', k === tab);
      });
    });
  });

  transitMatchEl?.addEventListener('change', () => {
    if (!selectedTarget) return;
    const bucket = selectedTarget.kind === 'zone' ? transitLocks.zones : transitLocks.stations;
    const existing = bucket[selectedTarget.key];
    if (existing?.requireQuests?.length > 0) {
      setTargetRule(selectedTarget, {
        requireQuests: existing.requireQuests,
        match: transitMatchEl.value,
      });
    }
  });

  clearTransitBtn?.addEventListener('click', () => {
    if (!selectedTarget) return;
    setTargetRule(selectedTarget, { requireQuests: [], match: 'all' });
    renderTransitEditor();
  });

  function populateForm(data) {
    const cfg = data.config || {};
    currentConfig = cfg;

    if (activeBadgeEl) {
      activeBadgeEl.textContent = `資料包：${data.activePackId}（${cfg.title || ''}）`;
    }

    selectPack.innerHTML = '';
    for (const p of data.packs || []) {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `${p.id} — ${p.title}${p.active ? '（目前啟用）' : ''}`;
      selectPack.appendChild(opt);
    }
    selectPack.value = data.activePackId || '';

    packListEl.innerHTML = (data.packs || [])
      .map(
        (p) => `
        <div class="file-item">
          <div>
            <strong>${p.id}</strong> — ${p.title}
            <div style="font-size:11px;color:#6b5342;">${p.relRoot}/</div>
          </div>
          <span class="pill">${p.active ? '啟用中' : '待命'}</span>
        </div>`
      )
      .join('');

    cfgModel.innerHTML = '';
    for (const mId of data.playerModels || ['default-hero']) {
      const opt = document.createElement('option');
      opt.value = mId;
      opt.textContent = mId;
      cfgModel.appendChild(opt);
    }

    cfgTitle.value = cfg.title || '';
    cfgSubtitle.value = cfg.subtitle || '';
    cfgWelcome.value = cfg.welcomeTitle || '';
    cfgNamespace.value = cfg.saveNamespace || '';
    cfgDesc.value = cfg.description || '';
    cfgModel.value = cfg.player?.defaultModelId || 'default-hero';
    if (!cfgModel.value && cfgModel.options.length > 0) cfgModel.selectedIndex = 0;
    if (cfgTheme) cfgTheme.value = cfg.visualTheme || 'shinkai';

    const sp = cfg.player?.startPosition || {};
    cfgX.value = sp.x ?? 0;
    cfgZ.value = sp.z ?? 0;
    cfgYaw.value = sp.yaw ?? Math.PI;
    cfgZone.value = sp.zoneName || '大安區・民輝公園';
    cfgRoom.value = sp.roomId || 'world';
    cfgFloor.value = sp.floor ?? 1;

    const home = cfg.home || {};
    cfgHomeObj.value = home.objectId || '';
    cfgHomeRoom.value = home.roomId || '';
    cfgHomeName.value = home.name || '';
    cfgHomeFloor.value = home.floor ?? 1;

    const vic = cfg.victory || {};
    if (cfgVictoryStyle) cfgVictoryStyle.value = vic.style === 'birthday' ? 'birthday' : 'cheer';
    if (cfgVictoryBadge) cfgVictoryBadge.value = vic.badge || '';
    if (cfgVictoryTitle) cfgVictoryTitle.value = vic.title || '';
    if (cfgVictoryMessage) cfgVictoryMessage.value = vic.message || '';

    transitLocks = sanitizeClientTransitLocks(cfg.transitLocks);
    transitMeta = data.transitMeta || { zones: [], mrtStations: [], busStops: [] };
    packQuests = Array.isArray(data.quests) ? data.quests : [];
    knownPacks = Array.isArray(data.packs) ? data.packs : [];
    currentCatalog = data.catalog || {
      landingTitle: '3D 實景探險遊戲大廳',
      landingSubtitle: '選擇一款遊戲資料包，展開你的吉卜力手繪 3D 冒險旅程',
      includeStandalone: false,
      packs: [],
    };
    if (!getTargetMeta(selectedTarget) && transitMeta.zones?.length > 0) {
      selectedTarget = { kind: 'zone', key: transitMeta.zones[0].id };
    }
    updateTransitSummaryPill();
    renderTransitList();
    renderTransitEditor();
    renderCatalogEditor();
  }

  function renderCatalogEditor() {
    if (!catTitleEl || !catPacksEl) return;
    catTitleEl.value = currentCatalog.landingTitle || '';
    if (catSubtitleEl) catSubtitleEl.value = currentCatalog.landingSubtitle || '';
    if (catStandaloneEl) catStandaloneEl.checked = Boolean(currentCatalog.includeStandalone);

    const packMap = new Map(knownPacks.map((p) => [p.id, p]));
    const rows = Array.isArray(currentCatalog.packs) ? [...currentCatalog.packs] : [];
    rows.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || a.id.localeCompare(b.id));

    catPacksEl.innerHTML = '';
    if (rows.length === 0) {
      catPacksEl.innerHTML = '<div class="subtitle">尚未偵測到任何遊戲資料包。</div>';
      return;
    }

    for (const item of rows) {
      const meta = packMap.get(item.id);
      const row = document.createElement('div');
      row.className = 'file-item';
      row.style.gap = '10px';

      const info = document.createElement('div');
      const titleStrong = document.createElement('strong');
      titleStrong.textContent = meta ? `${meta.title} (${item.id})` : item.id;
      const subDiv = document.createElement('div');
      subDiv.style.cssText = 'font-size:11px;color:#6b5342;';
      subDiv.textContent = meta ? meta.subtitle : '（尚未在本機 game-packs/ 找到目錄）';
      info.append(titleStrong, subDiv);

      const controls = document.createElement('div');
      controls.className = 'row-actions';

      const chkLbl = document.createElement('label');
      chkLbl.className = 'chk-inline';
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = item.enabled !== false;
      chk.addEventListener('change', () => {
        item.enabled = chk.checked;
      });
      chkLbl.append(chk, document.createTextNode('上架首頁'));

      const ordLbl = document.createElement('label');
      ordLbl.className = 'chk-inline';
      ordLbl.textContent = '排序';
      const ordInp = document.createElement('input');
      ordInp.type = 'number';
      ordInp.value = String(item.order ?? 1);
      ordInp.style.cssText = 'width:58px;margin-left:4px;padding:3px 6px;';
      ordInp.addEventListener('input', () => {
        item.order = Number(ordInp.value) || 1;
      });
      ordLbl.appendChild(ordInp);

      controls.append(chkLbl, ordLbl);
      row.append(info, controls);
      catPacksEl.appendChild(row);
    }
  }

  saveCatalogBtn?.addEventListener('click', async () => {
    try {
      const payload = {
        landingTitle: catTitleEl?.value.trim() || '3D 實景探險遊戲大廳',
        landingSubtitle: catSubtitleEl?.value.trim() || '',
        includeStandalone: Boolean(catStandaloneEl?.checked),
        packs: (currentCatalog.packs || []).map((p, idx) => ({
          id: p.id,
          enabled: p.enabled !== false,
          order: Number.isFinite(Number(p.order)) ? Math.round(Number(p.order)) : idx + 1,
        })),
      };
      setStatus('正在寫入 game-packs/packs.json 並執行 npm run check...');
      const res = await apiJson('/api/pack/catalog', {
        method: 'PUT',
        body: JSON.stringify({ catalog: payload, runCheck: true }),
      });
      populateForm(res);
      const checkMsg = res.check?.ok ? '｜npm run check 通過' : '';
      setStatus(`已儲存 game-packs/packs.json${checkMsg}`, 'ok');
    } catch (err) {
      setStatus(err.message, 'error');
    }
  });

  async function refresh() {
    const data = await apiJson('/api/pack');
    populateForm(data);
    return data;
  }

  document.getElementById('p-btn-gps')?.addEventListener('click', async () => {
    const raw = String(cfgGps.value || '').trim();
    const parts = raw.split(/[,\s]+/).map(Number).filter(Number.isFinite);
    if (parts.length < 2) {
      setStatus('請輸入「緯度, 經度」格式，例如 25.039621, 121.535158', 'error');
      return;
    }
    try {
      const res = await apiJson('/api/pack/project-gps', {
        method: 'POST',
        body: JSON.stringify({ lat: parts[0], lon: parts[1] }),
      });
      cfgX.value = res.coords[0];
      cfgZ.value = res.coords[1];
      setStatus(`已換算 GPS ➔ 世界座標 (${res.coords[0]}, ${res.coords[1]})`, 'ok');
    } catch (err) {
      setStatus(err.message, 'error');
    }
  });

  document.getElementById('p-btn-switch').addEventListener('click', async () => {
    const packId = selectPack.value;
    if (!packId) return;
    try {
      setStatus(`正在切換至遊戲資料包「${packId}」...`);
      const data = await apiJson('/api/pack/switch', {
        method: 'POST',
        body: JSON.stringify({ packId }),
      });
      populateForm(data);
      await onPackChanged?.(data);
      setStatus(`已切換為資料包「${packId}」（重整主遊戲或執行 npm run build 即生效）`, 'ok');
    } catch (err) {
      setStatus(err.message, 'error');
    }
  });

  async function savePackConfig() {
    try {
      const sx = Number(cfgX.value) || 0;
      const sz = Number(cfgZ.value) || 0;
      const cleanLocks = sanitizeClientTransitLocks(transitLocks);
      const nextConfig = {
        ...(currentConfig || {}),
        title: cfgTitle.value.trim(),
        subtitle: cfgSubtitle.value.trim(),
        badge: `${cfgTitle.value.trim()}・3D 實景探索`,
        returningBadge: `${cfgTitle.value.trim()}・歡迎回來`,
        welcomeTitle: cfgWelcome.value.trim(),
        description: cfgDesc.value.trim(),
        saveNamespace: cfgNamespace.value.trim(),
        visualTheme: cfgTheme?.value || 'shinkai',
        victory: {
          style: cfgVictoryStyle?.value === 'birthday' ? 'birthday' : 'cheer',
          badge: cfgVictoryBadge?.value.trim() || '',
          title: cfgVictoryTitle?.value.trim() || '',
          message: cfgVictoryMessage?.value.trim() || '',
        },
        player: {
          ...(currentConfig?.player || {}),
          defaultModelId: cfgModel.value || 'default-hero',
          startPosition: {
            ...(currentConfig?.player?.startPosition || {}),
            x: sx,
            y: 0,
            z: sz,
            yaw: Number.isFinite(Number(cfgYaw.value)) ? Number(cfgYaw.value) : Math.PI,
            zoneName: cfgZone.value.trim(),
            locationLabel: `${cfgZone.value.trim()} (${sx}, ${sz})`,
            roomId: cfgRoom.value.trim() || 'world',
            floor: Number(cfgFloor.value) || String(cfgFloor.value || '1').trim() || 1,
          },
        },
        home: {
          ...(currentConfig?.home || {}),
          objectId: cfgHomeObj.value.trim(),
          roomId: cfgHomeRoom.value.trim(),
          name: cfgHomeName.value.trim(),
          floor: Number(cfgHomeFloor.value) || String(cfgHomeFloor.value || '1').trim() || 1,
        },
        transitLocks: cleanLocks,
      };
      setStatus('正在寫入 game.json 並執行 npm run check...');
      const res = await apiJson('/api/pack/config', {
        method: 'PUT',
        body: JSON.stringify({ config: nextConfig, runCheck: true }),
      });
      populateForm(res);
      const checkMsg = res.check?.ok ? '｜npm run check 通過' : '';
      setStatus(`已儲存 ${res.activeRelRoot}/game.json${checkMsg}`, 'ok');
    } catch (err) {
      setStatus(err.message, 'error');
    }
  }

  document.getElementById('p-btn-save-config').addEventListener('click', savePackConfig);
  document.getElementById('p-btn-save-transit')?.addEventListener('click', savePackConfig);

  document.getElementById('p-btn-create').addEventListener('click', async () => {
    const id = newId.value.trim().toLowerCase();
    const title = newTitle.value.trim() || id;
    if (!id) {
      setStatus('請輸入新資料包 ID（小寫英數與連字號）', 'error');
      return;
    }
    try {
      setStatus(`正在建立新遊戲資料包 game-packs/${id}/...`);
      const data = await apiJson('/api/pack/create', {
        method: 'POST',
        body: JSON.stringify({
          id,
          title,
          x: Number(newX.value) || 0,
          z: Number(newZ.value) || 0,
          zoneName: newZone.value.trim() || '大安區・民輝公園',
          activate: Boolean(newActivate.checked),
        }),
      });
      newId.value = '';
      newTitle.value = '';
      populateForm(data);
      if (newActivate.checked) {
        await onPackChanged?.(data);
      }
      setStatus(`已建立新資料包 game-packs/${id}/（${newActivate.checked ? '已立即切換啟用' : '尚未啟用'}）`, 'ok');
    } catch (err) {
      setStatus(err.message, 'error');
    }
  });

  return {
    init: refresh,
    refresh,
  };
}
