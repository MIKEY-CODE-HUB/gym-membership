# E2E Verification Checklist

Run automated Google Sheet baseline check first:
```bash
node scripts/e2e-check.js
```

Manual E2E tests (details in [`docs/live-setup/04-e2e-test.md`](../docs/live-setup/04-e2e-test.md)):
- [ ] **TEST 1 — Form to Sheet + Auto-Reply:** Submit test form → `Members` auto-populates + Workflow B sends WhatsApp welcome in <30s.
- [ ] **TEST 2 — Daily Reminder + Idempotency (Workflow A):** Execute Workflow A → 4 messages sent (`IY-001`, `IY-008`, `IY-009`, `IY-020`), `Members!N` updated, `Members!P` cleared, re-run sends `0`.
- [ ] **TEST 3 — Owner Bot (Workflow E):** Hinglish queries return exact numbers + `BOT-OWNER` logged; garbage query returns fallback.
- [ ] **TEST 4 — Member Bot (Workflow F):** `PRICE`, `TIMING`, and `STOP` work (`STOP` writes `Members!S` and sets `M=No`).
- [ ] **TEST 5 — Renewal Flow:** Override `Q`/`R` + `Payments` row shifts expiry +1 month and marks `T=Enrolled`.
- [ ] **TEST 6 — Failure / Retry (Optional):** Invalid Twilio auth logs `Status=Failed` in `Reminder log`; valid auth succeeds on re-run.
- [ ] **Reset Demo Baseline:** Run `node scripts/reset-demo-data.js` after testing.
