# 08 — Pricing Tiers, Contract Terms & Sales Pitch

Target market: Independent gyms in Bengaluru (200–800 members, ₹1,200–₹2,500 monthly fees).

---

## Pricing Tiers

| Tier | Price | What's Included | Running Cost |
|------|-------|-----------------|--------------|
| **Self-Managed Setup** | **₹10,000 – ₹12,000** (one-time) | Full setup on gym's Google account, Google Form + QR, Google Sheet Brain, n8n workflows, Twilio/Meta Cloud API wiring, training | Gym pays ₹300–500/month directly (WhatsApp + hosting) |
| **Managed (1 Year)** | **₹20,000** (one-time) | Everything in Self-Managed + **12 months WhatsApp & n8n hosting included** + priority support | ₹0 for first 12 months |
| **Optional AMC (Year 2+)** | **₹2,000 / year** | Template updates, n8n maintenance, Google Sheet health checks, support | Renewed yearly |

---

## Contract Lines (Exact Terms)

> **"Lifetime license = current version. ₹20k mein pehle 12 mahine ka running cost included. 12 mahine baad running cost gym ki zimmedari ya ₹2,000/saal AMC."**

- Zero vendor lock-in: Google Form, Google Sheet, and WhatsApp Business number remain 100% owned by the gym.
- No per-member SaaS tax.

---

## 30-Second Pitch (Exact Hinglish Script)

> **"Aapke 200 members mein se har mahine ~30–40 expire hote hain. Front desk bhool jaata hai, 30% renew hi nahi karte. Mera system QR scan → form → WhatsApp pe D-3 aur D-0 pe automatic reminder bhejta hai. Aur aap khud WhatsApp pe 'EXPIRE' likhke pooch sakte ho kitne members expire ho rahe hain. Data aapke Google account mein, WhatsApp aapke number pe. ₹10–12k one-time. Agar 5 extra renewals bache, ₹7,500 mahine ki bachat — setup 1.5 mahine mein recover."**

---

## ROI Calculator Formula

See interactive spreadsheet: [`assets/roi-calculator.xlsx`](../assets/roi-calculator.xlsx)

```text
extra_renewals  = expiring × 15%
monthly_savings = extra_renewals × avg_fee
payback_months  = setup / monthly_savings
```

### Example (200-Member Bengaluru Gym)
- Expiring per month: `35` members
- Extra renewals (`35 × 15%`): `5.25` (≈ 5 renewals)
- Average fee: `₹1,500`
- Monthly savings: `5 × ₹1,500 = ₹7,500 / month` (`₹90,000 / year`)
- Payback (`₹11,000 / ₹7,500`): **`1.47 months`** (~1.5 months)
