# 09 — 7-Minute Live Demo Script ("Iron Yard Fitness")

**Pre-demo check:** Confirm `Settings!B4 = 2026-12-20`, Twilio Sandbox joined on both demo phones (Member + Owner), and n8n Workflows A–F active.

---

## 13-Step Walkthrough (7 Minutes)

1. **QR Code Standee (0:00–0:30):** Show the printed QR standee at reception (`sheets/qr-code-placeholder.png`). Scan with phone camera.
2. **Google Form Intake (0:30–1:15):** Submit a dummy walk-in (`Name`, `Phone`, `Monthly`, `Start Date`, `Consent checkbox`). Show regex validation blocking bad numbers.
3. **Instant WhatsApp Auto-Reply (1:15–1:45):** Show the member's phone receiving Workflow B's welcome message within seconds.
4. **Google Sheet Brain (`Members` Tab) (1:45–2:30):** Open `Members` tab (`A–T`). Point out auto-generated `IY-xxx`, `Expiry Date`, `Days Left`, `Status`, and `Enrollment Status`.
5. **Filter Column `P` (`Reminder Due`) (2:30–3:00):** Filter `Members!P` for `D-*`. Show the exact **4 reminders due today**: `IY-001` (`D-3`), `IY-008` (`D-0`), `IY-009` (`D-3`), `IY-020` (`D-3`).
6. **Trigger n8n Workflow A (3:00–3:45):** Click **Test Workflow** on Workflow A. Watch WhatsApp reminders arrive on the demo phone (`D-3` and `D-0` templates).
7. **Check `Reminder log` & Idempotency (3:45–4:15):** Show `Reminder log` appended (`Execution Key`) and `Members!N` updated (`D-3@2026-12-23 sent 2026-12-20`) — notice column `P` clears immediately so re-running sends zero duplicates.
8. **Dashboard KPIs (4:15–4:45):** Switch to `Dashboard` tab. Highlight `Total 20`, `Currently Enrolled 14`, `Pending Fees ₹4,500`, `December Collected ₹9,000`.
9. **Filter Column `T` (`Enrollment Status`) (4:45–5:10):** Filter `T` by `"Not enrolled"` to show front desk exactly who needs a call (`3 expired`, `1 payment pending`, `1 opted out`, `1 data missing`).
10. **Owner Bot Demo (5:10–5:55):** From Owner's WhatsApp, send `"kitne logo ka khatam hone wala h"` and `"kitne pending fees hain"`. Show instant Hinglish answers with exact counts and names.
11. **Member Bot Demo (5:55–6:20):** From Member's phone, send `PRICE`, `TIMING`, and `STOP`. Show `Members!S` updating and `M` flipping to `No`.
12. **Live Renewal Override (6:20–6:40):** Fill `Q` (`Monthly`) and `R` (`2026-12-20`) on an expiring row, add a `Payments` row (`Renewal`), and watch expiry shift +1 month.
13. **ROI & Close (6:40–7:00):** Open `assets/roi-calculator.xlsx`, plug in their member count, deliver the 30-second pitch, and close on Self-Managed (₹10–12k) or Managed (₹20k).
