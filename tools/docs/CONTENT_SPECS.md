# 內容製作規格手冊：建築 `info.json`、室內多樓層與 NPC 雙軌匯入

本文件供內容創作者、企劃與 AI 助手編寫目前啟用資料包（`<pack>`）的場內建築、室內樓層、多輪 NPC 與試算表批次匯入使用。

---

## 一、場景物件與室內建築規格（`<pack>/photos-inbox/models/<名稱>/info.json`）

範本請參閱 `game-packs/<pack-id>/photos-inbox/models/_template/info.json`。所有方向欄位 `facing` 一律使用 **`e`（東）／`w`（西）／`s`（南）／`n`（北）**（程式底層仍向後相容 `+x`/`-x`/`+z`/`-z`）。

```json
{
  "id": "demo-cafe",
  "name": "示範咖啡廳",
  "category": "building",
  "location": {
    "osmId": 364546008,
    "snapOsm": true,
    "coords": [-170, -150]
  },
  "appearance": {
    "facing": "e"
  },
  "interaction": {
    "enabled": true,
    "label": "查看店家介紹",
    "text": "歡迎光臨！"
  },
  "interior": {
    "enterable": true,
    "floors": 5,
    "hasRooftop": true,
    "floorConfigs": {
      "1F": { "type": "shop", "label": "水煎包與花店" },
      "2F": { "type": "living", "label": "溫馨客廳" }
    },
    "props": [
      { "floor": "2F", "type": "sofa", "x": -2.0, "z": -1.0, "rotDeg": 0 }
    ]
  }
}
```

### 建築尺寸自動換算與室內多樓層機制
- **外觀高度自動調整**：`sync-inbox` 會依據 `interior.floors`（若未手動指定則採用 OSM `levels`）以每層 `3.1m` 自動換算建築外觀總高與窗格樓層數，免再手動調整 `size`。
- **無室內樓梯＋獨立選層進出**：為避免室內上下樓梯卡住或穿模，所有建築室內皆不建樓梯，一律從**建築室外入口**按 `E` 開啟樓層選單（`1F`～`NF`／`RF` 頂樓）直達指定樓層；選單僅顯示自訂空間標籤與樓層號，隱藏工程用語 `Default`。每一層南側皆設出口可返回室外門口。
- **`floorConfigs.<樓層>.type`**：支援 `'shop'` / `'cafe'`、`'living'`、`'office'` / `'study'`、`'default'`。
- **各樓層室內照與現場家具擺設**：照片可放 `<pack>/photos-inbox/models/<名稱>/interior/<1F|...|RF>/`；在遊戲內使用「佈置室內物件 ➔ 複製設定」匯出的 JSON 可直接貼回 `interior.props`。

---

## 二、分區 NPC 完整規格（`<pack>/photos-inbox/npcs/<資料夾>/info.json`）

- **產出位置**：`<pack>/npcs/<district>/<id>/index.js`（由 `npm run sync-inbox` 自動依 `district` 產出並統一使用 `@engine/*` 匯入）。
- **單筆與陣列格式**：支援單一物件 `{ ... }` 或頂層 JSON 陣列 `[ { ... }, { ... } ]`。
- **室內樓層 NPC**：在 `location` 加入 `"roomId": "<建築id>-interior"`、`floor`（`'1'`～`'12'` 或 `'RF'`）及室內局部座標 `coords: [x, z]`（房間中心 `[0, 0]`）。
- **完成前置任務出現條件（`appearAfterQuests`）**：選填任務 ID 陣列（例如 `["q-minhui-welcome"]`）。指定前置任務尚未全數**完成**前，該 NPC 在場內會隱藏且無互動／碰撞，完成後立即現身！
- **接取任務即出現條件（`appearOnQuestActive`）**：選填任務 ID 陣列（例如 `["q-custom-mxalhe1y"]`）。指定任務一旦被**接取**（進行中或已完成），該 NPC 立即現身（適合接了任務才在街上登場的目標 NPC）。
- **對話選項原則**：若不需選項按鈕，請將 `dialog.options` 設為 `[]` 或省略，系統不會強迫產生預設按鈕。

### 外觀自動解析、`archetype` 與 `animation`
- `info.json` 與產出的 NPC `index.js` 不再寫死 `hairStyle`、`colors`、`accessories`：`sync-inbox`、`batch-npcs` 與 `new-npc` 統一在 `index.js` 保留自然語言 `description`（`batch-npcs --reroll` 會額外帶入 `appearanceSeed`），由執行期的 `buildNpcFromSpec()` 動態呼叫 `parseAppearanceDescription()` 生成色彩、髮型、服裝、體型與配件（如 `hat`、`beret`、`beanie`、`glasses`、`sunglasses`、`apron`、`headphones`、`backpack`、`bowtie`、`mustache`、`cigarette`、`bicycle` 等），同時仍相容選填的局部覆寫欄位。完整支援的敘述關鍵字與 VRM／GLB 底模分派對照請見 [../../docs/art-and-workflow/NPC_APPEARANCE_GUIDE.md](../../docs/art-and-workflow/NPC_APPEARANCE_GUIDE.md)。
- `archetype` 支援：`human`、`cyclist`、`cat`、`dog`、`cow`、`horse`、`pig`、`panda`、`robot`、`plush`。
- `animation` 支援：`none`（**批次匯入預設完全靜止**）、`idle`、`wave`、`nod`、`bounce`、`cheer`、`look`、`ride`。
- 多輪對話 `options[].action` 支援：`'close'`、`'teleport:X,Z'`、`'mrt:<stationId>'`、`'enter:<roomId>[:<floor>]'`、`'quest:accept:<questId>'`、`'quest:complete:<questId>'`、`'quest:progress:<questId>:<objId>'`。

---

## 三、GPS 批次匯入與 CSV 管理（`<pack>/data/*.csv` ＋ `<pack>/photos-inbox/npcs/batch/`）

- **整合工坊（`npm run tools` ➔ 👥 NPC 管理）**：
  - 「單一新增 NPC」表單直接新增／編輯／刪除 `<pack>/data/*.csv`，並可一鍵同步匯入遊戲與執行 `npm run check`。
  - 「批次匯入 NPC」可直接讀寫 `<pack>/photos-inbox/npcs/batch/*.{csv,tsv,xlsx,json}` 並即時預覽 GPS 世界座標與解析外表。

| 中文欄名 | 英文鍵名 | 說明與預設值 |
| --- | --- | --- |
| `名字` | `name` | NPC 顯示名稱 |
| `性別` | `gender` | `male` / `female` / `neutral` / `男` / `女` / `中性` |
| `緯度`、`經度` | `lat`、`lon`（或 `latlon: [lat, lon]`） | 真實 WGS84 GPS 座標，依錨點投影為世界 `(X, Z)` |
| `面向` | `facing` | `e` / `w` / `s`（預設） / `n` |
| `預設說的話` | `greeting` | 玩家靠近或按 `E` 時的對話內容 |
| `種類` | `archetype` | `human` / `cyclist` / `cat` / `dog` / `cow` / `horse` / `pig` / `panda` / `robot` / `plush` |
| `外表描述` | `appearance` | 自然語言外觀描述，自動萃取配色／髮型／服飾／配件 |
| `動作` | `animation` | 留空預設 `none` |
| `行政區` | `district` | 選填；預設依座標自動推算或 `daan` |
| `出現前置任務` | `appearAfterQuests` | 選填；以 `;` 分隔任務 ID 或填 JSON 陣列，全**完成**後此 NPC 才現身 |
| `接取後出現任務` | `appearOnQuestActive` | 選填；以 `;` 分隔任務 ID 或填 JSON 陣列，全**接取**後此 NPC 即現身（進行中與已完成皆維持顯示） |

---

## 四、同步、工坊 CSV 與手動修改 `index.js` 防踩坑守則

`npm run sync-inbox` 與工坊 CSV（`npm run batch-npcs`）各自管理不同來源目錄，平常互不衝突；以下情境最容易踩雷，維護 NPC 與建築時請務必留意。

### 1. 什麼時候跑 `npm run sync-inbox` 會出問題？
- **手動改了自動產生的 `index.js`，卻忘記刪掉首行 `// @generated-by-sync-inbox`**：
  - 來源 `info.json` 沒變時因快取命中看似沒事，但只要日後改了同一份 `info.json`（含同一陣列中的其他 NPC）、加了 `--force`，或引擎升級快取版本，手改內容就會被整份覆寫。
  - **做法**：決定改為手寫精雕時，務必**刪除首行 `// @generated-by-sync-inbox`**（並避免加上 `--force`），且建議把原本的 `info.json` 移出，避免雙頭維護。
- **在 `info.json` 中刪除或更改 `id`**：
  - 若目標目錄的 `index.js` 首行仍保留 `// @generated-by-sync-inbox`，`sync-inbox` 會自動刪除該舊 NPC／物件目錄；若有任務（`<pack>/quests/*.json`）綁定舊 `id`，任務目標將找不到對應角色。
- **與既有手寫 NPC 或批次 NPC 撞 `id`**：
  - 未加 `--force` 時：`sync-inbox` 偵測到非自動產生檔案會略過不寫，導致 `info.json` 的修改看似沒生效。
  - 加上 `--force` 時：會強制覆蓋同 ID 的手寫模組。

### 2. 什麼時候用工坊 CSV（`batch-npcs`）會出問題？
- **`data/*.csv` 與 `photos-inbox/npcs/batch/*.csv` 兩頭修改互相覆蓋**：
  - 工坊「➕ 單一新增 NPC」編輯的是 `<pack>/data/*.csv`，按下匯入時會**整份覆蓋複製**至 `<pack>/photos-inbox/npcs/batch/*.csv` 後再執行 `batch-import-npcs.mjs`。
  - 若手動改了 `batch/*.csv`，下次在工坊按匯入會被 `data/*.csv` 整份蓋掉；反之若只手動改 `data/*.csv` 卻只在終端機跑 `npm run batch-npcs`，`batch/*.csv` 仍是舊檔，修改不會生效。
- **在 CSV 中間刪除／插入列或改名字，導致 `npc-batch-xxxxxx` ID 位移**：
  - 未填寫 `id` 欄時，批次腳本會以「檔名 + 名字 + **列號**」做 SHA1 雜湊生成目錄 ID。刪除／插入中間列或改名會讓後方列號全部位移，導致後續 NPC 的 `npc-batch-*` ID 全數換新、舊目錄被清理；若有任務綁定舊 ID 便會斷鏈。
- **手改 `npc-batch-*/index.js` 卻未刪掉首行 `// @generated-by-batch-npc`**：
  - 只要同份 CSV 任一列新增、修改或刪除並重新匯入，該 CSV 對應的所有自動產生 `index.js` 都會重建，手改內容會消失。
- **以純文字編輯器手改 CSV 造成欄位錯位**：
  - 台詞中含未加雙引號的英文逗號 `,`，或漏打逗號都會讓 `面向`、`外表描述`、`行政區` 錯位；請優先透過工坊表單新增／編輯，由工坊自動處理 CSV 引號跳脫。
- **誤勾工坊上方的 `--force` 或 `--reroll`**：
  - `--force` 會強制覆寫同 ID 的非批次手寫 NPC；`--reroll` 會重新骰過該 CSV 中所有 NPC 的 `appearanceSeed`（未在 `description` 明寫的配色與髮型會整批變更）。

### 3. 手動修改 `index.js` 後需要重新執行 `npm run build` 嗎？
- **`npm run dev` 開發預覽**：**不需要**，存檔後 Vite 會直接重載生效。
- **`npm run preview` 或正式部署 `dist/`**：**需要**先執行 `npm run check` 與 `npm run build`（僅調整資料包 NPC／物件內容不需執行 `npm run build:pages`，該指令僅打包純主程式參考頁 `docs/index.html`）。

### 4. 建議維護方式對照表

| NPC 類型 | 建議維護來源 | 注意事項 |
| --- | --- | --- |
| **重要角色／多輪對話／室內 NPC／任務綁定 NPC** | `<pack>/photos-inbox/npcs/.../info.json`（指定固定英文 `id`）＋ `npm run sync-inbox` | 一律修改 `info.json`，不要直接改產出的 `index.js` |
| **一般街坊路人（純單輪台詞＋GPS 定位）** | 一律由整合工坊「👥 NPC 管理 ➔ 單一新增 NPC」表單維護並匯入 | 勿兩頭手動修改 `batch/*.csv` 或 `npc-batch-*/index.js`；若任務需綁定 NPC，建議改用 `info.json` 指定固定 `id` |
| **客製行為 NPC（如巡邏單車、特殊腳本）** | 直接手寫 `<pack>/npcs/<district>/<id>/index.js`（或刪掉自動產出檔首行 `// @generated-by-...`） | 轉為手寫後建議移除原 `info.json`／CSV 對應項目，避免後續混淆來源 |
