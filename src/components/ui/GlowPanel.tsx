"use client";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

const track = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/** A `.panel` whose luminous edge follows the pointer (CSS vars --mx / --my). */
export function GlowPanel({ className = "", ...rest }: ComponentPropsWithoutRef<"div">) {
  return <div {...rest} className={`panel panel-glow ${className}`} onPointerMove={track} />;
}

/** Same surface as a Next.js link (server components can't pass `Link` as a prop). */
export function GlowLink({ className = "", ...rest }: ComponentPropsWithoutRef<typeof Link>) {
  return <Link {...rest} className={`panel panel-glow ${className}`} onPointerMove={track} />;
}
