import { describe, expect, it } from 'vitest';
import { getPreset, listPresets } from '../src/services/devicePresets';
import { RetroDevice } from '../src/types';

describe('devicePresets', () => {
  it('lists PSP and 3DS presets', () => {
    const ids = listPresets().map((p) => p.id);
    expect(ids).toContain(RetroDevice.PSP);
    expect(ids).toContain(RetroDevice.N3DS);
  });

  it('builds PSP ffmpeg args with baseline H.264 and 480x272 scale', () => {
    const args = getPreset(RetroDevice.PSP).buildArgs('in.mp4', 'out.mp4');
    expect(args).toContain('libx264');
    expect(args).toContain('baseline');
    expect(args.some((a) => a.includes('480:272'))).toBe(true);
    expect(args.at(-1)).toBe('out.mp4');
  });

  it('builds 3DS ffmpeg args with mjpeg and ima adpcm', () => {
    const args = getPreset(RetroDevice.N3DS).buildArgs('in.mp4', 'out.avi');
    expect(args).toContain('mjpeg');
    expect(args).toContain('adpcm_ima_wav');
    expect(args.some((a) => a.includes('480:240'))).toBe(true);
    expect(args).toContain('20');
  });

  it('uses expected download extensions', () => {
    expect(getPreset(RetroDevice.PSP).extension).toBe('mp4');
    expect(getPreset(RetroDevice.N3DS).extension).toBe('avi');
  });
});
