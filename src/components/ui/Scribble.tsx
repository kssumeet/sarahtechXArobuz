/**
 * Section eyebrow (brand caps in the accent colour). The old hand-drawn props
 * (arrow / rotate / arrowFirst) are accepted for compatibility and ignored.
 */
export function Scribble({
  children,
  className = "",
  tone = "clay",
}: {
  children: React.ReactNode;
  arrow?: string;
  className?: string;
  rotate?: number;
  arrowFirst?: boolean;
  tone?: "clay" | "ink" | "light";
}) {
  const color = tone === "ink" ? "var(--color-ink)" : tone === "light" ? "#ffffff" : "var(--color-clay-600)";
  return (
    <span className={`hand inline-flex items-center gap-2 ${className}`} style={{ color }}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: tone === "light" ? "#ffffff" : "var(--color-clay-400)" }} />
      {children}
    </span>
  );
}

/** Small rounded pill. */
export function Sticker({
  children,
  bg,
  fg = "var(--color-ink)",
  className = "",
}: {
  children: React.ReactNode;
  bg: string;
  fg?: string;
  rotate?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.875rem] font-medium ${className}`} style={{ background: bg, color: fg }}>
      {children}
    </span>
  );
}
