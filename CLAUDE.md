# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

A one-page digital wedding invitation for Nunu & Aldi (19 December 2026, Palopo), themed
around a Bugis *pinisi* voyage ("Satu Pelayaran"), built section by section. Section 0
(Cover) is done; the `#s1` block below it is a temporary placeholder until Section 1 exists.

The full, authoritative spec lives in
[prompt-undangan-pinisi.md](prompt-undangan-pinisi.md).
**Read it before writing any code or creating any asset** — it defines the data (CONFIG),
the design system, the asset pipeline, every section (0–9), and the performance budget.
It is written in Indonesian; all user-facing copy in the invitation is Indonesian too.

Build the site incrementally, one section at a time, in the order laid out in the spec
(BAGIAN 2). Start with the image-optimization script + base structure + Cover (Section 0).

## Intended structure (to create)

```
index.html, style.css, script.js   — vanilla, no framework/libraries
tools/optimize.mjs                  — image optimizer (sharp via npm), or optimize.py (Pillow)
assets/source/                      — original large PNGs (DO NOT deploy, DO NOT use directly on the web)
assets/img/                         — optimized WebP output
assets/svg/gen/                     — SVGs you generate
assets/audio/backsound.mp3          — optional
assets/og-image.jpg                 — 1200×630 WhatsApp preview
```

## Build / tooling

There is no build step yet — this is static HTML/CSS/JS served as files. The only tooling
is the image optimizer you must create as the first task:

- `tools/optimize.mjs` using the `sharp` npm package, run with `npm run optimize`.
- `tools/slice.mjs` cuts single elements out of multi-element asset sheets. `npm run slice`
  re-creates the picked cut-outs in `assets/source/cut/` (gitignored); `npm run assets` runs
  slice then optimize. To pick a different element, run
  `node tools/slice.mjs <sheet.png> --merge N --preview <dir>`, read the numbered contact sheet,
  then update the `--pick` list in the `slice` script and the matching job in `optimize.mjs`.
- For each source PNG: trim transparent margins → resize to target → save WebP (quality 78–82,
  alpha preserved) to `assets/img/` → print the resulting file size.
- The exact source→output→target table is in the spec. Re-run it whenever a new source asset
  is dropped into `assets/source/`, then update only the path in `CONFIG.assets`.

## Non-obvious rules (easy to get wrong)

- **One CONFIG object** at the top of `script.js` holds all data AND all asset paths
  (`CONFIG.assets`). All other code reads paths only from `CONFIG.assets`, so swapping an
  asset is a one-line change. Never hardcode asset paths elsewhere.
- **Only Section 1 may have continuous/looping animation**, driven by a single
  `requestAnimationFrame` loop that stops when Section 1 scrolls out of view and resumes when
  it returns. Every other section is static except a one-time fade+translateY reveal via
  `IntersectionObserver`. Animate `transform`/`opacity` only. Honor `prefers-reduced-motion`.
  **Exception (owner's decision): the Cover** has CSS-only swaying flora, a bobbing pinisi and
  drifting sabbe bands; `#cover.is-paused` (toggled by an IntersectionObserver) pauses them.
  Pressing "Buka Undangan" plays a ~4.8 s cinematic: `#cover.is-opening` (text, ticket and flora
  exit, camera push-in with tilt, the pinisi sails out left) and `#app.is-opening` (letterbox
  bars + vignette in `.cin-frame`), then `#app.is-arriving` dims to dark and reveals
  `.cin-next` — a copy of Section 1's opening view that brightens out of the dark while
  settling from a zoom. The Cover is hidden behind the dark, and the stage is released over
  the identical real Section 1. `.cin-next` and `#s1` share `.s1-bg` /
  `.s1-sky`, so keep them visually identical. `ARRIVE_MS`/`SWAP_MS`/`END_MS` in `script.js`
  must match the CSS timings. The navy curtain (`#cinFade`) is only the fallback for
  reduced-motion or a Section 1 backdrop that has not loaded. Gyro permission and music are
  triggered synchronously in the click (iOS rejects them after an await or delay).
- Section 1 backdrop is the owner's `latar1.png` (dock scene) graded toward dawn by the
  optimizer's `tone` option (`s1-bg.webp`), loaded after the window `load` event via
  `data-defer`, so it is outside the initial-load budget.
- Section 1 parallax: latar1 is one flattened painting, so instead of the spec's separate
  ship/wave layers, "life" is layered on top (CSS clouds, inline-SVG flapping gulls, sea
  glints) plus the salam/ayat card. Every `#s1 [data-depth]` layer is moved by ONE rAF loop
  (`startS1`) from gyro (pointer fallback) + a slow auto-sway; it runs only after the opening
  transition (`S1.live`, `#s1.is-in`) and only while Section 1 is visible. Texts come from
  `CONFIG.s1`; the Basmalah font is an Amiri subset whose `text=` parameter in `index.html`
  must be regenerated if the Basmalah string changes.
- **The Cover deliberately diverges from the spec**: no gate (arch assets are kept in
  `CONFIG.assets` for Section 9), a navy duotone backdrop (`cover-bg-navy.webp`, made by the
  `duotone` option in `tools/optimize.mjs`), a gold NA logo with a pulsing halo, `motif-border`
  rotated into vertical sabbe ribbons, and a frame of the owner's own art around the names.
- **Owner-supplied art replaces the Claude-made flora.** Palms, blue-gold bouquets, blue sprigs
  and green leaves are cut from sheets in `assets/source/` with `tools/slice.mjs`
  (masked exports land in `assets/source/cut/`, then `optimize.mjs` jobs with `cleanAlpha`
  turn them into `palm-*`, `bloom-*`, `sprig-*`, `leaf-*` WebPs). Reuse those in later sections
  where the spec says `flora-corner.svg`. The sheets have noisy alpha; never use sharp's
  `trim()` on cut art (it guesses the background from the top-left pixel).
- The spec's "Simpan untuk Story" (Canvas share image) and the ticket kicker line were removed
  at the owner's request; the Cover button reads "Buka Undangan". The Canvas implementation
  lives in git history (commit 3a72530) if it is ever wanted back.
- **Guest name** comes from the URL `?to=Nama+Tamu`, decoded and inserted via `textContent`
  (never `innerHTML`) to prevent XSS. Default: "Tamu Undangan".
- **No libraries on the page at all** — no framework, no animation lib, no jQuery. Skies,
  gradients, sun, stars, light cones, and wood texture are CSS, not images.
- **Generated SVGs** (`assets/svg/gen/`): flat vector style matching the supplied illustrations,
  2–3 tones per object, no thick black outlines, no embedded raster. Each < 15 KB
  (flora-corner ≤ 25 KB). Before generating an asset listed as "Claude-made", check
  `assets/source/` first — if an original already exists, use it.
- **Cultural accuracy**: the pinisi is a Bugis ship (2 masts, 7 sails, curved wooden hull,
  high stern — see `kapal-kiri.png`), not a European galleon. Do not generate human faces for
  missing story/gallery photos; show those sections without photos / with an "menyusul" card.
- **Performance budget**: initial load < 500 KB, total excluding photos < 1.5 MB, Lighthouse
  Mobile Performance ≥ 90. Preload only Cover assets + the two primary fonts. Below the Cover,
  every `<img>` needs `loading="lazy"`, `decoding="async"`, and explicit width/height.
- **Mobile-first**, design width 360–430px; on desktop center content at max-width 480px with
  navy letterbox sides. Must have no horizontal scroll at 360/390/430px. Tap targets ≥ 44×44px.

## Design system

Defined as CSS variables in the spec (navy/gold/cream palette + flora accent palette). Fonts
(Google Fonts, `display=swap`, only used weights): Pinyon Script (names), Cinzel (caps
titles/labels), Cormorant Garamond (body/full names), Noto Sans Buginese (small Lontara
ornament text only).

## Still needed from the couple (optional/incomplete data)

Mappacci schedule (or omit), Google Maps link, bank/gift details, per-island story text,
WhatsApp number for greetings, gallery/story photos, background music. The invitation must
render fully even when these are absent.
