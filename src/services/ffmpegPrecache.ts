import { FFMPEG_CORE_URLS } from './ffmpegCore';

export const PRECACHE_MESSAGE_TYPE = 'RETRO_WATCH_PRECACHE_FFMPEG' as const;

export interface PrecacheMessage {
  type: typeof PRECACHE_MESSAGE_TYPE;
  urls: string[];
}

export function buildPrecacheMessage(
  urls: readonly string[] = FFMPEG_CORE_URLS,
): PrecacheMessage {
  return {
    type: PRECACHE_MESSAGE_TYPE,
    urls: [...urls],
  };
}

export function isPrecacheMessage(data: unknown): data is PrecacheMessage {
  if (typeof data !== 'object' || data === null) return false;
  const record = data as Record<string, unknown>;
  return (
    record.type === PRECACHE_MESSAGE_TYPE &&
    Array.isArray(record.urls) &&
    record.urls.every((url) => typeof url === 'string' && url.length > 0)
  );
}

/** Responses safe to store for offline ffmpeg core reuse. */
export function isCacheableFfmpegResponse(
  status: number,
  responseType: string,
): boolean {
  if (status !== 200) return false;
  return responseType === 'basic' || responseType === 'cors';
}

/**
 * Ask the active service worker to cache ffmpeg core assets after first load.
 * No-ops when SW is unavailable (e.g. unit tests, first visit before register).
 */
export async function requestFfmpegCorePrecache(
  urls: readonly string[] = FFMPEG_CORE_URLS,
  workerContainer: WorkerContainerLike | null = defaultWorkerContainer(),
): Promise<boolean> {
  if (!workerContainer?.controller) {
    return false;
  }
  const message = buildPrecacheMessage(urls);
  workerContainer.controller.postMessage(message);
  return true;
}

interface WorkerContainerLike {
  controller: { postMessage: (message: PrecacheMessage) => void } | null;
}

function defaultWorkerContainer(): WorkerContainerLike | null {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }
  return navigator.serviceWorker;
}

/** Pure helper mirroring SW message → URL list extraction for tests. */
export function urlsFromPrecacheMessage(data: unknown): string[] {
  if (!isPrecacheMessage(data)) return [];
  return data.urls;
}
