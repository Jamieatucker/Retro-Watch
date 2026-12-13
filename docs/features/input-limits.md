# Feature: Input Size & Duration Limits (S1)

**Created:** 2026-03-13

## What it does
Blocks videos over **200 MB** or about **30 minutes** before encoding starts, reducing out-of-memory failures on phones.

## How it was implemented
Pure validators in `src/services/inputGuards.ts` check size immediately and duration after a metadata probe. `ConverterWizard` rejects bad files on select; `convertVideo` re-checks as a safety net.

## How to edit
Change `MAX_INPUT_BYTES` / `MAX_DURATION_SECONDS` in `inputGuards.ts` and update `tests/inputGuards.test.ts`.
