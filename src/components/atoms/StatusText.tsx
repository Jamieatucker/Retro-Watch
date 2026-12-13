import type { ReactNode } from 'react';

type StatusTone = 'info' | 'error' | 'success';

interface StatusTextProps {
  children: ReactNode;
  tone?: StatusTone;
  live?: 'polite' | 'assertive' | 'off';
}

const toneClass: Record<StatusTone, string> = {
  info: 'text-phosphor-dim',
  error: 'text-crt-danger',
  success: 'text-phosphor',
};

export function StatusText({
  children,
  tone = 'info',
  live = 'polite',
}: StatusTextProps) {
  return (
    <p
      className={`font-body text-sm leading-relaxed ${toneClass[tone]}`}
      role={tone === 'error' ? 'alert' : undefined}
      aria-live={live === 'off' ? undefined : live}
    >
      {children}
    </p>
  );
}
