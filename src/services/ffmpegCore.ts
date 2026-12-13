/**
 * Shared ffmpeg.wasm core CDN locations.
 * Vite requires the ESM build (`dist/esm`), not UMD — UMD fails with
 * "failed to import ffmpeg-core.js" inside the worker.
 * @see https://ffmpegwasm.netlify.app/docs/getting-started/usage/
 */

export const FFMPEG_CORE_VERSION = '0.12.6';

export const FFMPEG_CORE_BASE =
  `https://unpkg.com/@ffmpeg/core@${FFMPEG_CORE_VERSION}/dist/esm` as const;

export const FFMPEG_CORE_JS_URL = `${FFMPEG_CORE_BASE}/ffmpeg-core.js`;
export const FFMPEG_CORE_WASM_URL = `${FFMPEG_CORE_BASE}/ffmpeg-core.wasm`;

export const FFMPEG_CORE_URLS: readonly string[] = [
  FFMPEG_CORE_JS_URL,
  FFMPEG_CORE_WASM_URL,
];
