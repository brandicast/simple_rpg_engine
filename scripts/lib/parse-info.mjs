/**
 * 解析 photos-inbox/(models|npcs)/.../info.json（主要格式）與舊版 info.txt（向後相容）
 */
import { parseAppearanceDescription, parseQuestIdList } from '../../src/world/npc-appearance-parser.js';

const TRUTH_SET = new Set(['是', '有', '可', '可以', 'true', 'yes', 'y', '1', 'on']);

function parseBool(val, fallback = false) {
  if (typeof val === 'boolean') return val;
  if (val === undefined || val === null || val === '') return fallback;
  return TRUTH_SET.has(String(val).trim().toLowerCase());
}

function parseNumList(val) {
  if (Array.isArray(val)) {
    const nums = val.map(Number).filter((n) => Number.isFinite(n));
    return nums.length > 0 ? nums : null;
  }
  if (!val) return null;
  const nums = String(val)
    .split(/[,，x×\s]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));
  return nums.length > 0 ? nums : null;
}

function parseCategory(val) {
  const v = String(val || '').trim().toLowerCase();
  if (!v) return 'building';
  if (v.includes('npc') || v.includes('角色') || v.includes('動物')) return 'npc';
  if (v.includes('建築') || v === 'building') return 'building';
  if (v.includes('地標') || v === 'landmark') return 'landmark';
  if (v.includes('道具') || v.includes('家具') || v === 'prop') return 'prop';
  return 'building';
}

export function parseFacing(val) {
  const v = String(val || '').trim().toLowerCase();
  if (!v) return 's';
  if (v.includes('北') || v === '-z' || v === 'n' || v === 'north') return 'n';
  if (v.includes('南') || v === '+z' || v === 's' || v === 'south') return 's';
  if (v.includes('東') || v === '+x' || v === 'e' || v === 'east') return 'e';
  if (v.includes('西') || v === '-x' || v === 'w' || v === 'west') return 'w';
  return 's';
}

function parseFloorType(rawType) {
  const t = String(rawType || '').trim().toLowerCase();
  if (t.includes('店') || t === 'shop' || t === 'store' || t.includes('餐') || t === 'cafe') return 'shop';
  if (t.includes('住') || t.includes('客廳') || t.includes('臥') || t === 'living') return 'living';
  if (t.includes('辦') || t.includes('書房') || t.includes('工作') || t === 'office' || t === 'study') return 'office';
  if (t.includes('頂') || t === 'rf' || t === 'rooftop') return 'rooftop';
  return 'default';
}

function normalizeFloorKey(key) {
  const s = String(key || '').trim().toUpperCase();
  if (s === 'RF' || s === 'ROOF' || s === '頂樓') return 'RF';
  const n = Number.parseInt(s.replace(/F$/i, ''), 10);
  return Number.isFinite(n) && n >= 1 ? String(n) : null;
}

function parseFloorConfigs(raw) {
  const configs = {};
  const listVal = raw['樓層配置'] || raw['floor_configs'] || raw['floors_config'] || '';
  if (listVal) {
    for (const part of listVal.split(/[;；,，]+/)) {
      const segs = part.trim().split(':');
      if (segs.length < 2) continue;
      const key = normalizeFloorKey(segs[0]);
      if (!key) continue;
      const type = parseFloorType(segs[1]);
      const label = (segs[2] || '').trim();
      const desc = (segs.slice(3).join(':') || '').trim();
      configs[key] = {
        type,
        ...(label ? { label } : {}),
        ...(desc ? { description: desc } : {}),
      };
    }
  }

  for (const [k, v] of Object.entries(raw)) {
    const m = k.match(/^(\d+f|rf)用途$/i);
    if (!m) continue;
    const key = normalizeFloorKey(m[1]);
    if (!key) continue;
    const parts = v.split('|').map((s) => s.trim());
    const type = parseFloorType(parts[0]);
    const label = parts[1] || '';
    const description = parts[2] || '';
    configs[key] = {
      ...(configs[key] || {}),
      type,
      ...(label ? { label } : {}),
      ...(description ? { description } : {}),
    };
  }
  return configs;
}

function parseFloorProps(raw) {
  const val = raw['室內擺設'] || raw['floor_props'] || raw['props'] || '';
  if (!val) return [];
  const props = [];
  for (const part of val.split(/[;；]+/)) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const m = trimmed.match(/^([^:]+):([^@]+)@([^@]+)(?:@(-?\d+(?:\.\d+)?))?$/);
    if (!m) continue;
    const floor = normalizeFloorKey(m[1]) || '1';
    const type = m[2].trim();
    const coords = m[3].split(',').map((n) => Number(n.trim()));
    if (coords.length < 2 || !Number.isFinite(coords[0]) || !Number.isFinite(coords[1])) continue;
    const rotDeg = m[4] !== undefined ? Number(m[4]) : 0;
    props.push({
      floor,
      type,
      x: coords[0],
      z: coords[1],
      rotY: Math.round(((rotDeg * Math.PI) / 180) * 100) / 100,
    });
  }
  return props;
}

export function parseArchetype(val, appearance = '') {
  const explicit = String(val || '').trim().toLowerCase();
  const matchToken = (text, allowHuman = false) => {
    if (text.includes('cyclist') || text.includes('單車騎士') || text.includes('騎腳踏車') || text.includes('腳踏車')) return 'cyclist';
    if (text.includes('cow') || text.includes('dairy') || text.includes('乳牛') || text.includes('奶牛') || /牛(?!仔)/.test(text)) return 'cow';
    if (text.includes('horse') || text.includes('pony') || text.includes('駿馬') || text.includes('小馬') || /馬(?!尾)/.test(text)) return 'horse';
    if (text.includes('pig') || text.includes('piggy') || text.includes('小豬') || text.includes('豬')) return 'pig';
    if (text.includes('panda') || text.includes('熊貓') || text.includes('貓熊')) return 'panda';
    if (text.includes('cat') || text.includes('貓')) return 'cat';
    if (text.includes('dog') || text.includes('狗') || text.includes('犬')) return 'dog';
    if (text.includes('robot') || text.includes('機器人')) return 'robot';
    if (text.includes('plush') || text.includes('熊') || text.includes('玩偶')) return 'plush';
    if (allowHuman && (text === 'human' || text.includes('人') || text === 'npc')) return 'human';
    return null;
  };
  if (explicit) {
    return matchToken(explicit, true) || 'human';
  }
  return matchToken(String(appearance || '').toLowerCase(), false) || 'human';
}

export function parseGender(val) {
  const v = String(val || '').trim().toLowerCase();
  if (!v) return 'neutral';
  if (v === 'f' || v.includes('female') || v.includes('girl') || v.includes('女')) return 'female';
  if (v === 'm' || v.includes('male') || v.includes('boy') || v.includes('男')) return 'male';
  return 'neutral';
}

export function parseNpcAnimation(val, fallback = 'none') {
  const v = String(val || '').trim().toLowerCase();
  if (!v) return fallback;
  if (v === 'none' || v === 'static' || v === 'no' || v.includes('無') || v.includes('沒動作') || v.includes('靜止')) {
    return 'none';
  }
  if (v.includes('cheer') || v.includes('歡呼') || v.includes('舉手')) return 'cheer';
  if (v.includes('wave') || v.includes('揮手') || v.includes('招手')) return 'wave';
  if (v.includes('nod') || v.includes('點頭')) return 'nod';
  if (v.includes('bounce') || v.includes('跳') || v.includes('彈跳')) return 'bounce';
  if (v.includes('look') || v.includes('張望') || v.includes('環顧')) return 'look';
  if (v.includes('ride') || v.includes('cycle') || v.includes('騎車') || v.includes('騎腳踏車')) return 'ride';
  if (v === 'idle' || v.includes('待機') || v.includes('呼吸')) return 'idle';
  return fallback;
}

function normalizeInlineNode(node) {
  if (!node || typeof node !== 'object' || Array.isArray(node)) return null;
  const out = {};
  if (node.title) out.title = String(node.title);
  if (node.text !== undefined) out.text = String(node.text);
  if (Array.isArray(node.steps)) {
    const steps = node.steps.map((s) => String(s)).filter(Boolean);
    if (steps.length > 0) out.steps = steps;
  }
  const opts = normalizeDialogOptions(node.options);
  if (opts.length > 0) out.options = opts;
  return out;
}

export function normalizeDialogOptions(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList
    .filter((o) => o && typeof o.label === 'string' && o.label.trim().length > 0)
    .map((o) => {
      const opt = {
        label: String(o.label),
        ...(o.sub ? { sub: String(o.sub) } : {}),
        ...(o.badge ? { badge: String(o.badge) } : {}),
        ...(o.badgeColor ? { badgeColor: String(o.badgeColor) } : {}),
        ...(o.action ? { action: String(o.action) } : {}),
        ...(o.reply ? { reply: String(o.reply) } : {}),
      };
      if (typeof o.next === 'string' && o.next.trim()) {
        opt.next = o.next.trim();
      } else if (o.next && typeof o.next === 'object') {
        const inline = normalizeInlineNode(o.next);
        if (inline) opt.next = inline;
      }
      return opt;
    });
}

export function normalizeDialogNodes(rawNodes) {
  if (!rawNodes || typeof rawNodes !== 'object' || Array.isArray(rawNodes)) return null;
  const out = {};
  for (const [k, v] of Object.entries(rawNodes)) {
    if (k.startsWith('_')) continue;
    const norm = normalizeInlineNode(v);
    if (norm) out[k] = norm;
  }
  return Object.keys(out).length > 0 ? out : null;
}

function parseNpcOptions(raw) {
  const options = [];
  for (let i = 1; i <= 9; i++) {
    const val = raw[`互動選項${i}`] || raw[`option${i}`] || raw[`選項${i}`];
    if (!val) continue;
    const [labelPart, replyPart] = val.split(/\s*(?:=>|->|｜)\s*/);
    const label = (labelPart || '').trim();
    const right = (replyPart || '').trim();
    if (!label) continue;
    if (/^(teleport|mrt|enter):/i.test(right)) {
      options.push({ label, action: right });
    } else {
      options.push({ label, reply: right || `關於「${label}」，歡迎多逛逛周圍喔！` });
    }
  }
  return options;
}

function normalizeJsonFloorConfigs(input) {
  const out = {};
  if (!input || typeof input !== 'object') return out;
  for (const [rawKey, cfg] of Object.entries(input)) {
    if (rawKey.startsWith('_')) continue;
    const key = normalizeFloorKey(rawKey);
    if (!key || !cfg || typeof cfg !== 'object') continue;
    out[key] = {
      ...cfg,
      type: parseFloorType(cfg.type || cfg.usage || 'default'),
    };
  }
  return out;
}

function normalizeJsonProps(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    const floor = normalizeFloorKey(item.floor ?? '1') || '1';
    const type = String(item.type || '').trim();
    const x = Number(item.x);
    const z = Number(item.z);
    if (!type || !Number.isFinite(x) || !Number.isFinite(z)) continue;
    const rotY = Number.isFinite(Number(item.rotY))
      ? Number(item.rotY)
      : Number.isFinite(Number(item.rotDeg))
        ? Math.round(((Number(item.rotDeg) * Math.PI) / 180) * 100) / 100
        : 0;
    out.push({
      floor,
      type,
      x,
      z,
      rotY,
      ...(item.label ? { label: String(item.label) } : {}),
    });
  }
  return out;
}

function stripJsonComments(text) {
  let out = '';
  let inString = false;
  let escape = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inString) {
      out += ch;
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
      continue;
    }
    if (ch === '/' && next === '/') {
      while (i < text.length && text[i] !== '\n') i++;
      out += '\n';
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i++;
      i++;
      continue;
    }
    out += ch;
  }
  return out;
}

/**
 * 解析結構化 info.json（同時相容巢狀 schema、註解欄位與扁平欄位）
 */
export function parseInfoJson(rawInput, { defaultCategory = 'building' } = {}) {
  const cleanText =
    typeof rawInput === 'string'
      ? stripJsonComments(rawInput.replace(/^\uFEFF/, ''))
      : rawInput;
  const json = typeof cleanText === 'string' ? JSON.parse(cleanText) : cleanText || {};
  const loc = json.location && typeof json.location === 'object' ? json.location : {};
  const app = json.appearance && typeof json.appearance === 'object' ? json.appearance : {};
  const inter = json.interaction && typeof json.interaction === 'object' ? json.interaction : {};
  const intr = json.interior && typeof json.interior === 'object' ? json.interior : {};
  const dlg = json.dialog && typeof json.dialog === 'object' ? json.dialog : {};
  const npcCfg = json.npc && typeof json.npc === 'object' ? json.npc : {};

  const category = parseCategory(json.category ?? defaultCategory);
  const osmRaw = Number(loc.osmId ?? json.osmId);
  const coords = parseNumList(loc.coords ?? json.coords);
  const latlon = parseNumList(loc.latlon ?? json.latlon);
  const roomIdRaw = loc.roomId ?? json.roomId ?? intr.roomId ?? '';
  const roomId = roomIdRaw ? String(roomIdRaw).trim() : null;
  const floorRaw = loc.floor ?? json.floor ?? '1';
  const floor = normalizeFloorKey(floorRaw) || '1';
  const roomCoords = roomId ? parseNumList(loc.roomCoords ?? loc.coords ?? json.roomCoords ?? json.coords) : null;
  const appearAfterQuests = parseQuestIdList(
    json.appearAfterQuests ??
      json.appearAfterQuest ??
      loc.appearAfterQuests ??
      loc.appearAfterQuest ??
      npcCfg.appearAfterQuests ??
      npcCfg.appearAfterQuest
  );
  const appearOnQuestActive = parseQuestIdList(
    json.appearOnQuestActive ??
      json.appearAfterAcceptQuests ??
      json.appearAfterAcceptQuest ??
      loc.appearOnQuestActive ??
      npcCfg.appearOnQuestActive
  );
  const size = parseNumList(app.size ?? loc.appearance?.size ?? json.size);

  const enterable = parseBool(intr.enterable ?? json.enterable, false);
  const rawFloors = Number(intr.floors ?? json.floors);
  const hasExplicitFloors = Number.isFinite(rawFloors) && rawFloors >= 1;
  const floors = hasExplicitFloors ? Math.round(rawFloors) : 1;
  const hasStairs = parseBool(intr.hasStairs ?? json.hasStairs, floors >= 2);
  const hasRooftop = parseBool(intr.hasRooftop ?? json.hasRooftop, hasStairs);

  const rawColors =
    app.colors && typeof app.colors === 'object'
      ? app.colors
      : npcCfg.colors && typeof npcCfg.colors === 'object'
        ? npcCfg.colors
        : {};
  const topColor = app.color ?? json.color ?? rawColors.top ?? undefined;
  const appearanceDesc = app.description ?? npcCfg.appearance ?? json.description ?? '';

  const rawOptions = Array.isArray(dlg.options)
    ? dlg.options
    : Array.isArray(npcCfg.options)
      ? npcCfg.options
      : Array.isArray(json.options)
        ? json.options
        : [];
  const options = normalizeDialogOptions(rawOptions);
  const steps = Array.isArray(dlg.steps) ? dlg.steps.map((s) => String(s)).filter(Boolean) : [];
  const startNode = dlg.start ? String(dlg.start).trim() : null;
  const nodes = normalizeDialogNodes(dlg.nodes);
  const gender = parseGender(app.gender ?? npcCfg.gender ?? json.gender);
  const archetype = parseArchetype(app.archetype ?? npcCfg.archetype ?? json.archetype, appearanceDesc);
  const animation = parseNpcAnimation(app.animation ?? npcCfg.animation ?? json.animation);
  const parsedAppearance =
    category === 'npc'
      ? parseAppearanceDescription(appearanceDesc, {
          archetype,
          gender,
          name: String(json.name || json.id || 'NPC').trim(),
          explicit: { animation },
        })
      : null;

  return {
    id: json.id ? String(json.id).trim() : null,
    name: json.name ? String(json.name).trim() : null,
    category,
    district: (json.district || loc.district || 'daan').trim().toLowerCase(),
    osmId: Number.isFinite(osmRaw) && osmRaw > 0 ? Math.round(osmRaw) : null,
    snapOsm: parseBool(loc.snapOsm ?? json.snapOsm, true),
    address: loc.address ?? json.address ?? null,
    coords: coords && coords.length >= 2 ? [coords[0], coords[1]] : null,
    latlon: latlon && latlon.length >= 2 ? [latlon[0], latlon[1]] : null,
    roomId,
    floor,
    roomCoords: roomCoords && roomCoords.length >= 2 ? [roomCoords[0], roomCoords[1]] : null,
    appearAfterQuests,
    appearOnQuestActive,
    facing: parseFacing(app.facing ?? loc.facing ?? json.facing),
    size: size && size.length >= 3 ? [size[0], size[1], size[2]] : null,
    color: category !== 'npc' ? (topColor || null) : null,
    interactive: parseBool(inter.enabled ?? json.interactive, category === 'npc'),
    interactLabel: inter.label ?? json.interactLabel ?? null,
    interactText: inter.text ?? json.interactText ?? null,
    enterable,
    floors,
    hasExplicitFloors,
    hasStairs,
    hasRooftop,
    interiorNotes: intr.notes ?? json.interiorNotes ?? '',
    floorConfigs: normalizeJsonFloorConfigs(intr.floorConfigs ?? json.floorConfigs),
    floorProps: normalizeJsonProps(intr.props ?? intr.floorConfigs?.props ?? json.floorProps),
    npc: {
      archetype: parsedAppearance?.archetype || archetype,
      gender: parsedAppearance?.gender || gender,
      ...(parsedAppearance?.hairStyle ? { hairStyle: parsedAppearance.hairStyle } : {}),
      ...(parsedAppearance?.outfitStyle && parsedAppearance.outfitStyle !== 'default'
        ? { outfitStyle: parsedAppearance.outfitStyle }
        : {}),
      ...(parsedAppearance?.bodyScale ? { bodyScale: parsedAppearance.bodyScale } : {}),
      appearance: appearanceDesc,
      colors: parsedAppearance?.colors || {},
      accessories: parsedAppearance?.accessories || [],
      summaryTags: parsedAppearance?.summaryTags || [],
      animation: parsedAppearance?.animation || animation,
      greeting: dlg.greeting ?? npcCfg.greeting ?? inter.text ?? json.interactText ?? '',
      options,
      ...(steps.length > 0 ? { steps } : {}),
      ...(startNode ? { start: startNode } : {}),
      ...(nodes ? { nodes } : {}),
    },
    notes: json.notes ? String(json.notes) : '',
    raw: json,
  };
}

export function parseInfoText(rawText) {
  const text = String(rawText || '').replace(/^\uFEFF/, '');
  const raw = {};

  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('//')) continue;

    const match = trimmed.match(/^([^:：]+)[:：](.*)$/);
    if (!match) continue;
    const key = match[1].trim().toLowerCase();
    const value = match[2].trim();
    if (value) raw[key] = value;
  }

  const pick = (...keys) => {
    for (const k of keys) {
      if (raw[k] !== undefined) return raw[k];
    }
    return undefined;
  };

  const coordsList = parseNumList(pick('座標', 'coords', 'coord', 'position'));
  const latlonList = parseNumList(pick('經緯度', 'latlon', 'gps'));
  const sizeList = parseNumList(pick('尺寸', '大小', 'size'));
  const floorsNum = Number(pick('室內層數', '樓層', 'floors'));
  const osmIdNum = Number(pick('osm編號', 'osm_id', 'osmid'));
  const hasStairs = parseBool(pick('室內有樓梯', '是否有樓梯', '有樓梯', 'has_stairs', 'hasstairs'), false);
  const hasRooftop = parseBool(
    pick('頂樓可上去', '可上頂樓', '有頂樓', '頂樓', 'rooftop', 'has_rooftop', 'hasrooftop'),
    hasStairs
  );

  const appearance = pick('外觀描述', '外觀', '造型', 'appearance') || '';
  const accRaw = pick('配件', 'accessories') || '';
  const accessories = accRaw
    .split(/[,，、\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    id: pick('代號', 'id') || null,
    name: pick('名稱', '店名', 'name') || null,
    category: parseCategory(pick('種類', '類別', '類型', 'category')),
    district: (pick('行政區', '區域', 'district') || 'daan').trim().toLowerCase(),
    osmId: Number.isFinite(osmIdNum) && osmIdNum > 0 ? Math.round(osmIdNum) : null,
    snapOsm: parseBool(pick('貼齊osm', '對齊osm', 'snap_osm', 'snaposm'), true),
    address: pick('地址', 'address') || null,
    coords: coordsList && coordsList.length >= 2 ? [coordsList[0], coordsList[1]] : null,
    latlon: latlonList && latlonList.length >= 2 ? [latlonList[0], latlonList[1]] : null,
    roomId: null,
    floor: '1',
    roomCoords: null,
    appearAfterQuests: parseQuestIdList(pick('出現前置任務', '前置任務', 'appear_after_quests', 'appearafterquests')),
    appearOnQuestActive: parseQuestIdList(pick('接取後出現任務', '接取出現任務', 'appear_on_quest_active', 'appearonquestactive')),
    facing: parseFacing(pick('面向', '朝向', 'facing')),
    size: sizeList && sizeList.length >= 3 ? [sizeList[0], sizeList[1], sizeList[2]] : null,
    color: pick('主色', '顏色', 'color') || null,
    interactive: parseBool(pick('可互動', '是否可互動', 'interactive'), false),
    interactLabel: pick('互動提示', 'interact_label', 'interactlabel') || null,
    interactText: pick('互動內容', '介紹', 'interact_text', 'interacttext') || null,
    enterable: parseBool(pick('可進入', '是否可以進入', '是否可進入', 'enterable'), false),
    floors: Number.isFinite(floorsNum) && floorsNum >= 1 ? Math.round(floorsNum) : 1,
    hasExplicitFloors: Number.isFinite(floorsNum) && floorsNum >= 1,
    hasStairs,
    hasRooftop,
    interiorNotes: pick('室內備註', '室內說明', 'interior_notes', 'interiornotes') || '',
    floorConfigs: parseFloorConfigs(raw),
    floorProps: parseFloorProps(raw),
    npc: {
      archetype: parseArchetype(pick('角色體型', '體型', 'archetype'), appearance),
      appearance,
      colors: {
        top: pick('主色', '衣服顏色', 'color') || undefined,
        bottom: pick('副色', '褲子顏色', 'bottom_color') || undefined,
        hair: pick('髮色', 'hair_color') || undefined,
        skin: pick('膚色', 'skin_color') || undefined,
        accent: pick('點綴色', 'accent_color') || undefined,
      },
      accessories,
      animation: parseNpcAnimation(pick('待機動作', '動作', 'animation')),
      greeting: pick('開場白', '互動內容', 'greeting') || '',
      options: parseNpcOptions(raw),
    },
    notes: pick('備註', '說明', 'notes') || '',
    raw,
  };
}

/**
 * 解析 info.json 成為規格陣列（支援單一物件、頂層陣列 [...]，或 { npcs/items: [...] }）
 */
export function parseInfoJsonList(rawInput, { defaultCategory = 'building' } = {}) {
  const cleanText =
    typeof rawInput === 'string'
      ? stripJsonComments(rawInput.replace(/^\uFEFF/, ''))
      : rawInput;
  const parsed = typeof cleanText === 'string' ? JSON.parse(cleanText) : cleanText;

  if (Array.isArray(parsed)) {
    return parsed
      .filter((item) => item && typeof item === 'object' && !Array.isArray(item))
      .map((item) => parseInfoJson(item, { defaultCategory }));
  }

  if (parsed && typeof parsed === 'object') {
    const nestedList = Array.isArray(parsed.npcs)
      ? parsed.npcs
      : Array.isArray(parsed.items)
        ? parsed.items
        : null;
    if (nestedList) {
      return nestedList
        .filter((item) => item && typeof item === 'object' && !Array.isArray(item))
        .map((item) =>
          parseInfoJson(
            {
              ...(parsed.district && !item.district ? { district: parsed.district } : {}),
              ...(parsed.category && !item.category ? { category: parsed.category } : {}),
              ...item,
            },
            { defaultCategory }
          )
        );
    }
    return [parseInfoJson(parsed, { defaultCategory })];
  }

  return [];
}
