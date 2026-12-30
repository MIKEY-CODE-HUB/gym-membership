/**
 * Deterministic demo dataset for Iron Yard Fitness (Indiranagar, Bengaluru).
 * Fixed demo date: 2026-12-20. Never uses TODAY().
 */

const CONSENT_TEXT =
  'I agree to receive membership and renewal reminders on WhatsApp. Reply STOP to opt out.';

const SETTINGS = {
  timezone: 'Asia/Kolkata',
  monthlyMessageCap: 500,
  reportDate: '2026-12-20',
  reminderWindowDays: 3,
  expiringWindowDays: 7,
  gymName: 'Iron Yard Fitness',
  ownerPhone: '+91 98765 40000',
  gracePeriodD3: 'OFF',
  gymAddress: '100 Feet Road, Indiranagar, Bengaluru 560038',
};

const PLANS = [
  { plan: 'Monthly', months: 1, price: 1500 },
  { plan: 'Quarterly', months: 3, price: 4000 },
  { plan: 'Yearly', months: 12, price: 14000 },
];

const FORM_RESPONSES = [
  { timestamp: '2026-11-24 09:00', name: 'Aarav Sharma', phone: '+91 98765 43201', plan: 'Monthly', startDate: '2026-11-24', consent: CONSENT_TEXT },
  { timestamp: '2026-12-20 10:15', name: 'Priya Nair', phone: '+91 98765 43202', plan: 'Monthly', startDate: '2026-12-20', consent: CONSENT_TEXT },
  { timestamp: '2026-10-21 11:30', name: 'Rohan Mehta', phone: '+91 98765 43203', plan: 'Quarterly', startDate: '2026-10-21', consent: CONSENT_TEXT },
  { timestamp: '2026-11-01 08:45', name: 'Sneha Reddy', phone: '+91 98765 43204', plan: 'Monthly', startDate: '2026-11-01', consent: CONSENT_TEXT },
  { timestamp: '2026-02-15 07:00', name: 'Vikram Singh', phone: '+91 98765 43205', plan: 'Yearly', startDate: '2026-02-15', consent: CONSENT_TEXT },
  { timestamp: '2026-12-01 12:00', name: 'Ananya Iyer', phone: '+91 98765 43206', plan: 'Monthly', startDate: '2026-12-01', consent: CONSENT_TEXT },
  { timestamp: '2026-09-15 18:20', name: 'Karthik Rao', phone: '+91 98765 43207', plan: 'Quarterly', startDate: '2026-09-15', consent: CONSENT_TEXT },
  { timestamp: '2026-11-21 09:30', name: 'Meera Joshi', phone: '+91 98765 43208', plan: 'Monthly', startDate: '2026-11-21', consent: CONSENT_TEXT },
  { timestamp: '2026-11-22 16:45', name: 'Arjun Desai', phone: '+91 98765 43209', plan: 'Monthly', startDate: '2026-11-22', consent: CONSENT_TEXT },
  { timestamp: '2026-11-10 10:00', name: 'Divya Patel', phone: '+91 98765 43210', plan: 'Quarterly', startDate: '2026-11-10', consent: CONSENT_TEXT },
  { timestamp: '2026-12-15 14:30', name: 'Sahil Khan', phone: '+91 98765 43211', plan: 'Monthly', startDate: '2026-12-15', consent: CONSENT_TEXT },
  { timestamp: '2025-12-25 09:00', name: 'Nisha Gupta', phone: '+91 98765 43212', plan: 'Yearly', startDate: '2025-12-25', consent: CONSENT_TEXT },
  { timestamp: '2026-11-19 19:00', name: 'Rahul Verma', phone: '+91 98765 43213', plan: 'Monthly', startDate: '2026-11-19', consent: CONSENT_TEXT },
  { timestamp: '2026-12-05 11:00', name: 'Kavya Menon', phone: '+91 98765 43214', plan: 'Monthly', startDate: '2026-12-05', consent: CONSENT_TEXT },
  { timestamp: '2026-11-30 10:30', name: 'Aditya Kulkarni', phone: '+91 98765 43215', plan: 'Quarterly', startDate: '2026-11-30', consent: CONSENT_TEXT },
  { timestamp: '2026-12-10 13:00', name: 'Ishaan Bhatt', phone: '+91 98765 43216', plan: 'Monthly', startDate: '2026-12-10', consent: CONSENT_TEXT },
  { timestamp: '2026-12-18 09:00', name: 'Tara Shah', phone: '+91 98765 43217', plan: 'Monthly', startDate: '2026-12-18', consent: CONSENT_TEXT },
  { timestamp: '2026-12-19 15:00', name: 'Dev Malhotra', phone: '+91 98765 43218', plan: 'Monthly', startDate: '', consent: CONSENT_TEXT },
  { timestamp: '2026-11-20 10:00', name: 'Zara Ali', phone: '+91 98765 43219', plan: 'Monthly', startDate: '2026-11-20', consent: CONSENT_TEXT },
  { timestamp: '2026-11-23 11:00', name: 'Kabir Kapoor', phone: '+91 98765 43220', plan: 'Monthly', startDate: '2026-11-23', consent: CONSENT_TEXT },
];

// Manual columns for Members tab (K, L, N, Q, R, S)
const MEMBERS_MANUAL = [
  { id: 'IY-001', k: 'Paid', l: 'UPI-DEMO-1001', n: '', q: '', r: '', s: '' },
  { id: 'IY-002', k: 'Paid', l: 'UPI-DEMO-1002', n: '', q: '', r: '', s: '' },
  { id: 'IY-003', k: 'Paid', l: 'UPI-DEMO-1003', n: '', q: '', r: '', s: '' },
  { id: 'IY-004', k: 'Paid', l: 'UPI-DEMO-1004', n: '', q: '', r: '', s: '' },
  { id: 'IY-005', k: 'Paid', l: 'UPI-DEMO-1005', n: '', q: '', r: '', s: '' },
  { id: 'IY-006', k: 'Paid', l: 'UPI-DEMO-1006', n: '', q: '', r: '', s: '' },
  { id: 'IY-007', k: 'Paid', l: 'UPI-DEMO-1007', n: 'D-3@2026-12-14 sent 2026-12-11; D-0@2026-12-14 sent 2026-12-14', q: '', r: '', s: '' },
  { id: 'IY-008', k: 'Paid', l: 'UPI-DEMO-1008', n: '', q: '', r: '', s: '' },
  { id: 'IY-009', k: 'Paid', l: 'UPI-DEMO-1009', n: '', q: '', r: '', s: '' },
  { id: 'IY-010', k: 'Paid', l: 'UPI-DEMO-1010', n: '', q: '', r: '', s: '' },
  { id: 'IY-011', k: 'Paid', l: 'UPI-DEMO-1011', n: '', q: '', r: '', s: '' },
  { id: 'IY-012', k: 'Paid', l: 'UPI-DEMO-1012', n: '', q: '', r: '', s: '' },
  { id: 'IY-013', k: 'Paid', l: 'UPI-DEMO-1013', n: '', q: 'Monthly', r: '2026-12-19', s: '' },
  { id: 'IY-014', k: 'Paid', l: 'UPI-DEMO-1014', n: '', q: '', r: '', s: '' },
  { id: 'IY-015', k: 'Paid', l: 'UPI-DEMO-1015', n: '', q: '', r: '', s: '' },
  { id: 'IY-016', k: 'Pending', l: '', n: '', q: '', r: '', s: '' },
  { id: 'IY-017', k: 'Paid', l: 'UPI-DEMO-1017', n: '', q: '', r: '', s: '2026-12-19' },
  { id: 'IY-018', k: 'Pending', l: '', n: '', q: '', r: '', s: '' },
  { id: 'IY-019', k: 'Pending', l: '', n: 'D-3@2026-12-19 sent 2026-12-16; D-0@2026-12-19 sent 2026-12-19', q: '', r: '', s: '' },
  { id: 'IY-020', k: 'Paid', l: 'UPI-DEMO-1020', n: '', q: '', r: '', s: '' },
];

const PAYMENTS = [
  { date: '2026-11-10', memberId: 'IY-010', name: 'Divya Patel', amount: 4000, ref: 'UPI-DEMO-1010', plan: 'Quarterly', note: 'New' },
  { date: '2026-11-24', memberId: 'IY-001', name: 'Aarav Sharma', amount: 1500, ref: 'UPI-DEMO-1001', plan: 'Monthly', note: 'New' },
  { date: '2026-11-30', memberId: 'IY-015', name: 'Aditya Kulkarni', amount: 4000, ref: 'UPI-DEMO-1015', plan: 'Quarterly', note: 'New' },
  { date: '2026-12-01', memberId: 'IY-006', name: 'Ananya Iyer', amount: 1500, ref: 'UPI-DEMO-1006', plan: 'Monthly', note: 'New' },
  { date: '2026-12-05', memberId: 'IY-014', name: 'Kavya Menon', amount: 1500, ref: 'UPI-DEMO-1014', plan: 'Monthly', note: 'New' },
  { date: '2026-12-15', memberId: 'IY-011', name: 'Sahil Khan', amount: 1500, ref: 'UPI-DEMO-1011', plan: 'Monthly', note: 'New' },
  { date: '2026-12-18', memberId: 'IY-017', name: 'Tara Shah', amount: 1500, ref: 'UPI-DEMO-1017', plan: 'Monthly', note: 'New' },
  { date: '2026-12-19', memberId: 'IY-013', name: 'Rahul Verma', amount: 1500, ref: 'UPI-DEMO-1013', plan: 'Monthly', note: 'Renewal' },
  { date: '2026-12-20', memberId: 'IY-002', name: 'Priya Nair', amount: 1500, ref: 'UPI-DEMO-1002', plan: 'Monthly', note: 'New' },
];

const REMINDER_LOG = [
  { timestamp: '2026-12-11 09:00', memberId: 'IY-007', name: 'Karthik Rao', phone: '+91 98765 43207', type: 'D-3', channel: 'Reminder', status: 'Sent', execKey: 'exec-001' },
  { timestamp: '2026-12-14 09:00', memberId: 'IY-007', name: 'Karthik Rao', phone: '+91 98765 43207', type: 'D-0', channel: 'Reminder', status: 'Sent', execKey: 'exec-002' },
  { timestamp: '2026-12-16 09:00', memberId: 'IY-019', name: 'Zara Ali', phone: '+91 98765 43219', type: 'D-3', channel: 'Reminder', status: 'Sent', execKey: 'exec-003' },
  { timestamp: '2026-12-19 09:00', memberId: 'IY-019', name: 'Zara Ali', phone: '+91 98765 43219', type: 'D-0', channel: 'Reminder', status: 'Sent', execKey: 'exec-004' },
];

const FAQ_ROWS = [
  { keyword: 'TIMING', category: 'Operations', reply: 'Iron Yard Fitness timing: Mon–Sat 5:30 AM – 10:00 PM, Sun 7:00 AM – 2:00 PM.' },
  { keyword: 'ADDRESS', category: 'Location', reply: '100 Feet Road, Indiranagar, Bengaluru 560038 (near Metro Station).' },
  { keyword: 'TRAINER', category: 'Services', reply: 'General floor trainers included. Personal Training starts at ₹4,000/month — desk pe poochho!' },
  { keyword: 'LOCKER', category: 'Facilities', reply: 'Day lockers free (bring your own padlock). Monthly dedicated locker ₹300/month.' },
  { keyword: 'HELP', category: 'Support', reply: 'Reply RENEW, PRICE, TIMING, ADDRESS, TRAINER, LOCKER, PAUSE, ya STOP to opt out.' },
];

module.exports = {
  CONSENT_TEXT,
  SETTINGS,
  PLANS,
  FORM_RESPONSES,
  MEMBERS_MANUAL,
  PAYMENTS,
  REMINDER_LOG,
  FAQ_ROWS,
};

if (require.main === module) {
  console.log(
    JSON.stringify(
      {
        gym: SETTINGS.gymName,
        reportDate: SETTINGS.reportDate,
        formResponses: FORM_RESPONSES.length,
        payments: PAYMENTS.length,
        reminderLog: REMINDER_LOG.length,
        faqRows: FAQ_ROWS.length,
      },
      null,
      2
    )
  );
}
