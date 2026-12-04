/**
 * Saratech logo (v1, designed in-house — replace when an official logo exists).
 * Mark: a rounded tile with an "S" drawn as a rising growth line ending in a dot.
 */
export function LogoMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden className={className}>
      <defs>
        <linearGradient id="st-mark" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FF5A36" />
          <stop offset="0.5" stopColor="#FF2E7E" />
          <stop offset="1" stopColor="#7B2CFF" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#st-mark)" />
      <path
        d="M27 13.2c-1.6-1.8-4-2.7-6.6-2.7-3.9 0-6.6 2-6.6 5 0 6.4 13.4 3.6 13.4 10.1 0 3.1-2.9 5.3-7 5.3-2.9 0-5.4-1-7.2-3"
        fill="none"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="30.5" cy="9.5" r="2.6" fill="#FFD23F" />
    </svg>
  );
}

export function Wordmark({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span
        className="font-display text-[1.375rem] leading-none font-extrabold tracking-[-0.03em]"
        style={{ color: tone === "light" ? "#ffffff" : "var(--color-ink)" }}
      >
        Saratech
      </span>
    </span>
  );
}
