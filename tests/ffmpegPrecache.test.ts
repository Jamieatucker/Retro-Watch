import { describe, expect, it, vi } from 'vitest';
import { FFMPEG_CORE_URLS } from '../src/services/ffmpegCore';
import {
  PRECACHE_MESSAGE_TYPE,
  buildPrecacheMessage,
  isCacheableFfmpegResponse,
  isPrecacheMessage,
  requestFfmpegCorePrecache,
  urlsFromPrecacheMessage,
} from '../src/services/ffmpegPrecache';

describe('buildPrecacheMessage', () => {
  it('uses the shared ffmpeg core URLs by default', () => {
    const message = buildPrecacheMessage();
    expect(message.type).toBe(PRECACHE_MESSAGE_TYPE);
    expect(message.urls).toEqual([...FFMPEG_CORE_URLS]);
    expect(message.urls.every((url) => url.startsWith('https://'))).toBe(true);
    expect(message.urls.every((url) => url.includes('/dist/esm/'))).toBe(true);
  });

  it('accepts custom url lists', () => {
    const message = buildPrecacheMessage(['https://example.test/a.js']);
    expect(message.urls).toEqual(['https://example.test/a.js']);
  });
});

describe('isPrecacheMessage / urlsFromPrecacheMessage', () => {
  it('accepts well-formed messages', () => {
    const message = buildPrecacheMessage();
    expect(isPrecacheMessage(message)).toBe(true);
    expect(urlsFromPrecacheMessage(message)).toEqual(message.urls);
  });

  it('rejects malformed payloads', () => {
    expect(isPrecacheMessage(null)).toBe(false);
    expect(isPrecacheMessage({ type: PRECACHE_MESSAGE_TYPE, urls: [1] })).toBe(
      false,
    );
    expect(urlsFromPrecacheMessage({ type: 'nope', urls: [] })).toEqual([]);
  });
});

describe('isCacheableFfmpegResponse', () => {
  it('allows basic and cors 200 responses', () => {
    expect(isCacheableFfmpegResponse(200, 'basic')).toBe(true);
    expect(isCacheableFfmpegResponse(200, 'cors')).toBe(true);
  });

  it('rejects opaque, error, and non-200 responses', () => {
    expect(isCacheableFfmpegResponse(200, 'opaque')).toBe(false);
    expect(isCacheableFfmpegResponse(404, 'cors')).toBe(false);
    expect(isCacheableFfmpegResponse(500, 'basic')).toBe(false);
  });
});

describe('requestFfmpegCorePrecache', () => {
  it('returns false when no service worker controller exists', async () => {
    const sent = await requestFfmpegCorePrecache(FFMPEG_CORE_URLS, {
      controller: null,
    });
    expect(sent).toBe(false);
  });

  it('posts a precache message to the active controller', async () => {
    const postMessage = vi.fn();
    const sent = await requestFfmpegCorePrecache(FFMPEG_CORE_URLS, {
      controller: { postMessage },
    });
    expect(sent).toBe(true);
    expect(postMessage).toHaveBeenCalledWith(buildPrecacheMessage());
  });
});
