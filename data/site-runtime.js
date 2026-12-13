// Runtime aset situs dari panel admin: tema CSS, section tambahan, dan JS kustom.
// Data disimpan di D1 lewat /api/content?page=site-assets (hanya admin yang bisa menulis).
(() => {
  'use strict';

  const PAGE_KEY = (() => {
    let path = location.pathname || '/';
    path = path.replace(/^\/jpl1(?=\/|$)/i, '');
    path = path.replace(/\.html?$/i, '').replace(/\/+$/g, '');
    if (!path || path === '/') return 'index';
    return path.replace(/^\/+/, '').toLowerCase() || 'index';
  })();

  const CACHE_KEY = 'nihongo_site_assets_v1';
  const REMOTE_API = 'https://jpl1.aridlwan1.workers.dev';
  const IS_GITHUB_PAGES = location.hostname.endsWith('github.io');
  const IS_LOCAL = location.hostname === 'localhost'
    || location.hostname === '127.0.0.1'
    || location.hostname === '[::1]';
  const USE_REMOTE = IS_GITHUB_PAGES
    || location.protocol === 'file:'
    || (IS_LOCAL && location.port !== '8787');
  const API_BASE = (window.NihongoAuth && window.NihongoAuth.apiBase) || (USE_REMOTE ? REMOTE_API : '');

  function readCache() {
    try {
      return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    } catch {
      return null;
    }
  }

  function writeCache(assets) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(assets));
    } catch {}
  }

  function applyTheme(css) {
    let style = document.getElementById('nihongoSiteTheme');
    if (!css) {
      if (style) style.remove();
      return;
    }
    if (!style) {
      style = document.createElement('style');
      style.id = 'nihongoSiteTheme';
      document.head.appendChild(style);
    }
    style.textContent = css;
  }

  function parseJson(value) {
    try {
      const data = JSON.parse(value);
      return data && typeof data === 'object' ? data : null;
    } catch {
      return null;
    }
  }

  function sanitize(html) {
    const template = document.createElement('template');
    template.innerHTML = String(html || '');
    template.content.querySelectorAll('script, iframe, object, embed, link, meta').forEach((el) => el.remove());
    template.content.querySelectorAll('*').forEach((el) => {
      [...el.attributes].forEach((attr) => {
        const name = attr.name.toLowerCase();
        const value = String(attr.value || '').trim();
        if (name.startsWith('on')) el.removeAttribute(attr.name);
        else if ((name === 'href' || name === 'src') && /^javascript:/i.test(value)) {
          el.removeAttribute(attr.name);
        }
      });
    });
    return template.content;
  }

  function ensureSectionStyle() {
    if (document.getElementById('nihongoSiteSectionStyle')) return;
    const style = document.createElement('style');
    style.id = 'nihongoSiteSectionStyle';
    style.textContent = `
      .site-extra-section { width: 100%; margin: 20px auto; padding: 0 16px; box-sizing: border-box; }
      .site-extra-section .site-section {
        max-width: 1120px; margin: 0 auto; padding: 24px;
        border: 1px solid var(--nb-border, #e3e6ef); border-radius: 12px;
        background: var(--nb-surface, #fff); color: var(--nb-ink, #161b3b);
      }
      .site-extra-section .site-section h2 { margin: 0 0 8px; font-size: 22px; letter-spacing: -0.02em; }
      .site-extra-section .site-section p { margin: 0 0 10px; line-height: 1.6; }
      .site-extra-section .site-section img { max-width: 100%; height: auto; border-radius: 8px; }
    `;
    document.head.appendChild(style);
  }

  function applySections(sections) {
    const main = document.querySelector('main');
    if (!main) return;
    document.querySelectorAll('[data-site-section]').forEach((el) => el.remove());
    if (sections && sections.length) ensureSectionStyle();
    const top = [];
    const bottom = [];
    (sections || []).forEach((section) => {
      if (!section || !section.html) return;
      if (section.page !== '*' && section.page !== PAGE_KEY) return;
      if (section.enabled === false) return;
      const wrap = document.createElement('div');
      wrap.className = 'site-extra-section';
      wrap.dataset.siteSection = section.id || '';
      wrap.appendChild(sanitize(section.html));
      (section.position === 'top' ? top : bottom).push(wrap);
    });
    if (top.length) main.prepend(...top);
    if (bottom.length) main.append(...bottom);
  }

  function runScripts(entries) {
    (entries || []).forEach(([key, source]) => {
      if (!source) return;
      const marker = `nihongoSiteJs:${key}`;
      if (document.querySelector(`script[data-site-js="${CSS.escape(key)}"]`)) return;
      const script = document.createElement('script');
      script.dataset.siteJs = key;
      script.dataset.marker = marker;
      script.textContent = source;
      document.body.appendChild(script);
    });
  }

  function applyAssets(assets) {
    applyTheme(assets.theme || '');
    applySections(assets.sections || []);
    runScripts(assets.js || []);
  }

  const cached = readCache();
  if (cached && cached.theme) applyTheme(cached.theme);

  function start() {
    if (cached && (cached.sections || cached.js)) applyAssets(cached);
    fetch(`${API_BASE}/api/content?page=site-assets`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.overrides) return;
        const assets = { theme: '', sections: [], js: [] };
        Object.entries(data.overrides).forEach(([key, entry]) => {
          const value = entry && typeof entry.value === 'string' ? entry.value : '';
          if (key === 'theme') assets.theme = value;
          else if (key.startsWith('section:')) {
            const section = parseJson(value);
            if (section) assets.sections.push(section);
          } else if (key.startsWith('js:')) {
            const target = key.slice(3);
            if (target === 'site' || target === PAGE_KEY) assets.js.push([key, value]);
          }
        });
        assets.sections = assets.sections.filter((section) => section && section.html);
        writeCache(assets);
        applyAssets(assets);
      })
      .catch(() => {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
