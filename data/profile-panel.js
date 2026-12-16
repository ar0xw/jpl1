// Panel profil mengambang untuk desktop, ditempel di bawah ikon profil.
// Di layar kecil tautan tetap membuka profile.html.
(() => {
  'use strict';

  const DESKTOP = window.matchMedia('(min-width: 900px)');
  const links = document.querySelectorAll('a[data-profile-panel]');
  if (!links.length) return;

  let root = null;
  let panel = null;
  let frame = null;
  let opener = null;

  function build() {
    if (root) return;
    root = document.createElement('div');
    root.className = 'pfp';
    root.hidden = true;
    root.innerHTML = `
      <div class="pfp__panel" role="dialog" aria-modal="false" aria-labelledby="pfpTitle">
        <div class="pfp__head">
          <b id="pfpTitle">Profil</b>
          <button type="button" class="pfp__close" aria-label="Tutup profil" data-pfp-close>&times;</button>
        </div>
        <iframe class="pfp__frame" title="Profil dan progres" loading="lazy"></iframe>
      </div>`;
    panel = root.querySelector('.pfp__panel');
    frame = root.querySelector('.pfp__frame');
    root.querySelector('[data-pfp-close]').addEventListener('click', close);
    frame.addEventListener('load', () => {
      try {
        frame.contentDocument.addEventListener('keydown', (event) => {
          if (event.key === 'Escape') close();
        });
      } catch (e) {}
    });
    document.body.appendChild(root);
  }

  function place() {
    if (!opener) return;
    const rect = opener.getBoundingClientRect();
    root.style.setProperty('--pfp-top', `${Math.round(rect.bottom + 10)}px`);
    root.style.setProperty('--pfp-right', `${Math.max(12, Math.round(window.innerWidth - rect.right))}px`);
  }

  function open(event) {
    if (!DESKTOP.matches) return;
    if (root && !root.hidden) {
      event.preventDefault();
      close();
      return;
    }
    event.preventDefault();
    build();
    opener = event.currentTarget;
    const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    frame.src = `profile.html?embed=1&theme=${theme}`;
    place();
    root.hidden = false;
    requestAnimationFrame(() => {
      root.classList.add('is-open');
      root.querySelector('.pfp__close').focus();
    });
  }

  function close() {
    if (!root || root.hidden) return;
    root.classList.remove('is-open');
    window.setTimeout(() => {
      if (root.classList.contains('is-open')) return;
      root.hidden = true;
      if (opener) opener.focus();
      if (window.__homeRefreshUser) window.__homeRefreshUser();
    }, 200);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root && !root.hidden) close();
  });

  document.addEventListener('pointerdown', (event) => {
    if (!root || root.hidden || !panel) return;
    if (panel.contains(event.target) || event.target.closest('[data-profile-panel]')) return;
    close();
  });

  window.addEventListener('resize', () => {
    if (root && !root.hidden) place();
  });

  if (DESKTOP.addEventListener) {
    DESKTOP.addEventListener('change', (event) => {
      if (!event.matches) close();
    });
  }

  links.forEach((link) => link.addEventListener('click', open));
})();
