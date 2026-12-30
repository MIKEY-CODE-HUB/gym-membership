#!/usr/bin/env bash
set -euo pipefail

REPO_NAME="${1:-gym-membership}"
VISIBILITY="${2:-public}" # public or private

if ! command -v gh >/dev/null 2>&1; then
  echo "GitHub CLI (gh) is not installed. Run manually:"
  echo "  git remote add origin https://github.com/<USERNAME>/${REPO_NAME}.git"
  echo "  git branch -M main"
  echo "  git push -u origin main"
  echo "  git push origin v1.0.0"
  exit 1
fi

gh repo create "${REPO_NAME}" "--${VISIBILITY}" --source=. --remote=origin --push
git push origin --tags
echo "Repo created and pushed: $(gh repo view --json url -q .url)"
