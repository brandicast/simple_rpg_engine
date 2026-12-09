/**
 * 建置純主程式引擎（standalone 預設參考模型）至 docs/，供 GitHub Pages 直接展示：
 * - 先輸出至暫存目錄 .vite/pages-stage，再精準更新 docs/index.html、docs/manifest.webmanifest、docs/.nojekyll 與 docs/assets/
 * - 完整保留 docs/ 既有的 Markdown 文件與子目錄
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as viteBuild } from 'vite';

const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS_DIR = path.join(PROJECT_ROOT, 'docs');
const STAGE_DIR = path.join(PROJECT_ROOT, '.vite', 'pages-stage');

/**
 * 執行 standalone 模式建置並同步靜態參考頁產物至 docs/
 */
export async function buildPages() {
  fs.mkdirSync(DOCS_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(STAGE_DIR), { recursive: true });

  try {
    await viteBuild({
      root: PROJECT_ROOT,
      configFile: path.join(PROJECT_ROOT, 'vite.config.js'),
      mode: 'standalone',
      build: {
        outDir: STAGE_DIR,
        emptyOutDir: true,
      },
    });

    const stagedIndex = path.join(STAGE_DIR, 'index.html');
    const stagedAssets = path.join(STAGE_DIR, 'assets');
    const stagedManifest = path.join(STAGE_DIR, 'manifest.webmanifest');
    const stagedSw = path.join(STAGE_DIR, 'sw.js');
    const stagedVersion = path.join(STAGE_DIR, 'version.json');
    const stagedIcons = path.join(STAGE_DIR, 'icons');

    if (!fs.existsSync(stagedIndex) || !fs.existsSync(stagedAssets)) {
      throw new Error('Vite standalone 建置輸出不完整（缺少 index.html 或 assets/）');
    }

    const targetAssets = path.join(DOCS_DIR, 'assets');
    const targetIcons = path.join(DOCS_DIR, 'icons');
    fs.rmSync(targetAssets, { recursive: true, force: true });
    fs.rmSync(targetIcons, { recursive: true, force: true });

    fs.copyFileSync(stagedIndex, path.join(DOCS_DIR, 'index.html'));
    if (fs.existsSync(stagedManifest)) {
      fs.copyFileSync(stagedManifest, path.join(DOCS_DIR, 'manifest.webmanifest'));
    }
    if (fs.existsSync(stagedSw)) {
      fs.copyFileSync(stagedSw, path.join(DOCS_DIR, 'sw.js'));
    }
    if (fs.existsSync(stagedVersion)) {
      fs.copyFileSync(stagedVersion, path.join(DOCS_DIR, 'version.json'));
    }
    if (fs.existsSync(stagedIcons)) {
      fs.cpSync(stagedIcons, targetIcons, { recursive: true });
    }
    fs.cpSync(stagedAssets, targetAssets, { recursive: true });
    fs.writeFileSync(path.join(DOCS_DIR, '.nojekyll'), '', 'utf8');

    const assetFiles = fs.readdirSync(targetAssets);
    console.log(
      `[build:pages] 已更新 docs/index.html（純引擎預設參考模型），共 ${assetFiles.length} 個資產檔寫入 docs/assets/。`
    );
  } finally {
    fs.rmSync(STAGE_DIR, { recursive: true, force: true });
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  buildPages().catch((err) => {
    console.error('[build:pages] 建置失敗：', err);
    process.exit(1);
  });
}
