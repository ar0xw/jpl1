(() => {
  if (document.getElementById('nbFullscreenFab')) return;

  const style = document.createElement('style');
  style.textContent = `
    #nbFullscreenFab {
      position: fixed;
      top: auto;
      left: auto;
      right: 16px;
      bottom: 16px;
      z-index: 950;
      width: 36px;
      height: 36px;
      padding: 0;
      margin: 0;
      border-radius: 3px;
      border: 1px solid var(--nb-border, #DDD5C6);
      background-color: var(--nb-surface, #FBF8F1);
      color: var(--nb-ink, #1F1C18);
      box-shadow: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.12s ease, box-shadow 0.14s ease, background-color 0.15s ease;
    }
    #nbFullscreenFab:hover {
      background-color: var(--nb-surface-alt, #F2ECDF);
      box-shadow: none;
    }
    #nbFullscreenFab:active {
      transform: none;
      box-shadow: none;
    }
    #nbFullscreenFab.is-active {
      background-color: var(--nb-yellow, #2B3742);
      color: var(--nb-yellow-ink, #FFFFFF);
    }
    /* Berdampingan dengan kontrol zoom cetak, bukan menumpuk. */
    body:has(.pz-control) #nbFullscreenFab {
      right: 136px;
      bottom: 16px;
    }
    @media print {
      #nbFullscreenFab {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  const ENTER_SVG = `
    <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  `;
  const EXIT_SVG = `
    <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
    </svg>
  `;

  const fab = document.createElement('button');
  fab.id = 'nbFullscreenFab';
  fab.type = 'button';
  fab.setAttribute('aria-label', 'Mode Layar Penuh');
  fab.setAttribute('aria-pressed', 'false');
  fab.title = 'Layar Penuh (Fullscreen)';
  fab.innerHTML = ENTER_SVG;

  function isFullscreenActive() {
    return Boolean(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.body.classList.contains('pseudo-fullscreen')
    );
  }

  function syncFabUI() {
    const active = isFullscreenActive();
    fab.classList.toggle('is-active', active);
    fab.setAttribute('aria-pressed', String(active));
    fab.innerHTML = active ? EXIT_SVG : ENTER_SVG;
    fab.title = active ? 'Keluar dari Layar Penuh (Esc)' : 'Layar Penuh (Fullscreen)';
  }

  async function toggleNbFullscreen() {
    if (!isFullscreenActive()) {
      try {
        const rootEl = document.documentElement;
        if (rootEl.requestFullscreen) {
          await rootEl.requestFullscreen();
        } else if (rootEl.webkitRequestFullscreen) {
          rootEl.webkitRequestFullscreen();
        } else {
          throw new Error('Fullscreen API unavailable');
        }
      } catch (err) {
        document.body.classList.add('pseudo-fullscreen');
      }
    } else {
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      } catch (err) {}
      document.body.classList.remove('pseudo-fullscreen');
    }
    syncFabUI();
  }

  fab.addEventListener('click', toggleNbFullscreen);
  document.addEventListener('fullscreenchange', syncFabUI);
  document.addEventListener('webkitfullscreenchange', syncFabUI);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('pseudo-fullscreen')) {
      document.body.classList.remove('pseudo-fullscreen');
      syncFabUI();
    }
  });

  if (document.body) {
    document.body.appendChild(fab);
    syncFabUI();
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      document.body.appendChild(fab);
      syncFabUI();
    });
  }
})();
