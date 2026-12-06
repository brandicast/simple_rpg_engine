# AI 助手協作守則（AGENTS.md）

**`simple_rpg_engine`** 是一個仿照 `wenzhotw/nccu100` 的「靠照片建模 AI 協作閉環」3D 空間引擎與遊戲專案（Three.js + Vite），全面採 **吉卜力三種風格**（手繪水彩預設、四階色塊、油畫厚塗），並將主程式引擎（`src/`）與遊戲專屬資料包（`game-packs/<pack-id>/`，由 `game-packs/active-pack.json` 或 `GAME_PACK` 指定）完全分離。

---

## 一、當使用者丟照片或 JSON 要求建模時，必須遵守：

1. **先讀規範**：動手前先讀 `docs/art-and-workflow/ART_STYLE.md`、`tools/docs/PHOTO_WORKFLOW.md` 與 `tools/docs/CONTENT_SPECS.md`。
2. **依資料包與四大分類放到正確位置（主程式請見 `src/README.md`，資料包規格見 `game-packs/README.md`，預設位於啟用資料包 `game-packs/<pack-id>/`）**：
   - 主角照片（`<pack>/photos-inbox/player/`）→ 使用 `npm run new-player -- <id> <中文名稱>` 建在 `<pack>/player-models/<id>/`（加上 `--engine` 可建於引擎共用的 `src/actors/player-models/<id>/`；可實作自訂 `animate(dt, playerState, rig)`，並讀取 `playerState.sprintBlend` 表現衝刺動態）。
   - 主要場景照片（`<pack>/photos-inbox/scene/`）→ 更新引擎共享的 `src/world/scene/`。
   - 場景物件（`<pack>/photos-inbox/models/<物件>/info.json`）→ 可執行 `npm run sync-inbox` 自動匯入 `<pack>/objects/<id>/`（使用 `@engine/...` 匯入引擎 API），或以 `npm run new-object -- <id> <中文名稱> [x] [z] [--category=...] [--interactive]` 建於資料包（加上 `--engine` 可建於共享底圖地標 `src/world/objects/<id>/`）。
   - 分區 NPC：
     - 完整規格／照片（`<pack>/photos-inbox/npcs/<資料夾>/info.json` 或 `<district>/<資料夾>/info.json`，支援單一物件與頂層 JSON 陣列 `[ {...}, {...} ]`）→ 執行 `npm run sync-inbox` 產在 `<pack>/npcs/<district>/<id>/`。
     - 批次簡易／試算表建立（`<pack>/photos-inbox/npcs/batch/*.{json,csv,tsv,xlsx}`）→ 執行 `npm run batch-npcs`（或啟動整合工坊 `npm run tools`／`npm run tool:batch-npcs`），提供 `name`、`gender`、`coords`、`facing`、`greeting`、`archetype`、選填 `appearance` 外表描述與選填 `animation` 動作（預設 `none` 無動作；支援 `none` / `idle` / `wave` / `nod` / `bounce` / `cheer` / `look`）。
3. **不要把照片當貼圖**：照片只能放在 `<pack>/photos-inbox/` 或各模組的 `photos/` 作為視覺參考，嚴禁 `TextureLoader` 或在程式裡 `import` 圖片檔。所有紋理與招牌必須用 `canvasTex()`、`hText()`、`vText()` 繪製平塗色塊。
4. **風格一致與材質規範**：只使用 `src/render/kit.js` 的 `toon()`、`basic({ color | map })` 與 `#2a2c4a` 描邊（`out`），禁止 `MeshStandardMaterial` 等寫實 PBR 材質；**禁止呼叫 `basic('#hex')` 純字串參數**（必須傳物件 `{ color: '#hex' }`）。
5. **模組隔離與精雕保護**：
   - 各物件、各 NPC 與各主角模型資料夾彼此獨立，不可互相 import；共用的建築工具放 `src/world/building-kit.js`，共用的 NPC／多輪對話工具放 `src/world/npc-kit.js`。
   - 若要對自動產生的 `index.js` 或 `interior.js` 做人工／AI 精雕，**務必移除首行 `// @generated-by-sync-inbox` 或 `// @generated-by-batch-npc` 註解**，避免下次執行同步或批次匯入時被覆寫或誤刪。
6. **JSON 規格與 NPC 互動原則**：
   - 所有 `info.json` 與批次 JSON 的 `facing` 一律使用 **`"e"`（東）／`"w"`（西）／`"s"`（南）／`"n"`（北）**（程式內部仍向後相容 `+x`/`-x`/`+z`/`-z`）。
   - `archetype` 支援：`human`（搭配 `gender`: `male` / `female` / `男生` / `女生` 與 `hairStyle`）、`cow`（乳牛）、`horse`（馬）、`pig`（小豬）、`panda`（熊貓）、`cat`、`dog`、`robot`、`plush`。
   - NPC 若沒有設定 `dialog.options`（或設為 `[]`），**不可強迫生出預設選項選單**；需要多輪對話時使用 `dialog.start` + `dialog.nodes` + `steps` + `options[].next` + `action: 'close' | 'teleport:X,Z' | 'mrt:ID' | 'enter:ID'`。
   - NPC 頭頂名字牌固定大字清晰且每幀朝向攝影機／玩家；對話視窗採「上方說話卡片＋下方獨立選項卡片」分離設計。
   - **任務系統與資料包設定**：任務定義集中於 `<pack>/quests/*.json`（詳見 `docs/architecture/QUEST_SYSTEM.md`），主角預設模型、出生座標／室內外樓層與主角的家定義於 `<pack>/game.json`；由 `src/systems/quests.js` 追蹤狀態並顯示於右上角可收合任務面板；玩家位置與樓層由 `src/core/save-store.js` 依 `saveNamespace` 持久化，配合 `src/ui/start-overlay.js` 提供首次開始／繼續上次位置／重新開始流程。可用 `npm run game-pack -- list|use|create` 或整合工坊切換／建立新遊戲資料包，亦可用 `npm run dev:engine` 測試純主程式參考模式。
   - **無環模組鐵則**：`virtual:game-pack-config` 為零外部 import 葉節點，嚴禁讓資料包設定載入器連帶靜態匯入依賴 `@engine/core/state.js` 或 `@engine/actors/player-models/registry.js` 的內容模組，否則將引發 ESM 循環依賴導致開機藍屏。
7. **先寫判讀再寫碼與完畢必驗**：在模組的 `README.md` 記錄外觀判讀、尺寸估算、配色、`cameraView` 與互動設計，再撰寫 `index.js`；完畢後執行檢查與建置。

---

## 二、當使用者要求開放／擴展新地區地圖或修改介面時，必須遵守：

1. **先讀分區標準流程**：動手前必讀 `docs/art-and-workflow/ZONE_WORKFLOW.md`，確保與全專案按需載入架構一致。
2. **依 OSM／Google Maps 實景完整建置圖資與道路立體感**：
   - 於 `src/world/scene/data/zones-manifest.js` 註冊分區（座標不重疊、含精準經緯度 `projection`），並由 `scripts/fetch-taipei-zones.mjs` 提取**道路、橋梁、河川水系、公園與林坡、大樓（含樓層高度、分類、窗格立面與 POI 店名）**與 **`shop=convenience` 便利商店**。
   - **台灣街景道路與 3D 立體人行道**：所有開放區域皆應透過 `zone-builder.js` 與 `street-furniture.js` 呈現立體凸起人行道（`0.08m` 緣石與連鎖磚／導盲磚）、排水溝／人孔蓋／交通標線／巷弄綠底人行道，以及路口柏油墊片、黃網狀線、斑馬線與防撞車阻。
3. **主要知名建築與地標一律擬真建模**：查詢該區真實地標、車站、校門或特色景點的網路照片與外觀描述，於 `src/world/objects/<id>/` 依賽璐珞硬規則建置獨立 3D 地標（必要時以 `replacesOsmIds` 替換原灰盒並對齊實景旋轉角度）。
4. **交通接駁、記憶體管理與離線保底**：
   - 於 `src/world/scene/zone-manager.js` 註冊 lazy chunk（保持 `MAX_LOADED_ZONES = 4` 確保四角相鄰分區不互踢，離開自動 `dispose()`），同步補齊對應的捷運／高鐵／客運或計程車轉乘站點與小地圖範圍。
   - 所有外部連線（氣象 API、OSM / Nominatim 查詢等）必須設有明確 timeout 與預設 fallback，**無法連線時絕不可阻塞或使程式黑屏／藍屏崩潰**。
5. **網路存取、`/iamgod` 管理面板與行動裝置相容**：
   - `vite.config.js` 預設監聽 `0.0.0.0`（`allowedHosts: true`），支援區網平板／手機連線自動啟用觸控模式（`touch-controls.js`）與行動全螢幕模式（`fullscreen.js` + `manifest.webmanifest`）。
   - 右側管理／傳送／氣象／視覺主題切換／物件清單面板僅於 URI 結尾為 **`/iamgod`**（支援任意前綴，如 `/prefix/iamgod`、`#/prefix/iamgod`）時顯示與啟用，預設 `/` 保持純淨畫面；任務編輯器、批次 NPC 匯入與建模工作台獨立置於 `tools/` 目錄下，不與主程式打包。
6. **版號遞增規範（單一事實來源 `src/core/version.js`）**：
   - 每次完成功能開發、修復或介面調整時，必須更新版號（格式 `vYYYY.MM.DD-rNN+<tag>`，代表日期與當日第幾次修訂＋辨識標籤），可執行 `npm run bump-version -- <tag> "<修改摘要>"` 自動依當日日期遞增 `rNN` 並記錄於 `APP_VERSION.history`。
7. **驗收命令（Windows PowerShell 5.1 請用 `;` 串接）**：
   ```powershell
   npm run sync-inbox; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   npm run batch-npcs; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   npm run check:engine; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   npm run check; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   npm run build:pages; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   npm run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   ```
   若只調整純主程式引擎或預設參考模型，請執行 `npm run build:pages` 同步更新 GitHub Pages 靜態頁（`docs/index.html`），並同步更新 `README.md`、`docs/player/USAGE.md` 與相關規範文件。
