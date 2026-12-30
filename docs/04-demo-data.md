# 04 — Demo Data Specification ("Iron Yard Fitness")

- **Gym:** Iron Yard Fitness, Indiranagar, Bengaluru
- **Fixed Demo Date (`Settings!B4`):** `2026-12-20`
- **Consent Text:** `"I agree to receive membership and renewal reminders on WhatsApp. Reply STOP to opt out."`

---

## 1. Form Responses (`Form responses 1`, 20 rows)

| Row | ID | Timestamp | Full Name | WhatsApp Number | Plan | Start Date | Consent |
|-----|----|-----------|-----------|-----------------|------|------------|---------|
| 2 | IY-001 | `2026-11-24 09:00` | Aarav Sharma | `+91 98765 43201` | Monthly | `2026-11-24` | consent |
| 3 | IY-002 | `2026-12-20 10:15` | Priya Nair | `+91 98765 43202` | Monthly | `2026-12-20` | consent |
| 4 | IY-003 | `2026-10-21 11:30` | Rohan Mehta | `+91 98765 43203` | Quarterly | `2026-10-21` | consent |
| 5 | IY-004 | `2026-11-01 08:45` | Sneha Reddy | `+91 98765 43204` | Monthly | `2026-11-01` | consent |
| 6 | IY-005 | `2026-02-15 07:00` | Vikram Singh | `+91 98765 43205` | Yearly | `2026-02-15` | consent |
| 7 | IY-006 | `2026-12-01 12:00` | Ananya Iyer | `+91 98765 43206` | Monthly | `2026-12-01` | consent |
| 8 | IY-007 | `2026-09-15 18:20` | Karthik Rao | `+91 98765 43207` | Quarterly | `2026-09-15` | consent |
| 9 | IY-008 | `2026-11-21 09:30` | Meera Joshi | `+91 98765 43208` | Monthly | `2026-11-21` | consent |
| 10 | IY-009 | `2026-11-22 16:45` | Arjun Desai | `+91 98765 43209` | Monthly | `2026-11-22` | consent |
| 11 | IY-010 | `2026-11-10 10:00` | Divya Patel | `+91 98765 43210` | Quarterly | `2026-11-10` | consent |
| 12 | IY-011 | `2026-12-15 14:30` | Sahil Khan | `+91 98765 43211` | Monthly | `2026-12-15` | consent |
| 13 | IY-012 | `2025-12-25 09:00` | Nisha Gupta | `+91 98765 43212` | Yearly | `2025-12-25` | consent |
| 14 | IY-013 | `2026-11-19 19:00` | Rahul Verma | `+91 98765 43213` | Monthly | `2026-11-19` | consent |
| 15 | IY-014 | `2026-12-05 11:00` | Kavya Menon | `+91 98765 43214` | Monthly | `2026-12-05` | consent |
| 16 | IY-015 | `2026-11-30 10:30` | Aditya Kulkarni | `+91 98765 43215` | Quarterly | `2026-11-30` | consent |
| 17 | IY-016 | `2026-12-10 13:00` | Ishaan Bhatt | `+91 98765 43216` | Monthly | `2026-12-10` | consent |
| 18 | IY-017 | `2026-12-18 09:00` | Tara Shah | `+91 98765 43217` | Monthly | `2026-12-18` | consent |
| 19 | IY-018 | `2026-12-19 15:00` | Dev Malhotra | `+91 98765 43218` | Monthly | *(blank)* | consent |
| 20 | IY-019 | `2026-11-20 10:00` | Zara Ali | `+91 98765 43219` | Monthly | `2026-11-20` | consent |
| 21 | IY-020 | `2026-11-23 11:00` | Kabir Kapoor | `+91 98765 43220` | Monthly | `2026-11-23` | consent |

---

## 2. `Members` Manual Cells (`K, L, N, Q, R, S`)

| ID | K (Payment) | L (Txn Ref) | N (Reminder History) | Q (Plan Override) | R (Start Override) | S (Opted Out On) |
|----|-------------|-------------|----------------------|-------------------|--------------------|------------------|
| IY-001 | Paid | `UPI-DEMO-1001` | *(blank)* | | | |
| IY-002 | Paid | `UPI-DEMO-1002` | *(blank)* | | | |
| IY-003 | Paid | `UPI-DEMO-1003` | *(blank)* | | | |
| IY-004 | Paid | `UPI-DEMO-1004` | *(blank)* | | | |
| IY-005 | Paid | `UPI-DEMO-1005` | *(blank)* | | | |
| IY-006 | Paid | `UPI-DEMO-1006` | *(blank)* | | | |
| IY-007 | Paid | `UPI-DEMO-1007` | `D-3@2026-12-14 sent 2026-12-11; D-0@2026-12-14 sent 2026-12-14` | | | |
| IY-008 | Paid | `UPI-DEMO-1008` | *(blank)* | | | |
| IY-009 | Paid | `UPI-DEMO-1009` | *(blank)* | | | |
| IY-010 | Paid | `UPI-DEMO-1010` | *(blank)* | | | |
| IY-011 | Paid | `UPI-DEMO-1011` | *(blank)* | | | |
| IY-012 | Paid | `UPI-DEMO-1012` | *(blank)* | | | |
| IY-013 | Paid | `UPI-DEMO-1013` | *(blank)* | `Monthly` | `2026-12-19` | |
| IY-014 | Paid | `UPI-DEMO-1014` | *(blank)* | | | |
| IY-015 | Paid | `UPI-DEMO-1015` | *(blank)* | | | |
| IY-016 | Pending | *(blank)* | *(blank)* | | | |
| IY-017 | Paid | `UPI-DEMO-1017` | *(blank)* | | | `2026-12-19` |
| IY-018 | Pending | *(blank)* | *(blank)* | | | |
| IY-019 | Pending | *(blank)* | `D-3@2026-12-19 sent 2026-12-16; D-0@2026-12-19 sent 2026-12-19` | | | |
| IY-020 | Paid | `UPI-DEMO-1020` | *(blank)* | | | |

---

## 3. `Payments` (9 rows)

| Date | Member ID | Name | Amount | Txn Ref | Plan | Note |
|------|-----------|------|--------|---------|------|------|
| `2026-11-10` | IY-010 | Divya Patel | `4000` | `UPI-DEMO-1010` | Quarterly | New |
| `2026-11-24` | IY-001 | Aarav Sharma | `1500` | `UPI-DEMO-1001` | Monthly | New |
| `2026-11-30` | IY-015 | Aditya Kulkarni | `4000` | `UPI-DEMO-1015` | Quarterly | New |
| `2026-12-01` | IY-006 | Ananya Iyer | `1500` | `UPI-DEMO-1006` | Monthly | New |
| `2026-12-05` | IY-014 | Kavya Menon | `1500` | `UPI-DEMO-1014` | Monthly | New |
| `2026-12-15` | IY-011 | Sahil Khan | `1500` | `UPI-DEMO-1011` | Monthly | New |
| `2026-12-18` | IY-017 | Tara Shah | `1500` | `UPI-DEMO-1017` | Monthly | New |
| `2026-12-19` | IY-013 | Rahul Verma | `1500` | `UPI-DEMO-1013` | Monthly | Renewal |
| `2026-12-20` | IY-002 | Priya Nair | `1500` | `UPI-DEMO-1002` | Monthly | New |

---

## 4. `Reminder log` (4 prior rows)

| Timestamp | Member ID | Name | Phone | Type | Channel | Status | Execution Key |
|-----------|-----------|------|-------|------|---------|--------|---------------|
| `2026-12-11 09:00` | IY-007 | Karthik Rao | `+91 98765 43207` | `D-3` | Reminder | Sent | `exec-001` |
| `2026-12-14 09:00` | IY-007 | Karthik Rao | `+91 98765 43207` | `D-0` | Reminder | Sent | `exec-002` |
| `2026-12-16 09:00` | IY-019 | Zara Ali | `+91 98765 43219` | `D-3` | Reminder | Sent | `exec-003` |
| `2026-12-19 09:00` | IY-019 | Zara Ali | `+91 98765 43219` | `D-0` | Reminder | Sent | `exec-004` |

---

## 5. Expected Demo Output (on `2026-12-20`)

```
Total 20 | Active 16 | Expiring <=7 days 5 | Expired 3 | Check data 1
Reminders due today: 4 (IY-001 D-3, IY-008 D-0, IY-009 D-3, IY-020 D-3)
Pending fees: ₹4,500 (IY-016, IY-018, IY-019)
December collected: ₹9,000
Currently enrolled (T): 14
Not enrolled (T): 6 → expired 3, payment pending 1, opted out 1, data missing 1
```

### Computed Member Breakdown

| ID | Name | Expiry | Days Left | Status (`I`) | Fee (`O`) | Reminder (`P`) | Enrollment (`T`) |
|----|------|--------|-----------|--------------|-----------|----------------|------------------|
| IY-001 | Aarav Sharma | `2026-12-23` | `3` | Expiring | Renewal due | `D-3` | Enrolled |
| IY-002 | Priya Nair | `2027-01-19` | `30` | Active | Paid | | Enrolled |
| IY-003 | Rohan Mehta | `2027-01-20` | `31` | Active | Paid | | Enrolled |
| IY-004 | Sneha Reddy | `2026-11-30` | `-20` | Expired | Overdue | | Not enrolled — expired |
| IY-005 | Vikram Singh | `2027-02-14` | `56` | Active | Paid | | Enrolled |
| IY-006 | Ananya Iyer | `2026-12-31` | `11` | Active | Paid | | Enrolled |
| IY-007 | Karthik Rao | `2026-12-14` | `-6` | Expired | Overdue | | Not enrolled — expired |
| IY-008 | Meera Joshi | `2026-12-20` | `0` | Expiring | Renewal due | `D-0` | Enrolled |
| IY-009 | Arjun Desai | `2026-12-21` | `1` | Expiring | Renewal due | `D-3` | Enrolled |
| IY-010 | Divya Patel | `2027-02-09` | `51` | Active | Paid | | Enrolled |
| IY-011 | Sahil Khan | `2027-01-14` | `25` | Active | Paid | | Enrolled |
| IY-012 | Nisha Gupta | `2026-12-24` | `4` | Expiring | Renewal due | | Enrolled |
| IY-013 | Rahul Verma | `2027-01-18` | `29` | Active | Paid | | Enrolled |
| IY-014 | Kavya Menon | `2027-01-04` | `15` | Active | Paid | | Enrolled |
| IY-015 | Aditya Kulkarni | `2027-02-27` | `69` | Active | Paid | | Enrolled |
| IY-016 | Ishaan Bhatt | `2027-01-09` | `20` | Active | Pending | | Not enrolled — payment pending |
| IY-017 | Tara Shah | `2027-01-17` | `28` | Active | Paid | | Not enrolled — opted out |
| IY-018 | Dev Malhotra | *(blank)* | *(blank)* | Check data | Pending | | Not enrolled — data missing |
| IY-019 | Zara Ali | `2026-12-19` | `-1` | Expired | Pending | | Not enrolled — expired |
| IY-020 | Kabir Kapoor | `2026-12-22` | `2` | Expiring | Renewal due | `D-3` | Enrolled |
