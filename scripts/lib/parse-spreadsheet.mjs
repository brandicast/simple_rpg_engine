/**
 * 零相依性試算表讀取器（Node CLI 專用）：支援 .csv、.tsv、.xlsx 與 .json 批次 NPC 匯入來源
 */
import fs from 'node:fs';
import zlib from 'node:zlib';
import {
  normalizeNpcRows,
  parseCsvTable,
} from '../../src/world/npc-appearance-parser.js';

function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)));
}

function colRefToIndex(ref) {
  const m = String(ref || '').match(/^([A-Z]+)/i);
  if (!m) return -1;
  const letters = m[1].toUpperCase();
  let col = 0;
  for (let i = 0; i < letters.length; i++) {
    col = col * 26 + (letters.charCodeAt(i) - 64);
  }
  return col - 1;
}

/**
 * 輕量讀取 ZIP 檔中各成員（僅使用 Node 內建 zlib）
 */
function readZipEntries(buffer) {
  let eocdOffset = -1;
  const minOffset = Math.max(0, buffer.length - 65557);
  for (let i = buffer.length - 22; i >= minOffset; i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset < 0) {
    throw new Error('無效的 .xlsx 檔案（找不到 ZIP EOCD 標記）');
  }

  const totalEntries = buffer.readUInt16LE(eocdOffset + 10);
  const cdOffset = buffer.readUInt32LE(eocdOffset + 16);
  const files = new Map();
  let cursor = cdOffset;

  for (let i = 0; i < totalEntries; i++) {
    if (buffer.readUInt32LE(cursor) !== 0x02014b50) break;
    const method = buffer.readUInt16LE(cursor + 10);
    const compSize = buffer.readUInt32LE(cursor + 20);
    const nameLen = buffer.readUInt16LE(cursor + 28);
    const extraLen = buffer.readUInt16LE(cursor + 30);
    const commentLen = buffer.readUInt16LE(cursor + 32);
    const localOffset = buffer.readUInt32LE(cursor + 42);
    const name = buffer.toString('utf8', cursor + 46, cursor + 46 + nameLen);
    cursor += 46 + nameLen + extraLen + commentLen;

    if (buffer.readUInt32LE(localOffset) !== 0x04034b50) continue;
    const localNameLen = buffer.readUInt16LE(localOffset + 26);
    const localExtraLen = buffer.readUInt16LE(localOffset + 28);
    const dataStart = localOffset + 30 + localNameLen + localExtraLen;
    const slice = buffer.subarray(dataStart, dataStart + compSize);

    if (method === 0) {
      files.set(name, slice);
    } else if (method === 8) {
      files.set(name, zlib.inflateRawSync(slice));
    }
  }

  return files;
}

function parseSharedStrings(xmlText) {
  if (!xmlText) return [];
  const strings = [];
  const siMatches = xmlText.matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>/g);
  for (const si of siMatches) {
    let text = '';
    const tMatches = si[1].matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g);
    for (const t of tMatches) {
      text += decodeXmlEntities(t[1]);
    }
    strings.push(text);
  }
  return strings;
}

function resolveFirstSheetPath(zipFiles) {
  const wbBuf = zipFiles.get('xl/workbook.xml');
  const relsBuf = zipFiles.get('xl/_rels/workbook.xml.rels');
  if (wbBuf && relsBuf) {
    const wbXml = wbBuf.toString('utf8');
    const relsXml = relsBuf.toString('utf8');
    const sheetMatch = wbXml.match(/<sheet\b[^>]*r:id="([^"]+)"/);
    if (sheetMatch) {
      const rid = sheetMatch[1];
      const relRegex = new RegExp(`<Relationship\\b[^>]*Id="${rid}"[^>]*Target="([^"]+)"`, 'i');
      const relMatch = relsXml.match(relRegex);
      if (relMatch) {
        const target = relMatch[1].replace(/^\/+/, '');
        const full = target.startsWith('xl/') ? target : `xl/${target}`;
        if (zipFiles.has(full)) return full;
      }
    }
  }
  for (const key of zipFiles.keys()) {
    if (/^xl\/worksheets\/sheet\d+\.xml$/i.test(key)) return key;
  }
  return null;
}

export function parseXlsxBuffer(buffer) {
  const zipFiles = readZipEntries(buffer);
  const sstBuf = zipFiles.get('xl/sharedStrings.xml');
  const sharedStrings = sstBuf ? parseSharedStrings(sstBuf.toString('utf8')) : [];
  const sheetPath = resolveFirstSheetPath(zipFiles);
  if (!sheetPath || !zipFiles.has(sheetPath)) {
    throw new Error('找不到 .xlsx 工作表 XML');
  }

  const sheetXml = zipFiles.get(sheetPath).toString('utf8');
  const matrix = [];

  for (const rowMatch of sheetXml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
    const rowCells = [];
    let fallbackCol = 0;

    for (const cMatch of rowMatch[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attrs = cMatch[1] || '';
      const inner = cMatch[2] || '';
      const refMatch = attrs.match(/\br="([A-Z]+\d+)"/i);
      const colIdx = refMatch ? colRefToIndex(refMatch[1]) : fallbackCol;
      fallbackCol = colIdx + 1;

      const typeMatch = attrs.match(/\bt="([^"]+)"/i);
      const cellType = typeMatch ? typeMatch[1] : '';

      let value = '';
      if (cellType === 'inlineStr') {
        const parts = [...inner.matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((m) => decodeXmlEntities(m[1]));
        value = parts.join('');
      } else {
        const vMatch = inner.match(/<v\b[^>]*>([\s\S]*?)<\/v>/);
        const rawVal = vMatch ? decodeXmlEntities(vMatch[1]) : '';
        if (cellType === 's') {
          const idx = Number.parseInt(rawVal, 10);
          value = Number.isFinite(idx) && sharedStrings[idx] !== undefined ? sharedStrings[idx] : '';
        } else {
          value = rawVal;
        }
      }

      if (colIdx >= 0) {
        rowCells[colIdx] = String(value).trim();
      }
    }

    if (rowCells.some((v) => v !== undefined && v !== '')) {
      matrix.push(rowCells.map((v) => v ?? ''));
    }
  }

  if (matrix.length < 2) return [];
  const headers = matrix[0].map((h, i) => h || `col_${i + 1}`);
  const rows = [];
  for (let r = 1; r < matrix.length; r++) {
    const line = matrix[r];
    if (line.every((v) => !v)) continue;
    const obj = {};
    for (let c = 0; c < headers.length; c++) {
      obj[headers[c]] = line[c] ?? '';
    }
    rows.push(obj);
  }
  return rows;
}

/**
 * 從記憶體 Buffer 解析 .csv / .tsv / .xlsx / .json 批次 NPC 來源
 */
export function parseNpcBatchBuffer(buffer, fileName = 'data.csv') {
  const lower = String(fileName || '').toLowerCase();

  if (lower.endsWith('.xlsx')) {
    const rawRows = parseXlsxBuffer(buffer);
    return {
      sourceKind: 'xlsx',
      defaultDistrict: '',
      items: normalizeNpcRows(rawRows),
    };
  }

  const text = Buffer.isBuffer(buffer) ? buffer.toString('utf8') : String(buffer || '');
  if (lower.endsWith('.csv') || lower.endsWith('.tsv')) {
    const { rows } = parseCsvTable(text);
    return {
      sourceKind: lower.endsWith('.tsv') ? 'tsv' : 'csv',
      defaultDistrict: '',
      items: normalizeNpcRows(rows),
    };
  }

  const raw = JSON.parse(text.replace(/^\uFEFF/, ''));
  if (Array.isArray(raw)) {
    return {
      sourceKind: 'json',
      defaultDistrict: 'daan',
      items: raw.filter((x) => x && typeof x === 'object'),
    };
  }
  if (raw && typeof raw === 'object' && Array.isArray(raw.npcs)) {
    return {
      sourceKind: 'json',
      defaultDistrict: String(raw.district || 'daan').trim().toLowerCase(),
      items: raw.npcs.filter((x) => x && typeof x === 'object'),
    };
  }
  return { sourceKind: 'json', defaultDistrict: 'daan', items: [] };
}

/**
 * 解析 .csv / .tsv / .xlsx / .json 批次 NPC 來源檔
 */
export function parseNpcBatchFile(filePath) {
  return parseNpcBatchBuffer(fs.readFileSync(filePath), filePath);
}
