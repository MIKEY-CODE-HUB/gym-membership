# Step 4 — End-to-End Test Plan

---

## Automated Sheet Baseline Check

Before running workflow tests, verify the live Google Sheet matches the `2026-12-20` baseline:

```bash
node scripts/e2e-check.js
```

Expected output:
- `Members!P2:P21 reminders due (D-*)`: `4` (`PASS`)
- `Members!T2:T21 Enrolled count`: `14` (`PASS`)
- `Members!T2:T21 Not enrolled* count`: `6` (`PASS`)
- `Dashboard "Reminders Due Today"`: `4` (`PASS`)
- `Dashboard "Currently Enrolled"`: `14` (`PASS`)
- `Dashboard "Pending Fees (INR)"`: `4500` (`PASS`)

---

## Manual End-to-End Tests

### TEST 1 — Form to Sheet
- [ ] Scan QR (or open form link) → submit test row (name `"Test Member"`, plan `Monthly`, start today, consent ticked)
- [ ] `Form responses 1` shows new row
- [ ] `Members` tab: new row at bottom, expiry auto-calculated (`start + 1 month - 1 day`), Status `Active`, `T = Enrolled` (if payment `Paid`) else `Not enrolled — payment pending`
- [ ] Within 30s: WhatsApp confirmation arrives on test phone (Workflow B)

### TEST 2 — Daily Reminder (Workflow A)
- [ ] n8n UI → open Workflow A → click **Execute Workflow**
- [ ] Expect 4 WhatsApp messages sent (`IY-001` D-3, `IY-008` D-0, `IY-009` D-3, `IY-020` D-3)
- [ ] `Reminder log` tab: 4 new rows, type `D-3`/`D-0`, Status `Sent`
- [ ] `Members!N` for those 4 rows: appended `"D-3@2026-12-23 sent 2026-12-20; "` etc.
- [ ] `Members!P` for those 4 rows: now blank (no duplicate sends on re-run)
- [ ] Re-run Workflow A → expect **0 sends** (idempotency verified)

### TEST 3 — Owner Bot (Workflow E)
- [ ] Owner phone sends `"kitne logo ka khatam hone wala h"` → expect: `"Is month 5 members ... Aarav, Meera, Arjun, Nisha, Kabir"`
- [ ] Send `"kitne renew kiye this month"` → expect `Rahul Verma ₹1,500`
- [ ] Send `"pending fees"` → expect `₹4,500`, 3 members
- [ ] Send `"abhi kitne enrolled hain"` → expect `14 enrolled`, `6 not enrolled`
- [ ] Send `"random garbage"` → expect fallback `"Ye data mere paas nahi hai — EXPIRE, REVENUE, PENDING, ENROLLED, REMIND try karo."`
- [ ] `Reminder log`: `Type = BOT-OWNER` rows appended

### TEST 4 — Member Bot (Workflow F)
- [ ] Member phone (from `Members!D`) sends `"PRICE"` → expect plan list
- [ ] Send `"TIMING"` → expect timing from `FAQ` tab
- [ ] Send `"STOP"` → expect opt-out confirmation + `Members!S = today`, `Members!M = No`
- [ ] Re-run Workflow A → that member skipped (`Consent = No`)

### TEST 5 — Renewal Flow
- [ ] `IY-013` (Rahul): `Members!Q = "Monthly"`, `Members!R = "2026-12-19"`
- [ ] Add row in `Payments`: `2026-12-19 | IY-013 | Rahul Verma | 1500 | UPI-DEMO-1013 | Monthly | Renewal`
- [ ] `Members!K = Paid` → `T = Enrolled`, Status `Active`, expiry = `2027-01-18`

### TEST 6 — Failure / Retry (Optional)
- [ ] Simulate Twilio error (wrong auth) → Workflow A logs `Status = Failed` in `Reminder log`
- [ ] Fix auth → re-run → succeeds

---

## Reset Demo Baseline After Testing

Restore the exact 20 members, 9 payments, and 4 reminder log rows (requires `GOOGLE_ACCESS_TOKEN` in `.env`):

```bash
node scripts/reset-demo-data.js
```
