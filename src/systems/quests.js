/**
 * 任務系統執行引擎：處理任務解鎖、接取、目標進度追蹤、完成判定與 localStorage 持久化
 */
import { getSaveNamespace } from '../core/game-config.js';
import { isTaiwanLatLonPair, projectLatLonToWorld } from '../world/npc-appearance-parser.js';
import { discoverQuests, registeredQuests } from '../world/quests/index.js';

const QUEST_STORAGE_KEY = `${getSaveNamespace()}.quests.v1`;

const listeners = new Set();
let toastHandler = null;
let statuses = {}; // questId -> { status: 'active'|'completed', acceptedAt, completedAt, progress: { [objId]: number } }

function safeGetStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // 忽略儲存存取異常
  }
  return null;
}

function ensureQuestsLoaded() {
  if (registeredQuests.length === 0) {
    discoverQuests();
  }
  for (const def of registeredQuests) {
    const entry = statuses[def.id];
    if (!entry || entry.status !== 'active') continue;
    entry.progress = entry.progress || {};
    for (const obj of def.objectives || []) {
      if (entry.progress[obj.id] === undefined) {
        entry.progress[obj.id] = 0;
      }
    }
  }
}

function saveState() {
  const storage = safeGetStorage();
  if (!storage) return;
  try {
    storage.setItem(QUEST_STORAGE_KEY, JSON.stringify({ version: 1, statuses }));
  } catch {
    // 忽略容量限制異常
  }
}

function loadState() {
  const storage = safeGetStorage();
  if (!storage) return {};
  try {
    const raw = storage.getItem(QUEST_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.statuses !== 'object' || parsed.statuses === null) return {};
    return parsed.statuses;
  } catch {
    return {};
  }
}

function emitToast(message, kind = 'info') {
  if (typeof toastHandler === 'function') {
    toastHandler(message, kind);
  }
}

function notify() {
  const snapshot = getQuestSnapshot();
  for (const fn of listeners) {
    try {
      fn(snapshot);
    } catch (err) {
      console.error('[quests] 訂閱更新失敗：', err);
    }
  }
}

function getQuestDef(questId) {
  return registeredQuests.find((q) => q.id === questId) || null;
}

function arePrerequisitesMet(def) {
  const prereqs = Array.isArray(def.prerequisites) ? def.prerequisites : [];
  return prereqs.every((reqId) => statuses[reqId]?.status === 'completed');
}

function getObjectiveTarget(obj) {
  const n = Number(obj?.targetCount);
  return Number.isFinite(n) && n >= 1 ? Math.round(n) : 1;
}

function isObjectiveDone(entry, obj) {
  const count = Number(entry?.progress?.[obj.id]) || 0;
  return count >= getObjectiveTarget(obj);
}

function syncAutoAcceptQuests() {
  let changed = false;
  for (const def of registeredQuests) {
    if (statuses[def.id]) continue;
    if (!arePrerequisitesMet(def)) continue;
    if (def.autoAccept) {
      const progress = {};
      for (const obj of def.objectives || []) {
        progress[obj.id] = 0;
      }
      statuses[def.id] = {
        status: 'active',
        acceptedAt: new Date().toISOString(),
        completedAt: null,
        progress,
      };
      changed = true;
    }
  }
  return changed;
}

export function setQuestToastHandler(fn) {
  toastHandler = typeof fn === 'function' ? fn : null;
}

export function emitQuestToast(message, kind = 'info') {
  emitToast(message, kind);
}

export function subscribeQuests(fn) {
  if (typeof fn !== 'function') return () => {};
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function initQuests({ reset = false } = {}) {
  if (reset) {
    statuses = {};
  } else {
    statuses = loadState();
  }
  ensureQuestsLoaded();
  const changed = syncAutoAcceptQuests();
  if (changed || reset) {
    saveState();
  }
  notify();
  return getQuestSnapshot();
}

export function resetQuests() {
  const storage = safeGetStorage();
  if (storage) {
    try {
      storage.removeItem(QUEST_STORAGE_KEY);
    } catch {
      // 忽略清理異常
    }
  }
  return initQuests({ reset: true });
}

export function acceptQuest(questId, { silent = false } = {}) {
  const def = getQuestDef(questId);
  if (!def) return false;
  const existing = statuses[questId];
  if (existing?.status === 'active' || existing?.status === 'completed') return false;
  if (!arePrerequisitesMet(def)) return false;

  const progress = {};
  for (const obj of def.objectives || []) {
    progress[obj.id] = 0;
  }
  statuses[questId] = {
    status: 'active',
    acceptedAt: new Date().toISOString(),
    completedAt: null,
    progress,
  };
  saveState();
  if (!silent) {
    emitToast(`已接取任務｜${def.title}`, 'accept');
  }
  notify();
  return true;
}

export function acceptQuestsByGiverNpc(npcId, { silent = false, visitedNodes = [] } = {}) {
  if (!npcId) return [];
  ensureQuestsLoaded();
  const accepted = [];
  const now = new Date().toISOString();
  const visitedList = Array.isArray(visitedNodes) ? visitedNodes : [];

  for (const def of registeredQuests) {
    if (statuses[def.id]) continue;
    if (def.autoAccept) continue;
    if (def.giverNpcId !== npcId) continue;
    const reqNode = String(def.giverDialogNode || '').trim();
    if (reqNode && !visitedList.includes(reqNode)) continue;
    if (!arePrerequisitesMet(def)) continue;

    const progress = {};
    for (const obj of def.objectives || []) {
      progress[obj.id] = 0;
    }
    statuses[def.id] = {
      status: 'active',
      acceptedAt: now,
      completedAt: null,
      progress,
    };
    accepted.push(def);
  }

  if (accepted.length === 0) return [];
  saveState();
  if (!silent) {
    const label = accepted.length === 1 ? accepted[0].title : `${accepted[0].title} 等 ${accepted.length} 個任務`;
    emitToast(`已接取任務｜${label}`, 'accept');
  }
  notify();
  return accepted;
}

export function completeQuest(questId, { silent = false } = {}) {
  const def = getQuestDef(questId);
  if (!def) return false;
  const existing = statuses[questId];
  if (existing?.status === 'completed') return false;

  const progress = { ...(existing?.progress || {}) };
  for (const obj of def.objectives || []) {
    progress[obj.id] = getObjectiveTarget(obj);
  }
  statuses[questId] = {
    status: 'completed',
    acceptedAt: existing?.acceptedAt || new Date().toISOString(),
    completedAt: new Date().toISOString(),
    progress,
  };
  syncAutoAcceptQuests();
  saveState();
  if (!silent) {
    emitToast(`任務完成！${def.title}`, 'complete');
  }
  notify();
  return true;
}

export function progressQuestObjective(questId, objId, amount = 1) {
  const def = getQuestDef(questId);
  if (!def) return false;
  const entry = statuses[questId];
  if (!entry || entry.status !== 'active') return false;
  const obj = (def.objectives || []).find((o) => o.id === objId);
  if (!obj) return false;

  const target = getObjectiveTarget(obj);
  const prev = Number(entry.progress?.[objId]) || 0;
  if (prev >= target) return false;

  const next = Math.min(target, prev + Math.max(1, Number(amount) || 1));
  entry.progress = { ...(entry.progress || {}), [objId]: next };

  const allDone = (def.objectives || []).every((o) => isObjectiveDone(entry, o));
  if (allDone) {
    completeQuest(questId);
    return true;
  }

  saveState();
  if (next >= target) {
    emitToast(`目標達成｜${obj.label}`, 'progress');
  }
  notify();
  return true;
}

function resolveVisitCoordsTarget(obj) {
  if (!obj) return null;
  if (Array.isArray(obj.coords) && obj.coords.length >= 2) {
    const c0 = Number(obj.coords[0]);
    const c1 = Number(obj.coords[1]);
    if (Number.isFinite(c0) && Number.isFinite(c1)) {
      return isTaiwanLatLonPair(c0, c1) ? projectLatLonToWorld(c0, c1) : [c0, c1];
    }
  }
  if (Array.isArray(obj.latlon) && obj.latlon.length >= 2) {
    const l0 = Number(obj.latlon[0]);
    const l1 = Number(obj.latlon[1]);
    if (Number.isFinite(l0) && Number.isFinite(l1)) {
      return projectLatLonToWorld(l0, l1);
    }
  }
  return null;
}

function matchesObjective(obj, eventType, payload) {
  if (!obj) return false;
  switch (eventType) {
    case 'talk_npc': {
      if (obj.type === 'talk_npc') {
        if (String(obj.dialogNode || '').trim()) return false;
        return obj.npcId === payload.npcId;
      }
      if (obj.type === 'talk_npc_any') {
        return Array.isArray(obj.npcIds) && obj.npcIds.includes(payload.npcId);
      }
      return false;
    }
    case 'finish_talk_npc': {
      if (obj.type !== 'talk_npc') return false;
      const reqNode = String(obj.dialogNode || '').trim();
      if (!reqNode) return false;
      return (
        obj.npcId === payload.npcId &&
        Array.isArray(payload.visitedNodes) &&
        payload.visitedNodes.includes(reqNode)
      );
    }
    case 'interact': {
      if (obj.type !== 'interact') return false;
      if (obj.targetId && obj.targetId !== payload.targetId) return false;
      if (obj.category && obj.category !== payload.category) return false;
      return Boolean(obj.targetId || obj.category);
    }
    case 'enter_room': {
      if (obj.type === 'enter_room') {
        if (obj.roomId !== payload.roomId) return false;
        if (obj.floor !== undefined && obj.floor !== null && String(obj.floor) !== String(payload.floor)) {
          return false;
        }
        return true;
      }
      if (obj.type === 'visit_coords' && obj.altRoomId) {
        return obj.altRoomId === payload.roomId;
      }
      return false;
    }
    case 'position': {
      if (obj.type === 'visit_coords') {
        if (payload.roomId && payload.roomId !== 'world') return false;
        const target = resolveVisitCoordsTarget(obj);
        if (!target) return false;
        const radius = Number(obj.radius) || 10;
        const dist = Math.hypot((payload.x ?? 0) - target[0], (payload.z ?? 0) - target[1]);
        return dist <= radius;
      }
      if (obj.type === 'visit_zone') {
        return Boolean(payload.zoneId && payload.zoneId === obj.zoneId);
      }
      if (obj.type === 'visit_zone_any') {
        return Boolean(payload.zoneId && Array.isArray(obj.zoneIds) && obj.zoneIds.includes(payload.zoneId));
      }
      return false;
    }
    case 'custom': {
      return obj.type === 'custom' && obj.eventKey === payload.eventKey;
    }
    default:
      return false;
  }
}

/**
 * 由遊戲系統上報事件（NPC 對話、位置移動、進門、物件互動等）以自動推進任務進度
 */
export function reportQuestEvent(eventType, payload = {}) {
  let anyChanged = false;
  const completedNow = [];
  const objDoneNow = [];

  for (const def of registeredQuests) {
    const entry = statuses[def.id];
    if (!entry || entry.status !== 'active') continue;

    let questChanged = false;
    for (const obj of def.objectives || []) {
      if (isObjectiveDone(entry, obj)) continue;
      if (!matchesObjective(obj, eventType, payload)) continue;

      const target = getObjectiveTarget(obj);
      const prev = Number(entry.progress?.[obj.id]) || 0;
      const inc = eventType === 'custom' ? Math.max(1, Number(payload.amount) || 1) : 1;
      const next = Math.min(target, prev + inc);
      entry.progress = { ...(entry.progress || {}), [obj.id]: next };
      questChanged = true;
      anyChanged = true;

      if (next >= target) {
        objDoneNow.push({ quest: def, objective: obj });
      }
    }

    if (questChanged) {
      const allDone = (def.objectives || []).length > 0 && (def.objectives || []).every((o) => isObjectiveDone(entry, o));
      if (allDone) {
        entry.status = 'completed';
        entry.completedAt = new Date().toISOString();
        completedNow.push(def);
      }
    }
  }

  if (anyChanged) {
    if (completedNow.length > 0) {
      syncAutoAcceptQuests();
    }
    saveState();

    if (completedNow.length > 0) {
      for (const q of completedNow) {
        emitToast(`任務完成！${q.title}`, 'complete');
      }
    } else if (objDoneNow.length > 0) {
      emitToast(`目標達成｜${objDoneNow[0].objective.label}`, 'progress');
    }

    notify();
  }

  if (eventType === 'finish_talk_npc') {
    const accepted = acceptQuestsByGiverNpc(payload?.npcId, {
      visitedNodes: payload?.visitedNodes,
    });
    return anyChanged || accepted.length > 0;
  }

  return anyChanged;
}

function enrichQuest(def, statusName) {
  const entry = statuses[def.id] || null;
  const objectives = (def.objectives || []).map((obj) => {
    const target = getObjectiveTarget(obj);
    const current =
      statusName === 'completed'
        ? target
        : Math.min(target, Number(entry?.progress?.[obj.id]) || 0);
    return {
      ...obj,
      current,
      target,
      done: statusName === 'completed' || current >= target,
    };
  });
  return {
    ...def,
    status: statusName,
    acceptedAt: entry?.acceptedAt || null,
    completedAt: entry?.completedAt || null,
    objectives,
  };
}

export function getQuestSnapshot() {
  const active = [];
  const completed = [];
  const available = [];

  for (const def of registeredQuests) {
    const entry = statuses[def.id];
    if (entry?.status === 'completed') {
      completed.push(enrichQuest(def, 'completed'));
    } else if (entry?.status === 'active') {
      active.push(enrichQuest(def, 'active'));
    } else if (arePrerequisitesMet(def)) {
      available.push(enrichQuest(def, 'available'));
    }
  }

  completed.sort((a, b) => String(b.completedAt || '').localeCompare(String(a.completedAt || '')));

  const total = registeredQuests.length;
  const allCompleted = total > 0 && completed.length >= total;

  return {
    active,
    completed,
    available,
    allCompleted,
    counts: {
      active: active.length,
      completed: completed.length,
      available: available.length,
      total,
    },
  };
}
