import { APP_NAME } from '../../constants';
import { LogoMark } from '../atoms/LogoMark';

export function AppHeader() {
  return (
    <header className="relative overflow-hidden border-b border-crt-border bg-crt-panel/80 px-4 py-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--phosphor-glow)/0.25),transparent_55%)]" />
        <div className="crt-scanlines absolute inset-0" />
      </div>
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-4 text-center animate-rise">
        <LogoMark className="h-24 w-24 animate-pulseGlow sm:h-28 sm:w-28" />
        <div>
          <h1 className="font-display text-xl tracking-wide text-phosphor sm:text-2xl">
            {APP_NAME}
          </h1>
          <p className="mt-3 max-w-xl font-body text-sm text-phosphor-dim sm:text-base">
            Convert videos for PSP and Nintendo 3DS right in your browser—no
            uploads to the cloud.
          </p>
        </div>
      </div>
    </header>
  );
}
