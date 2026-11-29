/**
 * 室內房間管理系統：支援由室外選單直達指定樓層、封閉室內與露天 RF 頂樓、每層獨立返回室外進入點與室內動態擺設持久化
 */
import * as THREE from 'three';
import { scene as outdoorScene } from './engine.js';
import { state } from './state.js';
import {
  createCollisionWorld,
  getOutdoorCollisionWorld,
  setActiveCollisionWorld,
  withCollisionWorld,
} from './collision.js';
import { getSaveNamespace } from './game-config.js';
import { heightAt as outdoorHeightAt, registeredObjects, zoneAt as outdoorZoneAt } from '../world/registry.js';
import { FLOOR_HEIGHT } from '../world/interior-kit.js';
import { buildInteriorProp, getInteriorPropMeta } from '../world/interior-props.js';

const rooms = new Map();
let playerRoot = null;
let transitionHandler = null;
let roomBuiltListener = null;
let indoorNpcInteractionsProvider = null;

const STORAGE_PREFIX = `${getSaveNamespace()}.interior_props.`;

export function setRoomBuiltListener(fn) {
  roomBuiltListener = typeof fn === 'function' ? fn : null;
}

export function setIndoorNpcInteractionsProvider(fn) {
  indoorNpcInteractionsProvider = typeof fn === 'function' ? fn : null;
}

export function registerPlayerRoot(root) {
  playerRoot = root;
}

export function setRoomTransitionHandler(fn) {
  transitionHandler = fn;
}

export function initRooms() {
  rooms.clear();
  for (const obj of registeredObjects) {
    if (!obj.interior || !obj.interior.id) continue;
    rooms.set(obj.interior.id, {
      id: obj.interior.id,
      object: obj,
      def: obj.interior,
      built: false,
      scene: null,
      collisionWorld: null,
      runtime: null,
      activeFloorY: 0,
      placedProps: [],
    });
  }
}

export function getRoom(roomId) {
  return rooms.get(roomId) || null;
}

export function getActiveScene() {
  if (state.currentRoom === 'world') return outdoorScene;
  return rooms.get(state.currentRoom)?.scene || outdoorScene;
}

export function getActiveHeightAt(x, z, currentY = 0) {
  if (state.currentRoom === 'world') {
    return outdoorHeightAt(x, z, currentY);
  }
  const room = rooms.get(state.currentRoom);
  if (!room) return 0;
  const hFn = room.runtime?.heightAt || room.def.heightAt;
  const refY = room.activeFloorY ?? currentY;
  return typeof hFn === 'function' ? hFn(x, z, refY) ?? refY : refY;
}

function isOnRooftop(room, playerY) {
  const refY = room?.activeFloorY ?? playerY;
  return Boolean(room?.runtime?.hasRooftop && refY >= room.runtime.rooftopY - 0.6);
}

export function getCurrentFloorKey(room = getRoom(state.currentRoom), playerY = state.player.y) {
  if (!room) return '1';
  const refY = room.activeFloorY ?? playerY;
  if (isOnRooftop(room, refY)) return 'RF';
  const indoorFloors = room.runtime?.floors || room.def.floors || 1;
  const floorH = room.runtime?.floorHeight || FLOOR_HEIGHT;
  const cur = Math.max(1, Math.min(indoorFloors, Math.floor((refY + 0.8) / floorH) + 1));
  return String(cur);
}

export function getRoomFloors(roomOrId) {
  const room = typeof roomOrId === 'string' ? rooms.get(roomOrId) : roomOrId;
  if (!room) return [];
  if (Array.isArray(room.runtime?.floorDirectory) && room.runtime.floorDirectory.length > 0) {
    return room.runtime.floorDirectory;
  }
  const def = room.def;
  const floors = Math.max(1, Math.min(12, Number(def.floors) || 1));
  const hasRooftop = Boolean(def.hasRooftop);
  const configs = def.floorConfigs || {};
  const list = [];
  for (let i = 1; i <= floors; i++) {
    const key = String(i);
    const cfg = configs[key] || {};
    list.push({
      key,
      floorNumber: i,
      label: `${i}F`,
      type: cfg.type || 'default',
      name: cfg.label || (cfg.type === 'shop' || cfg.type === 'cafe' ? '店面空間' : '標準空間'),
      hasPhotos: Boolean(cfg.hasPhotos),
      isCustom: typeof cfg.customBuilder === 'function',
      baseY: (i - 1) * FLOOR_HEIGHT,
    });
  }
  if (hasRooftop) {
    list.push({
      key: 'RF',
      floorNumber: floors + 1,
      label: 'RF 頂樓',
      type: 'rooftop',
      name: '露天頂樓',
      hasPhotos: Boolean(configs.RF?.hasPhotos),
      isCustom: typeof configs.RF?.customBuilder === 'function',
      baseY: floors * FLOOR_HEIGHT,
    });
  }
  return list;
}

export function getActiveZoneAt(x, z) {
  if (state.currentRoom === 'world') {
    return outdoorZoneAt(x, z);
  }
  const room = rooms.get(state.currentRoom);
  if (!room) return '室內空間';
  const refY = room.activeFloorY ?? state.player.y;
  if (isOnRooftop(room, refY)) {
    return `頂樓｜${room.def.name}・RF（頂樓）`;
  }
  const indoorFloors = room.runtime?.floors || room.def.floors || 1;
  const floorH = room.runtime?.floorHeight || FLOOR_HEIGHT;
  if (indoorFloors >= 2) {
    const curFloor = Math.max(1, Math.min(indoorFloors, Math.floor((refY + 0.8) / floorH) + 1));
    return `室內｜${room.def.name}・${curFloor}F / ${indoorFloors}F`;
  }
  return `室內｜${room.def.name}`;
}

export function getRoomCameraBounds(playerY = 0) {
  if (state.currentRoom === 'world') return null;
  const room = rooms.get(state.currentRoom);
  if (!room) return null;
  const rb = room.runtime?.roomBounds || { minX: -5.5, maxX: 5.5, minZ: -4.5, maxZ: 4.5 };
  const refY = room.activeFloorY ?? playerY;

  if (isOnRooftop(room, refY)) {
    return {
      minX: rb.minX - 1.5,
      maxX: rb.maxX + 1.5,
      minZ: rb.minZ - 1.5,
      maxZ: rb.maxZ + 1.5,
      minY: refY + 1.0,
      maxY: room.runtime.rooftopY + 8.5,
    };
  }

  const floorH = room.runtime?.floorHeight || FLOOR_HEIGHT;
  const indoorFloors = room.runtime?.floors || room.def.floors || 1;
  const curFloorIdx = Math.max(0, Math.min(indoorFloors - 1, Math.floor((refY + 0.8) / floorH)));
  const maxY = (curFloorIdx + 1) * floorH - 0.35;
  return {
    minX: rb.minX,
    maxX: rb.maxX,
    minZ: rb.minZ,
    maxZ: rb.maxZ,
    minY: Math.max(0.75, refY + 0.75),
    maxY: Math.max(refY + 1.5, maxY),
  };
}

export function updateActiveRoom(playerY = 0) {
  if (state.currentRoom === 'world') return;
  const room = rooms.get(state.currentRoom);
  if (!room) return;
  const refY = room.activeFloorY ?? playerY;
  room.runtime?.updateVisibility?.(refY);
  if (room.scene?.background) {
    const targetHex = isOnRooftop(room, refY) ? '#8ec5f0' : '#2b2d42';
    if (room.scene.background.getHexString() !== targetHex.slice(1)) {
      room.scene.background.set(targetHex);
    }
  }
}

function loadSavedProps(roomId) {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${roomId}`);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveRoomProps(room) {
  if (typeof localStorage === 'undefined' || !room) return;
  try {
    const payload = room.placedProps.map((p) => ({
      floor: p.floor,
      type: p.type,
      x: p.x,
      z: p.z,
      rotY: p.rotY,
    }));
    localStorage.setItem(`${STORAGE_PREFIX}${room.id}`, JSON.stringify(payload));
  } catch {
    // 忽略儲存配額錯誤
  }
}

function mountPropInRoom(room, spec) {
  const floors = getRoomFloors(room);
  const floorEntry = floors.find((d) => d.key === String(spec.floor).toUpperCase()) || floors[0];
  const floorIdx = floorEntry ? floorEntry.floorNumber - 1 : 0;
  const baseY = floorEntry ? floorEntry.baseY : 0;
  const parentGroup = room.runtime?.floorGroups?.[floorIdx] || room.scene;

  const built = withCollisionWorld(room.collisionWorld, () =>
    buildInteriorProp(spec.type, {
      x: spec.x,
      y: baseY,
      z: spec.z,
      rotY: spec.rotY ?? 0,
      parent: parentGroup,
    })
  );

  room.placedProps.push({
    floor: floorEntry?.key || '1',
    type: built.meta.type,
    x: Math.round(spec.x * 100) / 100,
    z: Math.round(spec.z * 100) / 100,
    rotY: Math.round((spec.rotY ?? 0) * 100) / 100,
    group: built.group,
    parentGroup,
    collisionBox: built.collisionBox,
  });
}

function buildRoomIfNeeded(room) {
  if (room.built) return;
  room.built = true;

  const rScene = new THREE.Scene();
  rScene.background = new THREE.Color('#2b2d42');
  rScene.add(new THREE.HemisphereLight('#fff8ec', '#9e9282', 1.08));
  const dir = new THREE.DirectionalLight('#fff2da', 0.85);
  dir.position.set(8, 18, 10);
  rScene.add(dir);

  const bounds = room.def.bounds || { minX: -6, maxX: 6, minZ: -5, maxZ: 5 };
  const cWorld = createCollisionWorld(bounds);

  let runtime = null;
  if (typeof room.def.buildInterior === 'function') {
    runtime = withCollisionWorld(cWorld, () => room.def.buildInterior(rScene, room));
  }

  if (runtime?.bounds) {
    cWorld.bounds = runtime.bounds;
  }

  room.scene = rScene;
  room.collisionWorld = cWorld;
  room.runtime = runtime || {};

  const saved = loadSavedProps(room.id);
  for (const spec of saved) {
    mountPropInRoom(room, spec);
  }
  roomBuiltListener?.(room);
}

export function enterRoom(roomId, { targetFloor = 1 } = {}) {
  const room = rooms.get(roomId);
  if (!room) {
    console.warn(`[rooms] 找不到室內房間：${roomId}`);
    return false;
  }
  buildRoomIfNeeded(room);

  state.dialog = null;
  state.activeInteraction = null;
  state.camera.override = null;
  state.camera.distance = 5.2;
  state.camera.pitch = 0.24;
  state.camera.yaw = 0;
  state.currentRoom = roomId;

  setActiveCollisionWorld(room.collisionWorld);
  if (playerRoot) {
    room.scene.add(playerRoot);
  }

  const spawn =
    typeof room.runtime?.getFloorSpawn === 'function'
      ? room.runtime.getFloorSpawn(targetFloor)
      : room.runtime?.spawn || room.def.spawn || { x: 0, y: 0, z: 3.5, yaw: Math.PI };

  room.activeFloorY = spawn.y ?? 0;
  state.player.x = spawn.x;
  state.player.y = room.activeFloorY;
  state.player.z = spawn.z;
  state.player.yaw = spawn.yaw ?? Math.PI;
  state.player.vy = 0;
  state.player.grounded = true;
  updateActiveRoom(room.activeFloorY);

  const floorLabel = String(targetFloor).toUpperCase() === 'RF' ? 'RF 頂樓' : `${targetFloor}F`;
  if (transitionHandler) {
    transitionHandler(`進入室內｜${room.def.name} ${floorLabel}`);
  }
  return true;
}

export function switchRoomFloor(targetFloor) {
  if (state.currentRoom === 'world') return false;
  const room = rooms.get(state.currentRoom);
  if (!room) return false;

  const spawn =
    typeof room.runtime?.getFloorSpawn === 'function'
      ? room.runtime.getFloorSpawn(targetFloor)
      : { x: 0, y: 0, z: 2.5, yaw: Math.PI };

  state.dialog = null;
  state.activeInteraction = null;
  state.camera.override = null;
  room.activeFloorY = spawn.y ?? 0;
  state.player.x = spawn.x;
  state.player.y = room.activeFloorY;
  state.player.z = spawn.z;
  state.player.yaw = spawn.yaw ?? Math.PI;
  state.player.vy = 0;
  state.player.grounded = true;
  updateActiveRoom(room.activeFloorY);

  const floorLabel = String(targetFloor).toUpperCase() === 'RF' ? 'RF 頂樓' : `${targetFloor}F`;
  if (transitionHandler) {
    transitionHandler(`切換樓層｜${room.def.name} ${floorLabel}`);
  }
  return true;
}

export function placeRoomProp(propType, { rotDeg = 0 } = {}) {
  if (state.currentRoom === 'world') return null;
  const room = rooms.get(state.currentRoom);
  if (!room) return null;

  const p = state.player;
  const bounds = room.collisionWorld?.bounds || { minX: -5, maxX: 5, minZ: -4, maxZ: 4 };
  const rawX = p.x + Math.sin(p.yaw) * 2.0;
  const rawZ = p.z + Math.cos(p.yaw) * 2.0;
  const x = Math.max(bounds.minX + 0.6, Math.min(bounds.maxX - 0.6, rawX));
  const z = Math.max(bounds.minZ + 0.6, Math.min(bounds.maxZ - 0.6, rawZ));
  const floor = getCurrentFloorKey(room, p.y);
  const rotY = (rotDeg * Math.PI) / 180;

  mountPropInRoom(room, { floor, type: propType, x, z, rotY });
  saveRoomProps(room);
  const meta = getInteriorPropMeta(propType);
  return { floor, type: meta.type, label: meta.label, x, z };
}

export function undoRoomProp() {
  if (state.currentRoom === 'world') return false;
  const room = rooms.get(state.currentRoom);
  if (!room || room.placedProps.length === 0) return false;

  const last = room.placedProps.pop();
  last.parentGroup?.remove(last.group);
  if (last.collisionBox && room.collisionWorld?.boxes) {
    const idx = room.collisionWorld.boxes.indexOf(last.collisionBox);
    if (idx !== -1) room.collisionWorld.boxes.splice(idx, 1);
  }
  saveRoomProps(room);
  return true;
}

export function clearRoomProps() {
  if (state.currentRoom === 'world') return 0;
  const room = rooms.get(state.currentRoom);
  if (!room) return 0;

  const count = room.placedProps.length;
  while (room.placedProps.length > 0) {
    undoRoomProp();
  }
  return count;
}

export function getRoomPlacedPropsCount(roomId = state.currentRoom) {
  return rooms.get(roomId)?.placedProps?.length || 0;
}

export function exportRoomPropsSnippet(roomId = state.currentRoom) {
  const room = rooms.get(roomId);
  if (!room || room.placedProps.length === 0) return '';
  const items = room.placedProps.map((p) => ({
    floor: p.floor === 'RF' ? 'RF' : `${p.floor}F`,
    type: p.type,
    x: Number(p.x.toFixed(1)),
    z: Number(p.z.toFixed(1)),
    rotDeg: Math.round(((p.rotY * 180) / Math.PI + 360) % 360),
  }));
  return `"props": ${JSON.stringify(items, null, 2)}`;
}

export function exitRoom() {
  if (state.currentRoom === 'world') return false;
  const room = rooms.get(state.currentRoom);

  state.dialog = null;
  state.activeInteraction = null;
  state.camera.override = null;
  state.camera.distance = 13.5;
  state.camera.pitch = 0.4;
  state.currentRoom = 'world';

  setActiveCollisionWorld(getOutdoorCollisionWorld());
  if (playerRoot) {
    outdoorScene.add(playerRoot);
  }

  const entPos = room?.def?.entrance?.pos;
  const ret =
    room?.def?.returnTo ||
    (entPos
      ? { x: entPos[0], z: entPos[1], yaw: 0 }
      : {
          x: room?.object?.position?.[0] ?? 0,
          z: (room?.object?.position?.[1] ?? 0) + 5,
          yaw: 0,
        });
  state.player.x = ret.x;
  state.player.y = outdoorHeightAt(ret.x, ret.z);
  state.player.z = ret.z;
  state.player.yaw = ret.yaw ?? 0;
  state.player.vy = 0;
  state.player.grounded = true;

  if (transitionHandler) {
    transitionHandler('離開室內｜回到臺北市街道');
  }
  return true;
}

export function getRoomInteractions(roomId) {
  const room = rooms.get(roomId);
  if (!room) return [];

  const py = room.activeFloorY ?? state.player.y;
  const curFloorKey = getCurrentFloorKey(room, py);
  const list = [];

  const exitCfg = room.runtime?.exit || room.def.exit;
  if (exitCfg) {
    list.push({
      object: room.object,
      interaction: {
        id: 'exit-room',
        label: room.def.exit?.label || '離開回到大樓門口',
        position: exitCfg.pos,
        radius: exitCfg.radius ?? 2.1,
        onInteract: () => exitRoom(),
      },
    });
  }

  const appendIfVisibleOnFloor = (item) => {
    if (item.floor && String(item.floor).toUpperCase() !== curFloorKey) return;
    if (item.minY !== undefined && py < item.minY) return;
    if (item.maxY !== undefined && py > item.maxY) return;
    list.push({
      object: room.object,
      interaction: item,
    });
  };

  if (Array.isArray(room.runtime?.floorInteractions)) {
    for (const item of room.runtime.floorInteractions) {
      appendIfVisibleOnFloor(item);
    }
  }

  if (Array.isArray(room.def.interactions)) {
    for (const item of room.def.interactions) {
      appendIfVisibleOnFloor(item);
    }
  }

  const dynamicNpcs = indoorNpcInteractionsProvider?.(roomId, curFloorKey);
  if (Array.isArray(dynamicNpcs)) {
    for (const entry of dynamicNpcs) {
      if (entry?.interaction) {
        list.push(entry);
      }
    }
  }
  return list;
}
