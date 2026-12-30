#!/usr/bin/env node
/**
 * Re-seeds the deterministic 2026-12-20 demo dataset into a live Google Sheet
 * via Google Sheets API v4 (requires GOOGLE_SHEETS_ID and GOOGLE_ACCESS_TOKEN in .env).
 * Preserves formula columns in Members (A-J, M, O, P, T) and only resets manual ranges.
 */

const { clearAndWriteRange } = require('./lib/sheets-client');
const {
  SETTINGS,
  FORM_RESPONSES,
  MEMBERS_MANUAL,
  PAYMENTS,
  REMINDER_LOG,
} = require('./seed-demo-data');

async function main() {
  console.log('Resetting Google Sheet to deterministic Iron Yard Fitness demo state (2026-12-20)...');

  // 1. Settings!B4 and Settings!B8
  await clearAndWriteRange('Settings!B4:B4', [[SETTINGS.reportDate]]);
  await clearAndWriteRange('Settings!B8:B8', [[SETTINGS.ownerPhone]]);

  // 2. Form responses 1!A2:F100 -> 20 rows
  const formValues = FORM_RESPONSES.map((r) => [
    r.timestamp,
    r.name,
    r.phone,
    r.plan,
    r.startDate || '',
    r.consent,
  ]);
  await clearAndWriteRange('Form responses 1!A2:F100', formValues);

  // 3. Members manual columns only (preserve formula columns A-J, M, O, P, T)
  await clearAndWriteRange(
    'Members!K2:L21',
    MEMBERS_MANUAL.map((m) => [m.k, m.l])
  );
  await clearAndWriteRange(
    'Members!N2:N21',
    MEMBERS_MANUAL.map((m) => [m.n])
  );
  await clearAndWriteRange(
    'Members!Q2:S21',
    MEMBERS_MANUAL.map((m) => [m.q, m.r, m.s])
  );

  // 4. Payments!A2:G100 -> 9 rows
  const paymentValues = PAYMENTS.map((p) => [
    p.date,
    p.memberId,
    p.name,
    p.amount,
    p.ref,
    p.plan,
    p.note,
  ]);
  await clearAndWriteRange('Payments!A2:G100', paymentValues);

  // 5. Reminder log!A2:H200 -> 4 prior rows
  const logValues = REMINDER_LOG.map((l) => [
    l.timestamp,
    l.memberId,
    l.name,
    l.phone,
    l.type,
    l.channel,
    l.status,
    l.execKey,
  ]);
  await clearAndWriteRange('Reminder log!A2:H200', logValues);

  console.log('Demo baseline restored (20 form rows, 20 member overrides, 9 payments, 4 reminder logs).');
}

main().catch((err) => {
  console.error(`\n[ERROR] ${err.message}`);
  process.exit(1);
});
