import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineConfig } from 'vite';
import {
  ACTIVE_PACK_CONFIG_PATH,
  DEFAULT_GAME_CONFIG,
  GAME_PACKS_DIR,
  PACKS_CATALOG_PATH,
  PROJECT_ROOT,
  readGameJson,
  resolveCatalogPacks,
} from './scripts/lib/game-pack-config.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const CATALOG_VIRTUAL_ID = 'virtual:game-pack-catalog';
const META_VIRTUAL_PREFIX = 'virtual:game-pack-meta/';
const CONTENT_VIRTUAL_PREFIX = 'virtual:game-pack-content/';
const VIRTUAL_NULL_PREFIX = '\0virtual:game-pack-';

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function collectQuests(pack) {
  if (!pack?.exists || !pack.questsDir || !fs.existsSync(pack.questsDir)) return [];
  const reserved = new Set(['index.js', 'registry.js']);
  return fs
    .readdirSync(pack.questsDir)
    .filter(
      (name) =>
        (name.endsWith('.json') || name.endsWith('.js')) &&
        !reserved.has(name) &&
        !name.startsWith('.')
    )
    .sort((a, b) => a.localeCompare(b))
    .map((name) => ({ file: name, specifier: `@game-pack-root/${pack.id}/quests/${name}` }));
}

function countQuestItems(pack) {
  if (!pack?.exists || !pack.questsDir || !fs.existsSync(pack.questsDir)) return 0;
  let total = 0;
  for (const name of fs.readdirSync(pack.questsDir)) {
    if (!name.endsWith('.json') || name.startsWith('.')) continue;
    try {
      const parsed = JSON.parse(
        fs.readFileSync(path.join(pack.questsDir, name), 'utf8').replace(/^\uFEFF/, '')
      );
      total += Array.isArray(parsed) ? parsed.filter((q) => q?.id).length : parsed?.id ? 1 : 0;
    } catch {
      // 忽略異常檔案
    }
  }
  return total;
}

function collectNpcs(pack) {
  const npcs = [];
  if (!pack?.exists || !pack.npcsDir || !fs.existsSync(pack.npcsDir)) return npcs;
  for (const dist of fs
    .readdirSync(pack.npcsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name))) {
    const distPath = path.join(pack.npcsDir, dist.name);
    for (const npc of fs
      .readdirSync(distPath, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .sort((a, b) => a.name.localeCompare(b.name))) {
      if (fs.existsSync(path.join(distPath, npc.name, 'index.js'))) {
        npcs.push({
          district: dist.name,
          id: npc.name,
          specifier: `@game-pack-root/${pack.id}/npcs/${toPosix(path.join(dist.name, npc.name, 'index.js'))}`,
        });
      }
    }
  }
  return npcs;
}

function collectNamedDirs(dir, packId, packSubdir) {
  if (!dir || !fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name))
    .filter((d) => fs.existsSync(path.join(dir, d.name, 'index.js')))
    .map((d) => ({
      id: d.name,
      specifier: `@game-pack-root/${packId}/${packSubdir}/${d.name}/index.js`,
    }));
}

function buildCatalogSource(mode) {
  const resolved = resolveCatalogPacks({
    env: process.env,
    standalone: mode === 'standalone',
  });

  const catalogEntries = resolved.packs.map((p) => {
    const cfg = readGameJson(p.rootDir, p.id);
    return {
      id: p.id,
      title: cfg.title,
      subtitle: cfg.subtitle,
      badge: cfg.badge,
      description: cfg.description,
      saveNamespace: cfg.saveNamespace,
      defaultPlayerModelId: cfg.player?.defaultModelId || 'default-hero',
      startZone: cfg.player?.startPosition?.zoneName || '大安區・民輝公園',
      questCount: countQuestItems(p),
      npcCount: collectNpcs(p).length,
      objectCount: collectNamedDirs(p.objectsDir, p.id, 'objects').length,
      isStandalone: false,
    };
  });

  if (resolved.landing.includeStandalone && !resolved.forceSinglePack) {
    catalogEntries.push({
      id: 'standalone',
      title: DEFAULT_GAME_CONFIG.title,
      subtitle: DEFAULT_GAME_CONFIG.subtitle,
      badge: DEFAULT_GAME_CONFIG.badge,
      description: DEFAULT_GAME_CONFIG.description,
      saveNamespace: DEFAULT_GAME_CONFIG.saveNamespace,
      defaultPlayerModelId: DEFAULT_GAME_CONFIG.player?.defaultModelId || 'default-hero',
      startZone: DEFAULT_GAME_CONFIG.player.startPosition.zoneName,
      questCount: 0,
      npcCount: 0,
      objectCount: 0,
      isStandalone: true,
    });
  }

  const metaCases = resolved.packs
    .map(
      (p) =>
        `    case ${JSON.stringify(p.id)}: return await import(${JSON.stringify(`${META_VIRTUAL_PREFIX}${p.id}`)});`
    )
    .join('\n');

  const contentCases = resolved.packs
    .map(
      (p) =>
        `    case ${JSON.stringify(p.id)}: return await import(${JSON.stringify(`${CONTENT_VIRTUAL_PREFIX}${p.id}`)});`
    )
    .join('\n');

  return [
    `export const landingConfig = ${JSON.stringify(resolved.landing)};`,
    `export const catalogEntries = ${JSON.stringify(catalogEntries)};`,
    `export const forceSinglePack = ${JSON.stringify(resolved.forceSinglePack)};`,
    `export const defaultPackId = ${JSON.stringify(resolved.defaultPackId)};`,
    `const STANDALONE_META = { gameConfig: ${JSON.stringify(DEFAULT_GAME_CONFIG)}, isStandaloneMode: true };`,
    `const EMPTY_CONTENT = { quests: [], players: [], objects: [], npcs: [] };`,
    `export async function loadPackMeta(packId) {`,
    `  switch (packId) {`,
    metaCases,
    `    default: return STANDALONE_META;`,
    `  }`,
    `}`,
    `export async function loadPackContent(packId) {`,
    `  switch (packId) {`,
    contentCases,
    `    default: return EMPTY_CONTENT;`,
    `  }`,
    `}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function buildPackMetaSource(packId, mode) {
  const resolved = resolveCatalogPacks({
    env: process.env,
    standalone: mode === 'standalone',
  });
  const pack = resolved.packs.find((p) => p.id === packId);
  if (!pack || !pack.exists) {
    return [
      `export const gameConfig = ${JSON.stringify(DEFAULT_GAME_CONFIG)};`,
      `export const isStandaloneMode = true;`,
    ].join('\n');
  }
  const gameConfig = readGameJson(pack.rootDir, pack.id);
  return [
    `export const gameConfig = ${JSON.stringify(gameConfig)};`,
    `export const isStandaloneMode = false;`,
  ].join('\n');
}

function buildPackContentSource(packId, mode) {
  const resolved = resolveCatalogPacks({
    env: process.env,
    standalone: mode === 'standalone',
  });
  const pack = resolved.packs.find((p) => p.id === packId);
  if (!pack || !pack.exists) {
    return [
      `export const quests = [];`,
      `export const players = [];`,
      `export const objects = [];`,
      `export const npcs = [];`,
    ].join('\n');
  }

  const lines = [];

  const questList = collectQuests(pack);
  const questItems = questList.map((q, i) => {
    const v = `qMod_${i}`;
    lines.push(`import ${v} from ${JSON.stringify(q.specifier)};`);
    return `{ file: ${JSON.stringify(q.file)}, module: ${v} }`;
  });
  lines.push(`export const quests = [${questItems.join(', ')}];`);

  const playerList = collectNamedDirs(pack.playerModelsDir, pack.id, 'player-models');
  const playerItems = playerList.map((p, i) => {
    const v = `pMod_${i}`;
    lines.push(`import ${v} from ${JSON.stringify(p.specifier)};`);
    return `{ id: ${JSON.stringify(p.id)}, def: ${v} }`;
  });
  lines.push(`export const players = [${playerItems.join(', ')}];`);

  const objList = collectNamedDirs(pack.objectsDir, pack.id, 'objects');
  const objItems = objList.map((o, i) => {
    const v = `oMod_${i}`;
    lines.push(`import ${v} from ${JSON.stringify(o.specifier)};`);
    return `{ id: ${JSON.stringify(o.id)}, def: ${v} }`;
  });
  lines.push(`export const objects = [${objItems.join(', ')}];`);

  const npcList = collectNpcs(pack);
  const npcItems = npcList.map((n, i) => {
    const v = `nMod_${i}`;
    lines.push(`import ${v} from ${JSON.stringify(n.specifier)};`);
    return `{ district: ${JSON.stringify(n.district)}, id: ${JSON.stringify(n.id)}, def: ${v} }`;
  });
  lines.push(`export const npcs = [${npcItems.join(', ')}];`);

  return lines.join('\n');
}

function gamePackPlugin(mode) {
  return {
    name: 'simple-rpg-engine-game-pack',
    resolveId(id) {
      if (
        id === CATALOG_VIRTUAL_ID ||
        id.startsWith(META_VIRTUAL_PREFIX) ||
        id.startsWith(CONTENT_VIRTUAL_PREFIX)
      ) {
        return `\0${id}`;
      }
      return null;
    },
    load(id) {
      if (id === `\0${CATALOG_VIRTUAL_ID}`) {
        return buildCatalogSource(mode);
      }
      if (id.startsWith(`\0${META_VIRTUAL_PREFIX}`)) {
        const packId = id.slice(`\0${META_VIRTUAL_PREFIX}`.length);
        return buildPackMetaSource(packId, mode);
      }
      if (id.startsWith(`\0${CONTENT_VIRTUAL_PREFIX}`)) {
        const packId = id.slice(`\0${CONTENT_VIRTUAL_PREFIX}`.length);
        return buildPackContentSource(packId, mode);
      }
      return null;
    },
    transformIndexHtml(html) {
      const resolved = resolveCatalogPacks({
        env: process.env,
        standalone: mode === 'standalone',
      });
      let pageTitle;
      let appShortTitle;
      if (resolved.forceSinglePack) {
        const single = resolved.packs[0];
        const cfg = readGameJson(single?.exists ? single.rootDir : null, single?.id || 'standalone');
        pageTitle = `${cfg.title} — ${cfg.subtitle}`;
        appShortTitle = cfg.title;
      } else {
        pageTitle = `${resolved.landing.landingTitle} — ${resolved.landing.landingSubtitle}`;
        appShortTitle = resolved.landing.landingTitle;
      }
      return html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(pageTitle)}</title>`)
        .replace(
          /<meta\s+name="apple-mobile-web-app-title"\s+content="[^"]*"\s*\/?>/,
          `<meta name="apple-mobile-web-app-title" content="${escapeHtml(appShortTitle)}" />`
        );
    },
    configureServer(server) {
      const initial = resolveCatalogPacks({
        env: process.env,
        standalone: mode === 'standalone',
      });
      const watchTargets = [ACTIVE_PACK_CONFIG_PATH, PACKS_CATALOG_PATH];
      for (const p of initial.packs) {
        if (p.rootDir) watchTargets.push(p.rootDir);
      }
      server.watcher.add(watchTargets);

      const isRuntimePackPath = (abs) => {
        if (abs === ACTIVE_PACK_CONFIG_PATH || abs === PACKS_CATALOG_PATH) return true;
        const fresh = resolveCatalogPacks({
          env: process.env,
          standalone: mode === 'standalone',
        });
        for (const p of fresh.packs) {
          if (p.gameJsonPath && abs === path.resolve(p.gameJsonPath)) return true;
          const runtimeDirs = [p.questsDir, p.npcsDir, p.objectsDir, p.playerModelsDir]
            .filter(Boolean)
            .map((d) => path.resolve(d));
          if (runtimeDirs.some((dir) => abs === dir || abs.startsWith(`${dir}${path.sep}`))) {
            return true;
          }
        }
        return false;
      };

      const handleFsEvent = (changedPath) => {
        const abs = path.resolve(changedPath);
        if (isRuntimePackPath(abs)) {
          for (const [id, mod] of server.moduleGraph.idToModuleMap.entries()) {
            if (id.startsWith(VIRTUAL_NULL_PREFIX)) {
              server.moduleGraph.invalidateModule(mod);
            }
          }
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', handleFsEvent);
      server.watcher.on('unlink', handleFsEvent);
      server.watcher.on('change', handleFsEvent);
    },
  };
}

function normalizeBase(raw) {
  const val = String(raw || '').trim();
  if (!val || val === '.' || val === './') return './';
  if (val === '/') return '/';
  return `/${val.replace(/^\/+|\/+$/g, '')}/`;
}

/**
 * 讓任何結尾為 `/iamgod` 的路徑（支援任意前綴，如 `/iamgod`、`/rpg/iamgod/`）
 * 在 dev 與 preview 模式都回傳 SPA index.html，並修正前綴路徑下的相對資源請求
 */
function godRouteFallbackPlugin(base = './') {
  const basePrefix = base && base !== './' && base !== '/' ? base.replace(/\/+$/, '') : '';
  const manifestPath = `${basePrefix}/manifest.webmanifest`;
  const swPath = `${basePrefix}/sw.js`;
  const versionPath = `${basePrefix}/version.json`;
  const rewriteMiddleware = (req, _res, next) => {
    const rawUrl = String(req.url || '');
    const [pathOnly, query] = rawUrl.split('?');
    const cleanPath = pathOnly.replace(/\/+$/, '');

    if (cleanPath.endsWith('/iamgod')) {
      req.url = `${basePrefix}/index.html${query ? `?${query}` : ''}`;
    } else if (cleanPath.includes('/assets/')) {
      const idx = cleanPath.indexOf('/assets/');
      const target = `${basePrefix}${cleanPath.slice(idx)}`;
      if (cleanPath !== target) {
        req.url = target + (query ? `?${query}` : '');
      }
    } else if (cleanPath.includes('/icons/')) {
      const idx = cleanPath.indexOf('/icons/');
      const target = `${basePrefix}${cleanPath.slice(idx)}`;
      if (cleanPath !== target) {
        req.url = target + (query ? `?${query}` : '');
      }
    } else if (cleanPath.includes('/models/')) {
      const idx = cleanPath.indexOf('/models/');
      const target = `${basePrefix}${cleanPath.slice(idx)}`;
      if (cleanPath !== target) {
        req.url = target + (query ? `?${query}` : '');
      }
    } else if (cleanPath.endsWith('/manifest.webmanifest') && cleanPath !== manifestPath) {
      req.url = manifestPath;
    } else if (cleanPath.endsWith('/sw.js') && cleanPath !== swPath) {
      req.url = swPath;
    } else if (cleanPath.endsWith('/version.json') && cleanPath !== versionPath) {
      req.url = `${versionPath}${query ? `?${query}` : ''}`;
    }
    next();
  };
  return {
    name: 'god-route-fallback',
    configureServer(server) {
      server.middlewares.use(rewriteMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteMiddleware);
    },
  };
}

/**
 * 建置期沿用 src/core/version.js 的單一版號：
 * 1. 輸出 version.json 供 PWA 啟動／前景切換時比對
 * 2. 將實際版號注入輸出目錄的 sw.js，讓每次升版自動清理舊快取並觸發更新
 */
function pwaVersionPlugin() {
  let resolvedOutDir = path.join(PROJECT_ROOT, 'dist');
  return {
    name: 'pwa-version-manifest',
    configResolved(config) {
      resolvedOutDir = path.resolve(config.root || PROJECT_ROOT, config.build?.outDir || 'dist');
    },
    async closeBundle() {
      const versionFile = path.join(PROJECT_ROOT, 'src/core/version.js');
      const { APP_VERSION } = await import(`${pathToFileURL(versionFile).href}?t=${Date.now()}`);
      const payload = {
        version: APP_VERSION.version,
        shortVersion: APP_VERSION.shortVersion,
        date: APP_VERSION.date,
        revision: APP_VERSION.revision,
        tag: APP_VERSION.tag,
        summary: APP_VERSION.summary,
      };
      fs.mkdirSync(resolvedOutDir, { recursive: true });
      fs.writeFileSync(
        path.join(resolvedOutDir, 'version.json'),
        `${JSON.stringify(payload, null, 2)}\n`,
        'utf8'
      );

      const outSwPath = path.join(resolvedOutDir, 'sw.js');
      if (fs.existsSync(outSwPath)) {
        const swContent = fs.readFileSync(outSwPath, 'utf8');
        fs.writeFileSync(
          outSwPath,
          swContent.replaceAll('__APP_VERSION__', String(APP_VERSION.version || 'dev')),
          'utf8'
        );
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const resolved = resolveCatalogPacks({
    env: process.env,
    standalone: mode === 'standalone',
  });
  const base = normalizeBase(process.env.VITE_BASE);
  const allowDirs = [PROJECT_ROOT];
  if (fs.existsSync(GAME_PACKS_DIR)) allowDirs.push(GAME_PACKS_DIR);
  for (const p of resolved.packs) {
    if (p.rootDir && !allowDirs.includes(p.rootDir)) allowDirs.push(p.rootDir);
  }

  const aliasEntries = [
    { find: '@engine', replacement: path.resolve(__dirname, 'src') },
  ];
  for (const p of resolved.packs) {
    if (p.rootDir) {
      aliasEntries.push({
        find: `@game-pack-root/${p.id}/`,
        replacement: `${toPosix(p.rootDir)}/`,
      });
    }
  }
  if (resolved.packs[0]?.rootDir) {
    aliasEntries.push({
      find: '@game-pack',
      replacement: resolved.packs[0].rootDir,
    });
  }

  return {
    base,
    resolve: {
      alias: aliasEntries,
    },
    plugins: [gamePackPlugin(mode), godRouteFallbackPlugin(base), pwaVersionPlugin()],
    server: {
      host: '0.0.0.0',
      port: 5173,
      allowedHosts: true,
      fs: {
        allow: allowDirs,
      },
    },
    preview: {
      host: '0.0.0.0',
      port: 4173,
      allowedHosts: true,
    },
  };
});
