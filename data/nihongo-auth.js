// Client login Google + sync progres untuk jpl1.
// API berjalan di Worker (same-origin); dari GitHub Pages memakai URL absolut.
(() => {
  const IS_GITHUB_PAGES = location.hostname.endsWith('github.io');
  const REMOTE_API_BASE = 'https://jpl1.aridlwan1.workers.dev';
  // Worker melayani /api pada domainnya sendiri (workers.dev / jpl1.my.id),
  // termasuk `wrangler dev` di localhost:8787. Static server lokal
  // (python -m http.server, Live Server, file://) tidak punya /api, jadi
  // memakai Worker produksi.
  const IS_LOCAL_DEV = location.hostname === 'localhost'
    || location.hostname === '127.0.0.1'
    || location.hostname === '[::1]';
  const IS_WRANGLER_DEV = IS_LOCAL_DEV && location.port === '8787';
  const USE_REMOTE_API = IS_GITHUB_PAGES
    || location.protocol === 'file:'
    || (IS_LOCAL_DEV && !IS_WRANGLER_DEV);
  const API_BASE = USE_REMOTE_API ? REMOTE_API_BASE : '';
  const TOKEN_KEY = 'nihongo_session_token_v1';
  const USER_KEY = 'nihongo_user_v1';

  // Login Google hanya bisa dipanggil dari origin yang terdaftar di Google
  // Cloud Console. Untuk domain lain (mis. jpl1.my.id), login diarahkan ke
  // halaman bridge di workers.dev yang sudah terdaftar, lalu token dikirim
  // balik lewat postMessage.
  const BRIDGE_ORIGIN = 'https://jpl1.aridlwan1.workers.dev';
  const BRIDGE_PAGE = `${BRIDGE_ORIGIN}/auth-bridge`;
  const DIRECT_ORIGINS = new Set([
    'https://jpl1.aridlwan1.workers.dev',
    'https://ar0xw.github.io',
    'http://localhost',
    'http://localhost:8899',
  ]);

  function needsAuthBridge() {
    if (!/^https?:$/.test(location.protocol)) return false;
    return !DIRECT_ORIGINS.has(location.origin);
  }

  const listeners = new Set();
  let user = null;
  let clientId = '';
  let gisLoading = null;

  function readCachedUser() {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
    } catch {
      return null;
    }
  }

  function setUser(next) {
    user = next || null;
    try {
      if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
      else localStorage.removeItem(USER_KEY);
    } catch {}
    listeners.forEach((fn) => {
      try {
        fn(user);
      } catch {}
    });
    try {
      window.dispatchEvent(new CustomEvent('nihongo-auth-change', { detail: user }));
    } catch {}
  }

  async function api(path, options = {}) {
    const headers = Object.assign({}, options.headers || {});
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) headers.Authorization = `Bearer ${token}`;
    if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';

    const res = await fetch(API_BASE + path, Object.assign({}, options, { headers }));
    let data = {};
    try {
      data = await res.json();
    } catch {}
    if (!res.ok) {
      const err = new Error(data.error || `Terjadi kesalahan (HTTP ${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function loadGis() {
    if (window.google && window.google.accounts && window.google.accounts.id) return Promise.resolve();
    if (gisLoading) return gisLoading;
    gisLoading = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Gagal memuat Google Sign-In. Periksa koneksi.'));
      document.head.appendChild(script);
    });
    return gisLoading;
  }

  async function signInWithCredential(credential, extra) {
    const payload = Object.assign({ credential }, typeof extra === 'function' ? extra() : extra || {});
    const data = await api('/api/auth/google', { method: 'POST', body: JSON.stringify(payload) });
    if (data.token) {
      try {
        localStorage.setItem(TOKEN_KEY, data.token);
      } catch {}
    }
    setUser(data.user || null);
    return data.user;
  }

  let pendingBridge = null;

  function showAuthError(opts, message) {
    if (opts && opts.errorEl) {
      opts.errorEl.textContent = message;
      opts.errorEl.classList.remove('hidden');
    }
  }

  function openAuthBridge(opts) {
    if (pendingBridge) {
      try {
        pendingBridge.popup.focus();
      } catch {}
      return;
    }
    const extra = typeof opts.extra === 'function' ? opts.extra() : opts.extra || null;
    const url = `${BRIDGE_PAGE}?origin=${encodeURIComponent(location.origin)}&back=${encodeURIComponent(location.href)}`;
    const popup = window.open(url, 'nihongo_google_login');
    if (!popup) {
      // Popup diblokir / aplikasi desktop tidak mendukung popup: seluruh tab
      // pindah ke halaman login, lalu kembali otomatis lewat token di URL.
      if (opts.errorEl) opts.errorEl.classList.add('hidden');
      location.href = url;
      return;
    }
    if (opts.errorEl) opts.errorEl.classList.add('hidden');
    pendingBridge = { popup, extra, opts };
  }

  function renderBridgeButton(el, opts) {
    el.innerHTML = '';
    const dark = document.documentElement.classList.contains('dark');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">' +
      '<path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z"/>' +
      '<path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.33-1.58-5.04-3.71H.96v2.33A9 9 0 0 0 9 18Z"/>' +
      '<path fill="#FBBC05" d="M3.96 10.71A5.41 5.41 0 0 1 3.68 9c0-.59.1-1.16.28-1.71V4.96H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.04l3-2.33Z"/>' +
      '<path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.42 0 9 0A9 9 0 0 0 .96 4.96l3 2.33C4.67 5.16 6.66 3.58 9 3.58Z"/>' +
      '</svg><span>Login dengan Google</span>';
    btn.style.cssText = [
      'display:inline-flex',
      'align-items:center',
      'gap:10px',
      'padding:10px 18px',
      'border:1px solid ' + (dark ? '#4b5563' : '#dadce0'),
      'border-radius:999px',
      'background:' + (dark ? '#1f2937' : '#fff'),
      'color:' + (dark ? '#e5e7eb' : '#3c4043'),
      'font:500 14px/1.2 Roboto,system-ui,sans-serif',
      'cursor:pointer',
      'box-shadow:0 1px 2px rgba(60,64,67,.25)',
    ].join(';');
    btn.addEventListener('click', () => openAuthBridge(opts));
    el.appendChild(btn);
  }

  window.addEventListener('message', (event) => {
    if (event.origin !== BRIDGE_ORIGIN || !pendingBridge) return;
    if (event.source !== pendingBridge.popup) return;
    const data = event.data || {};
    if (data.type === 'nihongo-auth-ready') {
      try {
        pendingBridge.popup.postMessage(
          { type: 'nihongo-auth-extra', extra: pendingBridge.extra },
          BRIDGE_ORIGIN
        );
      } catch {}
      return;
    }
    if (data.type === 'nihongo-auth-token' && data.token) {
      const bridge = pendingBridge;
      pendingBridge = null;
      try {
        localStorage.setItem(TOKEN_KEY, data.token);
      } catch {}
      setUser(data.user || null);
      try {
        bridge.popup.close();
      } catch {}
      if (bridge.opts.onSuccess) bridge.opts.onSuccess(data.user || null);
    }
  });

  async function mountButton(el, opts = {}) {
    if (!el) return;
    const errorEl = opts.errorEl || null;
    if (errorEl) errorEl.classList.add('hidden');

    if (!clientId) {
      const cfg = await api('/api/auth/config').catch(() => null);
      clientId = cfg && cfg.googleClientId ? cfg.googleClientId : '';
    }
    if (!clientId) {
      if (errorEl) {
        errorEl.textContent = 'Login Google belum dikonfigurasi di server.';
        errorEl.classList.remove('hidden');
      }
      return;
    }

    if (needsAuthBridge()) {
      renderBridgeButton(el, opts);
      return;
    }

    await loadGis();
    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: async (response) => {
        if (errorEl) errorEl.classList.add('hidden');
        try {
          const signedIn = await signInWithCredential(response.credential, opts.extra);
          if (opts.onSuccess) opts.onSuccess(signedIn);
        } catch (err) {
          if (errorEl) {
            errorEl.textContent = err.message || 'Login Google gagal.';
            errorEl.classList.remove('hidden');
          }
        }
      },
    });
    el.innerHTML = '';
    window.google.accounts.id.renderButton(el, {
      theme: document.documentElement.classList.contains('dark') ? 'filled_black' : 'outline',
      size: 'large',
      shape: 'pill',
      text: 'signin_with',
    });
  }

  async function init() {
    setUser(readCachedUser());
    try {
      const cfg = await api('/api/auth/config');
      clientId = cfg && cfg.googleClientId ? cfg.googleClientId : '';
    } catch {
      clientId = '';
    }
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      try {
        const me = await api('/api/auth/me');
        if (me && me.user) {
          setUser(me.user);
        } else {
          localStorage.removeItem(TOKEN_KEY);
          setUser(null);
        }
      } catch {
        // Biarkan cache tampil; sinkron akan dicoba lagi saat ada aksi.
      }
    }
    return user;
  }

  async function logout() {
    try {
      await api('/api/auth/logout', { method: 'POST' });
    } catch {}
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {}
    if (window.google && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.disableAutoSelect();
      } catch {}
    }
    setUser(null);
  }

  async function saveProgress(progress) {
    if (!localStorage.getItem(TOKEN_KEY) || !progress) return false;
    try {
      await api('/api/progress', { method: 'POST', body: JSON.stringify({ progress }) });
      return true;
    } catch {
      return false;
    }
  }

  async function saveSync(patch) {
    if (!localStorage.getItem(TOKEN_KEY) || !patch) return false;
    try {
      await api('/api/sync', { method: 'POST', body: JSON.stringify(patch) });
      return true;
    } catch {
      return false;
    }
  }

  // Pulang dari login tanpa popup (aplikasi desktop, popup diblokir):
  // token dikirim lewat fragment URL, lalu fragment dibersihkan.
  (function parseReturnToken() {
    try {
      const hash = location.hash || '';
      if (!hash || hash.indexOf('nihongo_token=') === -1) return;
      const params = new URLSearchParams(hash.slice(1));
      const token = params.get('nihongo_token');
      if (token) {
        try {
          localStorage.setItem(TOKEN_KEY, token);
        } catch {}
      }
      try {
        const userRaw = params.get('nihongo_user');
        if (userRaw) setUser(JSON.parse(userRaw) || null);
        else if (token) setUser(readCachedUser());
      } catch {
        setUser(readCachedUser());
      }
      history.replaceState(null, '', location.pathname + location.search);
    } catch {}
  })();

  window.NihongoAuth = {
    init,
    mountButton,
    logout,
    saveProgress,
    saveSync,
    getUser: () => user,
    getClientId: () => clientId,
    onChange: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    apiBase: API_BASE,
  };
})();
