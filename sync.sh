#!/bin/bash
echo "=== Auto-Sync ke GitHub & Cloudflare Pages ==="
git add .
git commit -m "Sync update kotoba: $(date '+%Y-%m-%d %H:%M:%S')"
git push
echo "✅ Push selesai! Cloudflare Pages sedang auto-deploy pembaruan..."
