/* Applies the saved site theme on every page. Load early in <head>. */
(() => {
  'use strict';

  const KEY = 'theme';
  const root = document.documentElement;

  function preferred() {
    try {
      const query = new URLSearchParams(location.search).get('theme');
      if (query === 'dark' || query === 'light') return query;
      return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function apply(mode) {
    const dark = mode === 'dark';
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
  }

  window.setSiteTheme = function setSiteTheme(mode) {
    const next = mode === 'dark' ? 'dark' : 'light';
    try { localStorage.setItem(KEY, next); } catch (e) {}
    apply(next);
  };

  if (typeof window.toggleSiteTheme !== 'function') {
    window.toggleSiteTheme = function toggleSiteTheme() {
      window.setSiteTheme(root.classList.contains('dark') ? 'light' : 'dark');
    };
  }

  apply(preferred());

  window.addEventListener('storage', (event) => {
    if (event.key === KEY) apply(event.newValue === 'dark' ? 'dark' : 'light');
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) apply(preferred());
  });
})();
