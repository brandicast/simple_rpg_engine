# 開源吉卜力風格資源授權與出處（Open-Source Credits）

本目錄收錄經確認為 **MIT License** 的開源吉卜力風格 Three.js / WebGL 著色器與天空預設資源，供 **`simple_rpg_engine`** 新增第三種視覺風格 **`ghibli-oil`（吉卜力油畫厚塗・開源著色器）** 使用：

## 1. craftzdog/ghibli-style-shader

- **專案網址**：<https://github.com/craftzdog/ghibli-style-shader>
- **作者**：Takuya Matsuyama (`craftzdog`)
- **授權**：MIT License（詳見 [craftzdog-README.md](./craftzdog-README.md)）
- **收錄檔案**：
  - `GhibliShader.js`（取自 `src/GhibliShader.js`）
  - `craftzdog-README.md`（取自 `README.md`）
- **整合用途**：
  1. 採用 `GhibliShader.uniforms.brightnessThresholds` 的 4 階亮度色階閾值概念（`[0.9, 0.45, 0.001]`，源自 Lighting Boy Studio Ghibli 著色法）於 `src/render/themes/ghibli-oil.js` 與 `src/render/kit.js`，形成手繪動畫般的濃郁明暗分區與色帶。
  2. 直接採用 `GhibliShader.js` 與 `Trees.jsx`／`Scene.jsx` 的 **`colorMap[4]` 色相偏移四階色盤 ＋ `[0.6, 0.35, 0.001]` 硬度閾值** 格式於 `src/render/themes/ghibli-4tone.js`（風格 ID：`ghibli-4tone`），搭配即時太陽方向、投影遮罩、貼圖細節保留與無粗黑描邊設計，形成第 4 種獨立視覺風格。

## 2. craftedbygc/stylized-webgl-components

- **專案網址**：<https://github.com/craftedbygc/stylized-webgl-components>
- **作者**：Christian Ortiz (`Cortiz` / `craftedbygc`)
- **授權**：MIT License（詳見 [stylized-LICENSE.txt](./stylized-LICENSE.txt)）
- **收錄檔案**：
  - `stylized-skydome-presets.ts`（取自 `src/components/skyDome/constants/index.ts`）
  - `stylized-LICENSE.txt`（取自 `LICENSE`）
- **整合用途**：參考其日出、晴日、夕陽與夜空預設調色盤（如晴天高通透藍天、暖桃紫黃昏 `#be779d` / `#ffd6a6` 與深靛藍夜空 `#020238` / `#093286`）建立 `src/core/atmosphere.js` 中的 `GHIBLI_OIL_KEYFRAMES`，搭配 `src/render/postprocess.js` 的 GPU 4 象限 Kuwahara 油畫筆觸後處理濾鏡共同呈現吉卜力背景美術質感。
