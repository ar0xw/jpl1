// Catatan pribadi untuk halaman pembahasan: klik kanan pada bagian mana pun.
// Catatan disimpan di localStorage browser, bukan di server.
(() => {
  'use strict';

  const main = document.querySelector('main');
  if (!main) return;

  const pageKey = (location.pathname || '/')
    .replace(/\.html?$/i, '')
    .replace(/^\/+|\/+$/g, '') || 'index';
  const STORAGE_KEY = `jpl1_catatan_notes_v1:${pageKey}`;

  // Section tanpa id tetap bisa diberi catatan dengan kunci urutan yang stabil.
  main.querySelectorAll('section').forEach((section, index) => {
    if (!section.id && !section.dataset.note) section.dataset.note = `section-${index}`;
  });

  let notes = {};
  try {
    notes = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch (e) {
    notes = {};
  }

  const pop = document.createElement('div');
  pop.className = 'note-pop';
  pop.hidden = true;
  pop.setAttribute('data-le-skip', '');
  pop.innerHTML = `
    <div class="note-pop-head">
      <span class="note-pop-title">Catatan bagian ini</span>
      <button type="button" class="note-pop-close" data-act="cancel" aria-label="Tutup">×</button>
    </div>
    <textarea data-role="text" placeholder="Tulis catatanmu di sini…"></textarea>
    <div class="note-pop-actions">
      <button type="button" class="note-pop-btn primary" data-act="save">Simpan</button>
      <button type="button" class="note-pop-btn" data-act="cancel">Batal</button>
      <span class="grow"></span>
      <button type="button" class="note-pop-btn danger" data-act="delete" hidden>Hapus</button>
    </div>`;
  document.body.appendChild(pop);

  const textarea = pop.querySelector('[data-role="text"]');
  const deleteBtn = pop.querySelector('[data-act="delete"]');
  let activeAnchor = null;
  let toastTimer = null;

  const toast = (() => {
    let el = document.getElementById('noteToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'noteToast';
      el.className = 'note-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.setAttribute('data-le-skip', '');
      document.body.appendChild(el);
    }
    return el;
  })();

  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
  };

  const saveNotes = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (e) {
      showToast('Catatan gagal disimpan di browser ini.');
    }
  };

  const anchorFor = (target) => target.closest('[data-note]') || target.closest('section[id]');
  const keyFor = (anchor) => anchor && (anchor.dataset.note || anchor.id);

  const renderNote = (anchor) => {
    const key = keyFor(anchor);
    if (!key) return;
    let box = anchor.querySelector(':scope > .my-note');
    if (!box) {
      box = document.createElement('div');
      box.className = 'my-note';
      box.setAttribute('data-le-skip', '');
      anchor.appendChild(box);
    }
    const text = notes[key];
    box.hidden = !text;
    if (!text) {
      box.innerHTML = '';
      return;
    }
    box.innerHTML = `
      <div class="my-note-head">
        <span class="my-note-label">Catatan saya</span>
        <span class="my-note-actions">
          <button type="button" class="my-note-btn" data-note-act="edit">Edit</button>
          <button type="button" class="my-note-btn" data-note-act="delete">Hapus</button>
        </span>
      </div>
      <div class="my-note-text"></div>`;
    box.querySelector('.my-note-text').textContent = text;
  };

  const renderAll = () => main.querySelectorAll('[data-note], section[id]').forEach(renderNote);

  const positionPop = (x, y) => {
    pop.hidden = false;
    const rect = pop.getBoundingClientRect();
    const left = Math.max(8, Math.min(x, window.innerWidth - rect.width - 8));
    const top = Math.max(8, Math.min(y, window.innerHeight - rect.height - 8));
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  };

  const closePop = () => {
    pop.hidden = true;
    activeAnchor = null;
  };

  const openPop = (anchor, x, y) => {
    const key = keyFor(anchor);
    if (!key) return;
    activeAnchor = anchor;
    const existing = notes[key] || '';
    textarea.value = existing;
    deleteBtn.hidden = !existing;
    positionPop(x, y);
    textarea.focus();
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);
  };

  const commit = (remove) => {
    if (!activeAnchor) return;
    const key = keyFor(activeAnchor);
    if (!key) return;
    const value = remove ? '' : textarea.value.trim();
    if (value) notes[key] = value;
    else delete notes[key];
    saveNotes();
    renderNote(activeAnchor);
    closePop();
    showToast(value ? 'Catatan disimpan.' : 'Catatan dihapus.');
  };

  main.addEventListener('contextmenu', (event) => {
    if (document.body.classList.contains('le-editing')) return;
    if (event.target.closest('a,button,input,textarea,select,summary,.note-pop,.my-note,[data-le-skip]')) return;
    const anchor = anchorFor(event.target);
    if (!anchor) return;
    event.preventDefault();
    openPop(anchor, event.clientX, event.clientY);
  });

  main.addEventListener('click', (event) => {
    const button = event.target.closest('[data-note-act]');
    if (!button) return;
    const box = button.closest('.my-note');
    const anchor = box && box.parentElement;
    if (!anchor) return;
    event.preventDefault();
    event.stopPropagation();
    if (button.dataset.noteAct === 'edit') {
      const rect = box.getBoundingClientRect();
      openPop(anchor, rect.left, rect.bottom + 6);
    } else if (button.dataset.noteAct === 'delete') {
      if (!window.confirm('Hapus catatan ini?')) return;
      delete notes[keyFor(anchor)];
      saveNotes();
      renderNote(anchor);
      showToast('Catatan dihapus.');
    }
  });

  pop.addEventListener('click', (event) => {
    const action = event.target.closest('[data-act]');
    if (!action) return;
    const act = action.dataset.act;
    if (act === 'save') commit(false);
    else if (act === 'cancel') closePop();
    else if (act === 'delete' && window.confirm('Hapus catatan ini?')) commit(true);
  });

  document.addEventListener('click', (event) => {
    if (pop.hidden) return;
    if (event.target.closest('.note-pop,.my-note')) return;
    closePop();
  });

  document.addEventListener('keydown', (event) => {
    if (pop.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closePop();
    } else if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      commit(false);
    }
  });

  function openFor(target) {
    const anchor = typeof target === 'string' ? document.querySelector(target) : target;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    openPop(anchor, Math.min(window.innerWidth - 20, rect.left + 16), Math.min(window.innerHeight - 20, rect.top + 40));
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-note-open]');
    if (!button) return;
    event.preventDefault();
    const selector = button.dataset.noteOpen;
    const anchor = selector
      ? document.querySelector(selector)
      : button.closest('[data-note], section[id]');
    if (anchor) openFor(anchor);
  });

  renderAll();
  window.PembahasanNotes = { refresh: renderAll, open: openFor };
  document.addEventListener('nihongo-chapter-rendered', renderAll);
})();
