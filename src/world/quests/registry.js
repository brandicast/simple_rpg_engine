/**
 * 任務定義登記表：集中儲存所有由 src/world/quests/*.js 探索載入的任務規格
 */
export const registeredQuests = [];

export function defineQuest(def) {
  return def;
}

export function registerQuest(def) {
  if (!def || !def.id) return;
  const idx = registeredQuests.findIndex((q) => q.id === def.id);
  if (idx >= 0) {
    registeredQuests[idx] = def;
  } else {
    registeredQuests.push(def);
  }
}
