/**
 * 應用程式版本資訊（單一事實來源）：
 * 格式：vYYYY.MM.DD-rNN+<tag>
 * 每次修改可執行 `npm run bump-version -- <tag> "<摘要>"` 自動依當日日期遞增修訂次數
 */
export const APP_VERSION = {
  "version": "v2026.12.10-r08+mobile-loading-indoor-victory-polish",
  "shortVersion": "v2026.12.10-r08",
  "date": "2026-12-10",
  "revision": 8,
  "tag": "mobile-loading-indoor-victory-polish",
  "summary": "修正行動版 Loading Page 方向同步、限制室內佈置僅 /iamgod 可用、修正慶祝卡片重疊與光頭男子重播慶生選項",
  "history": [
    {
      "version": "v2026.12.10-r08+mobile-loading-indoor-victory-polish",
      "date": "2026-12-10",
      "revision": 8,
      "tag": "mobile-loading-indoor-victory-polish",
      "summary": "修正行動版 Loading Page 方向同步、限制室內佈置僅 /iamgod 可用、修正慶祝卡片重疊與光頭男子重播慶生選項"
    },
    {
      "version": "v2026.12.10-r07+shinkai-loading-and-cleanup",
      "date": "2026-12-10",
      "revision": 7,
      "tag": "shinkai-loading-and-cleanup",
      "summary": "改為原創新海誠風格不透明 Loading Page（含對應遊戲包主角與進度條）並瘦身清理重複檔案與廢棄樣式"
    },
    {
      "version": "v2026.12.10-r06+compress-vrm-glb-models",
      "date": "2026-12-10",
      "revision": 6,
      "tag": "compress-vrm-glb-models",
      "summary": "壓縮 VRM/GLB 內嵌貼圖並精簡未使用表情 morph targets，冷載體積大幅縮減並升級 SW 模型快取至 v2"
    },
    {
      "version": "v2026.12.10-r05+journey-loading-landing-redesign",
      "date": "2026-12-10",
      "revision": 5,
      "tag": "journey-loading-landing-redesign",
      "summary": "新增 Journey 風格不透明 Loading Page、重設計置中放大遊戲大廳、PWA 更新返回大廳與延長慢速 Wi-Fi 逾時"
    },
    {
      "version": "v2026.12.10-r04+ipad-npc-teleport-fix",
      "date": "2026-12-10",
      "revision": 4,
      "tag": "ipad-npc-teleport-fix",
      "summary": "修正 iPad 存檔／跨區傳送 NPC 佇列飢餓與誤卸載、遠端冷載暫時佔位無縫升級與 Safari 快取配額保護"
    },
    {
      "version": "v2026.12.10-r03+npc-remote-loading-perf",
      "date": "2026-12-10",
      "revision": 3,
      "tag": "npc-remote-loading-perf",
      "summary": "優化遠端 VRM/GLB 併發預抓、SW 模型快取與衝刺速度，修正逾時鎖死預設造型"
    },
    {
      "version": "v2026.12.10-r02+bread-birthday-5f-party",
      "date": "2026-12-10",
      "revision": 2,
      "tag": "bread-birthday-5f-party",
      "summary": "bread-adventure 主線完成時集結 NPC 至麵包的家 5F 以馴馴為中心舉辦 3D 蛋糕氣球慶生場景"
    },
    {
      "version": "v2026.12.10-r01+npc-bald-bun-animal-coat",
      "date": "2026-12-10",
      "revision": 1,
      "tag": "npc-bald-bun-animal-coat",
      "summary": "完整支援 VRM/GLB 光頭、男女與長輩單雙包包頭（防誤判斜背包）以及 GLB 貓狗動態毛色重繪"
    },
    {
      "version": "v2026.12.09-r08+perf-npc-zone-preload",
      "date": "2026-12-09",
      "revision": 8,
      "tag": "perf-npc-zone-preload",
      "summary": "重構 NPC 排程佇列與衝刺節流 LRU 回收、分區分幀建置與延遲描邊、首次載入預載設定風格 NPC"
    },
    {
      "version": "v2026.12.09-r07+pwa-auto-update",
      "date": "2026-12-09",
      "revision": 7,
      "tag": "pwa-auto-update",
      "summary": "PWA 沿用 APP_VERSION 單一版號實作自動偵測新版與清快取自動更新"
    },
    {
      "version": "v2026.12.09-r06+quest-collapsed-titles",
      "date": "2026-12-09",
      "revision": 6,
      "tag": "quest-collapsed-titles",
      "summary": "任務面板收合狀態下維持顯示進行中任務名稱清單與進度"
    },
    {
      "version": "v2026.12.09-r05+pwa-bread-icon-banner",
      "date": "2026-12-09",
      "revision": 5,
      "tag": "pwa-bread-icon-banner",
      "summary": "強化平板大廳首頁加入主畫面全螢幕引導並改用 bread.jpg 作為主畫面 PWA 圖示"
    },
    {
      "version": "v2026.12.09-r04+ipad-hud-birthday-victory",
      "date": "2026-12-09",
      "revision": 4,
      "tag": "ipad-hud-birthday-victory",
      "summary": "移除首頁風格與主角選單改由工坊決定、調整平板搖桿與置中全螢幕鈕、新增生日快樂通關慶祝畫面"
    },
    {
      "version": "v2026.12.09-r03+landing-page-pwa-ipad",
      "date": "2026-12-09",
      "revision": 3,
      "tag": "landing-page-pwa-ipad",
      "summary": "新增多資料包遊戲大廳首頁（packs.json＋工坊管理），修復 iPad 旋轉右半邊藍底並補齊 PWA 全螢幕規格"
    },
    {
      "version": "v2026.12.09-r02+victory-cheer-screen",
      "date": "2026-12-09",
      "revision": 2,
      "tag": "victory-cheer-screen",
      "summary": "新增全任務完成主角歡呼通關畫面與重新開始／繼續探索選項"
    },
    {
      "version": "v2026.12.09-r01+sync-inbox-multiregion-gps",
      "date": "2026-12-09",
      "revision": 1,
      "tag": "sync-inbox-multiregion-gps",
      "summary": "修正 sync-inbox.mjs 改用多區原點 projectLatLonToWorld，修復台中／高屏 NPC 經緯度超界問題"
    },
    {
      "version": "v2026.12.08-r04+tunghai-transit-stands",
      "date": "2026-12-08",
      "revision": 4,
      "tag": "tunghai-transit-stands",
      "summary": "新增東海大學校門計程車／公車招呼站與東海乳品小棧雙向接駁傳送站"
    },
    {
      "version": "v2026.12.08-r03+transit-quest-locks",
      "date": "2026-12-08",
      "revision": 3,
      "tag": "transit-quest-locks",
      "summary": "新增交通傳送前置任務解鎖系統（生活圈為主＋捷運／公車單站覆寫、未開放隱藏）與整合工坊設定介面"
    },
    {
      "version": "v2026.12.08-r02+visit-coords-gps",
      "date": "2026-12-08",
      "revision": 2,
      "tag": "visit-coords-gps",
      "summary": "修正任務 visit_coords 支援 GPS 經緯度自動換算與防室內誤觸，並更新探索化南新村座標"
    },
    {
      "version": "v2026.12.08-r01+tools-pack-path-labels",
      "date": "2026-12-08",
      "revision": 1,
      "tag": "tools-pack-path-labels",
      "summary": "更新工坊任務編輯器與批次 NPC 匯入頁面之舊路徑文案為資料包路徑"
    },
    {
      "version": "v2026.12.06-r05+add-panda-archetype",
      "date": "2026-12-06",
      "revision": 5,
      "tag": "add-panda-archetype",
      "summary": "新增熊貓（panda）動物種類並整合 giant-panda.glb 模型與工坊選項"
    },
    {
      "version": "v2026.12.06-r04+vite-watch-filter",
      "date": "2026-12-06",
      "revision": 4,
      "tag": "vite-watch-filter",
      "summary": "Vite 熱重載排除 data/ 與 photos-inbox/ 草稿並修正工坊 data/ 路徑文案"
    },
    {
      "version": "v2026.12.06-r03+npc-appear-on-active",
      "date": "2026-12-06",
      "revision": 3,
      "tag": "npc-appear-on-active",
      "summary": "新增 NPC 接取任務即出現條件 appearOnQuestActive（含工坊與批次匯入支援）"
    },
    {
      "version": "v2026.12.06-r02+fix-vrm-skirt-and-hair",
      "date": "2026-12-06",
      "revision": 2,
      "tag": "fix-vrm-skirt-and-hair",
      "summary": "修復洋裝 VRM 裙襬 SpringBone 反覆掀開震盪，並修正長髮與馬尾解析分派與 3D 流線髮型呈現"
    },
    {
      "version": "v2026.12.06-r01+quest-dialog-node",
      "date": "2026-12-06",
      "revision": 1,
      "tag": "quest-dialog-node",
      "summary": "任務支援指定 NPC 對話節點作為接取與目標完成條件，並於結束對話時結算"
    },
    {
      "version": "v2026.12.05-r11+studio-story-npc-dialog-editor",
      "date": "2026-12-05",
      "revision": 11,
      "tag": "studio-story-npc-dialog-editor",
      "summary": "整合工坊 NPC 管理新增劇情／多輪對話 NPC（info.json）與視覺化對話節點編輯器"
    },
    {
      "version": "v2026.12.05-r10+npc-desc-runtime",
      "date": "2026-12-05",
      "revision": 10,
      "tag": "npc-desc-runtime",
      "summary": "統一 NPC index.js 改為 description 執行期自動生成模型並補強外觀解析器"
    },
    {
      "version": "v2026.12.05-r09+fix-npc-csv-delete-sync",
      "date": "2026-12-05",
      "revision": 9,
      "tag": "fix-npc-csv-delete-sync",
      "summary": "修正整合工坊刪除 CSV NPC 與重新匯入時未同步清理 game-packs 過時 NPC 目錄的問題"
    },
    {
      "version": "v2026.12.05-r08+fix-main-player-model-ref",
      "date": "2026-12-05",
      "revision": 8,
      "tag": "fix-main-player-model-ref",
      "summary": "修正 main.js 移除 swapPlayerModel 匯入遺漏更新 window.__world 導致藍屏"
    },
    {
      "version": "v2026.12.05-r07+warm-unified-npcs-decoupled-player",
      "date": "2026-12-05",
      "revision": 7,
      "tag": "warm-unified-npcs-decoupled-player",
      "summary": "統一全 NPC 溫暖明亮風格並去除深色膚色，主角模型與世界主題完全脫鉤可自由混搭"
    }
  ]
};

export function formatVersionLabel({ verbose = false } = {}) {
  return verbose ? `${APP_VERSION.version}｜${APP_VERSION.summary}` : APP_VERSION.shortVersion;
}
