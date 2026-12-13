# Diagram: Conversion pipeline

```mermaid
flowchart LR
  File[Source_File] --> Naming[fileNaming]
  File --> FF[ffmpegConverter]
  Device[RetroDevice] --> Presets[devicePresets]
  Presets --> FF
  FF --> WASM[ffmpeg_wasm]
  WASM --> Blob[Output_Blob]
  Naming --> Blob
  Blob --> Save[Browser_Download]
```
