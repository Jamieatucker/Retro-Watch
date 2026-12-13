import { describe, expect, it, vi } from 'vitest';
import {
  MAX_DURATION_SECONDS,
  MAX_INPUT_BYTES,
  evaluateVideoInput,
  formatBytes,
  validateDuration,
  validateFileSize,
} from '../src/services/inputGuards';

describe('formatBytes', () => {
  it('formats MB for large values', () => {
    expect(formatBytes(200 * 1024 * 1024)).toContain('MB');
  });
});

describe('validateFileSize', () => {
  it('accepts files at or under the cap', () => {
    expect(validateFileSize(MAX_INPUT_BYTES)).toBeNull();
    expect(validateFileSize(1)).toBeNull();
  });

  it('rejects files over the cap', () => {
    const violation = validateFileSize(MAX_INPUT_BYTES + 1);
    expect(violation?.code).toBe('file_too_large');
    expect(violation?.message).toMatch(/under/i);
  });

  it('rejects non-finite sizes', () => {
    expect(validateFileSize(Number.NaN)?.code).toBe('file_too_large');
  });
});

describe('validateDuration', () => {
  it('allows unknown duration', () => {
    expect(validateDuration(null)).toBeNull();
    expect(validateDuration(undefined)).toBeNull();
  });

  it('accepts durations within the cap', () => {
    expect(validateDuration(MAX_DURATION_SECONDS)).toBeNull();
    expect(validateDuration(60)).toBeNull();
  });

  it('rejects durations over the cap', () => {
    const violation = validateDuration(MAX_DURATION_SECONDS + 1);
    expect(violation?.code).toBe('duration_too_long');
    expect(violation?.message).toMatch(/minutes/i);
  });
});

describe('evaluateVideoInput', () => {
  it('fails fast on oversized files without probing duration', async () => {
    const probe = vi.fn(async () => 10);
    const file = { size: MAX_INPUT_BYTES + 10, name: 'big.mp4' } as File;
    const violation = await evaluateVideoInput(file, { probeDuration: probe });
    expect(violation?.code).toBe('file_too_large');
    expect(probe).not.toHaveBeenCalled();
  });

  it('rejects long durations from the probe', async () => {
    const file = { size: 1024, name: 'long.mp4' } as File;
    const violation = await evaluateVideoInput(file, {
      probeDuration: async () => MAX_DURATION_SECONDS + 30,
    });
    expect(violation?.code).toBe('duration_too_long');
  });

  it('accepts a valid size and short duration', async () => {
    const file = { size: 1024, name: 'ok.mp4' } as File;
    const violation = await evaluateVideoInput(file, {
      probeDuration: async () => 120,
    });
    expect(violation).toBeNull();
  });
});
