/**
 * 自動更新版號腳本：依當日日期 (YYYY.MM.DD) 遞增當日修訂次數 rNN 並附帶標籤與修改摘要
 *
 * 用法：
 *   npm run bump-version -- <tag> "<修改摘要>"
 *   npm run bump-version -- fix-minimap "修正小地圖縮放比例"
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_VERSION } from '../src/core/version.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const versionFile = path.join(root, 'src/core/version.js');

const args = process.argv.slice(2);
const rawTag = (args[0] || 'update').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || 'update';
const summary = (args.slice(1).join(' ') || '功能更新與維護').trim();

const now = new Date();
const yyyy = String(now.getFullYear());
const mm = String(now.getMonth() + 1).padStart(2, '0');
const dd = String(now.getDate()).padStart(2, '0');
const todayIso = `${yyyy}-${mm}-${dd}`;
const todayDot = `${yyyy}.${mm}.${dd}`;

const nextRev = APP_VERSION.date === todayIso ? Number(APP_VERSION.revision || 0) + 1 : 1;
const revTag = `r${String(nextRev).padStart(2, '0')}`;
const shortVersion = `v${todayDot}-${revTag}`;
const version = `${shortVersion}+${rawTag}`;

const nextHistory = [
  {
    version,
    date: todayIso,
    revision: nextRev,
    tag: rawTag,
    summary,
  },
  ...(Array.isArray(APP_VERSION.history) ? APP_VERSION.history : []),
].slice(0, 30);

const nextData = {
  version,
  shortVersion,
  date: todayIso,
  revision: nextRev,
  tag: rawTag,
  summary,
  history: nextHistory,
};

const content = `/**
 * 應用程式版本資訊（單一事實來源）：
 * 格式：vYYYY.MM.DD-rNN+<tag>
 * 每次修改可執行 \`npm run bump-version -- <tag> "<摘要>"\` 自動依當日日期遞增修訂次數
 */
export const APP_VERSION = ${JSON.stringify(nextData, null, 2)};

export function formatVersionLabel({ verbose = false } = {}) {
  return verbose ? \`\${APP_VERSION.version}｜\${APP_VERSION.summary}\` : APP_VERSION.shortVersion;
}
`;

fs.writeFileSync(versionFile, content, 'utf8');
console.log(`[bump-version] 已更新版本號：${version}（${summary}）`);
