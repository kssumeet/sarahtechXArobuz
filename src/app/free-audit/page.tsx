import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { company } from "@/content/site";
import { homeData } from "@/components/home/award/data";
import { F, H2, Kicker, StatTiles, tone } from "@/components/home/art/ArtHome";
import { ArtBackdrop, PageFx, Thread } from "@/components/home/art/Flow";
import { Bubble, Person } from "@/components/home/art/Characters";
import { ContactForm } from "../contact/ContactForm";
import { IconChart, IconClipboard, IconCode, IconCompass, IconCursor, IconGauge, IconMegaphone, IconPen, IconSearch, IconTarget } from "@/components/ui/InfoIcons";

export const metadata: Metadata = pageMeta({
  title: "Free marketing audit",
  description: "Get a free audit of your website, search, ads, social and content, with a prioritised list of fixes from the Sarahtech × Arobuz team.",
  path: "/free-audit",
});

/** What the audit looks at. Describes the review itself; no promised outcomes or numbers. */
const checks = [
  { I: IconCode, t: "Website", d: "Speed, mobile experience, structure and how easy it is to buy or enquire." },
  { I: IconSearch, t: "Search (SEO)", d: "Where you rank, technical issues, and the searches you are missing." },
  { I: IconTarget, t: "Paid ads", d: "Account setup, targeting, wasted spend and tracking on your campaigns." },
  { I: IconMegaphone, t: "Social media", d: "What you post, how people respond, and how you compare to competitors." },
  { I: IconPen, t: "Content", d: "Blog, email and messaging: is it reaching the right audience?" },
  { I: IconGauge, t: "Tracking", d: "Whether analytics and conversions are measured correctly." },
];

const steps = [
  { I: IconClipboard, t: "Tell us about you", d: "Share your website and goals with the form below." },
  { I: IconChart, t: "We review everything", d: "Our team audits each channel against your goals and audience." },
  { I: IconCompass, t: "Get your plan", d: "A clear list of priorities, walked through on a free strategy call." },
];

export default function FreeAuditPage() {
  const d = homeData();
  return (
    <div className="on-art relative isolate">
      <ArtBackdrop />
      <PageFx />

      <section aria-labelledby="audit-title" data-theme="paper" className="pt-20 sm:pt-24 md:pt-28">
        <div className={F}>
          <div className="grid items-end gap-6 md:grid-cols-[1.3fr_1fr]">
            <div>
              <Kicker n="00" icon={<IconCursor size={14} />}>
                Free audit
              </Kicker>
              <h1 id="audit-title" className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.2rem)] leading-[1.04] font-extrabold tracking-[-0.04em] xl:text-[3.6rem]">
                Find out what’s <span className="grad-text">holding your growth back.</span>
              </h1>
              <p className="mt-4 max-w-[52ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">
                A free review of your website, search, ads, social and content by the team behind 100+ brands, with a prioritised list of what to fix first. No obligation.
              </p>
              <a href="#request" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#7b2cff] px-5 py-3 text-[0.95rem] font-bold text-white shadow-[0_14px_30px_-12px_#7b2cff]">
                Request my free audit ↓
              </a>
            </div>
            <div className="relative hidden h-48 md:block" aria-hidden>
              <Bubble className="top-0 left-4">Let’s take a look!</Bubble>
              <Person pose="tablet" className="absolute bottom-0 left-12 w-32" />
              <Person pose="flag" className="absolute right-4 bottom-0 w-32" />
            </div>
          </div>
        </div>
      </section>

      <Thread n="" label="" href="#checks" />
      <section id="checks" aria-labelledby="checks-title" data-theme="paper">
        <div data-panel className={F}>
          <Kicker n="01" icon={<IconSearch size={14} />}>
            What we check
          </Kicker>
          <h2 id="checks-title" className={`${H2} mt-3`}>
            Six areas, reviewed end to end.
          </h2>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {checks.map((c, i) => (
              <li key={c.t} className="relative overflow-hidden rounded-[22px] border border-[var(--line)] bg-white p-5" data-reveal="rise">
                <span aria-hidden className="absolute -top-8 -right-8 h-24 w-24 rounded-full opacity-15 blur-lg" style={{ background: tone[i] }} />
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl text-white" style={{ background: tone[i] }}>
                  <c.I size={22} />
                </span>
                <h3 className="relative mt-3 font-display text-[1.15rem] font-extrabold">{c.t}</h3>
                <p className="relative mt-1.5 text-[0.9rem] leading-relaxed text-[var(--text-muted)]">{c.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Thread n="" label="" href="#how-audit" />
      <section id="how-audit" aria-labelledby="how-title" data-theme="paper">
        <div data-panel className={F}>
          <Kicker n="02" icon={<IconCompass size={14} />}>
            How it works
          </Kicker>
          <h2 id="how-title" className={`${H2} mt-3`}>
            Three simple steps.
          </h2>
          <ol className="mt-7 grid gap-3 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.t} className="rounded-[22px] p-5 text-white" style={{ background: `linear-gradient(150deg, color-mix(in oklab, ${tone[i]} 70%, white), ${tone[i]})` }}>
                <span className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/25 ring-1 ring-white/50">
                    <s.I size={22} />
                  </span>
                  <span className="font-display text-[2.4rem] leading-none font-extrabold text-white/40">{i + 1}</span>
                </span>
                <h3 className="mt-4 font-display text-[1.2rem] font-extrabold">{s.t}</h3>
                <p className="mt-1 text-[0.9rem] text-white/90">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6">
            <StatTiles d={d} />
          </div>
        </div>
      </section>

      <Thread n="" label="" href="#request" />
      <section id="request" aria-labelledby="request-title" data-theme="paper" className="scroll-mt-24 pb-16">
        <div data-panel className={`${F} grid gap-8 lg:grid-cols-[0.8fr_1.2fr]`}>
          <div className="relative">
            <Kicker n="03" icon={<IconClipboard size={14} />}>
              Request
            </Kicker>
            <h2 id="request-title" className={`${H2} mt-3`}>
              Get your free audit.
            </h2>
            <p className="mt-3 text-[0.95rem] text-[var(--text-muted)]">Add your website so we can start before the call.</p>
            <div className="relative mt-8 hidden h-48 lg:block" aria-hidden>
              <Bubble className="top-0 left-0">We’ll be in touch soon!</Bubble>
              <Person pose="cheer" className="absolute bottom-0 left-8 w-32" />
            </div>
          </div>
          <div className="rounded-[26px] bg-white p-5 shadow-[0_30px_70px_-30px_rgb(29_11_54/0.5)] ring-1 ring-[var(--line)] sm:p-7">
            <ContactForm email={company.email} source="website-free-audit" defaults={{ enquiry: "service", service: "not-sure" }} />
          </div>
        </div>
      </section>
    </div>
  );
}
