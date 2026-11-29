# 主程式引擎說明（`src/`）

`src/` 是與具體遊戲內容完全解耦的 **3D 實景探索遊戲引擎**（Three.js + Vite），只保留核心渲染管線、物理碰撞、室內多樓層房間、任務執行引擎、吉卜力三風格主題切換、台灣 12 大實景生活圈底圖（24 座公共地標與道路）以及最基本的預設參考模型。

---

## 一、主程式獨立運行（不依賴任何遊戲資料包）

即使完全移除或清空 `game-packs/`，主程式依然可以透過內建的預設參考模型獨立啟動、檢查與建置：

```powershell
npm run dev:engine      # 以純引擎參考模式啟動本機開發伺服器（vite --mode standalone）
npm run check:engine    # 僅檢查主程式引擎目錄與美術規範（0 違規）
npm run build:engine    # 建置純主程式參考版至 dist/
```

- **預設參考主角**：[src/actors/player-models/default-hero/](file:///e:/antigravity/bread_world/src/actors/player-models/default-hero/index.js)
- **預設參考建築物件**：[src/world/objects/sample-pavilion/](file:///e:/antigravity/bread_world/src/world/objects/sample-pavilion/index.js)（大安區民輝公園涼亭）
- **共享台灣底圖地標**（24 座）：[src/world/objects/](file:///e:/antigravity/bread_world/src/world/objects/index.js) 與 [src/world/scene/](file:///e:/antigravity/bread_world/src/world/scene/index.js)（含 12 區 OSM Lazy Chunks、捷運、公車與高鐵站點）

---

## 二、與遊戲資料包的無環介面契約（DAG Virtual Modules）

為徹底避免資料包模組反向引用 `@engine/*` 時與全域設定發生 ESM 循環依賴（開機 TDZ 崩潰），[vite.config.js](file:///e:/antigravity/bread_world/vite.config.js) 將資料包注入拆分為 **5 個嚴格單向（DAG）虛擬模組**：

| 虛擬模組 | 引擎匯入點 | 資料來源 | 純引擎模式行為 |
| --- | --- | --- | --- |
| `virtual:game-pack-config`（**零外部 import 葉節點**） | [src/core/game-config.js](file:///e:/antigravity/bread_world/src/core/game-config.js) | `<pack>/game.json` | 回傳 `DEFAULT_GAME_CONFIG`（標題、起點 `(0,0)`、`default-hero`） |
| `virtual:game-pack-quests` | [src/world/quests/index.js](file:///e:/antigravity/bread_world/src/world/quests/index.js) | `<pack>/quests/*.{json,js}` | 回傳 `[]` |
| `virtual:game-pack-players` | [src/actors/player-models/index.js](file:///e:/antigravity/bread_world/src/actors/player-models/index.js) | `<pack>/player-models/*/index.js` | 回傳 `[]`（只載入 `default-hero`） |
| `virtual:game-pack-objects` | [src/world/objects/index.js](file:///e:/antigravity/bread_world/src/world/objects/index.js) | `<pack>/objects/*/index.js` | 回傳 `[]`（只載入共享地標） |
| `virtual:game-pack-npcs` | [src/world/npcs/index.js](file:///e:/antigravity/bread_world/src/world/npcs/index.js) | `<pack>/npcs/*/*/index.js` | 回傳 `[]` |

---

## 三、引擎分層與 `@engine/*` 公開匯入別名

資料包中的物件、NPC 與主角模型統一透過 `@engine/...`（由 Vite alias 映射至 `src/`）呼叫引擎 API，嚴禁使用跨層相對路徑（如 `../../../`）：

- `@engine/render/kit.js`：`toon()`、`basic({ color | map })`、`block()`、`flat()`、`plane()`、`outline()`、`canvasTex()`、`GRAD`
- `@engine/render/themes/index.js`：僅保留三種吉卜力主題（`ghibli`、`ghibli-4tone`、`ghibli-oil`）與雙 NPC 造型（`storybook`、`blocky`）
- `@engine/core/engine.js`、`@engine/core/collision.js`、`@engine/core/state.js`
- `@engine/world/registry.js`、`@engine/world/building-kit.js`、`@engine/world/interior-kit.js`、`@engine/world/npc-kit.js`
- `@engine/actors/player-models/registry.js`
