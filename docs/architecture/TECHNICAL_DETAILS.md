# 主程式技術架構與實作細節（Technical Details）

本文面向接手開發與除錯的工程師，詳細紀錄 **`simple_rpg_engine`** 主程式的目錄分層、渲染／著色器設計、OSM 動態串流、物理碰撞、室內多樓層、任務／存檔系統與品質檢查機制。

---

## 一、技術棧與專案分層

- **執行環境**：Vite `^6.0.0` ＋ Three.js `^0.170.0`（純前端 ESM，無 React／Vue 框架依賴，Node.js v24）。
- **主程式與資料包分離（無環 DAG 介面）**：`vite.config.js` 將資料包注入拆分為 `virtual:game-pack-config`（**零外部 import 葉節點**）、`virtual:game-pack-quests`、`virtual:game-pack-players`、`virtual:game-pack-objects`、`virtual:game-pack-npcs`，避免資料包檔案反向引用 `@engine/core/state.js` 等造成 ESM 循環依賴；搭配 `--mode standalone` 可不載入任何資料包獨立啟動純引擎參考模式。
- **嚴格單向依賴分層**：
  - `src/main.js`：唯一應用組裝入口。負責掛載 `engine`、初始化主題與氣候、探索註冊所有物件／NPC／任務、建立主角與 HUD／StartOverlay，並驅動 `requestAnimationFrame` 主迴圈（同時掛載 `window.__world` 除錯／測試介面）。
  - `src/core/`：基礎引擎與橫切服務（渲染器、大氣氣象、碰撞、全螢幕、`/iamgod` 路由、`game-config.js`、輸入、室內房間管理、存檔、全域狀態、版號）。
  - `src/render/`：共用卡通材質工坊（`kit.js`）、吉卜力三種風格定義（`themes/{ghibli,ghibli-4tone,ghibli-oil}.js`）與 `EffectComposer` 後處理管線（`postprocess.js`）。
  - `src/world/`：世界內容層，含共享主場景與 12 區 lazy chunk（`scene/`）、建築套件（`building-kit.js`）、室內套件（`interior-kit.js`、`interior-props.js`）、NPC 套件與外表解析（`npc-kit.js`、`npc-appearance-parser.js`）、共享地標（`objects/*`）與資料包掛載器（`npcs/index.js`、`quests/index.js`）。
  - `src/systems/`：`interact.js`（室外／室內／NPC 靠近與 `[E]` 互動編排）、`quests.js`（任務狀態機）與 `npc-director.js`（NPC 前置出現與完成任務移動調度）。
  - `src/actors/`：`player.js`（移動物理、衝刺 VFX、主角材質隔離）與預設參考模型 `player-models/default-hero/`。
  - `src/ui/`：`hud.js`、`minimap.js`、`quest-panel.js`、`start-overlay.js`、`touch-controls.js`、`styles.css`。

---

## 二、核心渲染引擎與吉卜力三主題著色器設計（`src/core/engine.js` & `src/render/kit.js`）

### 1. 引擎基礎參數與行動／平板效能分級
- `WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })`，支援按鍵 `P` 即時截圖匯出。
- `outputColorSpace = THREE.SRGBColorSpace`、`toneMapping = THREE.ACESFilmicToneMapping`（`toneMappingExposure = 1.08`）、`PCFSoftShadowMap`。
- **行動／平板效能分級（`isCompactPerformanceDevice()`）**：偵測觸控／小尺寸平板或低核心裝置時，自動將主渲染 `pixelRatio` 上限收斂至 `1.35`（桌機 `1.85`）、陰影貼圖調為 `1024×1024`（桌機 `2048×2048`）、後處理 `EffectComposer` pixelRatio 上限 `1.2`（桌機 `1.5`）並將 GodRays 權重減半。
- 天空穹頂（`skyDome`）採 1800m 半徑 `BackSide` 漸層 `ShaderMaterial`（支援太陽瑞利／米氏散射、地平線輝光，以及在 `shinkai` 主題下零額外 draw call 的程式化 3-octave 積雲、高空卷雲與飛機雲），由 `atmosphere.js` 依時間與即時天氣動態插值。

### 2. 共用材質、獨立主角管線與暖色 NPC 著色器 Hook（`src/render/kit.js` & `src/actors/player.js`）
- `GRAD`：256×1 `THREE.DataTexture`，切換主題時直接覆寫 `GRAD.image.data`（支援 `shinkai`、`ghibli`、`ghibli-oil` ramp）並標記 `needsUpdate = true`，免重建任何 Mesh。
- **三軌分離的漸層與描邊資源**：
  - **世界環境**：`GRAD`、`OUT`、`ENV_LINE_OUT`、`CHAR_OUT`（隨世界主題切換調整可見度與色票）。
  - **主角專屬獨立資源**：`PLAYER_GRAD` 與 `PLAYER_OUT`（永不被 `applyRenderTheme()` 覆寫）；`player.js` 的 `isolatePlayerMaterials()` 會於複製材質時主動重設 `onBeforeCompile` 與 `customProgramCacheKey` 清除從 `toon()` 繼承的主題著色器，還原 `baseColor` 並只保留 `setPlayerEnvCompensation()` 的日夜補光，使主角在任一世界風格下保持完全獨立一致的外觀（並支援 `?player=` 與 `simple_rpg_engine.player_model.v1` 獨立記憶）。
  - **NPC 統一暖亮資源**：`NPC_WARM_GRAD`、`NPC_WARM_OUT`、`toonNpc()`／`toonNpcMapped()`（透過 `uNpcWarm > 0.5` 繞過冷陰影與 4-tone 色塊扭曲，以暖奶油蜜桃陰影與柔和暖金 Rim Light 呈現統一溫潤畫風）。
- `THEME_SHADER_UNIFORMS`：全域共用 uniform 物件，所有 `MeshToonMaterial` 皆透過 `applyThemeShaderHook(mat)`（`customProgramCacheKey = () => 'simple-rpg-engine-toon-theme-v6'`）注入 `onBeforeCompile`：
  - **Vertex Shader**：計算並傳遞世界空間法線 `vBwWorldNormal` 與世界空間位置 `vBwWorldPos`（支援 `USE_INSTANCING`）。
  - **Fragment Shader 分支**：
    - `uNpcWarm > 0.5`（全系統統一 NPC）：忽略冷色主題陰影與後製色帶，改以暖桃奶油陰影、暖金邊緣光與暗部暖托底維持統一溫暖明亮外觀。
    - `uCraftzMode > 0.5`（`ghibli-4tone`）：依 `dot(normalize(vBwWorldNormal), normalize(uSunDir))` 結合 Three.js 陰影遮罩算出 `effBright`，對照 `uCraftzThresholds`（`[0.6, 0.35, 0.001]`）取 `uCraftzColors[0..3]`，若帶 `USE_MAP` 貼圖（窗格、招牌、道路標線）則以比例染色保留文字／標線細節，並乘上日夜環境光補償 `uCraftzEnvTint * uCraftzEnvBrightness`。
    - `shinkai` / `ghibli` / `ghibli-oil`：套用雙軌 Rim Light、陰影冷暖染色（`uGhibliShadowTint` / `uShadowTintStrength`）、高光暖染（`uHighlightBoost`）、4 階油畫色帶增強（`uOilBandBlend`）、螢幕空間手繪筆觸雜訊（`bwBrushNoise`）；在 `shinkai`（`uShinkaiFactor > 0`）另加上世界空間低頻牆面變化、隨即時天氣 `uWetness` 切換之柏油掠射光澤／雨天濕地反光（`uRoadSheen`），以及距離感知空氣透視（`uAerialColor` / `uAerialStrength`）。
- **重要技術防護（`materialCraftzMap` WeakMap）**：
  - `THREE.Material.prototype.clone()` 會使用 `JSON.parse(JSON.stringify(source.userData))` 深度拷貝 `userData`，導致裡面若放 `THREE.Color` 實例會退化成純數字陣列（曾導致主角材質克隆後啟動崩潰）。
  - 因此每個材質的 `THREE.Color[4]`（`craftzColors`）一律儲存在 `src/render/kit.js` 模組私有的 `materialCraftzMap = new WeakMap()` 中，且 `buildCraftzColorMap4` 與 `isolatePlayerMaterials` 皆會驗證 `isColor` 並清除 `userData.craftzColors`。

### 3. 後處理管線（`src/render/postprocess.js`）
- 採用 `EffectComposer` + `RenderPass` + `UnrealBloomPass` + 自訂 `WatercolorPostShader` (`ShaderPass`) + `OutputPass`。
- `WatercolorPostShader` 支援可調權重的 GPU **4 象限 Kuwahara 油畫濾鏡**（`uKuwaharaStrength`）、螢幕空間 **GodRays 丁達爾光束**（`uGodRaysStrength`）、**橫向電影鏡頭光暈與散景鬼影**（`uLensFlareStrength`）、邊緣微幅色散（`uChromaticStrength`）、可調暖光／冷影分級與飽和度、邊角暈影及冷壓水彩紙紋（`uPaperStrength`）；`render()` 具 `try/catch` 自動降級為 `renderer.render()`，避免 WebGL 環境異常導致黑屏。

---

## 三、動態大氣、日夜循環與離線保底（`src/core/atmosphere.js` & `weather-gateway.js`）

- **Open-Meteo 即時串接**：`weather-gateway.js` 透過 `AbortController` 限制 timeout 並快取於記憶體；**任何網路逾時或斷線都立即退回 `getFallbackTaipeiWeather()`**，絕不阻塞渲染。
- **日夜軌道與主角恆定亮度**：太陽／月亮依臺北時鐘（`Asia/Taipei`）計算軌道位置並同步更新 `updateSunTarget()` 與 `updateThemeLightUniforms()`；夜間降低環境亮度時，`setPlayerEnvCompensation()` 會動態提高主角 `emissiveIntensity`（最高補償至約 `0.45`，並設 `receiveShadow = false`），確保角色在黑夜或雨天皆清晰可辨。

---

## 四、12 大生活圈按需串流、GPS 投影、邊界防護與台灣街景系統

### 1. GPS 投影、多城市錨點與未開放邊界防護（`src/world/scene/data/zones-manifest.js` & `src/core/collision.js`）
- 台北八大生活圈共用 `TAIPEI_ORIGIN`（大安區民輝公園：`lat: 25.039563, lon: 121.535034`, `offsetX: 0, offsetZ: 0`），其中 `ntut` 與 `daan` 銜接；文山五區（`taipei-zoo` `[3792, 4976, 4282, 4960]`、`xiuming-dacheng` `[3792, 4472, 4960, 5605]`、`nccu` `[3720, 4472, 5605, 6240]`、`nccu-ahs` `[4472, 5360, 5460, 6010]`、`nccu-es` `[4472, 5360, 6010, 7200]`）零縫隙相鄰互通，從動物園經新光路二段／一段直達政大、操場、北政國中、政大實小、清溪綠地與政大附中，並支援文山區 6 站公車網路接駁。
- 台中兩區採用 `TAICHUNG_ORIGIN`（`offsetX: -3000, offsetZ: 16000`）、高雄高鐵左營站採用 `KAOHSIUNG_ORIGIN`（`offsetX: -3000, offsetZ: 25000`）、屏東科技大學採用 `PINGTUNG_ORIGIN`（`offsetX: 3000, offsetZ: 32000`）。
- 透過 `clampPointToModeledZones()` 與 `getZoneOuterBoundarySegments()`，室外碰撞會自動將主角限制於已開放生活圈範圍內（相鄰分區交界保持暢通），並於 `zone-builder.js` 在臨接未開放區域的外緣自動建置警戒護欄與界樁。全圖不建置 3D 山峰，遠景改以平緩綠地呈現。
- 台中兩區（`taichung-hsr`、`tunghai`）採用 `TAICHUNG_ORIGIN`（以高鐵台中站偏移 `offsetX: -3000, offsetZ: 16000` 為基準 1:1 公尺投影），使跨縣市地圖在同一座標系共存而不互相干擾。

### 2. Lazy Chunk Streaming（`src/world/scene/zone-manager.js`）
- `ZONE_LOADERS` 將 7 個 `data/zones/*.json` 拆分為 Vite 獨立動態 chunk。
- 參數：`LOAD_MARGIN = 260` 公尺、`UNLOAD_MARGIN = 780` 公尺、`MAX_LOADED_ZONES = 4`（保護腳下所在分區不被鄰區驅逐）。
- 離區卸載時呼叫 `entry.built?.dispose?.()` 釋放 GPU 幾何與材質，並呼叫 `removeZoneCollision(zoneId)` 移除分區碰撞盒。

### 3. OSM 街景建造器與台灣街景微細節（`src/world/scene/zone-builder.js`、`street-furniture.js`、`taiwan-street-details.js`、`convenience-stores.js`）
- 支援高架 `0.08m` 立體人行道（含緣石蓋板、導盲磚與防撞車阻）、帶瀝青補丁與微裂縫的柏油馬路與台灣交通標線（雙黃線、白虛線、箭頭、紅線、巷弄綠底人行道、黃網狀線、斑馬線）、依 `replacesOsmIds` 自動隱藏被地標取代的 OSM 灰盒，以及自動化便利商店擬真門市建立。
- `taiwan-street-details.js` 以 `mergeGeometries` 批次合併生成建築 1F 遮雨棚、2F+ 鐵窗與冷氣室外機、直式突出招牌、屋頂不鏽鋼圓筒水塔與鐵皮加蓋、台電電線桿與單一 `LineSegments` 懸垂電線（catenary wires），以及樣本巷弄綠植盆栽與機車剪影，離區卸載時一併釋放幾何記憶體。

---

## 五、物理碰撞、室內多樓層與 NPC 系統

- **分區碰撞隔離（`src/core/collision.js`）**：支援室外世界與多個室內空間各自獨立的 `CollisionWorld`（含 `boxC`、`circC`、`polyC`、屋頂高度 `heightAt` 與依 `tag` 分區卸載）。移動時將位移拆成 `substeps`（每步 `<= 0.75m`）防止高速衝刺穿牆。
- **室內多樓層與自訂擺設（`src/core/rooms.js`、`src/world/interior-kit.js`）**：按需建置房間獨立 `THREE.Scene`；室內不建樓梯，一律於大樓外部入口選單選擇 `1F`～`NF`／`RF` 進入，且每一層皆設置出口直接返回大樓門口進入點；以 `getRoomCameraBounds()` 限制室內相機不穿牆，並把玩家現場擺設存入 `localStorage` (`<saveNamespace>.interior_props.<roomId>`)。
- **NPC 系統（`src/world/npc-kit.js`、`src/world/vrm-npc.js`、`src/world/glb-npc.js`、`src/world/npc-tone.js` & `src/world/npc-appearance-parser.js`）**：
  - 三造型切換（`vrm` 統一暖亮動漫／GLB 角色／動物／單車騎士，全主題預設 / `storybook` 吉卜力繪本圓潤版 / `blocky` 積木版）＋ `8` 種動作狀態（批次預設 `none`）。
  - 全員關閉 `receiveShadow` 避免建築與自陰影造成臉部黑斑，並透過 `npc-tone.js`（`normalizeWarmSkinHex`、`liftWarmColorHex`、`createWarmSkinLiftedTexture`）將偏深膚色與臉部貼圖正規化為溫暖明亮膚色，搭配 `NPC_WARM_GRAD`、`uNpcWarm` 與統一 MToon 暖光參數確保畫風一致。
  - VRM／GLB 管線採 8 款未合併 VRoid 原型智慧分派（`selectVrmVariant` / `detectNpcRole`）、離屏 Canvas 亮度正規化部位換色（`createRecoloredTexture`）、原生骨骼外掛 3D 配件、`glb-npc.js`（貓狗動物、含 `Idle`/`Walk` 骨骼動畫的長輩模型、3D 腳踏車＋VRM 騎士踩踏與 `toonNpc()`／`toonNpcMapped()` 卡通化）、85m 距離懶載入（`storybook` 佔位＋`vrmLoadToken` 防競態），以及 `> 75m` 停止更新、`> 30m` 或行動裝置跳過 `springBoneManager` 運算。
  - 自然語言解析器可從中文／英文描述抽取色彩、髮型、服裝、體型與配件，並將 `lat`/`lon` 經緯度自動投影為遊戲 `(X, Z)` 座標。

---

## 六、遊戲資料包分離、任務引擎、自動存檔、`/iamgod` 路由與行動裝置適配

- **主程式與遊戲資料包分離（`game-packs/<pack-id>/` + `vite.config.js` `virtual:game-pack`）**：`scripts/lib/game-pack-config.mjs` 解析目前啟用資料包（預設由 `game-packs/active-pack.json` 或 `GAME_PACK` 環境變數指定），透過 Vite `virtual:game-pack` 與 `@engine`/`@game-pack` 別名動態匯入該資料包的 `game.json`（遊戲名稱、主角預設模型、出生座標／室內外樓層、主角的家）、`quests/*.json`、`npcs/`、`objects/`、`player-models/`，而引擎底圖地標保留於 `src/world/objects/` 供所有遊戲共用。
- **任務引擎（`src/systems/quests.js` + `src/world/quests/index.js`）**：從 `virtual:game-pack` 載入資料包任務定義（純 JSON 或 JS），支援 `talk_npc`、`talk_npc_any`、`visit_zone`、`visit_zone_any`、`visit_coords`、`enter_room`、`interact`、`custom` 共 8 種目標，狀態依 `saveNamespace` 存於 `<saveNamespace>.quests.v1`。
- **存檔系統（`src/core/save-store.js`）**：以節流條件寫入 `<saveNamespace>.save.v1`（`posDelta >= 0.35m` 或關鍵事件強制存檔），在 `beforeunload` 與 `visibilitychange` 自動儲存；配合 `start-overlay.js` 依資料包設定與裝置顯示專屬操作說明。
- **`/iamgod` 路由支援（`src/core/god-mode.js` + `vite.config.js`）**：前端判斷 `pathname` 或 `hash` 去尾斜線後 `.endsWith('/iamgod')`；Vite 開發與預覽伺服器透過 `godRouteFallbackPlugin()` 改寫任何 `/.../iamgod` 請求至 `/index.html` 並修正相對資產路徑。
- **行動裝置自動橫向、偽全螢幕與誤彈軟鍵盤防護（`src/core/fullscreen.js` + `src/core/input.js` + `src/ui/styles.css`）**：偵測行動裝置後優先嘗試 `screen.orientation.lock('landscape')`，若物理視口仍為直向則自動啟用 `body.mobile-auto-landscape` 90° CSS 旋轉並透過 `mapClientDeltaToStage` / `mapClientOffsetFromRectCenter` 同步轉換鏡頭、搖桿、小地圖與 3D 射線座標；平板／手機優先以 `position: fixed` 偽全螢幕滿版配置避免跳出系統退出全螢幕懸浮按鈕。

---

## 七、版號制度與靜態檢查規則

- **單一事實來源**：[src/core/version.js](../../src/core/version.js)（格式 `vYYYY.MM.DD-rNN+<tag>`），由 `npm run bump-version -- <tag> "<摘要>"` 自動依台北日期遞增修訂次數並保留歷史清單。
- **自動化合規檢查（`npm run check` / [scripts/check.mjs](../../scripts/check.mjs)）**：同時驗證共享引擎目錄（`src/world/objects`、`src/actors/player-models`、`src/world/scene`）與目前啟用資料包（`game.json`、`objects/`、`npcs/`、`player-models/`、`quests/*.json`）是否具備必要檔案（`index.js`、`README.md`、`photos/`）、命名合規（kebab-case slug）、零跨模組互引，以及嚴禁 PBR 材質、`TextureLoader` 與圖片 `import`。
