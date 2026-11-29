/**
 * 從目前啟用的遊戲資料包（<pack>/quests/*.{json,js}）載入所有任務定義
 */
import { packQuestEntries } from 'virtual:game-pack-quests';
import { defineQuest, registerQuest, registeredQuests } from './registry.js';

export function discoverQuests() {
  for (const entry of packQuestEntries || []) {
    const raw = entry?.module;
    const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
    for (const q of list) {
      if (!q || !q.id) {
        console.warn(`[quests] 略過無效任務定義：${entry?.file}`);
        continue;
      }
      registerQuest(defineQuest(q));
    }
  }
  return registeredQuests;
}

export { registeredQuests };
