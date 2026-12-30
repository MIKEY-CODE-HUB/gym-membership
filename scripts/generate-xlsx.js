const path = require('path');
const ExcelJS = require('exceljs');
const {
  SETTINGS,
  PLANS,
  FORM_RESPONSES,
  MEMBERS_MANUAL,
  PAYMENTS,
  REMINDER_LOG,
  FAQ_ROWS,
} = require('./seed-demo-data');

/** Parse 'YYYY-MM-DD' into a UTC Date (no timezone drift). */
function toUtcDate(dateStr) {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** Parse 'YYYY-MM-DD HH:MM' into a UTC Date. */
function toUtcDateTime(dtStr) {
  if (!dtStr) return null;
  const [datePart, timePart] = dtStr.split(' ');
  const [y, m, d] = datePart.split('-').map(Number);
  const [hh, mm] = (timePart || '00:00').split(':').map(Number);
  return new Date(Date.UTC(y, m - 1, d, hh, mm, 0));
}

function styleHeaderRow(row) {
  row.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1F2937' } };
  row.alignment = { vertical: 'middle', horizontal: 'left' };
  row.height = 22;
}

function autoFitColumns(sheet, minWidth = 12, maxWidth = 42) {
  sheet.columns.forEach((col) => {
    let maxLen = minWidth;
    col.eachCell({ includeEmpty: false }, (cell) => {
      const val = cell.value;
      const text =
        val && typeof val === 'object' && val.formula
          ? ''
          : val instanceof Date
            ? '2026-12-20 00:00'
            : String(val ?? '');
      maxLen = Math.max(maxLen, text.length + 3);
    });
    col.width = Math.min(maxLen, maxWidth);
  });
}

async function generateWorkbook() {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Iron Yard Fitness Starter Kit';
  wb.created = new Date(Date.UTC(2026, 11, 20));

  // 1. Settings tab (B4=2026-12-20, B5=3, B6=7, B7=Iron Yard Fitness, B8=+91 98765 40000)
  const settings = wb.addWorksheet('Settings');
  settings.views = [{ state: 'frozen', ySplit: 1 }];
  settings.addRow(['Setting', 'Value', 'Notes']);
  styleHeaderRow(settings.getRow(1));
  const settingsRows = [
    ['Timezone', SETTINGS.timezone, 'Locked timezone for n8n & logs'],
    ['Monthly Message Cap', SETTINGS.monthlyMessageCap, 'Cost guard alert threshold per gym'],
    ['Report Date (Demo Lock)', toUtcDate(SETTINGS.reportDate), 'FIXED deterministic demo date — never use TODAY()'],
    ['Reminder Window (Days)', SETTINGS.reminderWindowDays, 'Send D-3 when 1 <= Days Left <= B5'],
    ['Expiring Window (Days)', SETTINGS.expiringWindowDays, 'Flag Expiring when 0 <= Days Left <= B6'],
    ['Gym Name', SETTINGS.gymName, 'Used in templates and owner chatbot'],
    ['Owner WhatsApp', SETTINGS.ownerPhone, 'Used by Workflow C to route to Owner Bot'],
    ['Grace Period D+3 Toggle', SETTINGS.gracePeriodD3, 'Set ON to enable D+3 win-back message'],
    ['Gym Address', SETTINGS.gymAddress, 'Used in Member Bot ADDRESS reply'],
  ];
  settingsRows.forEach((r) => settings.addRow(r));
  settings.getCell('B4').numFmt = 'yyyy-mm-dd';
  autoFitColumns(settings);

  // 2. Plans tab
  const plans = wb.addWorksheet('Plans');
  plans.views = [{ state: 'frozen', ySplit: 1 }];
  plans.addRow(['Plan', 'Duration (Months)', 'Price (INR)']);
  styleHeaderRow(plans.getRow(1));
  PLANS.forEach((p) => plans.addRow([p.plan, p.months, p.price]));
  plans.getColumn(3).numFmt = '#,##0';
  autoFitColumns(plans);

  // 3. Form responses 1 tab
  const form = wb.addWorksheet('Form responses 1');
  form.views = [{ state: 'frozen', ySplit: 1 }];
  form.addRow([
    'Timestamp',
    'Full Name',
    'WhatsApp Number',
    'Plan',
    'Start Date',
    'WhatsApp Consent',
  ]);
  styleHeaderRow(form.getRow(1));
  FORM_RESPONSES.forEach((r) => {
    const row = form.addRow([
      toUtcDateTime(r.timestamp),
      r.name,
      r.phone,
      r.plan,
      r.startDate ? toUtcDate(r.startDate) : '',
      r.consent,
    ]);
    row.getCell(1).numFmt = 'yyyy-mm-dd hh:mm';
    if (r.startDate) row.getCell(5).numFmt = 'yyyy-mm-dd';
  });
  autoFitColumns(form);

  // 4. Members tab (A-T)
  const members = wb.addWorksheet('Members');
  members.views = [{ state: 'frozen', xSplit: 3, ySplit: 1 }];
  members.addRow([
    'Member ID',
    'Join Date',
    'Full Name',
    'WhatsApp Number',
    'Active Plan',
    'Effective Start Date',
    'Expiry Date',
    'Days Left',
    'Membership Status',
    'Plan Fee (INR)',
    'Payment Status',
    'Transaction Ref',
    'WhatsApp Consent',
    'Reminder History',
    'Fee Status',
    'Reminder Due',
    'Renewal Plan Override',
    'Renewal Start Override',
    'Opted Out On',
    'Enrollment Status',
  ]);
  styleHeaderRow(members.getRow(1));

  for (let i = 0; i < FORM_RESPONSES.length; i++) {
    const rowNum = i + 2;
    const m = MEMBERS_MANUAL[i];
    const row = members.getRow(rowNum);

    row.getCell(1).value = { formula: `"IY-"&TEXT(ROW()-1,"000")` };
    row.getCell(2).value = { formula: `INT('Form responses 1'!A${rowNum})` };
    row.getCell(3).value = { formula: `'Form responses 1'!B${rowNum}` };
    row.getCell(4).value = { formula: `'Form responses 1'!C${rowNum}` };
    row.getCell(5).value = {
      formula: `IF(Q${rowNum}<>"",Q${rowNum},TRIM(LEFT('Form responses 1'!D${rowNum},FIND(" ",'Form responses 1'!D${rowNum}&" ")-1)))`,
    };
    row.getCell(6).value = {
      formula: `IF(R${rowNum}<>"",R${rowNum},IF('Form responses 1'!E${rowNum}="","",'Form responses 1'!E${rowNum}))`,
    };
    row.getCell(7).value = {
      formula: `IF(OR(F${rowNum}="",E${rowNum}=""),"",EDATE(F${rowNum},VLOOKUP(E${rowNum},Plans!$A$2:$C$20,2,FALSE))-1)`,
    };
    row.getCell(8).value = {
      formula: `IF(G${rowNum}="","",G${rowNum}-Settings!$B$4)`,
    };
    row.getCell(9).value = {
      formula: `IF(H${rowNum}="","Check data",IF(H${rowNum}<0,"Expired",IF(H${rowNum}<=Settings!$B$6,"Expiring","Active")))`,
    };
    row.getCell(10).value = {
      formula: `IFERROR(VLOOKUP(E${rowNum},Plans!$A$2:$C$20,3,FALSE),"")`,
    };
    row.getCell(11).value = m.k;
    row.getCell(12).value = m.l;
    row.getCell(13).value = {
      formula: `IF(S${rowNum}<>"","No",IF('Form responses 1'!F${rowNum}<>"","Yes","No"))`,
    };
    row.getCell(14).value = m.n;
    row.getCell(15).value = {
      formula: `IF(K${rowNum}="Pending","Pending",IF(H${rowNum}="","Pending",IF(H${rowNum}<0,"Overdue",IF(H${rowNum}<=Settings!$B$6,"Renewal due","Paid"))))`,
    };
    row.getCell(16).value = {
      formula: `IF(OR(H${rowNum}="",M${rowNum}<>"Yes",O${rowNum}="Paid"),"",IF(H${rowNum}=0,IF(ISNUMBER(SEARCH("D-0@"&TEXT(G${rowNum},"yyyy-mm-dd"),N${rowNum})),"","D-0"),IF(AND(H${rowNum}>=1,H${rowNum}<=Settings!$B$5),IF(ISNUMBER(SEARCH("D-3@"&TEXT(G${rowNum},"yyyy-mm-dd"),N${rowNum})),"","D-3"),"")))`,
    };
    row.getCell(17).value = m.q;
    row.getCell(18).value = m.r ? toUtcDate(m.r) : '';
    row.getCell(19).value = m.s ? toUtcDate(m.s) : '';
    row.getCell(20).value = {
      formula: `IF(A${rowNum}="","",IF(I${rowNum}="Check data","Not enrolled — data missing",IF(I${rowNum}="Expired","Not enrolled — expired",IF(M${rowNum}="No","Not enrolled — opted out",IF(K${rowNum}="Pending","Not enrolled — payment pending",IF(O${rowNum}="Overdue","Not enrolled — payment overdue","Enrolled"))))))`,
    };

    row.getCell(2).numFmt = 'yyyy-mm-dd';
    row.getCell(6).numFmt = 'yyyy-mm-dd';
    row.getCell(7).numFmt = 'yyyy-mm-dd';
    row.getCell(10).numFmt = '#,##0';
    if (m.r) row.getCell(18).numFmt = 'yyyy-mm-dd';
    if (m.s) row.getCell(19).numFmt = 'yyyy-mm-dd';
    row.commit();
  }
  autoFitColumns(members, 14, 34);

  // 5. Payments tab
  const payments = wb.addWorksheet('Payments');
  payments.views = [{ state: 'frozen', ySplit: 1 }];
  payments.addRow(['Date', 'Member ID', 'Member Name', 'Amount (INR)', 'Transaction Ref', 'Plan', 'Note']);
  styleHeaderRow(payments.getRow(1));
  PAYMENTS.forEach((p) => {
    const row = payments.addRow([
      toUtcDate(p.date),
      p.memberId,
      p.name,
      p.amount,
      p.ref,
      p.plan,
      p.note,
    ]);
    row.getCell(1).numFmt = 'yyyy-mm-dd';
    row.getCell(4).numFmt = '#,##0';
  });
  autoFitColumns(payments);

  // 6. Reminder log tab
  const log = wb.addWorksheet('Reminder log');
  log.views = [{ state: 'frozen', ySplit: 1 }];
  log.addRow([
    'Timestamp',
    'Member ID',
    'Member Name',
    'WhatsApp Number',
    'Type',
    'Channel',
    'Status',
    'Execution Key',
  ]);
  styleHeaderRow(log.getRow(1));
  REMINDER_LOG.forEach((l) => {
    const row = log.addRow([
      toUtcDateTime(l.timestamp),
      l.memberId,
      l.name,
      l.phone,
      l.type,
      l.channel,
      l.status,
      l.execKey,
    ]);
    row.getCell(1).numFmt = 'yyyy-mm-dd hh:mm';
  });
  autoFitColumns(log);

  // 7. FAQ tab
  const faq = wb.addWorksheet('FAQ');
  faq.views = [{ state: 'frozen', ySplit: 1 }];
  faq.addRow(['Keyword', 'Category', 'Reply']);
  styleHeaderRow(faq.getRow(1));
  FAQ_ROWS.forEach((f) => faq.addRow([f.keyword, f.category, f.reply]));
  autoFitColumns(faq, 14, 64);

  // 8. Dashboard tab
  const dash = wb.addWorksheet('Dashboard');
  dash.views = [{ state: 'frozen', ySplit: 1 }];
  dash.addRow(['Metric', 'Value', 'Formula / Notes']);
  styleHeaderRow(dash.getRow(1));
  const dashRows = [
    ['Gym Name', { formula: 'Settings!B7' }, 'From Settings!B7'],
    ['Report Date', { formula: 'Settings!B4' }, 'Deterministic demo date (Settings!B4)'],
    ['Total Members', { formula: 'COUNTIF(Members!A:A,"IY-*")' }, 'Expected: 20'],
    ['Active (All Unexpired)', { formula: 'COUNTIF(Members!I:I,"Active")+COUNTIF(Members!I:I,"Expiring")' }, 'Expected: 16'],
    ['Active (>7 days)', { formula: 'COUNTIF(Members!I:I,"Active")' }, 'Expected: 11'],
    ['Expiring <=7 days', { formula: 'COUNTIF(Members!I:I,"Expiring")' }, 'Expected: 5'],
    ['Expired', { formula: 'COUNTIF(Members!I:I,"Expired")' }, 'Expected: 3'],
    ['Check Data', { formula: 'COUNTIF(Members!I:I,"Check data")' }, 'Expected: 1'],
    ['Currently Enrolled', { formula: 'COUNTIF(Members!T:T,"Enrolled")' }, 'Expected: 14'],
    ['Not Enrolled Total', { formula: 'COUNTIF(Members!T:T,"Not enrolled*")' }, 'Expected: 6'],
    ['Not Enrolled — Expired', { formula: 'COUNTIF(Members!T:T,"Not enrolled — expired")' }, 'Expected: 3'],
    ['Not Enrolled — Payment Pending', { formula: 'COUNTIF(Members!T:T,"Not enrolled — payment pending")' }, 'Expected: 1'],
    ['Not Enrolled — Payment Overdue', { formula: 'COUNTIF(Members!T:T,"Not enrolled — payment overdue")' }, 'Expected: 0'],
    ['Not Enrolled — Opted Out', { formula: 'COUNTIF(Members!T:T,"Not enrolled — opted out")' }, 'Expected: 1'],
    ['Not Enrolled — Data Missing', { formula: 'COUNTIF(Members!T:T,"Not enrolled — data missing")' }, 'Expected: 1'],
    ['Reminders Due Today', { formula: 'COUNTIF(Members!P:P,"D-*")' }, 'Expected: 4 (IY-001, IY-008, IY-009, IY-020)'],
    ['D-3 Due Today', { formula: 'COUNTIF(Members!P:P,"D-3")' }, 'Expected: 3'],
    ['D-0 Due Today', { formula: 'COUNTIF(Members!P:P,"D-0")' }, 'Expected: 1'],
    ['Pending Fees (INR)', { formula: 'SUMIF(Members!K:K,"Pending",Members!J:J)' }, 'Expected: 4500'],
    ['Pending Fees Count', { formula: 'COUNTIF(Members!K:K,"Pending")' }, 'Expected: 3'],
    ['December 2026 Collected (INR)', { formula: 'SUMIFS(Payments!D:D,Payments!A:A,">="&DATE(2026,12,1),Payments!A:A,"<"&DATE(2027,1,1))' }, 'Expected: 9000'],
    ['November 2026 Collected (INR)', { formula: 'SUMIFS(Payments!D:D,Payments!A:A,">="&DATE(2026,11,1),Payments!A:A,"<"&DATE(2026,12,1))' }, 'Expected: 9500'],
    ['December Renewals Count', { formula: 'COUNTIFS(Payments!A:A,">="&DATE(2026,12,1),Payments!A:A,"<"&DATE(2027,1,1),Payments!G:G,"Renewal")' }, 'Expected: 1'],
    ['Total Reminders Sent (Log)', { formula: "COUNTIF('Reminder log'!G:G,\"Sent\")" }, 'Expected: 4'],
  ];
  dashRows.forEach((r) => dash.addRow(r));
  dash.getCell('B3').numFmt = 'yyyy-mm-dd';
  [20, 22, 23].forEach((rowIdx) => {
    dash.getCell(`B${rowIdx}`).numFmt = '#,##0';
  });
  autoFitColumns(dash, 16, 48);

  const outPath = path.resolve(__dirname, '../sheets/gym-membership-template.xlsx');
  await wb.xlsx.writeFile(outPath);
  console.log(`Generated ${outPath}`);
}

generateWorkbook().catch((err) => {
  console.error(err);
  process.exit(1);
});
