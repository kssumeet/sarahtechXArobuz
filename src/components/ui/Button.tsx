"use client";
/**
 * Button / link-button with optional magnetic pull (MOTION §6.10).
 * Magnetic behaviour only on fine pointers in the "full" profile.
 * Fully functional with no JS — it is a plain <a>.
 */
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/motion/gsap";
import { getProfile } from "@/motion/env";
import { distance } from "@/motion/tokens";
import { ArrowRight, ArrowUpRight } from "./Icons";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  magnetic?: boolean;
  external?: boolean;
  className?: string;
  onPointerEnter?: () => void;
  icon?: "arrow" | "external" | "none";
};

export function Button({
  href,
  children,
  variant = "primary",
  magnetic = false,
  external = false,
  className = "",
  onPointerEnter,
  icon = "arrow",
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !magnetic || getProfile() !== "full") return;
      const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        xTo(gsap.utils.clamp(-distance.magnet, distance.magnet, dx * 0.3));
        yTo(gsap.utils.clamp(-distance.magnet, distance.magnet, dy * 0.3));
      };
      const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "snap" });
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { dependencies: [magnetic] },
  );

  const cls = `btn ${variant === "primary" ? "btn-primary" : "btn-secondary"} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon === "arrow" && <ArrowRight className="btn-arrow" size={18} />}
      {icon === "external" && <ArrowUpRight className="btn-arrow" size={18} />}
    </>
  );

  if (external) {
    return (
      <a ref={ref} href={href} className={cls} target="_blank" rel="noopener noreferrer" onPointerEnter={onPointerEnter}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link ref={ref} href={href} className={cls} onPointerEnter={onPointerEnter}>
      {content}
    </Link>
  );
}
