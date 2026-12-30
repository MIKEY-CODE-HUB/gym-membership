/**
 * n8n Code Node: facts-builder.js
 * Reads Settings, Members (A-T), and Payments from Google Sheets and builds
 * a deterministic FACTS JSON grounded on Settings!B4 (report_date), never TODAY().
 *
 * Output shape: [{ json: { facts, factsString, question, ownerPhone } }]
 */

function parseDate(val) {
  if (!val) return null;
  if (val instanceof Date) return val;
  const s = String(val).trim();
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
}

function formatMonth(d) {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

function formatShortDate(d) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]}`;
}

function diffDays(target, base) {
  return Math.round((target.getTime() - base.getTime()) / 86400000);
}

function normPhone(p) {
  const d = String(p || '').replace(/^whatsapp:/i, '').replace(/\D/g, '');
  if (d.length === 10) return '+91' + d;
  if (d.length === 12 && d.startsWith('91')) return '+' + d;
  return d ? '+' + d : '';
}

function buildFacts({ settingsRows, membersRows, paymentsRows, question, senderPhone }) {
  const findSetting = (label, fallback) => {
    const row = settingsRows.find((r) =>
      String(r.Setting || '').toLowerCase().includes(label.toLowerCase())
    );
    return row && row.Value !== undefined && row.Value !== '' ? row.Value : fallback;
  };

  const reportDateRaw = findSetting('Report Date', '2026-12-20');
  const reportDate = parseDate(reportDateRaw) || new Date(Date.UTC(2026, 11, 20));
  const reportDateStr = reportDate.toISOString().slice(0, 10);
  const gymName = String(findSetting('Gym Name', 'Iron Yard Fitness'));
  const ownerPhone = normPhone(senderPhone || findSetting('Owner WhatsApp', '+91 98765 40000'));

  const thisMonthDate = new Date(Date.UTC(reportDate.getUTCFullYear(), reportDate.getUTCMonth(), 1));
  const lastMonthDate = new Date(Date.UTC(reportDate.getUTCFullYear(), reportDate.getUTCMonth() - 1, 1));
  const thisMonthStr = formatMonth(thisMonthDate);
  const lastMonthStr = formatMonth(lastMonthDate);

  const notEnrolled = {
    total: 0,
    expired: 0,
    payment_pending: 0,
    payment_overdue: 0,
    opted_out: 0,
    data_missing: 0,
  };

  let enrolledCount = 0;
  const expiringNext7 = [];
  const expiringNext30 = [];
  const expiredLastMonth = [];
  const expiredThisMonth = [];
  const expiringThisMonth = [];
  const pendingMembers = [];
  let pendingTotal = 0;
  let remindersDueToday = 0;

  for (const m of membersRows) {
    if (!m['Member ID']) continue;
    const name = String(m['Full Name'] || '').trim();
    const expiryDate = parseDate(m['Expiry Date']);
    const daysLeft =
      m['Days Left'] !== '' && m['Days Left'] !== undefined && m['Days Left'] !== null
        ? Number(m['Days Left'])
        : expiryDate
          ? diffDays(expiryDate, reportDate)
          : null;

    const enrollStatus = String(m['Enrollment Status'] || '');
    if (enrollStatus === 'Enrolled') {
      enrolledCount += 1;
    } else if (enrollStatus.startsWith('Not enrolled')) {
      notEnrolled.total += 1;
      if (enrollStatus.includes('expired')) notEnrolled.expired += 1;
      else if (enrollStatus.includes('payment pending')) notEnrolled.payment_pending += 1;
      else if (enrollStatus.includes('payment overdue')) notEnrolled.payment_overdue += 1;
      else if (enrollStatus.includes('opted out')) notEnrolled.opted_out += 1;
      else if (enrollStatus.includes('data missing')) notEnrolled.data_missing += 1;
    }

    if (daysLeft !== null && !Number.isNaN(daysLeft) && expiryDate) {
      const expMonth = formatMonth(expiryDate);
      const label = `${name} (${formatShortDate(expiryDate)})`;

      if (daysLeft >= 0 && daysLeft <= 7) {
        expiringNext7.push(label);
      }
      if (daysLeft >= 0 && daysLeft <= 30) {
        expiringNext30.push(label);
      }
      if (daysLeft < 0 && expMonth === lastMonthStr) {
        expiredLastMonth.push(label);
      }
      if (daysLeft < 0 && expMonth === thisMonthStr) {
        expiredThisMonth.push(label);
      }
      if (daysLeft >= 0 && expMonth === thisMonthStr) {
        expiringThisMonth.push(label);
      }
    }

    if (String(m['Payment Status'] || '') === 'Pending') {
      const fee = Number(m['Plan Fee (INR)'] || 0);
      pendingTotal += fee;
      pendingMembers.push(`${name} (₹${fee.toLocaleString('en-IN')})`);
    }

    if (String(m['Reminder Due'] || '').startsWith('D-')) {
      remindersDueToday += 1;
    }
  }

  let revenueThisMonth = 0;
  let paymentsThisMonthCount = 0;
  let revenueLastMonth = 0;
  let renewalsThisMonthCount = 0;
  let renewalsThisMonthTotal = 0;
  const renewedMembers = [];
  let newMembersThisMonthCount = 0;
  let newMembersThisMonthTotal = 0;

  for (const p of paymentsRows) {
    const pDate = parseDate(p.Date);
    if (!pDate) continue;
    const pMonth = formatMonth(pDate);
    const amt = Number(p['Amount (INR)'] || p.Amount || 0);
    const note = String(p.Note || '').trim();
    const mName = String(p['Member Name'] || '').trim();

    if (pMonth === thisMonthStr) {
      revenueThisMonth += amt;
      paymentsThisMonthCount += 1;
      if (note === 'Renewal') {
        renewalsThisMonthCount += 1;
        renewalsThisMonthTotal += amt;
        renewedMembers.push(`${mName} ₹${amt.toLocaleString('en-IN')}`);
      } else if (note === 'New') {
        newMembersThisMonthCount += 1;
        newMembersThisMonthTotal += amt;
      }
    } else if (pMonth === lastMonthStr) {
      revenueLastMonth += amt;
    }
  }

  const facts = {
    report_date: reportDateStr,
    gym_name: gymName,
    total_members: membersRows.filter((r) => Boolean(r['Member ID'])).length,
    enrolled_count: enrolledCount,
    not_enrolled: notEnrolled,
    expiring_next_7_days: {
      count: expiringNext7.length,
      members: expiringNext7.slice(0, 10),
    },
    expiring_next_30_days: {
      count: expiringNext30.length,
    },
    expired_last_month: {
      month: lastMonthStr,
      count: expiredLastMonth.length,
      members: expiredLastMonth.slice(0, 10),
    },
    expired_this_month: {
      month: thisMonthStr,
      count: expiredThisMonth.length,
      members: expiredThisMonth.slice(0, 10),
    },
    expiring_this_month: {
      month: thisMonthStr,
      count: expiringThisMonth.length,
      members: expiringThisMonth.slice(0, 10),
    },
    renewed_this_month: {
      month: thisMonthStr,
      count: renewalsThisMonthCount,
      total: renewalsThisMonthTotal,
      members: renewedMembers.slice(0, 10),
    },
    new_members_this_month: {
      month: thisMonthStr,
      count: newMembersThisMonthCount,
      total: newMembersThisMonthTotal,
    },
    revenue_this_month: {
      month: thisMonthStr,
      total: revenueThisMonth,
      payments_count: paymentsThisMonthCount,
    },
    revenue_last_month: {
      month: lastMonthStr,
      total: revenueLastMonth,
    },
    pending_fees: {
      total: pendingTotal,
      count: pendingMembers.length,
      members: pendingMembers.slice(0, 10),
    },
    reminders_due_today: remindersDueToday,
  };

  return {
    facts,
    factsString: JSON.stringify(facts, null, 2),
    question: String(question || '').trim(),
    ownerPhone,
  };
}

// n8n runtime entrypoint (guarded so module can also be imported/tested in Node)
if (typeof $input !== 'undefined' && typeof $ !== 'undefined') {
  const settingsRows = $('Google Sheets Get Rows (Settings)').all().map((i) => i.json);
  const membersRows = $('Google Sheets Get Rows (Members)').all().map((i) => i.json);
  const paymentsRows = $('Google Sheets Get Rows (Payments)').all().map((i) => i.json);
  const triggerItem = $('Set (Extract Question & Sender)').first().json;

  return [
    {
      json: buildFacts({
        settingsRows,
        membersRows,
        paymentsRows,
        question: triggerItem.question,
        senderPhone: triggerItem.ownerPhone,
      }),
    },
  ];
}

module.exports = { buildFacts };
