/**
 * 新海誠晴空風格全遮罩不透明載入畫面（Makoto Shinkai Sky & Skyline Loading Page）：
 * - 100% 不透明鈷藍晴空、逆光高聳積雲、對角飛機雲／流星軌跡與台北遠景天際線
 * - 依目前遊戲包設定（player.defaultModelId）顯示對應主角（如 plush-bear 小熊或預設探索者）
 * - 具即時進度條（Progress Bar）、百分比與階段提示，並維持 loadingToken 防競態保護
 */
import { APP_VERSION } from '../core/version.js';

let rootEl = null;
let titleEl = null;
let subtitleEl = null;
let statusEl = null;
let pctEl = null;
let fillEl = null;
let trackEl = null;
let bearHeroEl = null;
let explorerHeroEl = null;
let hideTimer = 0;
let loadingToken = 0;
let currentProgress = 8;
let currentHeroId = 'default-hero';

function clampProgress(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return currentProgress;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function syncHeroVisibility(heroId) {
  if (typeof heroId === 'string' && heroId.trim()) {
    currentHeroId = heroId.trim();
  }
  const showBear = currentHeroId === 'plush-bear';
  if (bearHeroEl) bearHeroEl.style.display = showBear ? '' : 'none';
  if (explorerHeroEl) explorerHeroEl.style.display = showBear ? 'none' : '';
}

function ensureLoadingDom() {
  if (typeof document === 'undefined' || !document.body) return null;
  if (rootEl && rootEl.isConnected) return rootEl;

  rootEl = document.createElement('div');
  rootEl.id = 'shinkai-loading-page';
  rootEl.className = 'shinkai-loading-page';
  rootEl.setAttribute('role', 'status');
  rootEl.setAttribute('aria-live', 'polite');
  rootEl.style.display = 'none';

  rootEl.innerHTML = `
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

    <div class="shinkai-loading-version">${APP_VERSION.version}</div>
  `;

  document.body.appendChild(rootEl);
  titleEl = rootEl.querySelector('#shinkai-loading-title');
  subtitleEl = rootEl.querySelector('#shinkai-loading-subtitle');
  statusEl = rootEl.querySelector('#shinkai-loading-status');
  pctEl = rootEl.querySelector('#shinkai-loading-pct');
  fillEl = rootEl.querySelector('#shinkai-loading-fill');
  trackEl = rootEl.querySelector('#shinkai-loading-track');
  bearHeroEl = rootEl.querySelector('#shinkai-hero-bear');
  explorerHeroEl = rootEl.querySelector('#shinkai-hero-explorer');
  return rootEl;
}

function applyFields({ title, subtitle, status, progress, playerModelId } = {}) {
  if (typeof title === 'string' && title.trim() && titleEl) {
    titleEl.textContent = title.trim();
  }
  if (typeof subtitle === 'string' && subtitle.trim() && subtitleEl) {
    subtitleEl.textContent = subtitle.trim();
  }
  if (typeof status === 'string' && status.trim() && statusEl) {
    statusEl.textContent = status.trim();
  }
  if (typeof playerModelId === 'string' && playerModelId.trim()) {
    syncHeroVisibility(playerModelId);
  } else {
    syncHeroVisibility(currentHeroId);
  }
  if (progress !== undefined && progress !== null) {
    currentProgress = clampProgress(progress);
    if (fillEl) fillEl.style.width = `${currentProgress}%`;
    if (pctEl) pctEl.textContent = `${currentProgress}%`;
    trackEl?.setAttribute('aria-valuenow', String(currentProgress));
  }
}

export function showLoadingPage({
  title = '踏上實景晴空旅程',
  subtitle = '陽光、積雲與街道的故事即將展開',
  status = '喚醒世界場景中...',
  progress = 8,
  playerModelId = '',
} = {}) {
  const el = ensureLoadingDom();
  if (!el) return;
  loadingToken++;
  if (hideTimer) {
    clearTimeout(hideTimer);
    hideTimer = 0;
  }
  el.classList.remove('is-hiding');
  el.style.display = 'flex';
  applyFields({ title, subtitle, status, progress, playerModelId });
}

export function updateLoadingPage(fields = {}) {
  if (!rootEl || rootEl.style.display === 'none') return;
  applyFields(fields);
}

export function hideLoadingPage({ immediate = false } = {}) {
  if (!rootEl) return;
  const tokenAtHide = loadingToken;
  if (hideTimer) {
    clearTimeout(hideTimer);
    hideTimer = 0;
  }
  if (immediate) {
    rootEl.classList.remove('is-hiding');
    rootEl.style.display = 'none';
    return;
  }
  rootEl.classList.add('is-hiding');
  hideTimer = setTimeout(() => {
    hideTimer = 0;
    if (loadingToken !== tokenAtHide) return;
    if (rootEl) {
      rootEl.style.display = 'none';
      rootEl.classList.remove('is-hiding');
    }
  }, 420);
}

export function isLoadingPageVisible() {
  return Boolean(rootEl && rootEl.style.display !== 'none');
}
