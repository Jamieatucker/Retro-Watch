export enum RetroDevice {
  PSP = 'psp',
  N3DS = '3ds',
}

export enum WizardStep {
  Upload = 'upload',
  Device = 'device',
  Convert = 'convert',
  Done = 'done',
}

export interface DevicePreset {
  id: RetroDevice;
  label: string;
  description: string;
  extension: string;
  suffix: string;
  maxHint: string;
  buildArgs: (inputName: string, outputName: string) => string[];
}

export interface ConversionResult {
  blob: Blob;
  fileName: string;
  mimeType: string;
}

export type ProgressCallback = (ratio: number) => void;
