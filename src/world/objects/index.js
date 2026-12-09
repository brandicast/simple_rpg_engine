/**
 * 合併載入共享實景地標（src/world/objects/<id>/index.js）與目前遊戲資料包的專屬物件／主角的家，
 * 同 ID 物件會由資料包覆寫，並依台北／多區圖資範圍動態過濾
 */
import { getActivePackContent } from '../../core/pack-runtime.js';
import { registerObject, registeredObjects } from '../registry.js';
import { setBuildingNpcObject } from '../npc-kit.js';
import { isPointInAnyZone } from '../scene/data/zones-manifest.js';

const engineModules = import.meta.glob('./*/index.js', { eager: true });

export function isInActiveMapBounds(pos, margin = 10) {
  if (!Array.isArray(pos) || pos.length < 2) return true;
  return isPointInAnyZone(pos[0], pos[1], margin);
}

export function discoverObjects() {
  const entries = Object.entries(engineModules).sort(([a], [b]) => a.localeCompare(b));
  for (const [path, mod] of entries) {
    const def = mod?.default;
    if (!def || typeof def.build !== 'function') {
      console.warn(`[objects] 略過無效物件模組：${path}`);
      continue;
    }
    registerObject(def);
  }

  const packObjectEntries = getActivePackContent().objects || [];
  for (const entry of packObjectEntries) {
    const def = entry?.def;
    if (!def || typeof def.build !== 'function') {
      console.warn(`[objects] 略過無效資料包物件：${entry?.id}`);
      continue;
    }
    registerObject(def);
  }
  return registeredObjects;
}

export function buildAllObjects() {
  for (const def of registeredObjects) {
    if (!def.ignoreMapBounds && !def.initialIndoor?.roomId && Array.isArray(def.position) && !isInActiveMapBounds(def.position)) {
      def.inMapBounds = false;
      console.info(
        `[objects] ${def.id} (${def.name}) 座標 (${def.position[0]}, ${def.position[1]}) 超出目前圖資範圍，暫不建置`
      );
      continue;
    }
    def.inMapBounds = true;
    setBuildingNpcObject(def.category === 'npc' ? def : null);
    try {
      def.build();
    } catch (err) {
      console.error(`[objects] 載入 ${def.id} 失敗：`, err);
    } finally {
      setBuildingNpcObject(null);
    }
  }
}

export function loadAllObjects() {
  discoverObjects();
  buildAllObjects();
}
