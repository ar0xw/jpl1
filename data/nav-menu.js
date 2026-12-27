(() => {
  if (!document.getElementById('nbNavResponsiveStyle')) {
    const responsiveStyle = document.createElement('style');
    responsiveStyle.id = 'nbNavResponsiveStyle';
    responsiveStyle.textContent = `
      @media screen {
        header > div[class*="max-w-[1440px]"] { flex-wrap: nowrap !important; }
        header > div[class*="max-w-[1440px]"] > div:first-child { min-width: 0; }
        header > div[class*="max-w-[1440px]"] > :last-child {
          flex-wrap: nowrap !important;
          flex-shrink: 0;
        }
        header > div[class*="max-w-[1440px]"] > :last-child > [data-nav-root] {
          flex-wrap: nowrap !important;
        }
        header > div[class*="max-w-[1440px]"] h1,
        header > div[class*="max-w-[1440px]"] > div:first-child > span:last-child {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        header > div[class*="max-w-[1440px]"] h1 > span:first-child {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
      @media screen {
        #navBurgerPanel {
          width: min(18rem, calc(100vw - 16px)) !important;
          max-height: min(78vh, calc(100dvh - 96px)) !important;
        }
      }
      @media screen and (min-width: 640px) {
        #navBurgerPanel { width: min(20rem, calc(100vw - 16px)) !important; }
      }
    `;
    document.head.appendChild(responsiveStyle);
  }

  const SITE_ITEMS = {
    belajar: [
      { label: 'Roadmap & Rencana', href: 'roadmap.html', key: 'roadmap' },
      { label: 'Mengenal Kana', href: 'mengenal-kana.html', key: 'mengenal-kana' },
      { label: 'Flashcard Kana & Kanji', href: 'kana.html', key: 'kana' },
      { label: 'Flashcard Kata', href: 'flashcard-deck.html?deck=kerja', key: 'flashcard-deck' },
      { label: 'Kosakata Bergambar (914)', href: 'kosakata.html', key: 'kosakata' },
      { label: 'Kotoba Tekisuto (878)', href: 'imjapan.html', key: 'imjapan' },
      { label: 'Catatan Penting per Bab', href: 'catatan-penting.html', key: 'catatan-penting' },
      { label: 'Buku Tekisito (Bab 1–25)', href: 'modul.html', key: 'modul' },
    ],
    latihan: [
      { label: 'Hafalan 4 Lembar', href: 'hafalan-4-lembar.html', key: 'hafalan-4-lembar' },
      { label: 'Latihan Tulis Kana', href: 'tulis.html', key: 'tulis' },
      { label: 'Tekisuto no Kotoba (878)', href: 'tekisuto.html', key: 'tekisuto' },
    ],
    akun: [
      { label: 'Track Progress', href: 'progress.html', key: 'progress' },
      { label: 'Profil', href: 'profile.html', key: 'profile' },
    ],
    lainnya: [
      { label: 'Cetak', href: 'print.html', key: 'print', ownerOnly: true },
      { label: 'About', href: 'about.html', key: 'about', ownerOnly: true },
      { label: 'Contact', href: 'contact.html', key: 'contact', ownerOnly: true },
      { label: 'Panel Admin', href: 'admin.html', key: 'admin', ownerOnly: true },
    ],
  };

  const OWNER_EMAIL = 'aridlwan1@gmail.com';

  function isOwner() {
    try {
      const user = JSON.parse(localStorage.getItem('nihongo_user_v1') || 'null');
      return String(user && user.email || '').toLowerCase() === OWNER_EMAIL;
    } catch (e) {
      return false;
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const OWNER_HASH = '42688dbdd5477e781427cdaa849c8abfdf7b0c4732237a3c07de8bcd96c6b52a';

  function getActiveProfileName() {
    try {
      const user = JSON.parse(localStorage.getItem('nihongo_user_v1') || 'null');
      return user && user.name ? String(user.name) : '';
    } catch (e) {
      return '';
    }
  }

  function lockSvg() {
    return '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>';
  }

  function burgerSvg(isOpen) {
    if (isOpen) {
      return '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>';
    }
    return '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>';
  }

  function chevronSvg(rotated) {
    return `<svg class="w-3.5 h-3.5 shrink-0 transition-transform ${rotated ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>`;
  }

  function renderSubRows(items, activePage, groupKey) {
    return items.map((item, index) => {
      const navId = `item:${groupKey}:${index}`;
      if (item.heading) {
        return `<div class="px-2 pt-2 pb-1 text-[11px] font-mono font-bold uppercase tracking-wide" data-nav-item="heading:${groupKey}:${index}" style="color: var(--nb-muted);"><span data-nav-text="heading:${groupKey}:${index}">${item.heading}</span></div>`;
      }
      const isCurrent = item.key && item.key === activePage;
      const href = item.localHashOn && item.localHashOn === activePage ? '#tips' : item.href;
      const targetAttr = item.external ? ' target="_blank" rel="noopener"' : '';
      const closeAttr = item.localHashOn && item.localHashOn === activePage
        ? ' onclick="window.toggleNavBurger(false)"'
        : '';

      if (item.footerCta) {
        return `<a href="${href}" data-nav-item="${navId}" class="block px-3 py-2 rounded-md text-xs font-extrabold text-center mt-1 hover:opacity-90" style="background-color: var(--nb-blue-soft); color: var(--nb-blue-ink);"><span data-nav-text="${navId}">${item.label}</span></a>`;
      }

      let style = 'color: var(--nb-ink);';
      let extraClass = 'font-bold';
      if (isCurrent) {
        extraClass = 'font-extrabold';
        style = 'background-color: var(--nb-yellow); color: var(--nb-yellow-ink);';
      } else if (item.accent === 'lilac') {
        style = 'background-color: var(--nb-lilac, #E9D5FF); color: var(--nb-lilac-ink, #581C87);';
      } else if (item.accent === 'yellow') {
        extraClass = 'font-extrabold';
        style = 'background-color: var(--nb-yellow); color: var(--nb-yellow-ink);';
      }

      const activeBadge = isCurrent ? ' &middot; Aktif' : '';
      return `<a href="${href}"${targetAttr}${closeAttr} data-nav-item="${navId}" class="block px-3 py-1.5 rounded-md text-xs ${extraClass} hover:opacity-80" style="${style}"><span data-nav-text="${navId}">${item.label}</span>${activeBadge}</a>`;
    }).join('');
  }
  function getPrintTarget(activePage) {
    const path = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
    const deck = new URLSearchParams(location.search).get('deck') || '';

    if (path === 'hafalan-4-lembar') {
      if (deck === 'kanji') return { href: 'print-kanji-flashcard.html', label: 'Cetak flashcard kanji A4' };
      if (deck === 'kerja') {
        return {
          href: 'print-kata-kerja.html',
          label: 'Cetak tabel kata kerja A4',
          flash: { href: 'print-kata-kerja-flashcard.html', label: 'Cetak flashcard kata kerja A4' },
        };
      }
      if (deck === 'benda' || deck === 'kotoba') {
        return {
          href: 'print-imjapan.html?mode=sheet_table',
          label: 'Cetak tabel kotoba A4',
          flash: { href: 'print-imjapan.html?mode=flashcard_1side', label: 'Cetak flashcard kotoba A4' },
        };
      }
      return { href: 'print-imjapan.html?mode=flashcard_1side', label: 'Cetak flashcard A4' };
    }
    if (path === 'flashcard-deck') {
      if (deck === 'kerja') {
        return {
          href: 'print-kata-kerja.html',
          label: 'Cetak tabel kata kerja A4',
          flash: { href: 'print-kata-kerja-flashcard.html', label: 'Cetak flashcard kata kerja A4' },
        };
      }
      const filter = deck === 'benda' || deck === 'sifat' ? `?filter=${deck}` : '';
      return {
        href: `print.html${filter}`,
        label: 'Cetak kosakata A4',
        flash: { href: `print.html${filter}${filter ? '&' : '?'}layout=flashcard`, label: 'Cetak flashcard A4' },
      };
    }

    const targets = {
      kana: { href: 'print-kana.html', label: 'Cetak kana A4' },
      'mengenal-kana': { href: 'print-kana.html', label: 'Cetak kana A4' },
      kosakata: { href: 'print.html', label: 'Cetak kosakata A4' },
      imjapan: { href: 'print-imjapan.html', label: 'Cetak kotoba A4' },
      tekisuto: { href: 'print-imjapan.html', label: 'Cetak tekisuto A4' },
      flashcard: { href: 'print.html?layout=flashcard', label: 'Cetak flashcard A4' },
    };
    return targets[activePage] || targets[path] || null;
  }

  function buildBurgerGroupsHtml(activePage, compact) {
    const groups = [
      {
        key: 'belajar',
        label: 'Belajar',
        bg: 'var(--nb-yellow)',
        ink: 'var(--nb-yellow-ink)',
        defaultOpen: ['roadmap', 'mengenal-kana', 'kana', 'flashcard-deck', 'kosakata', 'imjapan', 'catatan-penting', 'modul'].includes(activePage),
      },
      {
        key: 'latihan',
        label: 'Latihan',
        bg: 'var(--nb-mint)',
        ink: 'var(--nb-mint-ink)',
        defaultOpen: ['hafalan-4-lembar', 'tulis', 'tekisuto'].includes(activePage),
      },
      {
        key: 'akun',
        label: 'Akun & Progress',
        bg: 'var(--nb-blue-soft)',
        ink: 'var(--nb-blue-ink)',
        defaultOpen: ['progress', 'profile'].includes(activePage),
      },
      {
        key: 'lainnya',
        label: 'Lainnya',
        bg: 'var(--nb-surface-alt)',
        ink: 'var(--nb-ink)',
        defaultOpen: ['about', 'contact'].includes(activePage),
      },
    ];

    const owner = isOwner();
    const visibleGroups = groups.filter((g) => g.key !== 'lainnya' || owner);
    const groupsMarkup = visibleGroups.map((g) => {
      const items = (SITE_ITEMS[g.key] || []).filter((item) => !item.ownerOnly || owner);
      return `
      <div data-nav-group="${g.key}">
        <button type="button" id="btnBurgerGroup_${g.key}" onclick="window.toggleBurgerGroup('${g.key}')" aria-expanded="${g.defaultOpen}" class="nb-btn w-full px-3 py-2 text-xs font-extrabold flex items-center justify-between" style="background-color: ${g.bg}; color: ${g.ink};">
          <span data-nav-text="group:${g.key}">${g.label}</span>
          ${chevronSvg(g.defaultOpen)}
        </button>
        <div id="burgerGroup_${g.key}" data-burger-group="${g.key}" class="${g.defaultOpen ? '' : 'hidden '}mt-1.5 pl-2.5 ml-1.5 border-l space-y-1" style="border-color: var(--nb-border);">
          ${renderSubRows(items, activePage, g.key)}
        </div>
      </div>
    `;
    }).join('');

    const profName = getActiveProfileName();
    const profileLabel = profName ? escapeHtml(profName) : 'Profil';
    const isProgress = activePage === 'progress';
    const progBg = isProgress ? 'var(--nb-yellow)' : (profName ? 'var(--nb-blue-soft)' : 'var(--nb-surface-alt)');
    const progInk = isProgress ? 'var(--nb-yellow-ink)' : (profName ? 'var(--nb-blue-ink)' : 'var(--nb-ink)');
    const leftContent = profName
      ? `<span>${profileLabel}</span>`
      : `<span class="inline-flex items-center gap-1.5">${lockSvg()}<span>Profil</span></span>`;
    const rightBadge = profName
      ? `<span class="text-[11px] font-mono opacity-80">${isProgress ? 'Profil &middot; Aktif' : 'Profil &rarr;'}</span>`
      : `<span class="text-[11px] font-mono opacity-80">${isProgress ? 'Terkunci' : 'Terkunci &rarr;'}</span>`;
    const progressMarkup = `
      <a href="progress.html" id="navProgressLink" data-nav-item="progress" class="nb-btn w-full px-3 py-2 text-xs font-extrabold flex items-center justify-between" style="background-color: ${progBg}; color: ${progInk};">
        ${leftContent}
        ${rightBadge}
      </a>
    `;

    const homeMarkup = activePage !== 'index'
      ? `<a href="index.html" data-nav-item="home" class="block px-2 py-1 text-xs font-bold underline hover:opacity-75" style="color: var(--nb-muted);"><span data-nav-text="home">&larr; Kembali ke Beranda</span></a>`
      : '';

    const printTarget = getPrintTarget(activePage);
    const printIcon = '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z"/></svg>';
    const printMarkup = printTarget
      ? `<a href="${printTarget.href}" target="_blank" rel="noopener" data-nav-item="print" onclick="window.toggleNavBurger(false)" class="nb-btn w-full px-3 py-2 text-xs font-extrabold flex items-center justify-between" style="background-color: var(--nb-surface-alt); color: var(--nb-ink);">
          <span class="inline-flex items-center gap-1.5">${printIcon}<span data-nav-text="print">${printTarget.label}</span></span>
          <span class="text-[11px] font-mono opacity-80">A4 &rarr;</span>
        </a>`
      : `<button type="button" id="navPrintBtn" onclick="window.toggleNavBurger(false); window.print()" class="nb-btn w-full px-3 py-2 text-xs font-extrabold flex items-center justify-between" style="background-color: var(--nb-surface-alt); color: var(--nb-ink);">
          <span class="inline-flex items-center gap-1.5">${printIcon}<span data-nav-text="print">Cetak halaman</span></span>
          <span class="text-[11px] font-mono opacity-80">PDF &rarr;</span>
        </button>`;

    const flashMarkup = printTarget && printTarget.flash
      ? `<a href="${printTarget.flash.href}" target="_blank" rel="noopener" data-nav-item="print-flash" onclick="window.toggleNavBurger(false)" class="nb-btn w-full px-3 py-2 text-xs font-extrabold flex items-center justify-between" style="background: var(--nb-blue-soft); color: var(--nb-blue-ink);">
          <span class="inline-flex items-center gap-1.5">${printIcon}<span data-nav-text="print-flash">${printTarget.flash.label}</span></span>
          <span class="text-[11px] font-mono opacity-80">A4 &rarr;</span>
        </a>`
      : '';

    return `${homeMarkup}<div data-nav-groups class="space-y-2.5">${groupsMarkup}</div>${printMarkup}${flashMarkup}`;
  }

  function fitPanelWithinViewport(panel) {
    panel.style.left = '';
    panel.style.right = '0';
    const rect = panel.getBoundingClientRect();
    if (rect.left < 8) {
      panel.style.right = 'auto';
      panel.style.left = '0';
      const flipped = panel.getBoundingClientRect();
      if (flipped.right > window.innerWidth - 8) {
        panel.style.left = `${window.innerWidth - 8 - flipped.right}px`;
      }
    }
  }

  window.toggleNavBurger = function toggleNavBurger(forceState) {
    const panel = document.getElementById('navBurgerPanel');
    const btn = document.getElementById('btnNavBurger');
    if (!panel || !btn) return;
    const willOpen = typeof forceState === 'boolean' ? forceState : panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !willOpen);
    btn.setAttribute('aria-expanded', String(willOpen));
    const iconBox = document.getElementById('burgerBtnIcon');
    if (iconBox) iconBox.innerHTML = burgerSvg(willOpen);
    if (willOpen) fitPanelWithinViewport(panel);
  };

  window.toggleBurgerGroup = function toggleBurgerGroup(key) {
    const targetGroup = document.getElementById(`burgerGroup_${key}`);
    const targetBtn = document.getElementById(`btnBurgerGroup_${key}`);
    if (!targetGroup || !targetBtn) return;

    const willOpen = targetGroup.classList.contains('hidden');
    document.querySelectorAll('[data-burger-group]').forEach((grp) => {
      const grpKey = grp.dataset.burgerGroup;
      const grpBtn = document.getElementById(`btnBurgerGroup_${grpKey}`);
      const openThis = grpKey === key ? willOpen : false;
      grp.classList.toggle('hidden', !openThis);
      if (grpBtn) {
        grpBtn.setAttribute('aria-expanded', String(openThis));
        const svg = grpBtn.querySelector('svg');
        if (svg) svg.classList.toggle('rotate-180', openThis);
      }
    });
  };

  function buildBurgerHtml(activePage, compact) {
    return `
      <div class="inline-flex items-center gap-2.5">
      <div class="relative" id="burgerNavWrap" data-nav-wrap>
        <button type="button" id="btnNavBurger" onclick="window.toggleNavBurger()" aria-expanded="false" aria-controls="navBurgerPanel" class="nb-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap" style="background-color: var(--nb-yellow); color: var(--nb-yellow-ink);" title="Buka Menu Navigasi">
          <span id="burgerBtnIcon">${burgerSvg(false)}</span>
          <span data-nav-text="menu">Menu</span>
        </button>
        <div id="navBurgerPanel" class="hidden absolute right-0 top-full mt-2 w-72 sm:w-80 max-h-[78vh] overflow-y-auto rounded-xl border z-50 p-3 space-y-2.5" style="background-color: var(--nb-surface); border-color: var(--nb-border); box-shadow: 0 12px 28px rgba(28, 25, 21, 0.14);">
          ${buildBurgerGroupsHtml(activePage, compact)}
        </div>
      </div>
      </div>
    `;
  }

  function mountSiteNav() {
    document.querySelectorAll('[data-nav-root]').forEach((root) => {
      const activePage = root.dataset.navRoot || '';
      const compact = root.dataset.navCompact !== 'false';
      root.innerHTML = buildBurgerHtml(activePage, compact);
    });
  }

  if (!window.__nbNavListenersBound) {
    window.__nbNavListenersBound = true;
    document.addEventListener('click', (e) => {
      document.querySelectorAll('[data-nav-wrap]').forEach((wrap) => {
        if (!wrap.contains(e.target)) window.toggleNavBurger(false);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') window.toggleNavBurger(false);
    });
  }

  window.mountSiteNav = mountSiteNav;
  mountSiteNav();
  window.addEventListener('nihongo-auth-change', mountSiteNav);
})();
