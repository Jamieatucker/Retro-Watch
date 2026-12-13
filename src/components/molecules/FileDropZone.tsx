import { useId, useRef, useState, type DragEvent, type ChangeEvent } from 'react';
import { ACCEPTED_EXTENSIONS, ACCEPTED_VIDEO_TYPES } from '../../constants';
import { Button } from '../atoms/Button';

interface FileDropZoneProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  disabled?: boolean;
}

function isAcceptedVideo(file: File): boolean {
  if (ACCEPTED_VIDEO_TYPES.includes(file.type as (typeof ACCEPTED_VIDEO_TYPES)[number])) {
    return true;
  }
  const lower = file.name.toLowerCase();
  return ACCEPTED_EXTENSIONS.split(',').some((ext) =>
    lower.endsWith(ext.trim()),
  );
}

export function FileDropZone({
  file,
  onFileChange,
  disabled = false,
}: FileDropZoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const applyFile = (next: File | null) => {
    if (!next) {
      setLocalError(null);
      onFileChange(null);
      return;
    }
    if (!isAcceptedVideo(next)) {
      setLocalError('Please choose a common video file (MP4, WebM, MOV, MKV, AVI).');
      onFileChange(null);
      return;
    }
    setLocalError(null);
    onFileChange(next);
  };

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.files?.[0] ?? null;
    applyFile(next);
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    const next = event.dataTransfer.files?.[0] ?? null;
    applyFile(next);
  };

  return (
    <div className="space-y-3">
      <div
        onDragEnter={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={[
          'rounded-lg border-2 border-dashed p-6 transition duration-200',
          dragging
            ? 'border-phosphor bg-phosphor/10 shadow-crt'
            : 'border-crt-border bg-crt-panel/60',
          disabled ? 'opacity-60' : '',
        ].join(' ')}
      >
        <label htmlFor={inputId} className="sr-only">
          Upload a video file
        </label>
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={ACCEPTED_EXTENSIONS}
          className="sr-only"
          disabled={disabled}
          onChange={onInputChange}
        />
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-body text-base text-phosphor">
            {file
              ? `Selected: ${file.name}`
              : 'Drop a video here, or pick one from your device'}
          </p>
          <Button
            type="button"
            className="min-h-14 min-w-[14rem] text-lg"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            aria-controls={inputId}
          >
            Upload video
          </Button>
        </div>
      </div>
      {localError ? (
        <p className="font-body text-sm text-crt-danger" role="alert">
          {localError}
        </p>
      ) : null}
    </div>
  );
}
