// Panel edit konten khusus admin (mirip "klik & ubah" ala Wix, versi ringan).
// - Semua pengunjung: menerapkan teks/gambar yang sudah disimpan dari D1.
// - Hanya email admin (dicek server): melihat tombol Edit konten.
// - Perubahan disimpan ke /api/content di Worker (D1), bukan mengubah file repo.
(() => {
  'use strict';

  const CACHE_PREFIX = 'nihongo_content_v1:';
  const NAV_PAGE = 'site-nav';
  const TOKEN_KEY = 'nihongo_session_token_v1';
  const REMOTE_API_BASE = 'https://jpl1.aridlwan1.workers.dev';

  const IS_GITHUB_PAGES = location.hostname.endsWith('github.io');
  const IS_LOCAL_DEV =
    location.hostname === 'localhost' ||
    location.hostname === '127.0.0.1' ||
    location.hostname === '[::1]';
  const IS_WRANGLER_DEV = IS_LOCAL_DEV && location.port === '8787';
  const IS_ADMIN_EMBED = new URLSearchParams(location.search).get('admin') === '1' || window.parent !== window;
  const USE_REMOTE_API =
    IS_GITHUB_PAGES || location.protocol === 'file:' || (IS_LOCAL_DEV && !IS_WRANGLER_DEV);
  const API_BASE = window.NihongoAuth?.apiBase ?? (USE_REMOTE_API ? REMOTE_API_BASE : '');

  const TEXT_SELECTOR =
    'h1,h2,h3,h4,h5,h6,p,li,blockquote,figcaption,dt,dd,td,th,span,a,strong,em,label,button';
  // Dilarang total: UI editor, skrip, kontrol form, chrome aplikasi.
  const SKIP_SELECTOR = [
    '.le-fab',
    '.le-panel',
    '.le-toast',
    '.le-float',
    'script',
    'style',
    'noscript',
    'template',
    'svg',
    'iframe',
    'canvas',
    'video',
    'audio',
    'input',
    'select',
    'textarea',
    'option',
    'optgroup',
    'code',
    'pre',
    'kbd',
    'samp',
    '[data-le-skip]',
    '[data-no-edit]',
    '.no-print',
    '.no-edit',
    '.print-controls',
    '.toolbar',
    '.pdf-strip',
    '.print-modal',
    '#printModal',
    '#headerCountBadge',
    // Hanya tombol yang dibuat skrip menu burger yang dilindungi; tombol
    // halaman (mis. #btnPrint, #btnFavCurrent) tetap bisa disunting.
    '#navBurgerPanel [id^="btn"]',
    // Strip tab/filter halaman tetap boleh disunting; menu situs yang dibuat
    // skrip header (di dalam header) tetap dilindungi.
    'header nav',
    '[data-nav-root]',
    '.nav-menu',
  ].join(',');

  // Teksnya ditulis ulang skrip setiap render, jadi suntingan teks akan hilang.
  // Elemen tetap bisa dipilih untuk gaya, ukuran, posisi, sembunyi, dan hapus.
  const TEXT_LOCK_SELECTOR = [
    '#chapters',
    '#pagesContainer',
    '.a4-sheet',
    '#cardInner',
    '#gridContainer',
    '#sheets-kerja',
    '#sheets-benda',
    '#audioPlayer',
    '#floatCounter',
    '#apSheet',
    '#apWord',
    '#apArti',
    '#apProgress',
    '#fcNum',
    '#fcLabel',
    '[id^="card"]',
    '[id^="grid"]',
    '[id^="sheets"]',
    '[id^="panel-"]',
    '[id^="fc"]',
    '[id^="float"]',
    '#printCategory',
    '#printCategoryWrap',
    '#printScopeAllInfo',
  ].join(',');

  const BLOCKING_DESCENDANTS =
    'img,svg,picture,iframe,video,audio,canvas,input,select,textarea,button,ul,ol,li,table,tr,td,th,div,section,article,header,footer,aside,nav,h1,h2,h3,h4,h5,h6,p,blockquote,dl,dt,dd';

  const ALLOWED_TAGS = new Set([
    'B',
    'STRONG',
    'I',
    'EM',
    'U',
    'S',
    'BR',
    'SPAN',
    'SMALL',
    'SUP',
    'SUB',
    'A',
    'MARK',
  ]);

  const page = pageKey();
  let applied = {};
  let siteDefaults = new Map(); // key -> original value sebelum overlay
  let editOriginals = new Map(); // key -> nilai saat mode edit dimulai
  let pageHiddenEls = new Map();
  let pageUnlinkedEls = new Map();
  let pageLayoutBaseline = '';
  let pageMoveLog = [];
  let pageOriginalPositions = new Map();
  let pageDrag = null;
  let editing = false;
  let editStats = { text: 0, img: 0 };
  let textLockHinted = false;
  let selectedEl = null;
  let measureOn = true;
  let hiddenTab = 'list';
  try {
    if (localStorage.getItem('nihongo_le_measure_v1') === '0') measureOn = false;
  } catch (e) {}
  const selectedEls = new Set();
  let ui = null;
  let adminUser = null;
  let lastToken = '__init__';

  const STYLE_PREFIX = 'style@';
  const STYLE_PROPS = [
    'color',
    'backgroundColor',
    'fontSize',
    'textAlign',
    'fontWeight',
    'fontStyle',
    'textDecoration',
    'translate',
    'width',
    'height',
    'minHeight',
    'paddingTop',
    'paddingRight',
    'paddingBottom',
    'paddingLeft',
    'borderRadius',
    'borderWidth',
    'borderStyle',
    'borderColor',
    'opacity',
    'zIndex',
    'position',
  ];
  // Hanya properti tata letak struktural yang disimpan per ukuran layar.
  // Teks, warna, ukuran huruf, dan perataan berlaku di semua layar supaya
  // perubahan desktop ikut terlihat di HP tanpa memaksa susunan desktop.
  const LAYOUT_PROPS = new Set([
    'translate',
    'width',
    'height',
    'minHeight',
    'paddingTop',
    'paddingRight',
    'paddingBottom',
    'paddingLeft',
    'zIndex',
    'position',
  ]);
  const VIEWPORT_MQ = window.matchMedia('(min-width: 900px)');
  const viewportSide = () => (VIEWPORT_MQ.matches ? 'd' : 'm');
  const styleKeySide = (key) => {
    const match = /^([dm]):/.exec(key.slice(STYLE_PREFIX.length));
    return match ? match[1] : '';
  };
  const styleKeyPath = (key) => key.slice(STYLE_PREFIX.length).replace(/^[dm]:/, '');
  const scopedStyleKey = (baseKey, side) =>
    `${STYLE_PREFIX}${side || viewportSide()}:${baseKey.slice(STYLE_PREFIX.length)}`;
  const styleDefaults = new Map(); // key -> atribut style asli
  let styleDraft = new Map(); // key -> { el, original, baseline, props }
  let historyStack = [];
  let historyIndex = -1;
  let historyTimer = null;
  let restoringHistory = false;
  const deletedElements = new Map();

  // =========================================================================
  // Util
  // =========================================================================
  function pageKey() {
    let path = location.pathname || '/';
    path = path.replace(/^\/jpl1(?=\/|$)/i, '');
    path = path.replace(/\.html?$/i, '').replace(/\/+$/g, '');
    const key = path.replace(/^\/+/, '').toLowerCase() || 'index';
    // Override lama halaman beranda berasal dari layout sebelum redesign.
    return key === 'index' ? 'index-v2' : key;
  }

  function getToken() {
    try {
      return localStorage.getItem(TOKEN_KEY) || '';
    } catch {
      return '';
    }
  }

  function apiUrl(path) {
    return `${API_BASE}${path}`;
  }

  function readCache(pageId) {
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + pageId);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function writeCache(pageId, overrides) {
    try {
      localStorage.setItem(CACHE_PREFIX + pageId, JSON.stringify({ overrides }));
    } catch {}
  }

  function clearCache(pageId) {
    try {
      localStorage.removeItem(CACHE_PREFIX + pageId);
    } catch {}
  }

  function resolveEl(key) {
    try {
      return document.querySelector(key);
    } catch {
      return null;
    }
  }

  function resolveOverrideEl(key) {
    if (!key) return null;
    return resolveEl(key.startsWith(STYLE_PREFIX) ? styleKeyPath(key) : key);
  }

  function styleKeyOf(el) {
    if (!el.dataset.leStyleKey) el.dataset.leStyleKey = `${STYLE_PREFIX}${cssPath(el)}`;
    return el.dataset.leStyleKey;
  }

  function parseStyleValue(value) {
    try {
      const props = JSON.parse(value);
      return props && typeof props === 'object' ? props : {};
    } catch {
      return {};
    }
  }

  function readStyleProps(el) {
    const props = {};
    STYLE_PROPS.forEach((prop) => {
      if (el.style[prop]) props[prop] = el.style[prop];
    });
    return props;
  }

  function renderStyleProps(el, props, only) {
    const map = props && typeof props === 'object' ? props : {};
    STYLE_PROPS.forEach((prop) => {
      if (only && !only.has(prop)) return;
      el.style[prop] = map[prop] ? String(map[prop]) : '';
    });
  }

  function ensureStyleDraft(el) {
    const key = styleKeyOf(el);
    let draft = styleDraft.get(key);
    if (!draft) {
      const props = readStyleProps(el);
      draft = { el, original: el.getAttribute('style') || '', baseline: JSON.stringify(props), props };
      styleDraft.set(key, draft);
    } else if (draft.el !== el) {
      draft.el = el;
    }
    return draft;
  }

  function stableJSON(value) {
    const obj = value && typeof value === 'object' ? value : {};
    return JSON.stringify(Object.keys(obj).sort().reduce((out, key) => {
      out[key] = obj[key];
      return out;
    }, {}));
  }

  function collectStyleChanges() {
    const out = {};
    const side = viewportSide();
    styleDraft.forEach((draft, baseKey) => {
      if (!draft.el || !draft.el.isConnected) return;
      const props = draft.props || {};
      const baseline = parseStyleValue(draft.baseline || '{}');
      if (stableJSON(props) === stableJSON(baseline)) return;
      const visual = {};
      const layout = {};
      const visualBase = {};
      const layoutBase = {};
      Object.entries(props).forEach(([prop, value]) => {
        (LAYOUT_PROPS.has(prop) ? layout : visual)[prop] = value;
      });
      Object.entries(baseline).forEach(([prop, value]) => {
        (LAYOUT_PROPS.has(prop) ? layoutBase : visualBase)[prop] = value;
      });
      // Warna, huruf, ukuran huruf, dan perataan berlaku di semua layar.
      if (stableJSON(visual) !== stableJSON(visualBase)) {
        out[baseKey] = { kind: 'style', value: stableJSON(visual) };
      }
      // Ukuran dan posisi hanya untuk layar yang sedang dipakai.
      if (stableJSON(layout) !== stableJSON(layoutBase)) {
        out[scopedStyleKey(baseKey, side)] = { kind: 'style', value: stableJSON(layout) };
      }
    });
    return out;
  }

  // =========================================================================
  // Undo / redo sesi edit
  // =========================================================================
  function captureEditorState() {
    const elements = [];
    const parentOrders = new Map();
    const list = [...document.querySelectorAll('[data-le-key], [data-le-style-key]')];
    list.forEach((el) => {
      const style = {};
      STYLE_PROPS.forEach((prop) => {
        if (el.style[prop]) style[prop] = el.style[prop];
      });
      const kind = el.dataset.leKind || '';
      const scope = el.dataset.leScope || '';
      elements.push({
        el,
        text: kind === 'text' && scope !== 'nav' ? el.innerHTML : null,
        navText: scope === 'nav' ? el.textContent : null,
        src: kind === 'img' ? el.getAttribute('src') || '' : null,
        style,
        display: el.style.display,
        hidden: el.dataset.leHidden || '',
        editable: el.getAttribute('contenteditable') || '',
      });
      const parent = el.parentElement;
      if (parent && parent !== document.body && !parentOrders.has(parent)) {
        parentOrders.set(parent, [...parent.children]);
      }
    });
    document.querySelectorAll('[data-le-block]').forEach((el) => {
      const parent = el.parentElement;
      if (parent && parent !== document.body && !parentOrders.has(parent)) {
        parentOrders.set(parent, [...parent.children]);
      }
    });
    return {
      elements,
      parents: [...parentOrders.entries()],
      moves: collectPageLayout().moves.slice(),
      unlinked: collectPageLayout().unlinked.slice(),
      navTexts: navElements().map((el) => [el, el.textContent]),
      navLayout: collectNavLayout(),
    };
  }

  function restoreEditorState(state) {
    if (!state) return;
    restoringHistory = true;
    try {
      const inState = new Set(state.elements.map((entry) => entry.el));
      styleDraft.forEach((draft) => {
        if (!draft.el || !draft.el.isConnected || inState.has(draft.el)) return;
        draft.el.setAttribute('style', draft.original);
        draft.props = readStyleProps(draft.el);
      });

      state.elements.forEach((entry) => {
        const el = entry.el;
        if (!el || !el.isConnected) return;
        if (entry.src != null) el.setAttribute('src', entry.src);
        if (entry.text != null) el.innerHTML = entry.text;
        if (entry.navText != null) el.textContent = entry.navText;
        STYLE_PROPS.forEach((prop) => {
          el.style[prop] = entry.style[prop] || '';
        });
        el.style.display = entry.display || '';
        if (entry.hidden) el.dataset.leHidden = entry.hidden;
        else delete el.dataset.leHidden;
        if (entry.editable && editing) el.setAttribute('contenteditable', entry.editable);
        const draftKey = el.dataset.leStyleKey;
        if (draftKey && styleDraft.has(draftKey)) {
          styleDraft.get(draftKey).props = readStyleProps(el);
        }
      });

      deletedElements.forEach((original, el) => {
        if (!el || !el.isConnected || inState.has(el)) return;
        el.style.display = original.display || '';
        if (original.hidden) el.dataset.leHidden = original.hidden;
        else delete el.dataset.leHidden;
      });

      state.parents.forEach(([parent, children]) => {
        if (!parent || !parent.isConnected) return;
        const valid = children.filter((child) => child && child.isConnected);
        if (valid.length) parent.append(...valid);
      });

      pageMoveLog = state.moves.slice();
      applyPageUnlinked(state.unlinked || []);
      state.navTexts.forEach(([el, text]) => {
        if (el && el.isConnected) el.textContent = text;
      });
      applyNavOrder(state.navLayout.order);
      applyNavHidden(state.navLayout);
      updatePageRestoreButton();
      if (selectedEl && !selectedEl.isConnected) {
        selectedEls.clear();
        selectedEl = null;
        renderSelectionPanel();
      } else if (selectedEl) {
        renderSelectionPanel();
      }
    } finally {
      restoringHistory = false;
    }
  }

  function updateHistoryButtons() {
    if (!ui) return;
    const canUndo = editing && historyIndex > 0;
    const canRedo = editing && historyIndex >= 0 && historyIndex < historyStack.length - 1;
    if (ui.undo) ui.undo.disabled = !canUndo;
    if (ui.redo) ui.redo.disabled = !canRedo;
  }

  function resetEditorHistory() {
    clearTimeout(historyTimer);
    historyStack = [captureEditorState()];
    historyIndex = 0;
    updateHistoryButtons();
  }

  function commitEditorHistory() {
    if (!editing || restoringHistory) return;
    clearTimeout(historyTimer);
    historyTimer = null;
    const snapshot = captureEditorState();
    historyStack = historyStack.slice(0, historyIndex + 1);
    historyStack.push(snapshot);
    if (historyStack.length > 60) historyStack.shift();
    historyIndex = historyStack.length - 1;
    updateHistoryButtons();
  }

  function scheduleEditorHistory() {
    if (!editing || restoringHistory) return;
    clearTimeout(historyTimer);
    if (ui) {
      if (ui.undo) ui.undo.disabled = false;
      if (ui.redo) ui.redo.disabled = true;
    }
    historyTimer = setTimeout(commitEditorHistory, 350);
  }

  function undoEditor() {
    if (!editing) return;
    if (historyTimer) commitEditorHistory();
    if (historyIndex <= 0) return;
    clearTimeout(historyTimer);
    historyTimer = null;
    historyIndex -= 1;
    restoreEditorState(historyStack[historyIndex]);
    updateHistoryButtons();
    setStatus('Undo. Klik Simpan untuk menerbitkan.');
  }

  function redoEditor() {
    if (!editing) return;
    if (historyTimer) commitEditorHistory();
    if (historyIndex >= historyStack.length - 1) return;
    clearTimeout(historyTimer);
    historyTimer = null;
    historyIndex += 1;
    restoreEditorState(historyStack[historyIndex]);
    updateHistoryButtons();
    setStatus('Redo. Klik Simpan untuk menerbitkan.');
  }

  function cssEscape(value) {
    if (typeof window.CSS !== 'undefined' && typeof window.CSS.escape === 'function') {
      return window.CSS.escape(value);
    }
    return String(value).replace(/([^\w-])/g, '\\$1');
  }

  function cssPath(el) {
    if (!(el instanceof Element) || el === document.body) return 'body';
    const parts = [];
    let node = el;
    let stoppedAtId = false;
    while (node && node.nodeType === 1 && node !== document.body) {
      const tag = node.tagName.toLowerCase();
      if (node.id && /^[A-Za-z][\w:-]*$/.test(node.id)) {
        parts.unshift(`#${cssEscape(node.id)}`);
        stoppedAtId = true;
        break;
      }
      let index = 1;
      let sib = node.previousElementSibling;
      while (sib) {
        if (sib.tagName === node.tagName) index += 1;
        sib = sib.previousElementSibling;
      }
      parts.unshift(`${tag}:nth-of-type(${index})`);
      node = node.parentElement;
    }
    if (!parts.length) return 'body';
    return stoppedAtId ? parts.join('>') : `body>${parts.join('>')}`;
  }

  function sanitizeHTML(html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = String(html == null ? '' : html);
    const clean = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) return;
        if (child.nodeType !== Node.ELEMENT_NODE) {
          child.remove();
          return;
        }
        if (!ALLOWED_TAGS.has(child.tagName)) {
          const frag = document.createDocumentFragment();
          while (child.firstChild) frag.appendChild(child.firstChild);
          child.replaceWith(frag);
          clean(node);
          return;
        }
        [...child.attributes].forEach((attr) => {
          if (child.tagName === 'A' && attr.name.toLowerCase() === 'href') {
            if (!/^(https?:|mailto:|tel:|#|\/)/i.test(attr.value)) {
              child.removeAttribute(attr.name);
            }
          } else if (
            child.tagName === 'SPAN' &&
            attr.name.toLowerCase() === 'id' &&
            attr.value === 'favCount'
          ) {
            // Penghitung favorit diperbarui skrip lewat #favCount.
          } else {
            child.removeAttribute(attr.name);
          }
        });
        if (child.tagName === 'A') {
          child.setAttribute('rel', 'noopener noreferrer');
          clean(child);
        } else {
          clean(child);
        }
      });
    };
    clean(tpl.content);
    return tpl.innerHTML;
  }

  function setStatus(message, tone = '') {
    if (!ui) return;
    ui.status.textContent = message || '';
    ui.status.dataset.tone = tone;
  }

  function toast(message) {
    if (!ui) return;
    ui.toast.textContent = message;
    ui.toast.hidden = false;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      ui.toast.hidden = true;
    }, 3200);
  }

  // =========================================================================
  // Terapkan overlay untuk semua pengunjung
  // =========================================================================
  function restoreKey(key, original) {
    const el = resolveOverrideEl(key);
    if (!el || !original) return;
    if (original.kind === 'img') el.setAttribute('src', original.value);
    else if (original.kind === 'href') el.setAttribute('href', original.value);
    else if (original.kind === 'style') el.setAttribute('style', original.value);
    else el.innerHTML = original.value;
  }

  function captureDefault(el, kind) {
    return {
      kind,
      value:
        kind === 'img'
          ? el.getAttribute('src') || ''
          : kind === 'href'
            ? el.getAttribute('href') || ''
            : kind === 'style'
              ? el.getAttribute('style') || ''
              : el.innerHTML,
    };
  }

  function normalizePageLayout(value) {
    let raw = value;
    if (typeof raw === 'string') {
      try {
        raw = JSON.parse(raw);
      } catch {
        raw = null;
      }
    }
    const out = { hidden: [], moves: [], unlinked: [] };
    if (!raw || typeof raw !== 'object') return out;
    if (Array.isArray(raw.hidden)) out.hidden = raw.hidden.map(String).filter(Boolean);
    if (Array.isArray(raw.unlinked)) out.unlinked = raw.unlinked.map(String).filter(Boolean);
    if (Array.isArray(raw.moves)) {
      out.moves = raw.moves
        .filter((move) => move && typeof move === 'object' && move.key)
        .map((move) => ({
          key: String(move.key),
          parent: String(move.parent || ''),
          before: String(move.before || ''),
        }));
    }
    return out;
  }

  function pageLayoutFromOverrides(map) {
    const entry = map && map['__layout'];
    return entry ? normalizePageLayout(entry.value) : { hidden: [], moves: [], unlinked: [] };
  }

  function collectPageLayout() {
    const hidden = [];
    document.querySelectorAll('[data-le-hidden="1"]').forEach((el) => {
      const key = el.dataset.leKey;
      if (key && !hidden.includes(key)) hidden.push(key);
    });
    const unlinked = [];
    document.querySelectorAll('[data-le-unlinked="1"]').forEach((el) => {
      const key = el.dataset.leLinkKey;
      if (key && !unlinked.includes(key)) unlinked.push(key);
    });
    return { hidden, moves: pageMoveLog.slice(), unlinked };
  }

  function hiddenLabel(el) {
    const heading = el.querySelector('h1, h2, h3, h4, h5, strong, b');
    const text = (heading?.innerText || el.getAttribute('aria-label') || el.innerText || '')
      .replace(/\s+/g, ' ')
      .trim();
    if (text) return text.slice(0, 64);
    return el.dataset.leKey || el.tagName.toLowerCase();
  }

  function renderHiddenList() {
    if (!ui || !ui.hiddenBox) return;
    const els = [...document.querySelectorAll('[data-le-hidden="1"]')];
    const count = els.length;
    ui.hiddenBox.hidden = !count;
    if (ui.hiddenCount) ui.hiddenCount.textContent = String(count);
    if (ui.emptyCount) ui.emptyCount.textContent = String(count);
    if (ui.hiddenTabs) {
      ui.hiddenTabs.forEach((tab) => {
        tab.setAttribute('aria-selected', String(tab.dataset.hiddenTab === hiddenTab));
      });
    }
    if (ui.hiddenSearch) ui.hiddenSearch.hidden = hiddenTab !== 'search';
    if (ui.hiddenList) {
      const query = hiddenTab === 'search' ? (ui.hiddenSearch?.value || '').trim().toLowerCase() : '';
      const matches = query
        ? els.filter((el) => `${hiddenLabel(el)} ${el.dataset.leKey || ''} ${el.tagName}`.toLowerCase().includes(query))
        : els;
      ui.hiddenList.replaceChildren();
      matches.slice(0, 30).forEach((el) => {
        const row = document.createElement('div');
        row.className = 'le-hidden-item';
        const label = document.createElement('span');
        label.textContent = hiddenLabel(el);
        label.title = label.textContent;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'Tampilkan';
        btn.addEventListener('click', () => showHiddenElement(el));
        row.append(label, btn);
        ui.hiddenList.appendChild(row);
      });
      if (matches.length > 30) {
        const more = document.createElement('p');
        more.className = 'le-hidden-more';
        more.textContent = `+${matches.length - 30} elemen lain`;
        ui.hiddenList.appendChild(more);
      } else if (query && !matches.length) {
        const empty = document.createElement('p');
        empty.className = 'le-hidden-more';
        empty.textContent = 'Tidak ada elemen yang cocok.';
        ui.hiddenList.appendChild(empty);
      }
    }
    if (ui.empty) {
      const main = document.querySelector('main') || document.body;
      const isEmpty = editing && count > 0 && !(main.innerText || '').trim();
      ui.empty.hidden = !isEmpty;
    }
  }

  function setHiddenTab(tab) {
    hiddenTab = tab === 'search' ? 'search' : 'list';
    renderHiddenList();
    if (hiddenTab === 'search' && ui && ui.hiddenSearch) ui.hiddenSearch.focus();
  }

  function showHiddenElement(el) {
    if (!el) return;
    el.style.display = '';
    delete el.dataset.leHidden;
    pageHiddenEls.delete(el);
    updatePageRestoreButton();
    renderHiddenList();
    commitEditorHistory();
    setStatus('Elemen ditampilkan lagi. Klik Simpan untuk menerbitkan.');
  }

  function updatePageRestoreButton() {
    if (!ui || !ui.restorePage) return;
    ui.restorePage.hidden = document.querySelectorAll('[data-le-hidden="1"]').length === 0;
    renderHiddenList();
  }

  function clearPageHidden() {
    document.querySelectorAll('[data-le-hidden="1"]').forEach((el) => {
      el.style.display = '';
      delete el.dataset.leHidden;
    });
    pageHiddenEls.clear();
  }

  const pageMoveOriginalPositions = new Map();

  function restorePageMoves() {
    [...pageMoveOriginalPositions.entries()].reverse().forEach(([el, pos]) => {
      if (!el || !pos || !pos.parent || !pos.parent.isConnected) return;
      const next = pos.nextEl && pos.nextEl.parentElement === pos.parent ? pos.nextEl : null;
      pos.parent.insertBefore(el, next);
    });
    pageMoveOriginalPositions.clear();
  }

  function applyPageMoves(moves) {
    restorePageMoves();
    (moves || []).forEach((move) => {
      if (!move || !move.key) return;
      const el = resolveMoveKey(move.key);
      if (!el) return;
      const parent = move.parent ? resolveMoveKey(move.parent) : el.parentElement;
      if (!parent || parent === el || parent.closest('.le-panel, .le-fab, .le-float, .le-toast')) return;
      if (!pageMoveOriginalPositions.has(el)) {
        pageMoveOriginalPositions.set(el, { parent: el.parentElement, nextEl: el.nextElementSibling });
      }
      if (!move.before) {
        parent.appendChild(el);
        return;
      }
      const target = resolveMoveKey(move.before);
      if (target && target !== el && !el.contains(target) && target.parentElement === parent) {
        parent.insertBefore(el, target);
      }
    });
  }

  function clearPageUnlinked() {
    pageUnlinkedEls.forEach((original, el) => {
      if (!el || !el.isConnected) return;
      if (original.href == null) el.removeAttribute('href');
      else el.setAttribute('href', original.href);
      delete el.dataset.leUnlinked;
      delete el.dataset.leLinkKey;
    });
    pageUnlinkedEls.clear();
  }

  function applyPageUnlinked(keys) {
    clearPageUnlinked();
    (keys || []).forEach((key) => {
      const el = resolveMoveKey(key);
      if (!el || !el.hasAttribute('href')) return;
      pageUnlinkedEls.set(el, { href: el.getAttribute('href') });
      el.removeAttribute('href');
      el.dataset.leUnlinked = '1';
      el.dataset.leLinkKey = key;
    });
  }

  function moveKey(el) {
    if (el && el.dataset && el.dataset.leBlock) return `block:${el.dataset.leBlock}`;
    return el ? cssPath(el) : '';
  }

  function resolveMoveKey(key) {
    if (!key) return null;
    if (key.startsWith('block:')) {
      return document.querySelector(`[data-le-block="${cssEscape(key.slice(6))}"]`);
    }
    return resolveEl(key);
  }

  function applyPageLayout(layout) {
    clearPageHidden();
    const hidden = (layout && layout.hidden) || [];
    hidden.forEach((key) => {
      const el = resolveEl(key);
      if (!el) return;
      pageHiddenEls.set(el, el.style.display);
      el.style.display = 'none';
      el.dataset.leHidden = '1';
      el.dataset.leKey = key;
    });
    applyPageMoves(layout && layout.moves);
    applyPageUnlinked(layout && layout.unlinked);
    if (!editing) pageMoveLog = ((layout && layout.moves) || []).slice();
    updatePageRestoreButton();
  }

  function restorePageHidden() {
    clearPageHidden();
    updatePageRestoreButton();
    commitEditorHistory();
    setStatus('Elemen yang dihapus ditampilkan lagi. Klik Simpan untuk menerbitkan.');
  }

  function applyOverrides(overrides) {
    const map = overrides && typeof overrides === 'object' ? overrides : {};
    const side = viewportSide();

    // Hapus overlay yang sudah tidak ada di server (mis. setelah Reset).
    siteDefaults.forEach((original, key) => {
      if (!(key in map)) {
        restoreKey(key, original);
        siteDefaults.delete(key);
      }
    });

    applyPageLayout(pageLayoutFromOverrides(map));

    // Simpan gaya asli semua elemen lebih dulu, sebelum salah satu overlay
    // diterapkan, supaya urutan pemulihan tidak saling menimpa.
    Object.entries(map).forEach(([key, entry]) => {
      if (key === '__layout' || !entry || entry.kind !== 'style') return;
      const el = resolveOverrideEl(key);
      if (!el || el.closest('header') || siteDefaults.has(key)) return;
      siteDefaults.set(key, { kind: 'style', value: el.getAttribute('style') || '' });
    });

    Object.entries(map).forEach(([key, entry]) => {
      if (key === '__layout' || !entry || typeof entry !== 'object') return;
      let only = null;
      if (key.startsWith(STYLE_PREFIX)) {
        const keySide = styleKeySide(key);
        // Ukuran/posisi hanya berlaku di layar tempat ia disimpan.
        if (keySide && keySide !== side) return;
        if (keySide) only = LAYOUT_PROPS;
      }
      const el = resolveOverrideEl(key);
      if (!el || el.closest('header')) return;
      if (entry.kind === 'style') {
        renderStyleProps(el, parseStyleValue(entry.value), only);
        return;
      }
      const kind = entry.kind === 'img' || entry.kind === 'href' ? entry.kind : 'text';
      if (!siteDefaults.has(key)) siteDefaults.set(key, captureDefault(el, kind));
      const value = String(entry.value == null ? '' : entry.value);
      if (kind === 'img') el.setAttribute('src', value);
      else if (kind === 'href') {
        const safe = /^(https?:|mailto:|tel:|#|\/)/i.test(value) ? value : '#';
        el.setAttribute('href', safe);
      }
      else el.innerHTML = sanitizeHTML(value);
    });

    applied = map;
  }

  // Ganti ukuran layar: buang dulu gaya tata letak yang sedang aktif, lalu
  // terapkan ulang supaya versi desktop/HP yang dipakai sesuai layarnya.
  function refreshViewportStyles() {
    siteDefaults.forEach((original, key) => {
      if (original.kind !== 'style' || !styleKeySide(key)) return;
      restoreKey(key, original);
      siteDefaults.delete(key);
    });
    if (applied) applyOverrides(applied);
  }
  VIEWPORT_MQ.addEventListener('change', () => {
    if (!editing) refreshViewportStyles();
  });

  let navApplied = {};
  let navDefaults = new Map(); // data-nav-text id -> teks asli
  let navHiddenEls = new Map(); // element -> display asli
  let navLayoutBaseline = '';
  let navDrag = null;

  function navTargetById(id) {
    if (!id) return null;
    if (id.startsWith('group:')) {
      return document.querySelector(`[data-nav-group="${cssEscape(id.slice(6))}"]`);
    }
    return document.querySelector(`[data-nav-item="${cssEscape(id)}"]`);
  }

  function navIdOf(el) {
    if (!el) return '';
    if (el.dataset.navGroup) return `group:${el.dataset.navGroup}`;
    return el.dataset.navItem || '';
  }

  function emptyNavLayout() {
    return { hidden: [], order: { groups: [], items: {}, top: [] } };
  }

  function normalizeNavLayout(value) {
    let raw = value;
    if (typeof raw === 'string') {
      try {
        raw = JSON.parse(raw);
      } catch {
        raw = null;
      }
    }
    const out = emptyNavLayout();
    if (!raw || typeof raw !== 'object') return out;
    if (Array.isArray(raw.hidden)) out.hidden = raw.hidden.map(String).filter(Boolean);
    if (raw.order && typeof raw.order === 'object') {
      if (Array.isArray(raw.order.groups)) out.order.groups = raw.order.groups.map(String).filter(Boolean);
      if (Array.isArray(raw.order.top)) out.order.top = raw.order.top.map(String).filter(Boolean);
      if (raw.order.items && typeof raw.order.items === 'object') {
        Object.entries(raw.order.items).forEach(([groupKey, ids]) => {
          if (Array.isArray(ids)) out.order.items[groupKey] = ids.map(String).filter(Boolean);
        });
      }
    }
    return out;
  }

  function navLayoutFromOverrides(map) {
    const entry = map && map['nav:layout'];
    return entry ? normalizeNavLayout(entry.value) : emptyNavLayout();
  }

  function collectNavLayout() {
    const layout = emptyNavLayout();
    document.querySelectorAll('[data-nav-item],[data-nav-group]').forEach((el) => {
      if (el.style.display === 'none') {
        const id = navIdOf(el);
        if (id && !layout.hidden.includes(id)) layout.hidden.push(id);
      }
    });
    const groupsContainer = document.querySelector('[data-nav-groups]');
    if (groupsContainer) {
      layout.order.groups = [...groupsContainer.querySelectorAll('[data-nav-group]')]
        .map((el) => el.dataset.navGroup)
        .filter(Boolean);
    }
    const topContainer = document.querySelector('[data-nav-top]');
    if (topContainer) {
      layout.order.top = [...topContainer.querySelectorAll('[data-nav-item]')]
        .map((el) => el.dataset.navItem)
        .filter(Boolean);
    }
    document.querySelectorAll('[data-burger-group]').forEach((group) => {
      const key = group.dataset.burgerGroup;
      if (!key) return;
      const ids = [...group.querySelectorAll('[data-nav-item]')]
        .map((el) => el.dataset.navItem)
        .filter(Boolean);
      if (ids.length) layout.order.items[key] = ids;
    });
    return layout;
  }

  function applyNavOrder(order) {
    if (!order || typeof order !== 'object') return;
    const groupsContainer = document.querySelector('[data-nav-groups]');
    if (groupsContainer && Array.isArray(order.groups)) {
      order.groups.forEach((key) => {
        const el = groupsContainer.querySelector(`[data-nav-group="${cssEscape(key)}"]`);
        if (el && el.parentElement === groupsContainer) groupsContainer.appendChild(el);
      });
    }
    const topContainer = document.querySelector('[data-nav-top]');
    if (topContainer && Array.isArray(order.top)) {
      order.top.forEach((id) => {
        const el = topContainer.querySelector(`[data-nav-item="${cssEscape(id)}"]`);
        if (el && el.parentElement === topContainer) topContainer.appendChild(el);
      });
    }
    if (order.items && typeof order.items === 'object') {
      Object.entries(order.items).forEach(([groupKey, ids]) => {
        const group = document.getElementById(`burgerGroup_${groupKey}`);
        if (!group || !Array.isArray(ids)) return;
        ids.forEach((id) => {
          const el = group.querySelector(`[data-nav-item="${cssEscape(id)}"]`);
          if (el && el.parentElement === group) group.appendChild(el);
        });
      });
    }
  }

  function applyNavHidden(layout) {
    navHiddenEls.forEach((display, el) => {
      el.style.display = display;
    });
    navHiddenEls.clear();
    const hidden = (layout && layout.hidden) || [];
    hidden.forEach((id) => {
      const el = navTargetById(id);
      if (!el) return;
      if (!navHiddenEls.has(el)) navHiddenEls.set(el, el.style.display);
      el.style.display = 'none';
    });
  }

  function removeNavDecorations() {
    document.querySelectorAll('.le-nav-tools').forEach((el) => el.remove());
    document.querySelectorAll('.le-nav-movable').forEach((el) => el.classList.remove('le-nav-movable'));
    document.querySelectorAll('.le-nav-dragging').forEach((el) => el.classList.remove('le-nav-dragging'));
  }

  function navToolbar(onDelete, canDrag = true) {
    const tools = document.createElement('span');
    tools.className = 'le-nav-tools';
    tools.dataset.leNavTools = '1';
    tools.innerHTML =
      (canDrag ? '<span class="le-nav-grip" title="Geser untuk memindah" aria-hidden="true">⠿</span>' : '') +
      '<span class="le-nav-del" title="Hapus dari menu" role="button" aria-label="Hapus dari menu">×</span>';
    tools.addEventListener('pointerdown', (event) => event.stopPropagation());
    tools.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
    const grip = tools.querySelector('.le-nav-grip');
    if (grip) {
      grip.addEventListener('pointerdown', startNavDrag);
      grip.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
      });
    }
    tools.querySelector('.le-nav-del').addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      onDelete();
    });
    return tools;
  }

  function decorateNavEditing() {
    if (!editing) return;
    document.querySelectorAll('[data-nav-item]').forEach((el) => {
      if (el.querySelector(':scope > .le-nav-tools')) return;
      if (el.style.display === 'none') return;
      el.classList.add('le-nav-movable');
      const canDrag = Boolean(el.closest('[data-burger-group]') || el.closest('[data-nav-top]'));
      el.appendChild(navToolbar(() => deleteNavElement(el), canDrag));
    });
    document.querySelectorAll('[data-nav-group]').forEach((group) => {
      const header = group.querySelector(':scope > button');
      if (!header || header.querySelector(':scope > .le-nav-tools')) return;
      if (group.style.display === 'none') return;
      header.classList.add('le-nav-movable');
      header.appendChild(navToolbar(() => deleteNavElement(group), true));
    });
  }

  function deleteNavElement(el) {
    const id = navIdOf(el);
    if (!id) return;
    el.style.display = 'none';
    if (!navHiddenEls.has(el)) navHiddenEls.set(el, '');
    updateResetMenuButton();
    commitEditorHistory();
    setStatus('Menu dihapus. Klik Simpan, atau “Tampilkan menu dihapus” untuk mengembalikan.');
  }

  function restoreHiddenNav() {
    const layout = collectNavLayout();
    layout.hidden = [];
    applyNavHidden(layout);
    updateResetMenuButton();
    commitEditorHistory();
    setStatus('Menu yang dihapus ditampilkan lagi. Klik Simpan untuk menerbitkan.');
  }

  function restoreNavBaseline() {
    const layout = normalizeNavLayout(navLayoutBaseline || JSON.stringify(emptyNavLayout()));
    applyNavOrder(layout.order);
    applyNavHidden(layout);
  }

  function startNavDrag(event) {
    if (!editing) return;
    const handle = event.currentTarget;
    const item = handle.closest('[data-nav-item]');
    const group = handle.closest('[data-nav-group]');
    const el = item || group;
    if (!el) return;
    event.preventDefault();
    event.stopPropagation();
    navDrag = { el, type: item ? 'item' : 'group', pointerId: event.pointerId };
    el.classList.add('le-nav-dragging');
    try {
      handle.setPointerCapture(event.pointerId);
    } catch {}
    document.addEventListener('pointermove', onNavDragMove);
    document.addEventListener('pointerup', endNavDrag, { once: true });
    document.addEventListener('pointercancel', endNavDrag, { once: true });
  }

  function onNavDragMove(event) {
    if (!navDrag) return;
    const { el, type } = navDrag;
    const panel = document.getElementById('navBurgerPanel');
    if (panel) {
      const rect = panel.getBoundingClientRect();
      if (event.clientY < rect.top + 30) panel.scrollTop -= 12;
      else if (event.clientY > rect.bottom - 30) panel.scrollTop += 12;
    }
    const under = document.elementFromPoint(event.clientX, event.clientY);
    if (!under) return;
    if (type === 'group') {
      const target = under.closest('[data-nav-group]');
      if (!target || target === el) return;
      const container = el.parentElement;
      if (!container || target.parentElement !== container) return;
      const rect = target.getBoundingClientRect();
      const before = event.clientY < rect.top + rect.height / 2;
      container.insertBefore(el, before ? target : target.nextSibling);
    } else {
      const target = under.closest('[data-nav-item]');
      if (!target || target === el) return;
      const container = el.parentElement;
      if (!container || target.parentElement !== container) return;
      const rect = target.getBoundingClientRect();
      const before = event.clientY < rect.top + rect.height / 2;
      container.insertBefore(el, before ? target : target.nextSibling);
    }
  }

  function endNavDrag() {
    if (!navDrag) return;
    navDrag.el.classList.remove('le-nav-dragging');
    navDrag = null;
    document.removeEventListener('pointermove', onNavDragMove);
    updateResetMenuButton();
    commitEditorHistory();
    setStatus('Susunan menu diperbarui. Klik Simpan untuk menerbitkan.');
  }

  function isIconElement(el) {
    if (!el || el.dataset.leScope === 'nav') return false;
    if (el.tagName === 'IMG') return true;
    const text = el.textContent.trim();
    if (!text || text.length > 4) return false;
    return el.matches(
      '.font-jp, [class*="text-2xl"], [class*="text-3xl"], [class*="text-4xl"], [class*="text-5xl"], [class*="text-6xl"]'
    );
  }

  function showFloatTools(el) {
    if (!ui || !ui.float) return;
    if (!editing || !selectedEl || (el && el.dataset.leScope === 'nav')) {
      ui.float.hidden = true;
      return;
    }
    ui.float.hidden = false;
    repositionFloatTools();
  }

  function repositionFloatTools() {
    if (!ui || !ui.float || ui.float.hidden || !selectedEl) return;
    const rect = selectedEl.getBoundingClientRect();
    if (!rect.width && !rect.height) {
      ui.float.hidden = true;
      return;
    }
    if (rect.bottom < 0 || rect.top > window.innerHeight) {
      ui.float.hidden = true;
      return;
    }
    const top = rect.top > 32 ? rect.top - 26 : rect.bottom + 4;
    const panelLeft = ui.panel && !ui.panel.hidden ? ui.panel.getBoundingClientRect().left : window.innerWidth;
    const left = Math.max(4, Math.min(panelLeft - 96, rect.right - 88));
    ui.float.style.top = `${Math.max(4, top)}px`;
    ui.float.style.left = `${left}px`;
    updateResizeHandles();
    renderMeasure();
  }

  function snapshotPagePosition(el) {
    if (!el || pageOriginalPositions.has(el)) return;
    const parent = el.parentElement;
    if (!parent) return;
    const next = el.nextElementSibling;
    pageOriginalPositions.set(el, { parent, nextEl: next || null });
  }

  function restorePagePositions() {
    [...pageOriginalPositions.entries()].reverse().forEach(([el, pos]) => {
      if (!el.isConnected || !pos.parent || !pos.parent.isConnected) return;
      const target = pos.nextEl;
      if (target && target.isConnected && target.parentElement === pos.parent) {
        pos.parent.insertBefore(el, target);
      } else {
        pos.parent.appendChild(el);
      }
    });
    pageOriginalPositions.clear();
  }

  function startPageDrag(event) {
    const el = pageDragTarget();
    if (!editing || !el) return;
    event.preventDefault();
    event.stopPropagation();
    snapshotPagePosition(el);
    pageDrag = { el, pointerId: event.pointerId };
    el.classList.add('le-nav-dragging');
    document.addEventListener('pointermove', onPageDragMove);
    document.addEventListener('pointerup', endPageDrag, { once: true });
    document.addEventListener('pointercancel', endPageDrag, { once: true });
  }

  function pageDragTarget(el = selectedEl) {
    if (!el || el.dataset.leScope === 'nav') return null;
    return el.closest('[data-le-block], [data-le-drag-block], article, .card, .hcard, .nb-card, .nb-card-sm, li, tr, .row') || el;
  }

  let freeMoveDrag = null;
  let resizeDrag = null;

  function startFreeMove(event) {
    if (!editing || !selectedEls.size) return;
    event.preventDefault();
    event.stopPropagation();
    const starts = new Map();
    selectedEls.forEach((el) => {
      if (el.dataset.leScope === 'nav') return;
      const draft = ensureStyleDraft(el);
      starts.set(el, parseTranslate(draft.props.translate));
    });
    if (!starts.size) return;
    freeMoveDrag = {
      el: selectedEl,
      x: event.clientX,
      y: event.clientY,
      starts,
      rect: selectedEl ? selectedEl.getBoundingClientRect() : null,
      targets: selectedEl ? snapTargetsFor(selectedEl, 320) : [],
      slot: null,
    };
    if (selectedEl) gapNeighborCache = { el: selectedEl, rects: freeMoveDrag.targets };
    document.addEventListener('pointermove', onFreeMove);
    document.addEventListener('pointerup', endFreeMove, { once: true });
    document.addEventListener('pointercancel', endFreeMove, { once: true });
  }

  function onFreeMove(event) {
    if (!freeMoveDrag) return;
    let dx = event.clientX - freeMoveDrag.x;
    let dy = event.clientY - freeMoveDrag.y;
    // Selaraskan ke elemen lain dari posisi mentah pointer, bukan posisi hasil
    // snap sebelumnya, supaya elemen tidak tertahan di satu sisi.
    if (selectedEl && !event.altKey && freeMoveDrag.starts.has(selectedEl)) {
      const base = freeMoveDrag.rect;
      const raw = {
        left: base.left + dx, top: base.top + dy,
        right: base.right + dx, bottom: base.bottom + dy,
        width: base.width, height: base.height,
      };
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        const snap = snapBox(raw, freeMoveDrag.targets);
        const lines = [];
        if (snap.x) { dx += snap.x.delta; lines.push({ axis: 'x', pos: snap.x.pos }); }
        if (snap.y) { dy += snap.y.delta; lines.push({ axis: 'y', pos: snap.y.pos }); }
        showGuides(lines);
      } else {
        hideGuides();
      }
    } else {
      hideGuides();
    }
    freeMoveDrag.starts.forEach((start, el) => {
      applyDraftStyle(el, 'translate', `${start.x + dx}px ${start.y + dy}px`);
    });
    // Geser bebas yang dilepas di container flex/grid lain ikut masuk susunan
    // (reflow), bukan cuma translate yang menyisakan ruang kosong di asalnya.
    freeMoveDrag.slot = null;
    if (selectedEls.size === 1 && selectedEl) {
      const slot = dropSlotAt(event.clientX, event.clientY, selectedEl);
      if (slot && slot.parent !== selectedEl.parentElement) freeMoveDrag.slot = slot;
    }
    showGapGuides(selectedEl, freeMoveDrag.targets);
    repositionFloatTools();
  }

  function endFreeMove() {
    if (!freeMoveDrag) return;
    const drag = freeMoveDrag;
    freeMoveDrag = null;
    hideGuides();
    gapNeighborCache = { el: null, rects: [] };
    document.removeEventListener('pointermove', onFreeMove);
    const el = drag.el;
    if (drag.slot && el && el.isConnected) {
      const { parent, node, before } = drag.slot;
      snapshotPagePosition(el);
      parent.insertBefore(el, before && node ? node : node ? node.nextSibling : null);
      applyDraftStyle(el, 'translate', '');
      recordPageMove(el);
      setStatus('Posisi elemen diperbarui. Klik Simpan untuk menerbitkan.');
      repositionFloatTools();
    } else {
      setStatus('Posisi bebas diperbarui. Klik Simpan untuk menerbitkan.');
    }
    commitEditorHistory();
    if (selectedEl) syncBoxControls(selectedEl);
    renderMeasure();
  }

  const PANEL_POS_KEY = 'nihongo_le_panel_pos_v1';
  let panelDrag = null;

  function clampPanelPos(left, top) {
    const width = (ui && ui.panel && ui.panel.offsetWidth) || 340;
    const height = (ui && ui.panel && ui.panel.offsetHeight) || 420;
    // Boleh digeser hampir keluar layar asal sebagian header tetap terlihat,
    // supaya panel bisa disingkirkan saat mengedit di HP.
    const keep = 64;
    return {
      left: Math.max(keep - width, Math.min(left, window.innerWidth - keep)),
      top: Math.max(0, Math.min(top, window.innerHeight - keep)),
    };
  }

  function panelBaseWidth() {
    return Math.min(352, window.innerWidth - 16);
  }

  function applyPanelPos(pos) {
    if (!ui || !ui.panel) return;
    // Lebar eksplisit: tanpa ini, panel yang digeser keluar layar ikut melebar
    // karena CSS memakai left+right otomatis di HP.
    if (!ui.panel.classList.contains('is-min')) {
      ui.panel.style.width = `${Math.round(panelBaseWidth())}px`;
    } else {
      ui.panel.style.width = 'max-content';
    }
    ui.panel.style.left = `${Math.round(pos.left)}px`;
    ui.panel.style.top = `${Math.round(pos.top)}px`;
    // Tema aplikasi memakai bottom !important; timpa dengan prioritas yang sama
    // supaya top+left yang dipakai dan tinggi panel tidak terjepit.
    ui.panel.style.setProperty('right', 'auto', 'important');
    ui.panel.style.setProperty('bottom', 'auto', 'important');
  }

  function loadPanelPos() {
    try {
      const raw = localStorage.getItem(PANEL_POS_KEY);
      if (!raw) return;
      const pos = JSON.parse(raw);
      if (pos && Number.isFinite(pos.left) && Number.isFinite(pos.top)) {
        applyPanelPos(clampPanelPos(pos.left, pos.top));
      }
    } catch {}
  }

  function savePanelPos() {
    if (!ui || !ui.panel) return;
    const rect = ui.panel.getBoundingClientRect();
    try {
      localStorage.setItem(PANEL_POS_KEY, JSON.stringify({ left: Math.round(rect.left), top: Math.round(rect.top) }));
    } catch {}
  }

  function resetPanelPos() {
    if (!ui || !ui.panel) return;
    ui.panel.style.left = '';
    ui.panel.style.top = '';
    ui.panel.style.removeProperty('right');
    ui.panel.style.removeProperty('bottom');
    ui.panel.style.width = '';
    try {
      localStorage.removeItem(PANEL_POS_KEY);
    } catch {}
    setStatus('Posisi panel dikembalikan.');
  }

  // Ciutkan panel jadi tinggal header, supaya halaman di HP tidak tertutup.
  function setPanelMin(min) {
    if (!ui || !ui.panel) return;
    ui.panel.classList.toggle('is-min', Boolean(min));
    if (ui.min) {
      ui.min.textContent = min ? '+' : '\u2212';
      ui.min.setAttribute('aria-expanded', String(!min));
      const label = min ? 'Buka panel' : 'Ciutkan panel';
      ui.min.setAttribute('aria-label', label);
      ui.min.title = label;
    }
    ui.panel.style.width = min ? 'max-content' : `${Math.round(panelBaseWidth())}px`;
    if (ui.panel.style.left) {
      const left = parseFloat(ui.panel.style.left) || 0;
      const top = parseFloat(ui.panel.style.top) || 0;
      if (min) {
        applyPanelPos(clampPanelPos(left, top));
      } else {
        const width = ui.panel.offsetWidth || panelBaseWidth();
        const height = ui.panel.offsetHeight || 400;
        applyPanelPos({
          left: Math.max(8, Math.min(left, window.innerWidth - width - 8)),
          top: Math.max(8, Math.min(top, window.innerHeight - Math.min(height, window.innerHeight - 16) - 8)),
        });
      }
    }
  }

  function startPanelDrag(event) {
    if (!ui || !ui.panel || event.target.closest('button')) return;
    event.preventDefault();
    event.stopPropagation();
    const rect = ui.panel.getBoundingClientRect();
    panelDrag = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
    ui.head.classList.add('is-dragging');
    document.addEventListener('pointermove', onPanelDrag);
    document.addEventListener('pointerup', endPanelDrag, { once: true });
    document.addEventListener('pointercancel', endPanelDrag, { once: true });
  }

  function onPanelDrag(event) {
    if (!panelDrag) return;
    applyPanelPos(clampPanelPos(panelDrag.left + (event.clientX - panelDrag.x), panelDrag.top + (event.clientY - panelDrag.y)));
  }

  function endPanelDrag() {
    if (!panelDrag) return;
    panelDrag = null;
    if (ui && ui.head) ui.head.classList.remove('is-dragging');
    document.removeEventListener('pointermove', onPanelDrag);
    savePanelPos();
  }

  function startResize(event) {
    const el = selectedEl;
    if (!editing || !el || el.dataset.leScope === 'nav') return;
    event.preventDefault();
    event.stopPropagation();
    const rect = el.getBoundingClientRect();
    resizeDrag = {
      el,
      x: event.clientX,
      y: event.clientY,
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    };
    gapNeighborCache = { el, rects: snapTargetsFor(el, 360) };
    document.addEventListener('pointermove', onResizeMove);
    document.addEventListener('pointerup', endResize, { once: true });
    document.addEventListener('pointercancel', endResize, { once: true });
  }

  function onResizeMove(event) {
    if (!resizeDrag) return;
    const el = resizeDrag.el;
    let width = Math.max(24, resizeDrag.width + (event.clientX - resizeDrag.x));
    let height = Math.max(16, resizeDrag.height + (event.clientY - resizeDrag.y));
    applyDraftStyle(el, 'width', `${Math.round(width)}px`);
    applyDraftStyle(el, 'height', `${Math.round(height)}px`);
    if (!event.altKey) {
      const rect = el.getBoundingClientRect();
      const targets = snapTargetsFor(el);
      const lines = [];
      const sx = nearestEdge(rect.right, targets, 'x');
      if (sx) { width += sx.delta; lines.push({ axis: 'x', pos: sx.pos }); }
      const sy = nearestEdge(rect.bottom, targets, 'y');
      if (sy) { height += sy.delta; lines.push({ axis: 'y', pos: sy.pos }); }
      if (lines.length) {
        applyDraftStyle(el, 'width', `${Math.round(Math.max(24, width))}px`);
        applyDraftStyle(el, 'height', `${Math.round(Math.max(16, height))}px`);
      }
      showGuides(lines);
    } else {
      hideGuides();
    }
    syncBoxControls(el);
    repositionFloatTools();
  }

  function endResize() {
    if (!resizeDrag) return;
    resizeDrag = null;
    hideGuides();
    gapNeighborCache = { el: null, rects: [] };
    document.removeEventListener('pointermove', onResizeMove);
    commitEditorHistory();
    setStatus('Ukuran diperbarui. Klik Simpan untuk menerbitkan.');
    renderMeasure();
  }

  function updateResizeHandles() {
    if (!ui || !ui.resizeLayer) return;
    if (!editing || !selectedEl || selectedEl.dataset.leScope === 'nav' || selectedEls.size > 1) {
      ui.resizeLayer.hidden = true;
      return;
    }
    const rect = selectedEl.getBoundingClientRect();
    if (!rect.width && !rect.height) {
      ui.resizeLayer.hidden = true;
      return;
    }
    const points = {
      nw: [rect.left, rect.top],
      n: [rect.left + rect.width / 2, rect.top],
      ne: [rect.right, rect.top],
      e: [rect.right, rect.top + rect.height / 2],
      se: [rect.right, rect.bottom],
      s: [rect.left + rect.width / 2, rect.bottom],
      sw: [rect.left, rect.bottom],
      w: [rect.left, rect.top + rect.height / 2],
    };
    ui.resizeLayer.querySelectorAll('[data-dir]').forEach((handle) => {
      const point = points[handle.dataset.dir];
      if (!point) return;
      handle.style.left = `${Math.round(point[0])}px`;
      handle.style.top = `${Math.round(point[1])}px`;
    });
    ui.resizeLayer.hidden = false;
  }

  function startResizeDir(event) {
    const el = selectedEl;
    if (!editing || !el || el.dataset.leScope === 'nav' || selectedEls.size > 1) return;
    event.preventDefault();
    event.stopPropagation();
    const rect = el.getBoundingClientRect();
    const draft = ensureStyleDraft(el);
    resizeDrag = {
      el,
      dir: event.currentTarget.dataset.dir,
      x: event.clientX,
      y: event.clientY,
      width: rect.width,
      height: rect.height,
      offset: parseTranslate(draft.props.translate),
    };
    gapNeighborCache = { el, rects: snapTargetsFor(el, 360) };
    document.addEventListener('pointermove', onResizeDirMove);
    document.addEventListener('pointerup', endResizeDir, { once: true });
    document.addEventListener('pointercancel', endResizeDir, { once: true });
  }

  function onResizeDirMove(event) {
    if (!resizeDrag || !resizeDrag.dir) return;
    const dir = resizeDrag.dir;
    const dx = event.clientX - resizeDrag.x;
    const dy = event.clientY - resizeDrag.y;
    let width = resizeDrag.width;
    let height = resizeDrag.height;
    let offsetX = resizeDrag.offset.x;
    let offsetY = resizeDrag.offset.y;
    if (dir.includes('e')) width = resizeDrag.width + dx;
    if (dir.includes('w')) {
      width = resizeDrag.width - dx;
      offsetX = resizeDrag.offset.x + dx;
    }
    if (dir.includes('s')) height = resizeDrag.height + dy;
    if (dir.includes('n')) {
      height = resizeDrag.height - dy;
      offsetY = resizeDrag.offset.y + dy;
    }
    width = Math.max(24, width);
    height = Math.max(16, height);
    if (dir.includes('e') || dir.includes('w')) {
      applyDraftStyle(resizeDrag.el, 'width', `${Math.round(width)}px`);
    }
    if (dir.includes('n') || dir.includes('s')) {
      applyDraftStyle(resizeDrag.el, 'height', `${Math.round(height)}px`);
    }
    if (dir.includes('w') || dir.includes('n')) {
      applyDraftStyle(resizeDrag.el, 'translate', `${Math.round(offsetX)}px ${Math.round(offsetY)}px`);
    }
    // Selaraskan sisi yang sedang digeser ke elemen lain (Alt mematikan).
    if (!event.altKey) {
      const rect = resizeDrag.el.getBoundingClientRect();
      const targets = snapTargetsFor(resizeDrag.el);
      const lines = [];
      if (dir.includes('e')) {
        const s = nearestEdge(rect.right, targets, 'x');
        if (s) { width += s.delta; lines.push({ axis: 'x', pos: s.pos }); }
      }
      if (dir.includes('w')) {
        const s = nearestEdge(rect.left, targets, 'x');
        if (s) { offsetX += s.delta; width -= s.delta; lines.push({ axis: 'x', pos: s.pos }); }
      }
      if (dir.includes('s')) {
        const s = nearestEdge(rect.bottom, targets, 'y');
        if (s) { height += s.delta; lines.push({ axis: 'y', pos: s.pos }); }
      }
      if (dir.includes('n')) {
        const s = nearestEdge(rect.top, targets, 'y');
        if (s) { offsetY += s.delta; height -= s.delta; lines.push({ axis: 'y', pos: s.pos }); }
      }
      if (lines.length) {
        width = Math.max(24, width);
        height = Math.max(16, height);
        if (dir.includes('e') || dir.includes('w')) applyDraftStyle(resizeDrag.el, 'width', `${Math.round(width)}px`);
        if (dir.includes('n') || dir.includes('s')) applyDraftStyle(resizeDrag.el, 'height', `${Math.round(height)}px`);
        if (dir.includes('w') || dir.includes('n')) applyDraftStyle(resizeDrag.el, 'translate', `${Math.round(offsetX)}px ${Math.round(offsetY)}px`);
      }
      showGuides(lines);
    } else {
      hideGuides();
    }
    syncBoxControls(resizeDrag.el);
    repositionFloatTools();
    updateResizeHandles();
  }

  function endResizeDir() {
    if (!resizeDrag) return;
    resizeDrag = null;
    hideGuides();
    gapNeighborCache = { el: null, rects: [] };
    document.removeEventListener('pointermove', onResizeDirMove);
    updateResizeHandles();
    commitEditorHistory();
    setStatus('Ukuran diperbarui. Klik Simpan untuk menerbitkan.');
    renderMeasure();
  }

  function normalizeSizeValue(raw) {
    const value = String(raw == null ? '' : raw).trim();
    if (!value || value.toLowerCase() === 'auto') return '';
    return /^\d+(\.\d+)?$/.test(value) ? `${value}px` : value;
  }

  function pxNumber(value) {
    const match = String(value || '').match(/^(-?\d+(?:\.\d+)?)px$/);
    return match ? String(Math.round(Number(match[1]))) : '';
  }

  function syncBoxControls(el) {
    if (!ui || !el || el.dataset.leScope === 'nav') return;
    const computed = getComputedStyle(el);
    const draft = styleDraft.get(styleKeyOf(el));
    const props = draft ? draft.props : {};
    const read = (prop) => (props[prop] != null ? props[prop] : computed[prop]);
    ui.sizeW.value = props.width || '';
    ui.sizeH.value = props.height || '';
    ui.padT.value = pxNumber(read('paddingTop'));
    ui.padR.value = pxNumber(read('paddingRight'));
    ui.padB.value = pxNumber(read('paddingBottom'));
    ui.padL.value = pxNumber(read('paddingLeft'));
    ui.radius.value = String(Math.min(48, parseInt(read('borderRadius'), 10) || 0));
    ui.opacity.value = String(Math.round((parseFloat(read('opacity')) || 1) * 100));
    ui.borderW.value = pxNumber(read('borderWidth')) || '0';
    ui.borderC.value = toHexColor(props.borderColor || computed.borderColor);
  }

  function closeContextMenu() {
    if (!ui || !ui.ctx) return;
    ui.ctx.hidden = true;
    ui.ctx.innerHTML = '';
  }

  function openContextMenu(x, y, el) {
    if (!ui || !ui.ctx || !el) return;
    const ctx = ui.ctx;
    ctx.innerHTML = '';

    const label = document.createElement('div');
    label.className = 'le-ctx-label';
    label.textContent = 'Atur elemen';
    ctx.appendChild(label);

    const item = (text, action, opts) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      if (opts && opts.danger) b.classList.add('le-ctx-danger');
      if (opts && opts.disabled) b.disabled = true;
      b.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        closeContextMenu();
        action();
      });
      ctx.appendChild(b);
      return b;
    };
    const sep = () => ctx.appendChild(document.createElement('hr'));

    item('Undo', undoEditor, { disabled: historyIndex <= 0 });
    item('Redo', redoEditor, { disabled: historyIndex >= historyStack.length - 1 });
    sep();

    if (el.dataset.leKind === 'text') {
      item('Edit teks', () => { selectElement(el); el.focus(); });
    }
    if (el.dataset.leKind === 'img') {
      item('Ganti gambar', () => { selectElement(el); });
    }

    const computed = getComputedStyle(el);
    const hasBorder = ['Top', 'Right', 'Bottom', 'Left'].some((side) => parseFloat(computed[`border${side}Width`]) > 0);
    if (hasBorder) {
      item('Hapus garis samar', () => {
        selectElement(el);
        setStyleProp('borderWidth', '0px');
        if (ui.borderW) ui.borderW.value = '0';
        setStatus('Garis elemen dihapus. Klik Simpan untuk menerbitkan.');
      });
    }
    const block = pageDragTarget(el) || el;
    const parent = block.parentElement;
    const canUp = Boolean(parent && block.previousElementSibling);
    const canDown = Boolean(parent && block.nextElementSibling);
    sep();
    item('Pindah ke atas', () => moveElementBy(el, -1), { disabled: !canUp });
    item('Pindah ke bawah', () => moveElementBy(el, 1), { disabled: !canDown });

    sep();
    item('Sembunyikan elemen', () => { selectElement(el); deleteSelectedElement(); }, { danger: true });
    const hasHidden = document.querySelectorAll('[data-le-hidden="1"]').length > 0;
    item('Tampilkan elemen tersembunyi', () => restorePageHidden(), { disabled: !hasHidden });

    sep();
    item('Tutup menu', () => {});

    ctx.hidden = false;
    ctx.style.left = '0px';
    ctx.style.top = '0px';
    const rect = ctx.getBoundingClientRect();
    const left = Math.max(8, Math.min(x, window.innerWidth - rect.width - 8));
    const top = Math.max(8, Math.min(y, window.innerHeight - rect.height - 8));
    ctx.style.left = `${left}px`;
    ctx.style.top = `${top}px`;
  }

  function recordPageMove(el) {
    if (!el || !el.parentElement) return;
    const key = moveKey(el);
    const parent = moveKey(el.parentElement);
    const next = el.nextElementSibling;
    pageMoveLog = pageMoveLog.filter((move) => move.key !== key);
    pageMoveLog.push({ key, parent, before: next ? moveKey(next) : '' });
  }

  function moveElementBy(el, dir) {
    const block = pageDragTarget(el);
    if (!block) return;
    const parent = block.parentElement;
    if (!parent) return;
    const sibling = dir < 0 ? block.previousElementSibling : block.nextElementSibling;
    if (!sibling) return;
    snapshotPagePosition(block);
    if (dir < 0) parent.insertBefore(block, sibling);
    else parent.insertBefore(sibling, block);

    recordPageMove(block);
    commitEditorHistory();
    setStatus(dir < 0 ? 'Elemen dipindah ke atas. Klik Simpan.' : 'Elemen dipindah ke bawah. Klik Simpan.');
    if (selectedEl) showFloatTools(selectedEl);
  }

  // Container flex/grid yang boleh menerima elemen. Flex-wrap dan grid
  // dianggap wadah; flex baris biasa hanya jika punya >=3 item (toolbar).
  function isDropContainer(el) {
    if (!(el instanceof Element) || el === document.body || el === document.documentElement) return false;
    if (el.closest('.le-panel, .le-fab, .le-float, .le-toast, .le-ctx, [data-le-ui]')) return false;
    if (el.matches('button, a, p, span, label, strong, em, svg, h1, h2, h3, h4, h5, h6')) return false;
    if (el.closest('button, a')) return false;
    const style = getComputedStyle(el);
    if (/grid/.test(style.display)) return true;
    if (/flex/.test(style.display)) {
      return (style.flexWrap && style.flexWrap !== 'nowrap') || el.children.length >= 3;
    }
    return false;
  }

  function dropSlotIn(container, x, y, el) {
    const kids = [...container.children].filter((child) => {
      if (child === el || child.contains(el)) return false;
      if (child.closest('.le-panel, .le-fab, .le-float, .le-toast, .le-ctx, [data-le-ui]')) return false;
      const style = getComputedStyle(child);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });
    if (!kids.length) return { parent: container, node: null, before: false };
    let best = null;
    let bestDist = Infinity;
    for (const child of kids) {
      const rect = child.getBoundingClientRect();
      if (!rect.width && !rect.height) continue;
      const dx = x < rect.left ? rect.left - x : x > rect.right ? x - rect.right : 0;
      const dy = y < rect.top ? rect.top - y : y > rect.bottom ? y - rect.bottom : 0;
      const dist = dx * dx + dy * dy;
      if (dist < bestDist) {
        bestDist = dist;
        best = child;
      }
    }
    if (!best) return { parent: container, node: null, before: false };
    const rect = best.getBoundingClientRect();
    const style = getComputedStyle(container);
    const horizontal = /grid/.test(style.display)
      ? true
      : /^row/.test(style.flexDirection || 'row');
    const before = horizontal
      ? x < rect.left + rect.width / 2
      : y < rect.top + rect.height / 2;
    return { parent: container, node: best, before };
  }

  // Cari container layout terdekat dari titik pointer, supaya drag lintas
  // parent (mis. header ke baris tombol) nempatin slot otomatis.
  function dropSlotAt(x, y, el) {
    const stack = document.elementsFromPoint(x, y);
    for (const under of stack) {
      if (!(under instanceof Element)) continue;
      if (under === el || el.contains(under)) continue;
      if (under.closest('.le-panel, .le-fab, .le-float, .le-toast, .le-ctx, [data-le-ui]')) continue;
      let node = under;
      while (node && node !== document.body && node !== document.documentElement) {
        if (node !== el && !el.contains(node) && isDropContainer(node)) {
          return dropSlotIn(node, x, y, el);
        }
        const parent = node.parentElement;
        if (!parent || parent === el || el.contains(parent)) break;
        if (isDropContainer(parent)) return dropSlotIn(parent, x, y, el);
        node = parent;
      }
    }
    return null;
  }

  function onPageDragMove(event) {
    if (!pageDrag) return;
    const el = pageDrag.el;
    const slot = dropSlotAt(event.clientX, event.clientY, el);
    if (!slot) return;
    const { parent, node, before } = slot;
    parent.insertBefore(el, before && node ? node : node ? node.nextSibling : null);
  }

  function endPageDrag() {
    if (!pageDrag) return;
    const el = pageDrag.el;
    el.classList.remove('le-nav-dragging');
    pageDrag = null;
    document.removeEventListener('pointermove', onPageDragMove);
    recordPageMove(el);
    repositionFloatTools();
    commitEditorHistory();
    setStatus('Posisi elemen diperbarui. Klik Simpan untuk menerbitkan.');
  }

  function navElements() {
    return [...document.querySelectorAll('[data-nav-text]')];
  }

  function applyNavOverrides(overrides) {
    const map = overrides && typeof overrides === 'object' ? overrides : {};

    // Kembalikan teks menu yang overridenya sudah dihapus (mis. setelah reset).
    navDefaults.forEach((original, id) => {
      if (!(`nav:${id}` in map)) {
        const el = navElements().find((node) => node.dataset.navText === id);
        if (el) el.textContent = original;
        navDefaults.delete(id);
      }
    });

    navElements().forEach((el) => {
      const id = el.dataset.navText;
      if (!id) return;
      if (!navDefaults.has(id)) navDefaults.set(id, el.textContent);
      const entry = map[`nav:${id}`];
      if (entry) el.textContent = String(entry.value == null ? '' : entry.value);
      else if (navDefaults.has(id)) el.textContent = navDefaults.get(id);
    });

    const layout = navLayoutFromOverrides(map);
    const navGroups = document.querySelectorAll('[data-nav-group]');
    const onlyLainnya = navGroups.length === 1 && navGroups[0].dataset.navGroup === 'lainnya';
    if (!onlyLainnya) {
      applyNavOrder(layout.order);
      applyNavHidden(layout);
    }

    navApplied = map;
    updateResetMenuButton();
    if (editing) decorateNavEditing();
  }

  function clearEarlyGuard(which) {
    try {
      if (window.__leGuard) window.__leGuard.clear(which);
    } catch {}
  }

  async function fetchContent(pageId) {
    try {
      const res = await fetch(apiUrl(`/api/content?page=${encodeURIComponent(pageId)}`), {
        cache: 'no-store',
      });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.overrides) return;
      if (pageId === NAV_PAGE) {
        applyNavOverrides(data.overrides);
        writeCache(NAV_PAGE, data.overrides);
        clearEarlyGuard('nav');
      } else {
        applyOverrides(data.overrides);
        writeCache(pageId, data.overrides);
        clearEarlyGuard('page');
      }
    } catch {}
  }

  // =========================================================================
  // Deteksi admin
  // =========================================================================
  async function checkAdmin() {
    const token = getToken();
    if (!token) {
      adminUser = null;
      lastToken = '__none__';
      if (ui) ui.fab.hidden = true;
      unmountAdminMenuEntry();
      return;
    }
    if (token === lastToken) {
      if (ui) ui.fab.hidden = true;
      if (editing && ui) {
        document.body.classList.add('le-editing');
        if (!ui.panel.isConnected) {
          document.body.append(ui.fab, ui.panel, ui.toast, ui.float, ui.resizeLayer, ui.ctx);
        }
      }
      if (adminUser) mountAdminMenuEntry();
      return;
    }
    try {
      const res = await fetch(apiUrl('/api/auth/me'), {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (!res.ok) return;
      const data = await res.json();
      lastToken = token;
      adminUser = data && data.canEdit ? data.user || {} : null;
      if (ui) ui.fab.hidden = true;
      if (adminUser) mountAdminMenuEntry();
      else unmountAdminMenuEntry();
    } catch {}
  }

  function mountAdminMenuEntry() {
    if (!adminUser) return;
    // Mode edit hanya lewat panel admin; di halaman publik cuma tautan ke panel.
    document.querySelectorAll('#navBurgerPanel').forEach((panel) => {
      panel.querySelectorAll('[data-le-menu-edit]').forEach((el) => el.remove());
      if (panel.querySelector('[data-le-menu-admin]')) return;
      const link = document.createElement('a');
      const slug = location.pathname.replace(/\.html?$/i, '').replace(/^\/+|\/+$/g, '');
      link.href = slug ? `admin.html?page=${encodeURIComponent(slug)}` : 'admin.html';
      link.dataset.leMenuAdmin = '1';
      link.textContent = 'Panel admin';
      link.style.cssText = [
        'display:flex',
        'width:100%',
        'align-items:center',
        'justify-content:center',
        'gap:6px',
        'padding:8px 10px',
        'border:1px solid var(--nb-border, #18181b)',
        'border-radius:6px',
        'background:var(--nb-blue, #2563eb)',
        'color:#fff',
        'font:700 12px/1.2 Geist, system-ui, sans-serif',
        'text-decoration:none',
      ].join(';');
      const progress = panel.querySelector('#navProgressLink');
      if (progress && progress.parentElement === panel) panel.insertBefore(link, progress);
      else panel.appendChild(link);
    });
  }

  function unmountAdminMenuEntry() {
    document.querySelectorAll('[data-le-menu-edit], [data-le-menu-admin]').forEach((el) => el.remove());
  }

  // =========================================================================
  // UI
  // =========================================================================
  const CSS = `
    .le-fab {
      position: fixed; left: 16px; bottom: 16px; z-index: 9998;
      display: inline-flex; align-items: center; gap: 8px;
      width: max-content; max-width: calc(100vw - 24px);
      padding: 10px 14px; border: 1.5px solid #18181b; border-radius: 8px;
      background: #2563eb; color: #fff; font: 700 13px/1 'Archivo', system-ui, sans-serif;
      cursor: pointer; box-shadow: 3px 3px 0 #18181b;
    }
    .le-fab:hover { transform: translate(-1px, -1px); box-shadow: 4px 4px 0 #18181b; }
    .le-fab[hidden] { display: none !important; }
    .le-fab svg { width: 15px; height: 15px; }
    .le-panel {
      position: fixed; right: 16px; bottom: 16px; z-index: 10000;
      width: min(340px, calc(100vw - 24px)); max-height: calc(100vh - 32px);
      display: flex; flex-direction: column; overflow: hidden;
      background: #fff; color: #18181b; border: 2px solid #18181b; border-radius: 12px;
      box-shadow: 5px 5px 0 rgba(24,24,27,.9);
      font: 500 13px/1.4 'Archivo', system-ui, sans-serif;
    }
    .le-panel[hidden] { display: none; }
    .le-panel.is-min { width: max-content; max-width: calc(100vw - 24px); }
    .le-panel.is-min .le-body,
    .le-panel.is-min .le-foot,
    .le-panel.is-min .le-status { display: none; }
    .le-panel.is-min .le-head { border-bottom: 0; }
    .le-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 14px; background: #fde047; border-bottom: 2px solid #18181b; cursor: grab; touch-action: none; }
    .le-head.is-dragging { cursor: grabbing; }
    .le-head .le-head-grip { font: 700 14px/1 'JetBrains Mono', monospace; opacity: .55; margin-right: 2px; }
    .le-head b { font-size: 14px; font-weight: 800; }
    .le-head small { display: block; font: 600 10px/1.2 'JetBrains Mono', monospace; text-transform: uppercase; letter-spacing: .05em; opacity: .65; }
    .le-x, .le-min { width: 28px; height: 28px; border: 1.5px solid #18181b; border-radius: 6px; background: #fff; font: 800 14px/1 sans-serif; cursor: pointer; }
    .le-hist { display: flex; gap: 4px; margin-left: auto; margin-right: 6px; }
    .le-hist button {
      width: 28px; height: 28px; border: 1.5px solid #18181b; border-radius: 6px;
      background: #fff; color: #18181b; font: 700 15px/1 sans-serif; cursor: pointer;
    }
    .le-hist button:hover { background: #f4f4f5; }
    .le-hist button:disabled { opacity: .35; cursor: default; }
    .le-body {
      overflow-x: hidden; padding: 12px 14px; overflow-y: auto; display: grid; gap: 10px; }
    .le-body > * { min-width: 0; }
    .le-hint { margin: 0; font-size: 12px; color: #52525b; }
    .le-reset-menu {
      justify-self: start; padding: 5px 8px; border: 1.5px dashed #b91c1c; border-radius: 5px;
      background: #fff; color: #b91c1c; font: 700 10.5px/1 'Archivo', sans-serif; cursor: pointer;
    }
    .le-reset-menu[hidden] { display: none; }
    .le-restore-menu {
      justify-self: start; padding: 5px 8px; border: 1.5px dashed #2563eb; border-radius: 5px;
      background: #fff; color: #1d4ed8; font: 700 10.5px/1 'Archivo', sans-serif; cursor: pointer;
    }
    .le-restore-menu[hidden] { display: none; }
    .le-restore-page {
      justify-self: start; padding: 5px 8px; border: 1.5px dashed #2563eb; border-radius: 5px;
      background: #fff; color: #1d4ed8; font: 700 10.5px/1 'Archivo', sans-serif; cursor: pointer;
    }
    .le-restore-page[hidden] { display: none; }
    .le-delete-el {
      justify-self: start; padding: 5px 8px; border: 1.5px solid #b91c1c; border-radius: 5px;
      background: #fff; color: #b91c1c; font: 700 10.5px/1 'Archivo', sans-serif; cursor: pointer;
    }
    .le-delete-el[hidden] { display: none; }
    .le-link-toggle {
      justify-self: start; padding: 5px 8px; border: 1.5px solid #2563eb; border-radius: 5px;
      background: #fff; color: #1d4ed8; font: 700 10.5px/1 'Archivo', sans-serif; cursor: pointer;
    }
    .le-link-toggle[hidden] { display: none; }
    .le-editing [data-nav-item].le-nav-movable,
    .le-editing [data-nav-group] > button.le-nav-movable { position: relative !important; padding-right: 48px !important; }
    .le-editing [data-nav-group] > button.le-nav-movable { padding-right: 52px !important; }
    .le-editing [data-nav-group] > button.le-nav-movable > svg { display: none !important; }
    .le-nav-tools {
      position: absolute; right: 3px; top: 50%; transform: translateY(-50%);
      display: inline-flex; align-items: center; gap: 2px; z-index: 5;
      opacity: .35; transition: opacity .15s;
    }
    .le-nav-movable:hover > .le-nav-tools,
    .le-nav-movable:focus-within > .le-nav-tools { opacity: 1; }
    @media (hover: none) { .le-nav-tools { opacity: 1; } }
    .le-editing [data-nav-group] > button.le-nav-movable .le-nav-tools { right: 5px; }
    .le-nav-grip, .le-nav-del {
      width: 19px; height: 19px; display: inline-flex; align-items: center; justify-content: center;
      border: 1.5px solid #18181b; border-radius: 4px; background: #fff; color: #18181b;
      font: 800 12px/1 'JetBrains Mono', monospace; cursor: grab; touch-action: none;
      box-shadow: 1px 1px 0 #18181b;
    }
    .le-nav-grip:active { cursor: grabbing; }
    .le-nav-del { color: #b91c1c; border-color: #b91c1c; cursor: pointer; font-size: 14px; }
    .le-nav-dragging { opacity: .45; outline: 2px dashed #2563eb; outline-offset: 2px; }
    .le-float {
      position: fixed; z-index: 10001; display: inline-flex; align-items: center; gap: 3px;
      padding: 2px; border: 1.5px solid #18181b; border-radius: 6px; background: #fff;
      box-shadow: 2px 2px 0 #18181b;
    }
    .le-float[hidden] { display: none !important; }
    .le-ctx {
      position: fixed; z-index: 10002; min-width: 190px; max-width: 260px;
      background: #fff; border: 1px solid #d4d4d8; border-radius: 8px;
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.14); padding: 5px;
      font: 500 12.5px/1.25 'Archivo', system-ui, sans-serif; color: #18181b;
    }
    .le-ctx[hidden] { display: none !important; }
    .le-ctx button {
      display: flex; width: 100%; align-items: center; gap: 8px;
      padding: 8px 9px; border: 0; border-radius: 5px; background: none;
      color: inherit; font: inherit; text-align: left; cursor: pointer;
    }
    .le-ctx button:hover { background: #f4f4f5; }
    .le-ctx button.le-ctx-danger { color: #b91c1c; }
    .le-ctx button[disabled] { opacity: .45; cursor: default; }
    .le-ctx hr { border: 0; border-top: 1px solid #e4e4e7; margin: 4px 2px; }
    .le-ctx .le-ctx-label { padding: 6px 9px 4px; font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #71717a; }
    .le-resize-layer { position: fixed; inset: 0; z-index: 9997; pointer-events: none; }
    .le-resize-layer[hidden] { display: none !important; }
    .le-guides { position: fixed; inset: 0; z-index: 9996; pointer-events: none; }
    .le-guides[hidden] { display: none !important; }
    .le-guide { position: fixed; background: #2563eb; opacity: .5; }
    .le-guide--x { width: 1px; top: 0; bottom: 0; }
    .le-guide--y { height: 1px; left: 0; right: 0; }
    .le-guides.is-strong .le-guide { opacity: .8; background: #f59e0b; }
    .le-gap-layer { position: fixed; inset: 0; z-index: 9998; pointer-events: none; }
    .le-gap-layer[hidden] { display: none !important; }
    .le-gap-line { position: fixed; background: #B42318; opacity: .9; }
    .le-gap-line[data-gap-line="left"],
    .le-gap-line[data-gap-line="right"] { height: 1px; }
    .le-gap-line[data-gap-line="top"],
    .le-gap-line[data-gap-line="bottom"] { width: 1px; }
    .le-gap-line[hidden], .le-gap-tag[hidden] { display: none !important; }
    .le-gap-tag {
      position: fixed;
      transform: translate(-50%, -50%);
      padding: 2px 6px;
      border-radius: 4px;
      background: #B42318;
      color: #FFFFFF;
      font: 600 9.5px/1.4 'Geist Mono', ui-monospace, monospace;
      white-space: nowrap;
      box-shadow: 0 1px 3px rgba(0, 0, 0, .18);
    }
    .le-rh {
      position: absolute; width: 10px; height: 10px; margin: 0; padding: 0;
      border: 1.5px solid #2563eb; border-radius: 2px; background: #fff;
      transform: translate(-50%, -50%); pointer-events: auto; touch-action: none;
      box-shadow: 0 0 0 1px #fff;
    }
    .le-rh[data-dir="n"], .le-rh[data-dir="s"] { cursor: ns-resize; }
    .le-rh[data-dir="e"], .le-rh[data-dir="w"] { cursor: ew-resize; }
    .le-rh[data-dir="nw"], .le-rh[data-dir="se"] { cursor: nwse-resize; }
    .le-rh[data-dir="ne"], .le-rh[data-dir="sw"] { cursor: nesw-resize; }
    .le-float-grip, .le-float-move, .le-float-resize, .le-float-del {
      width: 21px; height: 21px; display: inline-flex; align-items: center; justify-content: center;
      border: 1.5px solid #18181b; border-radius: 4px; background: #f4f4f5; color: #18181b;
      font: 800 12px/1 'JetBrains Mono', monospace; cursor: grab; touch-action: none;
    }
    .le-float-grip:active { cursor: grabbing; }
    .le-float-del { color: #b91c1c; border-color: #b91c1c; cursor: pointer; font-size: 15px; background: #fff; }
    @media (prefers-color-scheme: dark) {
      .le-float { background: #27272a; border-color: #e4e4e7; box-shadow: 2px 2px 0 #e4e4e7; }
    .le-float-grip, .le-float-move, .le-float-resize, .le-float-del { background: #3f3f46; color: #fafafa; border-color: #e4e4e7; }
      .le-float-del { color: #fca5a5; border-color: #fca5a5; background: #27272a; }
    }
    @media (prefers-color-scheme: dark) {
      .le-nav-grip, .le-nav-del { background: #27272a; color: #fafafa; border-color: #e4e4e7; box-shadow: 1px 1px 0 #e4e4e7; }
      .le-nav-del { color: #fca5a5; border-color: #fca5a5; }
    }
    .le-selected { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; padding: 7px 8px; border: 1.5px dashed #a1a1aa; border-radius: 6px; background: #f4f4f5; font-size: 11px; }
    .le-selected[hidden] { display: none; }
    .le-selected .le-tag { font: 800 10px/1 'JetBrains Mono', monospace; text-transform: uppercase; background: #2563eb; color: #fff; padding: 2px 5px; border-radius: 3px; }
    .le-selected code { font: 600 10px/1.3 'JetBrains Mono', monospace; color: #52525b; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; min-width: 0; flex: 1 1 auto; }
    .le-img-tools { display: grid; gap: 7px; }
    .le-img-tools[hidden] { display: none; }
    .le-img-tools label { display: grid; gap: 4px; font-size: 11px; font-weight: 700; }
    .le-img-tools input[type="url"] { width: 100%; padding: 7px 8px; border: 1.5px solid #18181b; border-radius: 6px; font: 500 12px/1.2 'JetBrains Mono', monospace; }
    .le-row { display: flex; gap: 6px; flex-wrap: wrap; }
    .le-row button { padding: 7px 10px; border: 1.5px solid #18181b; border-radius: 6px; background: #f4f4f5; font: 700 11px/1 'Archivo', sans-serif; cursor: pointer; }
    .le-row button:hover { background: #e4e4e7; }
    .le-upload-note { font-size: 10px; color: #71717a; }
    .le-quick { display: grid; grid-template-columns: 1fr 1fr 1.4fr; gap: 4px; }
    .le-quick[hidden] { display: none; }
    .le-quick button {
      min-height: 28px; padding: 4px 6px; border: 1.5px solid #18181b; border-radius: 6px;
      background: #fff; font: 700 10.5px/1 'Archivo', sans-serif; cursor: pointer;
    }
    .le-quick button:hover { background: #f4f4f5; }
    .le-quick .le-quick-line { grid-column: 1 / -1; }
    .le-style-tools { display: grid; gap: 8px; padding: 8px; border: 1.5px dashed #a1a1aa; border-radius: 6px; background: #fafafa; }
    .le-style-tools[hidden] { display: none; }
    .le-style-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .le-style-row label { flex: 1 1 120px; display: grid; gap: 4px; font-size: 11px; font-weight: 700; min-width: 0; }
    .le-style-tools input { min-width: 0; max-width: 100%; }
    .le-style-tools input[type="color"] { width: 100%; height: 30px; padding: 2px; border: 1.5px solid #18181b; border-radius: 6px; background: #fff; cursor: pointer; }
    .le-style-tools input[type="number"], .le-style-tools input[type="text"] { width: 100%; padding: 6px 7px; border: 1.5px solid #18181b; border-radius: 6px; font: 500 12px/1 'JetBrains Mono', monospace; }
    .le-style-pads { display: grid; grid-template-columns: 1fr 1fr; }
    .le-style-size input[type="range"] { width: 100%; }
    .le-style-size output { font: 700 10px/1 'JetBrains Mono', monospace; color: #52525b; }
    .le-style-align { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .le-style-tools .le-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
    .le-style-tools .le-row button { padding: 6px 4px; }
    .le-style-tools .le-row button[aria-pressed="true"] { background: #2563eb; color: #fff; border-color: #2563eb; }
    .le-foot { display: flex; align-items: center; gap: 6px; padding: 10px 14px; border-top: 1.5px solid #d4d4d8; background: #fafafa; flex-wrap: wrap; }
    .le-foot .le-spacer { flex: 1 1 auto; }
    .le-foot button { border: 1.5px solid #18181b; border-radius: 6px; padding: 8px 11px; font: 800 11.5px/1 'Archivo', sans-serif; cursor: pointer; }
    .le-foot .le-save { background: #2563eb; color: #fff; }
    .le-foot .le-cancel { background: #fff; color: #18181b; }
    .le-foot .le-reset { background: #fff; color: #b91c1c; border-color: #b91c1c; }
    .le-foot button:disabled { opacity: .55; cursor: progress; }
    .le-status { padding: 0 14px 10px; font-size: 11px; min-height: 0; color: #52525b; }
    .le-status:empty { padding-bottom: 0; }
    .le-status[data-tone="error"] { color: #b91c1c; font-weight: 700; }
    .le-status[data-tone="ok"] { color: #15803d; font-weight: 700; }
    .le-toast {
      position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%); z-index: 10001;
      background: #18181b; color: #fff; border: 1.5px solid #18181b; border-radius: 8px;
      padding: 10px 14px; font: 700 12.5px/1.3 'Archivo', sans-serif;
      box-shadow: 0 6px 24px rgba(0,0,0,.25); max-width: min(420px, calc(100vw - 32px));
    }
    .le-toast[hidden] { display: none; }
    body.le-editing [data-le-kind="text"] { outline: 2px dashed rgba(37,99,235,.75); outline-offset: 2px; border-radius: 3px; cursor: text; }
    body.le-editing [data-le-kind="text"]:hover { background: rgba(37,99,235,.07); }
    body.le-editing [data-le-kind="text"]:focus { outline: 2px solid #2563eb; background: #eff6ff; }
    body.le-editing [data-le-kind="img"] { outline: 3px dashed rgba(22,163,74,.8); outline-offset: 2px; cursor: pointer; }
    body.le-editing [data-le-kind="img"]:hover { outline-color: #2456C8; filter: brightness(.96); }
    body.le-editing [data-le-kind].le-selected { outline: 3px solid #f59e0b; background: rgba(253,224,71,.18); }
    body.le-editing .le-selected { outline: 3px solid #f59e0b; outline-offset: 2px; }
    body.le-editing [data-le-kind="text"]:empty::before { content: "Teks kosong"; opacity: .4; }
    @media (max-width: 520px) {
      .le-fab { left: 12px; bottom: 12px; padding: 9px 12px; font-size: 12px; }
      .le-panel { right: 8px; left: 8px; bottom: 8px; width: auto; max-height: calc(100vh - 16px); }
    }
    @media print { .le-fab, .le-panel, .le-toast, .le-float, .le-nav-tools { display: none !important; } }

    .le-hidden-box {
      display: grid;
      gap: 7px;
      padding: 9px;
      border: 1px dashed #D6DEE8;
      border-radius: 8px;
      background: #F7F9FB;
    }
    .le-hidden-box[hidden] { display: none; }
    .le-hidden-title {
      margin: 0;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: .05em;
      text-transform: uppercase;
      color: #4A5B6E;
    }
    .le-hidden-tabs { display: flex; gap: 4px; }
    .le-hidden-tab {
      flex: 1 1 0;
      padding: 5px 8px;
      border: 1px solid #D6DEE8;
      border-radius: 6px;
      background: #fff;
      color: #4A5B6E;
      font: 700 10.5px/1.2 'Geist', system-ui, sans-serif;
      cursor: pointer;
    }
    .le-hidden-tab[aria-selected="true"] {
      background: #014A7C;
      border-color: #014A7C;
      color: #fff;
    }
    .le-hidden-search {
      width: 100%;
      padding: 6px 8px;
      border: 1px solid #C9DCF0;
      border-radius: 6px;
      background: #fff;
      color: #00254A;
      font: 500 11.5px/1.2 'Geist', system-ui, sans-serif;
    }
    .le-hidden-search:focus { outline: 2px solid #014A7C; outline-offset: 1px; }
    .le-hidden-search[hidden] { display: none; }
    .le-hidden-list { display: grid; gap: 5px; }
    .le-hidden-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 7px;
      border: 1px solid #D6DEE8;
      border-radius: 6px;
      background: #fff;
      font-size: 11.5px;
      color: #00254A;
    }
    .le-hidden-item span {
      flex: 1 1 auto;
      display: block;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .le-hidden-item button {
      flex: none;
      padding: 4px 8px;
      border: 1px solid #C9DCF0;
      border-radius: 6px;
      background: #EAF1F8;
      color: #014A7C;
      font: inherit;
      font-size: 10px;
      font-weight: 700;
      cursor: pointer;
    }
    .le-hidden-more { margin: 2px 0 0; font-size: 10px; color: #4A5B6E; }
    .le-measure-row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }
    .le-measure-read {
      font-family: 'Geist Mono', monospace;
      font-size: 10px;
      font-weight: 600;
      color: #4A5B6E;
    }
    .le-measure-btn {
      justify-self: start;
      padding: 6px 9px;
      border: 1px solid #D6DEE8;
      border-radius: 7px;
      background: #FFFFFF;
      color: #00254A;
      font: inherit;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
    }
    .le-measure-btn[aria-pressed="true"] {
      background: #EAF1F8;
      border-color: #C9DCF0;
      color: #014A7C;
    }
    .le-measure {
      position: fixed;
      inset: 0;
      z-index: 9996;
      pointer-events: none;
    }
    .le-measure[hidden] { display: none; }
    .le-m-edge {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 0;
      border-left: 1px dashed rgba(1, 74, 124, .55);
    }
    .le-m-line {
      position: absolute;
      height: 0;
      border-top: 1px solid #B42318;
    }
    .le-m-line[hidden] { display: none; }
    .le-m-tag {
      position: absolute;
      padding: 2px 6px;
      border-radius: 4px;
      background: #014A7C;
      color: #FFFFFF;
      font-family: 'Geist Mono', monospace;
      font-size: 9.5px;
      font-weight: 600;
      line-height: 1.4;
      white-space: nowrap;
    }
    .le-m-tag[hidden] { display: none; }
    .le-m-tag--sel { background: #B42318; }

    .le-empty {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: grid;
      place-content: center;
      justify-items: center;
      gap: 8px;
      padding: 24px;
      background: rgba(247, 249, 251, .92);
      backdrop-filter: blur(3px);
      text-align: center;
      color: #00254A;
      font-family: 'Geist', system-ui, sans-serif;
    }
    .le-empty[hidden] { display: none; }
    .le-empty b { font-size: 18px; font-weight: 600; }
    .le-empty p { margin: 0; max-width: 320px; font-size: 13px; line-height: 1.5; color: #4A5B6E; }
    .le-empty-actions { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-top: 6px; }
    .le-empty-actions button {
      padding: 9px 13px;
      border: 1px solid #D6DEE8;
      border-radius: 8px;
      background: #fff;
      color: #00254A;
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .le-empty .le-empty-show { background: #014A7C; border-color: #014A7C; color: #fff; }

    /* Tema web: putih/navy, tanpa bayangan keras, panel lebih ringkas. */
    .le-fab {
      border: 1px solid #D6DEE8;
      border-radius: 10px;
      background: #014A7C;
      color: #fff;
      box-shadow: 0 8px 22px rgba(0, 37, 74, .2);
      font-family: 'Geist', system-ui, sans-serif;
      font-weight: 600;
    }
    .le-fab:hover { transform: none; box-shadow: 0 10px 26px rgba(0, 37, 74, .24); }
    .le-panel {
      width: min(352px, calc(100vw - 24px));
      border: 1px solid #D6DEE8;
      border-radius: 14px;
      background: #fff;
      color: #00254A;
      box-shadow: 0 18px 46px rgba(0, 37, 74, .18);
      font-family: 'Geist', system-ui, sans-serif;
    }
    .le-head {
      background: #fff;
      border-bottom: 1px solid #D6DEE8;
      padding: 12px 14px;
    }
    .le-head b { color: #00254A; font-size: 14px; }
    .le-head small {
      color: #4A5B6E;
      font-family: 'Geist Mono', monospace;
      font-size: 10px;
      letter-spacing: 0;
      text-transform: none;
    }
    .le-head-grip { color: #9DB4CC; }
    .le-x, .le-min, .le-hist button {
      border: 1px solid #D6DEE8;
      border-radius: 8px;
      background: #fff;
      color: #00254A;
      font-family: inherit;
    }
    .le-x:hover, .le-min:hover, .le-hist button:hover { background: #F2F4F5; }
    .le-body { padding: 13px 14px; gap: 10px; }
    .le-hint { color: #4A5B6E; font-size: 11.5px; line-height: 1.5; }
    .le-selected {
      border: 1px dashed #D6DEE8;
      background: #F7F9FB;
      border-radius: 8px;
    }
    .le-selected .le-tag { background: #014A7C; border-radius: 4px; }
    .le-selected code { color: #4A5B6E; }
    .le-reset-menu, .le-restore-menu, .le-restore-page, .le-delete-el, .le-link-toggle {
      border-radius: 8px;
      border: 1px solid #D6DEE8;
      background: #fff;
      color: #00254A;
      font-family: inherit;
      font-weight: 600;
      font-size: 11px;
      padding: 6px 9px;
    }
    .le-reset-menu, .le-delete-el { color: #B42318; border-color: #F2C4C0; }
    .le-restore-menu, .le-restore-page, .le-link-toggle { color: #014A7C; border-color: #C9DCF0; }
    .le-quick { gap: 6px; }
    .le-quick button, .le-row button, .le-style-noborder {
      border: 1px solid #D6DEE8;
      border-radius: 8px;
      background: #fff;
      color: #00254A;
      font-family: inherit;
      font-weight: 600;
      font-size: 11px;
      box-shadow: none;
    }
    .le-quick button:hover, .le-row button:hover { background: #F2F4F5; }
    .le-style-tools {
      border: 1px solid #D6DEE8;
      border-radius: 10px;
      background: #F7F9FB;
      padding: 10px;
      gap: 10px;
    }
    .le-style-tools label { font-size: 10.5px; font-weight: 600; color: #4A5B6E; }
    .le-style-tools input[type="color"] {
      height: 31px;
      border: 1px solid #D6DEE8;
      border-radius: 8px;
      background: #fff;
    }
    .le-img-tools input[type="url"] {
      border: 1px solid #D6DEE8;
      border-radius: 8px;
      background: #FFFFFF;
      color: #00254A;
    }
    .le-style-tools input[type="number"], .le-style-tools input[type="text"] {
      border: 1px solid #D6DEE8;
      border-radius: 8px;
      background: #fff;
      color: #00254A;
      font-family: 'Geist Mono', monospace;
      font-size: 12px;
    }
    .le-style-size output { color: #4A5B6E; font-family: 'Geist Mono', monospace; }
    .le-style-tools .le-row button[aria-pressed="true"] { background: #014A7C; border-color: #014A7C; color: #fff; }
    .le-style-clear { color: #B42318 !important; border-color: #F2C4C0 !important; }
    .le-more { margin-top: 2px; }
    .le-more summary {
      cursor: pointer;
      padding: 7px 0 2px;
      font-size: 11px;
      font-weight: 600;
      color: #014A7C;
      list-style: none;
    }
    .le-more summary::-webkit-details-marker { display: none; }
    .le-more summary::before { content: '+ '; }
    .le-more[open] summary::before { content: '− '; }
    .le-more-body { display: grid; gap: 9px; padding-top: 6px; }
    .le-foot {
      background: #F7F9FB;
      border-top: 1px solid #D6DEE8;
      padding: 10px 14px;
    }
    .le-foot button {
      border: 1px solid #D6DEE8;
      border-radius: 8px;
      background: #fff;
      color: #00254A;
      font-family: inherit;
      font-weight: 600;
      font-size: 11.5px;
      padding: 8px 12px;
    }
    .le-foot .le-save { background: #014A7C; border-color: #014A7C; color: #fff; }
    .le-foot .le-cancel { background: #fff; }
    .le-foot .le-reset { color: #B42318; border-color: #F2C4C0; }
    .le-status { color: #4A5B6E; }
    .le-status[data-tone="error"] { color: #B42318; }
    .le-status[data-tone="ok"] { color: #15803D; }
    .le-toast {
      background: #00254A;
      border: 1px solid #00254A;
      border-radius: 9px;
      font-family: 'Geist', system-ui, sans-serif;
      font-weight: 600;
      box-shadow: 0 10px 30px rgba(0, 37, 74, .25);
    }
    .le-ctx {
      border: 1px solid #D6DEE8;
      border-radius: 10px;
      box-shadow: 0 14px 34px rgba(0, 37, 74, .16);
      font-family: 'Geist', system-ui, sans-serif;
      color: #00254A;
    }
    .le-ctx button:hover { background: #F2F4F5; }
    .le-ctx .le-ctx-label { color: #4A5B6E; }
    .le-float {
      border: 1px solid #D6DEE8;
      border-radius: 8px;
      background: #fff;
      box-shadow: 0 8px 20px rgba(0, 37, 74, .16);
    }
    .le-float-grip, .le-float-move, .le-float-resize, .le-float-del,
    .le-nav-grip, .le-nav-del {
      border: 1px solid #D6DEE8;
      border-radius: 5px;
      background: #F7F9FB;
      color: #00254A;
      box-shadow: none;
    }
    .le-float-del, .le-nav-del { color: #B42318; border-color: #F2C4C0; background: #fff; }
    @media (max-width: 520px) {
      .le-panel { left: 8px; right: 8px; bottom: 8px; width: auto; }
    }
    @media (prefers-color-scheme: dark) {
      .le-float { background: #fff; border-color: #D6DEE8; box-shadow: 0 8px 20px rgba(0, 37, 74, .16); }
      .le-float-grip, .le-float-move, .le-float-resize, .le-float-del { background: #F7F9FB; color: #00254A; border-color: #D6DEE8; }
      .le-float-del { color: #B42318; border-color: #F2C4C0; background: #fff; }
      .le-nav-grip, .le-nav-del { background: #F7F9FB; color: #00254A; border-color: #D6DEE8; box-shadow: none; }
      .le-nav-del { color: #B42318; border-color: #F2C4C0; }
    }
  `;

  function ensureUi() {
    if (ui) return ui;
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'le-fab';
    fab.hidden = true;
    fab.title = 'Edit konten halaman (khusus admin)';
    fab.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg><span>Edit konten</span>`;

    const panel = document.createElement('aside');
    panel.className = 'le-panel';
    panel.hidden = true;
    panel.setAttribute('aria-label', 'Panel edit konten');
    panel.innerHTML = `
      <div class="le-head" title="Tarik untuk menggeser panel · klik dua kali untuk reset posisi">
        <span class="le-head-grip" aria-hidden="true">⠿</span>
        <div><small>Mode admin</small><b>Edit Konten</b></div>
        <div class="le-hist">
          <button type="button" class="le-undo" title="Undo (Ctrl+Z)" aria-label="Undo">&#8630;</button>
          <button type="button" class="le-redo" title="Redo (Ctrl+Shift+Z)" aria-label="Redo">&#8631;</button>
        </div>
        <button type="button" class="le-min" aria-expanded="true" aria-label="Ciutkan panel" title="Ciutkan panel">&minus;</button>
        <button type="button" class="le-x" data-le="close" aria-label="Tutup panel dan batalkan perubahan" title="Tutup panel dan batalkan perubahan">&times;</button>
      </div>
      <div class="le-body">
        <p class="le-hint">Klik teks, gambar, atau ikon untuk mengubah. Seret ⠿ untuk mengubah urutan; sembunyikan ikon agar sisanya mengisi ruang. Shift/Ctrl+klik untuk pilih beberapa. Ukuran huruf dan warna ikut ke HP; lebar, padding, dan posisi tetap per layar.</p>
        <div class="le-measure-row">
          <button type="button" class="le-measure-btn" aria-pressed="true">Panduan jarak</button>
          <span class="le-measure-read" aria-live="polite"><span class="le-mr-left">kiri —</span> · <span class="le-mr-right">kanan —</span></span>
        </div>
        <button type="button" class="le-restore-menu" hidden>Tampilkan menu yang dihapus</button>
        <button type="button" class="le-reset-menu" hidden>Reset teks menu ke asli</button>
        <button type="button" class="le-restore-page" hidden>Tampilkan elemen yang dihapus</button>
        <div class="le-hidden-box" hidden>
          <p class="le-hidden-title">Disembunyikan di halaman ini (<span class="le-hidden-count">0</span>)</p>
          <div class="le-hidden-tabs" role="tablist" aria-label="Daftar elemen tersembunyi">
            <button type="button" role="tab" class="le-hidden-tab" data-hidden-tab="list" aria-selected="true">Daftar</button>
            <button type="button" role="tab" class="le-hidden-tab" data-hidden-tab="search" aria-selected="false">Cari</button>
          </div>
          <input type="search" class="le-hidden-search" placeholder="Cari nama elemen…" aria-label="Cari elemen tersembunyi" hidden />
          <div class="le-hidden-list"></div>
        </div>
        <div class="le-selected" hidden><span class="le-tag"></span><code class="le-key"></code></div>
        <div class="le-quick" hidden>
          <button type="button" data-quick="up" title="Pindah ke atas">↑ Naik</button>
          <button type="button" data-quick="down" title="Pindah ke bawah">↓ Turun</button>
          <button type="button" data-quick="hide" title="Sembunyikan elemen">Sembunyikan</button>
          <button type="button" data-quick="noline" class="le-quick-line" title="Hapus garis pada elemen ini" hidden>Hapus garis samar</button>
        </div>
        <button type="button" class="le-delete-el" hidden>Hapus elemen ini</button>
        <button type="button" class="le-link-toggle" hidden>Hapus fungsi link</button>
        <div class="le-style-tools" hidden>
          <div class="le-style-row">
            <label>Warna teks <input type="color" class="le-style-color" /></label>
            <label>Latar <input type="color" class="le-style-bg" /></label>
          </div>
          <label class="le-style-size">Ukuran huruf
            <span class="le-style-row"><input type="range" class="le-style-size-input" min="10" max="72" step="1" /><output class="le-style-size-out"></output></span>
          </label>
          <div class="le-row le-style-align">
            <button type="button" data-style-align="left" title="Rata kiri">Kiri</button>
            <button type="button" data-style-align="center" title="Rata tengah">Tengah</button>
            <button type="button" data-style-align="right" title="Rata kanan">Kanan</button>
          </div>
          <div class="le-row">
            <button type="button" data-style-toggle="bold" title="Tebal"><b>B</b></button>
            <button type="button" data-style-toggle="italic" title="Miring"><i>I</i></button>
            <button type="button" data-style-toggle="underline" title="Garis bawah"><u>U</u></button>
            <button type="button" class="le-style-clear" title="Hapus gaya elemen">Hapus gaya</button>
          </div>
          <details class="le-more">
            <summary>Ukuran, jarak &amp; lapisan</summary>
            <div class="le-more-body">
              <div class="le-style-row">
                <label>Lebar <input type="text" class="le-style-w" placeholder="auto" /></label>
                <label>Tinggi <input type="text" class="le-style-h" placeholder="auto" /></label>
              </div>
              <div class="le-style-row le-style-pads">
                <label>Pad atas <input type="number" class="le-style-pt" min="0" max="240" step="1" placeholder="0" /></label>
                <label>Pad kanan <input type="number" class="le-style-pr" min="0" max="240" step="1" placeholder="0" /></label>
                <label>Pad bawah <input type="number" class="le-style-pb" min="0" max="240" step="1" placeholder="0" /></label>
                <label>Pad kiri <input type="number" class="le-style-pl" min="0" max="240" step="1" placeholder="0" /></label>
              </div>
              <div class="le-style-row">
                <label>Radius <input type="range" class="le-style-radius" min="0" max="48" step="1" /></label>
                <label>Opasitas <input type="range" class="le-style-opacity" min="0" max="100" step="1" /></label>
              </div>
              <div class="le-style-row">
                <label>Lapisan (z-index) <input type="number" class="le-style-z" min="-99" max="9999" step="1" placeholder="auto" /></label>
              </div>
              <div class="le-row" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
                <button type="button" data-layer="front" title="Pindah ke lapisan paling depan">Ke depan</button>
                <button type="button" data-layer="back" title="Pindah ke lapisan paling belakang">Ke belakang</button>
              </div>
              <div class="le-style-row">
                <label>Garis <input type="number" class="le-style-bw" min="0" max="12" step="1" placeholder="0" /></label>
                <label>Warna garis <input type="color" class="le-style-bc" /></label>
                <button type="button" class="le-style-noborder" title="Hapus garis">Tanpa garis</button>
              </div>
            </div>
          </details>
        </div>
        <div class="le-img-tools" hidden>
          <label>URL gambar
            <input type="url" class="le-img-url" placeholder="https://... atau upload" />
          </label>
          <div class="le-row">
            <button type="button" class="le-upload-btn">Upload gambar</button>
            <input type="file" class="le-upload" accept="image/*" hidden />
          </div>
          <div class="le-upload-note">Gambar dikompres otomatis, maksimal ±700 KB.</div>
        </div>
      </div>
      <div class="le-foot">
        <button type="button" class="le-reset">Reset halaman</button>
        <span class="le-spacer"></span>
        <button type="button" class="le-cancel">Batal</button>
        <button type="button" class="le-save">Simpan</button>
      </div>
      <div class="le-status" aria-live="polite"></div>
    `;

    const toastEl = document.createElement('div');
    toastEl.className = 'le-toast';
    toastEl.hidden = true;
    toastEl.setAttribute('role', 'status');

    const floatEl = document.createElement('div');
    floatEl.className = 'le-float';
    floatEl.hidden = true;
    floatEl.innerHTML =
      '<span class="le-float-grip" title="Geser posisi (bisa ke container lain)" role="button" aria-label="Geser posisi">⠿</span>' +
      '<span class="le-float-move" title="Geser bebas (otomatis pindah container)" role="button" aria-label="Geser bebas">✥</span>' +
      '<span class="le-float-resize" title="Ubah ukuran" role="button" aria-label="Ubah ukuran">⤡</span>' +
      '<span class="le-float-del" title="Hapus elemen" role="button" aria-label="Hapus elemen">×</span>';

    const resizeLayer = document.createElement('div');
    resizeLayer.className = 'le-resize-layer';
    resizeLayer.hidden = true;
    ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].forEach((dir) => {
      const handle = document.createElement('span');
      handle.className = 'le-rh';
      handle.dataset.dir = dir;
      handle.setAttribute('role', 'button');
      handle.setAttribute('aria-label', `Ubah ukuran ${dir}`);
      resizeLayer.appendChild(handle);
    });

    // Garis panduan sejajar: muncul saat elemen digeser atau diubah ukurannya.
    const guideLayer = document.createElement('div');
    guideLayer.className = 'le-guides';
    guideLayer.hidden = true;
    ['x', 'y'].forEach((axis) => {
      const line = document.createElement('span');
      line.className = `le-guide le-guide--${axis}`;
      line.hidden = true;
      guideLayer.appendChild(line);
    });

    const gapLayer = document.createElement('div');
    gapLayer.className = 'le-gap-layer';
    gapLayer.hidden = true;
    ['left', 'right', 'top', 'bottom'].forEach((dir) => {
      const line = document.createElement('span');
      line.className = 'le-gap-line';
      line.dataset.gapLine = dir;
      line.hidden = true;
      const tag = document.createElement('span');
      tag.className = 'le-gap-tag';
      tag.dataset.gapTag = dir;
      tag.hidden = true;
      gapLayer.append(line, tag);
    });

    const ctxEl = document.createElement('div');
    ctxEl.className = 'le-ctx';
    ctxEl.hidden = true;
    ctxEl.setAttribute('role', 'menu');
    ctxEl.setAttribute('aria-label', 'Menu elemen');

    const emptyEl = document.createElement('div');
    emptyEl.className = 'le-empty';
    emptyEl.hidden = true;
    emptyEl.innerHTML = `
      <b>Halaman ini kosong</b>
      <p><span class="le-empty-count">0</span> elemen disembunyikan. Tampilkan lagi untuk mulai mengedit.</p>
      <div class="le-empty-actions">
        <button type="button" class="le-empty-show">Tampilkan semua</button>
        <button type="button" class="le-empty-close">Tutup</button>
      </div>`;

    const measureEl = document.createElement('div');
    measureEl.className = 'le-measure';
    measureEl.hidden = true;
    measureEl.innerHTML = `
      <span class="le-m-edge" data-m="edge-l"></span>
      <span class="le-m-edge" data-m="edge-r"></span>
      <span class="le-m-tag" data-m="tag-l"></span>
      <span class="le-m-tag" data-m="tag-r"></span>
      <span class="le-m-tag" data-m="tag-w"></span>
      <span class="le-m-line" data-m="sel-l"></span>
      <span class="le-m-line" data-m="sel-r"></span>
      <span class="le-m-tag le-m-tag--sel" data-m="sel-lt"></span>
      <span class="le-m-tag le-m-tag--sel" data-m="sel-rt"></span>
      <span class="le-m-tag le-m-tag--sel" data-m="sel-w"></span>`;

    document.body.append(fab, panel, toastEl, floatEl, resizeLayer, guideLayer, gapLayer, ctxEl, emptyEl, measureEl);

    ui = {
      fab,
      panel,
      toast: toastEl,
      float: floatEl,
      resizeLayer,
      guides: guideLayer,
      gaps: gapLayer,
      status: panel.querySelector('.le-status'),
      selected: panel.querySelector('.le-selected'),
      quick: panel.querySelector('.le-quick'),
      tag: panel.querySelector('.le-tag'),
      key: panel.querySelector('.le-key'),
      imgTools: panel.querySelector('.le-img-tools'),
      imgUrl: panel.querySelector('.le-img-url'),
      upload: panel.querySelector('.le-upload'),
      styleTools: panel.querySelector('.le-style-tools'),
      head: panel.querySelector('.le-head'),
      min: panel.querySelector('.le-min'),
      undo: panel.querySelector('.le-undo'),
      redo: panel.querySelector('.le-redo'),
      styleColor: panel.querySelector('.le-style-color'),
      styleBg: panel.querySelector('.le-style-bg'),
      styleSize: panel.querySelector('.le-style-size-input'),
      styleSizeOut: panel.querySelector('.le-style-size-out'),
      styleAlign: panel.querySelector('.le-style-align'),
      sizeW: panel.querySelector('.le-style-w'),
      sizeH: panel.querySelector('.le-style-h'),
      padT: panel.querySelector('.le-style-pt'),
      padR: panel.querySelector('.le-style-pr'),
      padB: panel.querySelector('.le-style-pb'),
      padL: panel.querySelector('.le-style-pl'),
      radius: panel.querySelector('.le-style-radius'),
      opacity: panel.querySelector('.le-style-opacity'),
      styleZ: panel.querySelector('.le-style-z'),
      borderW: panel.querySelector('.le-style-bw'),
      borderC: panel.querySelector('.le-style-bc'),
      save: panel.querySelector('.le-save'),
      cancel: panel.querySelector('.le-cancel'),
      reset: panel.querySelector('.le-reset'),
      resetMenu: panel.querySelector('.le-reset-menu'),
      restoreMenu: panel.querySelector('.le-restore-menu'),
      restorePage: panel.querySelector('.le-restore-page'),
      hiddenBox: panel.querySelector('.le-hidden-box'),
      hiddenTabs: panel.querySelectorAll('.le-hidden-tab'),
      hiddenSearch: panel.querySelector('.le-hidden-search'),
      hiddenList: panel.querySelector('.le-hidden-list'),
      hiddenCount: panel.querySelector('.le-hidden-count'),
      empty: emptyEl,
      emptyCount: emptyEl.querySelector('.le-empty-count'),
      measure: measureEl,
      measureBtn: panel.querySelector('.le-measure-btn'),
      measureReadL: panel.querySelector('.le-mr-left'),
      measureReadR: panel.querySelector('.le-mr-right'),
      mEdgeL: measureEl.querySelector('[data-m="edge-l"]'),
      mEdgeR: measureEl.querySelector('[data-m="edge-r"]'),
      mTagL: measureEl.querySelector('[data-m="tag-l"]'),
      mTagR: measureEl.querySelector('[data-m="tag-r"]'),
      mTagW: measureEl.querySelector('[data-m="tag-w"]'),
      mSelL: measureEl.querySelector('[data-m="sel-l"]'),
      mSelR: measureEl.querySelector('[data-m="sel-r"]'),
      mSelLT: measureEl.querySelector('[data-m="sel-lt"]'),
      mSelRT: measureEl.querySelector('[data-m="sel-rt"]'),
      mSelW: measureEl.querySelector('[data-m="sel-w"]'),
      deleteEl: panel.querySelector('.le-delete-el'),
      linkToggle: panel.querySelector('.le-link-toggle'),
      ctx: ctxEl,
    };

    fab.addEventListener('click', enterEdit);
    panel.querySelector('[data-le="close"]').addEventListener('click', cancelEdit);
    if (ui.min) {
      ui.min.addEventListener('click', (event) => {
        event.stopPropagation();
        setPanelMin(!ui.panel.classList.contains('is-min'));
      });
    }
    ui.head.addEventListener('pointerdown', startPanelDrag);
    ui.head.addEventListener('dblclick', (event) => {
      if (!event.target.closest('button')) resetPanelPos();
    });
    ui.undo.addEventListener('click', undoEditor);
    ui.redo.addEventListener('click', redoEditor);
    ui.cancel.addEventListener('click', cancelEdit);
    ui.save.addEventListener('click', saveEdit);
    ui.reset.addEventListener('click', resetPage);
    ui.resetMenu.addEventListener('click', resetMenu);
    ui.restoreMenu.addEventListener('click', restoreHiddenNav);
    ui.restorePage.addEventListener('click', restorePageHidden);
    ui.hiddenTabs.forEach((tab) => {
      tab.addEventListener('click', () => setHiddenTab(tab.dataset.hiddenTab));
    });
    ui.hiddenSearch.addEventListener('input', renderHiddenList);
    if (ui.measureBtn) {
      ui.measureBtn.setAttribute('aria-pressed', String(measureOn));
      ui.measureBtn.addEventListener('click', () => {
        measureOn = !measureOn;
        try { localStorage.setItem('nihongo_le_measure_v1', measureOn ? '1' : '0'); } catch (e) {}
        ui.measureBtn.setAttribute('aria-pressed', String(measureOn));
        renderMeasure();
      });
    }
    emptyEl.querySelector('.le-empty-show').addEventListener('click', restorePageHidden);
    emptyEl.querySelector('.le-empty-close').addEventListener('click', () => { emptyEl.hidden = true; });
    ui.deleteEl.addEventListener('click', deleteSelectedElement);
    ui.linkToggle.addEventListener('click', toggleSelectedLink);
    ui.quick.querySelectorAll('[data-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!selectedEl) return;
        if (btn.dataset.quick === 'up') moveElementBy(selectedEl, -1);
        else if (btn.dataset.quick === 'down') moveElementBy(selectedEl, 1);
        else if (btn.dataset.quick === 'hide') deleteSelectedElement();
        else if (btn.dataset.quick === 'noline') {
          setStyleProp('borderWidth', '0px');
          if (ui.borderW) ui.borderW.value = '0';
          setStatus('Garis elemen dihapus. Klik Simpan untuk menerbitkan.');
        }
      });
    });
    ui.float.querySelector('.le-float-grip').addEventListener('pointerdown', startPageDrag);
    ui.float.querySelector('.le-float-move').addEventListener('pointerdown', startFreeMove);
    ui.float.querySelector('.le-float-resize').addEventListener('pointerdown', startResize);
    ui.resizeLayer.querySelectorAll('[data-dir]').forEach((handle) => {
      handle.addEventListener('pointerdown', startResizeDir);
    });
    ui.float.querySelector('.le-float-del').addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      deleteSelectedElement();
    });
    ui.float.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
    });

    document.addEventListener('contextmenu', (event) => {
      if (!editing) return;
      const target = resolveSelectableTarget(event.target);
      if (!target) return;
      const el = target.closest('[data-le-kind]') || target;
      event.preventDefault();
      selectElement(el);
      openContextMenu(event.clientX, event.clientY, el);
    });
    document.addEventListener('click', (event) => {
      if (ui && ui.ctx && !ui.ctx.hidden && !event.target.closest('.le-ctx')) closeContextMenu();
    }, true);
    window.addEventListener('scroll', closeContextMenu, true);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && ui && ui.ctx && !ui.ctx.hidden) {
        event.preventDefault();
        event.stopPropagation();
        closeContextMenu();
      }
    }, true);
    ui.imgUrl.addEventListener('input', () => {
      if (!selectedEl || selectedEl.dataset.leKind !== 'img') return;
      clearTimeout(ui.imgUrl._timer);
      ui.imgUrl._timer = setTimeout(() => {
        selectedEl.setAttribute('src', ui.imgUrl.value.trim());
        scheduleEditorHistory();
      }, 180);
    });
    panel.querySelector('.le-upload-btn').addEventListener('click', () => ui.upload.click());
    ui.upload.addEventListener('change', () => {
      const file = ui.upload.files && ui.upload.files[0];
      ui.upload.value = '';
      if (file) uploadImage(file);
    });

    ui.styleColor.addEventListener('input', () => setStyleProp('color', ui.styleColor.value));
    ui.styleBg.addEventListener('input', () => setStyleProp('backgroundColor', ui.styleBg.value));
    ui.styleSize.addEventListener('input', () => {
      setStyleProp('fontSize', `${ui.styleSize.value}px`);
      ui.styleSizeOut.value = `${ui.styleSize.value}px`;
    });
    ui.styleAlign.querySelectorAll('[data-style-align]').forEach((btn) => {
      btn.addEventListener('click', () => setStyleProp('textAlign', btn.dataset.styleAlign));
    });
    panel.querySelectorAll('[data-style-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => toggleStyleProp(btn.dataset.styleToggle));
    });
    const commitSize = (input, prop) => {
      input.addEventListener('change', () => {
        if (!selectedEl) return;
        setStyleProp(prop, normalizeSizeValue(input.value));
      });
    };
    commitSize(ui.sizeW, 'width');
    commitSize(ui.sizeH, 'height');
    const commitPad = (input, prop) => {
      input.addEventListener('change', () => {
        if (!selectedEl) return;
        const value = String(input.value == null ? '' : input.value).trim();
        setStyleProp(prop, value === '' ? '' : `${Math.max(0, Number(value) || 0)}px`);
      });
    };
    commitPad(ui.padT, 'paddingTop');
    commitPad(ui.padR, 'paddingRight');
    commitPad(ui.padB, 'paddingBottom');
    commitPad(ui.padL, 'paddingLeft');
    ui.radius.addEventListener('input', () => {
      if (selectedEl) setStyleProp('borderRadius', `${ui.radius.value}px`);
    });
    ui.opacity.addEventListener('input', () => {
      if (selectedEl) setStyleProp('opacity', String(Number(ui.opacity.value) / 100));
    });
    ui.styleZ.addEventListener('change', () => {
      if (!selectedEl) return;
      const raw = ui.styleZ.value.trim();
      setLayer(raw === '' ? '' : Number(raw));
    });
    panel.querySelectorAll('[data-layer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!selectedEl || selectedEl.dataset.leScope === 'nav') return;
        const zs = [...selectedEl.parentElement.children]
          .filter((el) => el !== selectedEl)
          .map((el) => {
            const n = parseInt(getComputedStyle(el).zIndex, 10);
            return Number.isFinite(n) ? n : 0;
          });
        const front = btn.dataset.layer === 'front';
        const next = (front ? (zs.length ? Math.max(...zs) : 0) + 1 : (zs.length ? Math.min(...zs) : 0) - 1);
        setLayer(next);
        ui.styleZ.value = String(next);
      });
    });
    ui.borderW.addEventListener('change', () => {
      if (!selectedEl) return;
      const width = Math.max(0, Number(ui.borderW.value) || 0);
      if (width > 0) {
        setStyleProp('borderStyle', 'solid');
        setStyleProp('borderWidth', `${width}px`);
      } else {
        setStyleProp('borderWidth', '0px');
      }
    });
    ui.borderC.addEventListener('input', () => {
      if (selectedEl) setStyleProp('borderColor', ui.borderC.value);
    });
    panel.querySelector('.le-style-noborder').addEventListener('click', () => {
      if (!selectedEl) return;
      setStyleProp('borderWidth', '0px');
      ui.borderW.value = '0';
      setStatus('Garis elemen dihapus. Klik Simpan untuk menerbitkan.');
    });

    panel.querySelector('.le-style-clear').addEventListener('click', () => {
      if (!selectedEl) return;
      STYLE_PROPS.forEach((prop) => setStyleProp(prop, '', true));
      scheduleEditorHistory();
      syncStyleControls(selectedEl, true);
      setStatus('Gaya elemen dihapus. Klik Simpan untuk menerbitkan.');
    });

    return ui;
  }

  // =========================================================================
  // Mode edit
  // =========================================================================
  function isSkippedEl(el) {
    // Daerah yang diberi data-le-editable tetap bisa diedit walau punya class no-print
    // (mis. panel kontrol cetak di print-kana).
    if (el.closest('[data-le-editable]')) return false;
    return Boolean(el.closest(SKIP_SELECTOR));
  }

  // Ikon SVG tidak bisa dipilih langsung, jadi klik pada ikon memilih
  // tombol atau tautan pemiliknya agar bisa digeser atau dihapus.
  function resolveSelectableTarget(rawTarget) {
    if (!(rawTarget instanceof Element)) return null;
    if (rawTarget.closest('.le-panel, .le-fab, .le-float, .le-ctx, .le-toast, .le-nav-tools, .le-empty, .le-hidden-box, [data-le-ui]')) return null;
    if (rawTarget.closest('svg')) {
      const host = rawTarget.closest('a, button, [role="button"]');
      if (host && !isSkippedEl(host)) return host;
    }
    return rawTarget;
  }

  // Teks terkunci (dirender skrip), tapi elemennya masih boleh diatur gayanya.
  function isTextLocked(el) {
    if (el.closest('[data-le-editable]')) return false;
    return Boolean(el.closest(TEXT_LOCK_SELECTOR));
  }

  function isBlockedText(el) {
    if (isSkippedEl(el)) return true;
    if (isTextLocked(el)) return true;
    if (!el.textContent.trim()) return true;
    if (!el.getClientRects().length) return true;
    if (el.querySelector(BLOCKING_DESCENDANTS)) return true;
    return false;
  }

  function collectTextTargets() {
    const all = [...document.querySelectorAll(TEXT_SELECTOR)];
    const allSet = new Set(all);
    const chosen = [];
    all.forEach((el) => {
      if (isBlockedText(el)) return;
      let parent = el.parentElement;
      let nested = false;
      while (parent && parent !== document.body) {
        if (allSet.has(parent) && !isBlockedText(parent)) {
          nested = true;
          break;
        }
        parent = parent.parentElement;
      }
      if (!nested) chosen.push(el);
    });
    return chosen;
  }

  function collectImageTargets() {
    return [...document.images].filter((img) => {
      if (isTextLocked(img)) return false;
      // Ambang kecil supaya ikon dan logo mini ikut bisa diganti.
      if (img.width < 16 || img.height < 16) return false;
      const src = img.getAttribute('src') || '';
      if (!src || src.startsWith('data:image/svg')) return false;
      return true;
    });
  }

  // Teks yang berada langsung di dalam elemen non-teks (mis. <div>PREMIUM</div>).
  // Hanya wadah teks murni: punya simpul teks langsung dan tanpa anak elemen,
  // supaya menyuntingnya tidak menimpa elemen anak di dalamnya.
  function ownText(el) {
    let text = '';
    for (const node of el.childNodes) {
      if (node.nodeType === 3) text += node.nodeValue;
      else if (node.nodeType === 1) return '';
    }
    return text.trim();
  }

  function collectGenericTextTargets() {
    const out = [];
    document.querySelectorAll('body *').forEach((el) => {
      if (el.dataset.leKey || el.dataset.leStyleKey) return;
      if (el.matches(TEXT_SELECTOR)) return;
      if (isTextLocked(el)) return;
      if (!el.getClientRects().length) return;
      if (!ownText(el)) return;
      out.push(el);
    });
    return out;
  }

  let navWasOpen = false;

  function closeNavAfterEditing() {
    if (!navWasOpen && typeof window.toggleNavBurger === 'function') {
      window.toggleNavBurger(false);
    }
  }

  function collectNavTargets() {
    return navElements().filter((el) => el.textContent.trim());
  }

  function enterEdit() {
    if (editing || !adminUser) return;
    clearEarlyGuard();
    ensureUi();
    editing = true;
    textLockHinted = false;
    editOriginals.clear();
    styleDraft.clear();
    deletedElements.clear();
    selectedEls.clear();
    selectedEl = null;
    document.body.classList.add('le-editing');
    document.querySelectorAll('.nav.is-open .nav__links, #navBurgerPanel').forEach((el) => {
      el.dataset.leEditable = '1';
      el.dataset.leEditableAuto = '1';
    });
    ui.fab.hidden = true;
    ui.panel.hidden = false;
    loadPanelPos();
    setPanelMin(false);
    ui.deleteEl.hidden = true;
    ui.float.hidden = true;
    pageOriginalPositions.clear();
    navLayoutBaseline = JSON.stringify(collectNavLayout());
    pageLayoutBaseline = JSON.stringify(collectPageLayout());
    updateResetMenuButton();
    updatePageRestoreButton();
    setStatus('');
    // Menu tidak dibuka otomatis; admin bisa membukanya lewat tombol Menu
    // saat ingin menyunting teks navigasi.
    const navPanelNow = document.getElementById('navBurgerPanel');
    navWasOpen = Boolean(navPanelNow && !navPanelNow.classList.contains('hidden'));

    const textTargets = collectTextTargets();
    textTargets.forEach((el) => {
      const key = cssPath(el);
      if (!key) return;
      el.dataset.leKey = key;
      el.dataset.leKind = 'text';
      el.setAttribute('contenteditable', 'true');
      editOriginals.set(key, { el, kind: 'text', value: el.innerHTML, compare: sanitizeHTML(el.innerHTML) });
    });

    const navTargets = collectNavTargets();
    navTargets.forEach((el) => {
      const id = el.dataset.navText;
      if (!id) return;
      const key = `nav:${id}`;
      el.dataset.leKey = key;
      el.dataset.leKind = 'text';
      el.dataset.leScope = 'nav';
      el.setAttribute('contenteditable', 'true');
      editOriginals.set(key, { el, kind: 'text', scope: 'nav', value: el.textContent });
    });

    const genericTargets = collectGenericTextTargets();
    genericTargets.forEach((el) => {
      const key = cssPath(el);
      if (!key) return;
      el.dataset.leKey = key;
      el.dataset.leKind = 'text';
      el.setAttribute('contenteditable', 'true');
      editOriginals.set(key, { el, kind: 'text', value: el.innerHTML, compare: sanitizeHTML(el.innerHTML) });
    });

    const imageTargets = collectImageTargets();
    imageTargets.forEach((el) => {
      const key = cssPath(el);
      if (!key) return;
      el.dataset.leKey = key;
      el.dataset.leKind = 'img';
      editOriginals.set(key, { el, kind: 'img', value: el.getAttribute('src') || '' });
    });

    decorateNavEditing();
    resetEditorHistory();

    const textCount = textTargets.length + navTargets.length + genericTargets.length;
    editStats = { text: textCount, img: imageTargets.length };
    if (!textCount && !imageTargets.length) {
      setStatus('Tidak ada konten yang bisa diedit di halaman ini.', 'error');
    } else {
      setStatus(
        `${textCount} teks & ${imageTargets.length} gambar siap diedit. Klik elemen apa pun untuk mengatur gaya, ukuran, atau posisinya.`
      );
    }
    renderMeasure();
    document.dispatchEvent(new CustomEvent('nihongo-edit-start'));
  }

  function exitEdit(notify) {
    editing = false;
    if (ui) {
      if (ui.hiddenBox) ui.hiddenBox.hidden = true;
      if (ui.empty) ui.empty.hidden = true;
      if (ui.measure) ui.measure.hidden = true;
    }
    removeNavDecorations();
    if (navDrag) {
      document.removeEventListener('pointermove', onNavDragMove);
      navDrag = null;
    }
    if (pageDrag) {
      document.removeEventListener('pointermove', onPageDragMove);
      pageDrag = null;
    }
    closeNavAfterEditing();
    document.body.classList.remove('le-editing');
    document.querySelectorAll('[data-le-key]').forEach((el) => {
      el.removeAttribute('contenteditable');
      el.classList.remove('le-selected');
      delete el.dataset.leStyleKey;
      if (el.dataset.leHidden === '1') return;
      delete el.dataset.leKey;
      delete el.dataset.leKind;
      delete el.dataset.leScope;
    });
    document.querySelectorAll('[data-le-style-key]').forEach((el) => {
      el.classList.remove('le-selected');
      delete el.dataset.leStyleKey;
    });
    document.querySelectorAll('[data-le-editable-auto]').forEach((el) => {
      delete el.dataset.leEditable;
      delete el.dataset.leEditableAuto;
    });
    selectedEls.clear();
    selectedEl = null;
    hideGuides();
    historyStack = [];
    historyIndex = -1;
    deletedElements.clear();
    clearTimeout(historyTimer);
    updateHistoryButtons();
    if (ui) {
      ui.panel.hidden = true;
      ui.fab.hidden = true;
      ui.selected.hidden = true;
      ui.deleteEl.hidden = true;
      if (ui.linkToggle) ui.linkToggle.hidden = true;
      ui.imgTools.hidden = true;
      ui.imgUrl.value = '';
      if (ui.styleTools) ui.styleTools.hidden = true;
      ui.float.hidden = true;
      if (ui.resizeLayer) ui.resizeLayer.hidden = true;
      if (ui.gaps) ui.gaps.hidden = true;
      setStatus('');
    }
    document.dispatchEvent(new CustomEvent('nihongo-edit-end'));
    // Beri tahu panel admin di parent supaya tombolnya tidak tertinggal
    // menampilkan "Mode edit" padahal halaman sudah tidak bisa disunting.
    if (notify !== false && window.parent !== window) {
      try {
        window.parent.postMessage({ type: 'nihongo-edit-exit', page: pageKey() }, location.origin);
      } catch (e) {}
    }
  }

  function toHexColor(value) {
    const text = String(value || '');
    const match = text.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
    if (match) {
      return `#${[1, 2, 3].map((i) => Number(match[i]).toString(16).padStart(2, '0')).join('')}`;
    }
    return /^#[0-9a-f]{6}$/i.test(text) ? text : '#ffffff';
  }

  function applyDraftStyle(el, prop, value) {
    const draft = ensureStyleDraft(el);
    if (value) draft.props[prop] = String(value);
    else delete draft.props[prop];
    el.style[prop] = value ? String(value) : '';
    if (!freeMoveDrag && !resizeDrag) gapNeighborCache = { el: null, rects: [] };
    scheduleEditorHistory();
  }

  function setStyleProp(prop, value, silent) {
    if (!selectedEl || selectedEl.dataset.leScope === 'nav') return;
    applyDraftStyle(selectedEl, prop, value);
    if (!silent) {
      syncStyleState();
      setStatus('Gaya elemen diperbarui. Klik Simpan untuk menerbitkan.');
    }
  }

  // Atur lapisan (z-index). Elemen static diberi position relative supaya
  // z-index benar-benar berlaku saat blok hasil geser saling menimpa.
  function setLayer(value) {
    if (!selectedEl || selectedEl.dataset.leScope === 'nav') return;
    if (value === '' || value == null || Number.isNaN(Number(value))) {
      applyDraftStyle(selectedEl, 'zIndex', '');
      syncStyleState();
      return;
    }
    if (getComputedStyle(selectedEl).position === 'static') {
      setStyleProp('position', 'relative', true);
    }
    setStyleProp('zIndex', String(Math.round(Number(value))));
    syncStyleState();
  }

  function toggleStyleProp(kind) {
    if (!selectedEl) return;
    const computed = getComputedStyle(selectedEl);
    const draft = styleDraft.get(styleKeyOf(selectedEl));
    const props = draft ? draft.props : {};
    if (kind === 'bold') {
      const weight = parseInt(props.fontWeight || computed.fontWeight, 10) || 400;
      setStyleProp('fontWeight', weight >= 600 ? '400' : '700');
    } else if (kind === 'italic') {
      setStyleProp('fontStyle', (props.fontStyle || computed.fontStyle) === 'italic' ? 'normal' : 'italic');
    } else if (kind === 'underline') {
      const line = String(props.textDecoration || computed.textDecorationLine || '');
      setStyleProp('textDecoration', line.includes('underline') ? 'none' : 'underline');
    }
  }

  function parseTranslate(value) {
    const match = String(value || '').match(/^(-?\d+(?:\.\d+)?)px\s+(-?\d+(?:\.\d+)?)px$/);
    return match ? { x: Number(match[1]), y: Number(match[2]) } : { x: 0, y: 0 };
  }

  // =========================================================================
  // Garis panduan sejajar (snap) saat menggeser / mengubah ukuran
  // =========================================================================
  const SNAP_PX = 4;
  const LE_UI_SELECTOR = '.le-panel, .le-fab, .le-float, .le-resize-layer, .le-guides, .le-gap-layer, .le-ctx, .le-toast, .le-empty, .le-hidden-box, [data-le-ui]';

  function snapTargetsFor(el, pad = 0) {
    const targets = [];
    const seen = new Set();
    const push = (rect) => {
      if (!rect || rect.width < 1 || rect.height < 1) return;
      const key = [rect.left, rect.top, rect.right, rect.bottom].map((v) => Math.round(v)).join(',');
      if (seen.has(key)) return;
      seen.add(key);
      targets.push(rect);
    };
    const parent = el.parentElement;
    if (parent && parent !== document.body && parent !== document.documentElement) {
      push(parent.getBoundingClientRect());
    }
    if (parent) {
      Array.prototype.forEach.call(parent.children, (child) => {
        if (child === el || child.contains(el) || el.contains(child)) return;
        if (!child.getClientRects().length) return;
        if (child.closest(LE_UI_SELECTOR)) return;
        push(child.getBoundingClientRect());
      });
    }
    // Elemen lain di luar induk ikut jadi target supaya blok bisa menempel
    // sejajar dengan kartu/baris di container sebelahnya.
    if (pad <= 0) return targets;
    const base = el.getBoundingClientRect();
    const near = {
      left: base.left - pad, top: base.top - pad,
      right: base.right + pad, bottom: base.bottom + pad,
    };
    const selectedList = [...selectedEls];
    const skip = (node) => {
      if (node === el || el.contains(node) || node.contains(el)) return true;
      return selectedList.some((sel) => sel === node || sel.contains(node) || node.contains(sel));
    };
    document.body.querySelectorAll('*').forEach((node) => {
      if (skip(node)) return;
      if (node.matches('span, svg, path, use, br, script, style')) return;
      if (node.closest(LE_UI_SELECTOR)) return;
      if (!node.getClientRects().length) return;
      const rect = node.getBoundingClientRect();
      if (rect.width < 12 || rect.height < 12) return;
      if (rect.width * rect.height > window.innerWidth * window.innerHeight * 0.6) return;
      if (rect.right < near.left || rect.left > near.right || rect.bottom < near.top || rect.top > near.bottom) return;
      const display = getComputedStyle(node).display;
      if (display === 'inline' || display === 'contents') return;
      push(rect);
    });
    return targets;
  }

  // Nilai sisi terdekat pada satu sumbu: sisi awal, tengah, atau akhir.
  function edgesOn(target, axis) {
    return axis === 'x'
      ? [target.left, target.left + target.width / 2, target.right]
      : [target.top, target.top + target.height / 2, target.bottom];
  }

  function nearestEdge(value, targets, axis) {
    let best = null;
    targets.forEach((target) => {
      edgesOn(target, axis).forEach((edge) => {
        const delta = edge - value;
        if (Math.abs(delta) > SNAP_PX) return;
        if (!best || Math.abs(delta) < Math.abs(best.delta)) best = { delta, pos: edge };
      });
    });
    return best;
  }

  // Selaraskan kotak elemen (tiga titik per sumbu) ke sisi elemen lain.
  // Dipilih titik dengan jarak terkecil supaya snap-nya paling masuk akal.
  function snapBox(rect, targets) {
    const bestFor = (axis) => {
      const values = axis === 'x'
        ? [rect.left, rect.left + rect.width / 2, rect.right]
        : [rect.top, rect.top + rect.height / 2, rect.bottom];
      let best = null;
      values.forEach((value) => {
        const found = nearestEdge(value, targets, axis);
        if (found && (!best || Math.abs(found.delta) < Math.abs(best.delta))) best = found;
      });
      return best;
    };
    return { x: bestFor('x'), y: bestFor('y') };
  }

  function showGuides(lines) {
    if (!ui || !ui.guides) return;
    const [xLine, yLine] = ui.guides.children;
    let any = false;
    lines.forEach((line) => {
      const node = line.axis === 'x' ? xLine : yLine;
      if (!node) return;
      node.hidden = false;
      node.style.transform = line.axis === 'x'
        ? `translateX(${Math.round(line.pos)}px)`
        : `translateY(${Math.round(line.pos)}px)`;
      any = true;
    });
    if (!any) {
      xLine.hidden = true;
      yLine.hidden = true;
    }
    ui.guides.hidden = !any;
  }

  function hideGuides() {
    if (!ui || !ui.guides) return;
    ui.guides.hidden = true;
    Array.prototype.forEach.call(ui.guides.children, (line) => { line.hidden = true; });
  }

  let gapNeighborCache = { el: null, rects: [] };
  function measureNeighborsFor(el) {
    if (!el) return [];
    if (gapNeighborCache.el === el) return gapNeighborCache.rects;
    const rects = snapTargetsFor(el, 360);
    gapNeighborCache = { el, rects };
    return rects;
  }

  function hideGapGuides() {
    if (!ui || !ui.gaps) return;
    ui.gaps.hidden = true;
    ui.gaps.querySelectorAll('[data-gap-line], [data-gap-tag]').forEach((node) => { node.hidden = true; });
  }

  // Perkiraan jarak ke bentuk/bidang terdekat di kiri, kanan, atas, bawah.
  function showGapGuides(el, neighborRects) {
    if (!ui || !ui.gaps) return;
    if (!editing || !measureOn || !el || !el.isConnected) {
      hideGapGuides();
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) {
      hideGapGuides();
      return;
    }
    const MAX_GAP = 200;
    const best = { left: null, right: null, top: null, bottom: null };
    (neighborRects || []).forEach((r) => {
      if (!r || r.width < 1 || r.height < 1) return;
      if (r.left <= rect.left && r.right >= rect.right && r.top <= rect.top && r.bottom >= rect.bottom) return;
      const overlapY = Math.min(rect.bottom, r.bottom) - Math.max(rect.top, r.top);
      const overlapX = Math.min(rect.right, r.right) - Math.max(rect.left, r.left);
      if (r.right <= rect.left + 1 && overlapY > 2) {
        const gap = rect.left - r.right;
        if (gap >= 0 && gap <= MAX_GAP && (!best.left || gap < best.left.gap)) best.left = { gap, r, overlap: overlapY };
      }
      if (r.left >= rect.right - 1 && overlapY > 2) {
        const gap = r.left - rect.right;
        if (gap >= 0 && gap <= MAX_GAP && (!best.right || gap < best.right.gap)) best.right = { gap, r, overlap: overlapY };
      }
      if (r.bottom <= rect.top + 1 && overlapX > 2) {
        const gap = rect.top - r.bottom;
        if (gap >= 0 && gap <= MAX_GAP && (!best.top || gap < best.top.gap)) best.top = { gap, r, overlap: overlapX };
      }
      if (r.top >= rect.bottom - 1 && overlapX > 2) {
        const gap = r.top - rect.bottom;
        if (gap >= 0 && gap <= MAX_GAP && (!best.bottom || gap < best.bottom.gap)) best.bottom = { gap, r, overlap: overlapX };
      }
    });
    const setLine = (dir, line, tag) => {
      const lineNode = ui.gaps.querySelector(`[data-gap-line="${dir}"]`);
      const tagNode = ui.gaps.querySelector(`[data-gap-tag="${dir}"]`);
      if (!lineNode || !tagNode) return;
      lineNode.hidden = false;
      tagNode.hidden = false;
      lineNode.style.left = `${Math.round(line.left)}px`;
      lineNode.style.top = `${Math.round(line.top)}px`;
      lineNode.style.width = `${Math.max(1, Math.round(line.width))}px`;
      lineNode.style.height = `${Math.max(1, Math.round(line.height))}px`;
      tagNode.textContent = `${Math.round(tag.gap)}px`;
      tagNode.style.left = `${Math.round(tag.left)}px`;
      tagNode.style.top = `${Math.round(tag.top)}px`;
    };
    const nodes = ui.gaps.querySelectorAll('[data-gap-line], [data-gap-tag]');
    nodes.forEach((node) => { node.hidden = true; });
    let any = false;
    if (best.left) {
      const y1 = Math.max(rect.top, best.left.r.top);
      const y2 = Math.min(rect.bottom, best.left.r.bottom);
      const y = (y1 + y2) / 2;
      setLine('left',
        { left: best.left.r.right, top: y, width: rect.left - best.left.r.right, height: 1 },
        { gap: best.left.gap, left: (best.left.r.right + rect.left) / 2, top: Math.max(10, y - 11) });
      any = true;
    }
    if (best.right) {
      const y1 = Math.max(rect.top, best.right.r.top);
      const y2 = Math.min(rect.bottom, best.right.r.bottom);
      const y = (y1 + y2) / 2;
      setLine('right',
        { left: rect.right, top: y, width: best.right.r.left - rect.right, height: 1 },
        { gap: best.right.gap, left: (rect.right + best.right.r.left) / 2, top: Math.max(10, y - 11) });
      any = true;
    }
    if (best.top) {
      const x1 = Math.max(rect.left, best.top.r.left);
      const x2 = Math.min(rect.right, best.top.r.right);
      const x = (x1 + x2) / 2;
      setLine('top',
        { left: x, top: best.top.r.bottom, width: 1, height: rect.top - best.top.r.bottom },
        { gap: best.top.gap, left: x, top: (best.top.r.bottom + rect.top) / 2 });
      any = true;
    }
    if (best.bottom) {
      const x1 = Math.max(rect.left, best.bottom.r.left);
      const x2 = Math.min(rect.right, best.bottom.r.right);
      const x = (x1 + x2) / 2;
      setLine('bottom',
        { left: x, top: rect.bottom, width: 1, height: best.bottom.r.top - rect.bottom },
        { gap: best.bottom.gap, left: x, top: (rect.bottom + best.bottom.r.top) / 2 });
      any = true;
    }
    ui.gaps.hidden = !any;
  }

  function nudgeSelection(dx, dy) {
    if (!selectedEls.size) return;
    let moved = 0;
    selectedEls.forEach((el) => {
      if (el.dataset.leScope === 'nav') return;
      const draft = ensureStyleDraft(el);
      const offset = parseTranslate(draft.props.translate);
      draft.props.translate = `${offset.x + dx}px ${offset.y + dy}px`;
      el.style.translate = draft.props.translate;
      moved += 1;
    });
    if (!moved) return;
    syncStyleState();
    scheduleEditorHistory();
    repositionFloatTools();
    setStatus(
      `Digeser ${dx > 0 ? '+' : ''}${dx}px, ${dy > 0 ? '+' : ''}${dy}px. Klik Simpan untuk menerbitkan.`
    );
  }

  function syncStyleState() {
    if (!ui || !selectedEl) return;
    const computed = getComputedStyle(selectedEl);
    const draft = styleDraft.get(styleKeyOf(selectedEl));
    const props = draft ? draft.props : {};
    const align = String(props.textAlign || computed.textAlign || '')
      .replace('start', 'left')
      .replace('end', 'right');
    ui.styleAlign.querySelectorAll('[data-style-align]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.styleAlign === align));
    });
    const weight = parseInt(props.fontWeight || computed.fontWeight, 10) || 400;
    const italic = (props.fontStyle || computed.fontStyle) === 'italic';
    const underline = String(props.textDecoration || computed.textDecorationLine || '').includes('underline');
    const toggles = { bold: weight >= 600, italic, underline };
    ui.styleTools.querySelectorAll('[data-style-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(Boolean(toggles[btn.dataset.styleToggle])));
    });
  }

  function syncStyleControls(el) {
    if (!ui || !el) return;
    const computed = getComputedStyle(el);
    const draft = styleDraft.get(styleKeyOf(el));
    const props = draft ? draft.props : {};
    ui.styleColor.value = toHexColor(props.color || computed.color);
    ui.styleBg.value = toHexColor(props.backgroundColor || computed.backgroundColor);
    const size = Math.round(parseFloat(props.fontSize || computed.fontSize) || 16);
    ui.styleSize.value = String(Math.min(72, Math.max(10, size)));
    ui.styleSizeOut.value = `${size}px`;
    const z = props.zIndex != null ? props.zIndex : (computed.zIndex === 'auto' ? '' : computed.zIndex);
    if (ui.styleZ) ui.styleZ.value = z;
    syncStyleState();
    syncBoxControls(el);
  }

  function measureContentBox() {
    const main = document.querySelector('main');
    if (!main) return null;
    const rect = main.getBoundingClientRect();
    const cs = getComputedStyle(main);
    const left = Math.max(0, rect.left + parseFloat(cs.paddingLeft || 0));
    const right = Math.min(window.innerWidth, rect.right - parseFloat(cs.paddingRight || 0));
    if (right - left < 40) return null;
    return { left, right, width: right - left, top: rect.top };
  }

  function hideMeasureSelection() {
    if (!ui) return;
    [ui.mSelL, ui.mSelR, ui.mSelLT, ui.mSelRT, ui.mSelW].forEach((el) => {
      if (el) el.hidden = true;
    });
  }

  function renderMeasure() {
    if (!ui || !ui.measure) return;
    if (!editing || !measureOn) {
      ui.measure.hidden = true;
      hideGapGuides();
      if (ui.measureReadL) ui.measureReadL.textContent = 'kiri —';
      if (ui.measureReadR) ui.measureReadR.textContent = 'kanan —';
      return;
    }
    const box = measureContentBox();
    if (!box) {
      ui.measure.hidden = true;
      hideGapGuides();
      return;
    }
    ui.measure.hidden = false;
    if (ui.measureReadL) ui.measureReadL.textContent = `kiri ${Math.round(box.left)}px`;
    if (ui.measureReadR) ui.measureReadR.textContent = `kanan ${Math.round(window.innerWidth - box.right)}px`;

    const top = Math.max(8, Math.min(window.innerHeight - 34, box.top + 8));
    ui.mEdgeL.style.left = `${Math.round(box.left)}px`;
    ui.mEdgeR.style.left = `${Math.round(box.right)}px`;

    ui.mTagL.textContent = `kiri ${Math.round(box.left)}px`;
    ui.mTagL.style.left = `${Math.round(box.left) + 4}px`;
    ui.mTagL.style.right = 'auto';
    ui.mTagL.style.top = `${top}px`;

    ui.mTagR.textContent = `kanan ${Math.round(window.innerWidth - box.right)}px`;
    ui.mTagR.style.left = 'auto';
    ui.mTagR.style.right = `${Math.round(window.innerWidth - box.right) + 4}px`;
    ui.mTagR.style.top = `${top}px`;

    ui.mTagW.textContent = `lebar ${Math.round(box.width)}px`;
    ui.mTagW.style.left = `${Math.round(box.left + box.width / 2)}px`;
    ui.mTagW.style.transform = 'translateX(-50%)';
    ui.mTagW.style.top = `${top + 22}px`;

    const el = selectedEl;
    if (!el || el === document.querySelector('main') || !el.isConnected) {
      hideMeasureSelection();
      hideGapGuides();
      return;
    }
    const rect = el.getBoundingClientRect();
    if (!rect.width && !rect.height) {
      hideMeasureSelection();
      hideGapGuides();
      return;
    }
    const mid = Math.max(24, Math.min(window.innerHeight - 24, rect.top + rect.height / 2));
    const leftGap = Math.max(0, rect.left - box.left);
    const rightGap = Math.max(0, box.right - rect.right);

    ui.mSelL.hidden = false;
    ui.mSelL.style.left = `${Math.round(box.left)}px`;
    ui.mSelL.style.top = `${Math.round(mid)}px`;
    ui.mSelL.style.width = `${Math.round(leftGap)}px`;

    ui.mSelR.hidden = false;
    ui.mSelR.style.left = `${Math.round(Math.min(box.right, rect.right))}px`;
    ui.mSelR.style.top = `${Math.round(mid)}px`;
    ui.mSelR.style.width = `${Math.round(rightGap)}px`;

    ui.mSelLT.hidden = false;
    ui.mSelLT.textContent = `kiri ${Math.round(leftGap)}px`;
    ui.mSelLT.style.left = `${Math.round(box.left + leftGap / 2)}px`;
    ui.mSelLT.style.transform = 'translateX(-50%)';
    ui.mSelLT.style.top = `${Math.round(mid) - 20}px`;

    ui.mSelRT.hidden = false;
    ui.mSelRT.textContent = `kanan ${Math.round(rightGap)}px`;
    ui.mSelRT.style.left = `${Math.round(Math.min(box.right, rect.right) + rightGap / 2)}px`;
    ui.mSelRT.style.transform = 'translateX(-50%)';
    ui.mSelRT.style.top = `${Math.round(mid) - 20}px`;

    ui.mSelW.hidden = false;
    ui.mSelW.textContent = `lebar ${Math.round(rect.width)}px`;
    ui.mSelW.style.left = `${Math.round(rect.left + rect.width / 2)}px`;
    ui.mSelW.style.transform = 'translateX(-50%)';
    ui.mSelW.style.top = `${Math.max(8, Math.round(rect.top) - 22)}px`;
    showGapGuides(el, measureNeighborsFor(el));
  }

  function linkTargetOf(el) {
    if (!el || el.dataset.leScope === 'nav') return null;
    const anchor = el.closest('a');
    if (!anchor || anchor.closest('.le-panel, .le-fab, .le-float, .le-ctx, .le-toast, [data-le-ui]')) return null;
    return anchor;
  }

  function syncLinkToggle() {
    if (!ui || !ui.linkToggle) return;
    const anchor = linkTargetOf(selectedEl);
    if (!anchor) {
      ui.linkToggle.hidden = true;
      return;
    }
    const unlinked = anchor.dataset.leUnlinked === '1';
    if (!unlinked && !anchor.hasAttribute('href')) {
      ui.linkToggle.hidden = true;
      return;
    }
    ui.linkToggle.hidden = false;
    ui.linkToggle.textContent = unlinked ? 'Pasang lagi fungsi link' : 'Hapus fungsi link';
    ui.linkToggle.title = unlinked
      ? 'Kembalikan fungsi link pada elemen ini'
      : 'Elemen tetap tampil, hanya tidak membuka halaman saat diklik';
  }

  function toggleSelectedLink() {
    if (!editing || !selectedEl) return;
    const anchor = linkTargetOf(selectedEl);
    if (!anchor) return;
    if (anchor.dataset.leUnlinked === '1') {
      const original = pageUnlinkedEls.get(anchor);
      if (original && original.href != null) anchor.setAttribute('href', original.href);
      pageUnlinkedEls.delete(anchor);
      delete anchor.dataset.leUnlinked;
      delete anchor.dataset.leLinkKey;
      setStatus('Fungsi link dipasang lagi. Klik Simpan untuk menerbitkan.');
    } else if (anchor.hasAttribute('href')) {
      pageUnlinkedEls.set(anchor, { href: anchor.getAttribute('href') });
      anchor.removeAttribute('href');
      anchor.dataset.leUnlinked = '1';
      anchor.dataset.leLinkKey = moveKey(anchor);
      setStatus('Fungsi link dihapus. Klik Simpan untuk menerbitkan.');
    } else {
      return;
    }
    syncLinkToggle();
    commitEditorHistory();
  }

  function renderSelectionPanel() {
    if (!ui) return;
    const el = selectedEl;
    if (!el) {
      ui.selected.hidden = true;
      ui.deleteEl.hidden = true;
      if (ui.linkToggle) ui.linkToggle.hidden = true;
      ui.imgTools.hidden = true;
      ui.imgUrl.value = '';
      if (ui.styleTools) ui.styleTools.hidden = true;
      ui.float.hidden = true;
      renderMeasure();
      return;
    }
    const kind = el.dataset.leKind || 'block';
    const count = selectedEls.size;
    ui.selected.hidden = false;
    ui.tag.textContent = count > 1 ? `${count} elemen` : kind === 'img' ? 'Gambar' : el.tagName.toLowerCase();
    ui.key.textContent = count > 1 ? 'Panah: geser · Shift: 10px' : el.dataset.leKey || styleKeyOf(el);
    if (ui.deleteEl) ui.deleteEl.hidden = el.dataset.leScope === 'nav';
    syncLinkToggle();
    if (ui.quick) {
      ui.quick.hidden = el.dataset.leScope === 'nav';
      const lineBtn = ui.quick.querySelector('[data-quick="noline"]');
      if (lineBtn) {
        const computed = getComputedStyle(el);
        const hasBorder = ['Top', 'Right', 'Bottom', 'Left'].some((side) => parseFloat(computed[`border${side}Width`]) > 0);
        lineBtn.hidden = !hasBorder;
      }
    }
    if (count === 1 && kind === 'img') {
      ui.imgTools.hidden = false;
      const src = el.getAttribute('src') || '';
      ui.imgUrl.value = src.startsWith('data:') ? '' : src;
    } else {
      ui.imgTools.hidden = true;
      ui.imgUrl.value = '';
    }
    if (ui.styleTools) {
      ui.styleTools.hidden = count > 1 || el.dataset.leScope === 'nav';
      if (!ui.styleTools.hidden) syncStyleControls(el);
    }
    const grip = ui.float.querySelector('.le-float-grip');
    const resize = ui.float.querySelector('.le-float-resize');
    if (grip) grip.hidden = count > 1;
    if (resize) resize.hidden = count > 1;
    showFloatTools(el);
    updateResizeHandles();
    renderMeasure();
  }

  function selectElement(el, additive) {
    if (!el) return;
    gapNeighborCache = { el: null, rects: [] };
    if (additive) {
      if (selectedEls.has(el)) {
        selectedEls.delete(el);
        el.classList.remove('le-selected');
        if (selectedEl === el) selectedEl = [...selectedEls].pop() || null;
      } else {
        selectedEls.add(el);
        selectedEl = el;
        el.classList.add('le-selected');
      }
    } else if (!(selectedEls.size === 1 && selectedEls.has(el))) {
      selectedEls.forEach((selected) => selected.classList.remove('le-selected'));
      selectedEls.clear();
      selectedEls.add(el);
      selectedEl = el;
      el.classList.add('le-selected');
    }
    // Keluar dari mode ketik teks supaya tombol panah menggeser blok, bukan kursor.
    const active = document.activeElement;
    if ((additive || el.dataset.leKind !== 'text') && active && active !== el && active.isContentEditable) {
      active.blur();
    }
    renderSelectionPanel();
  }

  function deleteSelectedElement() {
    if (!editing || !selectedEls.size) return;
    const targets = [...selectedEls].filter((el) => el.dataset.leScope !== 'nav');
    targets.forEach((el) => {
      if (!el.dataset.leKey) el.dataset.leKey = cssPath(el);
      if (!deletedElements.has(el)) {
        deletedElements.set(el, { display: el.style.display, hidden: el.dataset.leHidden || '' });
      }
      el.removeAttribute('contenteditable');
      el.style.display = 'none';
      el.dataset.leHidden = '1';
      el.classList.remove('le-selected');
    });
    selectedEls.clear();
    selectedEl = null;
    renderSelectionPanel();
    updatePageRestoreButton();
    commitEditorHistory();
    setStatus(
      targets.length
        ? 'Elemen dihapus. Klik Simpan, atau “Tampilkan elemen dihapus” untuk mengembalikan.'
        : 'Elemen menu tidak bisa dihapus dari sini.'
    );
  }

  function restoreEditOriginals() {
    editOriginals.forEach(({ el, kind, value, scope }) => {
      if (!el || !el.isConnected) return;
      if (kind === 'img') el.setAttribute('src', value);
      else if (scope === 'nav') el.textContent = value;
      else el.innerHTML = value;
    });
  }

  function cancelEdit() {
    if (!editing) return;
    styleDraft.forEach((draft) => {
      if (draft.el && draft.el.isConnected) draft.el.setAttribute('style', draft.original);
    });
    styleDraft.clear();
    restoreEditOriginals();
    applyNavOverrides(navApplied);
    restoreNavBaseline();
    restorePagePositions();
    const baselinePage = normalizePageLayout(pageLayoutBaseline || JSON.stringify({ hidden: [], moves: [] }));
    applyPageLayout(baselinePage);
    pageMoveLog = baselinePage.moves.slice();
    exitEdit();
  }

  function collectChanges() {
    const overrides = {};
    document.querySelectorAll('[data-le-key]').forEach((el) => {
      const key = el.dataset.leKey;
      const kind = el.dataset.leKind || 'text';
      const original = editOriginals.get(key);
      if (!key || !original) return;
      let current;
      if (kind === 'img') {
        current = el.getAttribute('src') || '';
        if (current === original.value) return;
      } else if (el.dataset.leScope === 'nav') {
        current = el.textContent.replace(/\s+/g, ' ').trim();
        if (current === String(original.value).replace(/\s+/g, ' ').trim()) return;
      } else {
        current = sanitizeHTML(el.innerHTML);
        if (current === (original.compare == null ? original.value : original.compare)) return;
      }
      overrides[key] = { kind, value: current };
    });
    return overrides;
  }

  function splitNavOverrides(overrides) {
    const pageOverrides = {};
    const navOverrides = {};
    Object.entries(overrides).forEach(([key, entry]) => {
      if (key.startsWith('nav:')) navOverrides[key] = entry;
      else pageOverrides[key] = entry;
    });
    return { pageOverrides, navOverrides };
  }

  async function postOverrides(pageId, overrides, token) {
    const res = await fetch(apiUrl(`/api/content?page=${encodeURIComponent(pageId)}`), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ overrides }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Gagal menyimpan (HTTP ${res.status})`);
    return data;
  }

  async function saveEdit() {
    if (!editing) return;
    const token = getToken();
    if (!token) {
      setStatus('Sesi login habis. Silakan login Google lagi.', 'error');
      return;
    }
    const all = collectChanges();
    Object.assign(all, collectStyleChanges());
    const draftLayout = collectNavLayout();
    const baseline = navLayoutBaseline || JSON.stringify(emptyNavLayout());
    if (JSON.stringify(draftLayout) !== baseline) {
      all['nav:layout'] = { kind: 'text', value: JSON.stringify(draftLayout) };
    }
    const { pageOverrides, navOverrides } = splitNavOverrides(all);

    const draftPageLayout = collectPageLayout();
    const pageBaseline = pageLayoutBaseline || JSON.stringify({ hidden: [] });
    if (JSON.stringify(draftPageLayout) !== pageBaseline) {
      pageOverrides.__layout = { kind: 'text', value: JSON.stringify(draftPageLayout) };
    }

    const count = Object.keys(pageOverrides).length + Object.keys(navOverrides).length;
    if (!count) {
      setStatus('Tidak ada perubahan.');
      toast('Tidak ada perubahan.');
      return;
    }
    const pageCount = Object.keys(pageOverrides).length;
    const navCount = Object.keys(navOverrides).length;

    ui.save.disabled = true;
    ui.cancel.disabled = true;
    setStatus(`Menyimpan ${count} perubahan…`);
    try {
      if (pageCount) {
        await postOverrides(page, pageOverrides, token);
        applied = Object.assign({}, applied, pageOverrides);
        writeCache(page, applied);
      }
      if (navCount) {
        await postOverrides(NAV_PAGE, navOverrides, token);
        navApplied = Object.assign({}, navApplied, navOverrides);
        writeCache(NAV_PAGE, navApplied);
      }
      exitEdit(false);
      toast(`${count} perubahan disimpan.`);
      if (window.parent !== window) {
        window.parent.postMessage({ type: 'nihongo-edit-saved', page }, location.origin);
      }
    } catch (err) {
      setStatus(err.message || 'Gagal menyimpan.', 'error');
    } finally {
      if (ui) {
        ui.save.disabled = false;
        ui.cancel.disabled = false;
      }
    }
  }

  async function resetPage() {
    if (!editing) return;
    if (!window.confirm('Kembalikan semua teks/gambar di halaman ini ke versi asli?')) return;
    const token = getToken();
    if (!token) {
      setStatus('Sesi login habis. Silakan login Google lagi.', 'error');
      return;
    }
    ui.reset.disabled = true;
    setStatus('Mereset halaman…');
    try {
      const res = await fetch(apiUrl(`/api/content?page=${encodeURIComponent(page)}`), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ reset: true }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Gagal reset (HTTP ${res.status})`);
      clearCache(page);
      location.reload();
    } catch (err) {
      setStatus(err.message || 'Gagal reset.', 'error');
      ui.reset.disabled = false;
    }
  }

  function updateResetMenuButton() {
    if (!ui || !ui.resetMenu) return;
    const hasNav = navApplied && Object.keys(navApplied).some((key) => key.startsWith('nav:'));
    ui.resetMenu.hidden = !hasNav;
    if (ui.restoreMenu) ui.restoreMenu.hidden = navHiddenEls.size === 0;
  }

  async function resetMenu() {
    const token = getToken();
    if (!token) {
      setStatus('Sesi login habis. Silakan login Google lagi.', 'error');
      return;
    }
    if (!window.confirm('Kembalikan semua teks menu ke versi asli?')) return;
    ui.resetMenu.disabled = true;
    setStatus('Mereset teks menu…');
    try {
      const res = await fetch(apiUrl(`/api/content?page=${encodeURIComponent(NAV_PAGE)}`), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ reset: true }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Gagal reset menu (HTTP ${res.status})`);
      clearCache(NAV_PAGE);
      location.reload();
    } catch (err) {
      setStatus(err.message || 'Gagal reset menu.', 'error');
      ui.resetMenu.disabled = false;
    }
  }

  // =========================================================================
  // Upload gambar (kompres di browser)
  // =========================================================================
  function loadImageFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Gambar tidak bisa dibaca.'));
      };
      img.src = url;
    });
  }

  async function compressImage(file) {
    const img = await loadImageFile(file);
    const maxSide = 1400;
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);

    let out = canvas.toDataURL('image/webp', 0.82);
    if (!out.startsWith('data:image/webp')) out = canvas.toDataURL('image/jpeg', 0.82);
    let quality = 0.72;
    while (out.length > 680000 && quality >= 0.4) {
      out = canvas.toDataURL('image/jpeg', quality);
      quality -= 0.08;
    }
    if (out.length > 700000) throw new Error('Gambar masih terlalu besar setelah dikompres.');
    return out;
  }

  async function uploadImage(file) {
    if (!selectedEl || selectedEl.dataset.leKind !== 'img') return;
    setStatus('Memproses gambar…');
    try {
      const dataUrl = await compressImage(file);
      selectedEl.setAttribute('src', dataUrl);
      scheduleEditorHistory();
      ui.imgUrl.value = '';
      setStatus('Gambar siap. Klik Simpan untuk menerbitkan.', 'ok');
    } catch (err) {
      setStatus(err.message || 'Gagal memproses gambar.', 'error');
    }
  }

  // =========================================================================
  // Event global (hanya aktif saat mode edit)
  // =========================================================================
  document.addEventListener(
    'click',
    (event) => {
      if (!editing) return;
      const rawTarget = event.target instanceof Element ? event.target : null;
      if (!rawTarget) return;
      if (rawTarget.closest('.le-panel, .le-fab, .le-float, .le-ctx, .le-toast, .le-nav-tools, .le-empty, .le-hidden-box, [data-le-ui]')) return;
      // Menu dan akordeon navigasi tetap bisa dibuka/ditutup saat mode edit.
      if (rawTarget.closest('#btnNavBurger, #navBurgerPanel button')) return;
      const target = resolveSelectableTarget(rawTarget) || rawTarget;
      // Mode edit: klik memilih elemen, bukan menjalankan kontrol halaman
      // (tab deck, tombol audio, link).
      if (target.closest('a, button, input, select, textarea, label, summary, [onclick], [role="button"]')) {
        event.preventDefault();
      }
      event.stopPropagation();
      const additive = event.shiftKey || event.ctrlKey || event.metaKey;
      // Tabel hafalan: klik sel mana pun memilih seluruh blok tabel,
      // supaya bisa digeser/disunting sebagai satu kesatuan.
      const sheetBlock = target.closest('.sheet');
      if (sheetBlock && target.closest('table')) {
        event.preventDefault();
        event.stopPropagation();
        selectElement(sheetBlock, additive);
        return;
      }
      const img = event.target.closest('img[data-le-kind="img"]');
      if (img) {
        event.preventDefault();
        event.stopPropagation();
        selectElement(img, additive);
        return;
      }
      // Jangan biarkan klik pada link berpindah halaman saat mode edit.
      if (event.target.closest('a')) event.preventDefault();
      const text = event.target.closest('[data-le-kind="text"]');
      if (text) {
        if (event.target.closest('a,button')) event.preventDefault();
        event.stopPropagation();
        selectElement(text, additive);
        if (!additive) {
          try {
            text.focus({ preventScroll: true });
          } catch {}
          const range = document.caretRangeFromPoint?.(event.clientX, event.clientY);
          if (range) {
            const sel = window.getSelection();
            if (sel) {
              sel.removeAllRanges();
              sel.addRange(range);
            }
          }
        }
        return;
      }
      // Elemen selain teks/gambar (kartu, tombol, section, div) dipilih untuk diatur gayanya.
      if (target.closest('.le-panel, .le-fab, .le-float, .le-ctx, .le-toast, [data-le-ui]')) return;
      if (target === document.body || target === document.documentElement) return;
      if (isSkippedEl(target)) {
        toast('Elemen ini bagian dari antarmuka editor atau kontrol form.');
        return;
      }
      const textLocked = isTextLocked(target);
      // Gambar yang dimuat belakangan oleh skrip (mis. avatar) didaftarkan saat diklik.
      const rawImg = target.closest('img');
      if (rawImg && !rawImg.dataset.leKey && !isSkippedEl(rawImg) && !textLocked) {
        const key = cssPath(rawImg);
        if (key) {
          rawImg.dataset.leKey = key;
          rawImg.dataset.leKind = 'img';
          if (!editOriginals.has(key)) {
            editOriginals.set(key, { el: rawImg, kind: 'img', value: rawImg.getAttribute('src') || '' });
          }
          event.preventDefault();
          event.stopPropagation();
          selectElement(rawImg, additive);
          return;
        }
      }
      // Wadah teks murni (mis. <div>PREMIUM</div>) didaftarkan agar langsung bisa disunting.
      if (!textLocked && !target.dataset.leKey && ownText(target)) {
        const key = cssPath(target);
        if (key) {
          target.dataset.leKey = key;
          target.dataset.leKind = 'text';
          target.setAttribute('contenteditable', 'true');
          if (!editOriginals.has(key)) {
            editOriginals.set(key, {
              el: target,
              kind: 'text',
              value: target.innerHTML,
              compare: sanitizeHTML(target.innerHTML),
            });
          }
        }
      }
      event.preventDefault();
      event.stopPropagation();
      selectElement(target, additive);
      if (textLocked && !target.dataset.leKey && !textLockHinted) {
        textLockHinted = true;
        toast('Teks bagian ini dibuat skrip. Gaya, ukuran, posisi, sembunyi, dan hapus tetap bisa.');
      }
    },
    true
  );

  document.addEventListener('input', (event) => {
    if (!editing || restoringHistory) return;
    const el = event.target instanceof Element ? event.target.closest('[data-le-key]') : null;
    if (el) scheduleEditorHistory();
  }, true);

  document.addEventListener('focusin', (event) => {
    if (!editing) return;
    const el = event.target.closest('[data-le-kind]');
    if (el && !selectedEls.has(el)) selectElement(el);
  });

  document.addEventListener('keydown', (event) => {
    if (!editing) return;
    if (event.target instanceof Element && event.target.closest('[data-le-ui]')) return;
    if (event.key === 'Escape') {
      if (event.target instanceof Element && event.target.closest('.le-panel')) return;
      const active = document.activeElement;
      if (active && active !== document.body && (active.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName))) {
        event.preventDefault();
        active.blur();
        return;
      }
      event.preventDefault();
      cancelEdit();
    } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
      event.preventDefault();
      saveEdit();
    } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
      if (event.target instanceof Element && event.target.matches('input, textarea')) return;
      event.preventDefault();
      if (event.shiftKey) redoEditor();
      else undoEditor();
    } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'y') {
      if (event.target instanceof Element && event.target.matches('input, textarea')) return;
      event.preventDefault();
      redoEditor();
    } else if (!event.altKey && !event.metaKey && !event.ctrlKey) {
      const steps = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
      };
      const dir = steps[event.key];
      if (!dir || !selectedEls.size) return;
      const active = document.activeElement;
      if (active && (active.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName))) return;
      event.preventDefault();
      const step = event.shiftKey ? 10 : 1;
      nudgeSelection(dir[0] * step, dir[1] * step);
    }
  });

  // =========================================================================
  // Init
  // =========================================================================
  function init() {
    const cached = readCache(page);
    if (cached && cached.overrides) {
      applyOverrides(cached.overrides);
      clearEarlyGuard('page');
    }
    const cachedNav = readCache(NAV_PAGE);
    if (cachedNav && cachedNav.overrides) {
      applyNavOverrides(cachedNav.overrides);
      clearEarlyGuard('nav');
    }

    // Beberapa halaman memanggil mountSiteNav() ulang setelah login/progres,
    // yang menimpa teks menu. Bungkus agar override diterapkan lagi.
    if (typeof window.mountSiteNav === 'function' && !window.__leNavWrapped) {
      const originalMount = window.mountSiteNav;
      window.mountSiteNav = function wrappedMountSiteNav(...args) {
        const result = originalMount.apply(this, args);
        try {
          applyNavOverrides(navApplied);
        } catch {}
        return result;
      };
      window.__leNavWrapped = true;
    }

    fetchContent(page);
    fetchContent(NAV_PAGE);

    ensureUi();
    checkAdmin();
    setInterval(checkAdmin, 5000);

    window.addEventListener(
      'scroll',
      () => {
        if (editing) {
          repositionFloatTools();
          updateResizeHandles();
          renderMeasure();
        }
      },
      true
    );
    window.addEventListener('resize', () => {
      if (editing) {
        repositionFloatTools();
        updateResizeHandles();
        renderMeasure();
      }
      if (ui && ui.panel && ui.panel.style.left) {
        applyPanelPos(clampPanelPos(parseFloat(ui.panel.style.left), parseFloat(ui.panel.style.top)));
      }
    });
  }

  window.NihongoEdit = {
    isAdmin: () => Boolean(adminUser),
    isEditing: () => editing,
    stats: () => editStats,
    enter: () => {
      if (!adminUser) return false;
      enterEdit();
      return editing;
    },
    cancel: () => cancelEdit(),
    save: () => saveEdit(),
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
