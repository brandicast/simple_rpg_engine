# 美術風格規範（Art Style Guide）

本專案仿照 `wenzhotw/nccu100`（蓋亞造界．政大百年慶版）的視覺規範，支援「**新海誠晴空動畫（預設 `shinkai`）**」以及「**吉卜力手繪水彩**」、「**吉卜力四階色塊（CraftzDog）**」、「**吉卜力油畫厚塗（開源著色器）**」四種可即時切換的動畫美術風格。無論從什麼角度或光源的實景照片出發，**所有 3D 物件底層皆須嚴守統一的純卡通／動畫材質管線**，才得以在四種風格間無縫轉換。

## 1. 一句話風格

**明亮、飽和、乾淨的動畫量體（`shinkai` 晴空動畫與吉卜力三風格共用幾何與材質管線）：`shinkai` 主題採環境無描邊（僅主角與 NPC 保留細緻動漫線條 `CHAR_OUT`）、高對比冷藍陰影與暖金高光、遠景空氣透視；`ghibli` 主題附有動態主題描邊；貼圖採平塗 Canvas 貼圖或置於 `textures/`／`assets/textures/` 的風格化可平鋪貼圖，嚴禁直接使用寫實照片當貼圖。**

## 2. 硬規則（`npm run check` 會自動擋下違規）

| 規則 | 說明 | 禁止事項 |
| --- | --- | --- |
| 材質 | 只能用 `toon()`、`toonMapped()`、`basic({ ... })`，或帶 `gradientMap: GRAD` 的 `MeshToonMaterial` | 禁止 `MeshStandardMaterial`、`MeshPhysicalMaterial`、`MeshPhongMaterial`、`MeshLambertMaterial`；禁止呼叫 `basic('#hex')` 純字串參數 |
| 貼圖 | 窗格、磚紋、木紋、招牌文字建議使用 `canvasTex()`、`hText()`、`vText()`，或透過 `TextureLoader`／`import` 載入置於 `textures/` 或 `assets/textures/` 的風格化貼圖；允許匯入 `.glb/.gltf/.vrm`（載入後材質須轉為 `toon()`） | 禁止從 `photos/` 或 `photos-inbox/` 匯入圖片或以 `TextureLoader` 直接貼實景照片 |
| 參考照片 | 照片僅供人與 AI 判讀造型，放在 `<pack>/photos-inbox/` 或模組的 `photos/` | 禁止將照片原檔打包進遊戲資產或貼到模型表面 |
| 描邊 | 建築／環境描邊使用 `OUT` / `ENV_LINE_OUT`（`shinkai` 與 `ghibli-4tone` 下自動隱藏）；角色描邊會在 `player.js` / `npc-kit.js` 自動對應至 `CHAR_OUT` | 地面 `flat()`、牆面看板 `plane()`、半透明物件**不加描邊**；環境線框禁止寫死 `new THREE.LineBasicMaterial`，一律共用 `ENV_LINE_OUT` |
| 模組邊界 | 物件、分區 NPC、主角模型之間各自獨立；資料包模組統一使用 `@engine/...` 匯入引擎工具 | 禁止同層跨模組 `import`（`../other/`）；建築共用工具放 `src/world/building-kit.js`，NPC 工具放 `src/world/npc-kit.js` |

## 3. 尺度與座標

- **單位：公尺（m）**，地面基準 `y = 0`。
- 主角身高約 `1.5` 公尺（Q 版約 2.3 頭身），碰撞半徑 `0.42` 公尺。
- `position.set(x, y, z)` 務必傳入三個數字；`block(x, y, z, ...)` 的 `y` 是幾何中心高度（所以高 `H` 站在地面的方塊，`y = H / 2`）。
- 方向約定：朝 `-z`（`n`）為北方（畫面預設往前），`+x`（`e`）為東方（右），`+z`（`s`）為南方（後），`-x`（`w`）為西方（左）。

## 4. 描邊粗細對照（單位：公尺）

- **0.01 ～ 0.015**：細桿、欄杆、階梯踏階、長椅、小道具
- **0.02 ～ 0.03**：柱子、門框、中小型結構
- **0.04 ～ 0.06**：大型建築牆體、屋頂、基座
- 原則：**描邊粗細不超過物件最短邊的十分之一**，避免細物件變成一團黑。

## 5. 專案調色盤（選色先從這裡挑）

從照片取色時，先將照片的陰影與髒污去掉，**明度提亮約 10%～20%、略微提高飽和度**。大面積牆面避免純白 `#ffffff` 與純黑 `#000000`。主題切換時，`toon()` 會保留 `userData.baseColor` 並自動對各主題套用色彩轉換濾鏡與 4 階色相偏移調色，因此建模時一律使用此基準調色盤即可。

| 類別 | 建議色碼 |
| --- | --- |
| 草地 / 地面 | 草地 `#86c35a`、人行道 `#dccdb5`、石磚 `#b9b8b2`、紅磚 `#c77563`、柏油 `#5b6270` |
| 樹與植物 | 樹冠 `#4c9a47` / `#5cb150` / `#6bc35b`、樹幹 `#7a5a43` |
| 建築牆面 | 米白 `#ece6d8`、暖白 `#efefea`、暖灰清水混凝土 `#9c9e99`、灰石 `#9d9fa3`、屋頂平台 `#c4c7c0` |
| 門窗 / 金屬 | 不透明窗 `#5c7686`、貼圖玻璃 `#9fb3bd`、木頭 `#8a6a42` / `#a57a4f`、金屬 `#a3a8ae` |
| 主題點綴色 | 政大藍 `#1f3c8f`、政大綠 `#2f6f4f`、磚紅 `#d8433f`、金黃 `#c69b3c`、亮黃 `#f0c94a` |
| 描邊 / 深色 | 基準描邊 `#2a2c4a`（隨主題自動切換）、深色鋼構 `#3f3a36`、深色字 `#232a4d` |

## 6. 卡通光照與貼圖規則

- `toon()` 內建 `GRAD` 動態漸層對照表與主題著色器 hook（[src/render/kit.js](../../src/render/kit.js)），會依目前主題自動調整邊緣光、冷暖陰影、4 階閾值或 CraftzDog 4 階色盤。因此**底色維持受光面的乾淨原色即可**，不要自行壓暗底色來假裝陰影。
- 畫 `canvasTex()` 時以平塗色塊為主（`fillRect`、`arc`、`fillText`），窗戶可加一層約 25% 透明白色反光帶。
- 需要了解四種動畫渲染主題（新海誠＋吉卜力三風格）與後處理細節，請見 [../architecture/RENDER_THEMES.md](../architecture/RENDER_THEMES.md)。
- 需要撰寫 NPC `appearance`／`description` 或查詢目前支援的敘述關鍵字與底模分派規則，請見 [./NPC_APPEARANCE_GUIDE.md](./NPC_APPEARANCE_GUIDE.md)。
