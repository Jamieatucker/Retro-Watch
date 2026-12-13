import type { DevicePreset, RetroDevice } from '../../types';

interface DeviceCardProps {
  preset: DevicePreset;
  selected: boolean;
  disabled?: boolean;
  onSelect: (device: RetroDevice) => void;
}

export function DeviceCard({
  preset,
  selected,
  disabled = false,
  onSelect,
}: DeviceCardProps) {
  const inputId = `device-${preset.id}`;

  return (
    <label
      htmlFor={inputId}
      className={[
        'block cursor-pointer rounded-lg border p-4 transition duration-200 ease-out',
        selected
          ? 'border-phosphor bg-phosphor/10 shadow-crt'
          : 'border-crt-border bg-crt-panel/50 hover:border-phosphor-dim',
        disabled ? 'cursor-not-allowed opacity-60' : '',
      ].join(' ')}
    >
      <div className="flex items-start gap-3">
        <input
          id={inputId}
          type="radio"
          name="retro-device"
          value={preset.id}
          checked={selected}
          disabled={disabled}
          onChange={() => onSelect(preset.id)}
          className="mt-1 h-5 w-5 accent-[hsl(var(--phosphor))]"
        />
        <span className="space-y-1">
          <span className="block font-body text-lg font-semibold text-phosphor">
            {preset.label}
          </span>
          <span className="block font-body text-sm text-phosphor-dim">
            {preset.description}
          </span>
        </span>
      </div>
    </label>
  );
}
