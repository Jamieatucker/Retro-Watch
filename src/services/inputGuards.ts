/** Caps to reduce mobile OOM risk during in-browser encodes. */

export const MAX_INPUT_BYTES = 200 * 1024 * 1024; // 200 MiB
export const MAX_DURATION_SECONDS = 30 * 60; // 30 minutes

export interface InputLimitViolation {
  code: 'file_too_large' | 'duration_too_long';
  message: string;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateFileSize(
  sizeBytes: number,
  maxBytes: number = MAX_INPUT_BYTES,
): InputLimitViolation | null {
  if (!Number.isFinite(sizeBytes) || sizeBytes < 0) {
    return {
      code: 'file_too_large',
      message: 'Could not read the file size. Try another video.',
    };
  }
  if (sizeBytes > maxBytes) {
    return {
      code: 'file_too_large',
      message: `This video is ${formatBytes(sizeBytes)}. Please use a file under ${formatBytes(maxBytes)} to avoid running out of memory on phones.`,
    };
  }
  return null;
}

export function validateDuration(
  durationSeconds: number | null | undefined,
  maxSeconds: number = MAX_DURATION_SECONDS,
): InputLimitViolation | null {
  if (durationSeconds == null || !Number.isFinite(durationSeconds)) {
    // Unknown duration is allowed; size cap still applies.
    return null;
  }
  if (durationSeconds < 0) {
    return null;
  }
  if (durationSeconds > maxSeconds) {
    const minutes = Math.round(maxSeconds / 60);
    return {
      code: 'duration_too_long',
      message: `This video is about ${Math.ceil(durationSeconds / 60)} minutes. Please use a clip under ${minutes} minutes for in-browser conversion.`,
    };
  }
  return null;
}

/**
 * Probe duration via a temporary media element. Returns null if unreadable.
 */
export function probeVideoDuration(
  file: File,
  createObjectUrl: (blob: Blob) => string = URL.createObjectURL.bind(URL),
  revokeObjectUrl: (url: string) => void = URL.revokeObjectURL.bind(URL),
): Promise<number | null> {
  return new Promise((resolve) => {
    const url = createObjectUrl(file);
    const video = document.createElement('video');
    video.preload = 'metadata';
    let settled = false;

    const finish = (value: number | null) => {
      if (settled) return;
      settled = true;
      revokeObjectUrl(url);
      resolve(value);
    };

    video.onloadedmetadata = () => {
      const duration = video.duration;
      finish(Number.isFinite(duration) ? duration : null);
    };
    video.onerror = () => finish(null);
    video.src = url;
  });
}

export async function evaluateVideoInput(
  file: File,
  options?: {
    maxBytes?: number;
    maxSeconds?: number;
    probeDuration?: (file: File) => Promise<number | null>;
  },
): Promise<InputLimitViolation | null> {
  const sizeViolation = validateFileSize(file.size, options?.maxBytes);
  if (sizeViolation) return sizeViolation;

  const probe = options?.probeDuration ?? probeVideoDuration;
  const duration = await probe(file);
  return validateDuration(duration, options?.maxSeconds);
}
