# Architecture Diagram — Iron Yard Fitness Renewal Engine

```mermaid
flowchart TD
    QR["Front Desk QR Code"] --> Form["Google Form (Name, Phone, Plan, Start Date, Consent)"]
    Form --> Sheet["Google Sheets (Form responses 1, Members A-T, Plans, Payments, Settings, Reminder log, Dashboard)"]
    Sheet -->|"Daily 09:00 IST"| WFA["Workflow A: Daily Reminder Sender"]
    Sheet -->|"New Row Trigger"| WFB["Workflow B: Form Auto-Reply"]
    Sheet -->|"Friday 18:00 IST"| WFD["Workflow D: Weekly Report"]
    WFA -->|"D-3 / D-0"| WA["WhatsApp Gateway (Twilio / Meta Cloud API)"]
    WFB -->|"Welcome Msg"| WA
    WFD -->|"Weekly Summary"| WA
    WA -->|"Inbound Webhook"| WFC["Workflow C: Inbound Router"]
    WFC -->|"Owner Phone"| WFE["Workflow E: Owner Bot (Facts Builder + Gemini Flash)"]
    WFC -->|"Member Phone"| WFF["Workflow F: Member Bot (STOP / RENEW / FAQ)"]
    WFE -->|"Hinglish Answer"| WA
    WFF -->|"Reply / Opt-out"| WA
    WFE -->|"Log BOT-OWNER"| Sheet
    WFF -->|"Update S (Opt-out) / Log"| Sheet
```
