interface LogoMarkProps {
  className?: string;
  title?: string;
}

/**
 * Handheld console with CRT TV filter — same artwork as `public/logo.svg`
 * (PWA icons and README are rendered from that file).
 */
export function LogoMark({
  className = 'h-28 w-28',
  title = 'Retro Watch logo',
}: LogoMarkProps) {
  const src = `${import.meta.env.BASE_URL}logo.svg`;

  return (
    <img
      src={src}
      alt={title}
      width={128}
      height={128}
      className={className}
      decoding="async"
    />
  );
}
