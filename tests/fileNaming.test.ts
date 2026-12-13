import { describe, expect, it } from 'vitest';
import {
  buildOutputFileName,
  sanitizeStem,
  stripExtension,
} from '../src/services/fileNaming';
import { RetroDevice } from '../src/types';

describe('stripExtension', () => {
  it('removes the final extension', () => {
    expect(stripExtension('madden.mp4')).toBe('madden');
  });

  it('keeps names without extensions', () => {
    expect(stripExtension('clip')).toBe('clip');
  });

  it('handles dotted stems', () => {
    expect(stripExtension('my.video.final.mov')).toBe('my.video.final');
  });
});

describe('sanitizeStem', () => {
  it('replaces unsafe characters', () => {
    expect(sanitizeStem('My Video!!')).toBe('My_Video');
  });

  it('falls back when empty after sanitize', () => {
    expect(sanitizeStem('!!!')).toBe('video');
  });
});

describe('buildOutputFileName', () => {
  it('adds psp suffix and mp4 extension', () => {
    expect(buildOutputFileName('madden.mp4', RetroDevice.PSP, 'mp4')).toBe(
      'madden_psp.mp4',
    );
  });

  it('adds 3ds suffix and avi extension', () => {
    expect(buildOutputFileName('madden.mov', RetroDevice.N3DS, 'avi')).toBe(
      'madden_3ds.avi',
    );
  });

  it('handles missing extension on the source name', () => {
    expect(buildOutputFileName('clip', RetroDevice.PSP, '.mp4')).toBe(
      'clip_psp.mp4',
    );
  });
});
