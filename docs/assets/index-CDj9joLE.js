(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function i(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(n){if(n.ep)return;n.ep=!0;const r=i(n);fetch(n.href,r)}})();const ve="modulepreload",we=function(e,t){return new URL(e,t).href},te={},ke=function(t,i,o){let n=Promise.resolve();if(i&&i.length>0){let a=function(f){return Promise.all(f.map(m=>Promise.resolve(m).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};const c=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),u=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));n=a(i.map(f=>{if(f=we(f,o),f in te)return;te[f]=!0;const m=f.endsWith(".css"),g=m?'[rel="stylesheet"]':"";if(!!o)for(let p=c.length-1;p>=0;p--){const h=c[p];if(h.href===f&&(!m||h.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${g}`))return;const s=document.createElement("link");if(s.rel=m?"stylesheet":ve,m||(s.as="script"),s.crossOrigin="",s.href=f,u&&s.setAttribute("nonce",u),document.head.appendChild(s),m)return new Promise((p,h)=>{s.addEventListener("load",p),s.addEventListener("error",()=>h(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(a){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=a,window.dispatchEvent(c),!c.defaultPrevented)throw a}return n.then(a=>{for(const c of a||[])c.status==="rejected"&&r(c.reason);return t().catch(r)})},se=[],be="standalone",xe={gameConfig:{schemaVersion:1,id:"standalone",title:"simple_rpg_engine",subtitle:"3D 實景探索引擎・預設參考模型",badge:"simple_rpg_engine・參考模式",returningBadge:"simple_rpg_engine・歡迎回來",welcomeTitle:"歡迎來到 simple_rpg_engine",description:"目前以 simple_rpg_engine 純主程式引擎獨立運行（內建預設參考主角 default-hero、參考涼亭 sample-pavilion 與共享台灣實景底圖）。",saveNamespace:"simple_rpg_engine_ref",screenshotPrefix:"simple-rpg-engine",player:{defaultModelId:"default-hero",startPosition:{x:0,y:0,z:0,yaw:3.141592653589793,zoneName:"大安區・民輝公園",locationLabel:"臺北市大安區・民輝公園 (0, 0)",roomId:"world",floor:1}},home:{objectId:"",roomId:"",name:"",floor:1,coords:null},camera:{yaw:0,pitch:.4,distance:13.5},transitLocks:{zones:{},stations:{}},visualTheme:"shinkai",victory:{style:"cheer",triggerQuestId:"",badge:"",title:"",message:"",stage:null}},isStandaloneMode:!0},Le={quests:[],players:[],objects:[],npcs:[]};async function Pe(e){return xe}async function Me(e){return Le}let le={gameConfig:null,isStandaloneMode:!0},ce={quests:[],players:[],objects:[],npcs:[]},de=!1;function Ee({gameConfig:e=null,isStandaloneMode:t=!0}={}){le={gameConfig:e,isStandaloneMode:!!t}}function Ke(){return le}function Se({quests:e=[],players:t=[],objects:i=[],npcs:o=[]}={}){ce={quests:Array.isArray(e)?e:[],players:Array.isArray(t)?t:[],objects:Array.isArray(i)?i:[],npcs:Array.isArray(o)?o:[]}}function Ye(){return ce}function Ae(e){de=!!e}function Je(){return de}let P=!1,x=!1;function Z(){if(typeof navigator>"u")return!1;const e=navigator.userAgent||"",t=navigator.maxTouchPoints||0;return/iPad|iPhone|iPod/i.test(e)||navigator.platform==="MacIntel"&&t>1}function fe(){return Z()&&!W()}function N(){var r,a;if(typeof window>"u"||typeof navigator>"u")return!1;const e=navigator.userAgent||"",t=navigator.maxTouchPoints||0,i=!!((a=(r=window.matchMedia)==null?void 0:r.call(window,"(pointer: coarse)"))!=null&&a.matches),o=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Tablet|Mobile/i.test(e),n=navigator.platform==="MacIntel"&&t>1;return o||n||i&&t>0}function Ce(){if(!N())return"desktop";const e=typeof navigator<"u"&&navigator.userAgent||"",t=typeof navigator<"u"&&navigator.maxTouchPoints||0,i=typeof navigator<"u"&&navigator.platform==="MacIntel"&&t>1,o=typeof window<"u"?Math.min(window.innerWidth||0,window.innerHeight||0):0;return/iPad|Tablet/i.test(e)||i||o>=600?"tablet":"phone"}function Xe(){return P}function et(){var n,r;if(typeof window>"u")return{width:1280,height:720,rotated:!1};if(!P&&typeof document<"u"){const a=document.getElementById("app");if(a&&a.clientWidth>0&&a.clientHeight>0)return{width:Math.round(a.clientWidth),height:Math.round(a.clientHeight),rotated:!1}}const e=((n=document.documentElement)==null?void 0:n.clientWidth)||window.innerWidth||1280,t=((r=document.documentElement)==null?void 0:r.clientHeight)||window.innerHeight||720,i=Math.max(1,Math.round(e)),o=Math.max(1,Math.round(t));return P?{width:o,height:i,rotated:!0}:{width:i,height:o,rotated:!1}}function Te(e,t,i=P){return i?{dx:t,dy:-e}:{dx:e,dy:t}}function tt(e,t,i,o=P){const n=i.left+i.width/2,r=i.top+i.height/2;return Te(e-n,t-r,o)}async function S(){if(typeof screen>"u"||!screen.orientation||typeof screen.orientation.lock!="function")return!1;for(const e of["landscape","landscape-primary"])try{return await screen.orientation.lock(e),!0}catch{}return!1}function ue(){var e,t,i,o,n;if(typeof window>"u")return!1;try{if((t=(e=window.matchMedia)==null?void 0:e.call(window,"(display-mode: fullscreen)"))!=null&&t.matches||(o=(i=window.matchMedia)==null?void 0:i.call(window,"(display-mode: standalone)"))!=null&&o.matches||((n=window.navigator)==null?void 0:n.standalone)===!0)return!0}catch{}return!1}function W(){if(typeof document>"u")return!1;const e=document.documentElement;return e?e.requestFullscreen?document.fullscreenEnabled!==!1:e.webkitRequestFullscreen?document.webkitFullscreenEnabled!==!1:!1:!1}function L(){return typeof document>"u"?!1:!!(document.fullscreenElement||document.webkitFullscreenElement)}function _e(){var i;const e=N();if(fe()){if(x=!0,typeof document<"u"&&((i=document.body)==null||i.classList.add("pseudo-fullscreen")),typeof window<"u"){try{window.scrollTo(0,1)}catch{}window.dispatchEvent(new Event("resize"))}return e&&S(),Promise.resolve(!0)}if(typeof document>"u"||ue()||L())return e&&S(),Promise.resolve(!0);const t=document.documentElement;if(!t)return Promise.resolve(!1);try{if(typeof t.requestFullscreen=="function"){let o;try{o=t.requestFullscreen({navigationUI:"hide"})}catch{o=t.requestFullscreen()}return Promise.resolve(o).then(()=>(e&&S(),!0)).catch(()=>!1)}if(typeof t.webkitRequestFullscreen=="function")return t.webkitRequestFullscreen(),e&&S(),Promise.resolve(!0)}catch{}return Promise.resolve(!1)}function Ie(){var e;if(x)return x=!1,typeof document<"u"&&((e=document.body)==null||e.classList.remove("pseudo-fullscreen")),Promise.resolve(!0);if(typeof document>"u"||!L())return Promise.resolve(!1);try{if(typeof document.exitFullscreen=="function")return Promise.resolve(document.exitFullscreen()).then(()=>!0).catch(()=>!1);if(typeof document.webkitExitFullscreen=="function")return document.webkitExitFullscreen(),Promise.resolve(!0)}catch{}return Promise.resolve(!1)}async function it(){if(L())return await Ie(),{supported:W(),active:L()};const e=W(),t=await _e();return{supported:e&&t,active:L()}}function Ne(e){var f,m,g,R;if(typeof window>"u"||typeof document>"u")return()=>{};N()&&S();let t=0,i=0,o=0,n=0,r=null;const a=()=>{var X,ee;const s=window.visualViewport,p=Math.round(((X=document.documentElement)==null?void 0:X.clientWidth)||window.innerWidth||0),h=Math.round(((ee=document.documentElement)==null?void 0:ee.clientHeight)||window.innerHeight||0),M=N(),z=Z(),y=M&&h>p&&p>0,C=y&&(s!=null&&s.width)&&Math.abs(s.width-p)<=4?Math.round(s.width):p,T=y&&(s!=null&&s.height)&&Math.abs(s.height-h)<=4?Math.round(s.height):h,K=!!s&&(y||Math.abs((s.scale||1)-1)<.05&&Math.abs(s.width-p)<=4),ye=K?Math.round(s.offsetLeft||0):0,ge=K?Math.round(s.offsetTop||0):0;if(fe()?x=!0:z||(x=!1),P=y,r!==null&&r!==y&&!y)try{window.scrollTo(0,0)}catch{}r=y,document.body&&(document.body.classList.toggle("mobile-auto-landscape",y),document.body.classList.toggle("mobile-landscape",M),document.body.classList.toggle("device-tablet",Ce()==="tablet"),document.body.classList.toggle("apple-touch",z),document.body.classList.toggle("pseudo-fullscreen",x),document.body.classList.toggle("app-fullscreen",L()));const Y=y?T:C,J=y?C:T,b=document.documentElement.style;b.setProperty("--app-offset-x",`${ye}px`),b.setProperty("--app-offset-y",`${ge}px`),C>0&&b.setProperty("--app-width",`${C}px`),T>0&&b.setProperty("--app-height",`${T}px`),Y>0&&b.setProperty("--stage-width",`${Y}px`),J>0&&b.setProperty("--stage-height",`${J}px`),e==null||e()},c=()=>{t&&(window.clearTimeout(t),t=0),i&&(window.clearTimeout(i),i=0),o&&(window.clearTimeout(o),o=0),n&&typeof window.cancelAnimationFrame=="function"&&(window.cancelAnimationFrame(n),n=0)},d=()=>{a(),c(),typeof window.requestAnimationFrame=="function"&&(n=window.requestAnimationFrame(()=>{n=0,a()})),t=window.setTimeout(a,120),i=window.setTimeout(a,350),o=window.setTimeout(a,650)};a(),window.addEventListener("resize",d),window.addEventListener("orientationchange",d),(m=(f=screen.orientation)==null?void 0:f.addEventListener)==null||m.call(f,"change",d),document.addEventListener("fullscreenchange",d),document.addEventListener("webkitfullscreenchange",d),(g=window.visualViewport)==null||g.addEventListener("resize",a),(R=window.visualViewport)==null||R.addEventListener("scroll",a);let u=null;if(typeof ResizeObserver<"u"){u=new ResizeObserver(()=>a());const s=document.getElementById("app");s&&u.observe(s),document.documentElement&&u.observe(document.documentElement)}return()=>{var s,p,h,M;c(),u==null||u.disconnect(),window.removeEventListener("resize",d),window.removeEventListener("orientationchange",d),(p=(s=screen.orientation)==null?void 0:s.removeEventListener)==null||p.call(s,"change",d),document.removeEventListener("fullscreenchange",d),document.removeEventListener("webkitfullscreenchange",d),(h=window.visualViewport)==null||h.removeEventListener("resize",a),(M=window.visualViewport)==null||M.removeEventListener("scroll",a)}}const _={version:"v2026.12.10-r08+mobile-loading-indoor-victory-polish",shortVersion:"v2026.12.10-r08",date:"2026-12-10",revision:8,tag:"mobile-loading-indoor-victory-polish",summary:"修正行動版 Loading Page 方向同步、限制室內佈置僅 /iamgod 可用、修正慶祝卡片重疊與光頭男子重播慶生選項",history:[{version:"v2026.12.10-r08+mobile-loading-indoor-victory-polish",date:"2026-12-10",revision:8,tag:"mobile-loading-indoor-victory-polish",summary:"修正行動版 Loading Page 方向同步、限制室內佈置僅 /iamgod 可用、修正慶祝卡片重疊與光頭男子重播慶生選項"},{version:"v2026.12.10-r07+shinkai-loading-and-cleanup",date:"2026-12-10",revision:7,tag:"shinkai-loading-and-cleanup",summary:"改為原創新海誠風格不透明 Loading Page（含對應遊戲包主角與進度條）並瘦身清理重複檔案與廢棄樣式"},{version:"v2026.12.10-r06+compress-vrm-glb-models",date:"2026-12-10",revision:6,tag:"compress-vrm-glb-models",summary:"壓縮 VRM/GLB 內嵌貼圖並精簡未使用表情 morph targets，冷載體積大幅縮減並升級 SW 模型快取至 v2"},{version:"v2026.12.10-r05+journey-loading-landing-redesign",date:"2026-12-10",revision:5,tag:"journey-loading-landing-redesign",summary:"新增 Journey 風格不透明 Loading Page、重設計置中放大遊戲大廳、PWA 更新返回大廳與延長慢速 Wi-Fi 逾時"},{version:"v2026.12.10-r04+ipad-npc-teleport-fix",date:"2026-12-10",revision:4,tag:"ipad-npc-teleport-fix",summary:"修正 iPad 存檔／跨區傳送 NPC 佇列飢餓與誤卸載、遠端冷載暫時佔位無縫升級與 Safari 快取配額保護"},{version:"v2026.12.10-r03+npc-remote-loading-perf",date:"2026-12-10",revision:3,tag:"npc-remote-loading-perf",summary:"優化遠端 VRM/GLB 併發預抓、SW 模型快取與衝刺速度，修正逾時鎖死預設造型"},{version:"v2026.12.10-r02+bread-birthday-5f-party",date:"2026-12-10",revision:2,tag:"bread-birthday-5f-party",summary:"bread-adventure 主線完成時集結 NPC 至麵包的家 5F 以馴馴為中心舉辦 3D 蛋糕氣球慶生場景"},{version:"v2026.12.10-r01+npc-bald-bun-animal-coat",date:"2026-12-10",revision:1,tag:"npc-bald-bun-animal-coat",summary:"完整支援 VRM/GLB 光頭、男女與長輩單雙包包頭（防誤判斜背包）以及 GLB 貓狗動態毛色重繪"},{version:"v2026.12.09-r08+perf-npc-zone-preload",date:"2026-12-09",revision:8,tag:"perf-npc-zone-preload",summary:"重構 NPC 排程佇列與衝刺節流 LRU 回收、分區分幀建置與延遲描邊、首次載入預載設定風格 NPC"},{version:"v2026.12.09-r07+pwa-auto-update",date:"2026-12-09",revision:7,tag:"pwa-auto-update",summary:"PWA 沿用 APP_VERSION 單一版號實作自動偵測新版與清快取自動更新"},{version:"v2026.12.09-r06+quest-collapsed-titles",date:"2026-12-09",revision:6,tag:"quest-collapsed-titles",summary:"任務面板收合狀態下維持顯示進行中任務名稱清單與進度"},{version:"v2026.12.09-r05+pwa-bread-icon-banner",date:"2026-12-09",revision:5,tag:"pwa-bread-icon-banner",summary:"強化平板大廳首頁加入主畫面全螢幕引導並改用 bread.jpg 作為主畫面 PWA 圖示"},{version:"v2026.12.09-r04+ipad-hud-birthday-victory",date:"2026-12-09",revision:4,tag:"ipad-hud-birthday-victory",summary:"移除首頁風格與主角選單改由工坊決定、調整平板搖桿與置中全螢幕鈕、新增生日快樂通關慶祝畫面"},{version:"v2026.12.09-r03+landing-page-pwa-ipad",date:"2026-12-09",revision:3,tag:"landing-page-pwa-ipad",summary:"新增多資料包遊戲大廳首頁（packs.json＋工坊管理），修復 iPad 旋轉右半邊藍底並補齊 PWA 全螢幕規格"},{version:"v2026.12.09-r02+victory-cheer-screen",date:"2026-12-09",revision:2,tag:"victory-cheer-screen",summary:"新增全任務完成主角歡呼通關畫面與重新開始／繼續探索選項"},{version:"v2026.12.09-r01+sync-inbox-multiregion-gps",date:"2026-12-09",revision:1,tag:"sync-inbox-multiregion-gps",summary:"修正 sync-inbox.mjs 改用多區原點 projectLatLonToWorld，修復台中／高屏 NPC 經緯度超界問題"},{version:"v2026.12.08-r04+tunghai-transit-stands",date:"2026-12-08",revision:4,tag:"tunghai-transit-stands",summary:"新增東海大學校門計程車／公車招呼站與東海乳品小棧雙向接駁傳送站"},{version:"v2026.12.08-r03+transit-quest-locks",date:"2026-12-08",revision:3,tag:"transit-quest-locks",summary:"新增交通傳送前置任務解鎖系統（生活圈為主＋捷運／公車單站覆寫、未開放隱藏）與整合工坊設定介面"},{version:"v2026.12.08-r02+visit-coords-gps",date:"2026-12-08",revision:2,tag:"visit-coords-gps",summary:"修正任務 visit_coords 支援 GPS 經緯度自動換算與防室內誤觸，並更新探索化南新村座標"},{version:"v2026.12.08-r01+tools-pack-path-labels",date:"2026-12-08",revision:1,tag:"tools-pack-path-labels",summary:"更新工坊任務編輯器與批次 NPC 匯入頁面之舊路徑文案為資料包路徑"},{version:"v2026.12.06-r05+add-panda-archetype",date:"2026-12-06",revision:5,tag:"add-panda-archetype",summary:"新增熊貓（panda）動物種類並整合 giant-panda.glb 模型與工坊選項"},{version:"v2026.12.06-r04+vite-watch-filter",date:"2026-12-06",revision:4,tag:"vite-watch-filter",summary:"Vite 熱重載排除 data/ 與 photos-inbox/ 草稿並修正工坊 data/ 路徑文案"},{version:"v2026.12.06-r03+npc-appear-on-active",date:"2026-12-06",revision:3,tag:"npc-appear-on-active",summary:"新增 NPC 接取任務即出現條件 appearOnQuestActive（含工坊與批次匯入支援）"},{version:"v2026.12.06-r02+fix-vrm-skirt-and-hair",date:"2026-12-06",revision:2,tag:"fix-vrm-skirt-and-hair",summary:"修復洋裝 VRM 裙襬 SpringBone 反覆掀開震盪，並修正長髮與馬尾解析分派與 3D 流線髮型呈現"},{version:"v2026.12.06-r01+quest-dialog-node",date:"2026-12-06",revision:1,tag:"quest-dialog-node",summary:"任務支援指定 NPC 對話節點作為接取與目標完成條件，並於結束對話時結算"},{version:"v2026.12.05-r11+studio-story-npc-dialog-editor",date:"2026-12-05",revision:11,tag:"studio-story-npc-dialog-editor",summary:"整合工坊 NPC 管理新增劇情／多輪對話 NPC（info.json）與視覺化對話節點編輯器"},{version:"v2026.12.05-r10+npc-desc-runtime",date:"2026-12-05",revision:10,tag:"npc-desc-runtime",summary:"統一 NPC index.js 改為 description 執行期自動生成模型並補強外觀解析器"},{version:"v2026.12.05-r09+fix-npc-csv-delete-sync",date:"2026-12-05",revision:9,tag:"fix-npc-csv-delete-sync",summary:"修正整合工坊刪除 CSV NPC 與重新匯入時未同步清理 game-packs 過時 NPC 目錄的問題"},{version:"v2026.12.05-r08+fix-main-player-model-ref",date:"2026-12-05",revision:8,tag:"fix-main-player-model-ref",summary:"修正 main.js 移除 swapPlayerModel 匯入遺漏更新 window.__world 導致藍屏"},{version:"v2026.12.05-r07+warm-unified-npcs-decoupled-player",date:"2026-12-05",revision:7,tag:"warm-unified-npcs-decoupled-player",summary:"統一全 NPC 溫暖明亮風格並去除深色膚色，主角模型與世界主題完全脫鉤可自由混搭"}]},ie=String((_==null?void 0:_.version)||"").trim(),qe=8e3,Re=15e3,Fe=300*1e3,G="simple_rpg_engine.pwa_reload_target";let ne=!1,k=null,oe=0,E=null,q=!1;function pe(){var e;try{return((e=window.sessionStorage)==null?void 0:e.getItem(G))||""}catch{return""}}function he(e){try{if(!window.sessionStorage)return;e?window.sessionStorage.setItem(G,e):window.sessionStorage.removeItem(G)}catch{}}function We(e){if(typeof document>"u"||!document.body)return;let t=document.getElementById("pwa-update-toast");t||(t=document.createElement("div"),t.id="pwa-update-toast",t.className="pwa-update-toast",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=`🔄 偵測到新版本 ${e}，更新完成後將返回遊戲大廳…`}function Ge(){if(typeof window>"u")return"./";const e=new URL(window.location.href);if(e.searchParams.delete("pack"),e.hash){const t=e.hash.indexOf("?");if(t>=0){const i=e.hash.slice(0,t),o=new URLSearchParams(e.hash.slice(t+1));o.delete("pack");const n=o.toString();e.hash=n?`${i}?${n}`:i}}return e.toString()}async function Oe(){var e;try{(e=k==null?void 0:k.active)==null||e.postMessage({type:"CLEAR_CACHES"})}catch{}if(!(typeof window>"u"||!("caches"in window)))try{const t=await window.caches.keys();await Promise.all(t.filter(i=>!i.startsWith("simple-rpg-engine-models-")).map(i=>window.caches.delete(i)))}catch{}}async function Qe(){const e=typeof AbortController<"u"?new AbortController:null,t=e?setTimeout(()=>e.abort(),qe):0;try{const i=new URL(`./version.json?t=${Date.now()}`,window.location.href).toString(),o=await fetch(i,{cache:"no-store",signal:e==null?void 0:e.signal});if(!o.ok)return null;const n=await o.json();return!n||typeof n.version!="string"?null:n}catch{return null}finally{t&&clearTimeout(t)}}async function Be(e,t){if(q||pe()===e)return;q=!0,he(e),We(t||e),await Oe();const i=Ge(),o=typeof AbortController<"u"?new AbortController:null,n=o?setTimeout(()=>o.abort(),3e3):0;try{await fetch(i,{cache:"reload",signal:o==null?void 0:o.signal})}catch{}finally{n&&clearTimeout(n)}setTimeout(()=>{i&&i!==window.location.href?window.location.replace(i):window.location.reload()},450)}async function w({force:e=!1}={}){if(typeof window>"u"||typeof navigator>"u"||q||!ie||navigator.onLine===!1)return!1;const t=Date.now();return!e&&t-oe<Re?!1:E||(oe=t,E=(async()=>{try{k==null||k.update().catch(()=>{});const i=await Qe(),o=String((i==null?void 0:i.version)||"").trim();return o?o===ie?(pe()&&he(""),!1):(await Be(o,(i==null?void 0:i.shortVersion)||o),!0):!1}finally{E=null}})(),E)}function He(){if(!("serviceWorker"in navigator))return;const e=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{e&&!q&&w({force:!0})}),navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).then(t=>{k=t,t.waiting&&t.waiting.postMessage({type:"SKIP_WAITING"}),t.addEventListener("updatefound",()=>{const i=t.installing;i&&i.addEventListener("statechange",()=>{i.state==="installed"&&navigator.serviceWorker.controller&&i.postMessage({type:"SKIP_WAITING"})})})}).catch(()=>{})}function Ve(){if(typeof window>"u"||typeof navigator>"u"||ne)return;ne=!0;const e=()=>{He(),w({force:!0})};document.readyState==="complete"?e():window.addEventListener("load",e,{once:!0}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&w()}),window.addEventListener("pageshow",t=>{t.persisted&&w({force:!0})}),window.addEventListener("focus",()=>{w()}),window.addEventListener("online",()=>{w({force:!0})}),setInterval(()=>{document.visibilityState==="visible"&&w()},Fe)}function nt(){return typeof window>"u"?"":Z()&&!ue()?"💡 iPad / iPhone 建議點瀏覽器「分享 ➔ 加入主畫面」以無工具列全螢幕遊玩":""}let l=null,O=null,Q=null,B=null,H=null,V=null,I=null,U=null,j=null,v=0,D=0,A=8,$="default-hero";function Ue(e){const t=Number(e);return Number.isFinite(t)?Math.max(0,Math.min(100,Math.round(t))):A}function re(e){typeof e=="string"&&e.trim()&&($=e.trim());const t=$==="plush-bear";U&&(U.style.display=t?"":"none"),j&&(j.style.display=t?"none":"")}function je(){return typeof document>"u"||!document.body?null:(l&&l.isConnected||(l=document.createElement("div"),l.id="shinkai-loading-page",l.className="shinkai-loading-page",l.setAttribute("role","status"),l.setAttribute("aria-live","polite"),l.style.display="none",l.innerHTML=`
    <div class="shinkai-loading-backdrop" aria-hidden="true">
      <svg class="shinkai-loading-scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sk-sky-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#142e6c" />
            <stop offset="28%" stop-color="#2a62b8" />
            <stop offset="58%" stop-color="#5ba2e6" />
            <stop offset="84%" stop-color="#f7bf8b" />
            <stop offset="100%" stop-color="#fff2c4" />
          </linearGradient>
          <radialGradient id="sk-sun-glow" cx="74%" cy="56%" r="40%">
            <stop offset="0%" stop-color="#fffef0" stop-opacity="0.96" />
            <stop offset="18%" stop-color="#ffe7a3" stop-opacity="0.72" />
            <stop offset="48%" stop-color="#f8b279" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#f8b279" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="sk-comet-grad" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
            <stop offset="55%" stop-color="#d8f1ff" stop-opacity="0.72" />
            <stop offset="100%" stop-color="#fff6d4" stop-opacity="0.98" />
          </linearGradient>
          <linearGradient id="sk-godray" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff7d8" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#fff7d8" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="sk-cloud-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fffdf4" />
            <stop offset="32%" stop-color="#ffebc2" />
            <stop offset="72%" stop-color="#cbe4fa" />
            <stop offset="100%" stop-color="#7fa4dc" />
          </linearGradient>
          <linearGradient id="sk-cloud-shadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9cc0ef" />
            <stop offset="100%" stop-color="#587dc2" />
          </linearGradient>
          <linearGradient id="sk-hill-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#5a80bc" />
            <stop offset="100%" stop-color="#3c5a95" />
          </linearGradient>
          <linearGradient id="sk-hill-near" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stop-color="#346266" />
            <stop offset="55%" stop-color="#2c575c" />
            <stop offset="100%" stop-color="#1e3c48" />
          </linearGradient>
        </defs>

        <!-- 鈷藍至金橙暮色天穹 -->
        <rect width="1600" height="900" fill="url(#sk-sky-grad)" />
        <ellipse cx="1184" cy="504" rx="640" ry="400" fill="url(#sk-sun-glow)" />

        <!-- 斜向太陽神光束（God Rays）與柔焦光暈環 -->
        <polygon points="1184,480 420,900 660,900" fill="url(#sk-godray)" opacity="0.55" />
        <polygon points="1220,460 880,900 1090,900" fill="url(#sk-godray)" opacity="0.42" />
        <circle cx="965" cy="560" r="68" fill="#ffe7ad" opacity="0.16" />
        <circle cx="810" cy="615" r="42" fill="#b7e3ff" opacity="0.14" />
        <circle cx="1065" cy="528" r="26" fill="#fff7d8" opacity="0.22" />

        <!-- 遠空斜向飛機雲與黃昏星辰流星軌跡 -->
        <path d="M 85 170 Q 340 128 640 72" fill="none" stroke="#eef7ff" stroke-width="4" stroke-linecap="round" opacity="0.52" />
        <path d="M 105 186 Q 355 144 652 90" fill="none" stroke="#dbeeff" stroke-width="2.4" stroke-linecap="round" opacity="0.38" />
        <path d="M 960 74 Q 1165 138 1392 248" fill="none" stroke="url(#sk-comet-grad)" stroke-width="5.5" stroke-linecap="round" />
        <path d="M 1392 248 L 1384 236 L 1396 244 L 1408 238 L 1398 250 L 1404 263 L 1392 254 L 1380 260 Z" fill="#fffdf0" opacity="0.95" />
        <circle cx="290" cy="92" r="2.2" fill="#fff8dc" opacity="0.85" />
        <circle cx="480" cy="56" r="1.8" fill="#e6f4ff" opacity="0.72" />
        <circle cx="1220" cy="84" r="2.4" fill="#fff7d0" opacity="0.82" />
        <circle cx="1470" cy="148" r="2.0" fill="#e6f4ff" opacity="0.75" />

        <!-- 高聳逆光夏空積雲（左右對映，呈現強亮銀金邊緣與鈷藍雲底） -->
        <g opacity="0.96">
          <path d="M -40 590 C 10 515 95 495 162 528 C 195 442 296 420 368 470 C 425 415 520 432 552 505 C 618 498 672 548 662 605 L -40 605 Z" fill="url(#sk-cloud-rim)" />
          <path d="M 12 602 C 62 560 155 566 218 585 C 292 545 410 555 478 584 C 542 562 615 574 654 605 L -40 605 Z" fill="url(#sk-cloud-shadow)" opacity="0.78" />
        </g>
        <g opacity="0.97">
          <path d="M 935 582 C 960 515 1038 498 1094 522 C 1138 402 1265 376 1352 436 C 1418 358 1545 378 1640 468 L 1640 602 L 935 602 Z" fill="url(#sk-cloud-rim)" />
          <path d="M 970 598 C 1038 552 1150 562 1226 578 C 1320 536 1460 546 1640 582 L 1640 604 L 935 604 Z" fill="url(#sk-cloud-shadow)" opacity="0.72" />
        </g>

        <!-- 遠景山巒與台北天際線剪影 -->
        <path d="M 0 658 Q 220 590 480 632 T 1010 618 Q 1320 585 1600 636 L 1600 900 L 0 900 Z" fill="url(#sk-hill-far)" opacity="0.88" />
        <g fill="#45659f" opacity="0.72">
          <rect x="640" y="608" width="28" height="72" />
          <rect x="676" y="592" width="34" height="88" />
          <rect x="722" y="616" width="24" height="64" />
          <rect x="920" y="602" width="32" height="78" />
          <rect x="962" y="614" width="28" height="66" />
          <!-- 台北 101 剪影塔身與尖塔 -->
          <polygon points="1032,676 1039,554 1063,554 1070,676" />
          <rect x="1044" y="538" width="14" height="18" />
          <line x1="1051" y1="512" x2="1051" y2="538" stroke="#45659f" stroke-width="3.2" />
          <rect x="1086" y="604" width="30" height="76" />
          <rect x="1126" y="618" width="24" height="62" />
        </g>

        <!-- 近景公園綠坡與暖金逆光草地輪廓 -->
        <path d="M 0 704 Q 360 650 740 708 T 1600 688 L 1600 900 L 0 900 Z" fill="#467c72" opacity="0.92" />
        <path d="M 0 752 Q 420 698 920 746 T 1600 716 L 1600 900 L 0 900 Z" fill="url(#sk-hill-near)" />
        <path d="M 0 752 Q 420 698 920 746 T 1600 716" fill="none" stroke="#a6e2a5" stroke-width="3.5" opacity="0.45" />

        <!-- 與目前遊戲包一致的主角群組（由 playerModelId 動態顯示） -->
        <!-- 1. plush-bear 毛絨小熊主角 -->
        <g id="shinkai-hero-bear" data-hero="plush-bear" transform="translate(1248, 704)" style="display:none">
          <g class="shinkai-hero-bob">
            <ellipse cx="0" cy="44" rx="34" ry="8" fill="#132630" opacity="0.38" />
            <!-- 圓滾滾尾巴與耳朵 -->
            <circle cx="-26" cy="24" r="10" fill="#e4c392" stroke="#243050" stroke-width="3" />
            <circle cx="-18" cy="-54" r="12" fill="#e4c392" stroke="#243050" stroke-width="3" />
            <circle cx="-17" cy="-53" r="6.5" fill="#cca472" />
            <circle cx="20" cy="-54" r="12" fill="#e4c392" stroke="#243050" stroke-width="3" />
            <circle cx="19" cy="-53" r="6.5" fill="#cca472" />
            <!-- 水滴梨形小熊身體與手臂 -->
            <path d="M -26 6 Q -31 32 -18 40 L 18 40 Q 32 32 26 6 Q 23 -20 19 -36 Q 16 -54 0 -54 Q -16 -54 -19 -36 Q -23 -20 -26 6 Z" fill="#e4c392" stroke="#243050" stroke-width="3.2" />
            <ellipse cx="-2" cy="12" rx="14" ry="18" fill="#f3dbb4" opacity="0.82" />
            <!-- 小熊雙腳與微抬小手 -->
            <ellipse cx="-14" cy="40" rx="10" ry="6.5" fill="#d5ae78" stroke="#243050" stroke-width="2.6" />
            <ellipse cx="14" cy="40" rx="10" ry="6.5" fill="#d5ae78" stroke="#243050" stroke-width="2.6" />
            <path d="M -22 -14 Q -36 -4 -31 12 Q -25 18 -18 8" fill="#e4c392" stroke="#243050" stroke-width="2.8" stroke-linecap="round" />
            <path d="M 22 -14 Q 37 -24 34 -38 Q 28 -44 19 -30" fill="#e4c392" stroke="#243050" stroke-width="2.8" stroke-linecap="round" />
            <!-- 小熊臉部神韻（黑亮眼眸＋微笑嘴角） -->
            <ellipse cx="0" cy="-27" rx="11" ry="8" fill="#f5e3c2" />
            <circle cx="-8.5" cy="-36" r="3.4" fill="#171922" />
            <circle cx="-9.5" cy="-37.2" r="1.2" fill="#ffffff" />
            <circle cx="8.5" cy="-36" r="3.4" fill="#171922" />
            <circle cx="7.5" cy="-37.2" r="1.2" fill="#ffffff" />
            <ellipse cx="0" cy="-30" rx="4.2" ry="3" fill="#1b1d26" />
            <path d="M 0 -27 L 0 -23 M -5 -22 Q 0 -19 5 -22" fill="none" stroke="#3b2f26" stroke-width="2" stroke-linecap="round" />
          </g>
        </g>

        <!-- 2. default-hero 預設冒險者主角（純引擎或其他無指定小熊之資料包使用） -->
        <g id="shinkai-hero-explorer" data-hero="default-hero" transform="translate(1248, 704)">
          <g class="shinkai-hero-bob">
            <ellipse cx="0" cy="44" rx="28" ry="7" fill="#132630" opacity="0.38" />
            <rect x="-15" y="-20" width="16" height="28" rx="6" fill="#2f528f" stroke="#1b2640" stroke-width="2.8" />
            <path d="M -10 -24 L 10 -24 L 14 14 L -12 14 Z" fill="#3a66a8" stroke="#1b2640" stroke-width="2.8" />
            <path d="M -8 14 L -10 42 M 6 14 L 8 42" stroke="#223152" stroke-width="7.5" stroke-linecap="round" />
            <circle cx="1" cy="-38" r="13" fill="#fce4cc" stroke="#1b2640" stroke-width="2.8" />
            <path d="M -12 -38 Q -12 -53 2 -53 Q 16 -53 14 -36 Q 6 -44 -12 -38 Z" fill="#283454" />
            <path d="M -8 -23 Q 2 -16 14 -22" fill="none" stroke="#e25d4c" stroke-width="5.5" stroke-linecap="round" />
          </g>
        </g>
      </svg>

      <div class="shinkai-loading-motes">
        <span class="shinkai-mote" style="left:16%; animation-delay:0s; animation-duration:7.4s"></span>
        <span class="shinkai-mote" style="left:31%; animation-delay:1.5s; animation-duration:8.8s"></span>
        <span class="shinkai-mote" style="left:49%; animation-delay:0.8s; animation-duration:6.6s"></span>
        <span class="shinkai-mote" style="left:66%; animation-delay:2.2s; animation-duration:8.1s"></span>
        <span class="shinkai-mote" style="left:82%; animation-delay:1.1s; animation-duration:7.2s"></span>
      </div>
    </div>

    <div class="shinkai-loading-card">
      <div class="shinkai-loading-star" aria-hidden="true"><span></span></div>
      <h1 class="shinkai-loading-title" id="shinkai-loading-title">踏上實景晴空旅程</h1>
      <p class="shinkai-loading-subtitle" id="shinkai-loading-subtitle">微風與夏日積雲正準備就緒</p>

      <div
        class="shinkai-loading-track"
        id="shinkai-loading-track"
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="8"
      >
        <div class="shinkai-loading-fill" id="shinkai-loading-fill" style="width: 8%"></div>
      </div>

      <div class="shinkai-loading-meta">
        <span class="shinkai-loading-status" id="shinkai-loading-status">喚醒街景與旅人中...</span>
        <span class="shinkai-loading-pct" id="shinkai-loading-pct">8%</span>
      </div>
    </div>

    <div class="shinkai-loading-version">${_.version}</div>
  `,document.body.appendChild(l),O=l.querySelector("#shinkai-loading-title"),Q=l.querySelector("#shinkai-loading-subtitle"),B=l.querySelector("#shinkai-loading-status"),H=l.querySelector("#shinkai-loading-pct"),V=l.querySelector("#shinkai-loading-fill"),I=l.querySelector("#shinkai-loading-track"),U=l.querySelector("#shinkai-hero-bear"),j=l.querySelector("#shinkai-hero-explorer")),l)}function me({title:e,subtitle:t,status:i,progress:o,playerModelId:n}={}){typeof e=="string"&&e.trim()&&O&&(O.textContent=e.trim()),typeof t=="string"&&t.trim()&&Q&&(Q.textContent=t.trim()),typeof i=="string"&&i.trim()&&B&&(B.textContent=i.trim()),typeof n=="string"&&n.trim()?re(n):re($),o!=null&&(A=Ue(o),V&&(V.style.width=`${A}%`),H&&(H.textContent=`${A}%`),I==null||I.setAttribute("aria-valuenow",String(A)))}function De({title:e="踏上實景晴空旅程",subtitle:t="陽光、積雲與街道的故事即將展開",status:i="喚醒世界場景中...",progress:o=8,playerModelId:n=""}={}){const r=je();r&&(D++,v&&(clearTimeout(v),v=0),r.classList.remove("is-hiding"),r.style.display="flex",me({title:e,subtitle:t,status:i,progress:o,playerModelId:n}))}function F(e={}){!l||l.style.display==="none"||me(e)}function $e({immediate:e=!1}={}){if(!l)return;const t=D;if(v&&(clearTimeout(v),v=0),e){l.classList.remove("is-hiding"),l.style.display="none";return}l.classList.add("is-hiding"),v=setTimeout(()=>{v=0,D===t&&l&&(l.style.display="none",l.classList.remove("is-hiding"))},420)}Ve();function Ze(){if(typeof window>"u")return"";try{const e=new URLSearchParams(window.location.search).get("pack");if(e)return String(e).trim();const t=String(window.location.hash||""),i=t.indexOf("?");if(i>=0)return String(new URLSearchParams(t.slice(i)).get("pack")||"").trim()}catch{}return""}async function ze(e,{showBackToLobby:t=!1}={}){var a;const i=Ne(),o=document.getElementById("hud");o&&(o.innerHTML="");const n=se.find(c=>c.id===e)||null,r=(n==null?void 0:n.defaultPlayerModelId)||"default-hero";De({title:(n==null?void 0:n.title)||"載入冒險世界",subtitle:(n==null?void 0:n.subtitle)||"踏上屬於你的 3D 實景探索旅程",status:"讀取遊戲資料包設定...",progress:12,playerModelId:r});try{Ae(t);const c=await Pe(e);if(Ee(c),typeof document<"u"&&(c!=null&&c.gameConfig)){const u=c.gameConfig;document.title=`${u.title} — ${u.subtitle}`;const f=document.querySelector('meta[name="apple-mobile-web-app-title"]');f&&f.setAttribute("content",u.title),F({title:u.title,subtitle:u.subtitle,status:"載入世界地圖與角色清單...",progress:30,playerModelId:((a=u.player)==null?void 0:a.defaultModelId)||r})}else F({status:"載入世界地圖與角色清單...",progress:30,playerModelId:r});const d=await Me(e);Se(d),F({status:"啟動 3D 繪本渲染引擎...",progress:52}),await ke(()=>import("./main-DhpEzk2t.js"),[],import.meta.url)}catch(c){throw $e({immediate:!0}),c}finally{i==null||i()}}const ae=Ze();ae&&se.find(e=>e.id===ae);ze(be,{showBackToLobby:!1});export{_ as A,ke as _,Ke as a,Ye as b,Xe as c,N as d,tt as e,ue as f,et as g,L as h,Ne as i,Ce as j,nt as k,Je as l,Te as m,F as n,$e as o,_e as r,De as s,it as t,fe as u};
