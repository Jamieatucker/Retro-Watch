# Feature: PWA Offline Shell

**Created:** 2026-03-12

## What it does
Makes Retro Watch installable and caches the app shell so the UI can load offline after the first visit. Conversion still needs ffmpeg core assets available (network or browser cache).

## How it was implemented
`public/manifest.json` defines name, theme, and icons with relative `./` paths. `public/sw.js` precaches the shell and uses cache-then-network for same-origin GETs. `src/main.tsx` registers `./sw.js` on load. Vite `base: './'` keeps GitHub Pages subfolder hosting working.

## How to edit
- Bump `CACHE_NAME` in `sw.js` after shell changes.
- Update icons in `public/` and manifest entries together.
- Install copy for end users lives only in `README.md`.
