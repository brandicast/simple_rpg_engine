/**
 * 遊戲資料包管理工具 CLI：
 *   npm run game-pack -- list
 *   npm run game-pack -- use <pack-id>
 *   npm run game-pack -- create <pack-id> "<遊戲名稱>" [--x=0] [--z=0] [--zone=...] [--model=default-hero] [--activate]
 */
import {
  listGamePacks,
  resolveGamePack,
  scaffoldGamePack,
  writeActivePackId,
} from './lib/game-pack-config.mjs';

const rawArgs = process.argv.slice(2);
const positional = [];
const flags = {};

for (const arg of rawArgs) {
  if (arg.startsWith('--')) {
    const eq = arg.indexOf('=');
    if (eq > 2) {
      flags[arg.slice(2, eq)] = arg.slice(eq + 1);
    } else {
      flags[arg.slice(2)] = true;
    }
  } else {
    positional.push(arg);
  }
}

const cmd = positional[0] || 'list';

try {
  if (cmd === 'list') {
    const active = resolveGamePack({ env: process.env });
    const packs = listGamePacks();
    console.log(`目前啟用資料包：${active.id}（${active.relRoot}）`);
    for (const p of packs) {
      console.log(`  ${p.active ? '*' : ' '} ${p.id} — ${p.title}（${p.relRoot}）`);
    }
  } else if (cmd === 'use') {
    const targetId = positional[1];
    if (!targetId) {
      throw new Error('用法：npm run game-pack -- use <pack-id>');
    }
    const target = resolveGamePack({ pack: targetId });
    if (!target.rootDir) throw new Error(`找不到資料包：${targetId}`);
    const saved = writeActivePackId(targetId);
    console.log(`已切換啟用遊戲資料包為：${saved}`);
  } else if (cmd === 'create') {
    const packId = positional[1];
    const title = positional[2] || packId;
    if (!packId) {
      throw new Error('用法：npm run game-pack -- create <pack-id> "<遊戲名稱>"');
    }
    const res = scaffoldGamePack(packId, {
      title,
      x: flags.x,
      y: flags.y,
      z: flags.z,
      yaw: flags.yaw,
      zoneName: flags.zone,
      defaultModelId: flags.model,
      activate: Boolean(flags.activate),
    });
    console.log(`已建立新遊戲資料包：game-packs/${res.id}/（標題：${res.config.title}${flags.activate ? '，已立即啟用' : ''}）`);
  } else {
    throw new Error(`未知指令 "${cmd}"，支援：list | use | create`);
  }
} catch (err) {
  console.error(`[game-pack] ${err.message}`);
  process.exit(1);
}
