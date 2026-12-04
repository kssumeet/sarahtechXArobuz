"use client";
/**
 * Hero quick-start: type your website and run a real scan right in the hero (v16n "live audit").
 * The parent (Hero3D) runs the check and drives the 3D bars; this is just the input.
 */
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { IconGlobe, IconSearch } from "@/components/ui/InfoIcons";

/** Without `onScan` (older heroes) it keeps the old behaviour: continue to the contact form. */
export function QuickAudit({ onScan, busy = false }: { onScan?: (site: string) => void; busy?: boolean }) {
  const router = useRouter();
  const id = useId();
  const [site, setSite] = useState("");
  return (
    <form
      className="flex flex-col gap-2 rounded-[20px] bg-white p-2 shadow-[0_20px_40px_-24px_rgb(29_11_54/0.6)] ring-1 ring-[var(--line)] sm:flex-row sm:items-center"
      onSubmit={(e) => {
        e.preventDefault();
        const s = site.trim();
        if (!s || busy) return;
        sessionStorage.setItem("sarahtech-website", s); // also pre-fills the contact form later
        if (onScan) onScan(s);
        else router.push("/contact");
      }}
    >
      <label htmlFor={id} className="sr-only">
        Your website
      </label>
      <span className="flex flex-1 items-center gap-2 px-3">
        <IconGlobe size={18} className="shrink-0 text-[#7b2cff]" />
        <input id={id} value={site} onChange={(e) => setSite(e.target.value)} inputMode="url" autoComplete="url" placeholder="yourbrand.com" required className="min-h-11 w-full bg-transparent text-[1rem] outline-none placeholder:text-[var(--text-faint)]" />
      </span>
      <button type="submit" disabled={busy} data-magnetic className="btn btn-primary justify-center whitespace-nowrap disabled:opacity-70">
        <IconSearch size={18} /> {busy ? "Scanning…" : onScan ? "Scan my site free" : "Get my free growth plan"}
      </button>
    </form>
  );
}
