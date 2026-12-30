# Step 3 — WhatsApp Sandbox Connect (Twilio)

Connect Twilio's WhatsApp Sandbox so you can send and receive real WhatsApp messages during demos and pilots in ~10 minutes.

---

## 1. Join Twilio WhatsApp Sandbox
1. Sign up (free trial) at [twilio.com](https://www.twilio.com/).
2. Open **Console → Messaging → Try it out → Send a WhatsApp message**.
3. Sandbox number: **`+1 415 523 8886`**.
4. From your **owner phone** (and a second member test phone if available), send `join <sandbox-code>` on WhatsApp to `+1 415 523 8886`.
5. Wait for Twilio's confirmation message (`"You are all set!"`).

---

## 2. Save Credentials in `.env` & n8n
1. Copy **Account SID** and **Auth Token** from the Twilio Console home page.
2. Add them to `.env`:
   ```env
   TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   TWILIO_AUTH_TOKEN=your_auth_token
   TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
   ```
3. In n8n, attach your **Twilio HTTP Basic Auth** credential (`SID` as User, `Auth Token` as Password) to the WhatsApp HTTP Request nodes in **Workflows A, B, D, E, and F**.

---

## 3. Expose Local n8n with a Public Tunnel
Twilio cannot deliver inbound webhooks to `http://localhost:5678`. Expose port `5678` using ngrok (or localtunnel):

```bash
./scripts/tunnel.sh
# Or without ngrok:
# npx localtunnel --port 5678
```

1. Copy the public HTTPS URL (e.g., `https://abcd-1234.ngrok-free.app`).
2. In **Twilio Console → Messaging → Try it out → WhatsApp Sandbox Settings**:
   - Paste under **"WHEN A MESSAGE COMES IN"**:
     ```text
     https://<your-tunnel-domain>/webhook/gym-inbound
     ```
   - Method: **`POST`**.
   - Click **Save**.
3. Update `.env`: `N8N_WEBHOOK_URL=https://<your-tunnel-domain>/webhook/gym-inbound`.
4. Also restart n8n with `WEBHOOK_URL=https://<your-tunnel-domain>` if n8n displays localhost URLs in webhooks.

---

## 4. Verify Live WhatsApp Round-Trip
1. **Outbound (Workflow A):** Run Workflow A manually in n8n → confirm WhatsApp reminders arrive on the joined number.
2. **Inbound (Workflow C → E):** From your owner WhatsApp number (matching `Settings!B8`), send **`EXPIRE`** → confirm Workflow C routes to Workflow E and replies in Hinglish with the expiring member list.

> **Production Go-Live:** For real gym rollouts (200–800 members), switch from Twilio Sandbox to **Meta Cloud API** (1–2 weeks business verification) following [`docs/06-whatsapp-setup.md`](../06-whatsapp-setup.md).
