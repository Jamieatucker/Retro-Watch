# Product Requirements — Retro Watch

## Why this exists
Retro Watch is a local Progressive Web App that converts modern video files into formats playable on classic handhelds (PlayStation Portable and Nintendo 3DS). Users should not need desktop encoding software or cloud uploads—conversion runs on-device in the browser.

## Problem
Handheld video specs are strict (resolution, codecs, containers). Casual users struggle with ffmpeg flags and desktop converters. Mobile users especially need a simple upload → pick device → download flow.

## Goals
1. Convert a user-selected video for PSP or 3DS entirely client-side.
2. Ship as an installable PWA optimized for phone and desktop, hostable on GitHub Pages (relative `./` paths).
3. Meet WCAG 2.0 for operable, understandable, perceivable UI.
4. Name downloads with a device suffix (e.g. `madden_psp.mp4`, `madden_3ds.avi`).

## Functional requirements
- Large, easy-to-find upload control (file picker; drag-drop on desktop).
- Device selection: PSP and Nintendo 3DS (2D Camera-compatible AVI in v1).
- Client-side encode via ffmpeg.wasm with progress feedback.
- Download converted file with `{basename}_{psp|3ds}.{ext}`.
- PWA: `manifest.json`, `sw.js` offline app-shell cache, icons 192/512.
- Logo: handheld console with CRT TV filter on the screen.

## Non-functional requirements
- Stack: React, TypeScript, Tailwind CSS; optional Python CLI mirrors in `utils/`.
- Accessibility: WCAG 2.0 (semantics, contrast ≥ 4.5:1, keyboard, ARIA live regions).
- Testing: unit tests under `tests/` for conversion helpers.
- Documentation: Memory Files, feature overviews ≤ 500 words, Mermaid diagrams, reference URLs.
- Scope governance: no backend, auth, or stereoscopic 3DS dual-stream in v1 (parked).

## Success criteria
- User completes upload → device → convert → download on mobile and desktop.
- App installs as PWA; relative paths work under a GitHub Pages subfolder.
- Presets match documented PSP/3DS constraints (see `docs/references.md`).

## Out of scope (Phase 2)
- Stereoscopic dual-stream 3DS AVI
- Additional devices (Vita, DS, etc.)
- Server-side or cloud encoding
