/* Alat perbesar/perkecil tampilan lembar cetak (khusus layar, tidak mengubah hasil cetak). */
(() => {
  if (window.__printZoom) return;
  window.__printZoom = true;

  const KEY = 'nihongo_print_zoom_v1:' + location.pathname;
  const MIN = 0.6;
  const MAX = 1.6;
  const STEP = 0.1;
  let zoom = 1;
  try {
    const saved = Number(localStorage.getItem(KEY));
    if (saved >= MIN && saved <= MAX) zoom = saved;
  } catch {}

  const target =
    document.querySelector('[data-print-zoom-target]') ||
    document.querySelector('.sheet, .pages-container, .pages, .sheets, .page-container, .preview, main');
  if (!target) return;

  const style = document.createElement('style');
  style.textContent = `
    .pz-control,.pz-control *{box-sizing:border-box}
    .pz-control{position:fixed;right:16px;bottom:16px;z-index:80;display:flex;align-items:center;gap:2px;padding:3px;border-radius:3px;background:var(--nb-surface,#FBF8F1);color:var(--nb-ink,#1F1C18);border:1px solid var(--nb-border,#DDD5C6);box-shadow:none;font-family:var(--site-serif,'Noto Serif',Georgia,serif)}
    .pz-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:2px;background:transparent;color:inherit;cursor:pointer}
    .pz-btn:hover,.pz-btn:focus-visible{background:var(--nb-surface-alt,#F2ECDF);outline:none}
    .pz-btn:disabled{opacity:.35;cursor:default}
    .pz-value{width:44px;height:28px;padding:0 2px;border:0;border-radius:2px;background:transparent;color:inherit;font:600 12px/1 'Geist Mono',ui-monospace,monospace;cursor:pointer}
    .pz-value:hover{text-decoration:underline}
    @media print{.pz-control{display:none !important}[data-pz-applied]{zoom:1 !important}}
  `;
  document.head.appendChild(style);

  const control = document.createElement('div');
  control.className = 'pz-control';
  control.setAttribute('role', 'group');
  control.setAttribute('aria-label', 'Ukuran tampilan lembar');
  control.innerHTML = `
    <button type="button" class="pz-btn" data-pz="out" title="Perkecil teks" aria-label="Perkecil teks">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/>
        <text x="12" y="15.5" text-anchor="middle" font-family="Noto Serif,serif" font-size="9" font-weight="800" fill="currentColor" stroke="none">A</text>
      </svg>
    </button>
    <button type="button" class="pz-value" data-pz="reset" title="Kembalikan ke 100%">100%</button>
    <button type="button" class="pz-btn" data-pz="in" title="Perbesar teks" aria-label="Perbesar teks">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/>
        <text x="12" y="16.5" text-anchor="middle" font-family="Noto Serif,serif" font-size="12.5" font-weight="800" fill="currentColor" stroke="none">A</text>
      </svg>
    </button>
  `;
  document.body.appendChild(control);

  const valueBtn = control.querySelector('[data-pz="reset"]');
  const outBtn = control.querySelector('[data-pz="out"]');
  const inBtn = control.querySelector('[data-pz="in"]');

  function apply() {
    const pct = Math.round(zoom * 100);
    target.style.zoom = zoom === 1 ? '' : String(zoom);
    if (zoom === 1) target.removeAttribute('data-pz-applied');
    else target.setAttribute('data-pz-applied', '');
    valueBtn.textContent = pct + '%';
    outBtn.disabled = zoom <= MIN + 0.001;
    inBtn.disabled = zoom >= MAX - 0.001;
    try {
      localStorage.setItem(KEY, String(zoom));
    } catch {}
  }

  control.addEventListener('click', (event) => {
    const action = event.target.closest('[data-pz]')?.dataset.pz;
    if (action === 'out') zoom = Math.max(MIN, Math.round((zoom - STEP) * 10) / 10);
    else if (action === 'in') zoom = Math.min(MAX, Math.round((zoom + STEP) * 10) / 10);
    else if (action === 'reset') zoom = 1;
    else return;
    apply();
  });

  apply();
})();
