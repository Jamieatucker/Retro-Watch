import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import {
  FFMPEG_CORE_JS_URL,
  FFMPEG_CORE_WASM_URL,
} from './ffmpegCore';
import { requestFfmpegCorePrecache } from './ffmpegPrecache';
import { getPreset } from './devicePresets';
import { buildOutputFileName } from './fileNaming';
import { evaluateVideoInput } from './inputGuards';
import {
  ConversionResult,
  ProgressCallback,
  RetroDevice,
} from '../types';

let ffmpegSingleton: FFmpeg | null = null;
let loadPromise: Promise<FFmpeg> | null = null;

async function getFFmpeg(onLog?: (message: string) => void): Promise<FFmpeg> {
  if (ffmpegSingleton?.loaded) {
    return ffmpegSingleton;
  }
  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = (async () => {
    const ffmpeg = new FFmpeg();
    ffmpeg.on('log', ({ message }) => {
      onLog?.(message);
    });

    const coreURL = await toBlobURL(FFMPEG_CORE_JS_URL, 'text/javascript');
    const wasmURL = await toBlobURL(
      FFMPEG_CORE_WASM_URL,
      'application/wasm',
    );

    await ffmpeg.load({ coreURL, wasmURL });
    ffmpegSingleton = ffmpeg;
    // S2: after first successful core load, ask SW to cache CDN assets
    void requestFfmpegCorePrecache();
    return ffmpeg;
  })();

  try {
    return await loadPromise;
  } catch (error) {
    loadPromise = null;
    ffmpegSingleton = null;
    throw error;
  }
}

function inputExtension(file: File): string {
  const name = file.name;
  const dot = name.lastIndexOf('.');
  if (dot > 0) {
    return name.slice(dot).toLowerCase();
  }
  if (file.type.includes('webm')) return '.webm';
  if (file.type.includes('quicktime')) return '.mov';
  return '.mp4';
}

export async function convertVideo(
  file: File,
  device: RetroDevice,
  onProgress?: ProgressCallback,
): Promise<ConversionResult> {
  const limitViolation = await evaluateVideoInput(file);
  if (limitViolation) {
    throw new Error(limitViolation.message);
  }

  const preset = getPreset(device);
  const ffmpeg = await getFFmpeg();

  const progressHandler = ({ progress }: { progress: number }) => {
    const clamped = Number.isFinite(progress)
      ? Math.min(1, Math.max(0, progress))
      : 0;
    onProgress?.(clamped);
  };
  ffmpeg.on('progress', progressHandler);

  const inName = `input${inputExtension(file)}`;
  const outName = `output.${preset.extension}`;
  const downloadName = buildOutputFileName(
    file.name,
    device,
    preset.extension,
  );

  try {
    await ffmpeg.writeFile(inName, await fetchFile(file));
    const args = preset.buildArgs(inName, outName);
    const code = await ffmpeg.exec(args);
    if (code !== 0) {
      throw new Error(`Encoder exited with code ${code}`);
    }

    const data = await ffmpeg.readFile(outName);
    const bytes =
      typeof data === 'string'
        ? new TextEncoder().encode(data)
        : new Uint8Array(data);
    const copy = new Uint8Array(bytes.byteLength);
    copy.set(bytes);

    const mimeType =
      preset.extension === 'mp4' ? 'video/mp4' : 'video/x-msvideo';

    onProgress?.(1);
    return {
      blob: new Blob([copy], { type: mimeType }),
      fileName: downloadName,
      mimeType,
    };
  } finally {
    ffmpeg.off('progress', progressHandler);
    try {
      await ffmpeg.deleteFile(inName);
    } catch {
      /* ignore cleanup */
    }
    try {
      await ffmpeg.deleteFile(outName);
    } catch {
      /* ignore cleanup */
    }
  }
}

export function triggerDownload(result: ConversionResult): void {
  const url = URL.createObjectURL(result.blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = result.fileName;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
