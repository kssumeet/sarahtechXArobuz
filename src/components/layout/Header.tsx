"use client";
/**
 * Global header (INTERACTION_SPECIFICATION §3).
 * - Adopts the theme of the section beneath it.
 * - Hides on scroll down, returns on scroll up; always visible when it holds focus.
 * - Menu overlay: focus moves in, is trapped, Esc closes, page behind is inert.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { primaryNav } from "@/content/site";
import { Wordmark } from "@/components/ui/Wordmark";
import { Close, Menu, ArrowRight } from "@/components/ui/Icons";
import { gsap } from "@/motion/gsap";
import { getProfile } from "@/motion/env";

export function Header() {
  const [theme, setTheme] = useState<string>("paper");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setSolid] = useState(false);
  // over a dark section the (black-lettered) logo needs the light surface behind it
  const [overDark, setOverDark] = useState(false);
  const solid = scrolled || overDark;
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Theme follows the section under the header.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main [data-theme]"));
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // The real logo has black lettering, so the header never adopts dark themes.
          if (e.isIntersecting) {
            const t = (e.target as HTMLElement).dataset.theme ?? "paper";
            const dark = t === "ink" || t === "clay" || t === "cobalt" || t === "dark";
            setTheme(dark ? "paper" : t);
            setOverDark(dark);
          }
        }
      },
      { rootMargin: "0px 0px -92% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  // Hide on scroll down / show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const focusedInside = headerRef.current?.contains(document.activeElement);
        setSolid(y > 8);
        setHidden(y > 240 && y > last && !focusedInside);
        last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change (render-time sync, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const close = useCallback(() => {
    setOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // Overlay: inert background, focus trap, Esc, entrance motion.
  useEffect(() => {
    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    if (!open) {
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.documentElement.style.overflow = "";
      return;
    }
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";

    const overlay = overlayRef.current!;
    const focusables = () =>
      Array.from(overlay.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
    focusables()[0]?.focus();

    const profile = getProfile();
    if (profile !== "reduced") {
      gsap.fromTo(
        overlay,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "signalInOut" },
      );
      gsap.fromTo(
        overlay.querySelectorAll("[data-menu-item]"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.7, ease: "signal", stagger: 0.06, delay: 0.25 },
      );
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const els = focusables();
        const first = els[0];
        const lastEl = els[els.length - 1];
        // Include the header's close button in the trap.
        const closeBtn = menuButtonRef.current;
        const ring = closeBtn ? [closeBtn, ...els] : els;
        const idx = ring.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && (idx <= 0 || document.activeElement === first)) {
          e.preventDefault();
          (idx <= 0 ? lastEl : ring[idx - 1])?.focus();
        } else if (!e.shiftKey && idx === ring.length - 1) {
          e.preventDefault();
          ring[0]?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const effectiveTheme = open ? "paper" : theme;

  return (
    <>
      <header
        ref={headerRef}
        data-theme={effectiveTheme}
        className="fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-[480ms] ease-[var(--ease-signal)]"
        style={{
          transform: hidden && !open ? "translateY(-100%)" : "translateY(0)",
          background: open ? "var(--surface)" : solid ? "color-mix(in srgb, var(--surface) 92%, transparent)" : "transparent",
          backdropFilter: solid && !open ? "blur(14px) saturate(1.4)" : undefined,
          WebkitBackdropFilter: solid && !open ? "blur(14px) saturate(1.4)" : undefined,
          borderBottom: `1px solid ${solid && !open ? "var(--line)" : "transparent"}`,
        }}
      >
        <div className="container-wide flex h-16 items-center justify-between gap-6 md:h-20">
          <Link href="/" className="relative z-10 -m-2 p-2">
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-signal font-[family-name:var(--font-nav)] text-[0.9375rem] font-medium">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2 sm:gap-3">
            {/* Hidden on phones: the hero CTA and the menu both cover it, and space is tight. */}
            <Link href="/contact" className="btn btn-primary !hidden !min-h-[44px] !px-5 sm:!inline-flex">
              Book a strategy call
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className="grid h-11 w-11 place-items-center border border-[var(--line-strong)] transition-colors hover:border-[var(--text)] lg:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => (open ? close() : setOpen(true))}
            >
              {open ? <Close /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          ref={overlayRef}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-theme="dark"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto pt-24 pb-10"
        >
          <nav aria-label="Menu" className="container-wide flex-1">
            <ul className="border-t border-[var(--line)]">
              {primaryNav.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-[var(--line)]">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    data-menu-item
                    className="flex items-baseline justify-between gap-4 py-5"
                  >
                    <span className="t-display-m">{item.label}</span>
                    <span className="t-label muted tabular">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="container-wide mt-10">
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary w-full">
              Book a strategy call <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
