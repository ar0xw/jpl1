(() => {
  "use strict";

  const book = window.BOOK;
  const $ = (selector) => document.querySelector(selector);

  const KANA_MODES = ["auto", "hiragana", "katakana"];
  const savedKanaMode = localStorage.getItem("tekisuto.kanaMode");

  const state = {
    id: 1,
    query: "",
    showRomaji: localStorage.getItem("tekisuto.romaji") === "1",
    showKana: localStorage.getItem("tekisuto.kana") === "1",
    showFurigana: localStorage.getItem("tekisuto.furigana") === "1",
    showSource: localStorage.getItem("tekisuto.source") === "1",
    sidebarHidden: localStorage.getItem("tekisuto.sidebarHidden") === "1",
    scale: Number(localStorage.getItem("tekisuto.scale")) || 1,
    kanaMode: KANA_MODES.includes(savedKanaMode) ? savedKanaMode : "auto",
  };

  const els = {
    chapter: $("#chapter"),
    chapterList: $("#chapterList"),
    chapterNav: $("#chapterNav"),
    search: $("#search"),
    searchResults: $("#searchResults"),
    sidebar: $("#sidebar"),
    scrim: $("#scrim"),
    toast: $("#toast"),
    romajiToggle: $("#romajiToggle"),
    kanaToggle: $("#kanaToggle"),
    furiganaToggle: $("#furiganaToggle"),
    sourceToggle: $("#sourceToggle"),
    fontUp: $("#fontUp"),
    fontDown: $("#fontDown"),
    menuButton: $("#menuButton"),
    wanakanaInput: $("#wanakanaInput"),
    kanaOutput: $("#kanaOutput"),
    romajiOutput: $("#romajiOutput"),
    kanaModes: document.querySelectorAll("[data-kana-mode]"),
  };

  const VISITED_KEY = "tekisuto.visitedChapters";
  const LAST_KEY = "tekisuto.lastChapter";
  const visitedChapters = new Set();
  let lastChapter = Number(localStorage.getItem(LAST_KEY)) || 0;
  try {
    const stored = JSON.parse(localStorage.getItem(VISITED_KEY) || "[]");
    if (Array.isArray(stored)) stored.forEach((id) => visitedChapters.add(Number(id)));
  } catch {
    /* localStorage bisa kosong atau rusak */
  }

  const escapeHtml = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[char]));

  const chapterById = (id) => book.chapters.find((chapter) => chapter.id === id);
  const chapterLabel = (chapter) => {
    if (!chapter) return "";
    return String(chapter.label || "").startsWith("第") ? `BAB ${chapter.id}` : (chapter.label || `BAB ${chapter.id}`);
  };
  const pad = (number) => String(number).padStart(2, "0");
  const sourcePath = (page) => `assets/pages/page-${pad(page)}.jpg`;

  function applyPreferences() {
    document.body.classList.toggle("show-romaji", state.showRomaji);
    document.body.classList.toggle("show-kana", state.showKana);
    document.body.classList.toggle("show-furigana", state.showFurigana);
    document.body.classList.toggle("show-source", state.showSource);
    document.documentElement.style.setProperty("--reading-scale", state.scale.toFixed(2));
    els.romajiToggle.checked = state.showRomaji;
    els.kanaToggle.checked = state.showKana;
    els.furiganaToggle.checked = state.showFurigana;
    els.sourceToggle.checked = state.showSource;
    document.body.classList.toggle("sidebar-hidden", state.sidebarHidden);
    updateMenuButton();
  }

  function isMobile() {
    return window.matchMedia("(max-width: 720px)").matches;
  }

  function updateMenuButton() {
    const expanded = isMobile()
      ? document.body.classList.contains("sidebar-open")
      : !state.sidebarHidden;
    els.menuButton.classList.toggle("is-active", expanded);
    els.menuButton.setAttribute("aria-expanded", String(expanded));
    els.menuButton.title = expanded
      ? "Sembunyikan daftar bab"
      : "Tampilkan daftar bab";
    els.menuButton.setAttribute(
      "aria-label",
      expanded ? "Sembunyikan daftar bab" : "Tampilkan daftar bab"
    );
  }

  function persist() {
    localStorage.setItem("tekisuto.romaji", state.showRomaji ? "1" : "0");
    localStorage.setItem("tekisuto.kana", state.showKana ? "1" : "0");
    localStorage.setItem("tekisuto.furigana", state.showFurigana ? "1" : "0");
    localStorage.setItem("tekisuto.source", state.showSource ? "1" : "0");
    localStorage.setItem("tekisuto.sidebarHidden", state.sidebarHidden ? "1" : "0");
    localStorage.setItem("tekisuto.scale", String(state.scale));
  }

  function subLines(block, className = "") {
    const kana = block.kana
      ? `<span class="kana">${escapeHtml(block.kana)}</span>`
      : "";
    const romaji = block.romaji
      ? `<span class="romaji">${escapeHtml(block.romaji)}</span>`
      : "";
    return `${kana}${romaji}`;
  }

  function renderTable(block) {
    const rows = block.rows || [];
    if (!rows.length) return "";

    const headerWords = /BENTUK|Barang|Orang|Kendaraan|Minuman|Binatang|Buku|Sepatu|Hari|Minggu|Bulan|Tahun|POSITIF|NEGATIF|Tinggi|Rendah|ふつう|ていねい|けいようし|Angka|Keterangan|Setiap|Jam|Menit|Durasi|Tanggal|Cara baca|Jepang|Romaji/i;
    const first = rows[0];
    const isHeader =
      first.some((cell) => headerWords.test(cell || "")) ||
      (first[0] === "" && first.slice(1).some((cell) => cell));

    const buildRow = (row, rowIndex, tag = "td") =>
      `<tr>${row.map((cell, columnIndex) => {
        const kana = block.kana_rows?.[rowIndex]?.[columnIndex];
        const romaji = block.romaji_rows?.[rowIndex]?.[columnIndex];
        const ruby = block.ruby_rows?.[rowIndex]?.[columnIndex] || escapeHtml(cell);
        return `<${tag}>
          <span class="cell-jp">${ruby}</span>
          ${kana ? `<span class="kana">${escapeHtml(kana)}</span>` : ""}
          ${romaji ? `<span class="romaji">${escapeHtml(romaji)}</span>` : ""}
        </${tag}>`;
      }).join("")}</tr>`;

    const head = isHeader ? `<thead>${buildRow(first, 0, "th")}</thead>` : "";
    const bodyRows = isHeader ? rows.slice(1) : rows;
    const offset = isHeader ? 1 : 0;
    return `<div class="block block-table">
      <div class="table-scroll"><table>${head}<tbody>${bodyRows
        .map((row, index) => buildRow(row, index + offset))
        .join("")}</tbody></table></div>
    </div>`;
  }

  function renderBlock(block, index, bunkeiNo = 0) {
    const id = `block-${index}`;
    const jp = block.ruby || escapeHtml(block.jp || "");
    const extra = subLines(block);
    const attrs = `id="${id}" data-block-index="${index}"`;

    switch (block.type) {
      case "heading":
        return `<div class="block block-heading" ${attrs}>${jp}${extra}</div>`;
      case "subtitle":
        return `<div class="block block-subtitle" ${attrs}>${jp}${extra}</div>`;
      case "section":
        return `<h2 class="block block-section" ${attrs}>${jp}${extra}</h2>`;
      case "pattern":
        return `<div class="block block-pattern" ${attrs}>${bunkeiNo ? `<span class="bunkei-no" aria-label="Bunkei ${bunkeiNo}">${bunkeiNo}</span>` : ""}<div class="bunkei-body">${jp}${extra}</div></div>`;
      case "example": {
        const numbered = jp.replace(/^(\d+\))\s*/, '<span class="example-no">$1</span> ');
        return `<div class="block block-example" ${attrs}>${numbered}${extra}</div>`;
      }
      case "question":
        return `<div class="block block-question" ${attrs}>${jp}${extra}</div>`;
      case "line":
        return `<div class="block block-line" ${attrs}>${jp}${extra}</div>`;
      case "note":
        return `<div class="block block-note" ${attrs}>${jp}</div>`;
      case "table":
        return renderTable(block);
      case "paragraph":
      default:
        return `<p class="block block-paragraph" ${attrs}>${jp}${extra}</p>`;
    }
  }

  // Halaman pembahasan/penjelasan tambahan per bab.
  const CHAPTER_NOTES = {
    1: {
      href: "../catatan-bab-1.html",
      title: "Pembahasan Bab 1",
      desc: "Pola dasar ～は～です, kata tunjuk, dan latihan Bab 1.",
    },
    2: {
      href: "../catatan-bab-2.html",
      title: "Pembahasan Bab 2",
      desc: "Pola kalimat, kata tunjuk, dan latihan Bab 2.",
    },
    3: {
      href: "../catatan-bab-3.html",
      title: "Pembahasan Bab 3",
      desc: "Tempat, arah, harga, dan partikel に・へ・で.",
    },
    4: {
      href: "../catatan-bab-4.html",
      title: "Pembahasan Bab 4",
      desc: "7 pola kalimat, tabel ます / ました, partikel に, flashcard, kuis, dan tugas.",
    },
    5: {
      href: "../catatan-bab-5.html",
      title: "Pembahasan Bab 5",
      desc: "5 pola kalimat, partikel へ・に・で・と, transportasi, kalender, flashcard, dan kuis.",
    },
    6: {
      href: "../catatan-bab-6.html",
      title: "Pembahasan Bab 6",
      desc: "Partikel を・で, ajakan ～ませんか / ～ましょう, dan negatif total 何も～ません.",
    },
    7: {
      href: "../catatan-bab-7.html",
      title: "Pembahasan Bab 7",
      desc: "Alat で, arah あげます・もらいます・くれます, dan もう～ました.",
    },
    8: {
      href: "../catatan-bab-8.html",
      title: "Pembahasan Bab 8",
      desc: "Kata sifat な dan い: bentuk negatif, tingkat, dan menerangkan benda.",
    },
    9: {
      href: "../catatan-bab-9.html",
      title: "Pembahasan Bab 9",
      desc: "すき・きらい, 上手・下手, 分かります, alasan から, dan tingkat frekuensi.",
    },
    10: {
      href: "../catatan-bab-10.html",
      title: "Pembahasan Bab 10",
      desc: "います・あります, posisi の～, negatif total, dan daftar や～や～.",
    },
    11: {
      href: "../catatan-bab-11.html",
      title: "Pembahasan Bab 11",
      desc: "Satuan bilangan, periode, frekuensi, だけ, dan から～まで～かかります.",
    },
    12: {
      href: "../catatan-bab-12.html",
      title: "Pembahasan Bab 12",
      desc: "Bentuk lampau kata sifat, より, どちら, のほうが, dan いちばん.",
    },
  };

  function titleRomaji(chapter) {
    const subtitle = chapter.blocks.find((block) => block.type === "subtitle");
    if (subtitle?.romaji) return subtitle.romaji;
    if (chapter.title) return wanakana.toRomaji(chapter.title);
    return "";
  }

  function renderChapter(id, options = {}) {
    const chapter = chapterById(id);
    if (!chapter) return;

    state.id = id;
    if (!options.keepQuery) {
      state.query = "";
      els.search.value = "";
    }

    const title = chapter.title || "ぶんけい";
    const romaji = titleRomaji(chapter);
    const kana = chapter.blocks.find((block) => block.type === "subtitle")?.kana || "";

    const sourcePages = (chapter.pages || [])
      .map(
        (page) => `<a class="source-page" href="${sourcePath(page)}" target="_blank" rel="noopener">
          <img src="${sourcePath(page)}" alt="Halaman ${page} PDF" loading="lazy" />
          <span>Hal. ${page}</span>
        </a>`
      )
      .join("");

    let visibleBlocks = chapter.blocks;
    if (visibleBlocks[0]?.type === "heading") visibleBlocks = visibleBlocks.slice(1);
    if (visibleBlocks[0]?.type === "subtitle" && visibleBlocks[0].jp === title) {
      visibleBlocks = visibleBlocks.slice(1);
    }
    if (visibleBlocks[0]?.type === "section" && visibleBlocks[0].jp === title) {
      visibleBlocks = visibleBlocks.slice(1);
    }
    const blockOffset = chapter.blocks.length - visibleBlocks.length;
    let bunkeiNo = 0;
    const blocks = visibleBlocks
      .map((block, index) => {
        if (block.type === "pattern") bunkeiNo += 1;
        return renderBlock(block, index + blockOffset, bunkeiNo);
      })
      .join("");

    const note = CHAPTER_NOTES[chapter.id];
    const noteHtml = note
      ? `<a class="chapter-note" href="${note.href}">
          <span class="chapter-note-icon" aria-hidden="true">解</span>
          <span class="chapter-note-body">
            <b>${escapeHtml(note.title)}</b>
            <span>${escapeHtml(note.desc)}</span>
          </span>
          <span class="chapter-note-arrow" aria-hidden="true">→</span>
        </a>`
      : "";

    els.chapter.innerHTML = `
      <header class="chapter-header">
        <div class="chapter-kicker">${escapeHtml(chapterLabel(chapter))} · ${chapter.blocks.length} bagian</div>
        <h1 class="chapter-title-jp">${escapeHtml(title)}${kana ? `<span class="kana">${escapeHtml(kana)}</span>` : ""}</h1>
        ${romaji ? `<p class="chapter-title-romaji romaji">${escapeHtml(romaji)}</p>` : ""}
        <div class="source-pages">${sourcePages}</div>
        <div class="chapter-note-row">
          <p class="chapter-note-hint">Klik kanan pada teks atau tombol Catatan untuk menulis catatan pribadi.</p>
          <button type="button" class="chapter-note-btn" data-note-open>Catatan</button>
        </div>
      </header>
      ${noteHtml}
      ${blocks}
      ${chapter.id === 26 && window.JapaneseCounters ? `
        <h2 class="block block-section" id="block-counter">Kata Bantu Bilangan <span class="counter-jp">助数詞</span></h2>
        <p class="block-note">Tabel satuan bilangan 1–10 dan 何.</p>
        <div class="block block-counter">${window.JapaneseCounters.render()}</div>
      ` : ''}
    `;

    els.chapter.dataset.note = `buku-bab-${id}`;
    els.chapter.hidden = false;
    if (window.PembahasanNotes) window.PembahasanNotes.refresh();
    document.dispatchEvent(new CustomEvent('nihongo-chapter-rendered'));
    els.searchResults.hidden = true;
    els.chapterNav.hidden = false;
    renderChapterNav(chapter);
    setActiveChapter(id);
    markChapterOpened(id);
    updateHash(id);

    if (options.scroll !== false) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (options.blockIndex != null) {
      requestAnimationFrame(() => {
        const target = document.getElementById(`block-${options.blockIndex}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("is-flash");
          setTimeout(() => target.classList.remove("is-flash"), 1200);
        }
      });
    }
  }

  function renderChapterNav(chapter) {
    const index = book.chapters.findIndex((item) => item.id === chapter.id);
    const previous = book.chapters[index - 1];
    const next = book.chapters[index + 1];
    els.chapterNav.innerHTML = `
      <button type="button" data-go="${previous ? previous.id : ""}" ${previous ? "" : "disabled"}>
        <span>← Sebelumnya</span>
        <strong>${previous ? `${escapeHtml(chapterLabel(previous))} · ${escapeHtml(previous.title || "ぶんけい")}` : "Awal"}</strong>
      </button>
      <button type="button" data-go="${next ? next.id : ""}" ${next ? "" : "disabled"}>
        <span>Berikutnya →</span>
        <strong>${next ? `${escapeHtml(chapterLabel(next))} · ${escapeHtml(next.title || "ぶんけい")}` : "Akhir"}</strong>
      </button>
    `;
    els.chapterNav.querySelectorAll("button[data-go]").forEach((button) => {
      button.addEventListener("click", () => {
        const target = Number(button.dataset.go);
        if (target) renderChapter(target);
      });
    });
  }

  const KANJI_DIGITS = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

  function kanjiNumber(value) {
    const n = Number(value);
    if (!Number.isInteger(n) || n < 1) return String(value);
    if (n < 10) return KANJI_DIGITS[n];
    if (n === 10) return "十";
    if (n < 20) return `十${KANJI_DIGITS[n % 10] || ""}`;
    if (n < 100) return `${KANJI_DIGITS[Math.floor(n / 10)]}十${KANJI_DIGITS[n % 10] || ""}`;
    return String(n);
  }

  function chapterKanjiLabel(id) {
    return `第${kanjiNumber(id)}課`;
  }

  function renderSidebar() {
    els.chapterList.innerHTML = book.chapters
      .map(
        (chapter) => `<button class="chapter-link" type="button" data-chapter="${chapter.id}">
          <span class="chapter-number" aria-hidden="true">${kanjiNumber(chapter.id)}</span>
          <span class="chapter-meta">
            <strong>${chapterKanjiLabel(chapter.id)}</strong>
            <span class="chapter-badge" hidden></span>
          </span>
        </button>`
      )
      .join("");

    els.chapterList.querySelectorAll("[data-chapter]").forEach((button) => {
      button.addEventListener("click", () => {
        renderChapter(Number(button.dataset.chapter));
        closeSidebar();
      });
    });
    updateChapterBadges();
  }

  function updateChapterBadges() {
    els.chapterList.querySelectorAll(".chapter-link").forEach((button) => {
      const id = Number(button.dataset.chapter);
      const badge = button.querySelector(".chapter-badge");
      if (!badge) return;
      if (id === lastChapter) {
        badge.textContent = "Terakhir";
        badge.classList.remove("is-new");
        badge.hidden = false;
      } else if (!visitedChapters.has(id)) {
        badge.textContent = "Baru";
        badge.classList.add("is-new");
        badge.hidden = false;
      } else {
        badge.hidden = true;
      }
    });
  }

  function markChapterOpened(id) {
    visitedChapters.add(id);
    lastChapter = id;
    try {
      localStorage.setItem(VISITED_KEY, JSON.stringify([...visitedChapters]));
      localStorage.setItem(LAST_KEY, String(id));
    } catch {
      /* localStorage penuh atau diblokir */
    }
    updateChapterBadges();
  }

  function setActiveChapter(id) {
    els.chapterList.querySelectorAll(".chapter-link").forEach((button) => {
      button.classList.toggle("is-active", Number(button.dataset.chapter) === id);
    });
  }

  function updateHash(id) {
    try {
      history.replaceState(null, "", `#bab-${id}`);
    } catch {
      /* file:// may not support replaceState */
    }
  }

  function searchBook(query) {
    const needle = query.trim().toLowerCase();
    if (needle.length < 2) return [];
    const results = [];
    for (const chapter of book.chapters) {
      for (let index = 0; index < chapter.blocks.length; index += 1) {
        const block = chapter.blocks[index];
        if (block.type === "table") {
          const haystack = (block.rows || []).flat().join(" ").toLowerCase();
          if (haystack.includes(needle)) {
            results.push({ chapter, index, block, text: (block.rows || [])[0]?.join(" · ") || "" });
          }
        } else {
          const haystack = `${block.jp || ""} ${block.kana || ""} ${block.romaji || ""}`.toLowerCase();
          if (haystack.includes(needle)) {
            results.push({ chapter, index, block, text: block.jp || "" });
          }
        }
        if (results.length >= 60) return results;
      }
    }
    return results;
  }

  function showSearchResults(query) {
    const results = searchBook(query);
    if (!query.trim() || query.trim().length < 2) {
      els.searchResults.hidden = true;
      els.chapter.hidden = false;
      els.chapterNav.hidden = false;
      return;
    }

    els.chapter.hidden = true;
    els.chapterNav.hidden = true;
    els.searchResults.hidden = false;

    if (!results.length) {
      els.searchResults.innerHTML = `<h2>Tidak ada hasil untuk “${escapeHtml(query)}”.</h2>
        <p class="sidebar-note">Coba kata lain, misalnya <em>べんきょう</em>, <em>arimasu</em>, atau <em>partikel</em>.</p>`;
      return;
    }

    els.searchResults.innerHTML = `<h2>${results.length} hasil untuk “${escapeHtml(query)}”</h2>
      <div class="result-list">${results
        .map(
          (result) => `<button class="result-item" type="button" data-chapter="${result.chapter.id}" data-block="${result.index}">
            <small>${escapeHtml(chapterLabel(result.chapter))} · ${escapeHtml(result.chapter.title || "ぶんけい")}</small>
            <strong>${escapeHtml(result.text).slice(0, 220)}</strong>
            ${result.block.romaji ? `<em>${escapeHtml(result.block.romaji).slice(0, 220)}</em>` : ""}
          </button>`
        )
        .join("")}</div>`;

    els.searchResults.querySelectorAll(".result-item").forEach((button) => {
      button.addEventListener("click", () => {
        const chapter = Number(button.dataset.chapter);
        const block = Number(button.dataset.block);
        state.query = "";
        els.search.value = "";
        renderChapter(chapter, { blockIndex: block });
        closeSidebar();
      });
    });
  }

  function openSidebar() {
    document.body.classList.add("sidebar-open");
    els.scrim.hidden = false;
    updateMenuButton();
  }

  function closeSidebar() {
    document.body.classList.remove("sidebar-open");
    els.scrim.hidden = true;
    updateMenuButton();
  }

  function toast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
      els.toast.hidden = true;
    }, 1600);
  }

  function convertKana(value) {
    if (state.kanaMode === "hiragana") return wanakana.toHiragana(value);
    if (state.kanaMode === "katakana") return wanakana.toKatakana(value);
    // Mode auto: WanaKana sudah memetakan romaji huruf kecil ke hiragana
    // dan romaji HURUF BESAR ke katakana.
    return wanakana.toKana(value);
  }

  function updateKanaModeUI() {
    els.kanaModes.forEach((button) => {
      const active = button.dataset.kanaMode === state.kanaMode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function setKanaMode(mode) {
    if (!KANA_MODES.includes(mode)) return;

    state.kanaMode = mode;
    localStorage.setItem("tekisuto.kanaMode", mode);
    updateKanaModeUI();

    // Ubah teks yang sudah ada di kolom input, seperti tombol henkan di IME.
    const value = els.wanakanaInput.value;
    const converted = convertKana(value);
    if (converted !== value) {
      els.wanakanaInput.value = converted;
      els.wanakanaInput.setSelectionRange(converted.length, converted.length);
    }

    updateConverter();
  }

  function updateConverter() {
    const value = els.wanakanaInput.value;
    if (!value.trim()) {
      els.kanaOutput.textContent = "—";
      els.romajiOutput.textContent = "—";
      return;
    }
    const kana = convertKana(value);
    els.kanaOutput.textContent = kana;
    els.romajiOutput.textContent = wanakana.toRomaji(kana);
  }

  function bindEvents() {
    if (guideClose) {
      guideClose.addEventListener("click", () => {
        dismissGuide();
      });
    }
    els.romajiToggle.addEventListener("change", () => {
      state.showRomaji = els.romajiToggle.checked;
      applyPreferences();
      persist();
    });
    els.kanaToggle.addEventListener("change", () => {
      state.showKana = els.kanaToggle.checked;
      applyPreferences();
      persist();
    });
    els.furiganaToggle.addEventListener("change", () => {
      state.showFurigana = els.furiganaToggle.checked;
      applyPreferences();
      persist();
    });
    els.sourceToggle.addEventListener("change", () => {
      state.showSource = els.sourceToggle.checked;
      applyPreferences();
      persist();
    });

    els.fontUp.addEventListener("click", () => {
      state.scale = Math.min(1.35, state.scale + 0.05);
      applyPreferences();
      persist();
    });
    els.fontDown.addEventListener("click", () => {
      state.scale = Math.max(0.85, state.scale - 0.05);
      applyPreferences();
      persist();
    });

    els.menuButton.addEventListener("click", () => {
      dismissGuide();
      if (isMobile()) {
        if (document.body.classList.contains("sidebar-open")) closeSidebar();
        else openSidebar();
        return;
      }
      state.sidebarHidden = !state.sidebarHidden;
      applyPreferences();
      persist();
    });
    els.scrim.addEventListener("click", closeSidebar);

    const viewport = window.matchMedia("(max-width: 720px)");
    const handleViewportChange = () => {
      closeSidebar();
      updateMenuButton();
    };
    if (viewport.addEventListener) viewport.addEventListener("change", handleViewportChange);
    else viewport.addListener(handleViewportChange);

    let searchTimer;
    els.search.addEventListener("input", () => {
      state.query = els.search.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => showSearchResults(state.query), 120);
    });

    els.wanakanaInput.addEventListener("input", updateConverter);
    els.wanakanaInput.addEventListener("keydown", (event) => {
      if (event.key === "F6") {
        event.preventDefault();
        setKanaMode("hiragana");
      } else if (event.key === "F7") {
        event.preventDefault();
        setKanaMode("katakana");
      }
    });

    els.kanaModes.forEach((button) => {
      button.addEventListener("click", () => {
        setKanaMode(button.dataset.kanaMode);
        els.wanakanaInput.focus();
      });
    });

    document.addEventListener("keydown", (event) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      const typing = tag === "input" || tag === "textarea";

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        els.search.focus();
        els.search.select();
        return;
      }
      if (typing) return;

      if (event.key === "ArrowLeft") {
        const chapter = chapterById(state.id);
        const index = book.chapters.findIndex((item) => item.id === chapter.id);
        if (index > 0) renderChapter(book.chapters[index - 1].id);
      }
      if (event.key === "ArrowRight") {
        const chapter = chapterById(state.id);
        const index = book.chapters.findIndex((item) => item.id === chapter.id);
        if (index < book.chapters.length - 1) renderChapter(book.chapters[index + 1].id);
      }
    });
  }

  const guideEl = document.getElementById("firstVisitGuide");
  const guideClose = document.getElementById("firstVisitClose");
  const GUIDE_KEY = "tekisuto.guideSeen";

  function dismissGuide() {
    if (guideEl) guideEl.hidden = true;
    els.menuButton.classList.remove("is-hinting");
    try {
      localStorage.setItem(GUIDE_KEY, "1");
    } catch {
      /* localStorage diblokir */
    }
  }

  function maybeShowGuide() {
    let seen = false;
    try {
      seen = localStorage.getItem(GUIDE_KEY) === "1";
    } catch {
      seen = true;
    }
    if (seen || !guideEl) return;
    guideEl.hidden = false;
    els.menuButton.classList.add("is-hinting");
  }

  function boot() {
    if (!book || !Array.isArray(book.chapters)) {
      els.chapter.innerHTML = `<p class="block block-paragraph">Data buku belum termuat. Jalankan <code>python3 scripts/build_book.py</code> lalu <code>python3 scripts/export_js.py</code>.</p>`;
      return;
    }

    applyPreferences();
    updateKanaModeUI();
    renderSidebar();

    const hashMatch = window.location.hash.match(/bab-(\d+)/);
    const initial = hashMatch ? Number(hashMatch[1]) : 1;
    renderChapter(chapterById(initial) ? initial : 1, { scroll: false });

    bindEvents();
    updateConverter();
    maybeShowGuide();
  }

  boot();
})();