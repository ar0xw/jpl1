(function () {
  var SITE_ITEMS = {
    belajar: [],
    latihan: [],
    akun: [],
    lainnya: [
      { label: 'Cetak', href: 'print.html', key: 'print', ownerOnly: true },
      { label: 'About', href: 'about.html', key: 'about', ownerOnly: true },
      { label: 'Contact', href: 'contact.html', key: 'contact', ownerOnly: true },
      { label: 'Panel Admin', href: 'admin.html', key: 'admin', ownerOnly: true }
    ]
  };

  var OWNER_EMAIL = 'aridlwan1@gmail.com';

  function isOwner() {
    try {
      var user = JSON.parse(localStorage.getItem('nihongo_user_v1') || 'null');
      return String(user && user.email || '').toLowerCase() === OWNER_EMAIL;
    } catch (e) {
      return false;
    }
  }

  var GROUPS = [
    { key: 'lainnya', label: 'Lainnya', cls: 'lainnya' }
  ];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildPanel() {
    var panel = document.getElementById('navBurgerPanel');
    var btn = document.getElementById('appBurgerBtn');
    if (!panel) return;
    var owner = isOwner();
    if (!owner) {
      panel.hidden = true;
      if (btn) btn.style.display = 'none';
      return;
    }
    if (btn) btn.style.display = '';
    panel.innerHTML = GROUPS.map(function (group) {
      var items = (SITE_ITEMS[group.key] || []).filter(function (item) {
        return !item.ownerOnly || owner;
      });
      return '<div class="app-burger__group">' +
        '<div class="app-burger__group-title app-burger__group-title--' + group.cls + '">' + escapeHtml(group.label) + '</div>' +
        items.map(function (item) {
          return '<a class="app-burger__link" href="' + escapeHtml(item.href) + '" data-nav-item="' + escapeHtml(item.key) + '">' + escapeHtml(item.label) + '</a>';
        }).join('') +
        '</div>';
    }).join('');
  }

  function setOpen(open) {
    var btn = document.getElementById('appBurgerBtn');
    var panel = document.getElementById('navBurgerPanel');
    if (!btn || !panel) return;
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    var icon = document.getElementById('appBurgerIcon');
    if (icon) {
      icon.innerHTML = open
        ? '<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>'
        : '<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>';
    }
  }

  buildPanel();
  window.addEventListener('nihongo-auth-change', buildPanel);

  var btn = document.getElementById('appBurgerBtn');
  var panel = document.getElementById('navBurgerPanel');
  if (btn && panel) {
    btn.addEventListener('click', function (event) {
      event.stopPropagation();
      setOpen(panel.hidden);
    });
    panel.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('click', function (event) {
      if (!panel.hidden && !event.target.closest('.app-burger')) setOpen(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !panel.hidden) {
        setOpen(false);
        btn.focus();
      }
    });
  }
})();
