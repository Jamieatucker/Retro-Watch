# Feature: FFmpeg Core Precache (S2)

**Created:** 2026-03-13

## What it does
After the encoder core loads successfully once, the app asks the service worker to cache the CDN `ffmpeg-core.js` / `.wasm` URLs so later visits can reuse them offline or faster.

## How it was implemented
`ffmpegPrecache.ts` builds a typed `RETRO_WATCH_PRECACHE_FFMPEG` message. `ffmpegConverter` calls `requestFfmpegCorePrecache()` after `ffmpeg.load`. `public/sw.js` handles the message with `cache.add` and also caches successful `cors` GETs.

## How to edit
Update core URLs in `src/services/ffmpegCore.ts` (keep SW message type in sync with `ffmpegPrecache.ts`). Tests live in `tests/ffmpegPrecache.test.ts`.
