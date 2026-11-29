# 內容製作規格手冊：建築 `info.json`、室內多樓層與 NPC 雙軌匯入

本文件供內容創作者、企劃與 AI 助手編寫目前啟用資料包（`<pack>`）的場內建築、室內樓層、多輪 NPC 與試算表批次匯入使用。

---

## 一、場景物件與室內建築規格（`<pack>/photos-inbox/models/<名稱>/info.json`）

範本請參閱 `game-packs/bread-adventure/photos-inbox/models/_template/info.json`。所有方向欄位 `facing` 一律使用 **`e`（東）／`w`（西）／`s`（南）／`n`（北）**（程式底層仍向後相容 `+x`/`-x`/`+z`/`-z`）。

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
- **前置任務出現條件（`appearAfterQuests`）**：選填任務 ID 陣列（例如 `["q-minhui-welcome"]`）。指定前置任務尚未全數完成前，該 NPC 在場內會隱藏且無互動／碰撞，完成後立即現身！
- **對話選項原則**：若不需選項按鈕，請將 `dialog.options` 設為 `[]` 或省略，系統不會強迫產生預設按鈕。

### 外觀自動解析、`archetype` 與 `animation`
- `info.json` 不必手動填寫 `hairStyle`、`colors`、`accessories`，`sync-inbox` 會從 `appearance.description` 自動解析色彩、髮型、服裝、體型與配件（如 `hat`、`beret`、`beanie`、`glasses`、`sunglasses`、`apron`、`headphones`、`backpack`、`bowtie`、`mustache`、`cigarette`、`bicycle` 等）。
- `archetype` 支援：`human`、`cyclist`、`cat`、`dog`、`cow`、`horse`、`pig`、`robot`、`plush`。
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
| `種類` | `archetype` | `human` / `cyclist` / `cat` / `dog` / `cow` / `horse` / `pig` / `robot` / `plush` |
| `外表描述` | `appearance` | 自然語言外觀描述，自動萃取配色／髮型／服飾／配件 |
| `動作` | `animation` | 留空預設 `none` |
| `行政區` | `district` | 選填；預設依座標自動推算或 `daan` |
| `出現前置任務` | `appearAfterQuests` | 選填；以 `;` 分隔任務 ID 或填 JSON 陣列，全完成後此 NPC 才現身 |
