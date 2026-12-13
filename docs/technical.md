# Technical Spec — Retro Watch

## Stack
- **Runtime UI:** React 18, TypeScript (strict, no `any`), Vite 6
- **Styling:** Tailwind CSS 3 with HSL design tokens (CRT phosphor theme)
- **Conversion:** `@ffmpeg/ffmpeg` + `@ffmpeg/util` with single-thread `@ffmpeg/core` **`dist/esm`** URLs (required for Vite; UMD fails worker import)
- **Tests:** Vitest (`tests/`)
- **Optional CLI:** Python scripts in `utils/` calling system `ffmpeg` with the same presets
- **Hosting target:** GitHub Pages via Actions (`GITHUB_PAGES=true` → `base: '/Retro-Watch/'`); local/dev uses `base: './'`

## Setup
```bash
npm install
npm run dev      # local
npm test         # unit tests
npm run build    # dist/ for Pages
```

## Design decisions
1. **Vite SPA over Next.js** — simpler relative-path PWA + static Pages deploy.
2. **Single-thread ffmpeg.wasm** — avoids SharedArrayBuffer / COOP-COEP requirements on Pages.
3. **Presets as data** — device profiles live in one typed module for UI + tests + Python mirrors.
4. **Atomic components** — Master Prompt Brad Frost hierarchy for maintainability.
5. **Semantic CSS tokens** — Lovable-style design system; CRT aesthetic (not purple/cream AI defaults).

## Device presets
### PSP
- Container: MP4
- Video: H.264 baseline, 480×272 (letterbox/pad), ≤ ~29.97 fps
- Audio: AAC
- Output name: `{stem}_psp.mp4`

### Nintendo 3DS (2D v1)
- Container: AVI
- Video: MJPEG 480×240 ~20 fps
- Audio: IMA ADPCM
- Output name: `{stem}_3ds.avi`
- Note: Camera app may prefer `LLL_NNNN.AVI` filenames on SD card; UI documents rename tip.

## Patterns
- Pure functions for naming, arg building, and input limits (unit-tested)
- Imperative ffmpeg service with progress callbacks + SW precache notify
- Wizard reducer steps: `upload → device → ready → converting → done | error`
- Input caps: `MAX_INPUT_BYTES` 200 MiB, `MAX_DURATION_SECONDS` 1800

## Constraints
- Large files encode slowly in-browser
- Browser memory limits apply
- Stereoscopic dual-stream 3DS deferred
- Paths in HTML/manifest/SW must stay relative (`./`)

## Quality gates
- Strict TypeScript
- WCAG 2.0: landmarks, labels, focus rings, live regions, contrast
- Hover polish gated for fine pointers where needed
