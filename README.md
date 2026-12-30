# Gym Membership Renewal Engine ("Iron Yard Fitness" Demo)

![Version](https://img.shields.io/badge/version-v1.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Stack](https://img.shields.io/badge/stack-Sheets%20%7C%20n8n%20%7C%20WhatsApp%20%7C%20Gemini%20Flash-orange)

WhatsApp-first gym membership renewal reminder engine, fee tracker, and Hinglish AI owner chatbot built for independent Bengaluru gyms (200–800 members).

## Quick Start

1. **Clone the repository & install dependencies**
   ```bash
   git clone https://github.com/<USERNAME>/gym-membership.git && cd gym-membership && npm install
   ```
2. **Configure environment & build the demo workbook**
   ```bash
   cp .env.example .env && node scripts/generate-xlsx.js
   ```
3. **Import `n8n/workflow-*.json` into n8n**, upload `sheets/gym-membership-template.xlsx` to Google Sheets, and run the 7-minute demo (`docs/09-demo-script.md`).

## 🚀 Live Setup

1. **Start n8n in Docker:** `./scripts/start-n8n.sh` (verify `http://localhost:5678/healthz`)
2. **Connect Google Sheet & WhatsApp Sandbox:** Follow [`docs/live-setup/01-google-sheets.md`](./docs/live-setup/01-google-sheets.md), [`02-n8n-setup.md`](./docs/live-setup/02-n8n-setup.md), and [`03-whatsapp-sandbox.md`](./docs/live-setup/03-whatsapp-sandbox.md) (expose webhook via `./scripts/tunnel.sh`)
3. **Run E2E Check:** `node scripts/e2e-check.js` and complete [`docs/live-setup/04-e2e-test.md`](./docs/live-setup/04-e2e-test.md)

### Live Setup & Pilot Docs
- [`01-google-sheets.md`](./docs/live-setup/01-google-sheets.md) — Upload, save as Google Sheets, link Form, generate QR
- [`02-n8n-setup.md`](./docs/live-setup/02-n8n-setup.md) — Docker n8n, Google OAuth2, Twilio, Gemini & workflow activation
- [`03-whatsapp-sandbox.md`](./docs/live-setup/03-whatsapp-sandbox.md) — Twilio Sandbox & ngrok/localtunnel webhook wiring
- [`04-e2e-test.md`](./docs/live-setup/04-e2e-test.md) — Automated & manual end-to-end test plan + demo reset
- [`05-pilot-onboarding.md`](./docs/live-setup/05-pilot-onboarding.md) — Bengaluru 2-gym pilot outreach script, terms & checklist
- [`SECURITY.md`](./docs/SECURITY.md) — Secret hygiene, Sheet access control, PII minimization & backups

## Folder Structure

```text
gym-membership/
├── README.md
├── CHANGELOG.md
├── LICENSE
├── package.json
├── .env.example
├── docs/
│   ├── 00-overview.md
│   ├── 01-architecture.md
│   ├── 02-google-sheet-structure.md
│   ├── 03-formulas.md
│   ├── 04-demo-data.md
│   ├── 05-n8n-workflows.md
│   ├── 06-whatsapp-setup.md
│   ├── 07-owner-chatbot.md
│   ├── 08-pricing-pitch.md
│   ├── 09-demo-script.md
│   ├── 10-go-live-checklist.md
│   └── 11-troubleshooting.md
├── sheets/
│   ├── gym-membership-template.xlsx
│   ├── form-fields.md
│   └── qr-code-placeholder.png
├── n8n/
│   ├── workflow-a-daily-reminder.json
│   ├── workflow-b-form-autoreply.json
│   ├── workflow-c-inbound-router.json
│   ├── workflow-d-weekly-report.json
│   ├── workflow-e-owner-bot.json
│   ├── workflow-f-member-bot.json
│   └── code-nodes/
│       ├── facts-builder.js
│       ├── gemini-prompt.txt
│       └── keyword-fallback.js
├── chatbot/
│   ├── owner-bot-system-prompt.md
│   ├── member-bot-system-prompt.md
│   └── sample-qa.md
├── scripts/
│   ├── generate-xlsx.js
│   ├── generate-roi-xlsx.js
│   ├── seed-demo-data.js
│   └── create-repo.sh
└── assets/
    ├── architecture-diagram.md
    └── roi-calculator.xlsx
```

## Documentation

- [`00-overview.md`](./docs/00-overview.md) — Problem, solution, stack, and business model
- [`01-architecture.md`](./docs/01-architecture.md) — End-to-end ASCII system flow
- [`02-google-sheet-structure.md`](./docs/02-google-sheet-structure.md) — All 8 tabs and column mappings
- [`03-formulas.md`](./docs/03-formulas.md) — Every formula explained in plain English
- [`04-demo-data.md`](./docs/04-demo-data.md) — Fixed `2026-12-20` Iron Yard Fitness dataset & expected output
- [`05-n8n-workflows.md`](./docs/05-n8n-workflows.md) — Workflows A–F node flows & templates
- [`06-whatsapp-setup.md`](./docs/06-whatsapp-setup.md) — Twilio Sandbox & Meta Cloud API guide
- [`07-owner-chatbot.md`](./docs/07-owner-chatbot.md) — Gemini Flash + Facts Builder + Keyword Fallback
- [`08-pricing-pitch.md`](./docs/08-pricing-pitch.md) — Pricing tiers, contract terms, Hinglish pitch & ROI
- [`09-demo-script.md`](./docs/09-demo-script.md) — 13-step, 7-minute live client demo
- [`10-go-live-checklist.md`](./docs/10-go-live-checklist.md) — 10-item production launch checklist
- [`11-troubleshooting.md`](./docs/11-troubleshooting.md) — Common errors & 15-point enhancements roadmap

## Production Highlights (15 Built-In Enhancements)
Idempotency keys (`memberId|type|expiry`), exponential backoff (`30s/2m/5m`), `+91` phone normalization, quick-reply inbound routing, daily digest + Friday weekly report, `Asia/Kolkata` timezone lock, 500 msg/mo cost guard, D+3 grace toggle, Razorpay auto-confirm v2 plan, Looker Studio enrollment filter, daily Google Drive backup plan, `"Check data"` daily alerts, template versioning, strict `STOP` opt-out compliance, and Gemini Flash natural-language Hinglish Owner Bot.
