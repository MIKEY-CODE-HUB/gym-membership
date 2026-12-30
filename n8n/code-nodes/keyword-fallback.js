/**
 * n8n Code Node: keyword-fallback.js
 * Deterministic Hinglish fallback when Gemini Flash API is unavailable or times out.
 * Supported keywords: EXPIRE, PENDING, REVENUE, ENROLLED, REMIND, HELP
 */

function formatList(arr, limit = 5) {
  if (!arr || arr.length === 0) return 'none';
  return arr.slice(0, limit).join(', ');
}

function answerFromKeywords(question, facts) {
  const q = String(question || '').trim().toUpperCase();
  const inr = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

  if (q.includes('EXPIRE') || q.includes('KHATAM')) {
    const e7 = facts.expiring_next_7_days || { count: 0, members: [] };
    return `Next 7 days mein ${e7.count} members expire ho rahe hain — ${formatList(e7.members)}.`;
  }

  if (q.includes('PENDING') || q.includes('BAKI') || q.includes('DUE')) {
    const p = facts.pending_fees || { total: 0, count: 0, members: [] };
    return `${inr(p.total)} pending hai ${p.count} members se — ${formatList(p.members)}.`;
  }

  if (q.includes('REVENUE') || q.includes('COLLECTION') || q.includes('KAMAI')) {
    const rt = facts.revenue_this_month || { month: '', total: 0, payments_count: 0 };
    const rl = facts.revenue_last_month || { month: '', total: 0 };
    return `${rt.month} mein ${inr(rt.total)} aaya (${rt.payments_count} payments). Last month (${rl.month}) ${inr(rl.total)} tha.`;
  }

  if (q.includes('ENROLLED') || q.includes('ACTIVE')) {
    const ne = facts.not_enrolled || {};
    return `Abhi ${facts.enrolled_count} members enrolled hain. ${ne.total || 0} not enrolled — ${ne.expired || 0} expired, ${ne.payment_pending || 0} pending, ${ne.opted_out || 0} opted out, ${ne.data_missing || 0} data missing.`;
  }

  if (q.includes('REMIND')) {
    return `Aaj ${facts.reminders_due_today} reminders due hain. Reminder log tab check karein.`;
  }

  if (q.includes('HELP')) {
    return 'Commands try karo: EXPIRE, PENDING, REVENUE, ENROLLED, REMIND.';
  }

  return 'Ye data mere paas nahi hai — EXPIRE, REVENUE, PENDING, ENROLLED, REMIND try karo.';
}

if (typeof $input !== 'undefined') {
  const item = $input.first().json;
  const answer = answerFromKeywords(item.question, item.facts || {});
  return [{ json: { ...item, answer, usedFallback: true } }];
}

module.exports = { answerFromKeywords };
