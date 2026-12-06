import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import {
  ACTIVE_PACK_CONFIG_PATH,
  PROJECT_ROOT,
  readGameJson,
  resolveGamePack,
} from './scripts/lib/game-pack-config.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const VIRTUAL_IDS = {
  config: 'virtual:game-pack-config',
  quests: 'virtual:game-pack-quests',
  players: 'virtual:game-pack-players',
  objects: 'virtual:game-pack-objects',
  npcs: 'virtual:game-pack-npcs',
};
const RESOLVED_MAP = new Map(
  Object.entries(VIRTUAL_IDS).map(([key, id]) => [`\0${id}`, { key, id }])
);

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

function resolveRuntimePack(mode) {
  const isStandaloneFlag = mode === 'standalone';
  return resolveGamePack({
    env: process.env,
    standalone: isStandaloneFlag,
    allowMissing: true,
  });
}

function collectQuests(pack) {
  if (!pack.exists || !pack.questsDir || !fs.existsSync(pack.questsDir)) return [];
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
    .map((name) => ({ file: name, specifier: `@game-pack/quests/${name}` }));
}

function collectNpcs(pack) {
  const npcs = [];
  if (!pack.exists || !pack.npcsDir || !fs.existsSync(pack.npcsDir)) return npcs;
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
          specifier: `@game-pack/npcs/${toPosix(path.join(dist.name, npc.name, 'index.js'))}`,
        });
      }
    }
  }
  return npcs;
}

function collectNamedDirs(dir, packSubdir) {
  if (!dir || !fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name))
    .filter((d) => fs.existsSync(path.join(dir, d.name, 'index.js')))
    .map((d) => ({
      id: d.name,
      specifier: `@game-pack/${packSubdir}/${d.name}/index.js`,
    }));
}

/**
 * 嚴格拆分為 5 個無環（DAG）虛擬模組，避免 config 與引用 @engine/* 的內容產生循環依賴
 */
function buildVirtualSource(key, mode) {
  const pack = resolveRuntimePack(mode);
  if (key === 'config') {
    const gameConfig = readGameJson(pack.exists ? pack.rootDir : null, pack.id);
    const isStandaloneMode = pack.mode === 'standalone' || !pack.exists;
    return [
      `export const gameConfig = ${JSON.stringify(gameConfig)};`,
      `export const isStandaloneMode = ${JSON.stringify(isStandaloneMode)};`,
    ].join('\n');
  }

  if (key === 'quests') {
    const list = collectQuests(pack);
    const lines = [];
    const items = list.map((q, i) => {
      const v = `qMod_${i}`;
      lines.push(`import ${v} from ${JSON.stringify(q.specifier)};`);
      return `{ file: ${JSON.stringify(q.file)}, module: ${v} }`;
    });
    lines.push(`export const packQuestEntries = [${items.join(', ')}];`);
    return lines.join('\n');
  }

  if (key === 'players') {
    const list = pack.exists ? collectNamedDirs(pack.playerModelsDir, 'player-models') : [];
    const lines = [];
    const items = list.map((p, i) => {
      const v = `pMod_${i}`;
      lines.push(`import ${v} from ${JSON.stringify(p.specifier)};`);
      return `{ id: ${JSON.stringify(p.id)}, def: ${v} }`;
    });
    lines.push(`export const packPlayerModelEntries = [${items.join(', ')}];`);
    return lines.join('\n');
  }

  if (key === 'objects') {
    const list = pack.exists ? collectNamedDirs(pack.objectsDir, 'objects') : [];
    const lines = [];
    const items = list.map((o, i) => {
      const v = `oMod_${i}`;
      lines.push(`import ${v} from ${JSON.stringify(o.specifier)};`);
      return `{ id: ${JSON.stringify(o.id)}, def: ${v} }`;
    });
    lines.push(`export const packObjectEntries = [${items.join(', ')}];`);
    return lines.join('\n');
  }

  if (key === 'npcs') {
    const list = collectNpcs(pack);
    const lines = [];
    const items = list.map((n, i) => {
      const v = `nMod_${i}`;
      lines.push(`import ${v} from ${JSON.stringify(n.specifier)};`);
      return `{ district: ${JSON.stringify(n.district)}, id: ${JSON.stringify(n.id)}, def: ${v} }`;
    });
    lines.push(`export const packNpcEntries = [${items.join(', ')}];`);
    return lines.join('\n');
  }

  return '';
}

function gamePackPlugin(mode) {
  const pack = resolveRuntimePack(mode);
  const reverseVirtual = new Map(Object.entries(VIRTUAL_IDS).map(([k, v]) => [v, `\0${v}`]));

  return {
    name: 'simple-rpg-engine-game-pack',
    resolveId(id) {
      return reverseVirtual.get(id) || null;
    },
    load(id) {
      const entry = RESOLVED_MAP.get(id);
      if (!entry) return null;
      return buildVirtualSource(entry.key, mode);
    },
    transformIndexHtml(html) {
      const p = resolveRuntimePack(mode);
      const cfg = readGameJson(p.exists ? p.rootDir : null, p.id);
      const fullTitle = escapeHtml(`${cfg.title} — ${cfg.subtitle}`);
      const shortTitle = escapeHtml(cfg.title);
      return html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${fullTitle}</title>`)
        .replace(
          /<meta\s+name="apple-mobile-web-app-title"\s+content="[^"]*"\s*\/?>/,
          `<meta name="apple-mobile-web-app-title" content="${shortTitle}" />`
        );
    },
    configureServer(server) {
      const watchTargets = [ACTIVE_PACK_CONFIG_PATH];
      if (pack.rootDir) watchTargets.push(pack.rootDir);
      server.watcher.add(watchTargets);

      const runtimeDirs = [pack.questsDir, pack.npcsDir, pack.objectsDir, pack.playerModelsDir]
        .filter(Boolean)
        .map((d) => path.resolve(d));
      const gameJsonAbs = pack.gameJsonPath ? path.resolve(pack.gameJsonPath) : null;

      const isRuntimePackPath = (abs) => {
        if (abs === ACTIVE_PACK_CONFIG_PATH) return true;
        if (gameJsonAbs && abs === gameJsonAbs) return true;
        return runtimeDirs.some((dir) => abs === dir || abs.startsWith(`${dir}${path.sep}`));
      };

      const handleFsEvent = (changedPath) => {
        const abs = path.resolve(changedPath);
        if (isRuntimePackPath(abs)) {
          for (const resolvedId of RESOLVED_MAP.keys()) {
            const mod = server.moduleGraph.getModuleById(resolvedId);
            if (mod) server.moduleGraph.invalidateModule(mod);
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
  const rewriteMiddleware = (req, _res, next) => {
    const rawUrl = String(req.url || '');
    const [pathOnly, query] = rawUrl.split('?');
    const cleanPath = pathOnly.replace(/\/+$/, '');

    if (cleanPath.endsWith('/iamgod')) {
      req.url = `${basePrefix}/index.html`;
    } else if (cleanPath.includes('/assets/')) {
      const idx = cleanPath.indexOf('/assets/');
      const target = `${basePrefix}${cleanPath.slice(idx)}`;
      if (cleanPath !== target) {
        req.url = target + (query ? `?${query}` : '');
      }
    } else if (cleanPath.endsWith('/manifest.webmanifest') && cleanPath !== manifestPath) {
      req.url = manifestPath;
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

export default defineConfig(({ mode }) => {
  const pack = resolveRuntimePack(mode);
  const base = normalizeBase(process.env.VITE_BASE);
  const allowDirs = [PROJECT_ROOT];
  if (pack.rootDir) allowDirs.push(pack.rootDir);

  return {
    base,
    resolve: {
      alias: {
        '@engine': path.resolve(__dirname, 'src'),
        ...(pack.rootDir ? { '@game-pack': pack.rootDir } : {}),
      },
    },
    plugins: [gamePackPlugin(mode), godRouteFallbackPlugin(base)],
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
