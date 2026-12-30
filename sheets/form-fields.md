# Google Form Field Specification & QR Setup

Use this specification to build the front-desk intake Google Form linked directly to the `Form responses 1` tab of your Google Sheet.

---

## Form Title & Description
- **Title:** `Iron Yard Fitness — Member Registration & WhatsApp Reminders`
- **Description:** `Fill this 30-second form to activate your membership and receive automated WhatsApp renewal reminders.`

---

## Form Fields (Exact Order)

| # | Field Label | Type | Required | Validation / Options | Maps To (`Form responses 1`) |
|---|-------------|------|----------|----------------------|------------------------------|
| 1 | **Full Name** | Short answer | Yes | Min length 2 characters | Column `B` |
| 2 | **WhatsApp Number** | Short answer | Yes | Regular expression → Matches: `(^[6-9]\d{9}$|^\+91[6-9]\d{9}$)` <br> Error text: `Enter a valid 10-digit Indian mobile number (e.g. 9876543210 or +919876543210)` | Column `C` |
| 3 | **Plan** | Dropdown | Yes | • `Monthly — ₹1,500` <br> • `Quarterly — ₹4,000` <br> • `Yearly — ₹14,000` <br> *(Note: first word MUST match `Plans!A`: `Monthly`, `Quarterly`, `Yearly`)* | Column `D` |
| 4 | **Start Date** | Date | Yes | Default: today's date | Column `E` |
| 5 | **WhatsApp Consent** | Checkboxes | Yes | Single option (exact text): <br> `I agree to receive membership and renewal reminders on WhatsApp. Reply STOP to opt out.` | Column `F` |

> **Important:** Google Forms automatically prepends **Timestamp** as Column `A` (`Form responses 1!A`). Do **not** add a manual timestamp field.

---

## Step-by-Step: Create Form & Link to Sheet

1. Open [Google Forms](https://forms.google.com) → **Blank form**.
2. Add the 5 fields above in exact order.
3. Click the **WhatsApp Number** field → `⋮` menu → **Response validation** → **Regular expression** → **Matches** → paste:
   ```regex
   (^[6-9]\d{9}$|^\+91[6-9]\d{9}$)
   ```
   *(Or if allowing spaces after `+91`, normalize in n8n Set node as shown in Workflow A/B.)*
4. Go to **Responses** tab → click **Link to Sheets** → **Select existing spreadsheet** → choose your `Iron Yard Fitness` Google Sheet.
5. Google Forms creates/binds `Form responses 1`. Confirm columns `A–F` align with `Members` formulas (`=INT('Form responses 1'!A2)`, etc.).
6. Turn on **Settings → Responses → Collect email addresses: Do not collect** (keeps check-in under 30 seconds).

---

## QR Code Generation (Front Desk Standee)

1. Click **Send** in Google Forms → copy the shortened form URL (e.g. `https://forms.gle/your-form-id`).
2. **Option A (Web):** Paste the link into [qr-code-generator.com](https://www.qr-code-generator.com/), download high-res PNG, and replace [`qr-code-placeholder.png`](./qr-code-placeholder.png).
3. **Option B (CLI with `qrencode`):**
   ```bash
   brew install qrencode
   qrencode -s 10 -o sheets/qr-code.png "https://forms.gle/your-form-id"
   ```
4. Print the QR code on an A5 acrylic standee at the reception desk with the label: **"Scan to Register / Renew in 30 Seconds"**.
