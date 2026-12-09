# `simple_rpg_engine` 主程式引擎說明（`src/`）

`src/` 是與具體遊戲內容完全解耦的 **3D 實景探索遊戲引擎**（Three.js + Vite），只保留核心渲染管線、物理碰撞、室內多樓層房間、任務執行引擎、吉卜力三風格主題切換、台灣 12 大實景生活圈底圖（25 座公共地標與道路）以及最基本的預設參考模型。

---

## 一、主程式獨立運行（不依賴任何遊戲資料包）

即使完全移除或清空 `game-packs/`，主程式依然可以透過內建的預設參考模型獨立啟動、檢查與建置：

```powershell
npm run dev:engine      # 以純引擎參考模式啟動本機開發伺服器（vite --mode standalone）
npm run check:engine    # 僅檢查主程式引擎目錄與美術規範（0 違規）
npm run build:engine    # 建置純主程式參考版至 dist/
npm run build:pages     # 建置純主程式參考版至 docs/index.html（供 GitHub Pages 展示）
```

- **預設參考主角**：[src/actors/player-models/default-hero/](./actors/player-models/default-hero/index.js)
- **預設參考建築物件**：[src/world/objects/sample-pavilion/](./world/objects/sample-pavilion/index.js)（大安區民輝公園涼亭）
- **共享台灣底圖地標**（25 座）：[src/world/objects/](./world/objects/index.js) 與 [src/world/scene/](./world/scene/index.js)（含 12 區 OSM Lazy Chunks、捷運、公車與高鐵站點）

---

## 二、與遊戲資料包的多包按需載入架構（Lazy Virtual Modules）

為確保遊戲大廳首頁（[src/entry.js](./entry.js) ➔ [src/ui/landing-page.js](./ui/landing-page.js)）輕量快速載入，並徹底避免資料包模組反向引用 `@engine/*` 時發生 ESM 循環依賴，[vite.config.js](../vite.config.js) 將資料包注入拆分為 **三個層級的虛擬模組**，由零外部依賴的 [src/core/pack-runtime.js](./core/pack-runtime.js) 在啟動 [src/main.js](./main.js) 前注入選定資料包：

| 虛擬模組 | 引擎匯入點 | 資料來源 | 行為 |
| --- | --- | --- | --- |
| `virtual:game-pack-catalog` | [src/entry.js](./entry.js) | `game-packs/packs.json`＋各上架包摘要 | 提供大廳卡片清單與動態載入函式 `loadPackMeta(id)` / `loadPackContent(id)`（純引擎模式為 `forceSinglePack: true`） |
| `virtual:game-pack-meta/<id>`（**純 JSON 葉節點**） | `loadPackMeta(id)` ➔ [src/core/game-config.js](./core/game-config.js) | `<pack>/game.json` | 動態載入選定遊戲包的設定（`DEFAULT_GAME_CONFIG` 作為保底） |
| `virtual:game-pack-content/<id>` | `loadPackContent(id)` ➔ `quests/`、`player-models/`、`objects/`、`npcs/` | `<pack>/{quests,player-models,objects,npcs}/` | 玩家點選該遊戲包後才動態下載該包的獨立 chunk |

---

## 三、引擎分層與 `@engine/*` 公開匯入別名

資料包中的物件、NPC 與主角模型統一透過 `@engine/...`（由 Vite alias 映射至 `src/`）呼叫引擎 API，嚴禁使用跨層相對路徑（如 `../../../`）：

- `@engine/render/kit.js`：`toon()`、`basic({ color | map })`、`block()`、`flat()`、`plane()`、`outline()`、`canvasTex()`、`GRAD`
- `@engine/render/themes/index.js`：僅保留三種吉卜力主題（`ghibli`、`ghibli-4tone`、`ghibli-oil`）與雙 NPC 造型（`storybook`、`blocky`）
- `@engine/core/engine.js`、`@engine/core/collision.js`、`@engine/core/state.js`
- `@engine/world/registry.js`、`@engine/world/building-kit.js`、`@engine/world/interior-kit.js`、`@engine/world/npc-kit.js`
- `@engine/actors/player-models/registry.js`
