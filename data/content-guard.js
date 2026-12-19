/* Pre-paint guard: hides deleted/hidden elements before first paint.
   Snapshot generated from saved content overrides; localStorage cache is merged
   so newer admin edits on the same device are covered immediately too. */
(() => {
  'use strict';
  const CACHE_PREFIX = 'nihongo_content_v1:';
  const NAV_PAGE = 'site-nav';
  const SNAPSHOT = {
  "index": [
    "body>div:nth-of-type(1)>main:nth-of-type(1)>section:nth-of-type(2)>div:nth-of-type(1)>a:nth-of-type(1)",
    "body>div:nth-of-type(1)>main:nth-of-type(1)>section:nth-of-type(2)>div:nth-of-type(1)>a:nth-of-type(2)",
    "body>div:nth-of-type(1)>main:nth-of-type(1)>section:nth-of-type(2)>div:nth-of-type(1)>a:nth-of-type(3)",
    "#latihanTitle",
    "body>div:nth-of-type(1)>main:nth-of-type(1)>section:nth-of-type(3)>div:nth-of-type(1)",
    "body>nav:nth-of-type(1)>a:nth-of-type(1)",
    "body>nav:nth-of-type(1)>a:nth-of-type(2)"
  ],
  "mengenal-kana": [
    "body>main:nth-of-type(1)>section:nth-of-type(1)>div:nth-of-type(1)>h2:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(1)>div:nth-of-type(1)>p:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(1)>div:nth-of-type(2)>span:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(2)>div:nth-of-type(1)>span:nth-of-type(1)"
  ],
  "flashcard": [
    "body>main:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(1)>div:nth-of-type(1)>h1:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(1)>div:nth-of-type(1)>p:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(1)>div:nth-of-type(2)>span:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(1)>div:nth-of-type(2)>span:nth-of-type(2)",
    "body>main:nth-of-type(1)>section:nth-of-type(1)>div:nth-of-type(2)>span:nth-of-type(3)",
    "body>main:nth-of-type(1)>section:nth-of-type(1)>div:nth-of-type(2)>span:nth-of-type(4)",
    "body>main:nth-of-type(1)>section:nth-of-type(1)>div:nth-of-type(2)>span:nth-of-type(5)",
    "body>main:nth-of-type(1)>section:nth-of-type(2)",
    "body>main:nth-of-type(1)>section:nth-of-type(3)>h2:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(3)>div:nth-of-type(1)>article:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(3)>div:nth-of-type(1)>article:nth-of-type(2)",
    "body>main:nth-of-type(1)>section:nth-of-type(4)>h2:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(4)>div:nth-of-type(1)>article:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(4)>div:nth-of-type(1)>article:nth-of-type(1)>div:nth-of-type(2)>a:nth-of-type(3)",
    "body>main:nth-of-type(1)>section:nth-of-type(4)>div:nth-of-type(1)>article:nth-of-type(1)>div:nth-of-type(2)>a:nth-of-type(4)",
    "body>main:nth-of-type(1)>section:nth-of-type(4)>div:nth-of-type(1)>article:nth-of-type(2)",
    "body>main:nth-of-type(1)>section:nth-of-type(4)>div:nth-of-type(1)>article:nth-of-type(2)>div:nth-of-type(2)>a:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(4)>div:nth-of-type(1)>article:nth-of-type(2)>div:nth-of-type(2)>a:nth-of-type(3)",
    "body>main:nth-of-type(1)>section:nth-of-type(4)>div:nth-of-type(1)>article:nth-of-type(2)>div:nth-of-type(2)>a:nth-of-type(4)",
    "body>main:nth-of-type(1)>section:nth-of-type(4)>div:nth-of-type(1)>article:nth-of-type(3)",
    "body>main:nth-of-type(1)>section:nth-of-type(5)>div:nth-of-type(1)"
  ],
  "hafalan-4-lembar": [
    "#navBurgerPanel>a:nth-of-type(1)",
    "#hafalanMain>p:nth-of-type(1)",
    "#panel-kerja>div:nth-of-type(1)",
    "#title-kerja",
    "#panel-kerja>div:nth-of-type(2)>div:nth-of-type(1)>button:nth-of-type(1)>span:nth-of-type(1)",
    "#sheetTools-kerja>button:nth-of-type(1)",
    "#sheetTools-kerja>button:nth-of-type(2)",
    "#sheetTools-kerja>button:nth-of-type(3)",
    "#sheetTools-kerja>button:nth-of-type(4)",
    "#sheet-kerja-full>header:nth-of-type(1)",
    "#panel-benda>div:nth-of-type(1)",
    "#panel-benda>div:nth-of-type(2)>div:nth-of-type(1)>button:nth-of-type(1)>span:nth-of-type(1)",
    "#panel-kotoba>div:nth-of-type(1)",
    "#panel-kotoba>div:nth-of-type(2)>div:nth-of-type(1)>button:nth-of-type(1)>span:nth-of-type(1)",
    "#topBarRestore>span:nth-of-type(1)"
  ],
  "print-kana": [
    "#side-menu>div:nth-of-type(2)>a:nth-of-type(1)",
    "#side-menu>div:nth-of-type(2)>a:nth-of-type(2)",
    "#side-menu>div:nth-of-type(2)>a:nth-of-type(3)",
    "#side-menu>div:nth-of-type(2)>div:nth-of-type(2)>div:nth-of-type(1)>button:nth-of-type(3)",
    "#side-menu>div:nth-of-type(2)>div:nth-of-type(3)>span:nth-of-type(1)",
    "#btn-antitouch",
    "#btn-fullscreen",
    "#side-menu>div:nth-of-type(2)>div:nth-of-type(3)>button:nth-of-type(3)",
    "#side-menu>div:nth-of-type(3)"
  ],
  "roadmap": [
    "body>main:nth-of-type(1)>section:nth-of-type(2)>div:nth-of-type(3)>div:nth-of-type(1)>span:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(2)>div:nth-of-type(3)>div:nth-of-type(2)>h2:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(2)>div:nth-of-type(3)>div:nth-of-type(2)>p:nth-of-type(1)",
    "body>main:nth-of-type(1)>section:nth-of-type(2)>div:nth-of-type(3)>div:nth-of-type(4)>a:nth-of-type(2)",
    "body>main:nth-of-type(1)>section:nth-of-type(2)>div:nth-of-type(3)>div:nth-of-type(4)>a:nth-of-type(3)",
    "body>nav:nth-of-type(1)"
  ]
};
  const NAV_HIDDEN = ["home", "group:kana", "group:flashcard", "group:kotoba"];

  function pageKey() {
    let path = location.pathname || '/';
    path = path.replace(/^\/jpl1(?=\/|$)/i, '');
    path = path.replace(/\.html?$/i, '').replace(/\/+$/g, '');
    if (!path || path === '/') return 'index';
    return path.replace(/^\/+/, '').toLowerCase() || 'index';
  }

  function readCache(pageId) {
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + pageId);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function hiddenFromOverrides(overrides) {
    const entry = overrides && overrides.__layout;
    if (!entry) return [];
    let raw = entry.value;
    if (typeof raw === 'string') {
      try { raw = JSON.parse(raw); } catch (e) { raw = null; }
    }
    return raw && Array.isArray(raw.hidden) ? raw.hidden.map(String).filter(Boolean) : [];
  }

  function navHiddenFromOverrides(overrides) {
    const entry = overrides && overrides['nav:layout'];
    if (!entry) return [];
    let raw = entry.value;
    if (typeof raw === 'string') {
      try { raw = JSON.parse(raw); } catch (e) { raw = null; }
    }
    return raw && Array.isArray(raw.hidden) ? raw.hidden.map(String).filter(Boolean) : [];
  }

  function escAttr(value) {
    return String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  }

  function selectorFor(key) {
    const k = String(key || '').trim();
    if (!k) return '';
    if (k.startsWith('block:')) return `[data-le-block="${escAttr(k.slice(6))}"]`;
    try {
      document.querySelector(k);
      return k;
    } catch (e) {
      return '';
    }
  }

  function navSelector(id) {
    const value = String(id || '').trim();
    if (!value) return '';
    if (value.startsWith('group:')) return `[data-nav-group="${escAttr(value.slice(6))}"]`;
    return `[data-nav-item="${escAttr(value)}"]`;
  }

  function makeStyle(id, rules) {
    if (!rules.length) return null;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = rules.join('\n');
    (document.head || document.documentElement).appendChild(style);
    return style;
  }

  const page = pageKey();
  const pageCache = readCache(page);
  const hiddenKeys = new Set(SNAPSHOT[page] || []);
  if (pageCache && pageCache.overrides) {
    hiddenFromOverrides(pageCache.overrides).forEach((key) => hiddenKeys.add(key));
  }
  const pageRules = [...hiddenKeys].map(selectorFor).filter(Boolean).map((s) => `${s}{display:none!important;}`);
  const pageStyle = makeStyle('le-early-guard-page', pageRules);

  const navCache = readCache(NAV_PAGE);
  const navHidden = new Set(NAV_HIDDEN);
  if (navCache && navCache.overrides) {
    navHiddenFromOverrides(navCache.overrides).forEach((id) => navHidden.add(id));
  }
  const navRules = [...navHidden].map(navSelector).filter(Boolean).map((s) => `${s}{display:none!important;}`);
  const navStyle = makeStyle('le-early-guard-nav', navRules);

  window.__leGuard = {
    clear(which) {
      if (!which || which === 'page') {
        if (pageStyle && pageStyle.parentNode) pageStyle.parentNode.removeChild(pageStyle);
      }
      if (!which || which === 'nav') {
        if (navStyle && navStyle.parentNode) navStyle.parentNode.removeChild(navStyle);
      }
    },
  };
})();
