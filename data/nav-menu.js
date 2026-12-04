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
      @media screen and (max-width: 639px) {
        header a[title="Beranda (Home)"] { display: none !important; }
      }
    `;
    document.head.appendChild(responsiveStyle);
  }

  const SITE_ITEMS = {
    kana: [
      { label: 'Tabel Hiragana & Katakana', href: 'mengenal-kana.html', key: 'mengenal-kana' },
      { label: 'Tips & Trik Menghafal', href: 'mengenal-kana.html#tips', localHashOn: 'mengenal-kana' },
    ],
    flashcard: [
      { label: 'Hiragana & Katakana (142)', href: 'kana.html', key: 'kana' },
      { label: 'Kata Kerja Hal 1–2 (48)', href: 'kosakata.html?cat=kerja_1_2' },
      { label: 'Kata Benda Hal 1–2 (48)', href: 'kosakata.html?cat=benda_1_2' },
      { label: 'Pusat Flashcard →', href: 'flashcard.html', key: 'flashcard', footerCta: true },
    ],
    kotoba: [
      { label: 'Kosakata Bergambar (452)', href: 'kosakata.html', key: 'kosakata' },
      { label: 'Buku Bahasa Jepang Tekisuto (Bab 1–25)', href: 'modul.html', key: 'modul' },
      { label: 'IM Japan Bab 1–25 (441)', href: 'imjapan.html', key: 'imjapan' },
      { label: 'Tekisuto no Kotoba (878)', href: 'tekisuto.html', key: 'tekisuto' },
      { label: 'Timeline 9 Hari (Kana → Kotoba → Angka)', href: 'roadmap.html', key: 'roadmap' },
      { label: 'Studio Canva Prompt (452)', href: 'canva.html', key: 'canva' },
    ],
    cetak: [
      { label: 'Cetak Kana A4 (208 Kartu)', href: 'print-kana.html', key: 'print-kana', external: true },
      { label: 'Lembar Menulis MLC (A4)', href: 'tulis.html', key: 'tulis' },
      { label: 'Cetak Kotoba A4 (452 Kata)', href: 'print.html', key: 'print' },
      { label: 'Cetak IM Japan A4 (Bab 1–25)', href: 'print-imjapan.html', key: 'print-imjapan' },
    ],
    lainnya: [
      { label: 'About', href: 'about.html', key: 'about' },
      { label: 'Contact', href: 'contact.html', key: 'contact' },
    ],
  };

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

  function renderSubRows(items, activePage) {
    return items.map((item) => {
      if (item.heading) {
        return `<div class="px-2 pt-2 pb-1 text-[11px] font-mono font-bold uppercase tracking-wide" style="color: var(--nb-muted);">${item.heading}</div>`;
      }
      const isCurrent = item.key && item.key === activePage;
      const href = item.localHashOn && item.localHashOn === activePage ? '#tips' : item.href;
      const targetAttr = item.external ? ' target="_blank" rel="noopener"' : '';
      const closeAttr = item.localHashOn && item.localHashOn === activePage
        ? ' onclick="window.toggleNavBurger(false)"'
        : '';

      if (item.footerCta) {
        return `<a href="${href}" class="block px-3 py-2 rounded-md text-xs font-extrabold text-center mt-1 hover:opacity-90" style="background-color: var(--nb-blue-soft); color: var(--nb-blue-ink);">${item.label}</a>`;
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
      return `<a href="${href}"${targetAttr}${closeAttr} class="block px-3 py-1.5 rounded-md text-xs ${extraClass} hover:opacity-80" style="${style}">${item.label}${activeBadge}</a>`;
    }).join('');
  }

  function buildBurgerGroupsHtml(activePage, compact) {
    const groups = [
      {
        key: 'kana',
        label: 'Mengenal Kana',
        bg: 'var(--nb-mint)',
        ink: 'var(--nb-mint-ink)',
        defaultOpen: activePage === 'mengenal-kana',
      },
      {
        key: 'flashcard',
        label: 'Flashcard',
        bg: 'var(--nb-yellow)',
        ink: 'var(--nb-yellow-ink)',
        defaultOpen: activePage === 'flashcard' || activePage === 'kana',
      },
      {
        key: 'kotoba',
        label: 'Kotoba',
        bg: 'var(--nb-lilac, #E9D5FF)',
        ink: 'var(--nb-lilac-ink, #581C87)',
        defaultOpen: activePage === 'kosakata' || activePage === 'imjapan' || activePage === 'canva' || activePage === 'roadmap' || activePage === 'modul',
      },
      {
        key: 'cetak',
        label: 'Cetak',
        bg: 'var(--nb-blue-soft, #DBEAFE)',
        ink: 'var(--nb-blue-ink, #1E3A8A)',
        defaultOpen: activePage === 'print' || activePage === 'print-kana' || activePage === 'print-imjapan' || activePage === 'tulis',
      },
    ];
    if (compact) {
      groups.push({
        key: 'lainnya',
        label: 'Lainnya',
        bg: 'var(--nb-surface-alt)',
        ink: 'var(--nb-ink)',
        defaultOpen: activePage === 'about' || activePage === 'contact',
      });
    }

    const groupsMarkup = groups.map((g) => `
      <div${g.key === 'lainnya' ? ' class="sm:hidden"' : ''}>
        <button type="button" id="btnBurgerGroup_${g.key}" onclick="window.toggleBurgerGroup('${g.key}')" aria-expanded="${g.defaultOpen}" class="nb-btn w-full px-3 py-2 text-xs font-extrabold flex items-center justify-between" style="background-color: ${g.bg}; color: ${g.ink};">
          <span>${g.label}</span>
          ${chevronSvg(g.defaultOpen)}
        </button>
        <div id="burgerGroup_${g.key}" data-burger-group="${g.key}" class="${g.defaultOpen ? '' : 'hidden '}mt-1.5 pl-2.5 ml-1.5 border-l-2 space-y-1" style="border-color: var(--nb-border);">
          ${renderSubRows(SITE_ITEMS[g.key], activePage)}
        </div>
      </div>
    `).join('');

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
      <a href="progress.html" id="navProgressLink" class="nb-btn w-full px-3 py-2 text-xs font-extrabold flex items-center justify-between" style="background-color: ${progBg}; color: ${progInk};">
        ${leftContent}
        ${rightBadge}
      </a>
    `;

    const homeMarkup = activePage !== 'index'
      ? `<a href="index.html" class="block px-2 py-1 text-xs font-bold underline hover:opacity-75" style="color: var(--nb-muted);">&larr; Kembali ke Beranda</a>`
      : '';

    return `${homeMarkup}${groupsMarkup}${progressMarkup}`;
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
    const aboutActive = activePage === 'about';
    const contactActive = activePage === 'contact';
    const topLinkClass = (isActive) => `nb-btn px-3 py-1.5 text-[11px] sm:text-xs ${isActive ? 'font-extrabold' : 'font-bold'} whitespace-nowrap`;
    const topLinkStyle = (isActive) => isActive
      ? 'background-color: var(--nb-yellow); color: var(--nb-yellow-ink);'
      : 'background-color: var(--nb-surface-alt); color: var(--nb-ink);';
    const topLinks = `
        <a href="about.html" class="${topLinkClass(aboutActive)}" style="${topLinkStyle(aboutActive)}"${aboutActive ? ' aria-current="page"' : ''}>About</a>
        <a href="contact.html" class="${topLinkClass(contactActive)}" style="${topLinkStyle(contactActive)}"${contactActive ? ' aria-current="page"' : ''}>Contact</a>`;
    return `
      <div class="inline-flex items-center gap-2.5">
      ${compact ? `<span class="hidden sm:inline-flex items-center gap-2.5">${topLinks}</span>` : topLinks}
      <div class="relative" id="burgerNavWrap" data-nav-wrap>
        <button type="button" id="btnNavBurger" onclick="window.toggleNavBurger()" aria-expanded="false" aria-controls="navBurgerPanel" class="nb-btn px-3 py-1.5 text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap" style="background-color: var(--nb-yellow); color: var(--nb-yellow-ink);" title="Buka Menu Navigasi">
          <span id="burgerBtnIcon">${burgerSvg(false)}</span>
          <span>Menu</span>
        </button>
        <div id="navBurgerPanel" class="hidden absolute right-0 top-full mt-2 w-72 sm:w-80 max-h-[78vh] overflow-y-auto rounded-lg border-2 z-50 p-3 space-y-2.5" style="background-color: var(--nb-surface); border-color: var(--nb-border); box-shadow: 3px 3px 0 var(--nb-shadow);">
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
})();
