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

export function buildSheetTabUrl(sheetUrl, tabName) {
  const raw = String(sheetUrl || '').trim();
  if (!raw) return '';
  const match = raw.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  const sheetId = match ? match[1] : raw;
  return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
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
      if (key) obj[key] = (cols[idx] ?? '').trim();
    });
    return obj;
  });
}

function parseBool(val, fallback) {
  const s = String(val ?? '').trim().toLowerCase();
  if (s === 'true' || s === 'yes' || s === '1') return true;
  if (s === 'false' || s === 'no' || s === '0') return false;
  return fallback;
}

function parseList(val) {
  const s = String(val ?? '').trim();
  if (!s) return [];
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

export function parseSheetPayload(rawText) {
  const trimmed = String(rawText || '').trim();
  return trimmed ? parseCsv(trimmed).map(normalizeRow) : [];
}
