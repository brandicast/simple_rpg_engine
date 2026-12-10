/**
 * 物件互動系統：支援室外／室內互動、靠近 NPC 自動觸發選項、多樓層選單、跨場景傳送與手動開啟網址
 */
import { state } from '../core/state.js';
import { blurActiveElement } from '../core/input.js';
import {
  enterRoom,
  exitRoom,
  getRoom,
  getRoomFloors,
  getRoomInteractions,
} from '../core/rooms.js';
import { getMainScene, registeredObjects } from '../world/registry.js';
import {
  acceptQuest,
  completeQuest,
  progressQuestObjective,
  reportQuestEvent,
} from './quests.js';
import { filterUnlockedTransitChoices } from './transit-locks.js';

const URL_REGEX = /https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+/gi;
const TRAILING_PUNCT = /[.,!?;:)]+$/;

const systemActions = {
  teleport: null,
  showTransition: null,
  openVictory: null,
};

const suppressedAutoNpcIds = new Set();

export function registerSystemActions({ teleport, showTransition, openVictory } = {}) {
  if (typeof teleport === 'function') systemActions.teleport = teleport;
  if (typeof showTransition === 'function') systemActions.showTransition = showTransition;
  if (typeof openVictory === 'function') systemActions.openVictory = openVictory;
}

export function extractUrls(text) {
  const matches = String(text || '').match(URL_REGEX);
  if (!matches) return [];
  const clean = [];
  for (const raw of matches) {
    const url = raw.replace(TRAILING_PUNCT, '');
    if (url && /^https?:\/\//i.test(url) && !clean.includes(url)) {
      clean.push(url);
    }
  }
  return clean;
}

function buildHelpers(object = null) {
  const openWithSource = (opts = {}) =>
    openDialog({
      ...opts,
      sourceObjectId: opts?.sourceObjectId ?? object?.id ?? null,
    });
  return {
    object,
    state,
    openDialog: openWithSource,
    updateDialog: openWithSource,
    closeDialog,
    enterRoom,
    exitRoom,
    teleport: (x, z, opts) => systemActions.teleport?.(x, z, opts),
    showTransition: (label) => systemActions.showTransition?.(label),
    openVictory: () => systemActions.openVictory?.(),
    quests: {
      acceptQuest,
      completeQuest,
      progressQuestObjective,
      reportQuestEvent,
    },
  };
}

export function openDialog({
  title,
  text = '',
  choices = [],
  objectName = '',
  autoOpenUrl = false,
  sourceObjectId = null,
  dialogNodeId = null,
  emptyTransitText = '',
  bypassTransitLocks = false,
}) {
  const {
    choices: filteredChoices,
    hiddenCount,
    hadTransitChoices,
  } = filterUnlockedTransitChoices(choices, {
    bypassLocks: Boolean(bypassTransitLocks),
  });
  let body = String(text || '');
  if (hadTransitChoices && hiddenCount > 0 && filteredChoices.length === 0) {
    const fallbackNotice = String(emptyTransitText || '').trim();
    body = fallbackNotice || `${body}\n\n（目前尚無已開放可前往的交通目的地，請先完成相關前置任務。）`;
  }
  const urls = extractUrls(body);
  const prevDialog = state.dialog;
  const resolvedSourceId = sourceObjectId ?? prevDialog?.sourceObjectId ?? null;
  const sameSession = Boolean(
    prevDialog && resolvedSourceId && prevDialog.sourceObjectId === resolvedSourceId
  );
  const visitedNodes =
    sameSession && Array.isArray(prevDialog.visitedNodes) ? [...prevDialog.visitedNodes] : [];
  if (typeof dialogNodeId === 'string' && dialogNodeId.trim() && !visitedNodes.includes(dialogNodeId)) {
    visitedNodes.push(dialogNodeId);
  }
  const currentNodeId =
    (typeof dialogNodeId === 'string' && dialogNodeId.trim()) ||
    (sameSession ? prevDialog.currentNodeId || null : null);

  state.dialog = {
    title: title || objectName || '互動訊息',
    text: body,
    urls,
    choices: filteredChoices,
    sourceObjectId: resolvedSourceId,
    visitedNodes,
    currentNodeId,
  };

  // 預設不自動開啟外部連結，等使用者看完後自行點擊開啟
  if (
    autoOpenUrl === true &&
    urls.length > 0 &&
    typeof window !== 'undefined' &&
    typeof window.open === 'function'
  ) {
    try {
      window.open(urls[0], '_blank', 'noopener,noreferrer');
    } catch {
      // 若瀏覽器阻擋自動彈窗，對話框內仍保留可點擊連結與開啟按鈕
    }
  }
}

export function closeDialog() {
  const finishedSourceId = state.dialog?.sourceObjectId || null;
  const visitedNodes = Array.isArray(state.dialog?.visitedNodes)
    ? [...state.dialog.visitedNodes]
    : [];
  const lastNodeId =
    state.dialog?.currentNodeId || visitedNodes[visitedNodes.length - 1] || null;
  if (finishedSourceId) {
    suppressedAutoNpcIds.add(finishedSourceId);
  }
  state.dialog = null;
  blurActiveElement();
  if (finishedSourceId) {
    reportQuestEvent('finish_talk_npc', {
      npcId: finishedSourceId,
      visitedNodes,
      lastNodeId,
    });
  }
}

export function selectDialogChoice(index) {
  const choices = state.dialog?.choices;
  if (!Array.isArray(choices) || index < 0 || index >= choices.length) {
    return false;
  }
  const choice = choices[index];
  if (typeof choice?.onSelect === 'function') {
    choice.onSelect(buildHelpers(state.activeInteraction?.object || null));
    return true;
  }
  return false;
}

const FLOOR_TYPE_BADGES = {
  shop: { text: '店面', color: '#d8433f' },
  cafe: { text: '店面', color: '#d8433f' },
  rooftop: { text: '頂樓', color: '#2f6f4f' },
  living: { text: '住家', color: '#1f3c8f' },
  office: { text: '辦公', color: '#1f3c8f' },
  study: { text: '書房', color: '#1f3c8f' },
  custom: { text: '精雕', color: '#c69b3c' },
  default: { text: '標準', color: '#5c7686' },
};

export function openFloorSelectorDialog(interiorId) {
  if (state.currentRoom !== 'world') return false;
  const room = getRoom(interiorId);
  if (!room) return false;
  const floors = getRoomFloors(room);

  if (floors.length <= 1) {
    return enterRoom(interiorId, { targetFloor: 1 });
  }

  const choices = floors.map((f) => {
    const badgeInfo = FLOOR_TYPE_BADGES[f.type] || FLOOR_TYPE_BADGES.default;
    const photoNote = f.isCustom ? '已精雕客製' : f.hasPhotos ? '已附圖資' : '';
    return {
      label: `${f.label}｜${f.name}`,
      ...(photoNote ? { sub: photoNote } : {}),
      badge: badgeInfo.text,
      badgeColor: badgeInfo.color,
      onSelect: () => {
        closeDialog();
        const target = f.key === 'RF' ? 'RF' : Number(f.key);
        enterRoom(interiorId, { targetFloor: target });
      },
    };
  });

  openDialog({
    title: `${room.def.name}｜選擇要進入的樓層`,
    text: `本建築共有 ${floors.length} 個樓層空間（各層獨立進出，可從每層出口直接回到大樓門口），請選擇直達樓層（可使用數字鍵 1～${Math.min(9, choices.length)}）：`,
    choices,
    autoOpenUrl: false,
  });
  return true;
}

function considerInteraction(best, obj, item, px, pz) {
  const pos = item.position || obj?.position;
  if (!pos) return best;
  const radius = item.radius ?? 3.2;
  const dist = Math.hypot(px - pos[0], pz - pos[1]);
  if (dist <= radius && (!best || dist < best.dist)) {
    const label = typeof item.label === 'function' ? item.label(obj) : item.label;
    return {
      object: obj,
      interaction: item,
      dist,
      label: label || `與 ${obj?.name || '物件'} 互動`,
    };
  }
  return best;
}

export function suppressAutoNpcNear(x, z, extraRadius = 1.0) {
  for (const obj of registeredObjects) {
    if (obj.category !== 'npc' || obj.inMapBounds === false || obj._hiddenByQuest) continue;
    if (obj.relocatedRoomId && obj.relocatedRoomId !== 'world') continue;
    const item = obj.interactions?.[0];
    const pos = item?.position || obj.position;
    if (!pos) continue;
    const approachR = item?.approachRadius ?? item?.radius ?? 3.2;
    if (Math.hypot(x - pos[0], z - pos[1]) <= approachR + extraRadius) {
      suppressedAutoNpcIds.add(obj.id);
    }
  }
}

export function updateInteractions() {
  if (!state.gameStarted || state.celebrating) {
    state.activeInteraction = null;
    return;
  }
  const px = state.player.x;
  const pz = state.player.z;

  // 若已遠離先前互動過的 NPC，解除自動開啟抑制
  if (state.currentRoom === 'world') {
    for (const obj of registeredObjects) {
      if (obj.category !== 'npc' || obj.inMapBounds === false || obj._hiddenByQuest) continue;
      if (obj.relocatedRoomId && obj.relocatedRoomId !== 'world') continue;
      const item = obj.interactions?.[0];
      const pos = item?.position || obj.position;
      if (!pos) continue;
      const approachR = item?.approachRadius ?? item?.radius ?? 3.2;
      const dist = Math.hypot(px - pos[0], pz - pos[1]);
      if (dist > approachR + 1.4) {
        suppressedAutoNpcIds.delete(obj.id);
      }
    }
  }

  if (state.dialog) {
    state.activeInteraction = null;
    return;
  }

  let best = null;

  if (state.currentRoom === 'world') {
    // 靠近 NPC 時自動打開對話選項
    for (const obj of registeredObjects) {
      if (obj.category !== 'npc' || obj.inMapBounds === false || obj._hiddenByQuest || obj.interactive === false) continue;
      if (obj.relocatedRoomId && obj.relocatedRoomId !== 'world') continue;
      const item = obj.interactions?.[0];
      if (!item || typeof item.onInteract !== 'function') continue;
      const pos = item.position || obj.position;
      if (!pos) continue;
      const approachR = item.approachRadius ?? item.radius ?? 3.2;
      const dist = Math.hypot(px - pos[0], pz - pos[1]);
      if (dist <= approachR && !suppressedAutoNpcIds.has(obj.id)) {
        suppressedAutoNpcIds.add(obj.id);
        state.activeInteraction = null;
        reportQuestEvent('talk_npc', { npcId: obj.id });
        reportQuestEvent('interact', { targetId: obj.id, category: 'npc' });
        item.onInteract(buildHelpers(obj));
        return;
      }
    }

    for (const obj of registeredObjects) {
      if (obj.inMapBounds === false || obj._hiddenByQuest) continue;
      if (obj.relocatedRoomId && obj.relocatedRoomId !== 'world') continue;
      if (obj.interior?.entrance?.pos) {
        best = considerInteraction(
          best,
          obj,
          {
            id: `enter-${obj.interior.id}`,
            label: obj.interior.entrance.label || `進入 ${obj.name}`,
            position: obj.interior.entrance.pos,
            radius: obj.interior.entrance.radius ?? 2.4,
            onInteract: () => openFloorSelectorDialog(obj.interior.id),
          },
          px,
          pz
        );
      }

      if (obj.interactive === false || !Array.isArray(obj.interactions)) continue;
      for (const item of obj.interactions) {
        best = considerInteraction(best, obj, item, px, pz);
      }
    }

    const zoneStores = getMainScene()?.getLoadedZoneInteractions?.() || [];
    for (const store of zoneStores) {
      best = considerInteraction(
        best,
        { id: store.id, name: store.name },
        {
          id: store.id,
          label: `逛逛 ${store.name}`,
          position: store.position,
          radius: store.radius ?? 3.6,
          onInteract: ({ openDialog }) => {
            openDialog({
              title: `${store.name}（24H 營業中）`,
              text: `${store.brandLabel}｜${store.tagLine}\n\n已依 OpenStreetMap 實景位置自動建置賽璐珞超商門市。\n隨時都能進門買杯現煮咖啡、御飯糰與使用提款機！`,
              autoOpenUrl: false,
            });
          },
        },
        px,
        pz
      );
    }
  } else {
    for (const { object, interaction } of getRoomInteractions(state.currentRoom)) {
      best = considerInteraction(best, object, interaction, px, pz);
    }
  }

  state.activeInteraction = best;
}

export function triggerInteraction() {
  if (!state.gameStarted) return false;
  if (state.dialog) {
    closeDialog();
    return true;
  }
  const active = state.activeInteraction;
  if (!active || typeof active.interaction?.onInteract !== 'function') {
    return false;
  }
  if (active.object?.category === 'npc') {
    suppressedAutoNpcIds.add(active.object.id);
    reportQuestEvent('talk_npc', { npcId: active.object.id });
  }
  reportQuestEvent('interact', {
    targetId: active.object?.id || active.interaction?.id,
    category: active.object?.category || 'world',
  });
  active.interaction.onInteract(buildHelpers(active.object));
  return true;
}
