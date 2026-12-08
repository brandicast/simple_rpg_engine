/**
 * 交通傳送前置任務解鎖系統：
 * 採「生活圈為主（transitLocks.zones）、單一捷運／公車站點覆寫（transitLocks.stations）」規則，
 * 未達前置任務的目的地於一般傳送選單中完全隱藏；完成任務時自動彈出解鎖提示。
 */
import { getTransitLocksConfig } from '../core/game-config.js';
import { getBuiltinBusStops, getBusStopById } from '../world/scene/data/bus-network.js';
import { getMrtStationById } from '../world/scene/data/taipei-mrt.js';
import { findZoneAtPoint, getZoneMeta } from '../world/scene/data/zones-manifest.js';
import { emitQuestToast, getQuestSnapshot, subscribeQuests } from './quests.js';

let unsubscribeQuests = null;
let unlockToastTimer = 0;
const pendingUnlockLabels = new Set();

export function evaluateTransitLockRule(rule, completedQuestIds) {
  const reqs = Array.isArray(rule?.requireQuests)
    ? rule.requireQuests.map((s) => String(s || '').trim()).filter(Boolean)
    : [];
  if (reqs.length === 0) {
    return { unlocked: true, missingQuests: [] };
  }
  const completed =
    completedQuestIds instanceof Set
      ? completedQuestIds
      : new Set(Array.isArray(completedQuestIds) ? completedQuestIds : []);
  const missing = reqs.filter((qId) => !completed.has(qId));
  const unlocked = rule.match === 'any' ? missing.length < reqs.length : missing.length === 0;
  return {
    unlocked,
    missingQuests: unlocked ? [] : missing,
  };
}

function getCompletedQuestIdSet() {
  const snap = getQuestSnapshot();
  return new Set((snap.completed || []).map((q) => q.id));
}

export function checkTransitAccess(
  { x, z, zoneId = null, stationId = null } = {},
  { completedQuestIds = null, transitLocks = null } = {}
) {
  const locks = transitLocks || getTransitLocksConfig();
  const completed = completedQuestIds || getCompletedQuestIdSet();

  const stKey = stationId ? String(stationId).trim() : '';
  const stRule = stKey ? locks?.stations?.[stKey] : null;
  if (stRule && Array.isArray(stRule.requireQuests) && stRule.requireQuests.length > 0) {
    const res = evaluateTransitLockRule(stRule, completed);
    return { ...res, source: 'station', key: stKey };
  }

  let effectiveZoneId = zoneId ? String(zoneId).trim() : '';
  if (!effectiveZoneId && Number.isFinite(Number(x)) && Number.isFinite(Number(z))) {
    effectiveZoneId = findZoneAtPoint(Number(x), Number(z), 40)?.id || '';
  }

  const zoneRule = effectiveZoneId ? locks?.zones?.[effectiveZoneId] : null;
  if (zoneRule && Array.isArray(zoneRule.requireQuests) && zoneRule.requireQuests.length > 0) {
    const res = evaluateTransitLockRule(zoneRule, completed);
    return { ...res, source: 'zone', key: effectiveZoneId };
  }

  return { unlocked: true, missingQuests: [], source: null, key: null };
}

export function filterUnlockedTransitChoices(
  choices = [],
  { bypassLocks = false, completedQuestIds = null, transitLocks = null } = {}
) {
  const list = Array.isArray(choices) ? choices : [];
  let hiddenCount = 0;
  let hadTransitChoices = false;

  if (bypassLocks) {
    for (const c of list) {
      if (c?.transitTarget) hadTransitChoices = true;
    }
    return { choices: list, hiddenCount: 0, hadTransitChoices };
  }

  const locks = transitLocks || getTransitLocksConfig();
  const completed = completedQuestIds || getCompletedQuestIdSet();
  const kept = [];

  for (const choice of list) {
    if (!choice?.transitTarget) {
      kept.push(choice);
      continue;
    }
    hadTransitChoices = true;
    const access = checkTransitAccess(choice.transitTarget, {
      completedQuestIds: completed,
      transitLocks: locks,
    });
    if (access.unlocked) {
      kept.push(choice);
    } else {
      hiddenCount += 1;
    }
  }

  return { choices: kept, hiddenCount, hadTransitChoices };
}

function resolveUnlockLabel(kind, id) {
  if (kind === 'zone') {
    const meta = getZoneMeta(id);
    return meta?.shortName || meta?.name || id;
  }
  if (id.startsWith('mrt:')) {
    const stId = id.slice('mrt:'.length);
    return getMrtStationById(stId)?.name || stId;
  }
  if (id.startsWith('bus:')) {
    const stopId = id.slice('bus:'.length);
    return (
      getBusStopById(stopId)?.name ||
      getBuiltinBusStops().find((s) => s.id === stopId)?.name ||
      stopId
    );
  }
  return id;
}

function collectLockedRuleKeys(locks, completedIds) {
  const locked = new Set();
  for (const [zoneId, rule] of Object.entries(locks?.zones || {})) {
    if (!evaluateTransitLockRule(rule, completedIds).unlocked) {
      locked.add(`zone:${zoneId}`);
    }
  }
  for (const [stationKey, rule] of Object.entries(locks?.stations || {})) {
    if (!evaluateTransitLockRule(rule, completedIds).unlocked) {
      locked.add(`station:${stationKey}`);
    }
  }
  return locked;
}

export function disposeTransitLocks() {
  if (typeof unsubscribeQuests === 'function') {
    unsubscribeQuests();
    unsubscribeQuests = null;
  }
  if (unlockToastTimer) {
    clearTimeout(unlockToastTimer);
    unlockToastTimer = 0;
  }
  pendingUnlockLabels.clear();
}

export function initTransitLocks() {
  disposeTransitLocks();
  const locks = getTransitLocksConfig();
  const initialSnap = getQuestSnapshot();
  let prevCompletedCount = (initialSnap.completed || []).length;
  let prevLockedKeys = collectLockedRuleKeys(
    locks,
    new Set((initialSnap.completed || []).map((q) => q.id))
  );

  unsubscribeQuests = subscribeQuests((snapshot) => {
    const completedList = snapshot?.completed || [];
    const completedIds = new Set(completedList.map((q) => q.id));
    const currentLockedKeys = collectLockedRuleKeys(locks, completedIds);

    if (completedList.length < prevCompletedCount) {
      prevCompletedCount = completedList.length;
      prevLockedKeys = currentLockedKeys;
      if (unlockToastTimer) {
        clearTimeout(unlockToastTimer);
        unlockToastTimer = 0;
      }
      pendingUnlockLabels.clear();
      return;
    }

    const newlyUnlockedLabels = [];
    for (const key of prevLockedKeys) {
      if (!currentLockedKeys.has(key)) {
        const sepIdx = key.indexOf(':');
        const kind = key.slice(0, sepIdx);
        const id = key.slice(sepIdx + 1);
        const label = resolveUnlockLabel(kind, id);
        if (label) newlyUnlockedLabels.push(label);
      }
    }

    prevCompletedCount = completedList.length;
    prevLockedKeys = currentLockedKeys;

    if (newlyUnlockedLabels.length > 0) {
      for (const lbl of newlyUnlockedLabels) pendingUnlockLabels.add(lbl);
      if (unlockToastTimer) clearTimeout(unlockToastTimer);
      unlockToastTimer = setTimeout(() => {
        unlockToastTimer = 0;
        const labels = [...pendingUnlockLabels];
        pendingUnlockLabels.clear();
        if (labels.length > 0) {
          emitQuestToast(`🚆 已開放交通傳送：${labels.join('、')}`, 'progress');
        }
      }, 2400);
    }
  });
}
