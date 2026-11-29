/**
 * 獨立開發工具共用底層模組（純 Node ESM，無外部相依）：
 * 提供嚴格路徑穿越防護、Atomic 寫檔、JSON 讀寫、靜態資源服務、專案腳本執行與安全關閉生命週期
 */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { resolveGamePack } from '../../scripts/lib/game-pack-config.mjs';

const execFileAsync = promisify(execFile);

export const PROJECT_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..'
);

export const SLUG_REGEX = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function getActiveGamePack() {
  return resolveGamePack({ env: process.env, allowMissing: true });
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

export function validateSlug(value) {
  return SLUG_REGEX.test(String(value || ''));
}

/**
 * 掃描目前啟用遊戲資料包 quests/*.json（相容 .js）任務包並回傳任務清單 [{ id, title, category, file }]
 */
export async function listProjectQuests() {
  const pack = getActiveGamePack();
  const questsDir = pack.questsDir;
  if (!fs.existsSync(questsDir)) return [];
  const reserved = new Set(['index.js', 'registry.js']);
  const files = fs
    .readdirSync(questsDir)
    .filter((f) => (f.endsWith('.json') || f.endsWith('.js')) && !reserved.has(f) && !f.startsWith('.'))
    .sort((a, b) => a.localeCompare(b));

  const out = [];
  for (const file of files) {
    try {
      const absPath = path.join(questsDir, file);
      let list = [];
      if (file.endsWith('.json')) {
        const parsed = JSON.parse(fs.readFileSync(absPath, 'utf8').replace(/^\uFEFF/, ''));
        list = Array.isArray(parsed) ? parsed : parsed ? [parsed] : [];
      } else {
        const url = `${pathToFileURL(absPath).href}?t=${Date.now()}-${Math.random()}`;
        const mod = await import(url);
        const exported = mod?.default;
        list = Array.isArray(exported) ? exported : exported ? [exported] : [];
      }
      for (const q of list) {
        if (!q || !q.id) continue;
        out.push({
          id: String(q.id),
          title: String(q.title || q.id),
          category: String(q.category || 'side'),
          file,
        });
      }
    } catch {
      // 略過讀取異常的任務檔案
    }
  }
  return out;
}

/**
 * 將相對路徑安全解析至 baseDir 之內；若企圖跳出（../ 或絕對路徑或含控制字元）則拋出錯誤
 */
export function resolveInside(baseDir, relTarget) {
  const raw = String(relTarget || '').trim();
  if (!raw || raw.includes('\0') || path.isAbsolute(raw)) {
    throw Object.assign(new Error('無效的路徑識別碼'), { statusCode: 400 });
  }
  const absBase = path.resolve(baseDir);
  const resolved = path.resolve(absBase, raw);
  const rel = path.relative(absBase, resolved);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
    throw Object.assign(new Error('拒絕跨目錄存取'), { statusCode: 400 });
  }
  return resolved;
}

/**
 * 驗證單層資料夾或檔案名稱（不可包含路徑分隔符、.. 與非法字元）
 */
export function assertSafeEntryName(name, { allowUnicode = true } = {}) {
  const s = String(name || '').trim();
  if (
    !s ||
    s === '.' ||
    s === '..' ||
    s.includes('..') ||
    /[\\/:*?"<>|\0]/.test(s)
  ) {
    throw Object.assign(new Error('名稱不可包含 .. 或路徑／系統非法字元'), {
      statusCode: 400,
    });
  }
  if (!allowUnicode && !SLUG_REGEX.test(s)) {
    throw Object.assign(new Error('名稱僅允許小寫英數與連字號'), { statusCode: 400 });
  }
  return s;
}

export function writeFileAtomic(filePath, content, encoding = 'utf8') {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, content, encoding);
  fs.renameSync(tmpPath, filePath);
}

export function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

export async function readJsonBody(req, maxBytes = 12 * 1024 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      throw Object.assign(new Error('請求內容超過大小限制'), { statusCode: 413 });
    }
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString('utf8').trim();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw Object.assign(new Error('JSON 格式無效'), { statusCode: 400 });
  }
}

export function serveStatic(res, publicDir, urlPath) {
  let clean = decodeURIComponent(String(urlPath || '/').split('?')[0]);
  if (clean === '/') clean = '/index.html';
  const rel = clean.replace(/^\/+/, '');
  let target;
  try {
    target = resolveInside(publicDir, rel);
  } catch {
    res.writeHead(400);
    res.end('Bad Request');
    return;
  }
  if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(target).pipe(res);
}

export async function runProjectScript(scriptRelPath, args = []) {
  const absScript = resolveInside(PROJECT_ROOT, scriptRelPath);
  try {
    const { stdout, stderr } = await execFileAsync(
      process.execPath,
      [absScript, ...args],
      {
        cwd: PROJECT_ROOT,
        timeout: 60000,
        maxBuffer: 4 * 1024 * 1024,
      }
    );
    return { ok: true, code: 0, stdout: stdout || '', stderr: stderr || '' };
  } catch (err) {
    return {
      ok: false,
      code: typeof err.code === 'number' ? err.code : 1,
      stdout: err.stdout || '',
      stderr: err.stderr || err.message || '執行失敗',
    };
  }
}

export function createToolServer({ name, publicDir, handleApi }) {
  const server = http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = reqUrl.pathname;

    try {
      if (pathname.startsWith('/api/')) {
        const handled = await handleApi({ req, res, url: reqUrl, pathname });
        if (!handled && !res.writableEnded) {
          sendJson(res, 404, { ok: false, error: `找不到 API 端點：${pathname}` });
        }
        return;
      }
      serveStatic(res, publicDir, pathname);
    } catch (err) {
      const status = err?.statusCode || 500;
      if (!res.writableEnded) {
        sendJson(res, status, {
          ok: false,
          error: err?.message || `[${name}] 伺服器內部錯誤`,
        });
      }
    }
  });
  return server;
}

export function startToolServer({
  name,
  defaultPort,
  publicDir,
  handleApi,
  port = Number(process.env.PORT) || defaultPort,
  host = '127.0.0.1',
}) {
  const server = createToolServer({ name, publicDir, handleApi });

  return new Promise((resolve) => {
    server.listen(port, host, () => {
      const addr = server.address();
      const actualPort = typeof addr === 'object' && addr ? addr.port : port;
      console.log(`[${name}] 已啟動：http://${host}:${actualPort}`);
      console.log(`[${name}] 專案目錄：${PROJECT_ROOT}`);
      resolve({ server, port: actualPort, host });
    });

    const shutdown = () => {
      server.close(() => process.exit(0));
    };
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  });
}
