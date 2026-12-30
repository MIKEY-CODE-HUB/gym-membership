# Security & Data Hygiene Guidelines

Follow these rules for every demo, pilot, and production gym deployment.

---

## 1. Secrets & Credentials
- **Never commit `.env`:** `.gitignore` blocks `.env`, `node_modules/`, `*.log`, `.vscode/`, and `dist/`. Only `.env.example` with placeholder strings may be committed.
- **Rotate compromised keys immediately:** If a Twilio Auth Token, Meta System User Token, Google OAuth Secret, or `GEMINI_API_KEY` is ever pasted into chat, logs, or screenshots, revoke and regenerate it immediately.
- **Separate Sandbox vs. Production:** Twilio Sandbox is for local demos and short pilots only. Production gyms MUST use **Meta Cloud API** registered under the gym's own Meta Business Portfolio.

---

## 2. Google Sheet Access Control
- Share the live Google Sheet **ONLY** with the gym owner's Google account and the operator's admin email.
- **Never** set link sharing to *"Anyone with the link can edit"*.
- If using `GOOGLE_SHEETS_API_KEY` for read-only verification scripts, prefer OAuth2 (`GOOGLE_ACCESS_TOKEN`) for private sheets so the spreadsheet never needs public read access.

---

## 3. Member PII Minimization
- Store **only** what is required for reminders and fee reconciliation:
  - `Full Name`, `WhatsApp Number`, `Plan`, `Start/Expiry Dates`, `UPI Transaction Ref`, and `Consent / Opt-Out Date`.
- **Never** collect or store card numbers, CVVs, UPI PINs, bank account credentials, or government ID scans in Google Forms or Sheets.
- **Consent & `STOP` Compliance:** Never message members without a checked consent box (`Members!M = Yes`), and honor `STOP` opt-outs (`Members!S`) immediately.

---

## 4. Backups
- Schedule a daily **Google Drive backup node** in n8n (attach after Workflow A or Workflow D) to copy the live gym Sheet to a restricted `Backups/` folder in Drive.
- Keep `scripts/reset-demo-data.js` exclusively for demo spreadsheets — never run it against a paying gym's production Sheet ID.
