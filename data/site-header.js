/* ==========================================================================
   Site header bar (reusable)
   --------------------------------------------------------------------------
   A self-contained version of the homepage header for pages that do not load
   Tailwind (the print pages). Drop this in before </body>:

       <script src="data/site-header.js"></script>

   It injects a fixed header, keeps the page content clear of it, and — when a
   print sidebar (.print-controls) is present — moves that sidebar below the
   header so the two never overlap. Hidden automatically when printing.
   ========================================================================== */
(() => {
  if (document.getElementById('nbSiteHeader')) return;

  const NAV_GROUPS = [
    {
      label: 'Belajar',
      items: [
        { key: 'roadmap', label: 'Roadmap & Rencana', href: 'roadmap.html' },
        { key: 'mengenal-kana', label: 'Mengenal Kana', href: 'mengenal-kana.html' },
        { key: 'kana', label: 'Flashcard Kana & Kanji', href: 'kana.html' },
        { key: 'flashcard-deck', label: 'Flashcard Kata', href: 'flashcard-deck.html?deck=kerja' },
        { key: 'kosakata', label: 'Kosakata Bergambar', href: 'kosakata.html' },
        { key: 'imjapan', label: 'Kotoba Tekisuto (878)', href: 'imjapan.html' },
        { key: 'catatan-penting', label: 'Catatan Penting per Bab', href: 'catatan-penting.html' },
        { key: 'modul', label: 'Buku Tekisito', href: 'modul.html' },
      ],
    },
    {
      label: 'Latihan',
      items: [
        { key: 'hafalan-4-lembar', label: 'Hafalan 4 Lembar', href: 'hafalan-4-lembar.html' },
        { key: 'tulis', label: 'Latihan Tulis Kana', href: 'tulis.html' },
        { key: 'tekisuto', label: 'Tekisuto no Kotoba', href: 'tekisuto.html' },
      ],
    },
    {
      label: 'Akun',
      items: [
        { key: 'progress', label: 'Track Progress', href: 'progress.html' },
        { key: 'profile', label: 'Profil', href: 'profile.html' },
      ],
    },
    {
      label: 'Lainnya',
      items: [
        { key: 'print', label: 'Cetak', href: 'print.html', ownerOnly: true },
        { key: 'about', label: 'About', href: 'about.html', ownerOnly: true },
        { key: 'contact', label: 'Contact', href: 'contact.html', ownerOnly: true },
        { key: 'admin', label: 'Panel Admin', href: 'admin.html', ownerOnly: true },
      ],
    },
  ];

  const OWNER_EMAIL = 'aridlwan1@gmail.com';

  function isOwner() {
    try {
      const user = JSON.parse(localStorage.getItem('nihongo_user_v1') || 'null');
      return String(user && user.email || '').toLowerCase() === OWNER_EMAIL;
    } catch (e) {
      return false;
    }
  }

  const currentPage = (() => {
    const file = (location.pathname.split('/').pop() || 'index.html').replace(/\.html?$/i, '');
    return file || 'index';
  })();

  const BURGER_SVG = '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>';
  const CLOSE_SVG = '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>';
  const HOME_SVG = '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10.5L12 3l9 7.5M5.5 9.5V20a1 1 0 001 1H10v-5h4v5h3.5a1 1 0 001-1V9.5"/></svg>';
  const SUN_SVG = '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>';
  const MOON_SVG = '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>';

  const style = document.createElement('style');
  style.id = 'nbSiteHeaderStyle';
  style.textContent = `
    #nbSiteHeader {
      --nbsh-bg: var(--nb-bg, #F7F4ED);
      --nbsh-ink: var(--nb-ink, #1F1C18);
      --nbsh-border: var(--nb-border, #DDD5C6);
      --nbsh-shadow: var(--nb-shadow, transparent);
      --nbsh-yellow: var(--nb-yellow, #2B3742);
      --nbsh-yellow-ink: var(--nb-yellow-ink, #FFFFFF);
      --nbsh-muted: var(--nb-muted, #6E685D);
      --nbsh-surface-alt: var(--nb-surface-alt, #F2ECDF);
      --nbsh-blue-soft: var(--nb-blue-soft, #F2ECDF);
      --nbsh-blue-ink: var(--nb-blue-ink, #1F1C18);
      --nbsh-surface: var(--nb-surface, #FBF8F1);
      --nbsh-serif: var(--site-serif, 'Noto Serif', 'Noto Serif JP', Georgia, serif);
      --nbsh-serif-jp: var(--site-serif-jp, 'Noto Serif JP', 'Noto Serif', serif);

      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1200;
      background-color: var(--nbsh-bg);
      color: var(--nbsh-ink);
      border-bottom: 1px solid var(--nbsh-border);
      box-shadow: none;
      font-family: var(--nbsh-serif);
      padding: 10px 16px;
      box-sizing: border-box;
    }
    #nbSiteHeader *,
    #nbSiteHeader *::before,
    #nbSiteHeader *::after { box-sizing: border-box; }

    #nbSiteHeader .nbsh-inner {
      max-width: 1440px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    #nbSiteHeader .nbsh-brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      text-decoration: none;
      color: inherit;
    }
    #nbSiteHeader .nbsh-logo {
      width: 36px;
      height: 36px;
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--nbsh-border);
      border-radius: 3px;
      background-color: var(--nbsh-surface);
      color: var(--nbsh-ink);
      box-shadow: none;
      font-family: var(--nbsh-serif-jp);
      font-weight: 500;
      font-size: 18px;
      line-height: 1;
    }
    #nbSiteHeader .nbsh-title {
      font-size: 16px;
      font-weight: 500;
      letter-spacing: -0.015em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    #nbSiteHeader .nbsh-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 0 0 auto;
    }
    #nbSiteHeader .nbsh-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 36px;
      padding: 0 12px;
      border: 1px solid var(--nbsh-border);
      border-radius: 3px;
      background-color: var(--nbsh-surface);
      color: var(--nbsh-ink);
      box-shadow: none;
      font: inherit;
      font-size: 12.5px;
      font-weight: 500;
      text-decoration: none;
      cursor: pointer;
      transition: transform 0.1s ease, box-shadow 0.14s ease, background-color 0.14s ease;
      white-space: nowrap;
    }
    #nbSiteHeader .nbsh-btn:hover {
      background-color: var(--nbsh-surface-alt);
      box-shadow: none;
    }
    #nbSiteHeader .nbsh-btn:active {
      transform: none;
      box-shadow: none;
    }
    #nbSiteHeader .nbsh-btn.nbsh-icon-btn {
      width: 36px;
      padding: 0;
    }
    #nbSiteHeader .nbsh-menu-btn {
      background-color: var(--nbsh-yellow);
      color: var(--nbsh-yellow-ink);
    }
    #nbSiteHeader .nbsh-menu-wrap { position: relative; }

    #nbSiteHeader .nbsh-panel {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      z-index: 1300;
      width: min(320px, calc(100vw - 24px));
      max-height: min(72vh, 560px);
      overflow-y: auto;
      padding: 12px;
      border: 1px solid var(--nbsh-border);
      border-radius: 3px;
      background-color: var(--nbsh-surface);
      color: var(--nbsh-ink);
      box-shadow: 0 8px 22px rgba(28, 25, 21, 0.10);
    }
    #nbSiteHeader .nbsh-panel[hidden] { display: none; }
    #nbSiteHeader .nbsh-group + .nbsh-group { margin-top: 10px; }
    #nbSiteHeader .nbsh-group-label {
      padding: 2px 6px 5px;
      font-size: 10.5px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--nbsh-muted);
    }
    #nbSiteHeader .nbsh-link {
      display: block;
      padding: 7px 10px;
      border-radius: 2px;
      color: var(--nbsh-ink);
      font-size: 12.5px;
      font-weight: 700;
      text-decoration: none;
      line-height: 1.25;
    }
    #nbSiteHeader .nbsh-link:hover {
      background-color: var(--nbsh-surface-alt);
    }
    #nbSiteHeader .nbsh-link.is-active {
      background-color: var(--nbsh-yellow);
      color: var(--nbsh-yellow-ink);
      font-weight: 800;
    }
    #nbSiteHeader .nbsh-link.is-active::after {
      content: ' · Aktif';
      font-family: 'Geist Mono', ui-monospace, monospace;
      font-size: 10px;
      opacity: 0.8;
    }
    #nbSiteHeader .nbsh-home-link {
      display: block;
      margin-bottom: 8px;
      padding: 7px 10px;
      border-radius: 2px;
      background-color: var(--nbsh-blue-soft);
      color: var(--nbsh-blue-ink);
      font-size: 12.5px;
      font-weight: 800;
      text-decoration: none;
    }

    /* Keep page content clear of the fixed header. */
    @media screen {
      body.nbsh-has-header {
        padding-top: calc(var(--nbsh-h, 58px) + 24px);
      }
      /* Print pages: park the fixed control sidebar below the header. */
      body.nbsh-has-header .print-controls {
        top: calc(var(--nbsh-h, 58px) + 16px);
      }
    }

    @media (max-width: 520px) {
      #nbSiteHeader .nbsh-title { font-size: 14px; }
      #nbSiteHeader .nbsh-home-btn-label { display: none; }
    }

    @media print {
      #nbSiteHeader { display: none !important; }
      body.nbsh-has-header { padding-top: 0 !important; }
    }
  `;
  document.head.appendChild(style);

  const owner = isOwner();
  const groupsHtml = NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => !item.ownerOnly || owner),
  })).filter((group) => group.items.length).map((group) => `
    <div class="nbsh-group">
      <div class="nbsh-group-label">${group.label}</div>
      ${group.items.map((item) => `
        <a class="nbsh-link${item.key === currentPage ? ' is-active' : ''}" href="${item.href}">${item.label}</a>
      `).join('')}
    </div>
  `).join('');

  const header = document.createElement('header');
  header.id = 'nbSiteHeader';
  header.setAttribute('role', 'banner');
  header.innerHTML = `
    <div class="nbsh-inner">
      <a class="nbsh-brand" href="index.html" aria-label="Belajar JFT Basic — Beranda">
        <span class="nbsh-logo font-jp" aria-hidden="true">日</span>
        <span class="nbsh-title">Belajar JFT Basic</span>
      </a>
      <nav class="nbsh-actions" aria-label="Navigasi utama">
        <a class="nbsh-btn nbsh-icon-btn" href="index.html" title="Beranda" aria-label="Beranda">${HOME_SVG}</a>
        <div class="nbsh-menu-wrap">
          <button type="button" id="nbshMenuBtn" class="nbsh-btn nbsh-menu-btn" aria-expanded="false" aria-controls="nbshMenuPanel" title="Buka Menu Navigasi">
            <span id="nbshMenuIcon">${BURGER_SVG}</span>
            <span>Menu</span>
          </button>
          <div id="nbshMenuPanel" class="nbsh-panel" hidden>
            <a class="nbsh-home-link" href="index.html">&larr; Kembali ke Beranda</a>
            ${groupsHtml}
          </div>
        </div>
      </nav>
    </div>
  `;

  document.body.insertBefore(header, document.body.firstChild);
  document.body.classList.add('nbsh-has-header');

  const menuBtn = header.querySelector('#nbshMenuBtn');
  const menuIcon = header.querySelector('#nbshMenuIcon');
  const panel = header.querySelector('#nbshMenuPanel');

  function setMenu(open) {
    panel.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuIcon.innerHTML = open ? CLOSE_SVG : BURGER_SVG;
  }

  menuBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    setMenu(panel.hidden);
  });
  panel.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', (event) => {
    if (!panel.hidden && !header.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  // Keep the reserved space in sync with the real header height (it can wrap).
  function syncHeaderHeight() {
    const height = Math.ceil(header.getBoundingClientRect().height);
    if (height > 0) {
      document.documentElement.style.setProperty('--nbsh-h', `${height}px`);
    }
  }
  syncHeaderHeight();
  if ('ResizeObserver' in window) {
    new ResizeObserver(syncHeaderHeight).observe(header);
  }
  window.addEventListener('resize', syncHeaderHeight);
  window.addEventListener('load', syncHeaderHeight);
})();
