# 視覺主題系統、吉卜力三風格與 NPC 造型說明

`simple_rpg_engine` 在不更動任何建築／NPC 幾何邏輯與資料的前提下，建立了統一的 **即時渲染主題切換層**（[src/render/themes/index.js](../../src/render/themes/index.js)）與 **吉卜力繪本圓潤／原版積木 NPC 骨架**（[src/world/npc-kit.js](../../src/world/npc-kit.js)），專注提供 **三種吉卜力視覺風格** 之間無損即時切換與對照。

---

## 一、三種支援的吉卜力視覺主題（`WORLD_THEMES`）

| 主題 ID | 名稱 | 描邊設定 | Ramp 模式 | 核心視覺特徵 |
| --- | --- | --- | --- | --- |
| `ghibli`（**預設**） | 吉卜力手繪水彩 | `#4a382b` 暖棕 | `ghibli` 柔和 4 階水彩漸層 | 高通透青藍天光、水彩暖調色彩濾鏡、藍色冷 shadow tint ＋ 暖奶油 rim light、微弱手繪筆觸雜訊、Accumulated Cumulus 積雨雲 ＋ 柔光 Bloom 與微弱紙紋 |
| `ghibli-4tone` | 吉卜力四階色塊（CraftzDog） | 隱藏（`outlineVisible: false`） | `ghibli` | 採用 `craftzdog/ghibli-style-shader` 的 **`colorMap[4]` 色相偏移四階色盤** ＋ **`[0.6, 0.35, 0.001]`** 硬切閾值，結合即時太陽方向、投影遮罩、看板貼圖比例保留與清新綠青草樹調色 |
| `ghibli-oil` | 吉卜力油畫厚塗（開源著色器） | `#3a2b1e` 深赭棕 | `ghibli-oil` | 結合 4 階色帶增強（`uOilBandBlend`）、`stylized-webgl-components` 晴空／紫桃黃昏／深靛夜空關鍵影格，與 `postprocess.js` 的 **GPU 4 象限 Kuwahara 油畫筆觸濾鏡**（`kuwaharaStrength: 0.72`） |

---

## 二、切換方式（`/iamgod`・網址參數・`localStorage`）

1. **網址參數即時覆蓋**：
   - `?theme=ghibli|ghibli-4tone|ghibli-oil`
   - `?npcStyle=auto|storybook|blocky`
   - `?post=1|0`
2. **`/iamgod` 右側面板即時切換**：
   - 修改「視覺主題」、「NPC 造型」或勾選「視覺後處理（柔光 Bloom／光束／濾鏡）」，會立即透過 `subscribeWorldTheme` 同步：
     - `applyRenderTheme(theme)`（切換 `GRAD` `DataTexture` 緩衝區、全域 `THEME_SHADER_UNIFORMS`、`OUT.visible` 與 `OUT.color`、全部快取材質的基準調色與 `craftzColors`）
     - `refreshPlayerTheme()`（更新主角獨立補償材質）
     - `refreshAllNpcTheme(theme)` & `setGlobalNpcStyle(effectiveNpcStyle)`（切換所有場內 NPC 名牌材質與兩種 NPC 骨架造型顯示）
     - `setPostProcessActive()` / `syncPostProcessTheme()`（開關 `EffectComposer`）
3. **偏好持久化**：存於 `localStorage` keys：`simple_rpg_engine.theme.v1`、`simple_rpg_engine.npc_style.v1`、`simple_rpg_engine.postprocess.v1`（若讀取到舊版非吉卜力主題 ID，會自動安全退回 `ghibli`）。

---

## 三、NPC 造型系統（兩種體型 × 吉卜力高解析名牌）

在 [src/world/npc-kit.js](../../src/world/npc-kit.js) 中，每個 NPC 建構時皆可無損切換兩種純程式骨架與吉卜力圓角名牌（`npcStyle=auto` 時預設跟隨吉卜力主題採用 `storybook`）：
- **`storybook`（吉卜力繪本圓潤版，約 3～3.5 頭身）**：軀幹、洋裝、裙裝與長外套使用 `LatheGeometry` 打造圓肩與傘狀下擺；四肢採 `CapsuleGeometry` 並補齊脖子、手掌與鞋型；動物 NPC 採圓潤膠囊與橢圓球柔和化。
- **`blocky`（原版方塊積木版）**：保留方塊積木比例與手寫五官質感。
- **頭頂高解析名牌**：`1024 × 280` Canvas（配合 `Rounded` 無襯線字體、`toneMapped: false` 與最大異向性過濾），並在每幀自動對準攝影機方向，不因後處理 Bloom 過曝或遠看發糊。

---

## 四、開源資源授權（`src/render/vendor/ghibli-open-source/`）

收錄之 MIT License 開源著色器原檔已完整置於 [src/render/vendor/ghibli-open-source/CREDITS.md](../../src/render/vendor/ghibli-open-source/CREDITS.md)，主要參考：
- **`craftzdog/ghibli-style-shader`**（Takuya Matsuyama，MIT）：提供 `GhibliShader.js`（4 階閾值 `[0.9, 0.45, 0.001]` / `[0.6, 0.35, 0.001]` 與 `colorMap[4]` 格式）。
- **`craftedbygc/stylized-webgl-components`**（Christian Ortiz，MIT）：提供 `ghibli-oil` 天空漸層關鍵影格調色設計。
