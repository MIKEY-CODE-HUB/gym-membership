#!/usr/bin/env bash
set -euo pipefail

if command -v ngrok >/dev/null 2>&1; then
  echo "Starting ngrok on port 5678..."
  echo "Then update Twilio Sandbox incoming webhook to: https://<ngrok-id>.ngrok-free.app/webhook/gym-inbound"
  ngrok http 5678
else
  echo "ngrok not found; falling back to npx localtunnel --port 5678..."
  echo "Then update Twilio Sandbox incoming webhook to: https://<subdomain>.loca.lt/webhook/gym-inbound"
  npx localtunnel --port 5678
fi
