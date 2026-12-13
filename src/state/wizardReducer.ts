import type { ConversionResult, RetroDevice } from '../types';

export type WizardStep =
  | 'upload'
  | 'device'
  | 'ready'
  | 'converting'
  | 'done'
  | 'error';

export interface WizardState {
  step: WizardStep;
  file: File | null;
  device: RetroDevice | null;
  progress: number;
  error: string | null;
  result: ConversionResult | null;
}

export type WizardAction =
  | { type: 'FILE_SELECTED'; file: File }
  | { type: 'FILE_REJECTED'; error: string }
  | { type: 'DEVICE_SELECTED'; device: RetroDevice }
  | { type: 'CONVERT_START' }
  | { type: 'CONVERT_PROGRESS'; progress: number }
  | { type: 'CONVERT_SUCCESS'; result: ConversionResult }
  | { type: 'CONVERT_FAILURE'; error: string }
  | { type: 'RESET' };

export const initialWizardState: WizardState = {
  step: 'upload',
  file: null,
  device: null,
  progress: 0,
  error: null,
  result: null,
};

function stepAfterSelection(
  file: File | null,
  device: RetroDevice | null,
): WizardStep {
  if (!file) return 'upload';
  if (!device) return 'device';
  return 'ready';
}

export function wizardReducer(
  state: WizardState,
  action: WizardAction,
): WizardState {
  switch (action.type) {
    case 'FILE_SELECTED':
      return {
        ...state,
        file: action.file,
        error: null,
        result: null,
        progress: 0,
        step: stepAfterSelection(action.file, state.device),
      };
    case 'FILE_REJECTED':
      return {
        ...state,
        file: null,
        result: null,
        progress: 0,
        error: action.error,
        step: 'error',
      };
    case 'DEVICE_SELECTED':
      return {
        ...state,
        device: action.device,
        error: null,
        result: null,
        step: stepAfterSelection(state.file, action.device),
      };
    case 'CONVERT_START':
      if (!state.file || !state.device) {
        return state;
      }
      return {
        ...state,
        step: 'converting',
        progress: 0,
        error: null,
        result: null,
      };
    case 'CONVERT_PROGRESS':
      return {
        ...state,
        progress: Math.min(1, Math.max(0, action.progress)),
      };
    case 'CONVERT_SUCCESS':
      return {
        ...state,
        step: 'done',
        progress: 1,
        result: action.result,
        error: null,
      };
    case 'CONVERT_FAILURE':
      return {
        ...state,
        step: 'error',
        error: action.error,
        result: null,
      };
    case 'RESET':
      return { ...initialWizardState };
  }
}

export function canStartConversion(state: WizardState): boolean {
  return Boolean(
    state.file &&
      state.device &&
      state.step !== 'converting' &&
      (state.step === 'ready' ||
        state.step === 'done' ||
        state.step === 'error'),
  );
}
