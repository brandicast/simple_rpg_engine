/**
 * 從目前選定的遊戲資料包（<pack>/npcs/<district>/<id>/index.js）掃描並載入所有分區 NPC
 */
import { getActivePackContent } from '../../core/pack-runtime.js';
import { registerObject, registeredObjects } from '../registry.js';

export function discoverNpcs() {
  const loaded = [];
  const packNpcEntries = getActivePackContent().npcs || [];
  for (const entry of packNpcEntries) {
    const def = entry?.def;
    if (!def || typeof def.build !== 'function') {
      console.warn(`[npcs] 略過無效 NPC 模組：${entry?.district}/${entry?.id}`);
      continue;
    }
    const district = def.district || entry?.district || 'daan';
    const npcDef = {
      ...def,
      category: 'npc',
      district,
    };
    registerObject(npcDef);
    loaded.push(npcDef);
  }
  return loaded;
}

export function getRegisteredNpcs() {
  return registeredObjects.filter((o) => o.category === 'npc');
}
