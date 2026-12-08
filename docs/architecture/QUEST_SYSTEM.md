# 任務系統規劃與擴充指南（Quest System）

`simple_rpg_engine` 的任務系統採用「**引擎執行器（`src/`）與任務資料（`<pack>/quests/*.json`）完全分離**」架構，透過純 JSON 資料包定義主線、支線與跨生活圈探索任務，由右上角可收合任務面板即時追蹤 **進行中**、**已完成** 與 **可接取數量**。

---

## 一、架構分層

| 模組 | 職責 |
| --- | --- |
| `<pack>/quests/*.json` | 存放目前啟用遊戲資料包的純 JSON 任務包陣列（亦相容 `.js`），由 Vite `virtual:game-pack-quests` 經 [src/world/quests/index.js](../../src/world/quests/index.js) 載入並以 `defineQuest()` 註冊 |
| `tools/studio/` / `tools/quest-editor/` | 整合內容製作工坊（`npm run tools`）與獨立任務編輯器（`npm run tool:quests`），於網頁介面挑選 NPC／生活圈／室內房間與樓層、設定前置任務與完成後 NPC 移動，並直接寫回 `<pack>/quests/*.json` |
| [src/systems/quests.js](../../src/systems/quests.js) | 任務狀態機與持久化引擎（`localStorage` key：`<saveNamespace>.quests.v1`），負責解鎖、接取、目標進度追蹤、完成判定與訂閱通知 |
| [src/systems/npc-director.js](../../src/systems/npc-director.js) | 訂閱任務狀態變化，管理 NPC 出現條件（`appearAfterQuests`：指定任務全**完成**後現身；`appearOnQuestActive`：指定任務全**接取**後即現身且完成後維持顯示）與任務完成後的 `onCompleteNpcMoves`（室外／室內樓層移動＋預設對話） |
| [src/systems/transit-locks.js](../../src/systems/transit-locks.js) | 讀取 `<pack>/game.json` 的 `transitLocks`（生活圈為主＋捷運／公車單站覆寫），過濾尚未完成前置任務的交通傳送選項並於任務完成時彈出解鎖通知 |
| [src/ui/quest-panel.js](../../src/ui/quest-panel.js) | 右上角可收合任務面板（顯示進行中／已完成任務與可接數量提示）與頂部進度通知 Toast |
| [src/systems/interact.js](../../src/systems/interact.js) / [src/world/npc-kit.js](../../src/world/npc-kit.js) | 自動上報 `talk_npc`、`finish_talk_npc`、`interact` 事件（與發佈 NPC `giverNpcId` 說完話後自動接取待接任務），並支援對話選項 `action: "quest:*"` 指令 |

---

## 二、任務資料規格（JSON Schema）

```json
[
  {
    "id": "q-example-walk",
    "title": "範例任務名稱",
    "category": "side",
    "description": "一段清楚的任務背景與指引說明。",
    "giverNpcId": "npc-park-guide",
    "giverDialogNode": "spots1",
    "autoAccept": false,
    "prerequisites": [],
    "rewardLabel": "大安區散步紀念徽章",
    "objectives": [
      {
        "id": "step-1",
        "label": "和公園管理員・阿福伯打招呼",
        "type": "talk_npc",
        "npcId": "npc-park-guide",
        "hint": "(-4.5, 4.2)"
      }
    ],
    "onCompleteNpcMoves": [
      {
        "id": "move-1",
        "npcIds": ["npc-park-guide"],
        "locationType": "indoor",
        "roomId": "home-interior",
        "floor": "2",
        "roomCoords": [0, 0],
        "facing": "s",
        "dialogMode": "default",
        "dialogText": "任務完成了，我來到二樓客廳等你囉！"
      }
    ]
  }
]
```

- **`autoAccept: false` 與 `giverNpcId` / `giverDialogNode`**：未接取任務不會直接劇透顯示在面板清單上，面板只提示可接數量；當玩家與 `giverNpcId` 對應的 NPC 結束對話後才會自動接取並展開顯示。若進一步指定選填 `giverDialogNode`（對應 NPC `dialog.nodes` 的節點鍵名），則必須在該次對話中走過並看畢該節點後關閉對話框才觸發接取。
- **`onCompleteNpcMoves`**：支援任務完成後將多位 NPC 同時移動至室外（支援 GPS 經緯度換算或世界座標）或指定建築室內樓層（會自動橫向錯開站位），並可選擇套用任務完成後的預設對話。

---

## 三、支援的目標類型（`objectives[].type`）

| `type` | 必要欄位 | 觸發條件 |
| --- | --- | --- |
| `talk_npc` | `npcId`, `dialogNode`（選填） | 未填 `dialogNode` 時於觸發對話當下完成；若有填 `dialogNode`，須於對話走過並看畢該節點後關閉對話框才結算完成 |
| `talk_npc_any` | `npcIds: [...]` | 與陣列中任一位 NPC 觸發對話 |
| `visit_zone` | `zoneId` | 主角移動至指定生活圈（如 `taipei-station`、`nccu`、`tunghai`） |
| `visit_zone_any` | `zoneIds: [...]` | 主角移動至陣列中任一生活圈 |
| `visit_coords` | `coords: [x, z]`, `radius`, `latlon` / `altRoomId`（選填） | 走到指定世界座標半徑內（僅室外生效；支援填寫台灣 WGS84 `latlon: [lat, lon]` 自動投影為世界 `(X, Z)`，或進入對應 `altRoomId` 室內空間） |
| `enter_room` | `roomId`, `floor`（選填） | 進入指定建築室內（如 `home-interior`、`water-music-interior`），可指定樓層（數字或 `'RF'`） |
| `interact` | `targetId` 或 `category` | 與指定物件或特定分類互動物件進行互動 |
| `custom` | `eventKey`, `targetCount`（預設 `1`） | 呼叫 `reportQuestEvent('custom', { eventKey, amount })` 累加計數 |

---

## 四、如何新增或編輯任務

1. **整合內容製作工坊（推薦）**：執行 `npm run tools` ➔ 切至 **「📋 任務編輯器」**（或獨立執行 `npm run tool:quests`）。
2. 在編輯器選擇既有 JSON 任務包（如 `starter-quests.json`）或建立新任務包（如 `daan-quests.json`），透過下拉選單設定發佈 NPC、目標、NPC 移動與對話。
3. 點擊儲存後系統會以 Atomic 寫入 `<pack>/quests/*.json` 並自動執行 `npm run check` 驗證格式正確性。

---

## 五、交通傳送前置任務解鎖（`game.json` → `transitLocks`）

- 採「**生活圈為主（`zones`）、單一捷運／公車站點覆寫（`stations`）**」兩層控制：
  - `transitLocks.zones[zoneId]`：套用至所有目的地座標落於該生活圈的捷運、高鐵、計程車、公車與校園／景點快速傳送。
  - `transitLocks.stations["mrt:<id>" | "bus:<id>"]`：針對特定捷運站或公車站牌覆寫前置任務條件；未設定則自動繼承所屬生活圈規則。
- 每個規則包含 `requireQuests: string[]` 與 `match: "all" | "any"`；未滿足前置條件的目的地會於一般傳送選單中**完全隱藏**（`/iamgod` 管理面板與 NPC 劇情帶路指令不在此限），待任務完成後即時彈出解鎖通知並開放搭乘。
- 可於整合工坊 **「🎮 遊戲資料包」➔「🚆 交通傳送解鎖規則」** 視覺化勾選設定，寫回 `game.json` 並經 `npm run check` 驗證參照之任務 ID 是否存在。

---

## 六、全任務通關歡呼畫面（Victory Celebration）

- 當資料包內已註冊任務全數完成（`snapshot.allCompleted === true`）且關閉最後一段對話框後，主程式會自動切至主角正面特寫鏡頭並播放高舉雙手跳躍歡呼的 3D 動畫，配合 [src/ui/victory-overlay.js](../../src/ui/victory-overlay.js) 顯示彩帶與「**🔄 重新開始冒險**」（清除存檔並重置全部任務）、「**🌿 繼續自由探索**」（保留完成紀錄）選項。
- 選擇繼續探索後，右上角任務面板會顯示「**🎉 全任務達成！點此觀看通關歡呼／重新開始**」橫幅供隨時重播或重開（亦提供 `window.__world.showVictoryScreen()`）。
