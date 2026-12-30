# Changelog

All notable changes to this project are documented in this file.

## [1.0.0] - 2026-12-20
### Added
- Polished `README.md` with badges, folder tree, quick start, and full documentation index.
- Added `scripts/create-repo.sh` helper and `seed` npm script in `package.json`.
- Tagged production-ready starter kit `v1.0.0`.

## [0.9.0] - 2026-12-20
### Added
- `docs/08-pricing-pitch.md`, `docs/09-demo-script.md`, `docs/10-go-live-checklist.md`, `docs/11-troubleshooting.md`.
- `assets/roi-calculator.xlsx` generated via `scripts/generate-roi-xlsx.js`.

## [0.8.0] - 2026-12-20
### Added
- `n8n/workflow-f-member-bot.json` and `chatbot/member-bot-system-prompt.md` with strict keyword ordering (`STOP` first).

## [0.7.0] - 2026-12-20
### Added
- Owner Chatbot (`n8n/workflow-e-owner-bot.json`), `facts-builder.js`, `gemini-prompt.txt`, `keyword-fallback.js`.
- `chatbot/owner-bot-system-prompt.md`, `chatbot/sample-qa.md`, and `docs/07-owner-chatbot.md`.

## [0.6.0] - 2026-12-20
### Added
- `docs/06-whatsapp-setup.md` covering Twilio Sandbox, Meta Cloud API, `gym_renewal_reminder` template, and Hinglish copy.

## [0.5.0] - 2026-12-20
### Added
- `n8n/workflow-b-form-autoreply.json`, `n8n/workflow-c-inbound-router.json`, and `n8n/workflow-d-weekly-report.json`.

## [0.4.0] - 2026-12-20
### Added
- `n8n/workflow-a-daily-reminder.json` with idempotency, backoff retries, error logging, and owner digest.
- `docs/05-n8n-workflows.md`.

## [0.3.0] - 2026-12-20
### Added
- `sheets/form-fields.md` and `sheets/qr-code-placeholder.png`.

## [0.2.0] - 2026-12-20
### Added
- `scripts/generate-xlsx.js` and `scripts/seed-demo-data.js` producing `sheets/gym-membership-template.xlsx`.
- `docs/02-google-sheet-structure.md`, `docs/03-formulas.md`, `docs/04-demo-data.md`.

## [0.1.0] - 2026-12-20
### Added
- Initial project scaffold, directory layout, MIT license, `.env.example`, `docs/00-overview.md`, and `docs/01-architecture.md`.
