const fs = require('fs');
const path = require('path');

/**
 * Loads key=value pairs from .env into a plain object without mutating process.env
 * unless keys are absent.
 */
function loadEnv(envPath = path.resolve(__dirname, '../../.env')) {
  const vars = { ...process.env };
  if (!fs.existsSync(envPath)) {
    return { vars, hasEnvFile: false, envPath };
  }
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!vars[key]) vars[key] = val;
  }
  return { vars, hasEnvFile: true, envPath };
}

function isPlaceholder(val) {
  if (!val) return true;
  const v = String(val).trim();
  return !v || v.startsWith('your_') || v.includes('your-n8n');
}

function getSheetsConfig() {
  const { vars, hasEnvFile, envPath } = loadEnv();
  const sheetId = vars.GOOGLE_SHEETS_ID;
  const accessToken = vars.GOOGLE_ACCESS_TOKEN;
  const apiKey = vars.GOOGLE_SHEETS_API_KEY;

  if (isPlaceholder(sheetId)) {
    throw new Error(
      `Missing or placeholder GOOGLE_SHEETS_ID (${hasEnvFile ? envPath : '.env not found'}). ` +
        'Copy .env.example to .env and paste your real Google Sheet ID.'
    );
  }
  if (isPlaceholder(accessToken) && isPlaceholder(apiKey)) {
    throw new Error(
      'Missing Google Sheets credentials. Set GOOGLE_ACCESS_TOKEN (OAuth bearer token) ' +
        'or GOOGLE_SHEETS_API_KEY (for read-only checks) in .env.'
    );
  }

  return { sheetId, accessToken: isPlaceholder(accessToken) ? null : accessToken, apiKey: isPlaceholder(apiKey) ? null : apiKey };
}

async function sheetsRequest(urlPath, { method = 'GET', body = null, requireWrite = false } = {}) {
  const { sheetId, accessToken, apiKey } = getSheetsConfig();
  if (requireWrite && !accessToken) {
    throw new Error('Write operations require GOOGLE_ACCESS_TOKEN (OAuth2 bearer token) in .env.');
  }

  const base = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}${urlPath}`;
  const sep = base.includes('?') ? '&' : '?';
  const url = accessToken ? base : `${base}${sep}key=${encodeURIComponent(apiKey)}`;

  const headers = { 'Content-Type': 'application/json' };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = { raw: text };
  }

  if (!res.ok) {
    const msg = data?.error?.message || text || res.statusText;
    throw new Error(`Google Sheets API HTTP ${res.status}: ${msg}`);
  }
  return data;
}

async function getMetadata() {
  return sheetsRequest('?fields=properties.title,sheets.properties.title');
}

async function getRange(range, valueRenderOption = 'FORMATTED_VALUE') {
  return sheetsRequest(
    `/values/${encodeURIComponent(range)}?valueRenderOption=${encodeURIComponent(valueRenderOption)}`
  );
}

async function clearAndWriteRange(range, values) {
  await sheetsRequest(`/values/${encodeURIComponent(range)}:clear`, {
    method: 'POST',
    requireWrite: true,
  });
  return sheetsRequest(`/values/${encodeURIComponent(range)}?valueInputOption=USER_ENTERED`, {
    method: 'PUT',
    body: { values },
    requireWrite: true,
  });
}

module.exports = {
  loadEnv,
  getSheetsConfig,
  getMetadata,
  getRange,
  clearAndWriteRange,
};
