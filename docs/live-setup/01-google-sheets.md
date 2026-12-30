# Step 1 — Live Google Sheet & Google Form Setup

Follow these exact click-by-click steps to take `sheets/gym-membership-template.xlsx` live on Google Drive.

---

## 1. Upload & Convert Template to Google Sheets

1. Open [Google Drive](https://drive.google.com) → **New → File upload** → select [`sheets/gym-membership-template.xlsx`](../../sheets/gym-membership-template.xlsx).
2. Right-click the uploaded `.xlsx` file → **Open with → Google Sheets**.
3. Click **File → Save as Google Sheets** (creates a native Google Sheet so `EDATE`, `VLOOKUP`, and n8n OAuth work reliably; delete the `.xlsx` copy in Drive afterward to avoid confusion).
4. Verify the 8 tab names match **EXACTLY**:
   - `Settings`
   - `Plans`
   - `Form responses 1`
   - `Members`
   - `Payments`
   - `Reminder log`
   - `FAQ`
   - `Dashboard`
5. Check `Settings` tab:
   - `Settings!B4`: Keep `2026-12-20` for demos. **Switch to `=TODAY()` only on real go-live day.**
   - `Settings!B8`: Set gym owner WhatsApp number (demo placeholder: `+91 98765 40000`, or your Twilio Sandbox joined number for testing).

---

## 2. Create & Link Google Form

1. Open [Google Forms](https://forms.google.com) → **Blank form** (see [`sheets/form-fields.md`](../../sheets/form-fields.md)).
2. Add these 5 fields in exact order:
   - **Full Name:** Short answer (required)
   - **WhatsApp Number:** Short answer (required) → `⋮` → Response validation → Regular expression → Matches:
     ```regex
     (^[6-9]\d{9}$|^\+91[6-9]\d{9}$)
     ```
   - **Membership plan:** Dropdown (required): `Monthly`, `Quarterly`, `Yearly` *(first word must match `Plans` tab)*
   - **Membership start date:** Date (required)
   - **WhatsApp Consent:** Checkboxes (required), exact option text:
     ```text
     I agree to receive membership and renewal reminders on WhatsApp. Reply STOP to opt out.
     ```
3. Click **Responses → Link to Sheets → Select existing spreadsheet** → choose your converted Google Sheet.
4. **Important tab-name rule:** Google Forms creates a new `"Form responses 1"` tab (or `"Form responses 2"` if `"Form responses 1"` already exists).
   - **Recommended:** Delete the old demo `Form responses 1` tab **first** (or copy its 20 rows aside), link the Form so the linked tab gets the exact name `Form responses 1`, then paste the 20 demo rows below row 1 — **OR** rename the newly linked tab to `Form responses 1` and verify `Members!A2:T301` formulas still reference `'Form responses 1'!`.
5. **Verify `Members` tab:** Add one test row in `Form responses 1` and confirm `Members` columns `A, B, C, D, E, F, G, H, I, J, M, O, P, T` auto-populate cleanly without `#REF!` or `#N/A`.

---

## 3. Generate Live QR Code & Save Sheet ID

1. In Google Forms, click **Send → Link icon → Shorten URL** (e.g., `https://forms.gle/xxxxx`).
2. Generate the live QR PNG using [qr-code-generator.com](https://www.qr-code-generator.com/) or run:
   ```bash
   npx qrcode -o sheets/qr-code-live.png "<FORM_SHORT_URL>"
   ```
3. Copy the Google Sheet ID from your browser URL:
   `https://docs.google.com/spreadsheets/d/<GOOGLE_SHEETS_ID>/edit`
4. Paste it into `.env` (never commit `.env`):
   ```env
   GOOGLE_SHEETS_ID=<your_sheet_id>
   GOOGLE_SHEETS_API_KEY=<your_api_key_or_use_GOOGLE_ACCESS_TOKEN>
   ```
5. Run verification:
   ```bash
   node scripts/verify-google-sheet.js
   ```
