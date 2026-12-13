import { describe, expect, it } from 'vitest';
import { formatCaughtError } from '../src/services/errorMessage';

describe('formatCaughtError', () => {
  it('returns trimmed string rejections from ffmpeg.wasm', () => {
    expect(formatCaughtError('Error: failed to import ffmpeg-core.js')).toBe(
      'Error: failed to import ffmpeg-core.js',
    );
  });

  it('returns Error.message when present', () => {
    expect(formatCaughtError(new Error('Encoder exited with code 1'))).toBe(
      'Encoder exited with code 1',
    );
  });

  it('reads message from plain objects', () => {
    expect(formatCaughtError({ message: 'boom' })).toBe('boom');
  });

  it('falls back for empty or unknown values', () => {
    expect(formatCaughtError(null)).toMatch(/Conversion failed/);
    expect(formatCaughtError('   ')).toMatch(/Conversion failed/);
  });
});
