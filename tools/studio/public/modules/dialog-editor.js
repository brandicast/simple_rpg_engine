const BADGE_PRESETS = [
  ['#2f6f4f', '綠（八卦／一般）'],
  ['#d8433f', '紅（情報／重要）'],
  ['#1f3c8f', '藍（任務／導引）'],
  ['#b87333', '橘棕（店家／服務）'],
];

const BEHAVIOR_TYPES = [
  ['next', '跳轉至對話節點 (next)'],
  ['close', '結束關閉對話 (action: close)'],
  ['reply', '顯示單純回覆文字 (reply)'],
  ['teleport', '帶路傳送座標 (teleport:X,Z)'],
  ['mrt', '帶路至捷運／高鐵站 (mrt:ID)'],
  ['enter', '進入建築室內樓層 (enter:ID@F)'],
  ['quest', '觸發任務指令 (quest:...)'],
  ['custom_action', '自訂動作字串 (action)'],
];

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined && text !== null) el.textContent = text;
  return el;
}

function parseOptionToState(opt, nodeKey, idx, nodesOut, orderOut) {
  const base = {
    label: String(opt?.label || ''),
    sub: String(opt?.sub || ''),
    badge: String(opt?.badge || ''),
    badgeColor: String(opt?.badgeColor || ''),
    behavior: 'close',
    next: '',
    reply: '',
    action: '',
    tpX: '0',
    tpZ: '0',
    mrtId: '',
    enterRoomId: '',
    enterFloor: '1',
    questCmd: 'accept',
    questId: '',
    questObjId: '',
    secondaryAction: '',
  };

  if (opt?.next && typeof opt.next === 'object' && !Array.isArray(opt.next)) {
    let inlineKey = `${nodeKey || 'node'}_sub_${idx + 1}`;
    let seq = 1;
    while (nodesOut[inlineKey]) {
      seq++;
      inlineKey = `${nodeKey || 'node'}_sub_${idx + 1}_${seq}`;
    }
    orderOut.push(inlineKey);
    nodesOut[inlineKey] = parseRawNode(opt.next, inlineKey, nodesOut, orderOut);
    base.behavior = 'next';
    base.next = inlineKey;
    if (opt.action && String(opt.action).toLowerCase() !== 'close') {
      base.secondaryAction = String(opt.action);
    }
    return base;
  }

  if (typeof opt?.next === 'string' && opt.next.trim()) {
    base.behavior = 'next';
    base.next = opt.next.trim();
    if (opt.action && String(opt.action).toLowerCase() !== 'close') {
      base.secondaryAction = String(opt.action);
    }
    return base;
  }

  const rawAct = String(opt?.action || '').trim();
  if (rawAct) {
    const lower = rawAct.toLowerCase();
    if (lower === 'close') {
      base.behavior = 'close';
    } else if (lower.startsWith('teleport:')) {
      const parts = rawAct.slice('teleport:'.length).split(',').map((s) => s.trim());
      base.behavior = 'teleport';
      base.tpX = parts[0] || '0';
      base.tpZ = parts[1] || '0';
    } else if (lower.startsWith('mrt:')) {
      base.behavior = 'mrt';
      base.mrtId = rawAct.slice('mrt:'.length).trim();
    } else if (lower.startsWith('enter:')) {
      const rest = rawAct.slice('enter:'.length).trim();
      const [roomId, rawFloor] = rest.split('@');
      base.behavior = 'enter';
      base.enterRoomId = (roomId || '').trim();
      base.enterFloor = (rawFloor || '1').trim().toUpperCase();
    } else if (lower.startsWith('quest:')) {
      const parts = rawAct.slice('quest:'.length).split(':').map((s) => s.trim());
      base.behavior = 'quest';
      base.questCmd = ['accept', 'complete', 'progress'].includes((parts[0] || '').toLowerCase())
        ? parts[0].toLowerCase()
        : 'accept';
      base.questId = parts[1] || '';
      base.questObjId = parts[2] || '';
    } else {
      base.behavior = 'custom_action';
      base.action = rawAct;
    }
    return base;
  }

  if (opt?.reply !== undefined && opt?.reply !== null && String(opt.reply).trim() !== '') {
    base.behavior = 'reply';
    base.reply = String(opt.reply);
    return base;
  }

  base.behavior = 'reply';
  base.reply = '';
  return base;
}

function parseRawNode(raw, nodeKey, nodesOut, orderOut) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const hasSteps = Array.isArray(src.steps) && src.steps.length > 0;
  const steps = hasSteps ? src.steps.map((s) => String(s)) : [''];
  const options = Array.isArray(src.options)
    ? src.options.map((o, idx) => parseOptionToState(o, nodeKey, idx, nodesOut, orderOut))
    : [];
  return {
    title: String(src.title || ''),
    contentMode: hasSteps ? 'steps' : 'text',
    text: String(src.text ?? src.greeting ?? ''),
    steps,
    options,
  };
}

function serializeOptionState(opt) {
  const out = {
    label: String(opt.label || '').trim(),
  };
  if (String(opt.sub || '').trim()) out.sub = String(opt.sub).trim();
  if (String(opt.badge || '').trim()) out.badge = String(opt.badge).trim();
  if (String(opt.badgeColor || '').trim()) out.badgeColor = String(opt.badgeColor).trim();

  switch (opt.behavior) {
    case 'next': {
      out.next = String(opt.next || '').trim();
      if (String(opt.secondaryAction || '').trim()) {
        out.action = String(opt.secondaryAction).trim();
      }
      break;
    }
    case 'close':
      out.action = 'close';
      break;
    case 'reply':
      out.reply = String(opt.reply || '');
      break;
    case 'teleport': {
      const x = Number(opt.tpX);
      const z = Number(opt.tpZ);
      out.action = `teleport:${Number.isFinite(x) ? x : 0},${Number.isFinite(z) ? z : 0}`;
      break;
    }
    case 'mrt':
      out.action = `mrt:${String(opt.mrtId || '').trim()}`;
      break;
    case 'enter': {
      const room = String(opt.enterRoomId || '').trim();
      const fl = String(opt.enterFloor || '').trim();
      out.action = fl && fl !== '1' ? `enter:${room}@${fl}` : `enter:${room}`;
      break;
    }
    case 'quest': {
      const cmd = opt.questCmd || 'accept';
      const qid = String(opt.questId || '').trim();
      const oid = String(opt.questObjId || '').trim();
      out.action = cmd === 'progress' && oid ? `quest:${cmd}:${qid}:${oid}` : `quest:${cmd}:${qid}`;
      break;
    }
    case 'custom_action':
    default:
      if (String(opt.action || '').trim()) {
        out.action = String(opt.action).trim();
      }
      break;
  }
  return out;
}

export function createDialogEditor({ container, getMeta, onChange } = {}) {
  let npcName = 'NPC';
  let mode = 'simple';
  let simple = {
    greeting: '',
    useSteps: false,
    steps: [''],
    options: [],
  };
  let tree = {
    start: 'greeting',
    nodeOrder: ['greeting'],
    nodes: {
      greeting: {
        title: '',
        contentMode: 'text',
        text: '',
        steps: [''],
        options: [],
      },
    },
  };

  let simOpen = false;
  let jsonOpen = false;
  let simState = null;

  function emitChange() {
    updateValidationBanner();
    syncJsonTextarea();
    if (typeof onChange === 'function') onChange(getValue());
  }

  function makeEmptyOption(defaultBehavior = 'close') {
    const meta = getMeta?.() || {};
    return {
      label: '',
      sub: '',
      badge: '',
      badgeColor: '',
      behavior: defaultBehavior,
      next: tree.nodeOrder[0] || '',
      reply: '',
      action: '',
      tpX: '0',
      tpZ: '0',
      mrtId: meta.mrtStations?.[0]?.id || '',
      enterRoomId: meta.rooms?.[0]?.id || '',
      enterFloor: '1',
      questCmd: 'accept',
      questId: meta.quests?.[0]?.id || '',
      questObjId: meta.quests?.[0]?.objectives?.[0]?.id || '',
      secondaryAction: '',
    };
  }

  function setValue(dialogObj, opts = {}) {
    if (opts.npcName !== undefined) npcName = String(opts.npcName || 'NPC');
    const src = dialogObj && typeof dialogObj === 'object' ? dialogObj : {};
    const rawNodes = src.nodes && typeof src.nodes === 'object' && !Array.isArray(src.nodes) ? src.nodes : null;
    const nodeKeys = rawNodes ? Object.keys(rawNodes).filter((k) => !k.startsWith('_')) : [];

    if (nodeKeys.length > 0 || (src.start && rawNodes)) {
      mode = 'tree';
      const nodesOut = {};
      const orderOut = [];
      for (const key of nodeKeys) {
        orderOut.push(key);
        nodesOut[key] = parseRawNode(rawNodes[key], key, nodesOut, orderOut);
      }
      if (orderOut.length === 0) {
        orderOut.push('greeting');
        nodesOut.greeting = {
          title: '',
          contentMode: 'text',
          text: String(src.greeting || ''),
          steps: [''],
          options: [],
        };
      }
      const dedupOrder = [...new Set(orderOut)];
      const startKey = src.start && nodesOut[src.start] ? src.start : dedupOrder[0];
      tree = { start: startKey, nodeOrder: dedupOrder, nodes: nodesOut };

      const firstNode = nodesOut[startKey];
      simple = {
        greeting: firstNode?.contentMode === 'steps' ? (firstNode.steps[0] || '') : (firstNode?.text || ''),
        useSteps: false,
        steps: [''],
        options: [],
      };
    } else {
      mode = 'simple';
      const hasSteps = Array.isArray(src.steps) && src.steps.length > 0;
      const tmpNodes = {};
      const tmpOrder = [];
      const optsList = Array.isArray(src.options)
        ? src.options.map((o, idx) => parseOptionToState(o, 'greeting', idx, tmpNodes, tmpOrder))
        : [];
      simple = {
        greeting: String(src.greeting ?? src.text ?? ''),
        useSteps: hasSteps,
        steps: hasSteps ? src.steps.map((s) => String(s)) : [''],
        options: optsList,
      };
      tree = {
        start: 'greeting',
        nodeOrder: ['greeting', ...tmpOrder],
        nodes: {
          greeting: {
            title: '',
            contentMode: hasSteps ? 'steps' : 'text',
            text: simple.greeting,
            steps: [...simple.steps],
            options: optsList.map((o) => ({ ...o })),
          },
          ...tmpNodes,
        },
      };
    }

    simState = null;
    render();
  }

  function getValue() {
    if (mode === 'simple') {
      const out = {
        greeting: String(simple.greeting || ''),
      };
      if (simple.useSteps) {
        const cleanSteps = simple.steps.map((s) => String(s)).filter((s) => s.trim().length > 0);
        if (cleanSteps.length > 0) out.steps = cleanSteps;
      }
      const cleanOpts = simple.options
        .filter((o) => String(o.label || '').trim().length > 0)
        .map(serializeOptionState);
      if (cleanOpts.length > 0) out.options = cleanOpts;
      return out;
    }

    const nodesOut = {};
    for (const key of tree.nodeOrder) {
      const n = tree.nodes[key];
      if (!n) continue;
      const nodeObj = {};
      if (String(n.title || '').trim()) nodeObj.title = String(n.title).trim();
      if (n.contentMode === 'steps') {
        const cleanSteps = n.steps.map((s) => String(s)).filter((s) => s.trim().length > 0);
        nodeObj.steps = cleanSteps.length > 0 ? cleanSteps : [''];
      } else {
        nodeObj.text = String(n.text || '');
      }
      const cleanOpts = n.options
        .filter((o) => String(o.label || '').trim().length > 0)
        .map(serializeOptionState);
      if (cleanOpts.length > 0) nodeObj.options = cleanOpts;
      nodesOut[key] = nodeObj;
    }
    return {
      start: tree.start,
      nodes: nodesOut,
    };
  }

  function validate() {
    const warnings = [];
    if (mode === 'simple') {
      if (!String(simple.greeting || '').trim() && !(simple.useSteps && simple.steps.some((s) => s.trim()))) {
        warnings.push('尚未填寫單輪對話內容（greeting）。');
      }
      simple.options.forEach((opt, i) => {
        if (!String(opt.label || '').trim()) {
          warnings.push(`選項 #${i + 1} 的顯示文字 (label) 不可為空（空文字將不會顯示）。`);
        }
        validateOptionBehavior(opt, `單輪對話選項 #${i + 1}`, warnings, new Set());
      });
      return warnings;
    }

    const validKeys = new Set(tree.nodeOrder);
    if (!tree.start || !validKeys.has(tree.start)) {
      warnings.push(`起始節點 "${tree.start || '(未設定)'}" 不存在於 nodes 中。`);
    }

    for (const key of tree.nodeOrder) {
      const node = tree.nodes[key];
      if (!node) continue;
      if (node.contentMode === 'steps' && !node.steps.some((s) => s.trim())) {
        warnings.push(`節點 "${key}" 設為多頁翻頁 (steps)，但所有頁面皆為空白。`);
      }
      node.options.forEach((opt, i) => {
        if (!String(opt.label || '').trim()) {
          warnings.push(`節點 "${key}" 的選項 #${i + 1} 缺少文字 (label)。`);
        }
        validateOptionBehavior(opt, `節點 "${key}" 選項 #${i + 1}`, warnings, validKeys);
      });
    }

    // BFS 檢查孤立節點
    if (tree.start && validKeys.has(tree.start)) {
      const visited = new Set([tree.start]);
      const queue = [tree.start];
      while (queue.length > 0) {
        const cur = queue.shift();
        const node = tree.nodes[cur];
        if (!node) continue;
        for (const opt of node.options) {
          if (opt.behavior === 'next' && opt.next && validKeys.has(opt.next) && !visited.has(opt.next)) {
            visited.add(opt.next);
            queue.push(opt.next);
          }
        }
      }
      const orphans = tree.nodeOrder.filter((k) => !visited.has(k));
      if (orphans.length > 0) {
        warnings.push(`以下節點無法從起始節點抵達（孤立節點）：${orphans.join('、')}`);
      }
    }
    return warnings;
  }

  function validateOptionBehavior(opt, labelPrefix, warnings, validKeys) {
    if (opt.behavior === 'next') {
      if (!opt.next) {
        warnings.push(`${labelPrefix} 選擇跳轉節點但未指定目標節點。`);
      } else if (!validKeys.has(opt.next)) {
        warnings.push(
          `${labelPrefix} 指向不存在的節點 "${opt.next}"（若要關閉對話請改選「結束關閉對話」）。`
        );
      }
    } else if (opt.behavior === 'teleport') {
      if (!Number.isFinite(Number(opt.tpX)) || !Number.isFinite(Number(opt.tpZ))) {
        warnings.push(`${labelPrefix} 的傳送座標 X, Z 必須為有效數字。`);
      }
    } else if (opt.behavior === 'mrt' && !opt.mrtId) {
      warnings.push(`${labelPrefix} 尚未選擇捷運／高鐵站點。`);
    } else if (opt.behavior === 'enter' && !opt.enterRoomId) {
      warnings.push(`${labelPrefix} 尚未選擇目標室內房間。`);
    } else if (opt.behavior === 'quest') {
      if (!opt.questId) warnings.push(`${labelPrefix} 尚未選擇目標任務。`);
      if (opt.questCmd === 'progress' && !opt.questObjId) {
        warnings.push(`${labelPrefix} 設為推進任務目標 (progress)，但未指定目標 ID。`);
      }
    }
  }

  function renameNodeKey(oldKey, rawNewKey) {
    const newKey = String(rawNewKey || '').trim();
    if (!newKey || newKey === oldKey) return false;
    if (tree.nodes[newKey]) return false;

    const nextNodes = {};
    for (const k of tree.nodeOrder) {
      if (k === oldKey) nextNodes[newKey] = tree.nodes[oldKey];
      else nextNodes[k] = tree.nodes[k];
    }
    tree.nodeOrder = tree.nodeOrder.map((k) => (k === oldKey ? newKey : k));
    tree.nodes = nextNodes;
    if (tree.start === oldKey) tree.start = newKey;
    for (const k of tree.nodeOrder) {
      for (const opt of tree.nodes[k].options) {
        if (opt.behavior === 'next' && opt.next === oldKey) {
          opt.next = newKey;
        }
      }
    }
    return true;
  }

  function makeUniqueNodeKey(base = 'node') {
    let idx = tree.nodeOrder.length + 1;
    let candidate = `${base}_${idx}`;
    while (tree.nodes[candidate]) {
      idx++;
      candidate = `${base}_${idx}`;
    }
    return candidate;
  }

  function renderOptionEditor(optionsArr, optIdx, onUpdateList) {
    const opt = optionsArr[optIdx];
    const meta = getMeta?.() || {};
    const card = createEl('div', 'dlg-opt-card');

    const head = createEl('div', 'dlg-opt-head');
    head.appendChild(createEl('span', 'dlg-opt-num', `選項 #${optIdx + 1}`));
    const headBtns = createEl('div', 'row-actions');

    const upBtn = createEl('button', 'btn btn-sm', '↑');
    upBtn.type = 'button';
    upBtn.disabled = optIdx === 0;
    upBtn.addEventListener('click', () => {
      [optionsArr[optIdx - 1], optionsArr[optIdx]] = [optionsArr[optIdx], optionsArr[optIdx - 1]];
      onUpdateList();
    });

    const downBtn = createEl('button', 'btn btn-sm', '↓');
    downBtn.type = 'button';
    downBtn.disabled = optIdx === optionsArr.length - 1;
    downBtn.addEventListener('click', () => {
      [optionsArr[optIdx + 1], optionsArr[optIdx]] = [optionsArr[optIdx], optionsArr[optIdx + 1]];
      onUpdateList();
    });

    const delBtn = createEl('button', 'btn btn-sm btn-danger', '刪除選項');
    delBtn.type = 'button';
    delBtn.addEventListener('click', () => {
      optionsArr.splice(optIdx, 1);
      onUpdateList();
    });

    headBtns.append(upBtn, downBtn, delBtn);
    head.appendChild(headBtns);
    card.appendChild(head);

    const row1 = createEl('div', 'grid-2');
    const lblWrap = createEl('label', 'field');
    lblWrap.appendChild(createEl('span', null, '選項文字 (label) *'));
    const lblInp = createEl('input');
    lblInp.type = 'text';
    lblInp.value = opt.label;
    lblInp.placeholder = '例：請問你知道馴馴在哪嗎？';
    lblInp.addEventListener('input', () => {
      opt.label = lblInp.value;
      emitChange();
    });
    lblWrap.appendChild(lblInp);

    const subWrap = createEl('label', 'field');
    subWrap.appendChild(createEl('span', null, '副標題說明 (sub，選填)'));
    const subInp = createEl('input');
    subInp.type = 'text';
    subInp.value = opt.sub;
    subInp.placeholder = '選填補充提示';
    subInp.addEventListener('input', () => {
      opt.sub = subInp.value;
      emitChange();
    });
    subWrap.appendChild(subInp);
    row1.append(lblWrap, subWrap);
    card.appendChild(row1);

    const row2 = createEl('div', 'grid-3');
    const badgeWrap = createEl('label', 'field');
    badgeWrap.appendChild(createEl('span', null, '標籤徽章 (badge，選填)'));
    const badgeInp = createEl('input');
    badgeInp.type = 'text';
    badgeInp.value = opt.badge;
    badgeInp.placeholder = '例：情報、八卦、任務';
    badgeInp.addEventListener('input', () => {
      opt.badge = badgeInp.value;
      emitChange();
    });
    badgeWrap.appendChild(badgeInp);

    const colorWrap = createEl('label', 'field');
    colorWrap.appendChild(createEl('span', null, '徽章色 (badgeColor)'));
    const colorRow = createEl('div', 'dlg-color-row');
    const colorPresetSel = createEl('select');
    colorPresetSel.innerHTML = '<option value="">預設藍</option>';
    for (const [hex, name] of BADGE_PRESETS) {
      const o = createEl('option', null, name);
      o.value = hex;
      colorPresetSel.appendChild(o);
    }
    const colorTextInp = createEl('input');
    colorTextInp.type = 'text';
    colorTextInp.value = opt.badgeColor;
    colorTextInp.placeholder = '#2f6f4f 或 red';
    colorPresetSel.value = BADGE_PRESETS.some(([h]) => h === opt.badgeColor) ? opt.badgeColor : '';
    colorPresetSel.addEventListener('change', () => {
      opt.badgeColor = colorPresetSel.value;
      colorTextInp.value = colorPresetSel.value;
      emitChange();
    });
    colorTextInp.addEventListener('input', () => {
      opt.badgeColor = colorTextInp.value;
      colorPresetSel.value = BADGE_PRESETS.some(([h]) => h === opt.badgeColor) ? opt.badgeColor : '';
      emitChange();
    });
    colorRow.append(colorPresetSel, colorTextInp);
    colorWrap.appendChild(colorRow);

    const behWrap = createEl('label', 'field');
    behWrap.appendChild(createEl('span', null, '點擊後行為'));
    const behSel = createEl('select');
    for (const [val, txt] of BEHAVIOR_TYPES) {
      if (mode === 'simple' && val === 'next') continue;
      const o = createEl('option', null, txt);
      o.value = val;
      behSel.appendChild(o);
    }
    if (mode === 'simple' && opt.behavior === 'next') {
      opt.behavior = 'reply';
    }
    behSel.value = opt.behavior;
    behSel.addEventListener('change', () => {
      opt.behavior = behSel.value;
      if (opt.behavior === 'next' && !opt.next) {
        opt.next = tree.nodeOrder[0] || '';
      }
      onUpdateList();
    });
    behWrap.appendChild(behSel);

    row2.append(badgeWrap, colorWrap, behWrap);
    card.appendChild(row2);

    const detail = createEl('div', 'dlg-opt-detail');
    if (opt.behavior === 'next') {
      const grid = createEl('div', 'grid-2');
      const nextWrap = createEl('label', 'field');
      nextWrap.appendChild(createEl('span', null, '目標節點 (next)'));
      const nextSel = createEl('select');
      for (const k of tree.nodeOrder) {
        const o = createEl('option', null, k === tree.start ? `${k}（起始節點）` : k);
        o.value = k;
        nextSel.appendChild(o);
      }
      if (opt.next && !tree.nodes[opt.next]) {
        const warnOpt = createEl('option', null, `⚠️ 找不到節點「${opt.next}」`);
        warnOpt.value = opt.next;
        nextSel.appendChild(warnOpt);
      }
      nextSel.value = opt.next || '';
      nextSel.addEventListener('change', () => {
        opt.next = nextSel.value;
        emitChange();
      });
      nextWrap.appendChild(nextSel);

      const secWrap = createEl('label', 'field');
      secWrap.appendChild(createEl('span', null, '附帶動作 (action，選填，例：quest:accept:q-id)'));
      const secInp = createEl('input');
      secInp.type = 'text';
      secInp.value = opt.secondaryAction || '';
      secInp.placeholder = '留空表示純跳轉節點';
      secInp.addEventListener('input', () => {
        opt.secondaryAction = secInp.value;
        emitChange();
      });
      secWrap.appendChild(secInp);
      grid.append(nextWrap, secWrap);
      detail.appendChild(grid);
    } else if (opt.behavior === 'reply') {
      const rWrap = createEl('label', 'field');
      rWrap.appendChild(createEl('span', null, '單純回覆文字 (reply)'));
      const rTxt = createEl('textarea');
      rTxt.rows = 2;
      rTxt.value = opt.reply;
      rTxt.placeholder = '選擇此選項後顯示的回覆文字（之後會顯示返回／結束按鈕）';
      rTxt.addEventListener('input', () => {
        opt.reply = rTxt.value;
        emitChange();
      });
      rWrap.appendChild(rTxt);
      detail.appendChild(rWrap);
    } else if (opt.behavior === 'teleport') {
      const grid = createEl('div', 'grid-2');
      const xWrap = createEl('label', 'field');
      xWrap.appendChild(createEl('span', null, '傳送世界座標 X'));
      const xInp = createEl('input');
      xInp.type = 'number';
      xInp.step = '0.01';
      xInp.value = opt.tpX;
      xInp.addEventListener('input', () => {
        opt.tpX = xInp.value;
        emitChange();
      });
      xWrap.appendChild(xInp);

      const zWrap = createEl('label', 'field');
      zWrap.appendChild(createEl('span', null, '傳送世界座標 Z'));
      const zInp = createEl('input');
      zInp.type = 'number';
      zInp.step = '0.01';
      zInp.value = opt.tpZ;
      zInp.addEventListener('input', () => {
        opt.tpZ = zInp.value;
        emitChange();
      });
      zWrap.appendChild(zInp);
      grid.append(xWrap, zWrap);
      detail.appendChild(grid);
    } else if (opt.behavior === 'mrt') {
      const mWrap = createEl('label', 'field');
      mWrap.appendChild(createEl('span', null, '目標捷運／高鐵站'));
      const mSel = createEl('select');
      const stations = meta.mrtStations || [];
      for (const st of stations) {
        const o = createEl('option', null, `${st.name} (${st.id})`);
        o.value = st.id;
        mSel.appendChild(o);
      }
      if (opt.mrtId && !stations.some((s) => s.id === opt.mrtId)) {
        const o = createEl('option', null, opt.mrtId);
        o.value = opt.mrtId;
        mSel.appendChild(o);
      }
      if (!opt.mrtId && stations[0]) opt.mrtId = stations[0].id;
      mSel.value = opt.mrtId || '';
      mSel.addEventListener('change', () => {
        opt.mrtId = mSel.value;
        emitChange();
      });
      mWrap.appendChild(mSel);
      detail.appendChild(mWrap);
    } else if (opt.behavior === 'enter') {
      const grid = createEl('div', 'grid-2');
      const rooms = meta.rooms || [];
      const rWrap = createEl('label', 'field');
      rWrap.appendChild(createEl('span', null, '目標建築室內'));
      const rSel = createEl('select');
      for (const r of rooms) {
        const o = createEl('option', null, `${r.name} (${r.id})`);
        o.value = r.id;
        rSel.appendChild(o);
      }
      if (opt.enterRoomId && !rooms.some((r) => r.id === opt.enterRoomId)) {
        const o = createEl('option', null, opt.enterRoomId);
        o.value = opt.enterRoomId;
        rSel.appendChild(o);
      }
      if (!opt.enterRoomId && rooms[0]) opt.enterRoomId = rooms[0].id;
      rSel.value = opt.enterRoomId || '';
      rSel.addEventListener('change', () => {
        opt.enterRoomId = rSel.value;
        onUpdateList();
      });
      rWrap.appendChild(rSel);

      const selRoom = rooms.find((r) => r.id === opt.enterRoomId);
      const fWrap = createEl('label', 'field');
      fWrap.appendChild(createEl('span', null, '目標樓層'));
      const fSel = createEl('select');
      const totalFloors = Math.max(1, Number(selRoom?.floors) || 1);
      for (let i = 1; i <= totalFloors; i++) {
        const k = String(i);
        const label = selRoom?.floorLabels?.[k] ? `${i}F — ${selRoom.floorLabels[k]}` : `${i}F`;
        const o = createEl('option', null, label);
        o.value = k;
        fSel.appendChild(o);
      }
      if (selRoom?.hasRooftop) {
        const o = createEl('option', null, 'RF 頂樓');
        o.value = 'RF';
        fSel.appendChild(o);
      }
      const cleanFl = String(opt.enterFloor || '1').replace(/F$/i, '').toUpperCase();
      if (cleanFl && ![...fSel.options].some((o) => o.value === cleanFl)) {
        const o = createEl('option', null, cleanFl);
        o.value = cleanFl;
        fSel.appendChild(o);
      }
      fSel.value = cleanFl || '1';
      opt.enterFloor = fSel.value;
      fSel.addEventListener('change', () => {
        opt.enterFloor = fSel.value;
        emitChange();
      });
      fWrap.appendChild(fSel);
      grid.append(rWrap, fWrap);
      detail.appendChild(grid);
    } else if (opt.behavior === 'quest') {
      const quests = meta.quests || [];
      const grid = createEl('div', opt.questCmd === 'progress' ? 'grid-3' : 'grid-2');

      const cmdWrap = createEl('label', 'field');
      cmdWrap.appendChild(createEl('span', null, '任務操作'));
      const cmdSel = createEl('select');
      for (const [v, t] of [
        ['accept', '接取任務 (accept)'],
        ['complete', '直接完成 (complete)'],
        ['progress', '推進目標進度 (progress)'],
      ]) {
        const o = createEl('option', null, t);
        o.value = v;
        cmdSel.appendChild(o);
      }
      cmdSel.value = opt.questCmd || 'accept';
      cmdSel.addEventListener('change', () => {
        opt.questCmd = cmdSel.value;
        onUpdateList();
      });
      cmdWrap.appendChild(cmdSel);

      const qWrap = createEl('label', 'field');
      qWrap.appendChild(createEl('span', null, '目標任務'));
      const qSel = createEl('select');
      for (const q of quests) {
        const o = createEl('option', null, `${q.title} (${q.id})`);
        o.value = q.id;
        qSel.appendChild(o);
      }
      if (opt.questId && !quests.some((q) => q.id === opt.questId)) {
        const o = createEl('option', null, opt.questId);
        o.value = opt.questId;
        qSel.appendChild(o);
      }
      if (!opt.questId && quests[0]) opt.questId = quests[0].id;
      qSel.value = opt.questId || '';
      qSel.addEventListener('change', () => {
        opt.questId = qSel.value;
        const foundQ = quests.find((q) => q.id === opt.questId);
        opt.questObjId = foundQ?.objectives?.[0]?.id || '';
        onUpdateList();
      });
      qWrap.appendChild(qSel);
      grid.append(cmdWrap, qWrap);

      if (opt.questCmd === 'progress') {
        const foundQ = quests.find((q) => q.id === opt.questId);
        const objs = foundQ?.objectives || [];
        const objWrap = createEl('label', 'field');
        objWrap.appendChild(createEl('span', null, '目標項目 ID'));
        if (objs.length > 0) {
          const oSel = createEl('select');
          for (const ob of objs) {
            const o = createEl('option', null, `${ob.label} (${ob.id})`);
            o.value = ob.id;
            oSel.appendChild(o);
          }
          if (opt.questObjId && !objs.some((ob) => ob.id === opt.questObjId)) {
            const o = createEl('option', null, opt.questObjId);
            o.value = opt.questObjId;
            oSel.appendChild(o);
          }
          if (!opt.questObjId && objs[0]) opt.questObjId = objs[0].id;
          oSel.value = opt.questObjId || '';
          oSel.addEventListener('change', () => {
            opt.questObjId = oSel.value;
            emitChange();
          });
          objWrap.appendChild(oSel);
        } else {
          const oInp = createEl('input');
          oInp.type = 'text';
          oInp.value = opt.questObjId || '';
          oInp.placeholder = 'step-1';
          oInp.addEventListener('input', () => {
            opt.questObjId = oInp.value;
            emitChange();
          });
          objWrap.appendChild(oInp);
        }
        grid.appendChild(objWrap);
      }
      detail.appendChild(grid);
    } else if (opt.behavior === 'custom_action') {
      const aWrap = createEl('label', 'field');
      aWrap.appendChild(createEl('span', null, '自訂 action 指令字串'));
      const aInp = createEl('input');
      aInp.type = 'text';
      aInp.value = opt.action || '';
      aInp.placeholder = '例：close / teleport:10,-8 / mrt:taipei-main';
      aInp.addEventListener('input', () => {
        opt.action = aInp.value;
        emitChange();
      });
      aWrap.appendChild(aInp);
      detail.appendChild(aWrap);
    }

    if (detail.childElementCount > 0) {
      card.appendChild(detail);
    }
    return card;
  }

  function renderStepsList(stepsArr, onUpdate) {
    const wrap = createEl('div', 'dlg-steps-wrap');
    stepsArr.forEach((stepText, idx) => {
      const row = createEl('div', 'dlg-step-row');
      const badge = createEl('span', 'pill', `第 ${idx + 1} 頁`);
      const ta = createEl('textarea');
      ta.rows = 2;
      ta.value = stepText;
      ta.placeholder = `第 ${idx + 1} 頁對話內容...`;
      ta.addEventListener('input', () => {
        stepsArr[idx] = ta.value;
        emitChange();
      });
      const del = createEl('button', 'btn btn-sm btn-danger', '刪頁');
      del.type = 'button';
      del.disabled = stepsArr.length <= 1;
      del.addEventListener('click', () => {
        stepsArr.splice(idx, 1);
        onUpdate();
      });
      row.append(badge, ta, del);
      wrap.appendChild(row);
    });
    const addBtn = createEl('button', 'btn btn-sm', '+ 新增一頁 (step)');
    addBtn.type = 'button';
    addBtn.addEventListener('click', () => {
      stepsArr.push('');
      onUpdate();
    });
    wrap.appendChild(addBtn);
    return wrap;
  }

  function renderNodeCard(nodeKey) {
    const node = tree.nodes[nodeKey];
    const isStart = tree.start === nodeKey;
    const card = createEl('div', `dlg-node-card${isStart ? ' is-start' : ''}`);

    const head = createEl('div', 'obj-card-top');
    const left = createEl('div', 'row-actions');
    const keyInp = createEl('input', 'dlg-node-key-inp');
    keyInp.type = 'text';
    keyInp.value = nodeKey;
    keyInp.title = '節點代號（改名會自動更新 start 與所有 next 參照）';
    keyInp.addEventListener('change', () => {
      const ok = renameNodeKey(nodeKey, keyInp.value);
      if (!ok) {
        keyInp.value = nodeKey;
        return;
      }
      render();
      emitChange();
    });
    left.appendChild(createEl('strong', null, '節點代號：'));
    left.appendChild(keyInp);
    if (isStart) {
      left.appendChild(createEl('span', 'pill', '★ 起始節點'));
    }

    const right = createEl('div', 'row-actions');
    if (!isStart) {
      const setStartBtn = createEl('button', 'btn btn-sm', '設為起始');
      setStartBtn.type = 'button';
      setStartBtn.addEventListener('click', () => {
        tree.start = nodeKey;
        render();
        emitChange();
      });
      right.appendChild(setStartBtn);
    }
    const dupBtn = createEl('button', 'btn btn-sm', '複製節點');
    dupBtn.type = 'button';
    dupBtn.addEventListener('click', () => {
      const newKey = makeUniqueNodeKey(nodeKey);
      tree.nodes[newKey] = JSON.parse(JSON.stringify(node));
      tree.nodeOrder.push(newKey);
      render();
      emitChange();
    });
    const delBtn = createEl('button', 'btn btn-sm btn-danger', '刪除節點');
    delBtn.type = 'button';
    delBtn.disabled = tree.nodeOrder.length <= 1;
    delBtn.addEventListener('click', () => {
      if (tree.nodeOrder.length <= 1) return;
      tree.nodeOrder = tree.nodeOrder.filter((k) => k !== nodeKey);
      delete tree.nodes[nodeKey];
      if (tree.start === nodeKey) tree.start = tree.nodeOrder[0];
      render();
      emitChange();
    });
    right.append(dupBtn, delBtn);
    head.append(left, right);
    card.appendChild(head);

    const metaRow = createEl('div', 'grid-2');
    const titleWrap = createEl('label', 'field');
    titleWrap.appendChild(createEl('span', null, '視窗標題 (title，留空預設用 NPC 名稱)'));
    const titleInp = createEl('input');
    titleInp.type = 'text';
    titleInp.value = node.title;
    titleInp.placeholder = npcName || 'NPC 名稱';
    titleInp.addEventListener('input', () => {
      node.title = titleInp.value;
      emitChange();
    });
    titleWrap.appendChild(titleInp);

    const contentModeWrap = createEl('label', 'field');
    contentModeWrap.appendChild(createEl('span', null, '內容型態'));
    const contentModeSel = createEl('select');
    contentModeSel.innerHTML = `
      <option value="text">單段文字 (text)</option>
      <option value="steps">多頁翻頁敘事 (steps)</option>
    `;
    contentModeSel.value = node.contentMode;
    contentModeSel.addEventListener('change', () => {
      node.contentMode = contentModeSel.value;
      if (node.contentMode === 'steps' && (!Array.isArray(node.steps) || node.steps.length === 0)) {
        node.steps = [node.text || ''];
      } else if (node.contentMode === 'text' && !node.text && node.steps?.[0]) {
        node.text = node.steps[0];
      }
      render();
      emitChange();
    });
    contentModeWrap.appendChild(contentModeSel);
    metaRow.append(titleWrap, contentModeWrap);
    card.appendChild(metaRow);

    if (node.contentMode === 'steps') {
      const sField = createEl('div', 'field');
      sField.appendChild(createEl('span', null, '多頁對話內容 (steps)'));
      sField.appendChild(
        renderStepsList(node.steps, () => {
          render();
          emitChange();
        })
      );
      card.appendChild(sField);
    } else {
      const tWrap = createEl('label', 'field');
      tWrap.appendChild(createEl('span', null, '節點對話內文 (text)'));
      const tArea = createEl('textarea');
      tArea.rows = 2;
      tArea.value = node.text;
      tArea.placeholder = '輸入此節點 NPC 說的話...';
      tArea.addEventListener('input', () => {
        node.text = tArea.value;
        emitChange();
      });
      tWrap.appendChild(tArea);
      card.appendChild(tWrap);
    }

    const optSection = createEl('div', 'dlg-opts-section');
    const optHead = createEl('div', 'obj-card-top');
    optHead.appendChild(createEl('strong', null, `回覆／分岐選項（${node.options.length} 個）`));
    const addOptBtn = createEl('button', 'btn btn-sm btn-accent', '+ 新增選項');
    addOptBtn.type = 'button';
    addOptBtn.addEventListener('click', () => {
      node.options.push(makeEmptyOption('close'));
      render();
      emitChange();
    });
    optHead.appendChild(addOptBtn);
    optSection.appendChild(optHead);

    node.options.forEach((_, idx) => {
      optSection.appendChild(
        renderOptionEditor(node.options, idx, () => {
          render();
          emitChange();
        })
      );
    });
    card.appendChild(optSection);
    return card;
  }

  let validationBannerEl = null;
  let jsonTextareaEl = null;

  function updateValidationBanner() {
    if (!validationBannerEl) return;
    const warnings = validate();
    validationBannerEl.innerHTML = '';
    if (warnings.length === 0) {
      validationBannerEl.className = 'dlg-validation ok';
      validationBannerEl.textContent = '✓ 對話結構檢查通過（無斷鏈或遺漏欄位）';
    } else {
      validationBannerEl.className = 'dlg-validation warn';
      const title = createEl('strong', null, `⚠️ 發現 ${warnings.length} 項提醒：`);
      const ul = createEl('ul');
      for (const w of warnings) {
        ul.appendChild(createEl('li', null, w));
      }
      validationBannerEl.append(title, ul);
    }
  }

  function syncJsonTextarea() {
    if (!jsonTextareaEl || document.activeElement === jsonTextareaEl) return;
    jsonTextareaEl.value = JSON.stringify(getValue(), null, 2);
  }

  function startSimulator() {
    const dlg = getValue();
    if (mode === 'tree') {
      simState = {
        nodeKey: dlg.start,
        stepIdx: 0,
        stack: [],
        replyView: null,
        log: '',
      };
    } else {
      simState = {
        nodeKey: null,
        stepIdx: 0,
        stack: [],
        replyView: null,
        log: '',
      };
    }
  }

  function renderSimulatorBody(simBox) {
    simBox.innerHTML = '';
    const dlg = getValue();
    if (!simState) startSimulator();

    const header = createEl('div', 'obj-card-top');
    header.appendChild(createEl('strong', null, '對話流程試跑器（模擬遊戲內對話視窗）'));
    const restartBtn = createEl('button', 'btn btn-sm', '重新開始');
    restartBtn.type = 'button';
    restartBtn.addEventListener('click', () => {
      startSimulator();
      renderSimulatorBody(simBox);
    });
    header.appendChild(restartBtn);
    simBox.appendChild(header);

    if (simState.log) {
      simBox.appendChild(createEl('div', 'dlg-sim-log', simState.log));
    }

    if (simState.replyView) {
      const card = createEl('div', 'dlg-sim-card');
      card.appendChild(createEl('div', 'dlg-sim-title', simState.replyView.title));
      card.appendChild(createEl('div', 'dlg-sim-text', simState.replyView.text));
      const btns = createEl('div', 'row-actions');
      const backBtn = createEl('button', 'btn btn-sm', '返回上一段對話');
      backBtn.type = 'button';
      backBtn.addEventListener('click', () => {
        simState.replyView = null;
        renderSimulatorBody(simBox);
      });
      const rootBtn = createEl('button', 'btn btn-sm', '回到對話開頭');
      rootBtn.type = 'button';
      rootBtn.addEventListener('click', () => {
        startSimulator();
        renderSimulatorBody(simBox);
      });
      btns.append(backBtn, rootBtn);
      card.appendChild(btns);
      simBox.appendChild(card);
      return;
    }

    const activeNode =
      mode === 'tree'
        ? dlg.nodes?.[simState.nodeKey] || { title: npcName, text: '（找不到節點）', options: [] }
        : { title: npcName, text: dlg.greeting || '', steps: dlg.steps || [], options: dlg.options || [] };

    const steps = Array.isArray(activeNode.steps) && activeNode.steps.length > 0 ? activeNode.steps : null;
    const text = steps ? steps[Math.min(simState.stepIdx, steps.length - 1)] : activeNode.text || '';

    const card = createEl('div', 'dlg-sim-card');
    card.appendChild(createEl('div', 'dlg-sim-title', activeNode.title || npcName));
    card.appendChild(createEl('div', 'dlg-sim-text', text || '（空白訊息）'));

    const choicesWrap = createEl('div', 'dlg-sim-choices');
    if (steps && simState.stepIdx < steps.length - 1) {
      const nextPageBtn = createEl(
        'button',
        'btn btn-sm btn-primary',
        `繼續 (${simState.stepIdx + 1}/${steps.length})`
      );
      nextPageBtn.type = 'button';
      nextPageBtn.addEventListener('click', () => {
        simState.stepIdx++;
        renderSimulatorBody(simBox);
      });
      choicesWrap.appendChild(nextPageBtn);
    } else {
      const opts = Array.isArray(activeNode.options) ? activeNode.options : [];
      if (opts.length === 0) {
        choicesWrap.appendChild(createEl('span', 'muted-hint', '（無選項按鈕：遊戲內僅顯示關閉按鈕）'));
      }
      for (const opt of opts) {
        const b = createEl('button', 'btn btn-sm dlg-sim-opt-btn');
        b.type = 'button';
        if (opt.badge) {
          const badgeEl = createEl('span', 'pill', opt.badge);
          if (opt.badgeColor) {
            badgeEl.style.background = opt.badgeColor;
            badgeEl.style.color = '#ffffff';
          }
          b.appendChild(badgeEl);
        }
        b.appendChild(document.createTextNode(opt.label));
        b.addEventListener('click', () => {
          if (opt.next && dlg.nodes?.[opt.next]) {
            simState.log = opt.action ? `[模擬附帶動作] ${opt.action}` : '';
            simState.nodeKey = opt.next;
            simState.stepIdx = 0;
          } else if (opt.next) {
            simState.log = `⚠️ 無法跳轉：找不到節點 "${opt.next}"（遊戲將退回顯示預設回覆）`;
            simState.replyView = { title: `${npcName}｜${opt.label}`, text: '謝謝你的詢問！' };
          } else if (opt.action) {
            simState.log = `[模擬執行動作] ${opt.action}`;
          } else {
            simState.log = '';
            simState.replyView = {
              title: `${npcName}｜${opt.label}`,
              text: opt.reply || '謝謝你的詢問！',
            };
          }
          renderSimulatorBody(simBox);
        });
        choicesWrap.appendChild(b);
      }
    }
    card.appendChild(choicesWrap);
    simBox.appendChild(card);
  }

  function render() {
    if (!container) return;
    container.innerHTML = '';

    const root = createEl('div', 'dlg-editor-root');

    // Top bar: Mode switch + Simulator & JSON toggles
    const topBar = createEl('div', 'obj-card-top');
    const modeGroup = createEl('div', 'row-actions');
    const btnSimple = createEl(
      'button',
      `subtab-btn${mode === 'simple' ? ' active' : ''}`,
      '💬 單輪對話 (greeting)'
    );
    btnSimple.type = 'button';
    btnSimple.addEventListener('click', () => {
      if (mode === 'simple') return;
      const startNode = tree.nodes[tree.start] || tree.nodes[tree.nodeOrder[0]];
      if (startNode && !simple.greeting) {
        simple.greeting = startNode.contentMode === 'steps' ? (startNode.steps[0] || '') : startNode.text;
      }
      mode = 'simple';
      simState = null;
      render();
      emitChange();
    });

    const btnTree = createEl(
      'button',
      `subtab-btn${mode === 'tree' ? ' active' : ''}`,
      '🌿 多輪分支對話 (start + nodes)'
    );
    btnTree.type = 'button';
    btnTree.addEventListener('click', () => {
      if (mode === 'tree') return;
      if (tree.nodeOrder.length === 1 && tree.nodeOrder[0] === 'greeting') {
        const gNode = tree.nodes.greeting;
        if (simple.greeting && !gNode.text) gNode.text = simple.greeting;
      }
      mode = 'tree';
      simState = null;
      render();
      emitChange();
    });
    modeGroup.append(btnSimple, btnTree);

    const toolGroup = createEl('div', 'row-actions');
    const simToggleBtn = createEl(
      'button',
      `btn btn-sm${simOpen ? ' btn-accent' : ''}`,
      simOpen ? '收起試跑預覽' : '▶ 試跑對話預覽'
    );
    simToggleBtn.type = 'button';
    simToggleBtn.addEventListener('click', () => {
      simOpen = !simOpen;
      if (simOpen) startSimulator();
      render();
    });

    const jsonToggleBtn = createEl(
      'button',
      `btn btn-sm${jsonOpen ? ' btn-accent' : ''}`,
      jsonOpen ? '收起 JSON' : '{ } JSON 檢視'
    );
    jsonToggleBtn.type = 'button';
    jsonToggleBtn.addEventListener('click', () => {
      jsonOpen = !jsonOpen;
      render();
    });
    toolGroup.append(simToggleBtn, jsonToggleBtn);
    topBar.append(modeGroup, toolGroup);
    root.appendChild(topBar);

    validationBannerEl = createEl('div', 'dlg-validation');
    root.appendChild(validationBannerEl);
    updateValidationBanner();

    if (mode === 'simple') {
      const card = createEl('div', 'dlg-node-card');
      const gWrap = createEl('label', 'field');
      gWrap.appendChild(createEl('span', null, '開場問候語 (greeting)'));
      const gArea = createEl('textarea');
      gArea.rows = 2;
      gArea.value = simple.greeting;
      gArea.placeholder = '輸入 NPC 的問候語...';
      gArea.addEventListener('input', () => {
        simple.greeting = gArea.value;
        emitChange();
      });
      gWrap.appendChild(gArea);
      card.appendChild(gWrap);

      const stepChkLbl = createEl('label', 'chk-inline');
      const stepChk = createEl('input');
      stepChk.type = 'checkbox';
      stepChk.checked = simple.useSteps;
      stepChk.addEventListener('change', () => {
        simple.useSteps = stepChk.checked;
        if (simple.useSteps && simple.steps.length === 0) simple.steps = [simple.greeting || ''];
        render();
        emitChange();
      });
      stepChkLbl.append(stepChk, document.createTextNode('啟用多頁翻頁敘事 (steps)'));
      card.appendChild(stepChkLbl);

      if (simple.useSteps) {
        card.appendChild(
          renderStepsList(simple.steps, () => {
            render();
            emitChange();
          })
        );
      }

      const optSection = createEl('div', 'dlg-opts-section');
      const optHead = createEl('div', 'obj-card-top');
      optHead.appendChild(
        createEl(
          'strong',
          null,
          `互動選項（${simple.options.length} 個｜留空時只顯示問候語與關閉按鈕）`
        )
      );
      const addOptBtn = createEl('button', 'btn btn-sm btn-accent', '+ 新增選項');
      addOptBtn.type = 'button';
      addOptBtn.addEventListener('click', () => {
        simple.options.push(makeEmptyOption('reply'));
        render();
        emitChange();
      });
      optHead.appendChild(addOptBtn);
      optSection.appendChild(optHead);

      simple.options.forEach((_, idx) => {
        optSection.appendChild(
          renderOptionEditor(simple.options, idx, () => {
            render();
            emitChange();
          })
        );
      });
      card.appendChild(optSection);
      root.appendChild(card);
    } else {
      const startRow = createEl('div', 'dlg-tree-bar');
      const startWrap = createEl('label', 'field');
      startWrap.appendChild(createEl('span', null, '起始節點 (start)'));
      const startSel = createEl('select');
      for (const k of tree.nodeOrder) {
        const o = createEl('option', null, k);
        o.value = k;
        startSel.appendChild(o);
      }
      startSel.value = tree.start;
      startSel.addEventListener('change', () => {
        tree.start = startSel.value;
        render();
        emitChange();
      });
      startWrap.appendChild(startSel);

      const addNodeBtn = createEl('button', 'btn btn-accent', '+ 新增對話節點');
      addNodeBtn.type = 'button';
      addNodeBtn.addEventListener('click', () => {
        const key = makeUniqueNodeKey('spots');
        tree.nodeOrder.push(key);
        tree.nodes[key] = {
          title: '',
          contentMode: 'text',
          text: '',
          steps: [''],
          options: [],
        };
        render();
        emitChange();
      });
      startRow.append(startWrap, addNodeBtn);
      root.appendChild(startRow);

      const nodesList = createEl('div', 'obj-list');
      for (const key of tree.nodeOrder) {
        nodesList.appendChild(renderNodeCard(key));
      }
      root.appendChild(nodesList);
    }

    if (simOpen) {
      const simBox = createEl('div', 'dlg-sim-box');
      renderSimulatorBody(simBox);
      root.appendChild(simBox);
    }

    if (jsonOpen) {
      const jsonBox = createEl('div', 'dlg-json-box');
      const jHead = createEl('div', 'obj-card-top');
      jHead.appendChild(createEl('strong', null, 'dialog JSON 即時預覽／貼上覆蓋'));
      const applyBtn = createEl('button', 'btn btn-sm btn-primary', '套用 JSON 到視覺化編輯器');
      applyBtn.type = 'button';
      applyBtn.addEventListener('click', () => {
        try {
          const parsed = JSON.parse(jsonTextareaEl.value);
          setValue(parsed, { npcName });
          emitChange();
        } catch (err) {
          window.alert(`JSON 解析失敗：${err.message}`);
        }
      });
      jHead.appendChild(applyBtn);
      jsonTextareaEl = createEl('textarea');
      jsonTextareaEl.rows = 10;
      jsonTextareaEl.spellcheck = false;
      jsonTextareaEl.value = JSON.stringify(getValue(), null, 2);
      jsonBox.append(jHead, jsonTextareaEl);
      root.appendChild(jsonBox);
    } else {
      jsonTextareaEl = null;
    }

    container.appendChild(root);
  }

  render();

  return {
    setValue,
    getValue,
    setNpcName(nextName) {
      npcName = String(nextName || 'NPC');
    },
    refreshMeta() {
      render();
    },
    validate,
  };
}
