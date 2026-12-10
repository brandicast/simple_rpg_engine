# `simple_rpg_engine` 專案文件總索引（`docs/` & 模組文件分層）

本專案依「**主程式引擎（`src/`）**」、「**遊戲資料包（`game-packs/`）**」、「**獨立內容製作工具（`tools/`）**」與「**規範與復盤文件（`docs/`）**」各自就近配置說明文件；`docs/index.html` 則提供 GitHub Pages 直接展示純引擎預設參考模型。

---

## 一、各子系統獨立入口文件（依目錄分類）

| 分層 | 文件路徑 | 內容摘要 |
| --- | --- | --- |
| **專案總覽** | [../README.md](../README.md) | 快速開始、引擎獨立運行／資料包／工坊三大分層與常用指令 |
| **AI 協作守則** | [../AGENTS.md](../AGENTS.md) | 照片建模、OSM 分區擴展、版號與檢查強制規則 |
| **主程式引擎** | [../src/README.md](../src/README.md) | 純引擎獨立參考模式（`dev:engine`／`build:engine`）、無環虛擬模組契約、`default-hero` 與共享地標 |
| **遊戲資料包** | [../game-packs/README.md](../game-packs/README.md) | 資料包目錄格式、`game.json` 規格、CLI／工坊切換與打包新遊戲指南 |
|  | `game-packs/<pack-id>/README.md` | 各遊戲資料包獨立內容清冊（各自資料包目錄內維護） |
| **獨立製作工坊** | [../tools/README.md](../tools/README.md) | 整合工坊（`5180`）與獨立工具（`5181`～`5183`）讀寫目標與 `tool-utils.mjs` 安全契約 |
|  | [../tools/docs/PHOTO_WORKFLOW.md](../tools/docs/PHOTO_WORKFLOW.md) | 靠照片建模 AI 協作閉環與 `@engine/*` 精雕工作流 |
|  | [../tools/docs/CONTENT_SPECS.md](../tools/docs/CONTENT_SPECS.md) | 建築 `info.json`、自動樓層高度、無樓梯選層、NPC 外觀解析、`appearAfterQuests` 與 GPS CSV 規格 |

---

## 二、`docs/` 規範、架構、玩家手冊與復盤文件

| 分類 | 文件路徑 | 對象 / 用途 |
| --- | --- | --- |
| **玩家指南** | [player/USAGE.md](./player/USAGE.md) | 電腦／手機／平板操作、存檔續玩、任務面板、日夜氣象、12 大生活圈、大眾運輸與吉卜力三風格體驗 |
| **技術架構** | [architecture/TECHNICAL_DETAILS.md](./architecture/TECHNICAL_DETAILS.md) | 主程式工程細節：無環虛擬模組、著色器 Hook、`WeakMap` 防護、後處理、OSM 12 區串流、碰撞與 `/iamgod` 路由 |
|  | [architecture/RENDER_THEMES.md](./architecture/RENDER_THEMES.md) | 新海誠晴空／吉卜力四風格（`shinkai` / `ghibli` / `ghibli-4tone` / `ghibli-oil`）與三種 NPC 造型骨架說明 |
|  | [architecture/QUEST_SYSTEM.md](./architecture/QUEST_SYSTEM.md) | 任務 JSON Schema、8 種目標類型、狀態機、前置條件 NPC 現身與完成後 NPC 移動 |
| **美術與地圖規範** | [art-and-workflow/ART_STYLE.md](./art-and-workflow/ART_STYLE.md) | 純程式卡通材質／貼圖／描邊硬規則（`npm run check` 檢驗標準）與基準調色盤 |
|  | [art-and-workflow/NPC_APPEARANCE_GUIDE.md](./art-and-workflow/NPC_APPEARANCE_GUIDE.md) | 四種美術風格、VRM／GLB 底模分派與 NPC 自然語言外表描述關鍵字完整字典 |
|  | [art-and-workflow/ZONE_WORKFLOW.md](./art-and-workflow/ZONE_WORKFLOW.md) | 新開放地區 OSM 圖資提取、3D 立體人行道、台灣交通標線與 Lazy Chunk 規範 |
| **專案復盤（Lessons Learned）** | [retrospectives/TECH_LESSONS_LEARNED.md](./retrospectives/TECH_LESSONS_LEARNED.md) | 程式技術踩坑實錄（開機藍屏、`Material.clone`、行動全螢幕、OSM 碰撞與資料包解耦教訓） |
|  | [retrospectives/PM_RPG_PLANNING_GUIDE.md](./retrospectives/PM_RPG_PLANNING_GUIDE.md) | 產品經理視角復盤：決策失誤分析、日後 RPG 遊戲規劃注意事項與 7 階段標準設計順序 |
