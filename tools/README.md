# `simple_rpg_engine` 獨立開發與內容製作工坊（`tools/`）

為讓 `simple_rpg_engine` 主程式引擎（`src/`）保持純淨且能獨立運行，所有內容編輯、資料包切換、GPS 匯入與照片建模工作流程皆獨立拆出置於 `tools/` 目錄下，**完全不參與 Vite 主程式打包（`dist/`）**，並能直接產生與維護 `game-packs/<pack-id>/` 資料包。

---

## 一、工具清單與讀寫邊界

| 工具 | 專屬目錄 | 啟動指令 | 預設網址 | 讀寫目標（依啟用資料包 `<pack>`） |
| --- | --- | --- | --- | --- |
| **整合內容製作工坊（推薦）** | `tools/studio/` | `npm run tools` / `npm run tool:studio` | `http://127.0.0.1:5180` | 單一整合介面包含：<br>1. **🎮 遊戲資料包**：切換 `active-pack.json`、建立新空白資料包、編輯 `game.json`<br>2. **👥 NPC 管理**：寫回 `<pack>/data/*.csv` 與 `<pack>/photos-inbox/npcs/batch/`<br>3. **📋 任務編輯器**：讀寫 `<pack>/quests/*.json`<br>4. **🏗️ 3D 建模工作台**：讀寫 `<pack>/photos-inbox/(models\|npcs\|player)/` |
| **獨立任務編輯器** | `tools/quest-editor/` | `npm run tool:quests` | `http://127.0.0.1:5181` | `<pack>/quests/*.json`（相容 `.js`），掃描資料包 NPC、開放生活圈與室內房間 |
| **獨立批次 NPC 匯入** | `tools/batch-npc-importer/` | `npm run tool:batch-npcs` | `http://127.0.0.1:5182` | `<pack>/data/*.csv` 與 `<pack>/photos-inbox/npcs/batch/` ➔ `<pack>/npcs/` |
| **獨立 3D 建模工作台** | `tools/model-builder/` | `npm run tool:model-builder` | `http://127.0.0.1:5183` | `<pack>/photos-inbox/(models\|npcs\|player)/` ➔ `<pack>/(objects\|npcs\|player-models)/` |
| **共用底層模組** | `tools/shared/tool-utils.mjs` | 由上述服務共用匯入 | — | 動態解析啟用資料包、路徑穿越防護、Atomic 寫入與安全 CLI 子程序執行 |

---

## 二、內容工具操作文件（`tools/docs/`）

- **[PHOTO_WORKFLOW.md](./docs/PHOTO_WORKFLOW.md)**：靠照片建模 AI 協作閉環、四大分類路徑與 `@engine/*` 精雕流程
- **[CONTENT_SPECS.md](./docs/CONTENT_SPECS.md)**：建築 `info.json`、室內無樓梯選層、NPC 外觀自動解析、`appearAfterQuests` 與 GPS 批次 CSV 欄位規範

---

## 三、共用安全契約（`tools/shared/tool-utils.mjs`）

1. **僅限本機迴路監聽**：`startToolServer()` 預設綁定 `host = '127.0.0.1'`，不暴露給外部區網。
2. **動態解析當前資料包**：透過 `getActiveGamePack()`（`allowMissing: true`）於每次 API 請求動態解析 `game-packs/active-pack.json` 或 `GAME_PACK`，在工坊切換或建立資料包後立即切換讀寫目標免重啟伺服器；即使 `game-packs/` 為空也可正常啟動工坊並建立第一個資料包。
3. **路徑穿越防護**：所有檔名、資料夾、資料包 ID 都經 `assertSafePackId()`、`assertSafeEntryName()`、`validateSlug()` 與 `resolveInside()` 檢查，拒絕 `..`、絕對路徑及非法字元。
4. **寫入完整性與核心保護**：`writeFileAtomic()` 先寫暫存檔再 `fs.renameSync()`；禁止刪除核心檔案（`starter-quests.json`、`index.js`、`registry.js` 與 `_template.*`）。
5. **CLI 子程序隔離**：`runProjectScript()` 以 `execFile` 執行 Node 腳本（`timeout: 60s`、`maxBuffer: 4MB`），攔截 `SIGINT` / `SIGTERM` 後安全關閉埠位退出。
