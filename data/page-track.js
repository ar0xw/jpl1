// Hitung kunjungan halaman (page views) lalu kirim ke Worker /api/track.
// Dipakai untuk laporan "halaman mana yang paling sering dipakai".
(() => {
  'use strict';

  // Kunci halaman = sama dengan PAGE_KEY di site-runtime.js
  let path = location.pathname || '/';
  path = path.replace(/^\/jpl1(?=\/|$)/i, '');
  path = path.replace(/\.html?$/i, '').replace(/\/+$/g, '');
  const page = (!path || path === '/')
    ? 'index'
    : (path.replace(/^\/+/, '').toLowerCase() || 'index');

  const IS_GITHUB = location.hostname.endsWith('github.io');
  const IS_LOCAL = location.hostname === 'localhost'
    || location.hostname === '127.0.0.1'
    || location.hostname === '[::1]';
  const USE_REMOTE = IS_GITHUB
    || location.protocol === 'file:'
    || (IS_LOCAL && location.port !== '8787');
  const base = (window.NihongoAuth && window.NihongoAuth.apiBase)
    || (USE_REMOTE ? 'https://jpl1.aridlwan1.workers.dev' : '');

  try {
    fetch(base + '/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page }),
      keepalive: true,
      credentials: 'omit',
    }).catch(() => {});
  } catch {}
})();
