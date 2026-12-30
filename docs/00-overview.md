# 00 — Project Overview

## Problem
Independent gyms in Bengaluru (200–800 active members) lose **15–30% of recurring renewals** every month because:
- Front-desk staff track expiry dates in paper registers or unautomated spreadsheets.
- Members forget their expiry date and drift away without a timely WhatsApp nudge.
- Gym owners have zero instant visibility into pending fees, upcoming expiries, or monthly collections without calling staff or opening laptops.

## Solution
A **WhatsApp-first membership renewal engine** built on zero-lock-in tools the gym already trusts:
- **QR Code + Google Form:** Walk-ins and renewals take 30 seconds at the front desk.
- **Google Sheet Brain:** Computes expiry dates (`EDATE`), days left, reminder flags (`D-3`, `D-0`), enrollment eligibility, and a live Dashboard — deterministic and auditable.
- **n8n Automation Engine:** Runs daily cron reminders at 09:00 `Asia/Kolkata`, sends instant form auto-replies, routes inbound WhatsApp messages, and sends Friday weekly summaries.
- **Hinglish Owner Chatbot (Gemini Flash + Keyword Fallback):** Owner texts natural Hinglish questions (`"kitne logo ka khatam hone wala h"`) on WhatsApp and gets exact numbers from the Sheet in <2 seconds.
- **Member Self-Service Bot:** Handles `STOP` opt-outs, `RENEW`, pricing, timings, and pause requests automatically.

## Stack
| Layer | Tool | Why |
|-------|------|-----|
| Intake | Google Form + QR Code | Zero app install; works on any phone |
| Database & Logic | Google Sheets | Owner owns data; familiar tabular view |
| Orchestration | n8n (self-hosted or Cloud) | Visual workflows, webhooks, cron, retries |
| Messaging | WhatsApp (Twilio Sandbox → Meta Cloud API) | 98% open rate in India |
| Owner AI | Google Gemini Flash (`gemini-2.5-flash` / `gemini-2.0-flash`) | Fast, low-cost Hinglish Q&A grounded in JSON facts |

## Demo Profile
- **Gym:** Iron Yard Fitness, Indiranagar, Bengaluru
- **Fixed Demo Date:** `2026-12-20` (stored in `Settings!B4`, never `TODAY()`, so demos are 100% deterministic)
- **Plans:** Monthly (₹1,500), Quarterly (₹4,000), Yearly (₹14,000)

## Business Model
| Tier | Price | What's Included |
|------|-------|-----------------|
| **Self-Managed Setup** | ₹10,000 – ₹12,000 (one-time) | Lifetime license to current version, setup on gym's Google + WhatsApp; gym pays running cost (₹300–500/mo) |
| **Managed (1 Year)** | ₹20,000 (one-time) | Full setup + 12 months WhatsApp & n8n hosting included |
| **Optional AMC (Year 2+)** | ₹2,000 / year | Maintenance, template updates, and support |
