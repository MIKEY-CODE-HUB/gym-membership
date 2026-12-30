# 10 — Production Go-Live Checklist (10 Items)

Complete every item before handing over to a paying gym:

1. [ ] **Switch `Settings!B4` to `=TODAY()`** (replace the fixed demo date `2026-12-20` with live date formula).
2. [ ] **Verify `Settings` tab values:** `Timezone = Asia/Kolkata`, `Monthly Message Cap = 500`, `Gym Name`, `Owner WhatsApp`, and `Gym Address` updated for the client gym.
3. [ ] **Copy formulas down to row 301 (or 1000)** in `Members!A2:T301` so new form submissions auto-populate.
4. [ ] **Link client's Google Form** to `Form responses 1` and verify all 5 fields (especially Phone regex + exact Consent checkbox text).
5. [ ] **Print front-desk QR standee** pointing to the live `forms.gle/...` short URL.
6. [ ] **Meta Cloud API & Template Approved:** Confirm Business Verification complete and `gym_renewal_reminder` (`Utility`) status is `APPROVED` (or Twilio Sandbox active for pilot).
7. [ ] **n8n Credentials & Workflow IDs Wired:** Set Google Sheets OAuth, WhatsApp Bearer/Twilio auth, `GEMINI_API_KEY`, and update Workflow E & F IDs inside Workflow C.
8. [ ] **Test Idempotency & `STOP` Opt-Out:** Run Workflow A twice on a test row (second run must send 0 messages) and send `STOP` from a test phone (`Members!S` populates, `M` becomes `No`).
9. [ ] **Test Owner Bot + Keyword Fallback:** Ask 3 Hinglish questions (`EXPIRE`, `PENDING`, `REVENUE`) from the Owner's WhatsApp and verify exact match with `Dashboard`.
10. [ ] **Train Front Desk (15 mins):** Show staff how to enter `K` (`Paid`/`Pending`), `L` (`Transaction Ref`), `Q`/`R` (renewals), and clear `"Check data"` rows.
