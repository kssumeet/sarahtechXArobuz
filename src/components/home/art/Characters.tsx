/**
 * Original 3D cartoon cast (Pixar-style renders generated in Canva with the owner's
 * approval, backgrounds removed). Idle motion is CSS (`.ch3d-*` in globals.css) and
 * switches off under reduced motion. Always decorative (aria-hidden).
 */
type Pose = "wave" | "flag" | "megaphone" | "tablet" | "point" | "cheer" | "walk";
type Hair = "short" | "bun" | "curly" | "long";

export const cast = {
  maya: { skin: "#f1c19d", hair: "#2b1640", hairStyle: "bun" as Hair, shirt: "#ff2e7e", pants: "#1d0b36" },
  leo: { skin: "#8d5a3b", hair: "#1d0b36", hairStyle: "curly" as Hair, shirt: "#7b2cff", pants: "#2f2a55" },
  sam: { skin: "#e0a77c", hair: "#5a2d12", hairStyle: "short" as Hair, shirt: "#ffb800", pants: "#1d0b36" },
  ava: { skin: "#c98b62", hair: "#1d0b36", hairStyle: "long" as Hair, shirt: "#ff5a36", pants: "#3a1d5c" },
};


/** 3D character renders (generated in Canva, backgrounds removed) in public/characters. */
const art: Record<Pose, { src: string; alt: string; motion: string }> = {
  wave: { src: "/characters/wave.webp", alt: "", motion: "ch3d-sway" },
  cheer: { src: "/characters/cheer.webp", alt: "", motion: "ch3d-jump" },
  flag: { src: "/characters/flag.webp", alt: "", motion: "ch3d-sway" },
  tablet: { src: "/characters/tablet.webp", alt: "", motion: "ch3d-bob" },
  point: { src: "/characters/tablet.webp", alt: "", motion: "ch3d-bob" },
  megaphone: { src: "/characters/megaphone.webp", alt: "", motion: "ch3d-shout" },
  walk: { src: "/characters/wave.webp", alt: "", motion: "ch3d-walk" },
};

export function Person({
  pose = "wave",
  className = "",
  flip = false,
}: {
  pose?: Pose;
  who?: keyof typeof cast;
  accent?: string;
  className?: string;
  flip?: boolean;
}) {
  const a = art[pose];
  return (
    <span aria-hidden className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative "}block aspect-[3/4] ${className}`}>
      <span className="absolute inset-x-[18%] bottom-[1%] h-[4%] rounded-[50%] bg-[#1d0b36]/25 blur-[3px]" />
      <span className="absolute inset-0" style={flip ? { transform: "scaleX(-1)" } : undefined}>
        <span className={`absolute inset-0 ${a.motion}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.src} alt={a.alt} draggable={false} className="h-full w-full object-contain object-bottom drop-shadow-[0_14px_18px_rgb(29_11_54/0.28)]" />
        </span>
      </span>
    </span>
  );
}

/** A speech bubble that sits above a character. */
export function Bubble({ children, className = "", tail = "left" }: { children: React.ReactNode; className?: string; tail?: "left" | "right" }) {
  return (
    <span className={`ch-pop absolute z-10 rounded-2xl bg-white px-3 py-2 text-[0.75rem] font-bold whitespace-nowrap text-[var(--color-ink)] shadow-[0_12px_24px_-10px_rgb(29_11_54/0.45)] ring-2 ring-[var(--color-ink)] ${className}`}>
      {children}
      <span aria-hidden className={`absolute -bottom-[7px] h-3 w-3 rotate-45 border-r-2 border-b-2 border-[var(--color-ink)] bg-white ${tail === "left" ? "left-4" : "right-4"}`} />
    </span>
  );
}
