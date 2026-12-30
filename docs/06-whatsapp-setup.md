# 06 — WhatsApp Setup Guide (Twilio Sandbox + Meta Cloud API)

Start with **Twilio Sandbox** (10 minutes) for live client demos and pilot testing, then switch to **Meta Cloud API** (1–2 weeks verification) for production gyms so messages go from the gym's own verified business number.

---

## Option 1: Twilio Sandbox Setup (10 Minutes — Demo & Pilot)

1. Create a free account at [twilio.com](https://www.twilio.com) and open **Messaging → Try it out → Send a WhatsApp message**.
2. Note the Sandbox number (e.g. `whatsapp:+14155238886`) and join code (e.g. `join iron-yard`).
3. From your demo phone and owner phone, send `join <your-code>` to `+14155238886` on WhatsApp.
4. Copy `Account SID` and `Auth Token` into `.env` (`TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM`).
5. Under **Sandbox Settings → When a message comes in**, set the webhook URL to:
   ```text
   https://your-n8n-domain/webhook/gym-inbound
   ```
   Method: `HTTP POST`.
6. **Sandbox limit:** Each test phone must re-join every 72 hours; fine for demos, not for 200+ gym members.

---

## Option 2: Meta Cloud API Production Setup (1–2 Weeks)

1. Create a **Meta Business Portfolio** at [business.facebook.com](https://business.facebook.com) using the gym's GST / MSME Udyam registration or utility bill.
2. Open [developers.facebook.com](https://developers.facebook.com) → **Create App → Business → WhatsApp**.
3. Add a dedicated SIM number (never registered on regular WhatsApp / WhatsApp Business App) as the **WhatsApp Business Phone Number**.
4. Complete **Business Verification** (typically 3–10 business days in India).
5. Generate a **Permanent System User Access Token** in Business Settings → System Users.
6. Configure **Webhooks → WhatsApp Business Account** callback URL to `https://your-n8n-domain/webhook/gym-inbound` and subscribe to `messages`.
7. In n8n Workflow A/B/D/E/F, swap the Twilio Basic Auth HTTP node to:
   - `POST https://graph.facebook.com/v20.0/<PHONE_NUMBER_ID>/messages`
   - Header: `Authorization: Bearer <META_ACCESS_TOKEN>`

### Cost & Free Tier Note
- **1,000 service conversations/month are free** on Meta Cloud API (user-initiated chats like `RENEW`, `TIMING`, `EXPIRE`, Owner Bot Q&A).
- Utility template messages (outbound `D-3` / `D-0` reminders) cost ~₹0.12–₹0.15 per conversation in India (~₹300–500/month total for a 300-member gym).

---

## Template Approval (`gym_renewal_reminder`)

Submit this template in **Meta WhatsApp Manager → Message Templates** before go-live:

- **Template Name:** `gym_renewal_reminder`
- **Category:** `Utility`
- **Language:** `English` (or `English (UK)` / `Hindi`)
- **Body:**
  ```text
  Hi {{1}}, your {{2}} membership at {{3}} expires on {{4}}. Renew now to keep your streak going! Reply RENEW to confirm or STOP to opt out.
  ```
- **Variables:**
  - `{{1}}` → Member Name (`Aarav Sharma`)
  - `{{2}}` → Plan (`Monthly`)
  - `{{3}}` → Gym Name (`Iron Yard Fitness`)
  - `{{4}}` → Expiry Date (`2026-12-23`)
- **Quick Reply Buttons (max 3):**
  1. `Renew now`
  2. `Remind me later`
  3. `STOP`

---

## Exact Hinglish Reminder Messages (Demo / Session Window)

- **D-3 Message:**
  ```text
  Hi {{name}}, aapki {{plan}} membership {{expiry}} ko khatam ho rahi hai ({{days}} din baaki). Renew karne ke liye RENEW reply karo. — Iron Yard Fitness
  ```
- **D-0 Message:**
  ```text
  Hi {{name}}, aapki membership AAJ {{expiry}} ko khatam ho rahi hai. Aaj renew karo! Reply RENEW. — Iron Yard Fitness
  ```
