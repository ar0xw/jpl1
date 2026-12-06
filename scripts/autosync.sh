#!/usr/bin/env bash
# Auto-sync jpl1: commit + push setiap ada perubahan, supaya
# https://ar0xw.github.io/jpl1 selalu ikut ter-update (GitHub Pages build otomatis).
# Catatan: situs Cloudflare Workers (jpl1.aridlwan1.workers.dev) tidak ikut
# ter-deploy oleh push ini; worker perlu `wrangler deploy` terpisah.
#
# Dijalankan oleh systemd user service: jpl1-autosync.service
# Log: ~/.local/state/jpl1-autosync.log

set -uo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BRANCH="main"
POLL=5          # detik antar cek
DEBOUNCE=20     # tunggu sekian detik tanpa perubahan sebelum commit
LOG="${XDG_STATE_HOME:-$HOME/.local/state}/jpl1-autosync.log"
MAX_LOG=$((1024 * 1024))

mkdir -p "$(dirname "$LOG")"
log() { printf '%s %s\n' "$(date '+%F %T')" "$*" >>"$LOG"; }

rotate_log() {
  [ -f "$LOG" ] || return 0
  [ "$(stat -c%s "$LOG" 2>/dev/null || echo 0)" -gt "$MAX_LOG" ] || return 0
  tail -c 200000 "$LOG" >"$LOG.tmp" && mv "$LOG.tmp" "$LOG"
}

cd "$REPO" || { log "FATAL: repo $REPO tidak ditemukan"; exit 1; }

# Cegah dua instance berjalan bersamaan.
exec 9>"$REPO/.git/autosync.lock"
flock -n 9 || { log "instance lain sudah jalan, keluar"; exit 0; }

git_busy() {
  [ -f .git/index.lock ] || [ -d .git/rebase-merge ] || \
  [ -d .git/rebase-apply ] || [ -f .git/MERGE_HEAD ]
}

push_with_retry() {
  local i
  for i in 1 2 3; do
    if git push -q origin "$BRANCH" 2>>"$LOG"; then
      log "pushed $(git rev-parse --short HEAD) -> origin/$BRANCH"
      return 0
    fi
    sleep 10
  done
  log "push gagal 3x, akan dicoba lagi otomatis"
  return 1
}

commit_and_push() {
  git add -A >/dev/null 2>&1 || { log "git add gagal"; return 1; }
  if git diff --cached --quiet; then return 0; fi
  if ! git commit -q -m "Auto-sync: $(date '+%Y-%m-%d %H:%M:%S')" >>"$LOG" 2>&1; then
    log "commit gagal"
    return 1
  fi
  log "commit $(git rev-parse --short HEAD): $(git show -s --format=%s HEAD)"
  push_with_retry
}

log "start (poll ${POLL}s, debounce ${DEBOUNCE}s, branch $BRANCH)"
last_sig=""
last_change=0

while :; do
  rotate_log

  if git_busy; then
    sleep "$POLL"
    continue
  fi

  sig="$(git status --porcelain=v1 2>/dev/null)"
  now="$(date +%s)"

  if [ -n "$sig" ]; then
    if [ "$sig" != "$last_sig" ]; then
      last_sig="$sig"
      last_change="$now"
    elif [ $((now - last_change)) -ge "$DEBOUNCE" ]; then
      commit_and_push
      last_sig=""
      last_change=0
    fi
  else
    last_sig=""
    last_change=0
    # Commit yang belum ter-push (mis. dibuat manual) tetap dikirim.
    if [ -n "$(git log "origin/$BRANCH..HEAD" --oneline 2>/dev/null)" ]; then
      push_with_retry
    fi
  fi

  sleep "$POLL"
done
