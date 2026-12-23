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
  // Local static server memakai tema lokal (tanpa override D1 produksi).
  const USE_REMOTE = IS_GITHUB_PAGES
    || location.protocol === 'file:';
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

  function tokenColor(value, fallback) {
    return /^#[0-9a-f]{6}$/i.test(String(value || '')) ? value : fallback;
  }

  function applyTokens(tokens) {
    const head = document.head;
    let style = document.getElementById('nihongoSiteTokens');
    if (!tokens) {
      if (style) style.remove();
      return;
    }
    if (!style) {
      style = document.createElement('style');
      style.id = 'nihongoSiteTokens';
    }
    // Token warna harus berada setelah tema CSS kustom supaya pilihan admin menang.
    head.appendChild(style);
    const t = tokens;
    const bg = tokenColor(t.bg, '#ffffff');
    const surface = tokenColor(t.surface, '#f5f5f5');
    const ink = tokenColor(t.ink, '#12245c');
    const muted = tokenColor(t.muted, '#5b6c92');
    const accent = tokenColor(t.accent, '#1e3a8a');
    const accentInk = '#ffffff';
    const action = tokenColor(t.action, '#2456c8');
    const border = tokenColor(t.border, '#cfdaec');
    const radius = Math.max(0, Math.min(32, Number(t.radius) || 12));
    const font = ['Geist', 'Plus Jakarta Sans', 'Noto Sans JP', 'system-ui'].includes(t.font) ? t.font : 'Geist';
    style.textContent = `
      :root {
        --nb-bg: ${bg}; --nb-surface: ${surface}; --nb-surface-alt: ${surface};
        --nb-ink: ${ink}; --nb-muted: ${muted}; --nb-border: ${border};
        --nb-blue: ${action}; --nb-accent-text: ${action}; --nb-blue-ink: ${action}; --nb-blue-soft: ${surface};
        --nb-mint: ${accent}; --nb-mint-ink: ${accentInk};
        --nb-yellow: ${accent}; --nb-yellow-soft: ${surface}; --nb-yellow-ink: ${accentInk};
        --p-bg: ${bg}; --p-surface: ${surface}; --p-card: ${surface};
        --p-ink: ${ink}; --p-muted: ${muted}; --p-border: ${border};
        --p-accent: ${accent}; --p-accent-ink: ${accentInk};
        --p-action: ${action}; --p-action-ink: #ffffff;
        --ed-paper: ${bg}; --ed-paper-2: ${surface}; --ed-card: ${surface};
        --ed-ink: ${ink}; --ed-muted: ${muted}; --ed-line: ${border};
        --ed-red: ${accent}; --ed-slate: ${action};
        --app-bg: ${bg}; --app-bg-2: ${surface}; --app-surface: ${surface};
        --app-surface-2: ${surface}; --app-soft: ${surface}; --app-ink: ${ink};
        --app-muted: ${muted}; --app-border: ${border}; --app-accent: ${accent};
        --app-accent-2: ${accent}; --app-accent-ink: ${accentInk}; --app-danger: ${accent};
        --r-sm: ${Math.round(radius * 0.66)}px; --r-md: ${radius}px;
        --r-lg: ${Math.round(radius * 1.5)}px; --r-btn: ${radius}px;
        --font-display: "${font}", system-ui, sans-serif;
        --font-text: "${font}", system-ui, sans-serif;
      }
      html.dark {
        --nb-bg: color-mix(in srgb, ${action} 10%, #00101F);
        --nb-surface: color-mix(in srgb, ${action} 16%, #00101F);
        --nb-surface-alt: color-mix(in srgb, ${action} 22%, #00101F);
        --nb-ink: #EDF3FA; --nb-muted: color-mix(in srgb, #EDF3FA 62%, ${action});
        --nb-border: color-mix(in srgb, ${action} 32%, #00101F);
        --nb-blue: color-mix(in srgb, ${action} 55%, #FFFFFF);
        --nb-accent-text: color-mix(in srgb, ${action} 50%, #FFFFFF);
        --nb-blue-ink: #CFE3F7;
        --nb-blue-soft: color-mix(in srgb, ${action} 22%, #00101F);
        --nb-mint: color-mix(in srgb, ${accent} 22%, #00101F); --nb-mint-ink: #CFE3F7;
        --nb-yellow: color-mix(in srgb, ${accent} 45%, #00101F); --nb-yellow-soft: color-mix(in srgb, ${accent} 22%, #00101F);
        --nb-yellow-soft-ink: #CFE3F7; --nb-yellow-ink: #FFFFFF;
        --nb-lilac: color-mix(in srgb, ${action} 22%, #00101F); --nb-lilac-ink: #CFE3F7;
        --nb-coral: color-mix(in srgb, ${action} 22%, #00101F); --nb-coral-ink: #CFE3F7;
        --nb-row-alt: color-mix(in srgb, ${action} 13%, #00101F);
        --p-bg: color-mix(in srgb, ${action} 10%, #00101F);
        --p-surface: color-mix(in srgb, ${action} 16%, #00101F);
        --p-card: color-mix(in srgb, ${action} 22%, #00101F);
        --p-ink: #EDF3FA; --p-muted: color-mix(in srgb, #EDF3FA 62%, ${action});
        --p-border: color-mix(in srgb, ${action} 32%, #00101F);
        --p-accent: color-mix(in srgb, ${accent} 50%, #FFFFFF);
        --p-accent-ink: #00101F; --p-action: color-mix(in srgb, ${action} 55%, #FFFFFF); --p-action-ink: #00101F;
        --ed-paper: color-mix(in srgb, ${action} 10%, #00101F);
        --ed-paper-2: color-mix(in srgb, ${action} 16%, #00101F);
        --ed-card: color-mix(in srgb, ${action} 22%, #00101F);
        --ed-ink: #EDF3FA; --ed-muted: color-mix(in srgb, #EDF3FA 62%, ${action});
        --ed-line: color-mix(in srgb, ${action} 32%, #00101F);
        --ed-red: color-mix(in srgb, ${accent} 50%, #FFFFFF);
        --ed-slate: color-mix(in srgb, ${action} 55%, #FFFFFF);
        --app-bg: color-mix(in srgb, ${action} 10%, #00101F);
        --app-bg-2: color-mix(in srgb, ${action} 16%, #00101F);
        --app-surface: color-mix(in srgb, ${action} 16%, #00101F);
        --app-surface-2: color-mix(in srgb, ${action} 22%, #00101F);
        --app-soft: color-mix(in srgb, ${action} 22%, #00101F);
        --app-ink: #EDF3FA; --app-muted: color-mix(in srgb, #EDF3FA 62%, ${action});
        --app-border: color-mix(in srgb, ${action} 32%, #00101F);
        --app-accent: color-mix(in srgb, ${accent} 50%, #FFFFFF);
        --app-accent-2: color-mix(in srgb, ${accent} 50%, #FFFFFF);
        --app-accent-ink: #00101F; --app-danger: color-mix(in srgb, ${accent} 50%, #FFFFFF);
      }
      /* Tema Editorial membalik warna tab aktif; paksa kontras di dark mode. */
      html.dark .deck-switch-btn.active,
      html.dark .deck-switch-btn.active b,
      html.dark .deck-switch-btn.active small,
      html.dark .chapter-link.is-active .chapter-meta,
      html.dark .chapter-link.is-active .chapter-meta strong,
      html.dark .chapter-link.is-active .chapter-meta small { color: #FFFFFF !important; }
      html.dark #btnNavBurger {
        background-color: var(--nb-yellow) !important;
        border-color: var(--nb-yellow) !important;
        color: var(--nb-yellow-ink, #FFFFFF) !important;
      }
      body { font-family: var(--font-text); }
    `;
  }

  function ensureSiteSerif() {
    const page = PAGE_KEY;
    if (page === 'print'
      || page === 'auth-bridge'
      || page === 'modul'
      || page.startsWith('admin')
      || /(^|\/)(print-|cetak-)/.test(page)) return;
    if (document.getElementById('nihongoSiteSerif')) return;
    const link = document.createElement('link');
    link.id = 'nihongoSiteSerif';
    link.rel = 'stylesheet';
    link.href = `${page === 'buku' || page.startsWith('buku/') ? '../' : ''}data/site-serif.css`;
    document.head.appendChild(link);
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
      const tokenStyle = document.getElementById('nihongoSiteTokens');
      if (tokenStyle && tokenStyle.parentNode === document.head) document.head.insertBefore(style, tokenStyle);
      else document.head.appendChild(style);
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
      .site-extra-section .site-section--hero,
      .site-extra-section .site-section--split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px; align-items: center; }
      .site-extra-section .site-section--hero h2 { font-size: 34px; line-height: 1.1; }
      .site-extra-section .site-copy h2 { margin: 0 0 10px; }
      .site-extra-section .site-copy p:last-of-type { margin-bottom: 16px; }
      .site-extra-section .site-btn {
        display: inline-flex; align-items: center; justify-content: center; min-height: 42px;
        padding: 0 16px; border-radius: var(--r-btn, 8px);
        background: var(--nb-blue, #315dc7); color: #fff; text-decoration: none; font-weight: 600; font-size: 14px;
      }
      .site-extra-section .site-section--cta { text-align: center; }
      .site-extra-section .site-section--cta .site-btn { margin-top: 6px; }
      .site-extra-section .site-faq { display: grid; gap: 8px; margin-top: 12px; }
      .site-extra-section .site-faq details { border: 1px solid var(--nb-border, #e3e6ef); border-radius: 8px; padding: 10px 12px; }
      .site-extra-section .site-faq summary { cursor: pointer; font-weight: 600; }
      .site-extra-section .site-faq p { margin: 8px 0 0; color: var(--nb-muted, #4b5563); }
      .site-extra-section .site-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-top: 12px; }
      .site-extra-section .site-card { border: 1px solid var(--nb-border, #e3e6ef); border-radius: 10px; padding: 14px; background: var(--nb-bg, #fff); }
      .site-extra-section .site-card b { display: block; margin-bottom: 4px; }
      .site-extra-section .site-card p { margin: 0; color: var(--nb-muted, #4b5563); }
      .site-extra-section .site-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; margin-top: 12px; }
      .site-extra-section .site-stat strong { display: block; font-size: 30px; line-height: 1.1; }
      .site-extra-section .site-stat span { color: var(--nb-muted, #4b5563); font-size: 13px; }
      @media (max-width: 720px) {
        .site-extra-section .site-section--hero,
        .site-extra-section .site-section--split { grid-template-columns: minmax(0, 1fr); }
      }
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
    (sections || [])
      .slice()
      .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.id || '').localeCompare(String(b.id || '')))
      .forEach((section) => {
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
    applyTokens(assets.tokens || null);
    applySections(assets.sections || []);
    runScripts(assets.js || []);
  }

  ensureSiteSerif();

  const cached = IS_LOCAL ? null : readCache();
  if (cached && cached.theme) applyTheme(cached.theme);
  if (cached && cached.tokens) applyTokens(cached.tokens);

  function start() {
    if (IS_LOCAL && location.port !== '8787') return;
    if (cached && (cached.sections || cached.js)) applyAssets(cached);
    fetch(`${API_BASE}/api/content?page=site-assets`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.overrides) return;
        const assets = { theme: '', tokens: null, sections: [], js: [] };
        Object.entries(data.overrides).forEach(([key, entry]) => {
          const value = entry && typeof entry.value === 'string' ? entry.value : '';
          if (key === 'theme') assets.theme = value;
          else if (key === 'theme:tokens') {
            const tokens = parseJson(value);
            if (tokens) assets.tokens = tokens;
          } else if (key.startsWith('section:')) {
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
