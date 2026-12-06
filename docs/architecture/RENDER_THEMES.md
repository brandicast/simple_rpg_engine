# 視覺主題系統、新海誠晴空／吉卜力四風格與 NPC 造型說明

`simple_rpg_engine` 在不更動任何建築／NPC 幾何邏輯與資料的前提下，建立了統一的 **即時渲染主題切換層**（[src/render/themes/index.js](../../src/render/themes/index.js)）與 **吉卜力繪本圓潤／原版積木 NPC 骨架**（[src/world/npc-kit.js](../../src/world/npc-kit.js)），支援 **新海誠晴空動畫（預設）** 與 **三種吉卜力視覺風格** 之間無損即時切換與對照。

---

## 一、四種支援的視覺主題（`WORLD_THEMES`）

| 主題 ID | 名稱 | 描邊設定 | Ramp 模式 | 核心視覺特徵 |
| --- | --- | --- | --- | --- |
| `shinkai`（**預設**） | 新海誠晴空動畫 | 環境隱藏（`envOutlineVisible: false`）／角色細黑線（`charOutlineVisible: true`, `#1d2438`） | `shinkai` 高對比二階動畫漸層 | 鈷藍晴空漸層＋3-octave 程式積雲與飛機雲（`skyMat`）、冷藍陰影（`#5078cc`）＋暖金受光高光、遠景高度感知空氣透視（`uAerialStrength`）、隨即時天氣連動之柏油路面光澤／雨天濕地倒影（`uRoadSheen`）、十字星芒 Lens Flare ＋ GodRays |
| `ghibli` | 吉卜力手繪水彩 | `#4a382b` 暖棕 | `ghibli` 柔和 4 階水彩漸層 | 高通透青藍天光、水彩暖調色彩濾鏡、藍色冷 shadow tint ＋ 暖奶油 rim light、微弱手繪筆觸雜訊、Accumulated Cumulus 積雨雲 ＋ 柔光 Bloom 與微弱紙紋 |
| `ghibli-4tone` | 吉卜力四階色塊（CraftzDog） | 隱藏（`outlineVisible: false`） | `ghibli` | 採用 `craftzdog/ghibli-style-shader` 的 **`colorMap[4]` 色相偏移四階色盤** ＋ **`[0.6, 0.35, 0.001]`** 硬切閾值，結合即時太陽方向、投影遮罩、看板貼圖比例保留與清新綠青草樹調色 |
| `ghibli-oil` | 吉卜力油畫厚塗（開源著色器） | `#3a2b1e` 深赭棕 | `ghibli-oil` | 結合 4 階色帶增強（`uOilBandBlend`）、`stylized-webgl-components` 晴空／紫桃黃昏／深靛夜空關鍵影格，與 `postprocess.js` 的 **GPU 4 象限 Kuwahara 油畫筆觸濾鏡**（`kuwaharaStrength: 0.72`） |

---

## 二、切換方式（`/iamgod`・網址參數・`localStorage`）

1. **網址參數即時覆蓋**：
   - `?theme=shinkai|ghibli|ghibli-4tone|ghibli-oil`
   - `?time=live|morning|noon|sunset|night`、`?weather=live|clear|cloudy|rain`
   - `?npcStyle=auto|vrm|storybook|blocky`
   - `?player=<playerModelId>`（指定獨立於世界主題的主角模型）
   - `?post=1|0`
2. **`/iamgod` 右側面板與開場畫面自由混搭**：
   - 使用者可於開場畫面（`.start-customize-box`）或 `/iamgod` 右側面板自由混搭任一「視覺主題」與任一「主角模型」；主角渲染使用獨立的 `PLAYER_GRAD` 與 `PLAYER_OUT` 且重設世界主題著色器回呼，不隨主題變色或消失描邊。
   - 切換「視覺主題」、「NPC 造型」或勾選「視覺後處理（柔光 Bloom／光束／濾鏡）」，會透過 `subscribeWorldTheme` 同步：
     - `applyRenderTheme(theme)`（僅切換環境／物件用 `GRAD`、全域 `THEME_SHADER_UNIFORMS`、`OUT` / `ENV_LINE_OUT` 與 `CHAR_OUT` 可見性與色碼，與受環境主題控管之 `matCache`／`mappedMats`；絕不改動 `PLAYER_GRAD`、`PLAYER_OUT`、`NPC_WARM_GRAD`、`NPC_WARM_OUT`）
     - `refreshPlayerTheme()`（維持主角材質原始色彩與獨立補償，不受主題濾鏡影響）
     - `refreshAllNpcTheme(theme)` & `setGlobalNpcStyle(effectiveNpcStyle)`（同步 NPC 名牌樣式與三種 NPC 造型顯示，並維持全 NPC 統一溫暖明亮打光）
     - `setPostProcessActive()` / `syncPostProcessTheme()`（開關 `EffectComposer`）
3. **偏好持久化**：
   - 世界視覺偏好存於 `simple_rpg_engine.theme.v1`、`simple_rpg_engine.npc_style.v1`、`simple_rpg_engine.postprocess.v1`。
   - 主角模型獨立偏好存於 `simple_rpg_engine.player_model.v1`，不隨切換主題或重新開始被重設。

---

## 三、統一溫暖明亮 NPC 造型系統（三種造型 × 無暗色膚色）

在 [src/world/npc-kit.js](../../src/world/npc-kit.js)、[src/world/vrm-npc.js](../../src/world/vrm-npc.js)、[src/world/glb-npc.js](../../src/world/glb-npc.js) 與 [src/world/npc-tone.js](../../src/world/npc-tone.js) 中，所有 NPC 統一關閉建築與自陰影壓暗（`receiveShadow = false`），並透過 `NPC_WARM_GRAD`、`NPC_WARM_OUT`、`uNpcWarm`、統一暖色 MToon 參數以及膚色與臉部貼圖亮度正規化（`normalizeWarmSkinHex`、`createWarmSkinLiftedTexture`、`liftWarmColorHex`），全面消除黑色／過深膚色與冷暗陰影；四種主題皆預設採用 `npcStyleDefault = 'vrm'`：
- **`vrm`（統一暖亮動漫人物與動物版，全主題預設）**：透過 `@pixiv/three-vrm` 依角色性別與職業／服裝／髮型自動分派 8 款未合併 VRoid 原型，並透過 [src/world/glb-npc.js](../../src/world/glb-npc.js) 整合 `public/models/human/`（含 `Idle`/`Walk` 動畫之專屬長輩模型）、`public/models/animals/`（貓／柴犬／臘腸犬／小狗／熊貓）與 `public/models/vehicles/`（3D 城市單車／登山單車搭配 VRM 騎士坐姿踩踏），全員共用溫暖明亮動漫打光、跨實例貼圖去重、85m 懶載入與行動裝置跳過 SpringBone 物理最佳化。
- **`storybook`（吉卜力繪本圓潤版，約 3～3.5 頭身）**：軀幹、洋裝、裙裝與長外套使用 `LatheGeometry` 打造圓肩與傘狀下擺；四肢採 `CapsuleGeometry` 並補齊脖子、手掌與鞋型；動物 NPC 採圓潤膠囊與橢圓球柔和化，同樣採 `toonNpc()`／`toonNpcMapped()` 與暖棕描邊 `NPC_WARM_OUT`。
- **`blocky`（原版方塊積木版）**：保留方塊積木比例與手寫五官質感，並套用一致的暖亮膚色與 `uNpcWarm` 打光。
- **頭頂高解析名牌**：`1024 × 280` Canvas（配合 `Rounded` 無襯線字體、`toneMapped: false` 與最大異向性過濾），並在每幀自動對準攝影機方向，不因後處理 Bloom 過曝或遠看發糊。

---

## 四、開源資源授權（`src/render/vendor/ghibli-open-source/`）

收錄之 MIT License 開源著色器原檔已完整置於 [src/render/vendor/ghibli-open-source/CREDITS.md](../../src/render/vendor/ghibli-open-source/CREDITS.md)，主要參考：
- **`craftzdog/ghibli-style-shader`**（Takuya Matsuyama，MIT）：提供 `GhibliShader.js`（4 階閾值 `[0.9, 0.45, 0.001]` / `[0.6, 0.35, 0.001]` 與 `colorMap[4]` 格式）。
- **`craftedbygc/stylized-webgl-components`**（Christian Ortiz，MIT）：提供 `ghibli-oil` 天空漸層關鍵影格調色設計。
