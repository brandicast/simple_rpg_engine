/**
 * HUD 介面：即時座標與樓層、出入室內轉場幕簾、選取 OSM 大樓工具、主角切換與互動提示
 */
import { state } from '../core/state.js';
import { isGodModeUri } from '../core/god-mode.js';
import { APP_VERSION } from '../core/version.js';
import {
  WORLD_THEMES,
  getActiveThemeId,
  getNpcStylePreference,
  isPostProcessEnabled,
  setActiveTheme,
  setNpcStylePreference,
  setPostProcessEnabled,
  subscribeWorldTheme,
} from '../render/themes/index.js';
import {
  isFullscreenActive,
  isStandalonePwa,
  toggleAppFullscreen,
  usesPseudoFullscreen,
} from '../core/fullscreen.js';
import { getRoom, getRoomPlacedPropsCount } from '../core/rooms.js';
import { projectWorldToLatLon } from '../world/scene/data/zones-manifest.js';
import { subscribePlayerModel } from '../actors/player.js';
import { playerModels } from '../actors/player-models/index.js';
import { INTERIOR_PROP_CATALOG } from '../world/interior-props.js';
import { getMainScene, registeredObjects } from '../world/registry.js';
import { createMiniMap } from './minimap.js';
import { createTouchControls } from './touch-controls.js';
import { createQuestPanel } from './quest-panel.js';
import { setQuestToastHandler } from '../systems/quests.js';

const CATEGORY_LABELS = {
  building: '建築',
  landmark: '地標',
  prop: '道具',
  npc: 'NPC',
};

function generateRandomModelId(prefix = 'bldg') {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${suffix}`;
}

export { isGodModeUri };

export function createHud({
  onTeleport,
  onTeleportZone,
  onCameraView,
  onResetCamera,
  onLookAtSky,
  onToggleGrid,
  onCapture,
  onSelectPlayerModel,
  onFocusPlayer,
  onTriggerInteraction,
  onSelectChoice,
  onCloseDialog,
  onExitRoom,
  onOpenMrtMenu,
  onPlaceProp,
  onUndoProp,
  onClearProps,
  onExportProps,
  onSetTimeMode,
  onSetWeatherMode,
  onRefreshWeather,
  onGetAtmosphereStatus,
  onGetLoadedZoneIds,
  onTogglePickBuilding,
  onOpenStartOverlay,
  onOpenVictory,
}) {
  const hud = document.getElementById('hud');
  hud.innerHTML = '';

  // 左上角：目前區域／路名／樓層與座標、室內操作與擺設工具
  const infoCard = document.createElement('div');
  infoCard.className = 'hud-card hud-top-left';
  infoCard.innerHTML = `
    <div class="zone-badge" id="hud-zone">大安區・民輝公園</div>
    <div class="coord-line" id="hud-coords">X: 0.0 &nbsp; Y: 0.0 &nbsp; Z: 0.0</div>
    <div class="coord-line hud-gps-line" id="hud-gps" title="真實世界經緯度（點擊可複製）" style="display:none">GPS: 25.039563, 121.535034</div>
    <div class="coord-line" id="hud-yaw">面向: 180°</div>
    <div class="hud-version-line" id="hud-version" title="${APP_VERSION.version}｜${APP_VERSION.summary}">${APP_VERSION.shortVersion}</div>
    <div class="hud-room-actions" id="hud-room-actions" style="display:none">
      <button class="hud-btn hud-room-btn" id="btn-toggle-editor">佈置室內物件</button>
      <button class="hud-btn hud-exit-room" id="btn-exit-room">離開回到街道</button>
    </div>
    <div class="hud-interior-editor" id="hud-interior-editor" style="display:none">
      <div class="editor-title">室內擺設工具 <span id="editor-prop-count">(0)</span></div>
      <select class="hud-select" id="select-interior-prop"></select>
      <div class="editor-row">
        <button class="hud-btn" id="btn-rotate-prop">旋轉 0°</button>
        <button class="hud-btn active" id="btn-place-prop">放置於前方</button>
      </div>
      <div class="editor-row">
        <button class="hud-btn" id="btn-undo-prop">撤銷</button>
        <button class="hud-btn" id="btn-clear-prop">清空</button>
        <button class="hud-btn" id="btn-export-prop">複製設定</button>
      </div>
      <div class="editor-hint" id="editor-hint">可自由在目前樓層放置並自動保存</div>
    </div>
  `;
  hud.appendChild(infoCard);

  const roomActionsEl = document.getElementById('hud-room-actions');
  const toggleEditorBtn = document.getElementById('btn-toggle-editor');
  const exitRoomBtn = document.getElementById('btn-exit-room');
  const editorBox = document.getElementById('hud-interior-editor');
  const propSelect = document.getElementById('select-interior-prop');
  const rotatePropBtn = document.getElementById('btn-rotate-prop');
  const placePropBtn = document.getElementById('btn-place-prop');
  const undoPropBtn = document.getElementById('btn-undo-prop');
  const clearPropBtn = document.getElementById('btn-clear-prop');
  const exportPropBtn = document.getElementById('btn-export-prop');
  const editorHintEl = document.getElementById('editor-hint');
  const editorCountEl = document.getElementById('editor-prop-count');

  for (const item of INTERIOR_PROP_CATALOG) {
    const opt = document.createElement('option');
    opt.value = item.type;
    opt.textContent = item.label;
    propSelect.appendChild(opt);
  }

  let editorOpen = false;
  let propRotDeg = 0;
  editorBox.inert = true;
  toggleEditorBtn.style.display = isGodModeUri() ? '' : 'none';

  exitRoomBtn.addEventListener('click', () => onExitRoom?.());
  toggleEditorBtn.addEventListener('click', () => {
    if (!isGodModeUri()) return;
    editorOpen = !editorOpen;
    toggleEditorBtn.classList.toggle('active', editorOpen);
    editorBox.style.display = editorOpen ? 'flex' : 'none';
    editorBox.inert = !editorOpen;
  });
  rotatePropBtn.addEventListener('click', () => {
    propRotDeg = (propRotDeg + 90) % 360;
    rotatePropBtn.textContent = `旋轉 ${propRotDeg}°`;
  });
  placePropBtn.addEventListener('click', () => {
    const res = onPlaceProp?.(propSelect.value, { rotDeg: propRotDeg });
    if (res) {
      editorHintEl.textContent = `已放置「${res.label}」於 ${res.floor === 'RF' ? 'RF' : `${res.floor}F`}`;
    }
  });
  undoPropBtn.addEventListener('click', () => {
    const ok = onUndoProp?.();
    editorHintEl.textContent = ok ? '已撤銷上一個擺設' : '目前沒有可撤銷的擺設';
  });
  clearPropBtn.addEventListener('click', () => {
    const n = onClearProps?.() ?? 0;
    editorHintEl.textContent = n > 0 ? `已清空 ${n} 個自訂擺設` : '本室目前無自訂擺設';
  });
  exportPropBtn.addEventListener('click', async () => {
    const snippet = onExportProps?.() || '';
    if (!snippet) {
      editorHintEl.textContent = '請先放置物件再複製設定';
      return;
    }
    try {
      await navigator.clipboard.writeText(snippet);
      editorHintEl.textContent = '已複製「室內擺設: ...」可貼回 info.txt！';
    } catch {
      editorHintEl.textContent = snippet;
    }
  });

  // 左下角：可切換台北街道 / 台灣全島小地圖
  const miniMap = createMiniMap(hud);
  const miniMapCard = hud.querySelector('.hud-minimap-card');

  // 右上角：工具列、選取大樓、主角模型切換、台北街道捷徑與場內物件清單（僅於 /iamgod 路徑顯示）
  const panelCard = document.createElement('div');
  panelCard.className = 'hud-card hud-top-right';
  state.isGodMode = isGodModeUri();
  panelCard.style.display = state.isGodMode ? '' : 'none';
  panelCard.inert = !state.isGodMode;

  const toolbar = document.createElement('div');
  toolbar.className = 'hud-toolbar';

  const gridBtn = document.createElement('button');
  gridBtn.className = 'hud-btn';
  gridBtn.id = 'btn-grid';
  gridBtn.textContent = '網格 (G)';
  gridBtn.addEventListener('click', () => onToggleGrid());

  const resetBtn = document.createElement('button');
  resetBtn.className = 'hud-btn';
  resetBtn.id = 'btn-reset-cam';
  resetBtn.textContent = '重設視角 (R)';
  resetBtn.addEventListener('click', () => onResetCamera());

  const capBtn = document.createElement('button');
  capBtn.className = 'hud-btn';
  capBtn.id = 'btn-capture';
  capBtn.textContent = '截圖 (P)';
  capBtn.addEventListener('click', () => onCapture());

  const pickBtn = document.createElement('button');
  pickBtn.className = 'hud-btn';
  pickBtn.id = 'btn-pick-building';
  pickBtn.textContent = '選取大樓';
  let pickingActive = false;
  pickBtn.addEventListener('click', () => {
    pickingActive = !pickingActive;
    pickBtn.classList.toggle('active', pickingActive);
    onTogglePickBuilding?.(pickingActive);
  });

  const skyBtn = document.createElement('button');
  skyBtn.className = 'hud-btn';
  skyBtn.id = 'btn-look-sky';
  skyBtn.textContent = '仰望天空';
  skyBtn.addEventListener('click', () => onLookAtSky?.());

  const touchBtn = document.createElement('button');
  touchBtn.className = 'hud-btn';
  touchBtn.id = 'btn-touch-mode';
  touchBtn.textContent = '觸控';
  touchBtn.title = '切換行動裝置／平板虛擬搖桿操作模式';
  touchBtn.classList.toggle('active', Boolean(state.input?.mobileMode));
  touchBtn.addEventListener('click', () => {
    state.input.mobileMode = !state.input.mobileMode;
    touchBtn.classList.toggle('active', Boolean(state.input.mobileMode));
  });

  const startMenuBtn = document.createElement('button');
  startMenuBtn.className = 'hud-btn';
  startMenuBtn.id = 'btn-open-start-menu';
  startMenuBtn.textContent = '開始選單';
  startMenuBtn.title = '開啟開始／繼續／重新開始選單';
  startMenuBtn.addEventListener('click', () => onOpenStartOverlay?.());

  toolbar.append(
    gridBtn,
    resetBtn,
    skyBtn,
    capBtn,
    pickBtn,
    touchBtn,
    startMenuBtn
  );
  const godVersionEl = document.createElement('div');
  godVersionEl.className = 'hud-god-version';
  godVersionEl.textContent = `${APP_VERSION.version}｜${APP_VERSION.summary}`;
  panelCard.append(toolbar, godVersionEl);

  // 視覺主題與 NPC 造型切換區（三種吉卜力風格 ＋ 繪本圓潤／經典積木 NPC）
  const themeSection = document.createElement('div');
  themeSection.className = 'hud-section';
  const themeOptionsHtml = WORLD_THEMES.map(
    (t) => `<option value="${t.id}">${t.name}${t.id === 'shinkai' ? '（預設）' : ''}</option>`
  ).join('');
  themeSection.innerHTML = `
    <div class="section-label">視覺主題與 NPC 造型</div>
    <div class="atm-controls">
      <select class="hud-select" id="select-world-theme" title="切換世界渲染風格">
        ${themeOptionsHtml}
      </select>
      <select class="hud-select" id="select-npc-style" title="切換 NPC 體型與造型">
        <option value="auto">NPC 跟隨主題</option>
        <option value="vrm">統一暖亮動漫（VRM＋長輩＋動物）</option>
        <option value="storybook">吉卜力繪本圓潤版</option>
        <option value="blocky">原版方塊積木</option>
      </select>
    </div>
    <label class="hud-theme-check">
      <input type="checkbox" id="chk-theme-postprocess" />
      <span>視覺後處理（柔光 Bloom／光束／濾鏡）</span>
    </label>
  `;
  panelCard.appendChild(themeSection);

  const themeSelect = themeSection.querySelector('#select-world-theme');
  const npcStyleSelect = themeSection.querySelector('#select-npc-style');
  const postProcessChk = themeSection.querySelector('#chk-theme-postprocess');

  const syncThemeControls = () => {
    themeSelect.value = getActiveThemeId();
    npcStyleSelect.value = getNpcStylePreference();
    postProcessChk.checked = isPostProcessEnabled();
  };
  syncThemeControls();

  themeSelect.addEventListener('change', (e) => setActiveTheme(e.target.value));
  npcStyleSelect.addEventListener('change', (e) => setNpcStylePreference(e.target.value));
  postProcessChk.addEventListener('change', (e) => setPostProcessEnabled(e.target.checked));
  subscribeWorldTheme(syncThemeControls);

  // 選取大樓資訊卡（點選畫面中的 OSM 建物時顯示）
  const pickerBox = document.createElement('div');
  pickerBox.className = 'hud-picker-box';
  pickerBox.id = 'hud-picker-box';
  pickerBox.style.display = 'none';
  panelCard.appendChild(pickerBox);

  // 台北即時氣象與日夜環境控制區
  const atmSection = document.createElement('div');
  atmSection.className = 'hud-section';
  atmSection.innerHTML = `
    <div class="atm-header">
      <span class="section-label">台北氣象與日夜</span>
      <button class="hud-btn" id="btn-refresh-weather">更新</button>
    </div>
    <div class="atm-status" id="hud-atm-status">載入台北即時氣象中...</div>
    <div class="atm-controls">
      <select class="hud-select" id="select-time-mode">
        <option value="live">即時時間</option>
        <option value="morning">早晨 (07:48)</option>
        <option value="noon">正午 (12:30)</option>
        <option value="sunset">黃昏 (17:30)</option>
        <option value="night">夜晚 (21:30)</option>
      </select>
      <select class="hud-select" id="select-weather-mode">
        <option value="live">即時氣象</option>
        <option value="clear">晴天</option>
        <option value="cloudy">多雲</option>
        <option value="rain">下雨</option>
      </select>
    </div>
  `;
  panelCard.appendChild(atmSection);

  const atmStatusEl = atmSection.querySelector('#hud-atm-status');
  const timeSelect = atmSection.querySelector('#select-time-mode');
  const weatherSelect = atmSection.querySelector('#select-weather-mode');
  const refreshWeatherBtn = atmSection.querySelector('#btn-refresh-weather');
  timeSelect.addEventListener('change', (e) => onSetTimeMode?.(e.target.value));
  weatherSelect.addEventListener('change', (e) => onSetWeatherMode?.(e.target.value));
  refreshWeatherBtn.addEventListener('click', async () => {
    refreshWeatherBtn.textContent = '更新中';
    try {
      await onRefreshWeather?.();
    } catch {
      // 連線失敗時由 gateway 自動退回預設氣象
    } finally {
      refreshWeatherBtn.textContent = '更新';
    }
  });

  // 主角模型選擇區
  const playerSection = document.createElement('div');
  playerSection.className = 'hud-section';
  const playerTitle = document.createElement('div');
  playerTitle.className = 'section-label';
  playerTitle.textContent = `主角模型 (${playerModels.length})`;

  const playerRow = document.createElement('div');
  playerRow.className = 'player-row';

  const modelSelect = document.createElement('select');
  modelSelect.className = 'hud-select';
  modelSelect.id = 'select-player-model';
  for (const m of playerModels) {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = m.name;
    modelSelect.appendChild(opt);
  }
  modelSelect.value = state.playerModelId;
  modelSelect.addEventListener('change', (e) => onSelectPlayerModel(e.target.value));
  subscribePlayerModel((nextId) => {
    if (nextId && modelSelect.value !== nextId) {
      modelSelect.value = nextId;
    }
  });

  const focusPlayerBtn = document.createElement('button');
  focusPlayerBtn.className = 'hud-btn';
  focusPlayerBtn.id = 'btn-focus-player';
  focusPlayerBtn.textContent = '主角特寫';
  focusPlayerBtn.addEventListener('click', () => onFocusPlayer());

  const playerNote = document.createElement('div');
  playerNote.className = 'atm-status';
  playerNote.textContent = '主角模型與世界主題完全獨立，可於任一風格自由混搭';

  playerRow.append(modelSelect, focusPlayerBtn);
  playerSection.append(playerTitle, playerRow, playerNote);
  panelCard.appendChild(playerSection);

  // 主要場景與台北街道快速傳送
  const mainScene = getMainScene();
  if (mainScene) {
    const sceneSection = document.createElement('div');
    sceneSection.className = 'hud-section';
    const sceneRow = document.createElement('div');
    sceneRow.className = 'object-title';
    sceneRow.innerHTML = `<span>${mainScene.name}</span>`;
    if (mainScene.cameraView) {
      const sceneCamBtn = document.createElement('button');
      sceneCamBtn.className = 'hud-btn';
      sceneCamBtn.id = 'btn-scene-view';
      sceneCamBtn.textContent = '全景視角';
      sceneCamBtn.addEventListener('click', () => {
        if (state.currentRoom !== 'world') onExitRoom();
        onCameraView(mainScene.cameraView.pos, mainScene.cameraView.target);
      });
      sceneRow.appendChild(sceneCamBtn);
    }
    sceneSection.appendChild(sceneRow);

    if (Array.isArray(mainScene.zoneQuickLocations) && mainScene.zoneQuickLocations.length > 0) {
      const zoneLabel = document.createElement('div');
      zoneLabel.className = 'atm-status';
      zoneLabel.id = 'hud-zone-mem';
      zoneLabel.textContent = '按需載入區塊（省記憶體）';
      sceneSection.appendChild(zoneLabel);

      const zoneGrid = document.createElement('div');
      zoneGrid.className = 'quick-locs';
      for (const zloc of mainScene.zoneQuickLocations) {
        const btn = document.createElement('button');
        btn.className = 'hud-btn';
        btn.dataset.zoneId = zloc.id;
        btn.textContent = zloc.name;
        btn.title = `前往${zloc.fullName}（按需載入，離開自動釋放記憶體）`;
        btn.addEventListener('click', () => onTeleportZone?.(zloc.id));
        zoneGrid.appendChild(btn);
      }
      sceneSection.appendChild(zoneGrid);
    }

    if (Array.isArray(mainScene.quickLocations) && mainScene.quickLocations.length > 0) {
      const quickGrid = document.createElement('div');
      quickGrid.className = 'quick-locs';
      for (const loc of mainScene.quickLocations) {
        const btn = document.createElement('button');
        btn.className = 'hud-btn';
        btn.dataset.quickLoc = loc.id;
        btn.textContent = loc.name;
        btn.addEventListener('click', () => onTeleport(loc.pos[0], loc.pos[1]));
        quickGrid.appendChild(btn);
      }
      const mrtBtn = document.createElement('button');
      mrtBtn.className = 'hud-btn hud-btn-mrt';
      mrtBtn.id = 'btn-open-mrt';
      mrtBtn.textContent = '台北捷運傳送';
      mrtBtn.addEventListener('click', () => onOpenMrtMenu?.());
      quickGrid.appendChild(mrtBtn);
      sceneSection.appendChild(quickGrid);
    }

    panelCard.appendChild(sceneSection);
  }

  // 場內物件清單（僅顯示位於目前圖資範圍內的物件）
  const visibleObjects = registeredObjects.filter((o) => o.inMapBounds !== false);
  const header = document.createElement('div');
  header.className = 'panel-header';
  header.innerHTML = `<span>場內物件 (${visibleObjects.length})</span>`;

  let collapsed = Boolean(state.input?.mobileMode);
  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'hud-btn';
  toggleBtn.textContent = collapsed ? '展開' : '收合';
  header.appendChild(toggleBtn);
  panelCard.appendChild(header);

  const list = document.createElement('div');
  list.className = 'object-list';
  list.style.display = collapsed ? 'none' : 'flex';

  for (const obj of visibleObjects) {
    const item = document.createElement('div');
    item.className = 'object-item';

    const catLabel = CATEGORY_LABELS[obj.category] || '物件';
    const posText = obj.position ? `(${obj.position[0]}, ${obj.position[1]})` : '';
    const interactiveBadge = obj.interactive ? '<span class="mini-badge interactive">可互動</span>' : '';
    const enterBadge = obj.interior ? '<span class="mini-badge enterable">可進入</span>' : '';
    const stairBadge =
      (obj.interior?.floors || 1) >= 2
        ? `<span class="mini-badge">${obj.interior.floors}F室內</span>`
        : '';
    const roofBadge = obj.interior?.hasRooftop ? '<span class="mini-badge">含頂樓</span>' : '';
    const questGateBadge =
      (Array.isArray(obj.appearAfterQuests) && obj.appearAfterQuests.length > 0) ||
      (Array.isArray(obj.appearOnQuestActive) && obj.appearOnQuestActive.length > 0)
        ? '<span class="mini-badge">任務解鎖</span>'
        : '';

    const title = document.createElement('div');
    title.className = 'object-title';
    title.innerHTML = `
      <span>${obj.name}</span>
      <span class="object-badges">
        <span class="mini-badge">${catLabel}</span>
        ${interactiveBadge}${enterBadge}${stairBadge}${roofBadge}${questGateBadge}
        <span class="object-pos">${posText}</span>
      </span>
    `;

    const actions = document.createElement('div');
    actions.className = 'object-actions';

    if (obj.position) {
      const tpBtn = document.createElement('button');
      tpBtn.className = 'hud-btn';
      tpBtn.dataset.teleportId = obj.id;
      tpBtn.textContent = '傳送前往';
      tpBtn.addEventListener('click', () => {
        const dest = obj.interior?.entrance?.pos || [obj.position[0], obj.position[1] + 5];
        onTeleport(dest[0], dest[1]);
      });
      actions.appendChild(tpBtn);
    }

    if (obj.cameraView) {
      const camBtn = document.createElement('button');
      camBtn.className = 'hud-btn';
      camBtn.textContent = '對照視角';
      camBtn.dataset.objectId = obj.id;
      camBtn.addEventListener('click', () => {
        if (state.currentRoom !== 'world') onExitRoom();
        onCameraView(obj.cameraView.pos, obj.cameraView.target);
      });
      actions.appendChild(camBtn);
    }

    item.append(title, actions);
    list.appendChild(item);
  }

  toggleBtn.addEventListener('click', () => {
    collapsed = !collapsed;
    list.style.display = collapsed ? 'none' : 'flex';
    toggleBtn.textContent = collapsed ? '展開' : '收合';
  });

  panelCard.appendChild(list);
  hud.appendChild(panelCard);

  // 互動按鈕提示（靠近可互動物件時出現）
  const interactBtn = document.createElement('button');
  interactBtn.className = 'hud-interact-prompt';
  interactBtn.id = 'hud-interact-prompt';
  interactBtn.type = 'button';
  interactBtn.tabIndex = -1;
  interactBtn.addEventListener('click', () => onTriggerInteraction());
  hud.appendChild(interactBtn);

  // 進出室內轉場黑幕提示
  const transitionCurtain = document.createElement('div');
  transitionCurtain.className = 'hud-transition';
  transitionCurtain.id = 'hud-transition';
  hud.appendChild(transitionCurtain);

  // 對話與選項分離式彈窗（上方為 NPC 說話卡片，下方若有選項則獨立顯示選項卡片）
  const dialogBox = document.createElement('div');
  dialogBox.className = 'hud-dialog-dock';
  dialogBox.id = 'hud-dialog';
  dialogBox.innerHTML = `
    <div class="hud-dialog-speech">
      <div class="hud-dialog-speaker"><span class="speaker-dot">💬</span><span id="hud-dialog-title"></span></div>
      <div class="hud-dialog-text" id="hud-dialog-text"></div>
      <div class="hud-dialog-footer">
        <button class="hud-btn active" id="hud-dialog-open-url" style="display:none">在新分頁開啟網址</button>
        <button class="hud-btn" id="hud-dialog-close">關閉 (E / Esc)</button>
      </div>
    </div>
    <div class="hud-dialog-choices-card" id="hud-dialog-choices-card" style="display:none">
      <div class="hud-choices-header">請選擇回應（按 1~9 或點擊）</div>
      <div class="hud-dialog-choices" id="hud-dialog-choices"></div>
    </div>
  `;
  hud.appendChild(dialogBox);
  document.getElementById('hud-dialog-close').addEventListener('click', () => onCloseDialog());
  const openUrlBtn = document.getElementById('hud-dialog-open-url');
  openUrlBtn.addEventListener('click', () => {
    const url = state.dialog?.urls?.[0];
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  });

  // 底部操作提示條與行動裝置虛擬搖桿面板
  const pill = document.createElement('div');
  pill.className = 'hud-card hud-bottom-pill';
  pill.textContent = '↑↓←→ / WASD 移動 ・ Shift 加速 ・ 空白鍵跳躍 ・ E 互動/進門 ・ 1~9 選選項 ・ 拖曳轉鏡頭';
  hud.appendChild(pill);

  const touchControls = createTouchControls(hud, {
    onInteract: onTriggerInteraction,
    onCloseDialog,
  });

  const questPanel = createQuestPanel(hud, { onOpenVictory });
  setQuestToastHandler((msg, kind) => questPanel.showToast(msg, kind));

  // 行動裝置全螢幕切換浮動按鈕（非獨立 PWA 且遊戲開始後顯示）
  const mobileFsBtn = document.createElement('button');
  mobileFsBtn.type = 'button';
  mobileFsBtn.tabIndex = -1;
  mobileFsBtn.className = 'hud-btn hud-mobile-fs-btn';
  mobileFsBtn.id = 'btn-mobile-fullscreen';
  mobileFsBtn.style.display = 'none';
  mobileFsBtn.textContent = '⛶ 全螢幕';
  mobileFsBtn.addEventListener('click', async () => {
    const res = await toggleAppFullscreen();
    if (!res.supported && !res.active) {
      questPanel.showToast('iOS 請點底部「分享」➔「加入主畫面」即可全螢幕無工具列遊玩', 'info');
    }
  });
  hud.appendChild(mobileFsBtn);

  const zoneEl = document.getElementById('hud-zone');
  const coordsEl = document.getElementById('hud-coords');
  const gpsEl = document.getElementById('hud-gps');
  const yawEl = document.getElementById('hud-yaw');
  let lastGpsValue = '25.039563, 121.535034';
  let lastGpsText = '';
  let gpsCopiedUntil = 0;
  gpsEl?.addEventListener('click', async () => {
    try {
      await navigator.clipboard?.writeText(lastGpsValue);
      gpsCopiedUntil = performance.now() + 1400;
    } catch {
      // 忽略剪貼簿權限失敗
    }
  });
  const dialogTitleEl = document.getElementById('hud-dialog-title');
  const dialogTextEl = document.getElementById('hud-dialog-text');
  const dialogChoicesCard = document.getElementById('hud-dialog-choices-card');
  const dialogChoicesEl = document.getElementById('hud-dialog-choices');
  let transTimer = 0;
  let lastDialogRef = null;
  let lastBoundaryToastAt = 0;

  function renderDialogChoices(choices) {
    dialogChoicesEl.innerHTML = '';
    const hasChoices = Array.isArray(choices) && choices.length > 0;
    if (dialogChoicesCard) {
      dialogChoicesCard.style.display = hasChoices ? 'flex' : 'none';
    }
    if (!hasChoices) {
      dialogChoicesEl.style.display = 'none';
      return;
    }
    dialogChoicesEl.style.display = 'flex';
    choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.className = 'hud-choice-btn';
      btn.dataset.choiceIndex = String(idx);

      const numSpan = document.createElement('span');
      numSpan.className = 'choice-index';
      numSpan.textContent = idx < 9 ? `${idx + 1}` : '•';
      btn.appendChild(numSpan);

      if (choice.badge) {
        const badge = document.createElement('span');
        badge.className = 'choice-badge';
        badge.textContent = choice.badge;
        if (choice.badgeColor) badge.style.background = choice.badgeColor;
        btn.appendChild(badge);
      }

      const body = document.createElement('span');
      body.className = 'choice-body';
      const main = document.createElement('span');
      main.className = 'choice-label';
      main.textContent = choice.label || `選項 ${idx + 1}`;
      body.appendChild(main);
      if (choice.sub) {
        const sub = document.createElement('span');
        sub.className = 'choice-sub';
        sub.textContent = choice.sub;
        body.appendChild(sub);
      }
      btn.appendChild(body);

      const arrow = document.createElement('span');
      arrow.className = 'choice-arrow';
      arrow.textContent = '▸';
      btn.appendChild(arrow);

      btn.addEventListener('click', () => onSelectChoice?.(idx));
      dialogChoicesEl.appendChild(btn);
    });
  }

  function renderDialogText(container, text) {
    container.textContent = '';
    const lines = String(text || '').split(/\r?\n/);
    const urlPattern = /(https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+)/gi;
    const trailingPunct = /[.,!?;:)]+$/;

    lines.forEach((line, lineIdx) => {
      if (lineIdx > 0) container.appendChild(document.createElement('br'));
      let cursor = 0;
      for (const m of line.matchAll(urlPattern)) {
        const idx = m.index ?? 0;
        if (idx > cursor) {
          container.appendChild(document.createTextNode(line.slice(cursor, idx)));
        }
        const rawUrl = m[0];
        const cleanUrl = rawUrl.replace(trailingPunct, '');
        const suffix = rawUrl.slice(cleanUrl.length);
        if (/^https?:\/\//i.test(cleanUrl)) {
          const a = document.createElement('a');
          a.className = 'hud-link';
          a.href = cleanUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.textContent = cleanUrl;
          container.appendChild(a);
          if (suffix) container.appendChild(document.createTextNode(suffix));
        } else {
          container.appendChild(document.createTextNode(rawUrl));
        }
        cursor = idx + rawUrl.length;
      }
      if (cursor < line.length) {
        container.appendChild(document.createTextNode(line.slice(cursor)));
      }
    });
  }

  return {
    showTransition(label) {
      clearTimeout(transTimer);
      transitionCurtain.textContent = label;
      transitionCurtain.classList.add('active');
      transTimer = setTimeout(() => {
        transitionCurtain.classList.remove('active');
      }, 650);
    },
    showPickedBuilding(info, fallbackCoords = null) {
      if (!info) {
        pickerBox.style.display = 'block';
        const coordHint = fallbackCoords
          ? `（點擊位置: ${fallbackCoords.x}, ${fallbackCoords.z} 無 OSM 建物）`
          : '';
        pickerBox.innerHTML = `<div class="picker-hint">請點擊畫面上的灰色建築物以讀取 OSM 編號${coordHint}</div>`;
        return;
      }
      const randomId = generateRandomModelId('bldg');
      const gps = projectWorldToLatLon(info.cx, info.cz);
      const latlon = [Number(gps.lat.toFixed(6)), Number(gps.lon.toFixed(6))];
      const estFloors = Math.max(1, Number(info.levels) || Math.round((info.h || 9.3) / 3.1) || 3);
      const objCategory = info.category === 'landmark' || info.category === 'prop' ? info.category : 'building';
      const snippet = JSON.stringify(
        {
          id: randomId,
          name: info.name,
          category: objCategory,
          location: {
            osmId: info.id,
            snapOsm: true,
            address: info.address || null,
            coords: [info.cx, info.cz],
            latlon,
          },
          appearance: {
            facing: 's',
            color: '#ece6d8',
          },
          interaction: {
            enabled: true,
            label: `查看${info.name}`,
            text: `${info.name}（OSM #${info.id}）`,
          },
          interior: {
            enterable: true,
            floors: estFloors,
            hasStairs: false,
            hasRooftop: true,
            notes: `歡迎來到「${info.name}」室內空間，於大樓入口選單進入指定樓層！`,
            floorConfigs: {
              '1F': { type: 'shop', label: '一樓空間' },
            },
            props: [],
          },
          notes: info.address ? `地址：${info.address}` : '',
        },
        null,
        2
      );
      const extraMeta = [
        info.category && info.category !== 'building' ? info.category : '',
        info.address || '',
      ]
        .filter(Boolean)
        .join('｜');
      pickerBox.style.display = 'block';
      pickerBox.innerHTML = `
        <div class="picker-title">${info.name}（#${info.id}）</div>
        <div class="picker-meta">ID: <code>${randomId}</code>｜GPS: ${latlon[0]}, ${latlon[1]}<br>中心: (${info.cx}, ${info.cz})｜${info.w}×${info.d}m（${estFloors}F）${extraMeta ? `<br>${extraMeta}` : ''}</div>
        <button class="hud-btn" id="btn-copy-osm">複製 info.json 設定</button>
      `;
      document.getElementById('btn-copy-osm').addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(snippet);
          document.getElementById('btn-copy-osm').textContent = '已複製！';
        } catch {
          document.getElementById('btn-copy-osm').textContent = `OSM編號: ${info.id}`;
        }
      });
    },
    hidePickedBuilding() {
      pickerBox.style.display = 'none';
    },
    update() {
      const p = state.player;
      const inRoom = state.currentRoom !== 'world';
      const godMode = isGodModeUri();
      state.isGodMode = godMode;
      panelCard.style.display = godMode ? '' : 'none';
      panelCard.inert = !godMode;
      if (typeof document !== 'undefined') {
        document.body.classList.toggle('god-mode', godMode);
      }

      zoneEl.textContent = state.currentZone;
      coordsEl.textContent = `X: ${p.x.toFixed(1)}   Y: ${p.y.toFixed(1)}   Z: ${p.z.toFixed(1)}`;
      if (gpsEl) {
        gpsEl.style.display = godMode ? '' : 'none';
        if (godMode) {
          const room = inRoom ? getRoom(state.currentRoom) : null;
          const worldX = inRoom ? (room?.object?.position?.[0] ?? room?.def?.returnTo?.x ?? p.x) : p.x;
          const worldZ = inRoom ? (room?.object?.position?.[1] ?? room?.def?.returnTo?.z ?? p.z) : p.z;
          const { lat, lon } = projectWorldToLatLon(worldX, worldZ);
          const gpsVal = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
          lastGpsValue = gpsVal;
          const gpsText =
            performance.now() < gpsCopiedUntil
              ? `已複製 GPS: ${gpsVal}`
              : `${inRoom ? 'GPS(建物)' : 'GPS'}: ${gpsVal}`;
          if (gpsText !== lastGpsText) {
            lastGpsText = gpsText;
            gpsEl.textContent = gpsText;
          }
        }
      }
      const deg = Math.round(((p.yaw * 180) / Math.PI + 360) % 360);
      yawEl.textContent = `面向: ${deg}°${state.camera.override ? '（固定視角中）' : ''}`;
      gridBtn.classList.toggle('active', state.showGrid);
      roomActionsEl.style.display = inRoom ? 'flex' : 'none';
      const allowEditor = inRoom && godMode;
      toggleEditorBtn.style.display = allowEditor ? '' : 'none';
      if (allowEditor) {
        editorCountEl.textContent = `(${getRoomPlacedPropsCount(state.currentRoom)})`;
      } else {
        editorOpen = false;
        toggleEditorBtn.classList.remove('active');
        editorBox.style.display = 'none';
        editorBox.inert = true;
      }
      pickBtn.style.display = inRoom ? 'none' : 'inline-block';
      if (inRoom) pickerBox.style.display = 'none';
      if (miniMapCard) {
        miniMapCard.style.display = inRoom ? 'none' : 'flex';
      }
      if (modelSelect.value !== state.playerModelId) {
        modelSelect.value = state.playerModelId;
      }

      pill.style.display = state.celebrating || !state.gameStarted ? 'none' : '';

      if (state.dialog) {
        if (state.dialog !== lastDialogRef) {
          lastDialogRef = state.dialog;
          dialogTitleEl.textContent = state.dialog.title;
          renderDialogText(dialogTextEl, state.dialog.text);
          renderDialogChoices(state.dialog.choices);
          const hasUrls = Array.isArray(state.dialog.urls) && state.dialog.urls.length > 0;
          openUrlBtn.style.display = hasUrls ? 'inline-block' : 'none';
        }
        dialogBox.style.display = 'flex';
        interactBtn.style.display = 'none';
      } else {
        lastDialogRef = null;
        dialogBox.style.display = 'none';
        if (!state.celebrating && state.activeInteraction) {
          interactBtn.textContent = `[E] ${state.activeInteraction.label}`;
          interactBtn.style.display = 'block';
        } else {
          interactBtn.style.display = 'none';
        }
      }

      questPanel.update();

      const showMobileFs = Boolean(
        state.gameStarted && state.input?.mobileMode && !isStandalonePwa() && !usesPseudoFullscreen()
      );
      mobileFsBtn.style.display = showMobileFs ? 'inline-flex' : 'none';
      if (showMobileFs) {
        const fsActive = isFullscreenActive();
        mobileFsBtn.textContent = fsActive ? '✕ 離開全螢幕' : '⛶ 全螢幕';
        mobileFsBtn.classList.toggle('active', fsActive);
      }

      if (!inRoom) {
        miniMap.update();
        if (state.boundaryHitAt) {
          const nowMs = performance.now();
          if (nowMs - state.boundaryHitAt < 450 && nowMs - lastBoundaryToastAt > 3500) {
            lastBoundaryToastAt = nowMs;
            questPanel.showToast('前方為尚未開放／未建模區域', 'info');
          }
        }
        if (godMode) {
          if (onGetAtmosphereStatus) {
            const st = onGetAtmosphereStatus();
            const srcTag = st.source === 'open-meteo' ? '即時' : st.source === 'manual' ? '手動' : '預設';
            atmStatusEl.textContent = `臺北 ${st.timeText}｜${st.phaseLabel}・${st.weatherLabel} ${st.temperatureC}°C（${srcTag}）`;
          }
          const zoneMemEl = panelCard.querySelector('#hud-zone-mem');
          if (zoneMemEl && onGetLoadedZoneIds) {
            const ids = onGetLoadedZoneIds();
            zoneMemEl.textContent = `動態記憶體載入：${ids.length} 區（${ids.join(', ') || '無'}）`;
          }
        }
      }
      if (godMode) {
        atmSection.style.display = inRoom ? 'none' : 'flex';
        touchBtn.classList.toggle('active', Boolean(state.input?.mobileMode));
      }
      touchControls.update();
    },
  };
}
