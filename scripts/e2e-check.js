#!/usr/bin/env node
/**
 * Automated E2E assertions against the live Google Sheet via Sheets API v4.
 * Expects demo baseline (Settings!B4 = 2026-12-20) before reminders are sent.
 * Fails loudly if .env or Google Sheets credentials are missing.
 */

const { getRange } = require('./lib/sheets-client');

function normalizeNum(val) {
  return Number(String(val || '').replace(/,/g, '').trim());
}

async function main() {
  const results = [];
  const assertEq = (name, actual, expected) => {
    const ok = actual === expected;
    results.push({ name, ok, actual, expected });
    console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}: expected=${expected}, actual=${actual}`);
  };

  // 1. Read Members!P2:P21 -> count D-* rows (expect 4)
  const colP = await getRange('Members!P2:P21', 'FORMATTED_VALUE');
  const pVals = (colP.values || []).map((r) => String(r[0] || '').trim());
  const dueCount = pVals.filter((v) => v.startsWith('D-')).length;
  assertEq('Members!P2:P21 reminders due (D-*)', dueCount, 4);

  // 2. Read Members!T2:T21 -> count Enrolled (14) and Not enrolled* (6)
  const colT = await getRange('Members!T2:T21', 'FORMATTED_VALUE');
  const tVals = (colT.values || []).map((r) => String(r[0] || '').trim());
  const enrolledCount = tVals.filter((v) => v === 'Enrolled').length;
  const notEnrolledCount = tVals.filter((v) => v.startsWith('Not enrolled')).length;
  assertEq('Members!T2:T21 Enrolled count', enrolledCount, 14);
  assertEq('Members!T2:T21 Not enrolled* count', notEnrolledCount, 6);

  // 3. Read Dashboard!A2:B25 -> verify Reminders Due Today = 4
  const dash = await getRange('Dashboard!A2:B25', 'FORMATTED_VALUE');
  const dashMap = new Map((dash.values || []).map((r) => [String(r[0] || '').trim(), r[1]]));
  assertEq('Dashboard "Reminders Due Today"', normalizeNum(dashMap.get('Reminders Due Today')), 4);
  assertEq('Dashboard "Currently Enrolled"', normalizeNum(dashMap.get('Currently Enrolled')), 14);
  assertEq('Dashboard "Pending Fees (INR)"', normalizeNum(dashMap.get('Pending Fees (INR)')), 4500);

  const failed = results.filter((r) => !r.ok);
  if (failed.length > 0) {
    console.error(`\nE2E check failed (${failed.length}/${results.length} assertions failed).`);
    process.exit(1);
  }
  console.log(`\nAll ${results.length} E2E Google Sheet assertions PASSED.`);
}

main().catch((err) => {
  console.error(`\n[ERROR] ${err.message}`);
  process.exit(1);
});
