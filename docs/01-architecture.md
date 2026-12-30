# 01 — System Architecture

## End-to-End Flow

```
+-----------------------+       +-----------------------------------+
|  Front Desk QR / Link | ----> |  Google Form (Name, Phone, Plan,  |
|  (Walk-in / Renewal)  |       |  Start Date, WhatsApp Consent)    |
+-----------------------+       +-----------------------------------+
                                                  |
                                                  v
+-------------------------------------------------------------------+
|                     Google Sheets ("Database")                    |
|  - Form responses 1   - Members (A-T formulas)  - Settings (B4)   |
|  - Plans              - Payments                - Reminder log    |
|  - FAQ                - Dashboard (KPIs)                          |
+-------------------------------------------------------------------+
       ^                         |                        ^
       | (reads / updates)       | (Workflow B trigger)   | (logs)
       |                         v                        |
+-------------------------------------------------------------------+
|                   n8n Orchestration (Asia/Kolkata)                |
|                                                                   |
|  [A] Daily 09:00 Cron  ---> Filter P="D-*" ---> Send D-3 / D-0    |
|  [B] New Form Row      ---> Instant Welcome WhatsApp Auto-Reply   |
|  [C] Inbound Webhook   ---> Normalize Phone ---> Is Owner?        |
|                                 |                    |            |
|                          (Yes)  v             (No)   v            |
|                     [E] Owner Bot           [F] Member Bot        |
|                     (Facts + Gemini)        (STOP/RENEW/FAQ)      |
|  [D] Friday 18:00 Cron ---> Weekly Summary to Owner               |
+-------------------------------------------------------------------+
       |                                                  ^
       v (outbound messages)                              | (inbound)
+-------------------------------------------------------------------+
|           WhatsApp Gateway (Twilio Sandbox / Meta Cloud API)      |
+-------------------------------------------------------------------+
       |                                                  |
       v                                                  v
+----------------------+                        +-------------------+
|    Gym Members       |                        |    Gym Owner      |
|  (D-3/D-0/FAQ/STOP)  |                        |  (Hinglish Q&A)   |
+----------------------+                        +-------------------+
```

## Key Architectural Guarantees
1. **Deterministic Demo & Timezone Lock:** All date math anchors to `Settings!B4` (`2026-12-20` in demo) and `Asia/Kolkata` in n8n.
2. **Idempotency:** Every reminder builds key `memberId|type|expiryDate` and checks `Members!N` before sending, preventing duplicate messages on retries.
3. **Zero-Hallucination Owner Bot:** `facts-builder.js` computes every metric in JavaScript from Google Sheets; Gemini Flash only formats those exact numbers into crisp Hinglish.
4. **Strict STOP Compliance:** Opt-outs set `Members!S` (Opted Out On), flipping `Members!M` (Consent) to `No` and `Members!P` (Reminder Due) to blank immediately.
