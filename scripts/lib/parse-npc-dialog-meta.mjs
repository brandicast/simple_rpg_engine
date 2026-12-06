/**
 * 純靜態解析 NPC 模組（index.js）內 createNpcDialogHandler({ nodes }) 的對話節點中繼資料，
 * 供任務編輯器下拉選單與 npm run check 靜態檢查共用（零 eval / 零 Three.js 依賴）。
 */

function skipString(text, startIdx) {
  const quote = text[startIdx];
  let i = startIdx + 1;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '\\') {
      i += 2;
      continue;
    }
    if (ch === quote) {
      return i + 1;
    }
    i++;
  }
  return text.length;
}

function skipComment(text, startIdx) {
  if (text[startIdx] === '/' && text[startIdx + 1] === '/') {
    const nl = text.indexOf('\n', startIdx + 2);
    return nl === -1 ? text.length : nl + 1;
  }
  if (text[startIdx] === '/' && text[startIdx + 1] === '*') {
    const end = text.indexOf('*/', startIdx + 2);
    return end === -1 ? text.length : end + 2;
  }
  return startIdx;
}

function findMatchingBraceEnd(text, openBraceIdx) {
  if (text[openBraceIdx] !== '{') return -1;
  let depth = 0;
  let i = openBraceIdx;
  while (i < text.length) {
    const ch = text[i];
    if (ch === "'" || ch === '"' || ch === '`') {
      i = skipString(text, i);
      continue;
    }
    if (ch === '/' && (text[i + 1] === '/' || text[i + 1] === '*')) {
      i = skipComment(text, i);
      continue;
    }
    if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  return -1;
}

function findMatchingParenEnd(text, openParenIdx) {
  if (text[openParenIdx] !== '(') return -1;
  let depth = 0;
  let i = openParenIdx;
  while (i < text.length) {
    const ch = text[i];
    if (ch === "'" || ch === '"' || ch === '`') {
      i = skipString(text, i);
      continue;
    }
    if (ch === '/' && (text[i + 1] === '/' || text[i + 1] === '*')) {
      i = skipComment(text, i);
      continue;
    }
    if (ch === '(') {
      depth++;
    } else if (ch === ')') {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  return -1;
}

function decodeQuotedLiteral(raw, quote) {
  try {
    if (quote === '"') return JSON.parse(`"${raw}"`);
    return raw
      .replace(/\\n/g, '\n')
      .replace(/\\t/g, '\t')
      .replace(/\\'/g, "'")
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, '\\');
  } catch {
    return raw;
  }
}

function truncatePreview(rawText, maxLen = 28) {
  const clean = String(rawText || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  return clean.length > maxLen ? `${clean.slice(0, maxLen)}…` : clean;
}

function findNodesObjectOpenBrace(scope) {
  let depth = 0;
  let i = 0;
  while (i < scope.length) {
    const ch = scope[i];
    if (ch === "'" || ch === '"' || ch === '`') {
      if (depth === 1) {
        const keyEnd = skipString(scope, i);
        const keyVal = decodeQuotedLiteral(scope.slice(i + 1, keyEnd - 1), scope[i]);
        if (keyVal === 'nodes') {
          const rest = scope.slice(keyEnd);
          const colonMatch = rest.match(/^\s*:\s*\{/);
          if (colonMatch) {
            return keyEnd + colonMatch[0].length - 1;
          }
        }
        i = keyEnd;
        continue;
      }
      i = skipString(scope, i);
      continue;
    }
    if (ch === '/' && (scope[i + 1] === '/' || scope[i + 1] === '*')) {
      i = skipComment(scope, i);
      continue;
    }
    if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
    } else if (depth === 1 && scope.startsWith('nodes', i)) {
      const prev = i > 0 ? scope[i - 1] : ' ';
      if (!/[A-Za-z0-9_$]/.test(prev)) {
        const rest = scope.slice(i + 5);
        const colonMatch = rest.match(/^\s*:\s*\{/);
        if (colonMatch) {
          return i + 5 + colonMatch[0].length - 1;
        }
      }
    }
    i++;
  }
  return -1;
}

function parseNodeMeta(id, body) {
  const titleMatch = body.match(/['"]?title['"]?\s*:\s*(['"])((?:\\.|(?!\1).)*)\1/);
  const title = titleMatch ? decodeQuotedLiteral(titleMatch[2], titleMatch[1]).trim() : '';

  let previewRaw = '';
  const textMatch = body.match(/['"]?text['"]?\s*:\s*(['"])((?:\\.|(?!\1).)*)\1/);
  if (textMatch) {
    previewRaw = decodeQuotedLiteral(textMatch[2], textMatch[1]);
  } else {
    const stepsArrayMatch = body.match(/['"]?steps['"]?\s*:\s*\[\s*(['"])((?:\\.|(?!\1).)*)\1/);
    if (stepsArrayMatch) {
      previewRaw = decodeQuotedLiteral(stepsArrayMatch[2], stepsArrayMatch[1]);
    } else {
      const stepsStrMatch = body.match(/['"]?steps['"]?\s*:\s*(['"])((?:\\.|(?!\1).)*)\1/);
      if (stepsStrMatch) {
        previewRaw = decodeQuotedLiteral(stepsStrMatch[2], stepsStrMatch[1]);
      }
    }
  }

  return {
    id,
    title,
    preview: truncatePreview(previewRaw, 28),
  };
}

/**
 * 從 NPC 模組原始碼抽出多輪對話節點清單（[{ id, title, preview }]）
 */
export function extractNpcDialogNodesFromCode(source) {
  const text = String(source || '');
  if (!text) return [];

  let scope = text;
  const handlerMatch = /\bcreateNpcDialogHandler\s*\(/.exec(text);
  if (handlerMatch) {
    const parenStart = text.indexOf('(', handlerMatch.index);
    const parenEnd = findMatchingParenEnd(text, parenStart);
    if (parenEnd !== -1) {
      scope = text.slice(parenStart + 1, parenEnd);
    }
  }

  const nodesOpenIdx = findNodesObjectOpenBrace(scope);
  if (nodesOpenIdx === -1) return [];
  const nodesCloseIdx = findMatchingBraceEnd(scope, nodesOpenIdx);
  if (nodesCloseIdx === -1) return [];

  const nodesBody = scope.slice(nodesOpenIdx + 1, nodesCloseIdx);
  const results = [];
  let i = 0;

  while (i < nodesBody.length) {
    const ch = nodesBody[i];
    if (ch === "'" || ch === '"' || ch === '`') {
      if (ch !== '`') {
        const strEnd = skipString(nodesBody, i);
        const key = decodeQuotedLiteral(nodesBody.slice(i + 1, strEnd - 1), ch).trim();
        const rest = nodesBody.slice(strEnd);
        const colonMatch = rest.match(/^\s*:\s*\{/);
        if (key && colonMatch) {
          const objOpen = strEnd + colonMatch[0].length - 1;
          const objClose = findMatchingBraceEnd(nodesBody, objOpen);
          if (objClose !== -1) {
            results.push(parseNodeMeta(key, nodesBody.slice(objOpen + 1, objClose)));
            i = objClose + 1;
            continue;
          }
        }
        i = strEnd;
        continue;
      }
      i = skipString(nodesBody, i);
      continue;
    }

    if (ch === '/' && (nodesBody[i + 1] === '/' || nodesBody[i + 1] === '*')) {
      i = skipComment(nodesBody, i);
      continue;
    }

    if (/[A-Za-z_$]/.test(ch)) {
      const identMatch = nodesBody.slice(i).match(/^([A-Za-z_$][A-Za-z0-9_$-]*)\s*:\s*\{/);
      if (identMatch) {
        const key = identMatch[1];
        const objOpen = i + identMatch[0].length - 1;
        const objClose = findMatchingBraceEnd(nodesBody, objOpen);
        if (objClose !== -1) {
          results.push(parseNodeMeta(key, nodesBody.slice(objOpen + 1, objClose)));
          i = objClose + 1;
          continue;
        }
      }
      const wordMatch = nodesBody.slice(i).match(/^[A-Za-z_$][A-Za-z0-9_$-]*/);
      i += wordMatch ? wordMatch[0].length : 1;
      continue;
    }

    if (ch === '{') {
      const end = findMatchingBraceEnd(nodesBody, i);
      i = end !== -1 ? end + 1 : i + 1;
      continue;
    }

    i++;
  }

  return results;
}
