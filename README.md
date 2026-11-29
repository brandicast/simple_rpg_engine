# `simple_rpg_engine`

**`simple_rpg_engine`** 是一個「**主程式引擎、遊戲資料包與獨立內容工具完全分離**」的 3D 實景探索 RPG 引擎（Three.js + Vite），全面採 **吉卜力三種視覺風格**（手繪水彩預設、四階色塊、油畫厚塗），並內建 **台北、台中、高雄與屏東共 12 大實景生活圈**。

---

## 三層分離架構

| 層級 | 位置 | 職責 | 能否獨立運行 |
| --- | --- | --- | --- |
| **1. 主程式引擎** | [`src/`](./src/README.md) | 3D 渲染引擎、吉卜力三風格、台灣 12 區實景底圖與 24 座公共地標、任務引擎、室內多樓層與預設參考模型（`default-hero`、`sample-pavilion`） | ✅ `npm run dev:engine`／`build:engine`（不需資料包即可跑） |
| **2. 遊戲資料包** | [`game-packs/`](./game-packs/README.md) | 單款遊戲的所有專屬內容：`game.json`（名稱／預設主角／起點／主角的家）、`quests/*.json`、`npcs/`、`objects/`、`player-models/`、`photos-inbox/`、`data/*.csv` | 🔌 透過 `active-pack.json` 或 `GAME_PACK` 掛載切換不同遊戲 |
| **3. 內容製作工坊** | [`tools/`](./tools/README.md) | 獨立本機工具（埠 `5180`），提供資料包管理／建立、NPC CSV 與 GPS 批次匯入、任務編輯器與 3D 建模工作台，產出直接寫入資料包 | ✅ `npm run tools`（完全不打包進遊戲 `dist/`） |

---

## 快速開始

```powershell
npm install

# 1) 啟動完整遊戲（載入目前 active-pack.json 啟用的遊戲資料包，例如 game-packs/<pack-id>/）
npm run dev

# 2) 僅啟動主程式引擎（無資料包獨立參考模式：僅 default-hero 與預設參考模型）
npm run dev:engine

# 3) 啟動整合內容製作工坊（獨立本機服務 http://127.0.0.1:5180，可建立／編輯資料包）
npm run tools
```

- **一般玩家入口**：`http://localhost:5173`（或同區網手機／平板開啟），畫面純淨無開發工具。
- **管理控制面板**：任何以 **`/iamgod`** 結尾的路徑（如 `/iamgod`、`/simple_rpg_engine/iamgod`、`#/iamgod`），開放吉卜力三主題切換、主角更換、氣象／日夜設定、生活圈傳送與「選取大樓」。
- **以指定資料包打包另一款遊戲**：
  ```powershell
  $env:GAME_PACK = 'my-other-game'   # 或外部絕對路徑 D:\games\my-other-game
  npm run check; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  npm run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  ```

---

## GitHub Pages 線上預覽（預設參考模型）

本倉庫於 [`docs/index.html`](./docs/index.html) 內建純主程式引擎參考模式（`vite --mode standalone`）的靜態建置成果，只包含預設參考主角 `default-hero`、預設參考物件 `sample-pavilion` 與共享台灣實景底圖，不包含任何私人資料包內容：

1. 在 GitHub Repository 的 **Settings ➔ Pages** 中，將 **Source** 設為 **`Deploy from a branch`**，分支選擇 **`main`**、資料夾選擇 **`/docs`**。
2. 部署完成後，開啟專案 Pages 網址即可直接操作預設參考模型（加上 `#/iamgod` 即可開啟右側管理面板與切換吉卜力三種風格）。
3. 若主程式引擎有更新，執行 `npm run build:pages` 即可重新建置 `docs/index.html` 與 `docs/assets/`（同時完整保留 `docs/` 下的所有 Markdown 文件）。

---

## 全專案文件導覽

文件依主程式、資料包、工具、規範與復盤各自歸位，完整索引亦見 [docs/README.md](./docs/README.md)：

| 分類 | 文件連結 | 內容說明 |
| --- | --- | --- |
| **主程式引擎** | [src/README.md](./src/README.md) | 獨立參考模式、無環虛擬模組接口（`virtual:game-pack-*`）與 `@engine/*` API |
| **遊戲資料包** | [game-packs/README.md](./game-packs/README.md) | `game.json` 規格、資料包目錄結構與換包成新遊戲流程 |
|  | `game-packs/<pack-id>/README.md` | 各遊戲資料包獨立內容盤點（本機私有或外部掛載資料包各自維護） |
| **獨立工具與建模** | [tools/README.md](./tools/README.md) | 整合工坊（`5180`）＋三大獨立工具架構與 `tool-utils.mjs` 安全邊界 |
|  | [tools/docs/PHOTO_WORKFLOW.md](./tools/docs/PHOTO_WORKFLOW.md) | 靠照片建模 AI 協作閉環（主角／場景／物件／NPC） |
|  | [tools/docs/CONTENT_SPECS.md](./tools/docs/CONTENT_SPECS.md) | 建築 `info.json`、無樓梯選層、NPC 外觀自動解析、`appearAfterQuests` 與 GPS CSV 規格 |
| **規範與玩家手冊** | [AGENTS.md](./AGENTS.md) | AI 協作開發硬規則與驗收命令 |
|  | [docs/player/USAGE.md](./docs/player/USAGE.md) | 玩家操作（鍵鼠／觸控偽全螢幕）、12 大生活圈、大眾運輸與吉卜力三風格體驗 |
|  | [docs/architecture/TECHNICAL_DETAILS.md](./docs/architecture/TECHNICAL_DETAILS.md) | 渲染著色器、`WeakMap` 防護、後處理、12 區 Lazy Chunk 與安全邊界 |
|  | [docs/architecture/RENDER_THEMES.md](./docs/architecture/RENDER_THEMES.md) | 吉卜力三風格（水彩／四階色塊／油畫厚塗）與雙 NPC 造型對照 |
|  | [docs/architecture/QUEST_SYSTEM.md](./docs/architecture/QUEST_SYSTEM.md) | 純 JSON 任務系統規格、8 種目標與 NPC 調度狀態機 |
|  | [docs/art-and-workflow/ART_STYLE.md](./docs/art-and-workflow/ART_STYLE.md) | 純程式材質／貼圖／描邊硬規則（`npm run check` 驗證標準） |
|  | [docs/art-and-workflow/ZONE_WORKFLOW.md](./docs/art-and-workflow/ZONE_WORKFLOW.md) | 新開放地區 OSM 圖資、3D 人行道與道路標線規範 |
| **專案復盤** | [docs/retrospectives/TECH_LESSONS_LEARNED.md](./docs/retrospectives/TECH_LESSONS_LEARNED.md) | 程式技術踩坑實錄與防呆守則 |
|  | [docs/retrospectives/PM_RPG_PLANNING_GUIDE.md](./docs/retrospectives/PM_RPG_PLANNING_GUIDE.md) | 產品經理復盤：RPG 規劃決策失誤檢討與 7 階段標準設計順序 |

---

## 常用指令

- `npm run dev` / `npm run build` / `npm run preview`：以啟用資料包啟動開發伺服器、打包 `dist/` 與預覽正式版
- `npm run dev:engine` / `npm run build:engine` / `npm run check:engine`：以純主程式引擎（無資料包、僅 `default-hero` 與預設參考模型）運行、建置與檢查
- `npm run build:pages`：以純主程式參考模式建置 `docs/index.html`（供 GitHub Pages `/docs` 直接展示預設參考模型）
- `npm run tools`：啟動整合內容製作工坊（`http://127.0.0.1:5180`）
- `npm run game-pack -- list|use|create`：列出、切換或建立新的遊戲資料包
- `npm run check`：驗證共享引擎與目前啟用資料包的全部物件、NPC、主角模型、任務與 `game.json`（0 違規）
- `npm run sync-inbox` / `npm run batch-npcs`：同步目前資料包照片收件匣與批次匯入 NPC
- `npm run new-object` / `npm run new-npc` / `npm run new-player`：快速建立資料包模組模板（加 `--engine` 建於共享引擎目錄）
- `npm run fetch-zones`：更新 OSM 分區圖資與便利商店
- `npm run bump-version -- <tag> "<摘要>"`：遞增當日版號並寫入 `src/core/version.js`

## Docker 部署

本專案已提供 Docker 支援，透過 `Dockerfile` 與 `docker-compose.yml` 可快速在容器中執行主程式、工具或兩者同時。

### 建置映像

```bash
docker compose build   # 產生 simple_rpg_engine 映像
```

### 執行

> **RUN_MODE** 控制要啟動的服務，可設定為 `engine`、`tools` 或 `both`（預設）。

#### 同時啟動引擎與工具（預設）

```bash
docker compose up -d   # 或 docker compose up
```

#### 只啟動主程式引擎

```bash
docker compose up -d -e RUN_MODE=engine
```

#### 只啟動內容製作工坊

```bash
docker compose up -d -e RUN_MODE=tools
```

### 重要說明

- `./game-packs` 目錄會以 **bind mount** 方式掛載至容器內的 `/app/game-packs`，因此在主機上對資料包的變更會即時反映於容器。
- 容器會公開 Vite 開發埠 `5173`（引擎）與工具埠 `5180‑5183`，可於瀏覽器分別存取 `http://localhost:5173` 與 `http://localhost:5180`。
- 如需僅供生產環境的靜態網站，可自行改寫 Dockerfile 使用 `npm run preview` 或其他輕量 HTTP 伺服器。
