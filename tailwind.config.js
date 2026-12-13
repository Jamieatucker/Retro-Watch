/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        phosphor: {
          DEFAULT: 'hsl(var(--phosphor) / <alpha-value>)',
          dim: 'hsl(var(--phosphor-dim) / <alpha-value>)',
          glow: 'hsl(var(--phosphor-glow) / <alpha-value>)',
        },
        crt: {
          bg: 'hsl(var(--crt-bg) / <alpha-value>)',
          panel: 'hsl(var(--crt-panel) / <alpha-value>)',
          border: 'hsl(var(--crt-border) / <alpha-value>)',
          muted: 'hsl(var(--crt-muted) / <alpha-value>)',
          danger: 'hsl(var(--crt-danger) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Press Start 2P"', 'ui-monospace', 'monospace'],
        body: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        crt: '0 0 24px hsl(var(--phosphor-glow) / 0.35)',
        focus: '0 0 0 3px hsl(var(--phosphor) / 0.55)',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.7' },
          '50%': { opacity: '1' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        scan: 'scan 6s linear infinite',
        pulseGlow: 'pulseGlow 2.4s ease-in-out infinite',
        rise: 'rise 0.35s ease-out both',
      },
    },
  },
  plugins: [],
};
