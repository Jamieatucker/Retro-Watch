import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

const variantClass: Record<ButtonVariant, string> = {
  primary:
    'bg-phosphor text-crt-bg shadow-crt hover:bg-phosphor-glow focus-visible:shadow-focus',
  secondary:
    'bg-crt-panel text-phosphor border border-crt-border hover:border-phosphor focus-visible:shadow-focus',
  ghost:
    'bg-transparent text-phosphor-dim hover:text-phosphor focus-visible:shadow-focus',
};

export function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={[
        'inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-3 font-body text-base font-semibold transition duration-200 ease-out',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'focus-visible:outline-none',
        variantClass[variant],
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
}
