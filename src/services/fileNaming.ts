import { RetroDevice } from '../types';

/**
 * Builds download names like madden_psp.mp4 / madden_3ds.avi
 */
export function buildOutputFileName(
  originalName: string,
  device: RetroDevice,
  extension: string,
): string {
  const base = stripExtension(originalName).trim() || 'video';
  const safe = sanitizeStem(base);
  const ext = extension.replace(/^\./, '').toLowerCase();
  return `${safe}_${device}.${ext}`;
}

export function stripExtension(fileName: string): string {
  const lastDot = fileName.lastIndexOf('.');
  if (lastDot <= 0) {
    return fileName;
  }
  return fileName.slice(0, lastDot);
}

export function sanitizeStem(stem: string): string {
  return stem
    .replace(/[^\w.-]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^[_.-]+|[_.-]+$/g, '')
    .slice(0, 80) || 'video';
}
