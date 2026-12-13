interface LogoMarkProps {
  className?: string;
  title?: string;
}

/** Handheld console with CRT TV filter on the screen. */
export function LogoMark({
  className = 'h-28 w-28',
  title = 'Retro Watch logo',
}: LogoMarkProps) {
  const titleId = 'retro-watch-logo-title';

  return (
    <svg
      className={className}
      viewBox="0 0 128 128"
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>{title}</title>
      <defs>
        <linearGradient id="bezel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3f3c" />
          <stop offset="100%" stopColor="#1a1d1b" />
        </linearGradient>
        <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7dff9a" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#1f8f45" stopOpacity="0.85" />
        </linearGradient>
        <pattern
          id="scanlines"
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <rect width="4" height="2" fill="rgba(0,0,0,0.25)" />
        </pattern>
        <filter id="crtBloom" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Body */}
      <rect
        x="18"
        y="22"
        width="92"
        height="78"
        rx="12"
        fill="url(#bezel)"
        stroke="#5c6560"
        strokeWidth="2"
      />
      {/* Screen bezel */}
      <rect x="30" y="34" width="68" height="42" rx="4" fill="#0b0e0c" />
      {/* CRT screen */}
      <g filter="url(#crtBloom)">
        <rect
          x="34"
          y="38"
          width="60"
          height="34"
          rx="2"
          fill="url(#screenGlow)"
        />
        <rect
          x="34"
          y="38"
          width="60"
          height="34"
          rx="2"
          fill="url(#scanlines)"
        />
        {/* Mini TV icon in screen */}
        <rect
          x="50"
          y="46"
          width="28"
          height="18"
          rx="2"
          fill="#0d1a12"
          stroke="#c8ffd4"
          strokeWidth="1.5"
        />
        <rect x="54" y="49" width="20" height="10" fill="#3dff7a" opacity="0.9" />
        <line
          x1="64"
          y1="64"
          x2="64"
          y2="68"
          stroke="#c8ffd4"
          strokeWidth="1.5"
        />
        <line
          x1="58"
          y1="68"
          x2="70"
          y2="68"
          stroke="#c8ffd4"
          strokeWidth="1.5"
        />
      </g>
      {/* D-pad */}
      <rect x="36" y="82" width="14" height="4" rx="1" fill="#6b746e" />
      <rect x="41" y="77" width="4" height="14" rx="1" fill="#6b746e" />
      {/* Face buttons */}
      <circle cx="84" cy="84" r="3.5" fill="#6b746e" />
      <circle cx="92" cy="80" r="3.5" fill="#6b746e" />
      {/* Grip */}
      <path
        d="M18 70 Q8 78 10 96 Q18 102 28 96"
        fill="none"
        stroke="#5c6560"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M110 70 Q120 78 118 96 Q110 102 100 96"
        fill="none"
        stroke="#5c6560"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
