#!/usr/bin/env node
/**
 * Verifies a live Google Sheet against the Iron Yard Fitness template spec.
 * Fails loudly if .env / GOOGLE_SHEETS_ID / Sheets API credentials are missing.
 */

const { getMetadata, getRange } = require('./lib/sheets-client');

const REQUIRED_TABS = [
  'Settings',
  'Plans',
  'Form responses 1',
  'Members',
  'Payments',
  'Reminder log',
  'FAQ',
  'Dashboard',
];

// Formula columns in Members row 2 (0-indexed from A=0 .. T=19)
const FORMULA_COLUMNS = [
  { col: 'A', idx: 0 },
  { col: 'B', idx: 1 },
  { col: 'C', idx: 2 },
  { col: 'D', idx: 3 },
  { col: 'E', idx: 4 },
  { col: 'F', idx: 5 },
  { col: 'G', idx: 6 },
  { col: 'H', idx: 7 },
  { col: 'I', idx: 8 },
  { col: 'J', idx: 9 },
  { col: 'M', idx: 12 },
  { col: 'O', idx: 14 },
  { col: 'P', idx: 15 },
  { col: 'T', idx: 19 },
];

async function main() {
  let failures = 0;
  const record = (label, ok, detail) => {
    console.log(`[${ok ? 'PASS' : 'FAIL'}] ${label}${detail ? ` — ${detail}` : ''}`);
    if (!ok) failures += 1;
  };

  const meta = await getMetadata();
  console.log(`Connected to Google Sheet: "${meta.properties?.title || 'Untitled'}"`);

  const tabSet = new Set((meta.sheets || []).map((s) => s.properties?.title));
  for (const tab of REQUIRED_TABS) {
    record(`Tab "${tab}"`, tabSet.has(tab), tabSet.has(tab) ? 'present' : 'missing');
  }

  // Verify Members!A2:T2 formulas
  const membersF = await getRange('Members!A2:T2', 'FORMULA');
  const row2 = (membersF.values && membersF.values[0]) || [];
  for (const { col, idx } of FORMULA_COLUMNS) {
    const val = String(row2[idx] || '');
    const isFormula = val.startsWith('=');
    record(`Members!${col}2 formula`, isFormula, isFormula ? val.slice(0, 48) : `expected formula, got "${val}"`);
  }

  // Verify Dashboard computed values
  const dash = await getRange('Dashboard!A2:B25', 'FORMATTED_VALUE');
  const dashRows = dash.values || [];
  const hasErrors = dashRows.some((r) => String(r[1] || '').startsWith('#'));
  record('Dashboard values', dashRows.length >= 20 && !hasErrors, `${dashRows.length} rows read, formulaErrors=${hasErrors}`);

  if (failures > 0) {
    console.error(`\nVerification failed with ${failures} error(s).`);
    process.exit(1);
  }
  console.log('\nAll Google Sheet checks passed.');
}

main().catch((err) => {
  console.error(`\n[ERROR] ${err.message}`);
  process.exit(1);
});
