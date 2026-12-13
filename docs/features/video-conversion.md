# Feature: Video Conversion

**Created:** 2026-03-12

## What it does
Runs client-side ffmpeg.wasm to remux/encode the uploaded file for the selected handheld, reports progress, and produces a downloadable Blob.

## How it was implemented
`ffmpegConverter.ts` lazily loads the single-thread `@ffmpeg/core` build from a CDN via blob URLs, writes the input into the virtual FS, executes preset args, and reads the output. Progress events update a WCAG progressbar. Errors keep the original file selectable for retry.

## How to edit
- Change encode flags in `devicePresets.ts` (keep `docs/references.md` in sync).
- Adjust load/CDN strategy in `ffmpegConverter.ts`.
- Progress UI: `ProgressBar` + `ConverterWizard`.
