---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief — JFT Basic redesign (index.html primary)

Scope: replacement visual world site-wide. Mode: Operate (mobile-first self-study tasks).
Every screen page restyled individually (inline palettes, brand colors, type stacks);
shared systems in data/app-shell.css, data/washi-theme.css, buku/styles.css.
Untouched: all copy, layout, JS behavior, TTS, login/progress sync, print-*.html and
cetak-tekisuto.html A4 output, admin.html/admin-site/save endpoints, live-edit panel.

Audience: Indonesian Tokutei Ginou candidates studying alone on phones, often while working.
Job: resume study in seconds; kana/kotoba/quiz/print in one free place.
Proof: official-exam identity (JFT-Basic), real content already in pages.
Constraints: GitHub Pages + Worker, no paid services, Indonesian copy, Japanese text clear on small screens.

## Direction contract

- THESIS: An official exam document you can drill from — refuses the generic gamified ed-tech app and the incumbent warm-washi/navy-purple split.
- OWN-WORLD: White paper ground, dark navy #00254A mastheads and ink, JPF blue #014A7C/#1D55A2 as the only accent family, grey #F2F4F5 surfaces, hairline rules, flat cards, solid navy/blue buttons, status chips; Geist + Noto Sans JP; dark mode is deep navy, never purple-black.
- STORY: Learner opens phone, sees the navy masthead and greeting like an exam slip header, taps the next section row, drills kana/kotoba with voice, checks status stamps and progress, prints A4 when needed.
- FIRST VIEWPORT: Mobile 480px: navy masthead (JFT Basic + avatar), white hero with large navy greeting, JFT-Basic title in blue, hairline card rows below with icon tiles and arrows; desktop keeps masthead full width, no 480px column.
- FORM: seed:82190c87832cac34 (assigned index 7, Kartu Ujian); user chose the pick card "Official JPF document" over assigned. Challenger verdicts: monochrome-product-marketing competitive (kept: one-accent restraint), ticket-wallet competitive (kept: status-stamp chips), ikeda-datamatics declined (kept: tabular-numeral density), orienteering-map declined (kept: numbered checkpoint controls), streaming-wall declined (kept: focus-dim on drill card), zoo-guide-map declined (kept: one focus per screen).
- FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
