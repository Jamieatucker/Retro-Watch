# Feature: Download Naming

**Created:** 2026-03-12

## What it does
Names converted files with the handheld suffix, e.g. `madden_psp.mp4` or `madden_3ds.avi`, then triggers a browser download.

## How it was implemented
Pure helpers in `fileNaming.ts` strip the source extension, sanitize the stem, and append `_{device}.{ext}`. `triggerDownload` creates an object URL and temporary anchor click. Unit tests in `tests/fileNaming.test.ts` cover edge cases.

## How to edit
- Change sanitization rules in `sanitizeStem`.
- Suffix/extension come from the device preset; keep naming tests updated.
