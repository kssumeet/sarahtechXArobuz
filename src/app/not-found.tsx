import Link from "next/link";

/** The only place the signal is allowed to break (INTERACTION_SPECIFICATION §11). */
export default function NotFound() {
  return (
    <section data-theme="dark" className="flex min-h-[80svh] items-center pt-32 pb-20">
      <div className="container-grid gap-y-10">
        <svg aria-hidden viewBox="0 0 600 80" className="col-span-full h-auto w-full max-w-[640px]" fill="none">
          <path d="M0 60H250" stroke="var(--signal)" strokeWidth="2" strokeLinecap="round" />
          <path d="M310 60H360Q372 60 372 48V20Q372 8 384 8H600" stroke="var(--line-strong)" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 8" />
          <circle cx="250" cy="60" r="5" fill="var(--signal)" />
        </svg>
        <p className="t-label muted col-span-full">404 — signal lost</p>
        <h1 className="t-display-l col-span-full max-w-[16ch]">This page isn’t part of the journey.</h1>
        <ul className="col-span-full flex flex-wrap gap-x-8 gap-y-3">
          <li><Link className="link-signal" href="/">Home</Link></li>
          <li><Link className="link-signal" href="/#system">The system</Link></li>
          <li><Link className="link-signal" href="/#work">Work</Link></li>
          <li><Link className="link-signal" href="/contact">Contact</Link></li>
        </ul>
      </div>
    </section>
  );
}
