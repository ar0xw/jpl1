---
name: JFT Basic
description: Official-exam-document learning app for Indonesian JFT-Basic candidates — white paper, dark navy, one JPF blue.
colors:
  ink-navy: "#00254A"
  jpf-blue: "#014A7C"
  link-blue: "#1D55A2"
  paper: "#FFFFFF"
  mist: "#F2F4F5"
  soft-blue: "#EAF1F8"
  hairline: "#D6DEE8"
  slate-muted: "#4A5B6E"
  clear-green: "#008B44"
  danger-red: "#B42318"
  dark-paper: "#00182F"
  dark-navy: "#00254A"
  dark-surface-alt: "#06335E"
  dark-ink: "#EDF3FA"
  dark-muted: "#9DB4CC"
  dark-border: "#2E4F73"
  dark-action: "#2B6CAE"
typography:
  display:
    fontFamily: "Geist, 'Noto Sans JP', system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist, 'Noto Sans JP', system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, 'Noto Sans JP', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist, 'Noto Sans JP', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  mono:
    fontFamily: "'Geist Mono', ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.5
  jp:
    fontFamily: "'Noto Sans JP', Geist, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.6
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
spacing:
  gutter: "18px"
  card-pad: "15px 14px"
  section-gap: "26px"
components:
  button-primary:
    backgroundColor: "{colors.jpf-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.md}"
    padding: "{spacing.card-pad}"
  chip-active:
    backgroundColor: "{colors.jpf-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
  masthead:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.paper}"
    padding: "20px 18px 16px"
  nav-item-active:
    backgroundColor: "{colors.soft-blue}"
    textColor: "{colors.jpf-blue}"
    rounded: "{rounded.sm}"
    padding: "6px 8px"
---

# Design System: JFT Basic

## Overview

**Creative North Star: "The Exam Slip"**

JFT Basic looks like an official exam document you can drill from: white paper, a dark navy masthead, JPF blue rules and actions, and hairline-ruled sections. It is the visual cousin of the Japan Foundation's JFT-Basic portal — institutional, calm, and exact — rebuilt as a phone-first study tool for Indonesian workers preparing for the Tokutei Ginou exam.

The world refuses two defaults: the gamified ed-tech app (mascots, gradients, streak flames) and the warm craft-paper notebook (cream grounds, offset shadows, hand-drawn furniture). Every screen is paper, ink, and one blue family; Japanese text is set large in Noto Sans JP and carries the identity.

**Key Characteristics:**
- White or deep-navy paper only; no decorative gradients, orbs, or watermark textures.
- Dark navy (#00254A) owns mastheads, ink, and primary structure; JPF blue (#014A7C / #1D55A2) is the single accent family.
- Flat cards with 1px hairline borders; depth comes from rules and tonal surfaces, never hard offset shadows.
- Tabular numerals for counts, scores, and kana indexes — an exam slip, not a toy.

## Colors

A restrained official palette: navy ink on white paper, one blue family doing every accent job, grey reserved for secondary surfaces and text.

### Primary
- **Ink Navy** (#00254A): masthead background, headings, body ink in light mode; the paper color itself in dark mode.
- **JPF Blue** (#014A7C): primary buttons, active chips/tabs, section titles, focus rings, text selection.
- **Link Blue** (#1D55A2): links, progress fills, icon glyphs on soft-blue tiles.

### Neutral
- **Paper** (#FFFFFF): page ground and card surface in light mode.
- **Mist** (#F2F4F5): secondary surfaces, alternating rows, inactive wells.
- **Soft Blue** (#EAF1F8): icon tiles, active navigation wash, soft button grounds.
- **Hairline** (#D6DEE8): every border and rule (1px).
- **Slate Muted** (#4A5B6E): secondary text on white (≥4.5:1); on navy, use #9DB4CC.

### Semantic (state only, never decoration)
- **Clear Green** (#008B44): correct-answer glow and success state only.
- **Danger Red** (#B42318): errors and destructive actions only (admin keeps its own).

### Dark mode
Deep navy paper, not purple-black: ground #00182F, surface #00254A, surface-alt #06335E, ink #EDF3FA, muted #9DB4CC, hairline #2E4F73, action blue #2B6CAE (white text ≥4.5:1), accent text #8FBBE8. Soft category tints collapse to #0A3558 with #CFE3F7 text.

### Named Rules
**The One Blue Rule.** Blue carries action, selection, and wayfinding; if an element is colored for attention, it is action. Green/red appear only where they report a state result.
**The Masthead Rule.** The dark navy (#00254A) band is the identity lockup: brand, greeting context, and account. Content below it stays on paper.

## Typography

**Display / Body / Label Fonts:** Geist (Latin UI) with Noto Sans JP (Japanese glyphs) and Geist Mono (counts and indexes). Geist is the incumbent workhorse face for an Operate surface — chosen for dense, legible phone UI, not display novelty.

### Hierarchy
- **Display** (600, 26px/1.15, -0.03em): hero greeting, page h1.
- **Headline** (600, 18px/1.3, -0.02em): section headings ("Lanjut belajar").
- **Title** (600, 15–16px): card titles, tab labels.
- **Body** (400, 16px/1.6): explanations in Indonesian; Japanese runs at 500+ weight in Noto Sans JP.
- **Label** (500, 13px): secondary text, meta rows.
- **Mono** (500, Geist Mono, tabular numerals): counts ("137 kartu"), scores, card indexes ("Kartu 1 / 46").

## Layout

Mobile-first single column, max-width 480px shell on phones; at ≥900px the home shell opens to a 1120px masthead-led layout (navy band full width, content inset). Learning pages use their own max-width containers (960–1440px at ≥1280px via `data/washi-theme.css`). Gutter 18px (14px under 380px), card padding 15px 14px, sections separated by 26px with more space above headings than below. Bottom tab bar on the app shell (Home / Timeline), sticky toolbars on drill pages. Print is a separate world: A4 `@media print` rules in `data/washi-theme.css` and the `print-*.html` pages are untouched by the screen theme.

## Elevation & Depth

Flat by doctrine. Surfaces separate by 1px hairline borders (#D6DEE8 light / #2E4F73 dark) and tonal steps (white → mist → soft blue), not shadows. The only sanctioned shadows are functional: modal/menu lift (`0 14px 34px rgba(0,37,74,.10)`) and the correct-answer ring (`0 0 0 3px rgba(0,139,68,.22)`). Page-level card/button shadows in individual page styles are overridden to none by `data/washi-theme.css` (§ "Minimal polish").

**Shadow Vocabulary:** modal lift and correct-ring only; everything else is a hairline.

## Shapes

Gently rounded officialdom: buttons and chips 8px, cards 12px, app cards 16px, sheets/modals 14px. Borders are always full 1px hairlines — no one-sided accent bars as new work, no offset "sticker" shadows, no gradient fills. Japanese glyph tiles (single kana/kanji in soft-blue squares) are the recurring form marker.

## Components

**Masthead (`.app-top`)** — navy (#00254A) full-bleed band, white 600 brand, muted-blue subtitle (#9DB4CC), circular account avatar with blue ring. Present on home/timeline shell; drill pages use a white header with a 3px ink-navy top rule instead.

**Buttons (`.nb-btn`, primary inline)** — solid JPF blue (#014A7C light / #2B6CAE dark) with white text for the one primary action; secondary buttons are white with hairline border and navy text. Soft variant: #EAF1F8 ground with #00254A text. Hover lifts 1px and warms the border toward link blue; focus-visible is a 2px #014A7C (dark #8FBBE8) outline.

**Cards (`.nb-card`, `.app-card`)** — white, 1px hairline, 12–16px radius, flat. Linked cards translate up 2px on hover with a blue-mixed border. Icon tile: soft-blue square, JPF-blue glyph, trailing arrow in muted slate.

**Chips & tabs (`.deck-tab`, filter pills)** — inactive: white/mist with hairline; active: solid JPF blue, white text, and any nested small text in #CFE3F7 (never muted slate on blue). Category glyph tiles (動/名/形) sit on soft tints that collapse to one blue-grey family.

**Kana/kotoba drill surfaces** — one oversized Japanese glyph (Noto Sans JP 700, ink navy) centered on white, romaji/arti in link blue beneath, tap-to-flip. Correct state: green border + soft green ring. Voice/mic badges: solid blue with white glyph.

**Navigation** — bottom tab bar: white blur bar, hairline top; active item JPF blue on soft-blue wash. Desktop ≥900px: the same items become pills under the masthead, active pill solid JPF blue.

**Inputs & selects** — white, hairline border, navy text, blue caret (`caret-color: var(--nb-ink)`), accent-color for checkboxes/radios in link blue.

## Do's and Don'ts

### Do:
- **Do** keep the ground paper white (light) or deep navy (dark: #00182F/#00254A) and let the navy masthead carry identity.
- **Do** spend blue (#014A7C/#1D55A2) only on action, selection, links, and data fills; set numerals in Geist Mono/tabular.
- **Do** draw separation with 1px hairlines (#D6DEE8 / #2E4F73) and flat tonal steps.
- **Do** keep A4 print (`@media print`, `print-*.html`) visually untouched by screen-token changes; verify print before shipping token edits.
- **Do** keep white text on dark action blue at ≥4.5:1 (dark action is #2B6CAE, never light sky blue as a button ground).

### Don't:
- **Don't** add mascots, streaks, confetti, or gamified reward chrome — adult exam candidates, not a toy.
- **Don't** reintroduce warm cream grounds, purple-navy (#0A1330 family), gradient heroes, or kana watermark textures.
- **Don't** use hard offset shadows, one-sided accent bars, or gradient text in new components.
- **Don't** set muted slate text (#4A5B6E) on blue grounds — use white or #CFE3F7.
- **Don't** restyle admin (`admin.html`, `admin-site.html`) or the live-edit panel; they are tools, not surfaces.
