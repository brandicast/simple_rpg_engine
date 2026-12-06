# 新開放地區地圖開發規範（ZONE_WORKFLOW.md）

當使用者要求「開放／新增某一地區地圖」時，AI 助手必須依照本文件流程完整建置該生活圈，不可僅放置孤立建築或空白地面。

---

## 1. 圖資範圍規劃與座標投影（`src/world/scene/data/zones-manifest.js`）

1. **查詢真實 GPS 經緯度**：透過 OpenStreetMap / Nominatim / Google Maps 確認該地區中心與邊界。
2. **決定座標投影（`projection`）**：
   - **大台北地區**：直接沿用預設 `TAIPEI_ORIGIN`（原點為大安區民輝公園 `25.039563, 121.535034`，`1:1` 公尺投影）。
   - **外縣市地區**（例如台中烏日／東海大學）：在該區加上獨立 `projection: { lat, lon, offsetX, offsetZ }`，以當地真實尺度 `1:1` 映射至不與其他城市重疊的遠距錨點，同時同步擴大 `src/core/state.js` 的 `worldBounds` 與 `src/world/scene/index.js` 的海洋底板大小。
3. **擴充左下角小地圖**：檢查 `src/ui/minimap.js` 的拖曳邊界與縮放階級（`ZOOM_LEVELS`），確保能平順拖曳俯視新區域，並在未建置空白處維持「`尚未建模`」標示。

---

## 2. 實景街道、地形、大樓與便利商店自動抓取（`scripts/fetch-taipei-zones.mjs`）

執行 `node scripts/fetch-taipei-zones.mjs --only=<zone-id>` 下載 OSM 圖資，確認該區包含以下完整圖層（交由 `src/world/scene/zone-builder.js` 自動渲染與釋放記憶體）：
1. **道路網與橋梁（`roads`）**：主次幹道、巷弄、親水步道／階梯（`steps`/`path`），並保留平面橋梁（`isBridge: true`）繪製橋面與護欄；自動過濾地下道與跨路衝突建物。

### 馬路標線與人行道材質規範（`zone-builder.js` ＋ `street-furniture.js`）
所有地區道路與步道嚴禁只鋪設純色方塊或未帶 UV 的灰色平面，一律必須透過 `buildTexturedRibbonMesh()` 沿道路方向映射 UV 並搭配 `MeshToonMaterial({ map: canvasTex(...), gradientMap: GRAD })`（禁止 `TextureLoader` 與 PBR 寫實材質），並參照 Google Maps／台灣真實街景繪製完整交通標線與人行道：

| 道路分級 / 條件 | 材質鍵 / 貼圖規格 | 高度 `y` 與 UV 循環長度 | 視覺特徵（台灣實景交通標線、立體人行道與路邊細節） |
| --- | --- | --- | --- |
| **立體高架人行道＋緣石**（`width >= 9m` 非橋梁兩側 `buildRaisedSidewalkMeshes`） | `sidewalkTop`（`256×128`）＋`sidewalkCurb`（`128×64`） | `y = 0.08m` 立體凸起、`tileLength = 4.2` | 錯縫人行道方磚、花崗岩路緣蓋板、連續黃色導盲磚、垂直水泥緣石與 `#2a2c4a` 上緣描邊（於路口自動退縮） |
| **主要幹道**（`width >= 11m`） | `major`（`512×512`） | `y = 0.015`、`tileLength = 14` | `#3a404d` 深色柏油、排水溝槽與水溝蓋、人孔蓋、台灣禁停紅線、白實線邊界、車道白虛線與對向方向箭頭、中央 `#f6c940` 雙黃線＋人行道黃黑防撞車阻（`buildRoadsideBollardsMesh`） |
| **次要幹道**（`width >= 9m`） | `tertiary`（`256×256`） | `y = 0.014`、`tileLength = 12` | `#434a58` 柏油底色、水溝邊帶、雙側紅線＋白邊線、對向白箭頭、中央雙黃實線 |
| **巷弄街道**（`3m < width < 9m`） | `alley`（`256×256`） | `y = 0.012`、`tileLength = 8` | `#4e5665` 深灰柏油、單側綠色「**標線型人行道**」（`#3b9a62`＋白邊線＋行人圖示）、對側禁停紅線與中央虛線 |
| **獨立人行道／親水步道／階梯**（`width <= 3m`） | `sidewalk`（`128×128`） | `y = 0.018`、`tileLength = 4` | `#e2d5bf` 暖米方磚格紋＋中央黃色 **導盲磚條帶** `#ecc448` |
| **平面橋梁**（`isBridge: true`） | `bridgeDeckMat`（`128×128`） | `y = 0.024`、`tileLength = 5` | `#c9bfae` 橋面磚板橫紋＋兩側護欄邊帶 `#7f654a` |
| **路口柏油墊片、黃網狀線與斑馬線**（`addIntersectionDetails`＋大安六大路口） | `junctionPadMat`＋`createYellowBoxMaterial()`＋`createCrosswalkMaterial()` | `y = 0.0156 / 0.0168 / 0.020` | 多路交會自動鋪設中央柏油墊片、四向幹道口鋪設台灣黃色網狀線，並於各匯入車道配置白色斑馬線與停止線 |

- `buildStreetFurniture()` 另於大安區核心幹道配置黃黑緣石中央安全島、路燈與動態紅綠燈；各生活圈路口路牌亦採 `#1f3c8f`（主要幹道）／`#2f6f4f`（巷弄）高對比雙層白框路標顯示。
2. **河川與坡地地形（`waterways`、`woods`、`parks`）**：自動提取河道／溪流（繪製溪水與石砌護岸）、山坡樹林地與公園綠地。
3. **大樓與建物立面（`buildings`）**：自動依樓層換算高度、依校區／商辦／店面／住宅分類，並於 `zone-builder.js` 繪製賽璐珞窗格立面紋理與純色屋頂。
4. **便利商店自動擬真建模（`convenienceStores`）**：自動提取該區所有 `shop=convenience`（7-ELEVEN、全家 FamilyMart、萊爾富 Hi-Life、OKmart 等），對齊最近馬路面向並自動產生賽璐珞門市外觀與 `[E]` 互動。

---

## 3. 主要知名建築與地標擬真建模（`src/world/objects/<id>/` 共享底圖）

每次開放新地區時，**必須清查該區代表性知名建築、車站、校門或特色景點**（公共實景地標請以 `--engine` 建於共享底圖 `src/world/objects/<id>/`，各遊戲專屬建物則放於資料包 `<pack>/objects/<id>/`）：
1. **查證外觀特徵**：查找網路照片描述與公開資料，先在 `src/world/objects/<id>/README.md` 記錄外觀結構、配色與尺寸。
2. **精準對位與替換**：
   - 使用 `replacesOsmIds: [<osm-way-id>]` 取代 OSM 原本的單色灰盒。
   - 依 OSM 多邊形算出實際旋轉角，對齊街道方向與佔地面積（搭配 `polyC` 避免溢入道路）。
3. **嚴守卡通美術規範**：只使用 `src/render/kit.js` 的 `toon()`、`basic({ ... })`、`outline()`、`block()`、`plane()`、`flat()`、`canvasTex()`，嚴禁 `MeshStandardMaterial` 與 `TextureLoader`。

---

## 4. 按需載入省記憶體與交通接駁

1. **Lazy Chunk 註冊**：於 `src/world/scene/zone-manager.js` 的 `ZONE_LOADERS` 註冊動態 `import('./data/zones/<id>.json')`；保持 `MAX_LOADED_ZONES = 4` 確保相鄰生活圈同框不閃退，並於玩家離開後自動 `dispose()` 幾何／材質／貼圖與分區碰撞。
2. **交通接駁串聯**：
   - 若該區鄰近台北捷運站，更新 `src/world/scene/data/taipei-mrt.js` 讓站點自動開放。
   - 若為高鐵、台鐵或校車／計程車接駁點，於對應車站與新地標雙向提供傳送互動選項。

---

## 5. 文件同步與驗收

1. 同步更新 [玩家使用手冊（USAGE.md）](../player/USAGE.md) 與 [技術架構文件（TECHNICAL_DETAILS.md）](../architecture/TECHNICAL_DETAILS.md) 中的生活圈與接駁說明。
2. 執行完整檢查（PowerShell）：
   ```powershell
   npm run sync-inbox; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   npm run check; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   npm run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   ```
   確認 0 項違規且 `dist/assets/` 成功為新區域切出獨立 lazy chunk。
