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

---

## Workflow B — Form Auto-Reply (`workflow-b-form-autoreply.json`)

**Trigger:** Google Sheets Trigger (`rowAdded` on `Form responses 1`).

### Node Flow
1. **Google Sheets Trigger:** Polls every minute for new form submissions.
2. **Set (Normalize Phone & Plan):** Converts 10-digit numbers to `+91...` and extracts the first word of `Plan`.
3. **IF (Consent Checked):** Ensures `WhatsApp Consent` is non-empty before messaging.
4. **WhatsApp Send (Welcome Auto-Reply):** Sends instant confirmation with plan name, start date, and `HELP` / `STOP` instructions.
5. **Google Sheets Append (`Reminder log`):** Records `Type = AUTOREPLY`, `Status = Sent`.

---

## Workflow C — Inbound Router (`workflow-c-inbound-router.json`)

**Trigger:** Webhook `POST /webhook/gym-inbound` (connected to Twilio / Meta Cloud API inbound webhook).

### Node Flow
1. **Webhook:** Receives inbound WhatsApp payload (`From`, `Body`).
2. **Google Sheets Get Rows (`Settings`):** Reads `Owner WhatsApp` (`Settings!B8`).
3. **Code (Normalize Phone & Identify Owner):** Strips `whatsapp:` prefix, normalizes to `+91XXXXXXXXXX`, and checks `senderPhone === ownerPhone`.
4. **IF (`isOwner`):**
   - `true` → **Execute Workflow E (Owner Bot)**
   - `false` → **Execute Workflow F (Member Bot)**

> **Config Note:** After importing Workflows E and F, replace `REPLACE_WITH_WORKFLOW_E_ID` and `REPLACE_WITH_WORKFLOW_F_ID` in Workflow C with their actual n8n workflow IDs.

---

## Workflow D — Weekly Owner Report (`workflow-d-weekly-report.json`)

**Trigger:** Cron `0 18 * * 5` (Every Friday at 6:00 PM `Asia/Kolkata`).

### Node Flow
1. **Schedule Trigger:** Fires Friday 18:00 IST.
2. **Google Sheets Get Rows (`Dashboard` + `Settings`):** Pulls live KPIs and Owner WhatsApp.
3. **Code (Build Weekly Hinglish Summary):** Formats Enrolled count, Expiring <=7d, Expired, Pending Fees, Monthly Revenue, and Check Data alerts.
4. **WhatsApp Send:** Sends the weekly digest to the gym owner.

---

## Workflow E — Owner Bot (`workflow-e-owner-bot.json`)

See [`docs/07-owner-chatbot.md`](./07-owner-chatbot.md) for the complete Facts Builder + Gemini Flash + Keyword Fallback architecture.

---

## Workflow F — Member Bot (`workflow-f-member-bot.json`)

**Trigger:** Invoked by Workflow C whenever `senderPhone !== ownerPhone` (or direct webhook `/webhook/gym-member-bot`).

### Node Flow
1. **Google Sheets Get Rows:** Loads `Members!A2:T301`, `Plans!A2:C20`, and `FAQ!A2:C20`.
2. **Code (Keyword Match in Strict Order):** Evaluates keywords in mandatory order:
   1. `STOP` (first — never shadowed)
   2. `RENEW`
   3. `PRICE` / `FEE` / `PLAN`
   4. `TIMING` / `ADDRESS` / `TRAINER` / `LOCKER`
   5. `PAUSE` / `CANCEL` / `FREEZE`
   6. `default`
3. **IF (`STOP` Opt-Out):** Writes today's `Asia/Kolkata` date to `Members!S` (`Opted Out On`), immediately halting all future reminders.
4. **WhatsApp Send:** Sends reply to member.
5. **Append to `Reminder log`:** Logs `Type = BOT-MEMBER:<INTENT>`.


