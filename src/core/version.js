/**
 * 應用程式版本資訊（單一事實來源）：
 * 格式：vYYYY.MM.DD-rNN+<tag>
 * 每次修改可執行 `npm run bump-version -- <tag> "<摘要>"` 自動依當日日期遞增修訂次數
 */
export const APP_VERSION = {
  "version": "v2026.12.06-r05+add-panda-archetype",
  "shortVersion": "v2026.12.06-r05",
  "date": "2026-12-06",
  "revision": 5,
  "tag": "add-panda-archetype",
  "summary": "新增熊貓（panda）動物種類並整合 giant-panda.glb 模型與工坊選項",
  "history": [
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
    },
    {
      "version": "v2026.12.05-r06+glb-animals-elders-bikes",
      "date": "2026-12-05",
      "revision": 6,
      "tag": "glb-animals-elders-bikes",
      "summary": "整合貓狗動物、長輩動畫角色與 3D 腳踏車＋VRM 動漫騎士模型"
    },
    {
      "version": "v2026.12.05-r05+fix-vrm-wave-pose",
      "date": "2026-12-05",
      "revision": 5,
      "tag": "fix-vrm-wave-pose",
      "summary": "修正 VRM 揮手與歡呼手臂方向、掌心朝向、自然手肘擺動與長輩手杖位置"
    },
    {
      "version": "v2026.12.05-r04+vrm-multi-archetype-recolor",
      "date": "2026-12-05",
      "revision": 4,
      "tag": "vrm-multi-archetype-recolor",
      "summary": "支援 8 款未合併 VRM 原型智慧分派、髮衣褲鞋獨立換色、骨骼配件與長輩體態"
    },
    {
      "version": "v2026.12.05-r03+vrm-anime-npcs",
      "date": "2026-12-05",
      "revision": 3,
      "tag": "vrm-anime-npcs",
      "summary": "接入 VRM 1.0 動漫人物 NPC 系統（含貼圖去重、85m 懶載入與行動裝置效能最佳化）"
    },
    {
      "version": "v2026.12.05-r02+wenshan-road-streaming-fix",
      "date": "2026-12-05",
      "revision": 2,
      "tag": "wenshan-road-streaming-fix",
      "summary": "修復文山四區交界串流卸載錯亂、萬壽路北界截斷、主要幹道路口斑馬線與公車站／指南實小道路銜接"
    },
    {
      "version": "v2026.12.05-r01+shinkai-taiwan-street",
      "date": "2026-12-05",
      "revision": 1,
      "tag": "shinkai-taiwan-street",
      "summary": "新增新海誠晴空動畫主題、濟南路台灣街景細節與行動裝置效能最佳化"
    },
    {
      "version": "v2026.11.30-r01+subpath-docker",
      "date": "2026-11-30",
      "revision": 1,
      "tag": "subpath-docker",
      "summary": "支援 VITE_BASE 子路徑建置（/rpg/）與正式版 Nginx Docker 多階段部署"
    },
    {
      "version": "v2026.11.29-r18+rename-simple-rpg-engine-gh-pages",
      "date": "2026-11-29",
      "revision": 18,
      "tag": "rename-simple-rpg-engine-gh-pages",
      "summary": "將專案更名為 simple_rpg_engine 並新增 docs/index.html 供 GitHub Pages 展示預設參考模型"
    },
    {
      "version": "v2026.11.29-r17+fix-bluescreen-standalone-docs",
      "date": "2026-11-29",
      "revision": 17,
      "tag": "fix-bluescreen-standalone-docs",
      "summary": "修復資料包循環依賴開機藍屏、支援純引擎獨立參考模式、重整全專案文件並新增技術與PM復盤指南"
    },
    {
      "version": "v2026.11.29-r16+ghibli-only-game-pack-split",
      "date": "2026-11-29",
      "revision": 16,
      "tag": "ghibli-only-game-pack-split",
      "summary": "僅保留三種吉卜力風格並將任務、NPC、照片建模資料與起點分離為獨立遊戲資料包與工具鏈"
    },
    {
      "version": "v2026.11.29-r15+wenshan-nccu-osm-no-ymrt",
      "date": "2026-11-29",
      "revision": 15,
      "tag": "wenshan-nccu-osm-no-ymrt",
      "summary": "取消政大環狀線站並依OSM擴充動物園至政大操場北政國中政大實小清溪綠地政大附中街區與地標"
    },
    {
      "version": "v2026.11.29-r14+ipad-pseudofs-responsive-mobile-ui",
      "date": "2026-11-29",
      "revision": 14,
      "tag": "ipad-pseudofs-responsive-mobile-ui",
      "summary": "改採 iPad 偽全螢幕滿版配置、左側緊貼自適應搖桿與小地圖、放大右側按鈕並最佳化行動對話視窗尺寸與防干涉排版"
    },
    {
      "version": "v2026.11.29-r13+mobile-controls-gps-godmode",
      "date": "2026-11-29",
      "revision": 13,
      "tag": "mobile-controls-gps-godmode",
      "summary": "放大行動裝置方向搖桿、全螢幕左下角避讓、將小地圖移至搖桿上方，並限定 /iamgod 才顯示真實世界 GPS 座標"
    },
    {
      "version": "v2026.11.29-r12+fix-mobile-viewport-layout",
      "date": "2026-11-29",
      "revision": 12,
      "tag": "fix-mobile-viewport-layout",
      "summary": "修正行動裝置自動橫向旋轉時 inset 覆寫位移與 visualViewport 安全區對齊問題"
    },
    {
      "version": "v2026.11.29-r11+xiuming-dacheng-wanxing-boundary",
      "date": "2026-11-29",
      "revision": 11,
      "tag": "xiuming-dacheng-wanxing-boundary",
      "summary": "校正秀明路・大誠高中・萬興國小實景模型與公車站座標，重劃分區與校園合理邊界"
    },
    {
      "version": "v2026.11.29-r10+npc-appear-after-quests",
      "date": "2026-11-29",
      "revision": 10,
      "tag": "npc-appear-after-quests",
      "summary": "支援 NPC 綁定前置任務出現條件（appearAfterQuests），並同步更新整合工坊、批次 CSV 與建模工具"
    },
    {
      "version": "v2026.11.29-r09+hide-default-space-label",
      "date": "2026-11-29",
      "revision": 9,
      "tag": "hide-default-space-label",
      "summary": "隱藏所有大樓進入樓層選單中的 Default 空間字樣"
    },
    {
      "version": "v2026.11.29-r08+auto-building-size-by-floors",
      "date": "2026-11-29",
      "revision": 8,
      "tag": "auto-building-size-by-floors",
      "summary": "建築外觀尺寸全面改由 OSM 與 interior.floors 自動調整，並將秀明托兒所更新為 4 樓層住家大樓"
    },
    {
      "version": "v2026.11.29-r07+bus-network-same-district-review",
      "date": "2026-11-29",
      "revision": 7,
      "tag": "bus-network-same-district-review",
      "summary": "建立同行政區公車站共用接駁網路，並修正萬興國小與政大附中公車站座標碰撞與互動範圍"
    },
    {
      "version": "v2026.11.29-r06+quest-npc-giver-unlock",
      "date": "2026-11-29",
      "revision": 6,
      "tag": "quest-npc-giver-unlock",
      "summary": "非自動接取任務改為與發佈 NPC 說完話後才出現於任務面板，畫面僅顯示可接數量而不直接列出未接任務"
    }
  ]
};

export function formatVersionLabel({ verbose = false } = {}) {
  return verbose ? `${APP_VERSION.version}｜${APP_VERSION.summary}` : APP_VERSION.shortVersion;
}
