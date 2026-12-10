/**
 * 任務後 NPC 導演系統（NPC Director）：
 * 依據已完成任務之 onCompleteNpcMoves 規則，將複選 NPC 移至室外或室內指定樓層並套用預設對話；
 * 重置任務（resetQuests）時完整還原所有 NPC 至初始位置與原始對話。
 */
import { scene as outdoorScene } from '../core/engine.js';
import {
  circC,
  getOutdoorCollisionWorld,
  removeCircleCollider,
  withCollisionWorld,
} from '../core/collision.js';
import {
  getRoom,
  getRoomFloors,
  setIndoorNpcInteractionsProvider,
  setRoomBuiltListener,
} from '../core/rooms.js';
import { heightAt as outdoorHeightAt, registeredObjects } from '../world/registry.js';
import { createNpcDialogHandler, getNpcRigById } from '../world/npc-kit.js';
import { getQuestSnapshot, subscribeQuests } from './quests.js';

const originalNpcSnapshots = new Map(); // npcId -> { position, interactionPos, onInteract, label }
const activeDynamicColliders = new Map(); // npcId -> { world, circle }
const indoorNpcPlacements = new Map(); // npcId -> { npcDef, rig, roomId, floorKey, x, z, yaw, dialogHandler, radius }
const relocatedSummary = new Map(); // npcId -> summary object

let initialized = false;
let unsubscribe = null;

function facingToYaw(facing) {
  switch (String(facing || 's').trim().toLowerCase()) {
    case 'n':
      return Math.PI;
    case 'e':
      return Math.PI / 2;
    case 'w':
      return -Math.PI / 2;
    case 's':
    default:
      return 0;
  }
}

function computeFormationOffsets(count, facing, spacing = 1.25) {
  if (count <= 1) return [[0, 0]];
  const yaw = facingToYaw(facing);
  // 垂直於面向的左右方向 + 前後方向（超過 4 人自動分兩排）
  const rightX = Math.cos(yaw);
  const rightZ = -Math.sin(yaw);
  const backX = -Math.sin(yaw);
  const backZ = -Math.cos(yaw);

  const offsets = [];
  const perRow = Math.min(4, count);
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    const rowSize = Math.min(perRow, count - row * perRow);
    const lateral = (col - (rowSize - 1) / 2) * spacing;
    const depth = row * spacing;
    offsets.push([
      Math.round((lateral * rightX + depth * backX) * 100) / 100,
      Math.round((lateral * rightZ + depth * backZ) * 100) / 100,
    ]);
  }
  return offsets;
}

function clampIndoorPoint(room, rawX, rawZ) {
  const b = room?.collisionWorld?.bounds || { minX: -4.5, maxX: 4.5, minZ: -4.0, maxZ: 4.0 };
  let x = Math.max(b.minX + 0.85, Math.min(b.maxX - 0.85, Number(rawX) || 0));
  let z = Math.max(b.minZ + 0.85, Math.min(b.maxZ - 0.85, Number(rawZ) || 0));
  // 避開南側 EXIT 門前進出區域
  if (z > b.maxZ - 1.8 && Math.abs(x) < 1.8) {
    z = Math.max(b.minZ + 0.85, b.maxZ - 2.0);
  }
  return [x, z];
}

function normalizeMoveFloorKey(rawFloor) {
  const s = String(rawFloor ?? '1').trim().toUpperCase();
  if (s === 'RF' || s === 'ROOF' || s === '頂樓') return 'RF';
  const n = Number.parseInt(s.replace(/F$/i, ''), 10);
  return Number.isFinite(n) && n >= 1 ? String(n) : '1';
}

function captureSnapshotIfNeeded(npcDef, rig) {
  if (!npcDef || originalNpcSnapshots.has(npcDef.id)) return;
  const primaryInter = npcDef.interactions?.[0] || null;
  originalNpcSnapshots.set(npcDef.id, {
    position: Array.isArray(npcDef.position) ? [...npcDef.position] : null,
    interactionPos: Array.isArray(primaryInter?.position) ? [...primaryInter.position] : null,
    onInteract: primaryInter?.onInteract || null,
    label: primaryInter?.label || null,
    hadInitialCollider: Boolean(rig?._instance?.initialCollider),
  });
}

function clearDynamicCollider(npcId) {
  const prev = activeDynamicColliders.get(npcId);
  if (prev) {
    removeCircleCollider(prev.world, prev.circle);
    activeDynamicColliders.delete(npcId);
  }
}

function detachInitialCollider(rig) {
  const inst = rig?._instance;
  if (!inst?.initialCollider) return;
  removeCircleCollider(inst.initialColliderWorld || getOutdoorCollisionWorld(), inst.initialCollider);
}

function reattachInitialCollider(rig) {
  const inst = rig?._instance;
  if (!inst?.initialCollider) return;
  const targetWorld = inst.initialColliderWorld || getOutdoorCollisionWorld();
  if (!targetWorld.circles.includes(inst.initialCollider)) {
    targetWorld.circles.push(inst.initialCollider);
  }
}

function buildPostQuestDialogHandler(npcDef, rule, originalOnInteract) {
  if (rule.dialogMode === 'keep' && typeof originalOnInteract === 'function') {
    return originalOnInteract;
  }
  const fallbackGreeting = `嗨！我是${npcDef.name}，任務完成後我現在來到這裡囉！`;
  const text = String(rule.dialogText || '').trim() || fallbackGreeting;
  return createNpcDialogHandler({
    name: npcDef.name,
    greeting: text,
    options: Array.isArray(rule.dialogOptions) ? rule.dialogOptions : [],
  });
}

function mountIndoorNpc(room, placement) {
  if (!room?.built || !room.scene) return;
  const floors = getRoomFloors(room);
  const floorEntry = floors.find((d) => d.key === placement.floorKey) || floors[0];
  const floorIdx = floorEntry ? floorEntry.floorNumber - 1 : 0;
  const baseY = floorEntry ? floorEntry.baseY : 0;
  const parentGroup = room.runtime?.floorGroups?.[floorIdx] || room.scene;
  const [nx, nz] = clampIndoorPoint(room, placement.x, placement.z);

  placement.resolvedX = nx;
  placement.resolvedZ = nz;
  placement.resolvedFloorKey = floorEntry?.key || '1';

  clearDynamicCollider(placement.npcDef.id);
  const inst = placement.rig._instance;
  if (inst?.withCollision !== false && room.collisionWorld) {
    const circle = withCollisionWorld(room.collisionWorld, () =>
      circC(nx, nz, inst?.collisionRadius || 0.45, {
        minY: baseY - 0.1,
        maxY: baseY + 2.2,
      })
    );
    activeDynamicColliders.set(placement.npcDef.id, { world: room.collisionWorld, circle });
  }

  placement.rig.setLocation({
    parent: parentGroup,
    roomId: room.id,
    floorKey: placement.resolvedFloorKey,
    x: nx,
    y: baseY,
    z: nz,
    yaw: placement.yaw,
    relocated: true,
  });
}

function restoreNpcToOriginal(npcId) {
  const npcDef = registeredObjects.find((o) => o.id === npcId && o.category === 'npc');
  const rig = getNpcRigById(npcId);
  const snap = originalNpcSnapshots.get(npcId);

  clearDynamicCollider(npcId);
  indoorNpcPlacements.delete(npcId);
  relocatedSummary.delete(npcId);

  if (rig) {
    rig.restoreInitialLocation?.();
    if (rig.group) rig.group.visible = true;
    reattachInitialCollider(rig);
  }
  if (npcDef) {
    npcDef.relocatedRoomId = 'world';
    npcDef._suppressZones = false;
    npcDef._hiddenByQuest = false;
    if (snap) {
      if (snap.position && Array.isArray(npcDef.position)) {
        npcDef.position[0] = snap.position[0];
        npcDef.position[1] = snap.position[1];
      }
      const primary = npcDef.interactions?.[0];
      if (primary) {
        if (snap.interactionPos && Array.isArray(primary.position)) {
          primary.position[0] = snap.interactionPos[0];
          primary.position[1] = snap.interactionPos[1];
        }
        if (snap.onInteract) primary.onInteract = snap.onInteract;
        if (snap.label) primary.label = snap.label;
      }
    }
  }
}

function getRequiredAppearQuests(npcDef) {
  const raw = npcDef?.appearAfterQuests ?? npcDef?.appearAfterQuest;
  if (Array.isArray(raw)) {
    return raw.map((s) => String(s || '').trim()).filter(Boolean);
  }
  if (typeof raw === 'string' && raw.trim()) {
    return raw.split(/[;,，|、\s]+/).map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

function getRequiredActiveAppearQuests(npcDef) {
  const raw =
    npcDef?.appearOnQuestActive ??
    npcDef?.appearAfterAcceptQuests ??
    npcDef?.appearAfterAcceptQuest;
  if (Array.isArray(raw)) {
    return raw.map((s) => String(s || '').trim()).filter(Boolean);
  }
  if (typeof raw === 'string' && raw.trim()) {
    return raw.split(/[;,，|、\s]+/).map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

function hideNpcUntilUnlocked(npcDef, rig, requiredQuests) {
  captureSnapshotIfNeeded(npcDef, rig);
  detachInitialCollider(rig);
  clearDynamicCollider(npcDef.id);
  indoorNpcPlacements.delete(npcDef.id);
  npcDef._hiddenByQuest = true;
  npcDef._suppressZones = true;
  npcDef.relocatedRoomId = '__hidden__';
  rig.setLocation({
    parent: null,
    roomId: '__hidden__',
    floorKey: null,
    x: 0,
    y: 0,
    z: 0,
    yaw: 0,
    relocated: true,
  });
  if (rig.group) rig.group.visible = false;
  relocatedSummary.set(npcDef.id, {
    npcId: npcDef.id,
    source: 'quest-gate',
    hidden: true,
    requiredQuests,
  });
}

export function applyQuestNpcSnapshot(snapshot) {
  const activeQuests = Array.isArray(snapshot?.active) ? snapshot.active : [];
  const completedQuests = Array.isArray(snapshot?.completed) ? [...snapshot.completed] : [];
  // 依完成時間由舊到新排序，確保較晚完成的任務規則可覆寫先前位置
  completedQuests.sort((a, b) => String(a.completedAt || '').localeCompare(String(b.completedAt || '')));
  const completedIdSet = new Set(completedQuests.map((q) => q.id));
  const acceptedOrCompletedIdSet = new Set([
    ...completedIdSet,
    ...activeQuests.map((q) => q.id),
  ]);

  // 0. 檢查綁定前置出現任務（appearAfterQuests：完成後；appearOnQuestActive：接取後）但尚未達成條件的 NPC，先予以隱藏
  const hiddenByQuestIds = new Set();
  for (const obj of registeredObjects) {
    if (obj.category !== 'npc' || obj.inMapBounds === false) continue;
    const reqCompleted = getRequiredAppearQuests(obj);
    const reqAccepted = getRequiredActiveAppearQuests(obj);
    if (reqCompleted.length === 0 && reqAccepted.length === 0) continue;
    const completedOk = reqCompleted.every((qId) => completedIdSet.has(qId));
    const acceptedOk = reqAccepted.every((qId) => acceptedOrCompletedIdSet.has(qId));
    if (!completedOk || !acceptedOk) {
      hiddenByQuestIds.add(obj.id);
      const rig = getNpcRigById(obj.id);
      if (rig) {
        hideNpcUntilUnlocked(obj, rig, [...reqCompleted, ...reqAccepted]);
      } else {
        obj._hiddenByQuest = true;
      }
    }
  }

  const desiredByNpcId = new Map();

  // 1. 先套用本身 info.json 設定在室內樓層的 NPC 初始位置
  for (const obj of registeredObjects) {
    if (obj.category !== 'npc' || !obj.initialIndoor?.roomId || hiddenByQuestIds.has(obj.id)) continue;
    const rc = Array.isArray(obj.initialIndoor.coords) ? obj.initialIndoor.coords : [0, 0];
    desiredByNpcId.set(obj.id, {
      source: 'initial',
      questId: null,
      offset: [0, 0],
      rule: {
        locationType: 'indoor',
        roomId: obj.initialIndoor.roomId,
        floor: obj.initialIndoor.floor ?? '1',
        roomCoords: [Number(rc[0]) || 0, Number(rc[1]) || 0],
        facing: obj.initialIndoor.facing || 's',
        dialogMode: 'keep',
      },
    });
  }

  // 2. 再套用已完成任務的複選 NPC 移動規則（可覆寫上述初始位置）
  for (const quest of completedQuests) {
    const moves = Array.isArray(quest.onCompleteNpcMoves) ? quest.onCompleteNpcMoves : [];
    for (const rule of moves) {
      const ids = Array.isArray(rule?.npcIds) ? rule.npcIds : [];
      if (ids.length === 0) continue;
      const facing = rule.facing || 's';
      const offsets = computeFormationOffsets(ids.length, facing);
      ids.forEach((npcId, idx) => {
        const cleanId = String(npcId || '').trim();
        if (!cleanId || hiddenByQuestIds.has(cleanId)) return;
        desiredByNpcId.set(cleanId, {
          source: 'quest',
          questId: quest.id,
          rule,
          offset: offsets[idx] || [0, 0],
        });
      });
    }
  }

  // 先還原已解鎖或已不再有完成移動規則的 NPC（例如剛完成出現任務或 resetQuests）
  for (const prevId of [...relocatedSummary.keys()]) {
    if (!hiddenByQuestIds.has(prevId) && !desiredByNpcId.has(prevId)) {
      restoreNpcToOriginal(prevId);
    }
  }

  // 套用目標移動規則
  for (const [npcId, assignment] of desiredByNpcId.entries()) {
    const npcDef = registeredObjects.find((o) => o.id === npcId && o.category === 'npc');
    const rig = getNpcRigById(npcId);
    if (!npcDef || !rig || npcDef.inMapBounds === false) continue;

    captureSnapshotIfNeeded(npcDef, rig);
    const snap = originalNpcSnapshots.get(npcId);
    const { rule, offset } = assignment;
    const yaw = facingToYaw(rule.facing);
    const handler = buildPostQuestDialogHandler(npcDef, rule, snap?.onInteract);

    detachInitialCollider(rig);
    clearDynamicCollider(npcId);
    npcDef._suppressZones = true;
    npcDef._hiddenByQuest = false;
    if (rig.group) rig.group.visible = true;

    if (rule.locationType === 'indoor' && rule.roomId) {
      const room = getRoom(rule.roomId);
      if (!room) {
        console.warn(`[npc-director] 找不到目標室內房間 ${rule.roomId}，無法移動 NPC ${npcId}`);
        continue;
      }
      const floorKey = normalizeMoveFloorKey(rule.floor ?? '1');
      const rc = Array.isArray(rule.roomCoords) ? rule.roomCoords : [0, 0];
      const tx = (Number(rc[0]) || 0) + offset[0];
      const tz = (Number(rc[1]) || 0) + offset[1];

      const placement = {
        npcDef,
        rig,
        roomId: room.id,
        floorKey,
        x: tx,
        z: tz,
        resolvedX: tx,
        resolvedZ: tz,
        resolvedFloorKey: floorKey,
        yaw,
        dialogHandler: handler,
      };
      indoorNpcPlacements.set(npcId, placement);
      npcDef.relocatedRoomId = room.id;

      if (room.built) {
        mountIndoorNpc(room, placement);
      } else {
        // 先從室外隱藏，待首次進入該房間時由 roomBuiltListener 自動掛載
        rig.setLocation({
          parent: null,
          roomId: room.id,
          floorKey,
          x: tx,
          y: 0,
          z: tz,
          yaw,
          relocated: true,
        });
      }

      relocatedSummary.set(npcId, {
        npcId,
        source: assignment.source || 'quest',
        questId: assignment.questId,
        locationType: 'indoor',
        roomId: room.id,
        floorKey: placement.resolvedFloorKey,
        coords: [placement.resolvedX, placement.resolvedZ],
      });
    } else {
      indoorNpcPlacements.delete(npcId);
      const baseCoords = Array.isArray(rule.coords) ? rule.coords : [0, 0];
      const nx = Math.round(((Number(baseCoords[0]) || 0) + offset[0]) * 100) / 100;
      const nz = Math.round(((Number(baseCoords[1]) || 0) + offset[1]) * 100) / 100;
      const ny = outdoorHeightAt(nx, nz);

      npcDef.relocatedRoomId = 'world';
      if (Array.isArray(npcDef.position)) {
        npcDef.position[0] = nx;
        npcDef.position[1] = nz;
      }
      const primary = npcDef.interactions?.[0];
      if (primary) {
        if (Array.isArray(primary.position)) {
          primary.position[0] = nx;
          primary.position[1] = nz;
        }
        primary.onInteract = handler;
      }

      rig.setLocation({
        parent: outdoorScene,
        roomId: 'world',
        floorKey: null,
        x: nx,
        y: ny,
        z: nz,
        yaw,
        relocated: true,
      });

      const inst = rig._instance;
      if (inst?.withCollision !== false) {
        const outdoorWorld = getOutdoorCollisionWorld();
        const circle = withCollisionWorld(outdoorWorld, () =>
          circC(nx, nz, inst?.collisionRadius || 0.45)
        );
        activeDynamicColliders.set(npcId, { world: outdoorWorld, circle });
      }

      relocatedSummary.set(npcId, {
        npcId,
        source: assignment.source || 'quest',
        questId: assignment.questId,
        locationType: 'outdoor',
        roomId: 'world',
        coords: [nx, nz],
      });
    }
  }
}

export function syncQuestNpcRelocations() {
  applyQuestNpcSnapshot(getQuestSnapshot());
}

export function getRelocatedNpcSummary() {
  return [...relocatedSummary.values()];
}

export function initNpcDirector() {
  if (initialized) {
    syncQuestNpcRelocations();
    return;
  }
  initialized = true;

  setRoomBuiltListener((room) => {
    for (const placement of indoorNpcPlacements.values()) {
      if (placement.roomId === room.id) {
        mountIndoorNpc(room, placement);
      }
    }
  });

  setIndoorNpcInteractionsProvider((roomId, curFloorKey) => {
    const out = [];
    for (const placement of indoorNpcPlacements.values()) {
      if (placement.roomId !== roomId) continue;
      if ((placement.resolvedFloorKey || placement.floorKey) !== curFloorKey) continue;
      const npcDef = placement.npcDef;
      out.push({
        object: npcDef,
        interaction: {
          id: `indoor-npc-${npcDef.id}`,
          label: `和 ${npcDef.name} 對話`,
          position: [placement.resolvedX ?? placement.x, placement.resolvedZ ?? placement.z],
          radius: 3.0,
          onInteract: placement.dialogHandler,
        },
      });
    }
    return out;
  });

  unsubscribe = subscribeQuests((snapshot) => {
    applyQuestNpcSnapshot(snapshot);
  });

  syncQuestNpcRelocations();
}

export function disposeNpcDirector() {
  unsubscribe?.();
  unsubscribe = null;
  initialized = false;
}
