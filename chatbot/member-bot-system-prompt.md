# Member Bot Specification (`Workflow F`)

Zero-LLM deterministic keyword responder for gym members. Evaluates rules in **strict priority order** so compliance (`STOP`) can never be shadowed by another keyword.

---

## Strict Keyword Priority Order

| Priority | Keywords | Action | Reply |
|----------|----------|--------|-------|
| **1 (First)** | `STOP` | Updates `Members!S` (`Opted Out On` = today IST). Formula `M` becomes `No`, `P` becomes blank. | `"Aapko WhatsApp reminders se opt-out kar diya gaya hai, <Name>. Future mein koi automated reminder nahi aayega. — Iron Yard Fitness"` |
| **2** | `RENEW` | Reads member's `Active Plan` and `Plan Fee` from `Members`. | `"Hi <Name>! Aapka <Plan> plan (₹<Fee>) renew karne ke liye UPI par pay karein ya reception desk par confirm karein..."` |
| **3** | `PRICE`, `FEE`, `PLAN` | Lists all plans from `Plans` tab (`Monthly`, `Quarterly`, `Yearly`). | `"Iron Yard Fitness Plans: Monthly (1 mo): ₹1500 | Quarterly (3 mo): ₹4000 | Yearly (12 mo): ₹14000..."` |
| **4** | `TIMING`, `ADDRESS`, `TRAINER`, `LOCKER` | Looks up exact row in `FAQ` tab. | Exact `FAQ!C` reply text. |
| **5** | `PAUSE`, `CANCEL`, `FREEZE` | Logs request for front desk follow-up. | `"Hi <Name>, aapki freeze/pause request note kar li gayi hai. Hamare front desk team aapse jald contact karenge."` |
| **6 (Default)** | Any other message | Returns help menu. | `"Iron Yard Fitness mein swagat hai! Reply karein: RENEW, PRICE, TIMING, ADDRESS, TRAINER, LOCKER, PAUSE, ya STOP to opt out."` |
