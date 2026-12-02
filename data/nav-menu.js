(() => {
  const SITE_ITEMS = {
    flashcard: [
      { label: 'Hiragana & Katakana (142)', href: 'kana.html', key: 'kana' },
      { label: 'Kosakata Bergambar (452)', href: 'kosakata.html', key: 'kosakata' },
      { label: 'IM Japan Bab 1–25 (441)', href: 'imjapan.html', key: 'imjapan' },
      { heading: 'Flashcard A4' },
      { label: 'Cetak Kana A4', href: 'print-kana.html', external: true },
      { label: 'Pusat Flashcard →', href: 'flashcard.html', key: 'flashcard', footerCta: true },
    ],
    kotoba: [
      { heading: 'Minna no Nihongo (452)' },
      { label: 'Kosakata Bergambar (452)', href: 'kosakata.html', key: 'kosakata' },
      { label: 'Tabel Full & Arti Dibalik', href: 'kosakata.html?mode=table&tab=flip' },
      { label: 'Mode Kuis Kotoba', href: 'kosakata.html?mode=quiz' },
      { label: 'Cetak Kotoba A4', href: 'print.html', key: 'print' },
      { label: 'Studio Canva Prompt (452)', href: 'canva.html', key: 'canva', accent: 'lilac' },
      { heading: 'IM Japan Tekisuto (441)' },
      { label: 'Kotoba IM Japan Bab 1–25', href: 'imjapan.html', key: 'imjapan' },
      { label: 'Tabel Arti Dibalik Bab 1–25', href: 'imjapan.html?mode=table&tab=flip' },
      { label: 'Mode Kuis IM Japan', href: 'imjapan.html?mode=quiz' },
      { label: 'Cetak IM Japan A4', href: 'print-imjapan.html', key: 'print-imjapan' },
    ],
    kana: [
      { label: 'Tabel Hiragana & Katakana + Turunan', href: 'mengenal-kana.html', key: 'mengenal-kana' },
      { label: 'Tips & Trik Menghafal', href: 'mengenal-kana.html#tips', localHashOn: 'mengenal-kana' },
      { heading: 'Praktik Menulis' },
      { label: 'Latihan Menulis MLC (Kuis OCR)', href: 'tulis.html', key: 'tulis', accent: 'yellow' },
    ],
  };

  function getActiveProgressLabel() {
    try {
      const prof = localStorage.getItem('nihongo_active_profile_v1');
      return prof ? `Progress (${prof})` : 'Progress';
    } catch (e) {
      return 'Progress';
    }
  }

  function chevronSvg() {
    return '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>';
  }

  function renderMenuRows(items, activePage, menuId, btnId) {
    return items.map((item) => {
      if (item.heading) {
        return `<div class="px-3.5 py-2 text-xs font-mono font-bold border-b" style="background-color: var(--nb-surface-alt); border-color: var(--nb-border); color: var(--nb-muted);">${item.heading}</div>`;
      }
      const isCurrent = item.key && item.key === activePage;
      const href = item.localHashOn && item.localHashOn === activePage ? '#tips' : item.href;
      const targetAttr = item.external ? ' target="_blank" rel="noopener"' : '';
      const closeAttr = item.localHashOn && item.localHashOn === activePage
        ? ` onclick="window.toggleNavDropdown('${menuId}','${btnId}',false)"`
        : '';

      if (item.footerCta) {
        return `<a href="${href}" class="block px-3.5 py-2.5 text-xs font-extrabold text-center hover:opacity-90" style="background-color: var(--nb-blue-soft); color: var(--nb-blue-ink);">${item.label}</a>`;
      }

      let style = 'border-color: var(--nb-border); color: var(--nb-ink);';
      let extraClass = 'font-bold';
      if (isCurrent) {
        extraClass = 'font-extrabold';
        style = 'border-color: var(--nb-border); background-color: var(--nb-yellow); color: var(--nb-yellow-ink);';
      } else if (item.accent === 'lilac') {
        style = 'border-color: var(--nb-border); background-color: var(--nb-lilac, #E9D5FF); color: var(--nb-lilac-ink, #581C87);';
      } else if (item.accent === 'yellow') {
        extraClass = 'font-extrabold';
        style = 'border-color: var(--nb-border); background-color: var(--nb-yellow); color: var(--nb-yellow-ink);';
      }

      const activeBadge = isCurrent ? ' &middot; Aktif' : '';
      return `<a href="${href}"${targetAttr}${closeAttr} class="block px-3.5 py-2 text-xs ${extraClass} border-b last:border-b-0 hover:opacity-80" style="${style}">${item.label}${activeBadge}</a>`;
    }).join('');
  }

  function buildDropdownHtml(slot, activePage) {
    const configMap = {
      flashcard: {
        wrapId: 'flashcardNavWrap',
        btnId: 'btnNavFlashcard',
        menuId: 'navFlashcardMenu',
        label: 'Flashcard',
        widthClass: 'w-64',
        isActive: activePage === 'index' || activePage === 'flashcard' || activePage === 'kana',
        bg: 'var(--nb-yellow)',
        ink: 'var(--nb-yellow-ink)',
      },
      kotoba: {
        wrapId: 'kotobaNavWrap',
        btnId: 'btnNavKotoba',
        menuId: 'navKotobaMenu',
        label: 'Kotoba',
        widthClass: 'w-72',
        isActive: activePage === 'index' || activePage === 'kosakata' || activePage === 'imjapan' || activePage === 'canva',
        bg: 'var(--nb-lilac, #E9D5FF)',
        ink: 'var(--nb-lilac-ink, #581C87)',
      },
      kana: {
        wrapId: 'kanaNavWrap',
        btnId: 'btnNavKana',
        menuId: 'navKanaMenu',
        label: 'Mengenal Kana',
        widthClass: 'w-64',
        isActive: activePage === 'index' || activePage === 'mengenal-kana' || activePage === 'tulis',
        bg: 'var(--nb-mint)',
        ink: 'var(--nb-mint-ink)',
      },
    };

    const cfg = configMap[slot];
    if (!cfg) return '';
    const btnBg = cfg.isActive ? cfg.bg : 'var(--nb-surface)';
    const btnInk = cfg.isActive ? cfg.ink : 'var(--nb-ink)';

    return `
      <div class="relative" id="${cfg.wrapId}" data-nav-wrap>
        <button type="button" id="${cfg.btnId}" onclick="window.toggleNavDropdown('${cfg.menuId}', '${cfg.btnId}')" aria-expanded="false" class="nb-btn px-2.5 sm:px-3 py-1.5 text-xs font-bold flex items-center gap-1 whitespace-nowrap" style="background-color: ${btnBg}; color: ${btnInk};">
          <span>${cfg.label}</span>
          ${chevronSvg()}
        </button>
        <div id="${cfg.menuId}" data-nav-menu class="hidden absolute right-0 top-full mt-2 ${cfg.widthClass} rounded-lg border-2 z-50 overflow-hidden" style="background-color: var(--nb-surface); border-color: var(--nb-border); box-shadow: 3px 3px 0 var(--nb-shadow);">
          ${renderMenuRows(SITE_ITEMS[slot], activePage, cfg.menuId, cfg.btnId)}
        </div>
      </div>
    `;
  }

  function buildProgressHtml(activePage) {
    const label = getActiveProgressLabel();
    const isActive = activePage === 'progress';
    const bg = isActive ? 'var(--nb-yellow)' : 'var(--nb-blue-soft)';
    const ink = isActive ? 'var(--nb-yellow-ink)' : 'var(--nb-blue-ink)';
    if (isActive) {
      return `<span id="navProgressLink" class="nb-btn px-2.5 sm:px-3 py-1.5 text-xs font-bold whitespace-nowrap" style="background-color: ${bg}; color: ${ink};">${label}</span>`;
    }
    return `<a href="progress.html" id="navProgressLink" class="nb-btn px-2.5 sm:px-3 py-1.5 text-xs font-bold whitespace-nowrap" style="background-color: ${bg}; color: ${ink};">${label}</a>`;
  }

  function fitDropdownWithinViewport(menu) {
    menu.style.left = '';
    menu.style.right = '0';
    const rect = menu.getBoundingClientRect();
    if (rect.left < 8) {
      menu.style.right = 'auto';
      menu.style.left = '0';
      const flipped = menu.getBoundingClientRect();
      if (flipped.right > window.innerWidth - 8) {
        const shift = window.innerWidth - 8 - flipped.right;
        menu.style.left = `${shift}px`;
      }
    }
  }

  window.toggleNavDropdown = function toggleNavDropdown(menuId, btnId, forceState) {
    const menu = document.getElementById(menuId);
    const btn = document.getElementById(btnId);
    if (!menu || !btn) return;

    const willOpen = typeof forceState === 'boolean' ? forceState : menu.classList.contains('hidden');
    if (willOpen) {
      document.querySelectorAll('[data-nav-menu]').forEach((otherMenu) => {
        if (otherMenu.id !== menuId) otherMenu.classList.add('hidden');
      });
      document.querySelectorAll('[data-nav-wrap] button[aria-expanded="true"]').forEach((otherBtn) => {
        if (otherBtn.id !== btnId) otherBtn.setAttribute('aria-expanded', 'false');
      });
    }

    menu.classList.toggle('hidden', !willOpen);
    btn.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) fitDropdownWithinViewport(menu);
  };

  window.toggleNavFlashcardMenu = (forceState) => window.toggleNavDropdown('navFlashcardMenu', 'btnNavFlashcard', forceState);
  window.toggleNavKotobaMenu = (forceState) => window.toggleNavDropdown('navKotobaMenu', 'btnNavKotoba', forceState);
  window.toggleNavKanaMenu = (forceState) => window.toggleNavDropdown('navKanaMenu', 'btnNavKana', forceState);

  function mountSiteNav() {
    document.querySelectorAll('[data-nav-root]').forEach((root) => {
      const activePage = root.dataset.navRoot || '';
      root.innerHTML = [
        buildDropdownHtml('flashcard', activePage),
        buildDropdownHtml('kotoba', activePage),
        buildDropdownHtml('kana', activePage),
        buildProgressHtml(activePage),
      ].join('');
    });

    document.querySelectorAll('[data-nav-slot]').forEach((slotEl) => {
      const slot = slotEl.dataset.navSlot;
      const activePage = slotEl.dataset.activePage || '';
      slotEl.innerHTML = buildDropdownHtml(slot, activePage);
    });
  }

  if (!window.__nbNavListenersBound) {
    window.__nbNavListenersBound = true;
    document.addEventListener('click', (e) => {
      document.querySelectorAll('[data-nav-wrap]').forEach((wrap) => {
        if (!wrap.contains(e.target)) {
          const menu = wrap.querySelector('[data-nav-menu]');
          const btn = wrap.querySelector('button[aria-expanded]');
          if (menu) menu.classList.add('hidden');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('[data-nav-menu]').forEach((m) => m.classList.add('hidden'));
        document.querySelectorAll('[data-nav-wrap] button[aria-expanded]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      }
    });
  }

  mountSiteNav();
})();
