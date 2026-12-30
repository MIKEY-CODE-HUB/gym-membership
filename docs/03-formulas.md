# 03 — Sheet Formulas Reference

Every formula in `Members` (`A–T`) and `Dashboard` is explained below. All row-level formulas assume row `2` (copied down to row `301` in production).

---

## `Members` Tab Formulas (`A–T`)

### `A` — Member ID
```excel
="IY-"&TEXT(ROW()-1,"000")
```
Generates deterministic zero-padded IDs (`IY-001`, `IY-002`, ...) from the sheet row number.

### `B` — Join Date
```excel
=INT('Form responses 1'!A2)
```
Strips the time-of-day fraction from the Google Form timestamp so `B` holds a clean calendar date.

### `C` — Full Name & `D` — WhatsApp Number
```excel
='Form responses 1'!B2
='Form responses 1'!C2
```
Direct mirrors from `Form responses 1` so front-desk staff never edit raw form responses.

### `E` — Active Plan
```excel
=IF(Q2<>"",Q2,TRIM(LEFT('Form responses 1'!D2,FIND(" ",'Form responses 1'!D2&" ")-1)))
```
Uses `Renewal Plan Override` (`Q2`) if set; otherwise extracts the first word from the Form plan dropdown (so `"Monthly — ₹1,500"` or `"Monthly"` both resolve cleanly to `"Monthly"`).

### `F` — Effective Start Date
```excel
=IF(R2<>"",R2,IF('Form responses 1'!E2="","",'Form responses 1'!E2))
```
Uses `Renewal Start Override` (`R2`) when a member renews; otherwise uses the original Form start date (`E2`), staying blank if missing.

### `G` — Expiry Date
```excel
=IF(OR(F2="",E2=""),"",EDATE(F2,VLOOKUP(E2,Plans!$A$2:$C$20,2,FALSE))-1)
```
Looks up the plan duration in months from `Plans`, adds that many months with `EDATE`, and subtracts `1` day (inclusive billing cycle: `2026-11-24` + 1 month - 1 day = `2026-12-23`).

### `H` — Days Left
```excel
=IF(G2="","",G2-Settings!$B$4)
```
Computes remaining days relative to `Settings!$B$4` (`2026-12-20` in demo; `=TODAY()` in production). Negative means expired.

### `I` — Membership Status
```excel
=IF(H2="","Check data",IF(H2<0,"Expired",IF(H2<=Settings!$B$6,"Expiring","Active")))
```
- Blank `Days Left` → `"Check data"`
- `< 0` → `"Expired"`
- `0..Settings!$B$6` (`<= 7`) → `"Expiring"`
- `> 7` → `"Active"`

### `J` — Plan Fee (INR)
```excel
=IFERROR(VLOOKUP(E2,Plans!$A$2:$C$20,3,FALSE),"")
```
Fetches the INR plan price from `Plans`.

### `M` — WhatsApp Consent
```excel
=IF(S2<>"","No",IF('Form responses 1'!F2<>"","Yes","No"))
```
If `Opted Out On` (`S2`) is filled (via `STOP`), consent immediately becomes `"No"`. Otherwise checks whether the Form consent cell is non-empty.

### `O` — Fee Status
```excel
=IF(K2="Pending","Pending",IF(H2="","Pending",IF(H2<0,"Overdue",IF(H2<=Settings!$B$6,"Renewal due","Paid"))))
```
Marks `"Pending"` if manual payment status is Pending or start date is missing; `"Overdue"` if expired; `"Renewal due"` inside the 7-day expiring window; otherwise `"Paid"`.

### `P` — Reminder Due (Idempotent Trigger)
```excel
=IF(OR(H2="",M2<>"Yes",O2="Paid"),"",IF(H2=0,IF(ISNUMBER(SEARCH("D-0@"&TEXT(G2,"yyyy-mm-dd"),N2)),"","D-0"),IF(AND(H2>=1,H2<=Settings!$B$5),IF(ISNUMBER(SEARCH("D-3@"&TEXT(G2,"yyyy-mm-dd"),N2)),"","D-3"),"")))
```
- Skips rows with missing dates, no consent (`M2 <> "Yes"`), or `"Paid"` fee status.
- When `Days Left = 0`, returns `"D-0"` **unless** `D-0@YYYY-MM-DD` already appears in `Reminder History` (`N2`).
- When `1 <= Days Left <= Settings!$B$5` (`3`), returns `"D-3"` **unless** `D-3@YYYY-MM-DD` already appears in `N2`.
- Because the tag includes the expiry date (`@YYYY-MM-DD`), renewing a member shifts `Expiry Date` (`G2`) and automatically enables reminders for the new cycle!

### `T` — Enrollment Status
```excel
=IF(A2="","",IF(I2="Check data","Not enrolled — data missing",IF(I2="Expired","Not enrolled — expired",IF(M2="No","Not enrolled — opted out",IF(K2="Pending","Not enrolled — payment pending",IF(O2="Overdue","Not enrolled — payment overdue","Enrolled"))))))
```
Single-column operational status used by the front desk filter and Dashboard (`Enrolled` vs exact `Not enrolled — <reason>`).

---

## `Dashboard` Tab Formulas
- **Currently enrolled:** `=COUNTIF(Members!T:T,"Enrolled")`
- **Not enrolled total:** `=COUNTIF(Members!T:T,"Not enrolled*")`
- **Reminders due today:** `=COUNTIF(Members!P:P,"D-*")`
- **Pending fees (INR):** `=SUMIF(Members!K:K,"Pending",Members!J:J)`
- **December 2026 collected (INR):** `=SUMIFS(Payments!D:D,Payments!A:A,">="&DATE(2026,12,1),Payments!A:A,"<"&DATE(2027,1,1))`
