import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import { company } from "@/content/site";
import { homeData } from "@/components/home/award/data";
import { F, Kicker, StatTiles, tone } from "@/components/home/art/ArtHome";
import { ArtBackdrop } from "@/components/home/art/Flow";
import { Bubble, Person } from "@/components/home/art/Characters";
import { IconCalendar, IconClipboard, IconCompass, IconMail, IconMessage, IconPhone, IconBuilding } from "@/components/ui/InfoIcons";
import { ContactForm } from "./ContactForm";
import { WhatsAppIcon, whatsappHref } from "@/components/layout/WhatsApp";
import { enquiryTypes, serviceOptions } from "./schema";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Tell us about your business and goals. Book a free strategy call with Sarahtech.",
  path: "/contact",
});

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** Reads ?service and ?enquiry to pre-fill the form. Streams inside Suspense. */
async function PrefilledForm({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const service = one(sp.service);
  const enquiry = one(sp.enquiry);
  return (
    <ContactForm
      email={company.email}
      defaults={{
        service: serviceOptions.some((o) => o.value === service) ? service : undefined,
        enquiry: enquiryTypes.some((o) => o.value === enquiry) ? enquiry : undefined,
      }}
    />
  );
}

const steps = [
  { I: IconCalendar, t: "60-min strategy call", d: "We learn your business, goals and what’s working today." },
  { I: IconClipboard, t: "In-depth audit", d: "Website, ads, search, social and content, reviewed end to end." },
  { I: IconCompass, t: "Growth roadmap", d: "A prioritised plan with the channels and numbers that matter." },
];

export default function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const d = homeData();
  const wa = whatsappHref();
  const details = [
    company.email && { I: IconMail, k: "Email", v: <a href={`mailto:${company.email}`} className="font-bold hover:text-[#7b2cff]">{company.email}</a> },
    company.phone && { I: IconPhone, k: "Phone", v: <a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className="font-bold hover:text-[#7b2cff]">{company.phone}</a> },
    wa && { I: WhatsAppIcon, k: "WhatsApp", v: <a href={wa} target="_blank" rel="noopener noreferrer" className="font-bold hover:text-[#7b2cff]">Chat with us · {company.whatsapp}</a> },
    company.address && { I: IconBuilding, k: "Office", v: <span className="font-bold">{company.address}</span> },
  ].filter(Boolean) as { I: typeof IconMail; k: string; v: React.ReactNode }[];

  return (
    <div className="on-art relative isolate">
      <ArtBackdrop />
      <section aria-labelledby="contact-title" data-theme="paper" className="pt-20 pb-16 sm:pt-24 md:pt-28">
        <div className={`${F} grid gap-8 lg:grid-cols-[0.9fr_1.1fr] xl:gap-12`}>
          <div>
            <Kicker n="00" icon={<IconMessage size={14} />}>
              Contact
            </Kicker>
            <h1 id="contact-title" className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.2rem)] leading-[1.04] font-extrabold tracking-[-0.04em] xl:text-[3.6rem]">
              Let’s talk about <span className="grad-text">your growth.</span>
            </h1>
            <p className="mt-4 max-w-[44ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">
              Tell us where you are and where you want to be. We’ll reply with next steps and a time for your free strategy call.
            </p>

            <p className="mt-7 text-[0.75rem] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase">What happens next</p>
            <ol className="mt-3 space-y-2.5">
              {steps.map((s, i) => (
                <li key={s.t} className="flex items-center gap-3.5 rounded-[18px] border border-[var(--line)] bg-white p-3.5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: tone[i] }}>
                    <s.I size={20} />
                  </span>
                  <span>
                    <span className="block font-display text-[1rem] font-extrabold">
                      {i + 1}. {s.t}
                    </span>
                    <span className="block text-[0.85rem] text-[var(--text-muted)]">{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>

            {details.length > 0 && (
              <dl className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {details.map((x) => (
                  <div key={x.k} className="flex items-center gap-3 rounded-[18px] bg-white/70 p-3.5 ring-1 ring-[var(--line)]">
                    <x.I size={18} className="text-[#ff2e7e]" />
                    <div>
                      <dt className="text-[0.72rem] font-bold tracking-[0.06em] text-[var(--text-muted)] uppercase">{x.k}</dt>
                      <dd className="text-[0.92rem]">{x.v}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            )}

            <div className="relative mt-8 hidden h-44 lg:block" aria-hidden>
              <Bubble className="top-0 left-2">We’d love to hear from you!</Bubble>
              <Person pose="wave" className="absolute bottom-0 left-10 w-28" />
              <Person pose="tablet" className="absolute bottom-0 left-48 w-28" />
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[26px] bg-white p-5 shadow-[0_30px_70px_-30px_rgb(29_11_54/0.5)] ring-1 ring-[var(--line)] sm:p-7 md:p-8">
              <Suspense fallback={<ContactForm email={company.email} defaults={{}} />}>
                <PrefilledForm searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </div>

        <div className={`${F} mt-5`}>
          <p className="mb-3 text-[0.75rem] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase">You’ll be working with the team behind</p>
          <StatTiles d={d} />
        </div>
      </section>
    </div>
  );
}
