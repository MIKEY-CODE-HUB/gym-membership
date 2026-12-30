# 05 — n8n Workflows Guide

All n8n workflows live in `n8n/` and share the timezone lock `Asia/Kolkata`.

---

## Import Steps (All Workflows)
1. Open n8n → **Workflows → Import from File**.
2. Import each JSON from `n8n/workflow-*.json`.
3. Configure credentials in n8n:
   - **Google Sheets OAuth2 API** (access to your Gym Sheet)
   - **HTTP Basic Auth** for Twilio (`TWILIO_ACCOUNT_SID` / `TWILIO_AUTH_TOKEN`) — or swap the HTTP node to Meta Cloud API Bearer token in production.
4. Set environment variables (`.env`): `GOOGLE_SHEETS_ID`, `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM`, `GEMINI_API_KEY`, `N8N_WEBHOOK_URL`.
5. Activate the workflows.

---

## Workflow A — Daily Renewal Reminder (`workflow-a-daily-reminder.json`)

**Trigger:** Cron `0 9 * * *` (`Asia/Kolkata`, 9:00 AM daily).

### Node Flow
1. **Schedule Trigger (09:00 IST):** Fires once every morning.
2. **Google Sheets Get Rows (Members):** Reads `Members!A2:T301`.
3. **Filter (`Reminder Due` starts with `D-`):** Picks only `D-3` and `D-0` rows (already filtered by consent & unpaid status via Sheet formula `P`).
4. **Loop Over Items:** Processes 1 member at a time (`batchSize: 1`).
5. **Set (Normalize Phone & Idempotency Key):**
   - Normalizes 10-digit Indian numbers (`9876543201` → `+919876543201`).
   - Builds `executionKey = memberId + "|" + type + "|" + expiryDate` (e.g. `IY-001|D-3|2026-12-23`).
6. **IF (`Reminder Due == "D-0"`):** Branches to `msgA` (D-0) or `msgB` (D-3).
7. **WhatsApp Send (Twilio w/ Retry):** Sends message; on `429` or `5xx`, Wait node backs off **30s → 2m → 5m** (max 3 retries).
8. **Google Sheets Append (`Reminder log`):** Logs `Sent` row with `executionKey`.
9. **Google Sheets Update (`Members!N`):** Appends `D-3@2026-12-23 sent 2026-12-20` so the Sheet formula flips `P` to blank (idempotent).
10. **Error Branch:** After 3 failed retries, appends `Failed` row to `Reminder log` and continues loop.
11. **Digest to Owner:** Sends daily summary to owner WhatsApp (`+91 98765 40000`) once the loop finishes.

### Message Templates (Hinglish)
- **D-3 (`msgB`):**
  ```text
  Hi {{name}}, aapki {{plan}} membership {{expiry}} ko khatam ho rahi hai ({{days}} din baaki). Renew karne ke liye RENEW reply karo. — Iron Yard Fitness
  ```
- **D-0 (`msgA`):**
  ```text
  Hi {{name}}, aapki membership AAJ {{expiry}} ko khatam ho rahi hai. Aaj renew karo! Reply RENEW. — Iron Yard Fitness
  ```
