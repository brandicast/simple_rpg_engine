# 遊戲資料包架構指南（`game-packs/`）

本專案採用「**主程式引擎（`src/`）與遊戲資料（`game-packs/`）完全分離**」架構。只要保留主程式引擎不動，更換或新增一份資料包，就能直接建置出另一款截然不同的 3D 實景探險遊戲。

---

## 一、資料包目錄標準結構

```text
game-packs/
├── active-pack.json                 # 指定目前編輯／CLI 指令（sync-inbox / check）使用的目標資料包 ID
├── packs.json                       # 指定遊戲大廳（Landing Page）要上架顯示的資料包清單與排序
└── <pack-id>/
    ├── game.json                    # 遊戲名稱、存檔命名空間、預設主角、出生座標／室內外樓層、主角的家
    ├── README.md                    # 資料包內容說明
    ├── quests/                      # 任務定義 (*.json)
    │   └── starter-quests.json
    ├── npcs/                        # 分區 NPC (<district>/<npc-id>/index.js)
    ├── objects/                     # 遊戲專屬物件／主角的家 (<obj-id>/index.js + interior.js)
    ├── player-models/               # 自訂主角模型 (<model-id>/index.js)
    ├── data/                        # 單一新增 NPC 寫回與編輯用 CSV
    └── photos-inbox/                # 靠照片建模收件匣與批次 NPC 試算表
        ├── models/
        ├── npcs/
        │   └── batch/
        ├── player/
        └── scene/
```

---

## 二、`game.json` 核心設定規格

```json
{
  "schemaVersion": 1,
  "id": "my-new-game",
  "title": "台北咖啡探險",
  "subtitle": "3D 實景探索世界",
  "badge": "台北咖啡探險・3D 實景探索",
  "returningBadge": "台北咖啡探險・歡迎回來",
  "welcomeTitle": "歡迎來到台北咖啡探險",
  "description": "從大安區出發，探訪巷弄獨立咖啡館與各地 NPC！",
  "saveNamespace": "taipei_coffee_rpg",
  "screenshotPrefix": "taipei-coffee",
  "player": {
    "defaultModelId": "default-hero",
    "startPosition": {
      "x": 0,
      "y": 0,
      "z": 0,
      "yaw": 3.141592653589793,
      "zoneName": "大安區・民輝公園",
      "locationLabel": "臺北市大安區・民輝公園 (0, 0)",
      "roomId": "world",
      "floor": 1
    }
  },
  "home": {
    "objectId": "",
    "roomId": "",
    "name": "",
    "floor": 1,
    "coords": null
  },
  "camera": {
    "yaw": 0,
    "pitch": 0.4,
    "distance": 13.5
  },
  "transitLocks": {
    "zones": {},
    "stations": {}
  }
}
```

- **`saveNamespace`**：隔離不同遊戲在瀏覽器 `localStorage` 的存檔、任務進度與室內家具擺設，避免互相覆蓋。
- **`player.startPosition.roomId`**：設為 `'world'` 表示出生在室外座標 `(x, z)`；若設為某棟建築的 `interior.id`（例如 `'home-interior'`）與 `floor`，新遊戲開始會直接進入該室內指定樓層。
- **`transitLocks`**：選填之交通傳送前置任務解鎖設定（`zones[zoneId]` 為生活圈主規則，`stations["mrt:<id>"|"bus:<id>"]` 為單站覆寫），未滿足前置任務的目的地於遊戲內傳送選單完全隱藏；可在整合工坊「🎮 遊戲資料包 ➔ 🚆 交通傳送解鎖規則」視覺化編輯。

---

## 三、如何切換、建立與打包新遊戲

1. **透過獨立內容製作工坊（推薦）**：
   - 執行 `npm run tools` 開啟 `http://127.0.0.1:5180`，切換至 **「🎮 遊戲資料包」** 分頁，即可一鍵建立新資料包骨架、切換啟用包、編輯 `game.json`、設定交通解鎖規則，或在 **「🏠 首頁大廳清單 (packs.json)」** 子分頁管理首頁上架與排序。
2. **透過 CLI 指令**：
   ```powershell
   npm run game-pack -- list
   npm run game-pack -- create my-game "我的新遊戲" --x=0 --z=0 --activate
   npm run game-pack -- use my-game
   ```
3. **指定任意本機／外部目錄建置**：
   ```powershell
   $env:GAME_PACK = 'D:\path\to\external-pack'
   npm run check; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   npm run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   ```
   - 若要回到不帶任何資料包的純引擎參考模式，請執行 `npm run dev:engine` 或 `npm run build:engine`。
