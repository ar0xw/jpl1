/* Menyimpan suntingan data kartu kana per karakter ke D1 lewat /api/content.
   Halaman data: `kana-cards`, satu entri per kartu dengan kunci `<sistem>:<karakter asli>`. */
(() => {
  'use strict';

  const PAGE = 'kana-cards';
  const CACHE_KEY = 'nihongo_kana_cards_v1';
  const TOKEN_KEY = 'nihongo_session_token_v1';
  const REMOTE_API_BASE = 'https://jpl1.aridlwan1.workers.dev';

  const IS_GITHUB_PAGES = location.hostname.endsWith('github.io');
  const IS_LOCAL_DEV =
    location.hostname === 'localhost' ||
    location.hostname === '127.0.0.1' ||
    location.hostname === '[::1]';
  const IS_WRANGLER_DEV = IS_LOCAL_DEV && location.port === '8787';
  const USE_REMOTE_API =
    IS_GITHUB_PAGES || location.protocol === 'file:' || (IS_LOCAL_DEV && !IS_WRANGLER_DEV);
  const API_BASE = (window.NihongoAuth && window.NihongoAuth.apiBase) || (USE_REMOTE_API ? REMOTE_API_BASE : '');

  function readCache() {
    try {
      const raw = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (e) {
      return {};
    }
  }

  function writeCache(next) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(next));
    } catch (e) {}
  }

  // Overrides dari server berbentuk { key: { kind, value } }; value = JSON kartu.
  function parseOverrides(overrides) {
    const out = {};
    Object.keys(overrides || {}).forEach((key) => {
      const entry = overrides[key];
      if (!entry || entry.kind !== 'text' || typeof entry.value !== 'string') return;
      try {
        const data = JSON.parse(entry.value);
        if (data && typeof data === 'object') out[key] = data;
      } catch (e) {}
    });
    return out;
  }

  async function load() {
    const cached = readCache();
    try {
      const res = await fetch(`${API_BASE}/api/content?page=${PAGE}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        const remote = parseOverrides(data && data.overrides);
        if (Object.keys(remote).length) {
          writeCache(remote);
          return remote;
        }
      }
    } catch (e) {}
    return cached;
  }

  function authToken() {
    try {
      return localStorage.getItem(TOKEN_KEY) || '';
    } catch (e) {
      return '';
    }
  }

  async function post(payload) {
    const token = authToken();
    if (!token) throw new Error('Sesi login habis. Login ulang lewat Panel admin.');
    const res = await fetch(`${API_BASE}/api/content?page=${PAGE}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || `Gagal menyimpan (HTTP ${res.status})`);
    }
    return true;
  }

  async function save(entries) {
    const keys = Object.keys(entries || {});
    if (!keys.length) return true;
    const overrides = {};
    keys.forEach((key) => {
      overrides[key] = { kind: 'text', value: JSON.stringify(entries[key]) };
    });
    await post({ overrides });
    const cache = readCache();
    keys.forEach((key) => {
      cache[key] = entries[key];
    });
    writeCache(cache);
    return true;
  }

  async function remove(key) {
    await post({ delete: [key] });
    const cache = readCache();
    delete cache[key];
    writeCache(cache);
    return true;
  }

  window.KanaCards = { load, save, remove, readCache, PAGE };
})();