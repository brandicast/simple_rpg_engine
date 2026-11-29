/**
 * 世界登記處：統一管理主要場景、自動載入的 3D 物件、可行走高度、區域名稱與物件更新
 */
export const registeredObjects = [];
let mainSceneDef = null;

export function setMainScene(sceneDef) {
  mainSceneDef = sceneDef;
}

export function getMainScene() {
  return mainSceneDef;
}

export function defineObject(def) {
  return def;
}

export function registerObject(def) {
  if (!def || !def.id) return;
  registeredObjects.push(def);
}

export function heightAt(x, z) {
  let best = mainSceneDef && typeof mainSceneDef.heightAt === 'function' ? mainSceneDef.heightAt(x, z) ?? 0 : 0;
  for (const obj of registeredObjects) {
    if (typeof obj.heightAt !== 'function') continue;
    const h = obj.heightAt(x, z);
    if (h !== null && h !== undefined && h > best) {
      best = h;
    }
  }
  return best;
}

export function zoneAt(x, z) {
  let bestName = null;
  let bestPrio = -Infinity;
  for (const obj of registeredObjects) {
    if (obj._suppressZones || !Array.isArray(obj.zones)) continue;
    for (const zRule of obj.zones) {
      const prio = zRule.priority ?? 0;
      const label = zRule.test({ x, z });
      if (label && prio >= bestPrio) {
        bestPrio = prio;
        bestName = label;
      }
    }
  }
  if (bestName) return bestName;
  if (mainSceneDef && typeof mainSceneDef.zoneAt === 'function') {
    const sceneZone = mainSceneDef.zoneAt(x, z);
    if (sceneZone) return sceneZone;
  }
  return '開放草地';
}

export function updateObjects(dt) {
  for (const obj of registeredObjects) {
    if (typeof obj.update === 'function') {
      obj.update(dt);
    }
  }
}
