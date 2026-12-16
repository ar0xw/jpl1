// Panel profil mengambang untuk desktop. Di layar kecil tautan tetap membuka profile.html.
(() => {
  'use strict';

  const DESKTOP = window.matchMedia('(min-width: 900px)');
  const links = document.querySelectorAll('a[data-profile-panel]');
  if (!links.length) return;

  let root = null;
  let panel = null;
  let frame = null;
  let opener = null;
  let loaded = false;
  let prevOverflow = '';

  function build() {
    if (root) return;
    root = document.createElement('div');
    root.className = 'pfp';
    root.hidden = true;
    root.innerHTML = `
      <div class="pfp__backdrop" data-pfp-close></div>
      <div class="pfp__panel" role="dialog" aria-modal="true" aria-labelledby="pfpTitle">
        <div class="pfp__head">
          <b id="pfpTitle">Profil</b>
          <button type="button" class="pfp__close" aria-label="Tutup profil" data-pfp-close>&times;</button>
        </div>
        <iframe class="pfp__frame" title="Profil dan progres" loading="lazy"></iframe>
      </div>`;
    panel = root.querySelector('.pfp__panel');
    frame = root.querySelector('.pfp__frame');
    root.querySelectorAll('[data-pfp-close]').forEach((el) => {
      el.addEventListener('click', close);
    });
    frame.addEventListener('load', () => {
      try {
        frame.contentDocument.addEventListener('keydown', (event) => {
          if (event.key === 'Escape') close();
        });
      } catch (e) {}
    });
    document.body.appendChild(root);
  }

  function open(event) {
    if (!DESKTOP.matches) return;
    event.preventDefault();
    build();
    opener = event.currentTarget;
    if (!loaded) {
      frame.src = 'profile.html?embed=1';
      loaded = true;
    }
    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    root.hidden = false;
    requestAnimationFrame(() => {
      root.classList.add('is-open');
      root.querySelector('.pfp__close').focus();
    });
  }

  function close() {
    if (!root || root.hidden) return;
    root.classList.remove('is-open');
    document.body.style.overflow = prevOverflow;
    window.setTimeout(() => {
      if (root.classList.contains('is-open')) return;
      root.hidden = true;
      if (opener) opener.focus();
      if (window.__homeRefreshUser) window.__homeRefreshUser();
    }, 240);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root && !root.hidden) close();
  });

  if (DESKTOP.addEventListener) {
    DESKTOP.addEventListener('change', (event) => {
      if (!event.matches) close();
    });
  }

  links.forEach((link) => link.addEventListener('click', open));
})();
