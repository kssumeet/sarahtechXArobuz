/** Soft "clay" 3D shapes drawn purely in CSS: decorative, so always aria-hidden. */
type Kind = "ball" | "pill" | "donut" | "star" | "blob" | "cube";

export function Clay({
  kind,
  color,
  size,
  className = "",
  depth,
  rotate = 0,
}: {
  kind: Kind;
  color: string;
  size: number;
  className?: string;
  depth?: number;
  rotate?: number;
}) {
  const w = kind === "pill" ? size * 2.1 : size;
  const shade = `radial-gradient(circle at 30% 26%, rgb(255 255 255 / 0.75) 0%, rgb(255 255 255 / 0) 34%), radial-gradient(circle at 72% 80%, rgb(0 0 0 / 0.28) 0%, rgb(0 0 0 / 0) 55%), ${color}`;
  const shape: React.CSSProperties =
    kind === "star"
      ? { clipPath: "polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)" }
      : kind === "donut"
        ? { borderRadius: "50%", WebkitMask: "radial-gradient(farthest-side, transparent 36%, #000 37%)", mask: "radial-gradient(farthest-side, transparent 36%, #000 37%)" }
        : kind === "blob"
          ? { borderRadius: "62% 38% 55% 45% / 48% 60% 40% 52%" }
          : kind === "cube"
            ? { borderRadius: "22%" }
            : { borderRadius: 999 };
  return (
    <span aria-hidden data-depth={depth} className={`pointer-events-none absolute block ${className}`} style={{ width: w, height: size }}>
      <span className="block h-full w-full" style={{ transform: `rotate(${rotate}deg)`, filter: "drop-shadow(0 26px 24px rgb(60 0 40 / 0.28))" }}>
        <span
          className="block h-full w-full"
          style={{
            ...shape,
            background: shade,
            boxShadow: "inset -10px -14px 22px rgb(0 0 0 / 0.18), inset 10px 10px 18px rgb(255 255 255 / 0.45)",
          }}
        />
      </span>
    </span>
  );
}

/** Rotating circular-text badge. */
export function SpinBadge({ text, children, className = "", size = 150, ring = "#1d0b36" }: { text: string; children?: React.ReactNode; className?: string; size?: number; ring?: string }) {
  return (
    <span className={`relative grid place-items-center ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id={`badge-${text.length}-${size}`} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text fill={ring} style={{ font: "700 17px var(--font-jakarta)", letterSpacing: "0.22em", textTransform: "uppercase" }}>
          <textPath href={`#badge-${text.length}-${size}`}>{text}</textPath>
        </text>
      </svg>
      {children}
    </span>
  );
}
