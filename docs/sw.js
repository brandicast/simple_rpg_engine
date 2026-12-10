const APP_VERSION = 'v2026.12.10-r08+mobile-loading-indoor-victory-polish';
const CACHE_PREFIX = 'simple-rpg-engine-shell-';
const CACHE_NAME = `${CACHE_PREFIX}${APP_VERSION}`;
const MODEL_CACHE_NAME = 'simple-rpg-engine-models-v2';

async function putModelInCacheSafe(cache, req, res) {
  try {
    const retryClone = res.clone();
    try {
      await cache.put(req, res);
    } catch {
      const keys = await cache.keys();
      for (let i = 0; i < Math.min(2, keys.length); i++) {
        await cache.delete(keys[i]);
      }
      await cache.put(req, retryClone);
    }
  } catch {
    // 忽略 Safari CacheStorage 配額或私密瀏覽限制，確保模型仍正常載入
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME && key !== MODEL_CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const type = event.data?.type;
  if (type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (type === 'CLEAR_CACHES') {
    event.waitUntil(
      caches
        .keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter((key) => key.startsWith(CACHE_PREFIX))
              .map((key) => caches.delete(key))
          )
        )
    );
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return;

  // version.json 與 sw.js 必須永遠直連網路取得最新內容，絕不快取
  if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('/sw.js')) {
    event.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }

  // 靜態 3D 模型（.vrm / .glb）跨版本持久化 Cache-first，避免每次升版重抓數十 MB 模型檔
  if (/\.(?:vrm|glb)$/i.test(url.pathname)) {
    event.respondWith(
      caches
        .open(MODEL_CACHE_NAME)
        .then((cache) =>
          cache.match(req).then((cached) => {
            if (cached) {
              const cachedType = (cached.headers.get('content-type') || '').toLowerCase();
              if (!cachedType.includes('text/html')) {
                return cached;
              }
              cache.delete(req).catch(() => {});
            }
            return fetch(req).then((res) => {
              const contentType = (res.headers.get('content-type') || '').toLowerCase();
              if (
                res &&
                res.status === 200 &&
                res.type === 'basic' &&
                !contentType.includes('text/html')
              ) {
                putModelInCacheSafe(cache, req, res.clone());
              }
              return res;
            });
          })
        )
        .catch(() => fetch(req))
    );
    return;
  }

  // Network-first：優先讀取最新資源，離線時才退回快取
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
