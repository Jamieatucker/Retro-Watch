import { describe, expect, it } from 'vitest';
import {
  canStartConversion,
  initialWizardState,
  wizardReducer,
} from '../src/state/wizardReducer';
import { RetroDevice } from '../src/types';

const sampleFile = { name: 'madden.mp4', size: 1024 } as File;
const sampleResult = {
  blob: new Blob(['x']),
  fileName: 'madden_psp.mp4',
  mimeType: 'video/mp4',
};

describe('wizardReducer', () => {
  it('starts on upload', () => {
    expect(initialWizardState.step).toBe('upload');
  });

  it('moves to device after a file is selected', () => {
    const next = wizardReducer(initialWizardState, {
      type: 'FILE_SELECTED',
      file: sampleFile,
    });
    expect(next.step).toBe('device');
    expect(next.file).toBe(sampleFile);
    expect(next.error).toBeNull();
  });

  it('moves to ready when file and device are set', () => {
    const withFile = wizardReducer(initialWizardState, {
      type: 'FILE_SELECTED',
      file: sampleFile,
    });
    const ready = wizardReducer(withFile, {
      type: 'DEVICE_SELECTED',
      device: RetroDevice.PSP,
    });
    expect(ready.step).toBe('ready');
    expect(canStartConversion(ready)).toBe(true);
  });

  it('rejects invalid files into the error step', () => {
    const next = wizardReducer(initialWizardState, {
      type: 'FILE_REJECTED',
      error: 'too large',
    });
    expect(next.step).toBe('error');
    expect(next.file).toBeNull();
    expect(next.error).toBe('too large');
    expect(canStartConversion(next)).toBe(false);
  });

  it('tracks converting → done', () => {
    let state = wizardReducer(initialWizardState, {
      type: 'FILE_SELECTED',
      file: sampleFile,
    });
    state = wizardReducer(state, {
      type: 'DEVICE_SELECTED',
      device: RetroDevice.N3DS,
    });
    state = wizardReducer(state, { type: 'CONVERT_START' });
    expect(state.step).toBe('converting');
    expect(canStartConversion(state)).toBe(false);

    state = wizardReducer(state, { type: 'CONVERT_PROGRESS', progress: 0.4 });
    expect(state.progress).toBe(0.4);

    state = wizardReducer(state, {
      type: 'CONVERT_SUCCESS',
      result: sampleResult,
    });
    expect(state.step).toBe('done');
    expect(state.result?.fileName).toBe('madden_psp.mp4');
    expect(canStartConversion(state)).toBe(true);
  });

  it('clamps progress between 0 and 1', () => {
    const converting = {
      ...initialWizardState,
      step: 'converting' as const,
      file: sampleFile,
      device: RetroDevice.PSP,
    };
    expect(
      wizardReducer(converting, { type: 'CONVERT_PROGRESS', progress: 2 })
        .progress,
    ).toBe(1);
    expect(
      wizardReducer(converting, { type: 'CONVERT_PROGRESS', progress: -1 })
        .progress,
    ).toBe(0);
  });

  it('keeps file/device after failure so the user can retry', () => {
    let state = wizardReducer(initialWizardState, {
      type: 'FILE_SELECTED',
      file: sampleFile,
    });
    state = wizardReducer(state, {
      type: 'DEVICE_SELECTED',
      device: RetroDevice.PSP,
    });
    state = wizardReducer(state, { type: 'CONVERT_START' });
    state = wizardReducer(state, {
      type: 'CONVERT_FAILURE',
      error: 'boom',
    });
    expect(state.step).toBe('error');
    expect(state.file).toBe(sampleFile);
    expect(state.device).toBe(RetroDevice.PSP);
    expect(canStartConversion(state)).toBe(true);
  });

  it('resets to the initial state', () => {
    const dirty = wizardReducer(initialWizardState, {
      type: 'FILE_SELECTED',
      file: sampleFile,
    });
    expect(wizardReducer(dirty, { type: 'RESET' })).toEqual(initialWizardState);
  });

  it('ignores CONVERT_START without file and device', () => {
    const next = wizardReducer(initialWizardState, { type: 'CONVERT_START' });
    expect(next).toEqual(initialWizardState);
  });
});
