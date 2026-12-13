/**
 * Horizn logomark — a sun rising over the horizon with a road running to it.
 * `glyph`  = transparent mark for inline use beside the wordmark.
 * `icon`   = rounded-square app-icon treatment (dark tile + mark).
 */

function Mark({ idp }: { idp: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${idp}-sun`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe0a3" />
          <stop offset="45%" stopColor="#ff9d2e" />
          <stop offset="100%" stopColor="#ff6b00" />
        </linearGradient>
        <linearGradient id={`${idp}-road`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ff6b00" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#ff9d2e" stopOpacity="0.9" />
        </linearGradient>
        <clipPath id={`${idp}-above`}>
          <rect x="0" y="0" width="48" height="27" />
        </clipPath>
      </defs>

      {/* sun rays */}
      <g
        clipPath={`url(#${idp}-above)`}
        stroke={`url(#${idp}-sun)`}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.9"
      >
        <line x1="24" y1="3" x2="24" y2="9" />
        <line x1="13" y1="7" x2="16" y2="12" />
        <line x1="35" y1="7" x2="32" y2="12" />
        <line x1="6" y1="16" x2="11.5" y2="18" />
        <line x1="42" y1="16" x2="36.5" y2="18" />
      </g>

      {/* sun disc (rising — clipped at the horizon) */}
      <g clipPath={`url(#${idp}-above)`}>
        <circle cx="24" cy="29" r="10.5" fill={`url(#${idp}-sun)`} />
      </g>

      {/* horizon line */}
      <line
        x1="5"
        y1="27"
        x2="43"
        y2="27"
        stroke={`url(#${idp}-sun)`}
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* road converging to the vanishing point */}
      <path
        d="M14 45 L22.6 28.4 L25.4 28.4 L34 45 Z"
        fill={`url(#${idp}-road)`}
      />
      {/* centre dashes */}
      <g stroke="#0a0a0b" strokeWidth="1.4" strokeLinecap="round" opacity="0.55">
        <line x1="24" y1="31" x2="24" y2="33" />
        <line x1="24" y1="36.5" x2="24" y2="39.5" />
        <line x1="24" y1="42" x2="24" y2="45" />
      </g>
    </>
  );
}

export default function Logo({
  variant = "glyph",
  className = "",
  size = 32,
}: {
  variant?: "glyph" | "icon";
  className?: string;
  size?: number;
}) {
  if (variant === "icon") {
    return (
      <svg
        viewBox="0 0 48 48"
        width={size}
        height={size}
        className={className}
        role="img"
        aria-label="Horizn"
      >
        <defs>
          <linearGradient id="tile" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1a1b20" />
            <stop offset="100%" stopColor="#0a0a0b" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="48" height="48" rx="12" fill="url(#tile)" />
        <rect x="0.6" y="0.6" width="46.8" height="46.8" rx="11.4" fill="none" stroke="rgba(255,255,255,0.08)" />
        <g transform="translate(4 3) scale(0.83)">
          <Mark idp="icon" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Horizn"
    >
      <Mark idp="glyph" />
    </svg>
  );
}
