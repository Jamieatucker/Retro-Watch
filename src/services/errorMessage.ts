/**
 * ffmpeg.wasm sometimes rejects with a plain string (not Error),
 * which would otherwise become a useless generic UI message.
 */
export function formatCaughtError(
  err: unknown,
  fallback = 'Conversion failed. Try a shorter clip or another format.',
): string {
  if (typeof err === 'string') {
    const trimmed = err.trim();
    return trimmed || fallback;
  }
  if (err instanceof Error) {
    const trimmed = err.message.trim();
    return trimmed || fallback;
  }
  if (err && typeof err === 'object') {
    const record = err as { message?: unknown };
    if (typeof record.message === 'string' && record.message.trim()) {
      return record.message.trim();
    }
  }
  try {
    const asJson = JSON.stringify(err);
    if (asJson && asJson !== '{}' && asJson !== 'null') {
      return asJson;
    }
  } catch {
    /* ignore */
  }
  return fallback;
}
