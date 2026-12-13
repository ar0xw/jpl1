#!/usr/bin/env bash
# Repo safety checks: no tracked secrets, keys, env files or local agent tooling.
# Runs locally and in .github/workflows/security.yml. Never prints secret values.
set -euo pipefail

fail=0

bad_files="$(git ls-files | grep -Ei '(^|/)(\.env($|\.)|[^/]+\.(pem|key|p12|pfx)|id_rsa|id_ed25519|\.npmrc|\.netrc|credentials)$' || true)"
if [ -n "$bad_files" ]; then
  echo "::error::Sensitive file tracked in git:"
  printf '%s\n' "$bad_files"
  fail=1
fi

dev_dirs="$(git ls-files | grep -E '^(\.gemini|\.opencode|\.claude|\.agents)/' || true)"
if [ -n "$dev_dirs" ]; then
  echo "::error::Local agent tooling is tracked in git:"
  printf '%s\n' "$dev_dirs" | cut -d/ -f1 | sort -u
  fail=1
fi

patterns='AIza[0-9A-Za-z_-]{30,}|ya29\.[0-9A-Za-z_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|xox[baprs]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|-----BEGIN ([A-Z]+ )?PRIVATE KEY-----|client_secret[[:space:]]*[:=]|SESSION_SECRET[[:space:]]*[:=][[:space:]]*['"'"'"][^'"'"'"]{8,}|(postgres|mysql|mongodb|redis)://[^[:space:]"'"'"']+:[^[:space:]"'"'"']+@'

hits="$(git grep -nIE "$patterns" -- . \
  ':(exclude)data/tailwind-cdn.js' \
  ':(exclude)assets/**' \
  ':(exclude)downloads/**' \
  ':(exclude)*.pdf' 2>/dev/null || true)"

if [ -n "$hits" ]; then
  echo "::error::Possible secret found (file:line):"
  printf '%s\n' "$hits" | awk -F: '{print $1":"$2}' | sort -u
  fail=1
fi

for rule in '.env' '*.pem' '*.key'; do
  if ! grep -qF "$rule" .gitignore; then
    echo "::error::.gitignore is missing: $rule"
    fail=1
  fi
done

if [ "$fail" -ne 0 ]; then
  echo "Security scan failed."
  exit 1
fi
echo "Security scan passed: no tracked secrets, keys, env files or local agent tooling."
