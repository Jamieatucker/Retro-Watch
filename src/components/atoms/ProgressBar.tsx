interface ProgressBarProps {
  value: number;
  label: string;
}

export function ProgressBar({ value, label }: ProgressBarProps) {
  const percent = Math.round(Math.min(100, Math.max(0, value * 100)));

  return (
    <div className="w-full" role="group" aria-label={label}>
      <div className="mb-2 flex justify-between font-body text-sm text-phosphor-dim">
        <span>{label}</span>
        <span aria-hidden="true">{percent}%</span>
      </div>
      <div
        className="h-3 overflow-hidden rounded-full border border-crt-border bg-crt-panel"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={label}
      >
        <div
          className="h-full bg-phosphor transition-[width] duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
