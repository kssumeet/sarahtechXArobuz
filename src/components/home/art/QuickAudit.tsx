"use client";
/** Hero quick-start: type your website, continue to the contact form with it pre-filled. */
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { IconGlobe, IconRocket } from "@/components/ui/InfoIcons";

export function QuickAudit() {
  const router = useRouter();
  const id = useId();
  const [site, setSite] = useState("");
  return (
    <form
      className="flex flex-col gap-2 rounded-[20px] bg-white p-2 shadow-[0_20px_40px_-24px_rgb(29_11_54/0.6)] ring-1 ring-[var(--line)] sm:flex-row sm:items-center"
      onSubmit={(e) => {
        e.preventDefault();
        if (site.trim()) sessionStorage.setItem("saratech-website", site.trim());
        router.push("/contact");
      }}
    >
      <label htmlFor={id} className="sr-only">
        Your website
      </label>
      <span className="flex flex-1 items-center gap-2 px-3">
        <IconGlobe size={18} className="shrink-0 text-[#7b2cff]" />
        <input id={id} value={site} onChange={(e) => setSite(e.target.value)} inputMode="url" autoComplete="url" placeholder="yourbrand.com" className="min-h-11 w-full bg-transparent text-[1rem] outline-none placeholder:text-[var(--text-faint)]" />
      </span>
      <button type="submit" data-magnetic className="btn btn-primary justify-center whitespace-nowrap">
        <IconRocket size={18} /> Get my free growth plan
      </button>
    </form>
  );
}
