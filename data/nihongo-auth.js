// Client login Google + sync progres untuk jpl1.
// API berjalan di Worker (same-origin); dari GitHub Pages memakai URL absolut.
(() => {
  const IS_GITHUB_PAGES = location.hostname.endsWith('github.io');
  const REMOTE_API_BASE = 'https://jpl1.aridlwan1.workers.dev';
  // GitHub Pages selalu memakai Worker produksi. Server lokal dicek dulu:
  // `wrangler dev` menangani /api sendiri, sedangkan static server
  // (python -m http.server) tidak — untuk itu fallback ke Worker produksi.
  let API_BASE = IS_GITHUB_PAGES ? REMOTE_API_BASE : '';
  let apiBaseProbe = null;
  const TOKEN_KEY = 'nihongo_session_token_v1';
  const USER_KEY = 'nihongo_user_v1';

  function resolveApiBase() {
    if (IS_GITHUB_PAGES) return Promise.resolve(REMOTE_API_BASE);
    if (!apiBaseProbe) {
      apiBaseProbe = (async () => {
        try {
          const res = await fetch('/api/health', {
            headers: { Accept: 'application/json' },
            cache: 'no-store',
          });
          if (res.ok) {
            const data = await res.json();
            if (data && data.ok) return API_BASE;
          }
        } catch {}
        API_BASE = REMOTE_API_BASE;
        return API_BASE;
      })();
    }
    return apiBaseProbe;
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
  }

  async function api(path, options = {}) {
    const headers = Object.assign({}, options.headers || {});
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) headers.Authorization = `Bearer ${token}`;
    if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';

    const base = await resolveApiBase();
    const res = await fetch(base + path, Object.assign({}, options, { headers }));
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
    const isLocalDev = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if (isLocalDev) {
      document.querySelectorAll('[data-local-origin-hint]').forEach((el) => el.classList.remove('hidden'));
    }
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
    get apiBase() {
      return API_BASE;
    },
  };
})();
