#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
ENV_ARGS=()
if [ -f "${ROOT_DIR}/.env" ]; then
  ENV_ARGS=(--env-file "${ROOT_DIR}/.env")
fi

docker run -it --rm --name n8n \
  -p 5678:5678 \
  -e TZ=Asia/Kolkata \
  -e N8N_HOST=localhost \
  -e WEBHOOK_URL=http://localhost:5678 \
  -e GENERIC_TIMEZONE=Asia/Kolkata \
  "${ENV_ARGS[@]}" \
  -v n8n_data:/home/node/.n8n \
  docker.n8n.io/n8nio/n8n
