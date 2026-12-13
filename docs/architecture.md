# Architecture — Retro Watch

## Overview
Retro Watch is a static SPA (Vite + React) that performs video remux/encode in the browser with `@ffmpeg/ffmpeg`. There is no application server. A service worker caches the app shell for offline UI; conversion still needs the ffmpeg core assets when first loaded.

## Component diagram

```mermaid
flowchart TD
  User[User] --> Wizard[ConverterWizard]
  Wizard --> Upload[FileDropZone]
  Wizard --> Devices[DeviceCard_group]
  Wizard --> Progress[ProgressBar]
  Wizard --> Actions[PrimaryButton]
  Upload --> State[App_conversion_state]
  Devices --> State
  State --> Naming[fileNaming]
  State --> Converter[ffmpegConverter]
  Converter --> Presets[devicePresets]
  Converter --> WASM[ffmpeg_wasm_core]
  WASM --> Blob[Output_Blob]
  Blob --> Download[Browser_download]
  Manifest[manifest.json] --> Install[PWA_install]
  SW[sw.js] --> Cache[Cache_app_shell]
```

## Solution workflow

```mermaid
sequenceDiagram
  participant U as User
  participant UI as ConverterWizard
  participant S as ffmpegConverter
  participant F as ffmpeg_wasm

  U->>UI: Select video file
  U->>UI: Choose PSP or 3DS
  U->>UI: Start convert
  UI->>S: convertVideo(file, device, onProgress)
  S->>F: write input + exec preset args
  F-->>S: progress events
  S-->>UI: progress percent
  F-->>S: output bytes
  S-->>UI: Blob + suggested filename
  U->>UI: Download
```

## Layers (Atomic Design)
- **Atoms:** `Button`, `ProgressBar`, `StatusText`, CRT logo mark
- **Molecules:** `FileDropZone`, `DeviceCard`
- **Organisms:** `AppHeader`, `ConverterWizard`
- **Page:** `App` mounts the single conversion flow

## Key modules
| Module | Responsibility |
|--------|----------------|
| `src/services/devicePresets.ts` | Typed encode settings & ffmpeg args |
| `src/services/ffmpegConverter.ts` | Load wasm, run encode, abort, progress |
| `src/services/fileNaming.ts` | `{stem}_{device}.{ext}` |
| `public/sw.js` | Cache static assets with relative URLs |
| `public/manifest.json` | Install metadata & icons |

## Current workflow status
v1 wizard end-to-end with PSP/3DS presets, plus S1 input caps, S2 ffmpeg core SW precache, and S3 `wizardReducer` step machine. Unit tests cover naming, presets, guards, precache protocol, and reducer transitions.

## Failure & fallbacks
- WASM load failure → actionable error; retry control
- Encode error → keep source file; show message; allow reselect
- Unsupported input → early reject before encode
- Offline: UI shell may load from SW; encode requires prior core cache
