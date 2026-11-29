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

  const newId = document.getElementById('p-new-id');
  const newTitle = document.getElementById('p-new-title');
  const newX = document.getElementById('p-new-x');
  const newZ = document.getElementById('p-new-z');
  const newZone = document.getElementById('p-new-zone');
  const newActivate = document.getElementById('p-new-activate');

  let currentConfig = null;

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
  }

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

  document.getElementById('p-btn-save-config').addEventListener('click', async () => {
    try {
      const sx = Number(cfgX.value) || 0;
      const sz = Number(cfgZ.value) || 0;
      const nextConfig = {
        ...(currentConfig || {}),
        title: cfgTitle.value.trim(),
        subtitle: cfgSubtitle.value.trim(),
        badge: `${cfgTitle.value.trim()}・3D 實景探索`,
        returningBadge: `${cfgTitle.value.trim()}・歡迎回來`,
        welcomeTitle: cfgWelcome.value.trim(),
        description: cfgDesc.value.trim(),
        saveNamespace: cfgNamespace.value.trim(),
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
  });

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
