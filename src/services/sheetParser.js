const BOOLEAN_FIELDS = new Set(['available', 'bestseller', 'chef_special', 'active']);
const NUMBER_FIELDS = new Set([
  'actual_price',
  'selling_price',
  'discount',
  'price',
  'original_price',
  'display_order',
]);
const ARRAY_FIELDS = new Set(['images', 'items']);

/**
 * Extracts the Google Spreadsheet ID from any standard Google Sheets URL (or bare ID)
 * and builds a direct CORS-friendly CSV URL for the requested tab name.
 */
export function buildSheetTabUrl(sheetUrlOrEndpoint, tabName) {
  const raw = String(sheetUrlOrEndpoint || '').trim();
  if (!raw) return '';

  const match = raw.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (match) {
    const sheetId = match[1];
    return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
  }

  // Fallback if a bare spreadsheet ID was passed
  if (/^[a-zA-Z0-9_-]{25,}$/.test(raw) && !raw.includes('/')) {
    return `https://docs.google.com/spreadsheets/d/${raw}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
  }

  // Fallback for custom JSON/Apps Script endpoints
  const sep = raw.includes('?') ? '&' : '?';
  return `${raw}${sep}tab=${encodeURIComponent(tabName)}`;
}

/**
 * Converts a standard Google Sheets share/edit URL into a direct CSV export URL.
 * Published CSV links and Apps Script URLs are returned unchanged.
 */
export function resolveSheetFetchUrl(rawUrl) {
  const url = String(rawUrl || '').trim();
  if (!url) return '';

  const match = url.match(/https:\/\/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)\/(?:edit|view|htmlview)[^#?]*(?:\?([^#]*))?(?:#gid=(\d+))?/);
  if (!match) return url;

  const [, sheetId, queryStr = '', hashGid] = match;
  const params = new URLSearchParams(queryStr);
  const gid = params.get('gid') || hashGid || '0';
  return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
}

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && next === '\n') i += 1;
      row.push(cell);
      if (row.some((v) => v.trim() !== '')) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  row.push(cell);
  if (row.some((v) => v.trim() !== '')) rows.push(row);
  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((cols) => {
    const obj = {};
    headers.forEach((key, idx) => {
      if (!key) return;
      obj[key] = (cols[idx] ?? '').trim();
    });
    return obj;
  });
}

function parseBool(val, fallback = true) {
  if (typeof val === 'boolean') return val;
  const s = String(val || '').trim().toLowerCase();
  if (s === 'true' || s === 'yes' || s === '1') return true;
  if (s === 'false' || s === 'no' || s === '0') return false;
  return fallback;
}

function parseList(val) {
  if (Array.isArray(val)) return val;
  const s = String(val || '').trim();
  if (!s) return [];
  if (s.startsWith('[')) {
    try {
      const parsed = JSON.parse(s);
      if (Array.isArray(parsed)) return parsed.map(String);
    } catch {
      // fall through to delimiter split
    }
  }
  const sep = s.includes('|') ? '|' : ',';
  return s.split(sep).map((item) => item.trim()).filter(Boolean);
}

export function normalizeRow(raw) {
  const out = { ...raw };
  for (const key of Object.keys(out)) {
    const val = out[key];
    if (BOOLEAN_FIELDS.has(key)) {
      out[key] = parseBool(val, key !== 'bestseller' && key !== 'chef_special');
    } else if (NUMBER_FIELDS.has(key)) {
      const num = Number(String(val).replace(/[^0-9.-]/g, ''));
      out[key] = Number.isFinite(num) ? num : 0;
    } else if (ARRAY_FIELDS.has(key)) {
      out[key] = parseList(val);
    }
  }
  return out;
}

export function parseSheetPayload(rawText, contentType = '') {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) return [];

  if (contentType.includes('application/json') || trimmed.startsWith('[') || trimmed.startsWith('{')) {
    const parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed)) return parsed.map(normalizeRow);
    return parsed;
  }

  return parseCsv(trimmed).map(normalizeRow);
}
