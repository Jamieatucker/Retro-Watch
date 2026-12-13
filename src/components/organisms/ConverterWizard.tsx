import { useMemo, useReducer } from 'react';
import { listPresets } from '../../services/devicePresets';
import {
  convertVideo,
  triggerDownload,
} from '../../services/ffmpegConverter';
import { formatCaughtError } from '../../services/errorMessage';
import { evaluateVideoInput } from '../../services/inputGuards';
import {
  canStartConversion,
  initialWizardState,
  wizardReducer,
} from '../../state/wizardReducer';
import { RetroDevice } from '../../types';
import { Button } from '../atoms/Button';
import { ProgressBar } from '../atoms/ProgressBar';
import { StatusText } from '../atoms/StatusText';
import { DeviceCard } from '../molecules/DeviceCard';
import { FileDropZone } from '../molecules/FileDropZone';

export function ConverterWizard() {
  const presets = useMemo(() => listPresets(), []);
  const [state, dispatch] = useReducer(wizardReducer, initialWizardState);
  const converting = state.step === 'converting';
  const canConvert = canStartConversion(state);

  const onFileChange = async (next: File | null) => {
    if (!next) {
      dispatch({ type: 'RESET' });
      return;
    }
    const violation = await evaluateVideoInput(next);
    if (violation) {
      dispatch({ type: 'FILE_REJECTED', error: violation.message });
      return;
    }
    dispatch({ type: 'FILE_SELECTED', file: next });
  };

  const onConvert = async () => {
    if (!state.file || !state.device) return;
    dispatch({ type: 'CONVERT_START' });
    try {
      const next = await convertVideo(state.file, state.device, (progress) => {
        dispatch({ type: 'CONVERT_PROGRESS', progress });
      });
      dispatch({ type: 'CONVERT_SUCCESS', result: next });
    } catch (err) {
      dispatch({
        type: 'CONVERT_FAILURE',
        error: formatCaughtError(err),
      });
    }
  };

  return (
    <section
      aria-labelledby="converter-heading"
      className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8"
    >
      <div>
        <h2
          id="converter-heading"
          className="font-display text-sm text-phosphor sm:text-base"
        >
          Convert
        </h2>
        <p className="mt-2 font-body text-sm text-phosphor-dim">
          Upload a video, choose your handheld, then download the optimized
          file. Clips over 200 MB or 30 minutes are blocked to protect phone
          memory.
        </p>
        <p className="sr-only" aria-live="polite">
          Current step: {state.step}
        </p>
      </div>

      <div className="space-y-3 animate-rise">
        <h3 className="font-body text-base font-semibold text-phosphor">
          1. Upload video
        </h3>
        <FileDropZone
          file={state.file}
          onFileChange={(next) => {
            void onFileChange(next);
          }}
          disabled={converting}
        />
      </div>

      <fieldset className="space-y-3 animate-rise" disabled={converting}>
        <legend className="font-body text-base font-semibold text-phosphor">
          2. Choose handheld
        </legend>
        <div
          className="grid gap-3 sm:grid-cols-2"
          role="radiogroup"
          aria-label="Handheld device"
        >
          {presets.map((preset) => (
            <DeviceCard
              key={preset.id}
              preset={preset}
              selected={state.device === preset.id}
              disabled={converting}
              onSelect={(id: RetroDevice) => {
                dispatch({ type: 'DEVICE_SELECTED', device: id });
              }}
            />
          ))}
        </div>
        {state.device ? (
          <StatusText>
            {presets.find((p) => p.id === state.device)?.maxHint}
          </StatusText>
        ) : null}
      </fieldset>

      <div className="space-y-4 animate-rise">
        <h3 className="font-body text-base font-semibold text-phosphor">
          3. Optimize & download
        </h3>
        {converting ? (
          <ProgressBar value={state.progress} label="Encoding progress" />
        ) : null}
        {state.error ? (
          <StatusText tone="error" live="assertive">
            {state.error}
          </StatusText>
        ) : null}
        {state.result ? (
          <StatusText tone="success">
            Ready: {state.result.fileName}. Tap download to save it to this
            device.
          </StatusText>
        ) : null}

        <div className="sticky bottom-4 z-10 flex flex-col gap-3 rounded-lg border border-crt-border bg-crt-bg/95 p-3 shadow-crt backdrop-blur sm:flex-row">
          <Button
            className="min-h-14 flex-1 text-lg"
            disabled={!canConvert}
            onClick={() => void onConvert()}
          >
            {converting ? 'Converting…' : 'Convert for handheld'}
          </Button>
          {state.result ? (
            <Button
              variant="secondary"
              className="min-h-14 flex-1"
              onClick={() => triggerDownload(state.result!)}
            >
              Download {state.result.fileName}
            </Button>
          ) : null}
          <Button
            variant="ghost"
            className="min-h-12"
            disabled={converting}
            onClick={() => dispatch({ type: 'RESET' })}
          >
            Reset
          </Button>
        </div>
      </div>
    </section>
  );
}
