/**
 * 應用程式版本資訊（單一事實來源）：
 * 格式：vYYYY.MM.DD-rNN+<tag>
 * 每次修改可執行 `npm run bump-version -- <tag> "<摘要>"` 自動依當日日期遞增修訂次數
 */
export const APP_VERSION = {
  "version": "v2026.11.29-r18+rename-simple-rpg-engine-gh-pages",
  "shortVersion": "v2026.11.29-r18",
  "date": "2026-11-29",
  "revision": 18,
  "tag": "rename-simple-rpg-engine-gh-pages",
  "summary": "將專案更名為 simple_rpg_engine 並新增 docs/index.html 供 GitHub Pages 展示預設參考模型",
  "history": [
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
    },
    {
      "version": "v2026.11.29-r05+npc-info-auto-appearance",
      "date": "2026-11-29",
      "revision": 5,
      "tag": "npc-info-auto-appearance",
      "summary": "取消 NPC info.json 的 hairStyle、colors、accessories 手動欄位，改由 appearance.description 自動解析產生"
    },
    {
      "version": "v2026.11.29-r04+indoor-npc-info-json",
      "date": "2026-11-29",
      "revision": 4,
      "tag": "indoor-npc-info-json",
      "summary": "支援 NPC info.json 設定初始室內房間與樓層（location.roomId / floor）並更新 _template 範本"
    },
    {
      "version": "v2026.11.29-r03+unified-tools-npc-csv-quest-moves",
      "date": "2026-11-29",
      "revision": 3,
      "tag": "unified-tools-npc-csv-quest-moves",
      "summary": "合併 tools 單一整合工坊 Web App、新增單一 NPC 表單寫回 tools/data CSV，並支援任務完成後複選 NPC 移動至室內外指定地點與預設對話"
    },
    {
      "version": "v2026.11.29-r02+no-mountains-wenshan-bus-kaohsiung-npust",
      "date": "2026-11-29",
      "revision": 2,
      "tag": "no-mountains-wenshan-bus-kaohsiung-npust",
      "summary": "移除全圖山峰改綠地並於北科大設噴水池、拓展文山大生活圈與動物園公車路線、新增高鐵左營站與屏東科技大學及計程車接駁"
    },
    {
      "version": "v2026.11.29-r01+ntut-zone-boundary-picker",
      "date": "2026-11-29",
      "revision": 1,
      "tag": "ntut-zone-boundary-picker",
      "summary": "新增臺北科技大學週邊生活圈與四座精雕地標、升級選取大樓 info.json 複製與亂數 ID、新增未開放區域邊界防護"
    },
    {
      "version": "v2026.11.28-r04+interior-no-stairs-mobile-landscape",
      "date": "2026-11-28",
      "revision": 4,
      "tag": "interior-no-stairs-mobile-landscape",
      "summary": "移除室內樓梯改由外部選單進出各層且每層可回門口，並新增行動裝置自動轉橫向"
    },
    {
      "version": "v2026.11.28-r03+hud-gps-coords",
      "date": "2026-11-28",
      "revision": 3,
      "tag": "hud-gps-coords",
      "summary": "左上角座標面板新增真實世界 GPS 經緯度顯示與點擊複製"
    },
    {
      "version": "v2026.11.28-r02+themed-npc-styles",
      "date": "2026-11-28",
      "revision": 2,
      "tag": "themed-npc-styles",
      "summary": "新增原神、薩爾達與新海誠三套主題化 NPC 造型與專屬名牌（跟隨世界主題自動切換）"
    },
    {
      "version": "v2026.11.28-r01+seven-visual-themes",
      "date": "2026-11-28",
      "revision": 1,
      "tag": "seven-visual-themes",
      "summary": "新增原神、薩爾達與新海誠三種即時視覺風格（共 7 套主題切換）"
    },
    {
      "version": "v2026.11.27-r10+docs-reorg-handover",
      "date": "2026-11-27",
      "revision": 10,
      "tag": "docs-reorg-handover",
      "summary": "重整文件目錄至 docs/ 分類結構並補齊主程式與三大獨立工具交接文件"
    },
    {
      "version": "v2026.11.27-r09+quest-editor-rooms",
      "date": "2026-11-27",
      "revision": 9,
      "tag": "quest-editor-rooms",
      "summary": "修正任務編輯器掃描 interior.js 並補齊 enter_room 室內房間與樓層下拉選單"
    },
    {
      "version": "v2026.11.27-r08+fix-craftz-clone-crash",
      "date": "2026-11-27",
      "revision": 8,
      "tag": "fix-craftz-clone-crash",
      "summary": "修正主角材質 clone 時 userData.craftzColors 被 JSON 序列化導致開機藍屏崩潰問題"
    },
    {
      "version": "v2026.11.27-r07+craftzdog-4tone-style",
      "date": "2026-11-27",
      "revision": 7,
      "tag": "craftzdog-4tone-style",
      "summary": "採用craftzdog/ghibli-style-shader四階色相偏移格式新增第四種視覺風格(ghibli-4tone)"
    },
    {
      "version": "v2026.11.27-r06+npc-gps-cyclist-font",
      "date": "2026-11-27",
      "revision": 6,
      "tag": "npc-gps-cyclist-font",
      "summary": "批次匯入改用真實GPS座標與範本、新增騎腳踏車NPC、調整老鄭/阿煎/阿包/橘貓外觀與名稱、升級NPC高解析清晰名牌字體"
    },
    {
      "version": "v2026.11.27-r05+bread-adventure-tools",
      "date": "2026-11-27",
      "revision": 5,
      "tag": "bread-adventure-tools",
      "summary": "改名麵包探險記、預設吉卜力風、新增開源油畫厚塗風格、獨立三大編輯建模工具、修正NPC揮手與手機對話框"
    },
    {
      "version": "v2026.11.27-r04+ghibli-storybook",
      "date": "2026-11-27",
      "revision": 4,
      "tag": "ghibli-storybook",
      "summary": "新增吉卜力手繪水彩主題切換、EffectComposer 柔光後處理與方案 A 繪本圓潤 NPC"
    },
    {
      "version": "v2026.11.27-r03+iamgod-mobile-fs",
      "date": "2026-11-27",
      "revision": 3,
      "tag": "iamgod-mobile-fs",
      "summary": "任務編輯器限 /iamgod、任意前綴 /iamgod 判斷、版號制度與行動裝置全螢幕模式"
    }
  ]
};

export function formatVersionLabel({ verbose = false } = {}) {
  return verbose ? `${APP_VERSION.version}｜${APP_VERSION.summary}` : APP_VERSION.shortVersion;
}
