# `simple_rpg_engine` 工程技術復盤與避坑指南（Lessons Learned）

> 本文件整理本專案開發與架構演進過程中實際遭遇的技術故障、根本原因與最終解法，供後續開發與 AI 協作直接避開已知地雷。

---

## 1. ESM 循環依賴＋TDZ 導致開機藍屏（`virtual:game-pack` 拆分為 DAG）

### 症狀
- 將資料抽離為獨立 `game-packs/<pack-id>/` 後，執行 `npm run check` 與 `npm run build` 皆成功，但瀏覽器載入後只剩 HTML 背景色（藍屏，無法掛載遊戲與 Start Overlay）。

### 根本原因
- 原本 `vite.config.js` 將所有資料包內容集中在單一虛擬模組 `virtual:game-pack` 匯出，而 `src/core/game-config.js` 在模組頂層匯入了 `virtual:game-pack`。
- 同時，資料包內的模組（例如 `npc-park-cyclist/index.js` 匯入 `@engine/core/state.js`、`plush-bear/index.js` 匯入 `@engine/actors/player-models/registry.js`）又反向依賴主引擎核心模組，而核心模組再讀取 `GAME_CONFIG`。
- 這形成 **ESM 頂層靜態循環依賴**，在模組求值階段觸發 Temporal Dead Zone（TDZ，`Cannot access 'GAME_CONFIG' before initialization`），導致整個啟動流程在掛載 UI 前中斷。

### 解法與守則
1. **將單一虛擬模組拆為嚴格有向無環圖（DAG）的 5 個虛擬模組**：
   - `virtual:game-pack-config`：純 JSON 設定（零外部模組匯入，作為依賴樹最底層）
   - `virtual:game-pack-quests`
   - `virtual:game-pack-players`
   - `virtual:game-pack-objects`
   - `virtual:game-pack-npcs`
2. **各引擎子系統只匯入對應的虛擬模組**（`src/core/game-config.js`、`src/world/quests/index.js`、`src/actors/player-models/index.js`、`src/world/objects/index.js`、`src/world/npcs/index.js`）。
3. **純引擎獨立模式**：提供 `--mode standalone`（`npm run check:engine` / `npm run build:engine` / `npm run dev:engine`），確保主程式在不依賴任何資料包時也能獨立編譯與啟動。
4. **驗收教訓**：`check` 與 `build` 通過只代表打包成功；凡涉及模組邊界、虛擬模組或匯入路徑異動，**必須在真實瀏覽器開啟預覽並確認 Console 零未捕獲錯誤與畫面成功掛載**。

---

## 2. Three.js `Material.clone()` 與 `userData` 序列化陷阱

### 症狀
- 導入四階色塊／多風格材質系統後，程式在建立模型或複製材質時發生開機藍屏崩潰（對應 `v2026.11.27-r08`）。

### 根本原因
- Three.js 在執行 `Material.clone()` 時會對 `material.userData` 進行 `JSON.stringify` / `JSON.parse` 深拷貝。
- 若把不可安全序列化的物件、Three.js 實例、函式或特定自訂色票狀態（如原本掛在 `userData.craftzColors` 上的資料結構）直接塞進 `material.userData`，會在 `clone()` 階段炸出序列化錯誤。

### 解法與守則
- **改用外部 `WeakMap` 關聯材質與衍生視覺資料**，讓材質本身保有輕量乾淨的狀態，同時在物件被銷毀時也能配合 GC 回收。
- **守則**：`mesh.userData` / `material.userData` 只放純原始型別（字串、數字、布林）或確定可 `JSON.stringify` 的簡單設定物件；需要追蹤實體參照或執行期緩衝資料時一律使用 `WeakMap`。

---

## 3. 共用材質契約（`basic({ color | map })`）與資源耦合

### 症狀
- 早期曾混用 `basic('#hex')` 字串參數或不同風格共用同一份 geometry／material 狀態；在擴充或精簡視覺風格（7 種風格收斂為吉卜力 3 種風格）時，容易出現材質參數格式錯亂或邊界資源未正確釋放。

### 解法與守則
- `src/render/kit.js` 嚴格統一呼叫契約：`basic({ color | map })` 必須傳入設定物件，禁止純字串 `basic('#hex')`，並透過 `scripts/check.mjs` 自動化檢查阻擋違規。
- 禁用 `MeshStandardMaterial` 等 PBR 材質與 `TextureLoader` 載入外部照片貼圖，全部統一走 `toon()`、`basic()` 與動態繪製的 `canvasTex()` / `hText()` / `vText()`。
- 視覺主題收斂至吉卜力三種風格（手繪水彩預設、四階色塊、油畫厚塗），減少分支並提高切換穩定度。

---

## 4. 行動裝置、iPad Safari 全螢幕與自動橫屏座標錯亂

### 症狀與成因
1. **軟鍵盤或輸入框彈出後畫面跑版**（`v2026.11.27-r02`）：開啟對話或管理輸入時觸發瀏覽器 viewport 捲動／縮放。
2. **自動橫屏旋轉與安全區錯位**（`v2026.11.29-r12`）：行動裝置偵測與旋轉容器沒有正確對齊 `visualViewport` 與 safe-area inset，導致畫面跑出可視區域、左邊虛擬搖桿與小地圖遮擋或偏移。
3. **iPadOS Safari 系統全螢幕左下角出現無法隱藏的關閉圖示**（`v2026.11.29-r14`）：呼叫 Fullscreen API 時，瀏覽器強制在左下角顯示「退出全螢幕」系統懸浮鈕，剛好壓到左下角方向搖桿。

### 解法與守則
1. **CSS 偽全螢幕（Full-window Layout）優先**：改用 `position: fixed` 與動態可視區域高度／寬度鋪滿視窗，不強觸發系統層級硬體全螢幕，從根本避免 Safari 左下角浮出關閉按鈕遮擋搖桿。
2. **以 `visualViewport` 校正橫屏容器與觸控方向映射**：依螢幕比例響應式調整左／右控制鍵尺寸、將小地圖移至方向控制區上方，以及依手機／平板寬度動態調整對話卡片與字體大小。
3. **非必要不暴露除錯資訊**：真實世界 GPS 座標僅在 `/iamgod` 管理模式下顯示，避免佔用一般行動裝置玩家的左上角畫面空間。
4. **輸入焦點衛生**：觸發虛擬鍵盤時配合 `inert` 與 `blur()` 收尾，避免焦點殘留鎖死搖桿或快捷鍵。

---

## 5. OSM 圖資、手建地標、公車站與分區邊界衝突

### 症狀與成因
1. **灰盒建築與精雕地標重疊**：從 OSM 匯入的建築與手工建模地標同時存在於相同座標。
2. **規劃中站點誤建**：將尚未興建／規劃中的「政大環狀線站（`Y01A`）」建入正式交通系統（`v2026.11.29-r15` 取消）。
3. **公車站與校園建築重疊、OSM 道路／校地邊界缺失**：萬興國小、大成高中、政大附中等處發生站點座標撞進建築或道路未涵蓋秀明路／動物園到政大路段（`v2026.11.29-r07`、`r11`、`r15`）。
4. **建築高度失真**：大樓高度寫死或比例不一致，與樓層資訊脫鉤（`v2026.11.29-r08`）。

### 解法與守則
1. **單一替換機制（`replacesOsmIds`）**：手工建模地標（`src/world/objects/<id>/`）宣告 `replacesOsmIds`，載入分區時自動隱藏對應 OSM 灰盒並依實景旋轉角度對齊。
2. **動態樓高估算**：依 OSM 樓層資料估算樓高（`floors * 3.1m`）並自動調整建築量體，取代寫死高度。
3. **只建現實存在且座標校正過的交通節點**：公車站／捷運站僅限當區真實接駁點並與建築 collider 做淨空檢查；分區 `zones-manifest.js` 的經緯度投影（`projection`）與 `boundary` 先對照實景與 OSM 範圍再補齊街道家具（`0.08m` 凸起人行道、綠底標線、斑馬線）。
4. **記憶體邊界守門**：維持 `MAX_LOADED_ZONES = 4` 的 lazy chunk 策略並保護玩家所在分區不被互踢，離開遠離分區即執行 `dispose()`，防止行動裝置記憶體爆量與交界閃現。

---

## 6. 室內空間設計簡化與工程預設字串外洩

### 症狀與成因
1. **室內樓梯操作繁瑣**：早期在建築內部設置樓梯實體讓玩家走動換層，在 3D 第三人稱＋行動裝置搖桿下極易卡住或誤觸（`v2026.11.28-r04`）。
2. **介面露出工程術語「Default」與「全部大樓」**：系統內部預設空間名稱直接渲染在 UI 與清單上，影響玩家體驗（`v2026.11.29-r09`）。

### 解法與守則
- **移除室內樓梯實體，改為樓層選單直選／一鍵返回門外**，大幅降低室內碰撞與攝影機穿牆問題。
- **UI 呈現層過濾內部識別字**：`Default` 空間與「全部大樓」分類在一般玩家介面完全隱藏，只保留玩家能理解的語意名稱。

---

## 7. 資料包分離、工具動態讀取與自動生成碼保護

### 症狀與成因
1. **工具寫死路徑**：將任務、NPC、物件抽離至 `game-packs/<pack-id>/` 後，若工具伺服器只在啟動時快取檔案路徑或寫死舊路徑，切換或新建資料包會讀寫錯誤目標。
2. **手改程式碼被批次工具覆蓋**：`sync-inbox` 與 `batch-npcs` 會重新生成標準模組，若無保護標記，人工微調後的模型檔容易被覆寫。

### 解法與守則
1. **Per-request 動態解析啟用資料包**：`tools/studio/` 與各 CLI 腳本每次操作透過 `scripts/lib/game-pack-config.mjs` 解析目前啟用的 `active-pack.json`（或 `GAME_PACK` 環境變數），確保新建／切換資料包後不重啟工坊也能即時切換讀寫目標。
2. **自動生成防護註解**：自動產出檔案首行標記 `// @generated-by-sync-inbox` 或 `// @generated-by-batch-npc`；一旦要進行人工或 AI 精雕，必須移除該首行註解。
3. **純資料任務與條件解鎖**：任務集中為純 JSON（`<pack>/quests/*.json`），與 NPC 出現條件（`appearAfterQuests`）、發起門檻（`giverNpcId`）解耦，無須為新增劇情寫死引擎邏輯；批次匯入工作區快取鍵也全面改用相對於資料包的路徑。

---

## 8. Windows PowerShell 與跨平台命令地雷

### 症狀
- 本專案主要於 Windows PowerShell 5.1 開發環境運行，使用 POSIX 習慣的 `&&` 串接命令或未相容平台差異的路徑別名會直接報錯或中斷驗證腳本。

### 解法與守則
- PowerShell 5.1 驗收命令統一使用 `; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }` 串接，確保任何一步失敗立即停止。
- Node 腳本與 `vite.config.js` 的別名（如 `@engine`、`@game-pack`）一律以 `path.resolve` / POSIX 正規化處理，避免 Windows 反斜線導致虛擬模組或動態掃描比對失敗。
