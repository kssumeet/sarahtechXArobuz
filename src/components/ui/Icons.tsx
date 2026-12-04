/** Icon set — 24px grid, 1.5px stroke, built from the signal construction rules. */
type IconProps = { className?: string; size?: number };

const base = (size = 20) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
});

export const ArrowRight = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

export const Menu = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M3 8h18M3 16h12" />
  </svg>
);

export const Close = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="m5 5 14 14M19 5 5 19" />
  </svg>
);

/** Brand glyph: horizon → node → step-rise. */
export const SignalGlyph = ({ className, size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden className={className}>
    <path
      d="M2 24h12.5a3 3 0 0 0 3-3v-4.5a3 3 0 0 1 3-3H24a3 3 0 0 0 3-3V4"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
    />
    <circle cx="9" cy="24" r="3" fill="var(--surface)" stroke="currentColor" strokeWidth="2" />
    <circle cx="27" cy="4" r="2.6" fill="currentColor" />
  </svg>
);
