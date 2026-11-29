# 靠照片建模 AI 協作閉環指南（Photo-to-3D Workflow）

這份文件定義如何使用**實景照片 ＋ JSON 規格 ＋ 獨立工具與 AI 協作**，依「**主角模型**」、「**主要場景**」、「**場景物件**」、「**分區 NPC**」四大類別，把真實世界建進遊戲資料包（`game-packs/<pack-id>/`）或共享引擎底圖（`src/`）。

```text
[1. 依分類投入照片 / info.json] ──▶ [2. AI 照片判讀與規格整理] ──▶ [3. 工具／CLI 生成與 @engine/* 精雕]
                                                                               │
[5. 對照視角與互動驗收] ◀──────────── [4. npm run check 與 build] ◀───────────┘
```

---

## 一、四大建模類別與資料包／引擎對應位置

> 除加上 `--engine` 建於共享底圖的公共地標外，所有資料包專屬建模皆預設讀寫目前啟用的遊戲資料包 `<pack>`（位於 `game-packs/<pack-id>/`）。

| 類別 | 收件匣位置 | 程式碼模組位置 | 建立 / 同步指令 |
| --- | --- | --- | --- |
| **主角模型** (`player`) | `<pack>/photos-inbox/player/` | `<pack>/player-models/<id>/`（`--engine` 可建於 `src/actors/player-models/`） | `npm run new-player -- <id> <中文名稱>` |
| **主要場景** (`scene`) | `<pack>/photos-inbox/scene/` | `src/world/scene/`（共享 12 區 OSM 場景） | 更新 `src/world/scene/` 與區域模組 |
| **場景物件** (`models`) | `<pack>/photos-inbox/models/<物件名稱>/` | `<pack>/objects/<id>/`（`--engine` 可建於 `src/world/objects/`） | `npm run sync-inbox` 或 `npm run new-object` |
| **分區 NPC** (`npcs`) | `<pack>/photos-inbox/npcs/<資料夾>/` 或 `batch/` | `<pack>/npcs/<district>/<id>/` | `npm run sync-inbox` 或 `npm run batch-npcs` |

### 模組核心規範
- **統一別名匯入**：資料包內產生或精雕的 `index.js` 與 `interior.js`，一律使用 `@engine/...` 匯入引擎函式庫（例如 `@engine/render/kit.js`、`@engine/world/registry.js`、`@engine/world/npc-kit.js`）。
- **精雕保護註解**：`sync-inbox` 與 `batch-npcs` 自動產生的 `index.js`／`interior.js` 首行帶有 `// @generated-by-sync-inbox` 或 `// @generated-by-batch-npc`。若要人工／AI 精雕，**請先移除該首行註解**，避免下次同步被覆寫或清理。
- **嚴禁把照片當貼圖**：所有參考照片僅放於 `photos-inbox/` 與模組 `photos/` 目錄，禁止 `TextureLoader` 與圖片 `import`。

---

## 二、同一個物件需要幾張照片？

| 物件複雜度 | 建議張數 | 為什麼需要這些角度 |
| --- | --- | --- |
| **簡單道具 / 家具**（路燈、長椅、花台） | **1～2 張** | 正面＋側面斜拍，確認高寬比例、顏色與材質分段 |
| **主角 / NPC 角色** | **2～4 張** | 正面（臉與服裝配色）、側面（背包／頭身厚薄）、背面（髮型 detalhes） |
| **一般建築 / 地標** | **3～5 張** | 正面入口（招牌與階梯）、側立面（開間窗戶）、斜高角度（屋頂形狀與量體深度） |
| **主要場景**（廣場、道路、地形） | **4～6 張** | 鋪面交界、道路寬度、上下坡或台階落差、天色與周邊樹景 |
| **大型含室內建築** | **6～10 張＋樓層圖** | 各立面外觀、主要出入口，加上各樓層照片（可放 `interior/1F/`～`RF/`） |

**拍攝小訣竅**：盡量拍「人站著平視的正面照」（方便對照遊戲 `cameraView`）、挑光線均勻的白天（陰影太重會干擾顏色判讀），並避免過度廣角變形。

---

## 三、協作 5 步驟（整合工坊 GUI ＋ CLI 閉環）

1. **投入照片與 `info.json`**（建議啟動整合工坊 `npm run tools` 的「🏗️ 3D 建模工作台」上傳與填表）：
   - 依類別放入 `<pack>/photos-inbox/models/`、`<pack>/photos-inbox/npcs/`、`<pack>/photos-inbox/player/`。
   - 規格與中文欄位請見 [CONTENT_SPECS.md](./CONTENT_SPECS.md)。
   - 若要批次匯入大量居民或動物 NPC，使用 `<pack>/photos-inbox/npcs/batch/` 搭配 `npm run batch-npcs` 或工坊「👥 NPC 管理」。
2. **AI 照片判讀**：在目標模組的 `README.md` 記錄外觀判讀表（造型特徵、尺寸、提亮調色盤、互動設計與 `cameraView`）。
3. **腳手架與精雕建模**：
   - `npm run sync-inbox` / `npm run batch-npcs` / `npm run new-object` / `npm run new-npc` / `npm run new-player`。
   - 運用 `@engine/render/kit.js`、`@engine/world/building-kit.js`、`@engine/world/interior-kit.js`、`@engine/world/npc-kit.js` 補充細節與碰撞（`boxC` / `circC` / `polyC`）。
4. **自動檢查與建置**：執行 `npm run check` 與 `npm run build` 確認 0 項違規。
5. **實機瀏覽器驗收**：開啟 `/iamgod` 切換三種吉卜力風格、主角模型與對照視角，實測建物門口按 `E` 進出各樓層與 NPC 互動對話。
