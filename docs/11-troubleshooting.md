# 11 — Troubleshooting & Roadmap Enhancements

## Common Issues & Fixes

| Issue | Likely Cause | Fix |
|-------|--------------|-----|
| **Twilio `429` Too Many Requests** | Burst sending >1 msg/sec or sandbox rate limit | Workflow A already waits `30s → 2m → 5m` (max 3 retries). Keep `SplitInBatches` `batchSize = 1`; add a `1s` Wait inside loop for 100+ reminders/day. |
| **Meta Template Rejection** | Promotional tone in `Utility` category, mismatched `{{1}}` placeholders, or missing opt-out | Keep `gym_renewal_reminder` strictly transactional (`expires on {{4}}`), include `"Reply STOP to opt out"`, and avoid discount/promo words like `"FREE"` or `"OFFER"`. |
| **Sheet Formula Errors (`#N/A`, `#VALUE!`)** | Plan name in `Form responses 1!D` doesn't start with `Monthly`/`Quarterly`/`Yearly`, or `Start Date` (`E`) entered as text | Ensure dropdown first word matches `Plans!A`, format `E` as `YYYY-MM-DD` date, and check rows flagged `"Check data"`. |
| **n8n Webhook Not Firing** | Workflow C inactive, using `/webhook-test/` URL instead of `/webhook/`, or Twilio sandbox expired (72h) | Activate Workflow C, paste production `/webhook/gym-inbound` URL in Twilio/Meta, and re-join Twilio sandbox if testing. |
| **Phone Format Mismatch** | Missing `+91` or spaces (`+91 98765 43201` vs `9876543201`) | Always pass phones through the `normPhone` helper (`digits.slice(-10)` → `'+91' + 10digits`) before matching Owner Phone or sending via WhatsApp. |

---

## Production Enhancements (15-Point Roadmap)

1. **Idempotency key (`memberId|type|expiry`):** Prevents duplicate reminders on retries or re-runs.
2. **Retry with exponential backoff:** Handles Twilio/Meta `429` and `5xx` errors (`30s / 2m / 5m`, max 3 tries).
3. **Phone normalization (`10-digit → +91…`):** Eliminates formatting mismatches between Form, Sheets, and WhatsApp webhooks.
4. **Quick-reply buttons + inbound webhook routing:** One-tap `Renew now` / `Remind me later` / `STOP` routed by Workflow C.
5. **Owner daily digest (9:30 AM) + weekly report:** Automated morning status and Friday 6 PM summary (Workflow D).
6. **Timezone lock (`Asia/Kolkata`):** Anchors cron schedules, logs, and `STOP` timestamps to IST.
7. **Cost guard — monthly message cap (500/gym):** Alerts owner when outbound volume approaches 500 messages/month (`Settings!B3`).
8. **Grace period — D+3 win-back message (toggle):** Optional `Settings!B9` toggle to send a polite follow-up 3 days after expiry.
9. **Payment auto-confirm (v2):** Razorpay webhook automatically appends `Payments` row and updates `Members!Q/R`.
10. **Looker Studio dashboard + Enrollment status filter:** Visual owner analytics synced from `Members!T` and `Dashboard`.
11. **Daily sheet backup via Google Drive node:** Scheduled nightly snapshot of the gym workbook to a `Backups/` folder.
12. **`"Check data"` rows daily owner ping:** Flags missing start dates (`IY-018`) in the morning digest until fixed.
13. **Template versioning + re-approval reminder:** Tracks template version IDs and reminds admin before Meta policy updates.
14. **`STOP` compliance:** Opt-out writes `Members!S`, guaranteeing zero outbound messages afterward (`M = "No"`).
15. **Chatbot LLM upgrade (v2):** Gemini Flash natural-language Hinglish Q&A grounded in deterministic `facts-builder.js` JSON with `keyword-fallback.js` safety net.
