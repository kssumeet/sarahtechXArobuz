/** Renders only the trust signals that have been confirmed in content/site.ts. */
import { company, trust } from "@/content/site";
import { IconAward, IconPhone, IconStar, IconTag } from "@/components/ui/InfoIcons";

export function TrustStrip({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const chip = `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.8125rem] font-semibold ${dark ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-white text-[var(--color-ink)] ring-1 ring-[var(--line)]"}`;
  const items: React.ReactNode[] = [];
  if (trust.rating)
    items.push(
      <a key="r" href={trust.rating.href} target="_blank" rel="noopener noreferrer" className={chip}>
        <span className="flex text-[#ffb800]">{[0, 1, 2, 3, 4].map((k) => <IconStar key={k} size={13} />)}</span>
        <strong>{trust.rating.score.toFixed(1)}</strong> from {trust.rating.count} {trust.rating.source} reviews
      </a>,
    );
  trust.partners.forEach((p) => items.push(<span key={p} className={chip}><IconAward size={14} className="text-[#7b2cff]" /> {p}</span>));
  trust.awards.forEach((a) => items.push(<span key={a} className={chip}><IconAward size={14} className="text-[#ff5a36]" /> {a}</span>));
  if (trust.startingPrice) items.push(<span key="p" className={chip}><IconTag size={14} className="text-[#00b37e]" /> {trust.startingPrice}</span>);
  if (company.phone)
    items.push(
      <a key="ph" href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className={chip}>
        <IconPhone size={14} className="text-[#ff2e7e]" /> {company.phone}
      </a>,
    );
  if (!items.length) return null;
  return <div className={`flex flex-wrap gap-2 ${className}`}>{items}</div>;
}
