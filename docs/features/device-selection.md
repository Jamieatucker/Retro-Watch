# Feature: Device Selection

**Created:** 2026-03-12

## What it does
Presents PSP and Nintendo 3DS as mutually exclusive choices. Selecting a device chooses the encode preset used for conversion and download naming.

## How it was implemented
Presets are defined in `src/services/devicePresets.ts`. `DeviceCard` renders each option as a labeled radio for keyboard and screen-reader support. `ConverterWizard` stores the selected `RetroDevice` enum value.

## How to edit
- Add a device: extend `RetroDevice`, add a preset with `buildArgs`, then it appears via `listPresets()`.
- Tweak card layout/copy in `src/components/molecules/DeviceCard.tsx`.
