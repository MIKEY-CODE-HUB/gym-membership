# 07 — Owner Chatbot Design (Gemini Flash + Keyword Fallback)

## Architecture
```
Owner WhatsApp ("kitne logo ka khatam hone wala h")
   --> [Workflow C: Inbound Router] (matches Settings!B8 Owner Phone)
   --> [Workflow E: Owner Bot]
         1. Set (Extract Question & Sender)
         2. Read Google Sheets: Settings, Members (A2:T301), Payments (A2:G500)
         3. Code Node (facts-builder.js) -> builds deterministic FACTS JSON
         4. HTTP Request -> Gemini Flash (temperature 0.1, maxOutputTokens 200)
         5. (Fallback on error) -> keyword-fallback.js (EXPIRE/PENDING/REVENUE/ENROLLED/REMIND)
         6. WhatsApp Send -> reply to Owner
         7. Append row to Reminder log (Type = BOT-OWNER)
```

---

## FACTS JSON Example (`report_date = 2026-12-20`)

```json
{
  "report_date": "2026-12-20",
  "gym_name": "Iron Yard Fitness",
  "total_members": 20,
  "enrolled_count": 14,
  "not_enrolled": { "total": 6, "expired": 3, "payment_pending": 1, "payment_overdue": 0, "opted_out": 1, "data_missing": 1 },
  "expiring_next_7_days": { "count": 5, "members": ["Aarav Sharma (23 Dec)", "Meera Joshi (20 Dec)", "Arjun Desai (21 Dec)", "Nisha Gupta (24 Dec)", "Kabir Kapoor (22 Dec)"] },
  "expiring_next_30_days": { "count": 9 },
  "expired_last_month": { "month": "2026-11", "count": 1, "members": ["Sneha Reddy (30 Nov)"] },
  "expired_this_month": { "month": "2026-12", "count": 2, "members": ["Karthik Rao (14 Dec)", "Zara Ali (19 Dec)"] },
  "expiring_this_month": { "month": "2026-12", "count": 5, "members": ["Aarav Sharma (23 Dec)", "Meera Joshi (20 Dec)", "Arjun Desai (21 Dec)", "Nisha Gupta (24 Dec)", "Kabir Kapoor (22 Dec)"] },
  "renewed_this_month": { "month": "2026-12", "count": 1, "total": 1500, "members": ["Rahul Verma ₹1,500"] },
  "new_members_this_month": { "month": "2026-12", "count": 5, "total": 7500 },
  "revenue_this_month": { "month": "2026-12", "total": 9000, "payments_count": 6 },
  "revenue_last_month": { "month": "2026-11", "total": 9500 },
  "pending_fees": { "total": 4500, "count": 3, "members": ["Ishaan Bhatt (₹1,500)", "Dev Malhotra (₹1,500)", "Zara Ali (₹1,500)"] },
  "reminders_due_today": 4
}
```

---

## Code Node & Gemini HTTP Node Configuration

- **Code Node:** [`n8n/code-nodes/facts-builder.js`](../n8n/code-nodes/facts-builder.js) — uses `Settings!B4` (`report_date`) instead of `TODAY()` so demo runs are 100% deterministic.
- **System Instruction:** [`n8n/code-nodes/gemini-prompt.txt`](../n8n/code-nodes/gemini-prompt.txt)
- **Gemini HTTP Request Node:**
  - **Method:** `POST`
  - **URL:** `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={{$env.GEMINI_API_KEY}}`
  - **Body (`application/json`):** `systemInstruction` + `contents` (`FACTS` + `OWNER QUESTION`) + `generationConfig: { temperature: 0.1, maxOutputTokens: 200 }`
  - **Error Output:** Wired to [`n8n/code-nodes/keyword-fallback.js`](../n8n/code-nodes/keyword-fallback.js) for 100% uptime even if Gemini returns 429/5xx.

---

## 10 Exact Q&A Examples (Demo Data)

1. `"kitne logo ka enrollment khatam hoga last month"` → `"Last month (Nov 2026) mein 1 member ka enrollment khatam hua — Sneha Reddy (30 Nov)."`
2. `"kitne logo renew kiya this month"` → `"Dec 2026 mein 1 renewal hua — Rahul Verma (₹1,500)."`
3. `"kitne logo ka khatam hone wala h"` → `"Is month (Dec) mein 5 members ka khatam hone wala hai — Aarav, Meera, Arjun, Nisha, Kabir. Next 7 days mein bhi 5 hain."`
4. `"abhi kitne enrolled hain"` → `"Abhi 14 members enrolled hain. 6 not enrolled — 3 expired, 1 payment pending, 1 opted out, 1 data missing."`
5. `"kitne pending fees hain"` → `"₹4,500 pending hai 3 members se — Ishaan Bhatt, Dev Malhotra, Zara Ali (₹1,500 each)."`
6. `"is mahine kitna revenue aaya"` → `"Dec 2026 mein ₹9,000 aaya (6 payments). Last month (Nov) ₹9,500 tha."`
7. `"kitne naye members aaye is mahine"` → `"Dec mein 5 naye members aaye, total ₹7,500."`
8. `"aaj kitne reminder bheje"` → `"Aaj 4 reminders due hain — Aarav, Meera, Arjun, Kabir."`
9. `"kaun kaun expire ho raha h next 7 days"` → `"Next 7 days mein 5 — Aarav (23 Dec), Meera (20 Dec, aaj), Arjun (21 Dec), Nisha (24 Dec), Kabir (22 Dec)."`
10. `"kisne sabse zyada fee di"` → `"Ye data mere paas nahi hai — EXPIRE, REVENUE, PENDING, ENROLLED, REMIND try karo."`

---

## Cost, Latency & Multi-Turn v2 Plan
- **Cost:** ~450 input tokens + ~60 output tokens per query on Gemini Flash (< ₹0.01 per query; fits comfortably inside Gemini AI Studio free tier for 1–10 gyms).
- **Latency:** ~1.2–1.8 seconds end-to-end (Sheets read ~400ms + Gemini Flash ~600ms + Twilio/Meta send ~300ms).
- **Multi-Turn v2 Plan:** Store the last 3 owner `(question, answer)` pairs in n8n static data or a `Bot memory` tab keyed by `ownerPhone` with a 15-minute TTL so follow-ups like `"unke phone numbers bhejo"` work seamlessly.
