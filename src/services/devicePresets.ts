import { DevicePreset, RetroDevice } from '../types';

/**
 * Encode presets aligned with official PSP / 3DS guidance (see docs/references.md).
 * 3DS v1 is 2D Camera-compatible AVI (single MJPEG stream).
 */
export const DEVICE_PRESETS: Record<RetroDevice, DevicePreset> = {
  [RetroDevice.PSP]: {
    id: RetroDevice.PSP,
    label: 'PlayStation Portable',
    description: 'MP4 · H.264 · 480×272 · AAC — copy to the PSP VIDEO folder.',
    extension: 'mp4',
    suffix: '_psp',
    maxHint: 'Best under a few hours; very long files encode slowly in-browser.',
    buildArgs: (inputName, outputName) => [
      '-i',
      inputName,
      '-flags',
      '+bitexact',
      '-c:v',
      'libx264',
      '-profile:v',
      'baseline',
      '-level',
      '3.0',
      '-pix_fmt',
      'yuv420p',
      '-vf',
      'scale=480:272:force_original_aspect_ratio=decrease,pad=480:272:(ow-iw)/2:(oh-ih)/2',
      '-r',
      '29.97',
      '-b:v',
      '512k',
      '-maxrate',
      '768k',
      '-bufsize',
      '1024k',
      '-c:a',
      'aac',
      '-b:a',
      '96k',
      '-ar',
      '48000',
      '-ac',
      '2',
      '-movflags',
      '+faststart',
      '-y',
      outputName,
    ],
  },
  [RetroDevice.N3DS]: {
    id: RetroDevice.N3DS,
    label: 'Nintendo 3DS',
    description: 'AVI · Motion JPEG · 480×240 · IMA ADPCM — 2D Camera-friendly.',
    extension: 'avi',
    suffix: '_3ds',
    maxHint: 'Camera recordings are typically ≤ 10 minutes; rename to LLL_NNNN.AVI on the SD card if needed.',
    buildArgs: (inputName, outputName) => [
      '-i',
      inputName,
      '-vf',
      'scale=480:240:force_original_aspect_ratio=decrease,pad=480:240:(ow-iw)/2:(oh-ih)/2',
      '-r',
      '20',
      '-c:v',
      'mjpeg',
      '-q:v',
      '5',
      '-c:a',
      'adpcm_ima_wav',
      '-ac',
      '1',
      '-ar',
      '16000',
      '-y',
      outputName,
    ],
  },
};

export function getPreset(device: RetroDevice): DevicePreset {
  return DEVICE_PRESETS[device];
}

export function listPresets(): DevicePreset[] {
  return Object.values(DEVICE_PRESETS);
}
