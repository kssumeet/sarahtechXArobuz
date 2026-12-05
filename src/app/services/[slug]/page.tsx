import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "@/components/ui/RemoteImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/arobuz/services";
import { homeData } from "@/components/home/award/data";
import { proofFor } from "@/content/sarahtech/serviceProof";
import { ArtCta, F, H2, Kicker, svcIcon, tone } from "@/components/home/art/ArtHome";
import { ArtBackdrop, PageFx, Thread } from "@/components/home/art/Flow";
import { Bubble, Person } from "@/components/home/art/Characters";
import { ArrowRight } from "@/components/ui/Icons";
import { IconTrophy, IconBulb, IconCheck, IconChart, IconClipboard, IconLayers, IconMessage, IconQuote, IconSpark } from "@/components/ui/InfoIcons";

// Every slug is prerendered at build time (generateStaticParams), so reading params is fine;
// opt out of instant-navigation validation for this dynamic segment.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle || s.name, description: s.metaDescription ?? s.intro[0] ?? s.name, path: `/services/${s.slug}` });
}

/** First n sentences of a paragraph: keeps panels scannable. */
const brief = (t: string | null | undefined, n = 2) => (t ? (t.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [t]).slice(0, n).join("").trim() : "");
const poses = ["tablet", "wave", "cheer", "flag", "megaphone"] as const;

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const d = homeData();
  const idx = services.findIndex((o) => o.slug === s.slug);
  const m = svcIcon[s.slug] ?? { I: IconSpark, short: s.name };
  const others = services.filter((o) => o.slug !== s.slug);
  // The source pages reuse the same search-ads figures on every service; only show them where they belong.
  const statFit: Record<string, RegExp> = { "paid-search-marketing": /search ads|paid|ppc|clicks/i, "search-engine-optimization": /search|organic|seo|online visibility/i };
  const stats = statFit[s.slug] ? s.stats.filter((x) => x.value && statFit[s.slug].test(x.label)) : [];
  const proof = proofFor(s.slug);
  const story = s.story.filter((sec) => sec.heading && (sec.body?.length || sec.bullets?.length));
  let k = 0;
  const step = () => String(++k).padStart(2, "0");

  const faqLd = s.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  return (
    <div className="on-art relative isolate">
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <ArtBackdrop />
      <PageFx />

      {/* Hero */}
      <section aria-labelledby="svc-title" data-theme="paper" className="pt-20 sm:pt-24 md:pt-28">
        <div className={F}>
          <nav aria-label="Breadcrumb" className="text-[0.8125rem] font-semibold text-[var(--text-muted)]">
            <Link href="/services" className="hover:text-[var(--color-ink)]">
              Services
            </Link>{" "}
            / {s.name}
          </nav>
          <div className="mt-4 grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <Kicker n={String(idx + 1).padStart(2, "0")} icon={<m.I size={14} />}>
                {m.short}
              </Kicker>
              <h1 id="svc-title" className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.2rem)] leading-[1.04] font-extrabold tracking-[-0.04em] xl:text-[3.6rem]">
                {s.name}
              </h1>
              <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">{brief(s.intro[0] ?? s.hero?.body?.[0], 3)}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/contact?enquiry=service&service=${s.slug}`} className="inline-flex items-center gap-2 rounded-full bg-[#7b2cff] px-5 py-3 text-[0.95rem] font-bold text-white shadow-[0_14px_30px_-12px_#7b2cff]">
                  Book a strategy call <ArrowRight size={16} />
                </Link>
                <Link href="/free-audit" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[0.95rem] font-bold ring-1 ring-[var(--line)]">
                  Get a free audit
                </Link>
              </div>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[340px]" aria-hidden>
              <div className="absolute inset-[8%] rounded-[36px]" style={{ background: `linear-gradient(145deg, color-mix(in oklab, ${tone[idx % tone.length]} 65%, white), ${tone[idx % tone.length]})` }} />
              <span className="absolute top-[14%] left-[14%] grid h-20 w-20 place-items-center rounded-3xl bg-white/25 text-white ring-1 ring-white/50 backdrop-blur-md">
                <m.I size={40} />
              </span>
              <Bubble className="top-0 right-0" tail="right">
                {m.short}? Easy!
              </Bubble>
              <Person pose={poses[idx % poses.length]} className="absolute right-[6%] bottom-0 w-[58%]" />
            </div>
          </div>
        </div>
      </section>

      {/* Case studies: real Arobuz projects that include this service */}
      {proof.cards.length > 0 && (
        <>
          <Thread n="" label="" href="#proof" />
          <section id="proof" aria-labelledby="proof-title" data-theme="paper">
            <div data-panel className={F}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Kicker n={step()} icon={<IconTrophy size={14} />}>
                    {proof.related ? "Related work" : "Case studies"}
                  </Kicker>
                  <h2 id="proof-title" className={`${H2} mt-3 max-w-[28ch]`}>
                    {proof.related ? "Related growth work by the same team." : `${m.short} we’ve already delivered.`}
                  </h2>
                  <p className="mt-2 max-w-[60ch] text-[0.92rem] text-[var(--text-muted)]">
                    {proof.related
                      ? `No published case study is about ${m.short.toLowerCase()} on its own yet. These projects from Arobuz, Sarahtech’s partner, used closely related work.`
                      : "Published projects by Arobuz, Sarahtech’s partner, that included this service."}
                  </p>
                </div>
                <Link href="/work" className="inline-flex items-center gap-1.5 text-[0.9rem] font-bold text-[#7b2cff]">
                  All case studies <ArrowRight size={15} />
                </Link>
              </div>
              <ul className={`mt-6 grid gap-4 sm:grid-cols-2 ${proof.cards.length === 4 ? "lg:grid-cols-4" : proof.cards.length >= 3 ? "lg:grid-cols-3" : ""}`}>
                {proof.cards.slice(0, 6).map((c, i) => (
                  <li key={c.slug}>
                    <Link href={`/work/${c.slug}`} className="card-lift group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--line)] bg-white">
                      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-sand-100)]">
                        {c.img && <Image src={c.img} alt={c.alt} fill sizes="(min-width: 960px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
                        {!proof.related && c.result && (
                          <span className="absolute bottom-3 left-3 rounded-2xl px-3 py-2 text-white shadow-lg" style={{ background: tone[i % tone.length] }}>
                            <span className="block font-display text-[1.3rem] leading-none font-extrabold">{c.result.value}</span>
                            <span className="mt-0.5 block max-w-[22ch] text-[0.7rem] leading-tight font-semibold">{c.result.label}</span>
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 items-end justify-between gap-3 p-4">
                        <span>
                          <span className="block font-display text-[1.1rem] font-extrabold">{c.client}</span>
                          <span className="block text-[0.85rem] text-[var(--text-muted)]">{c.note}</span>
                        </span>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--color-ink)] text-white transition-transform group-hover:translate-x-1">
                          <ArrowRight size={15} />
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      {/* The story: what the service is and how it works */}
      {story.length > 0 && (
        <>
          <Thread n="" label="" href="#about-service" />
          <section id="about-service" aria-labelledby="about-title" data-theme="paper">
            <div data-panel className={F}>
              <Kicker n={step()} icon={<IconBulb size={14} />}>
                {s.hero?.subheading ?? "The approach"}
              </Kicker>
              <h2 id="about-title" className={`${H2} mt-3 max-w-[26ch]`}>
                How {m.short} works for your brand.
              </h2>
              <div className={`mt-7 grid gap-4 ${story.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
                {story.slice(0, 3).map((sec, i) => {
                  const img = sec.images?.[0];
                  return (
                    <article key={i} className="flex flex-col overflow-hidden rounded-[22px] border border-[var(--line)] bg-white">
                      {img && (
                        <div className="relative aspect-[16/9] bg-[var(--color-sand-100)]">
                          <Image src={img.src} alt={img.alt ?? ""} fill sizes="(min-width: 960px) 40vw, 100vw" className="object-cover" />
                        </div>
                      )}
                      <div className="p-5">
                        <span className="grid h-9 w-9 place-items-center rounded-xl text-[0.8rem] font-extrabold text-white" style={{ background: tone[i % tone.length] }}>
                          {i + 1}
                        </span>
                        <h3 className="mt-3 font-display text-[1.15rem] leading-tight font-extrabold">{sec.heading}</h3>
                        {sec.body?.[0] && <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--text-muted)]">{brief(sec.body[0], 3)}</p>}
                        {(sec.bullets ?? []).length > 0 && (
                          <ul className="mt-3 space-y-1.5 text-[0.875rem]">
                            {(sec.bullets ?? []).slice(0, 5).map((b) => (
                              <li key={b} className="flex gap-2">
                                <IconCheck size={15} className="mt-0.5 shrink-0 text-[#00b37e]" /> {brief(b, 1)}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}

      {/* What's included */}
      {s.included.items.length > 0 && (
        <>
          <Thread n="" label="" href="#included" />
          <section id="included" aria-labelledby="incl-title" data-theme="paper">
            <div data-panel className={F}>
              <Kicker n={step()} icon={<IconClipboard size={14} />}>
                What you get
              </Kicker>
              <h2 id="incl-title" className={`${H2} mt-3 max-w-[26ch]`}>
                {s.included.intro?.heading ?? "What’s included"}
              </h2>
              <ol className={`mt-7 grid gap-3 sm:grid-cols-2 ${s.included.items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                {s.included.items.map((it, i) => (
                  <li key={i} className="card-lift relative overflow-hidden rounded-[20px] border border-[var(--line)] bg-white p-5" data-reveal="rise">
                    <span aria-hidden className="absolute -top-8 -right-8 h-24 w-24 rounded-full opacity-15 blur-lg" style={{ background: tone[i % tone.length] }} />
                    <span className="relative grid h-10 w-10 place-items-center rounded-xl font-display text-[1rem] font-extrabold text-white" style={{ background: tone[i % tone.length] }}>
                      {i + 1}
                    </span>
                    <h3 className="relative mt-3 font-display text-[1.05rem] leading-tight font-extrabold">{(it.heading ?? "").replace(/^\d+\.\s*/, "")}</h3>
                    {it.body?.[0] && <p className="relative mt-2 line-clamp-4 text-[0.875rem] leading-relaxed text-[var(--text-muted)]">{brief(it.body[0], 2)}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </>
      )}

      {/* Why it works + numbers */}
      {(s.features.length > 0 || stats.length > 0) && (
        <>
          <Thread n="" label="" href="#why" />
          <section id="why" aria-labelledby="why-title" data-theme="paper">
            <div data-panel className={F}>
              <Kicker n={step()} icon={<IconChart size={14} />}>
                Why it works
              </Kicker>
              <h2 id="why-title" className={`${H2} mt-3 max-w-[26ch]`}>
                {s.featuresHeading ?? "What makes it effective"}
              </h2>
              {stats.length > 0 && (
                <ul className="mt-7 grid gap-3 sm:grid-cols-3">
                  {stats.map((st, i) => (
                    <li key={i} className="rounded-[20px] p-5 text-white" style={{ background: `linear-gradient(145deg, color-mix(in oklab, ${tone[i % tone.length]} 75%, white), ${tone[i % tone.length]})` }}>
                      <span className="block font-display text-[clamp(2rem,1.4rem+2vw,3rem)] leading-none font-extrabold">{st.value}</span>
                      <span className="mt-2 line-clamp-3 block text-[0.875rem] font-semibold text-white/90">{brief(st.label, 1)}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.features.length > 0 && (
                <ul className="mt-4 grid gap-3 md:grid-cols-3">
                  {s.features.map((f, i) => (
                    <li key={f.title} className="rounded-[20px] border border-[var(--line)] bg-white p-5">
                      <span className="grid h-9 w-9 place-items-center rounded-xl text-white" style={{ background: tone[(i + 2) % tone.length] }}>
                        <IconSpark size={17} />
                      </span>
                      <h3 className="mt-3 font-display text-[1.05rem] font-extrabold">{f.title}</h3>
                      {f.body && <p className="mt-2 line-clamp-4 text-[0.875rem] leading-relaxed text-[var(--text-muted)]">{brief(f.body, 2)}</p>}
                    </li>
                  ))}
                </ul>
              )}
              {s.testimonials.length > 0 && (
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {s.testimonials.map((t, i) => (
                    <figure key={i} className="rounded-[20px] bg-[var(--color-ink)] p-6 text-white">
                      <IconQuote size={22} className="text-[#ffd23f]" />
                      <blockquote className="mt-3 text-[1rem] leading-relaxed">“{t.quote.replace(/^["“\s]+|["”\s]+$/g, "")}”</blockquote>
                      <figcaption className="mt-3 text-[0.85rem] text-white/70">
                        {t.name}
                        {t.role ? `, ${t.role}` : ""}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {s.reviewImages.length > 0 && (
                <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                  {s.reviewImages.map((img) => (
                    <li key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-[var(--line)] bg-white">
                      <Image src={img.src} alt={img.alt ?? "Client review"} fill sizes="25vw" className="object-contain" />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </>
      )}

      {/* FAQs */}
      {s.faqs.length > 0 && (
        <>
          <Thread n="" label="" href="#faq" />
          <section id="faq" aria-labelledby="faq-title" data-theme="paper">
            <div data-panel className={`${F} grid gap-8 md:grid-cols-[0.8fr_2fr]`}>
              <div className="relative">
                <Kicker n={step()} icon={<IconMessage size={14} />}>
                  FAQs
                </Kicker>
                <h2 id="faq-title" className={`${H2} mt-3`}>
                  Good questions.
                </h2>
                <div className="relative mt-6 hidden h-48 md:block" aria-hidden>
                  <Bubble className="top-0 left-0">Ask away!</Bubble>
                  <Person pose="wave" className="absolute bottom-0 left-6 w-32" />
                </div>
              </div>
              <div className="space-y-2.5">
                {s.faqs.map((f, i) => (
                  <details key={i} className="group rounded-[18px] border border-[var(--line)] bg-white p-4 open:shadow-[0_20px_40px_-24px_rgb(29_11_54/0.45)] sm:p-5">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold">
                      {f.q}
                      <span aria-hidden className="grad-bg grid h-7 w-7 shrink-0 place-items-center rounded-full text-white transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[0.9rem] leading-relaxed text-[var(--text-muted)]">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* More services */}
      <Thread n="" label="" href="#more" />
      <section id="more" aria-labelledby="more-title" data-theme="paper">
        <div data-panel className={F}>
          <Kicker n={step()} icon={<IconLayers size={14} />}>
            More services
          </Kicker>
          <h2 id="more-title" className={`${H2} mt-3`}>
            Works best together.
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {others.map((o) => {
              const oi = services.findIndex((x) => x.slug === o.slug);
              const om = svcIcon[o.slug] ?? { I: IconSpark, short: o.name };
              return (
                <li key={o.slug}>
                  <Link href={`/services/${o.slug}`} className="card-lift group flex h-full items-center gap-3 rounded-[18px] border border-[var(--line)] bg-white p-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: tone[oi % tone.length] }}>
                      <om.I size={20} />
                    </span>
                    <span className="font-display text-[0.95rem] leading-tight font-extrabold">{o.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Thread n="" label="" href="#start" />
      <ArtCta d={d} n={step()} />
    </div>
  );
}
