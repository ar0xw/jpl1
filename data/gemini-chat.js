// Chat koreksi jawaban Bab 4 dengan Gemini.
// Key disimpan di localStorage browser ini, tidak dikirim ke server JPL1.
(() => {
  'use strict';

  const root = document.querySelector('[data-gemini-chat]');
  if (!root) return;

  const KEY_STORE = 'jpl1_gemini_api_key_v1';
  const MODEL = 'gemini-4-hydrogen';
  const FALLBACK_MODEL = 'gemini-3.5-flash-lite';
  const API = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

  const TASKS = [
    'Sdr Ari libur kapan? Libur dari hari Senin sampai Rabu.',
    'Sdr Toni kemarin berencana berenang, dari jam 3 sampai jam 5.',
    'Saya tadi pagi telah makan pada jam 7 pagi.',
    'Saya hari Selasa minggu lalu tidak bekerja.',
  ];

  const SYSTEM = `Kamu guru bahasa Jepang untuk JFT Basic. Fokus materi Bab 4: jam, hari, aktivitas harian, bentuk ます/ません/ました/ませんでした, partikel に untuk waktu, dan pola から...まで.

Tugas terjemahan yang sedang dikerjakan:
${TASKS.map((t, i) => `${i + 1}. ${t}`).join('\n')}

Saat pengguna mengirim jawaban bahasa Jepang, koreksi dengan format:
1. Status: benar / perlu diperbaiki.
2. Bagian yang salah dan alasannya (partikel, bentuk kata kerja, urutan, atau pilihan kata).
3. Versi yang benar dalam bahasa Jepang + romaji.
4. Satu catatan singkat agar tidak terulang.

Jawab ramah dan ringkas dalam bahasa Indonesia. Jangan membocorkan jawaban sebelum pengguna mengirim jawabannya. Jika pengguna bertanya di luar Bab 4, tetap bantu singkat lalu kaitkan kembali ke Bab 4 bila relevan.`;

  const log = root.querySelector('.gem-log');
  const empty = root.querySelector('.gem-empty');
  const form = root.querySelector('.gem-form');
  const input = root.querySelector('.gem-input');
  const sendBtn = root.querySelector('.gem-send');
  const resetBtn = root.querySelector('.gem-reset');
  const keyBox = root.querySelector('.gem-key');
  const keyInput = root.querySelector('.gem-key-input');
  const keySave = root.querySelector('.gem-key-save');
  const keyClear = root.querySelector('.gem-key-clear');
  const keyToggle = root.querySelector('.gem-key-toggle');
  const setupBtn = root.querySelector('.gem-setup');

  const history = [];
  let busy = false;

  function getKey() {
    try { return localStorage.getItem(KEY_STORE) || ''; } catch (e) { return ''; }
  }

  function showKeyBox(show) {
    keyBox.hidden = !show;
    if (show) {
      keyInput.value = '';
      keyInput.focus();
    }
  }

  function addMessage(role, text, extraClass) {
    if (empty && empty.isConnected) empty.remove();
    const el = document.createElement('div');
    el.className = `gem-msg ${role}${extraClass ? ` ${extraClass}` : ''}`;
    el.textContent = text;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  function restoreEmpty() {
    log.innerHTML = '';
    if (empty) log.appendChild(empty);
  }

  function friendlyError(status, message) {
    if (status === 400 || status === 403) {
      return 'API key ditolak. Periksa key Gemini, lalu simpan ulang.';
    }
    if (status === 429) {
      return 'Kuota Gemini habis atau terlalu banyak permintaan. Coba lagi nanti.';
    }
    if (status === 503) {
      return 'Model Gemini 4 Hydrogen sedang penuh. Coba lagi sebentar lagi.';
    }
    return `Gemini gagal menjawab: ${message}`;
  }

  async function ask(text) {
    const key = getKey();
    if (!key) {
      showKeyBox(true);
      addMessage('error', 'API key Gemini belum diatur. Tempel key dulu di kolom atas.');
      return;
    }
    const prompt = String(text || '').trim();
    if (!prompt || busy) return;

    busy = true;
    sendBtn.disabled = true;
    input.value = '';
    addMessage('user', prompt);
    const typing = addMessage('model', 'Gemini menulis…', 'is-typing');

    const contents = history.concat([{ role: 'user', parts: [{ text: prompt }] }]);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45000);

    async function callModel(model, thinking) {
      const generationConfig = { temperature: 0.4, maxOutputTokens: 2048 };
      if (thinking) generationConfig.thinkingConfig = { thinkingLevel: 'medium' };
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM }] },
          contents,
          generationConfig,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(friendlyError(res.status, data?.error?.message || `HTTP ${res.status}`));
        err.status = res.status;
        throw err;
      }
      return (data.candidates?.[0]?.content?.parts || [])
        .map((part) => part.text || '')
        .join('\n')
        .trim();
    }

    try {
      let reply;
      let fallback = false;
      try {
        reply = await callModel(MODEL, true);
      } catch (err) {
        if (err.status !== 503) throw err;
        reply = await callModel(FALLBACK_MODEL, false);
        fallback = true;
      }
      if (!reply) throw new Error('Gemini tidak mengirim jawaban. Coba lagi.');
      if (fallback) {
        reply += '\n\n— Gemini 3.5 Flash-Lite dipakai karena Hydrogen sedang penuh.';
      }

      typing.remove();
      addMessage('model', reply);
      history.push({ role: 'user', parts: [{ text: prompt }] });
      history.push({ role: 'model', parts: [{ text: reply }] });
      if (history.length > 16) history.splice(0, history.length - 16);
    } catch (err) {
      typing.remove();
      const message = err.name === 'AbortError'
        ? 'Gemini tidak merespons dalam 45 detik. Coba lagi.'
        : (err.message || 'Gagal menghubungi Gemini.');
      addMessage('error', message);
    } finally {
      clearTimeout(timer);
      busy = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    ask(input.value);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      ask(input.value);
    }
  });

  keySave.addEventListener('click', () => {
    const key = keyInput.value.trim();
    if (!key) {
      keyInput.focus();
      return;
    }
    try { localStorage.setItem(KEY_STORE, key); } catch (e) {}
    showKeyBox(false);
    addMessage('model', 'API key tersimpan di browser ini. Sekarang kirim jawaban atau pertanyaanmu.');
  });

  keyClear.addEventListener('click', () => {
    try { localStorage.removeItem(KEY_STORE); } catch (e) {}
    showKeyBox(true);
  });

  keyToggle.addEventListener('click', () => showKeyBox(keyBox.hidden));
  if (setupBtn) setupBtn.addEventListener('click', () => showKeyBox(true));

  resetBtn.addEventListener('click', () => {
    history.length = 0;
    restoreEmpty();
    input.focus();
  });

  if (!getKey()) showKeyBox(false);
  input.focus();
})();
