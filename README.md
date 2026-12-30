# Gym Membership Renewal Engine ("Iron Yard Fitness" Demo)

WhatsApp-first gym membership renewal reminder, fee tracker, and Hinglish AI owner assistant built for independent Bengaluru gyms (200–800 members).

**Stack:** Google Form (QR) → Google Sheets → n8n (cron + webhooks) → WhatsApp (Twilio / Meta Cloud API) → Gemini Flash Owner Bot

## Quick Start
1. Clone this repository and run `npm install`
2. Copy `.env.example` to `.env` and fill in your credentials
3. Run `node scripts/generate-xlsx.js` to build the demo workbook
4. Import the workflows from `n8n/` into your n8n instance
5. See [`docs/`](./docs/00-overview.md) for full setup, demo script, and pricing guides.
