# Step 2 — Local n8n Setup (Docker)

---

## 1. Start n8n Locally

Ensure `.env` exists (`cp .env.example .env`) and Docker Desktop is running, then launch n8n:

```bash
./scripts/start-n8n.sh
```

- Open `http://localhost:5678` in your browser.
- On first boot, create your admin account with a strong password.
- Verify health endpoint in another terminal:
  ```bash
  curl -s http://localhost:5678/healthz
  # Expect: {"status":"ok"}
  ```
- To stop n8n cleanly:
  ```bash
  ./scripts/stop-n8n.sh
  ```

---

## 2. Configure Credentials in n8n

Go to **Settings → Credentials → Add Credential**:

### a. Google Sheets OAuth2 API
1. Open [Google Cloud Console](https://console.cloud.google.com/) → **New Project** (e.g., `Iron Yard Gym Engine`).
2. Go to **APIs & Services → Library** → enable **Google Sheets API** (and **Google Drive API** if adding daily backups).
3. Configure **OAuth consent screen** (External → add your Gmail as a Test User).
4. Go to **Credentials → Create Credentials → OAuth client ID** (Web application / Desktop app):
   - Authorized redirect URI:
     ```text
     http://localhost:5678/rest/oauth2-credential/callback
     ```
5. Copy **Client ID** and **Client Secret** into n8n's **Google Sheets OAuth2 API** credential and click **Sign in with Google**.

### b. Twilio / WhatsApp HTTP Basic Auth
- Create an **HTTP Basic Auth** credential (`Twilio WhatsApp Auth`):
  - **User:** `TWILIO_ACCOUNT_SID`
  - **Password:** `TWILIO_AUTH_TOKEN`
- *(See [Step 3 — WhatsApp Sandbox](./03-whatsapp-sandbox.md) for obtaining these.)*

### c. Gemini Flash API Key
- Either pass `GEMINI_API_KEY` via `.env` (already wired in `workflow-e-owner-bot.json` query parameter `?key={{$env.GEMINI_API_KEY}}`), **or** create an **HTTP Header Auth** credential named `Gemini-API-Key` with header `x-goog-api-key` and your key from [Google AI Studio](https://aistudio.google.com/).

---

## 3. Import & Activate Workflows

1. In n8n, open **Workflows → Import from File** and import all 6 files:
   - `n8n/workflow-a-daily-reminder.json`
   - `n8n/workflow-b-form-autoreply.json`
   - `n8n/workflow-c-inbound-router.json`
   - `n8n/workflow-d-weekly-report.json`
   - `n8n/workflow-e-owner-bot.json`
   - `n8n/workflow-f-member-bot.json`
2. In each workflow, attach your **Google Sheets OAuth2** and **Twilio Basic Auth** credentials, and verify `$env.GOOGLE_SHEETS_ID` (or paste your Sheet ID directly).
3. In **Workflow C**, replace `REPLACE_WITH_WORKFLOW_E_ID` and `REPLACE_WITH_WORKFLOW_F_ID` with the imported IDs of Workflows E and F.
4. **Activate:**
   - **Workflow A** (daily 09:00 IST cron) — Active
   - **Workflow B** (Google Sheets `Form responses 1` row trigger) — Active
   - **Workflow C** (`POST /webhook/gym-inbound` router) — Active
   - **Workflow D** (Friday 18:00 IST weekly report) — Active
   - **Workflows E & F** — Called by Workflow C (no schedule activation needed).
5. Set `Settings!B8` in your Google Sheet to your owner test WhatsApp number (the same phone that joined the Twilio Sandbox).
