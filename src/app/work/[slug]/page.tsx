/**
 * Case study — v13d: homepage art direction (artwork backdrop, frosted panels, threads,
 * 3D cast, infographics). Results are shown exactly as Arobuz published them and the work is
 * credited to Arobuz, Sarahtech's partner.
 */
import type { Metadata } from "next";
import Image from "@/components/ui/RemoteImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy, type CaseStudy } from "@/content/arobuz/caseStudies";
import { homeData } from "@/components/home/award/data";
import { ArtCta, F, H2, Kicker, pal, resultIcon, tone } from "@/components/home/art/ArtHome";
import { ArtBackdrop, PageFx, Thread } from "@/components/home/art/Flow";
import { ArtImage } from "@/components/home/art/Art";
import type { Palette } from "@/components/home/art/gl";
import { Ring } from "@/components/home/art/Infographics";
import { Bubble, Person } from "@/components/home/art/Characters";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import {
  IconAward,
  IconBook,
  IconCheck,
  IconCode,
  IconEye,
  IconLayers,
  IconMegaphone,
  IconPen,
  IconSearch,
  IconTarget,
  IconTrophy,
} from "@/components/ui/InfoIcons";

// Every slug is prerendered at build time (generateStaticParams), so reading params is fine;
// opt out of instant-navigation validation for this dynamic segment.
export const instant = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: `${c.client}: case study`,
    description: (c.summary ?? c.title).slice(0, 155),
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { images: c.coverImage ? [c.coverImage.src] : undefined },
  };
}

const svcIcon = (s: string) =>
  /seo/i.test(s) ? IconSearch : /social|influenc/i.test(s) ? IconMegaphone : /web/i.test(s) ? IconCode : /content/i.test(s) ? IconPen : /brand/i.test(s) ? IconAward : /ads|paid/i.test(s) ? IconTarget : IconLayers;

/** Results as published. Where only a sentence was published ("10K Organic Reel Reach"), lift the figure out of it. */
function results(c: CaseStudy) {
  return c.results.map((r) => {
    if (r.value) return { value: r.value.replace(/\s+%/, "%").trim(), label: r.label };
    const m = r.label.match(/(Rs\.?\s?)?\d[\d,.]*\s?(K|X|%)?\+?/i);
    if (!m) return { value: "", label: r.label };
    const label = r.label
      .replace(m[0], "")
      .split(":")[0]
      .replace(/^\s*(achieving|reaching|getting)\s+an?\s+/i, "")
      .replace(/\s{2,}/g, " ")
      .trim();
    return { value: m[0].trim(), label: label.replace(/^\w/, (x) => x.toUpperCase()) };
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const d = homeData();
  const idx = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const sectionImgs = new Set(c.sections.flatMap((s) => (s.images ?? []).map((i) => i.src)));
  const gallery = c.gallery.filter((g) => !sectionImgs.has(g.src) && g.src !== c.coverImage?.src);
  const chapters = c.sections.filter((s) => s.heading || (s.body ?? []).length || (s.bullets ?? []).length || (s.images ?? []).length);
  const res = results(c);
  let n = 0;
  const step = () => String(++n).padStart(2, "0");

  return (
    <div className="on-art relative isolate">
      <ArtBackdrop />
      <PageFx />

      {/* ------------------------------------------------------------ HERO */}
      <section aria-labelledby="case-title" data-theme="paper" className="pt-20 sm:pt-24 md:pt-28">
        <div className={`${F} grid items-center gap-8 md:grid-cols-[1fr_1.1fr] md:gap-10`}>
          <div>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[0.8125rem] font-semibold text-[var(--text-muted)]">
              <Link href="/work" className="hover:text-[#7b2cff]">
                Work
              </Link>
              <span aria-hidden>/</span>
              <span className="text-[var(--color-ink)]">{c.client}</span>
            </nav>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-[0.75rem] font-semibold sm:text-[0.8125rem]">
              <IconTrophy size={15} className="text-[#ff5a36]" /> Case study · delivered by Arobuz, Sarahtech’s partner
            </p>
            <h1 id="case-title" className="mt-3 font-display text-[clamp(2.2rem,1.5rem+3vw,4rem)] leading-[1] font-extrabold tracking-[-0.04em]">
              <span className="grad-text">{c.client}</span>
            </h1>
            <p className="mt-3 max-w-[50ch] text-[1rem] leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">{c.title}</p>
            {c.services.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Services">
                {c.services.map((s, i) => {
                  const I = svcIcon(s);
                  return (
                    <li key={s} className="flex items-center gap-1.5 rounded-full bg-[var(--color-sand-100)] px-3 py-1.5 text-[0.8125rem] font-semibold">
                      <span style={{ color: tone[i % tone.length] }}>
                        <I size={16} />
                      </span>
                      {s}
                    </li>
                  );
                })}
              </ul>
            )}
            {c.clientWebsite && (
              <a href={c.clientWebsite} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-[0.875rem] font-bold text-[#7b2cff] hover:underline">
                Visit {c.clientWebsite.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} <ArrowUpRight size={14} />
              </a>
            )}
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[var(--color-sand-200)] shadow-[0_30px_60px_-30px_rgb(29_11_54/0.6)] ring-4 ring-white">
              {c.coverImage ? (
                <Image src={c.coverImage.src} alt={c.coverImage.alt ?? `${c.client} project`} fill priority sizes="(min-width: 960px) 55vw, 100vw" className="object-cover" />
              ) : (
                <ArtImage palette={pal[idx % pal.length] as Palette} seed={idx * 1.7 + 3} className="absolute inset-0" w={800} h={600} />
              )}
            </div>
            <Bubble className="-top-5 right-6" tail="right">
              {res[0]?.value ? `${res[0].value} ${res[0].label.toLowerCase()}!` : "Proud of this one!"}
            </Bubble>
            <Person pose={res.length ? "cheer" : "flag"} className="absolute -right-3 -bottom-6 hidden w-24 sm:block md:w-28" />
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- RESULTS */}
      <Thread n={step()} label={res.length ? "The results" : "At a glance"} href="#results" />
      <section id="results" aria-labelledby="results-title" data-theme="paper">
        <div data-panel className={F}>
          <Kicker n={String(n).padStart(2, "0")} icon={<IconTrophy size={14} />}>
            {res.length ? "Results" : "At a glance"}
          </Kicker>
          <h2 id="results-title" className={`${H2} mt-3`}>
            {res.length ? "What changed for " : "The project, by the numbers: "}
            {c.client}.
          </h2>
          {res.length > 0 ? (
            <ul className={`mt-6 grid gap-4 sm:grid-cols-2 ${res.length >= 3 ? "lg:grid-cols-3" : ""}`}>
              {res.map((r, i) => {
                const I = resultIcon(r.label);
                return /%$/.test(r.value) ? (
                  <li key={i} data-reveal="rise" className="flex items-center gap-4 rounded-[22px] border border-[var(--line)] bg-white p-5">
                    <Ring value={r.value} label="" color={tone[i % tone.length]} size={96} icon={<I size={14} />} />
                    <p className="font-display text-[1.05rem] leading-snug font-extrabold">{r.label}</p>
                  </li>
                ) : (
                  <li key={i} data-reveal="rise" className="relative overflow-hidden rounded-[22px] p-5 text-white">
                    <ArtImage palette={pal[(i + 2) % pal.length] as Palette} seed={20 + i * 3.1} className="absolute inset-0" w={420} h={260} />
                    <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-white/90 text-[var(--color-ink)]">
                      <I size={20} />
                    </span>
                    {r.value && <p className="relative mt-3 font-display text-[clamp(2rem,1.6rem+1.4vw,3rem)] leading-none font-extrabold drop-shadow">{r.value}</p>}
                    <p className="relative mt-1.5 text-[0.95rem] font-bold drop-shadow">{r.label}</p>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {(
                [
                  [IconLayers, String(c.services.length || 1), c.services.length === 1 ? "service delivered" : "services delivered"],
                  [IconBook, String(chapters.length), "chapters in the story"],
                  [IconEye, String(c.gallery.length), "work samples"],
                  [IconTrophy, "Arobuz", "delivery team"],
                ] as const
              ).map(([I, v, l], i) => (
                <li key={l} data-reveal="rise" className="relative overflow-hidden rounded-[22px] p-4 text-white sm:p-5">
                  <ArtImage palette={pal[(i + 1) % pal.length] as Palette} seed={40 + i * 2.3} className="absolute inset-0" w={320} h={240} />
                  <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-white/90 text-[var(--color-ink)]">
                    <I size={18} />
                  </span>
                  <p className="relative mt-3 font-display text-[clamp(1.5rem,1.2rem+1vw,2.2rem)] leading-none font-extrabold drop-shadow">{v}</p>
                  <p className="relative mt-1 text-[0.8125rem] font-semibold drop-shadow">{l}</p>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 flex items-center gap-1.5 text-[0.75rem] text-[var(--text-muted)]">
            <IconAward size={13} /> Figures as published by Arobuz for this client.
          </p>
        </div>
      </section>

      {/* ----------------------------------------------------------- STORY */}
      {chapters.length > 0 && (
        <>
          <Thread n={step()} label="The story" href="#story" />
          <section id="story" aria-labelledby="story-title" data-theme="paper">
            <div data-panel className={F}>
              <Kicker n={String(n).padStart(2, "0")} icon={<IconBook size={14} />}>
                The story
              </Kicker>
              <h2 id="story-title" className={`${H2} mt-3`}>
                How the work came together.
              </h2>
              <ol className="relative mt-6 space-y-4">
                <span aria-hidden className="absolute top-4 bottom-4 left-[1.1rem] hidden w-[3px] rounded-full bg-gradient-to-b from-[#ff5a36] via-[#ff2e7e] to-[#7b2cff] sm:block" />
                {chapters.map((s, i) => (
                  <li key={i} data-reveal="rise" className="relative sm:pl-14">
                    <span className="absolute top-4 left-0 z-10 hidden h-9 w-9 place-items-center rounded-full font-display text-[0.8rem] font-extrabold text-white shadow-md sm:grid" style={{ background: tone[i % tone.length] }}>
                      {i + 1}
                    </span>
                    <div className={`rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-6 ${(s.images ?? []).length ? "md:grid md:grid-cols-[1.15fr_0.85fr] md:items-start md:gap-6" : ""}`}>
                      <div>
                      {s.subheading && <p className="text-[0.75rem] font-bold tracking-[0.08em] uppercase" style={{ color: tone[i % tone.length] }}>{s.subheading}</p>}
                      {s.heading && <h3 className="mt-1 font-display text-[1.2rem] leading-snug font-extrabold sm:text-[1.35rem]">{s.heading}</h3>}
                      {(s.body ?? []).map((p, j) => (
                        <p key={j} className="mt-2 max-w-[75ch] text-[0.95rem] leading-relaxed text-[var(--text-muted)]">
                          {p}
                        </p>
                      ))}
                      {(s.bullets ?? []).length > 0 && (
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {(s.bullets ?? []).map((b) => (
                            <li key={b} className="flex gap-2 rounded-xl bg-[var(--color-sand-100)] p-2.5 text-[0.875rem]">
                              <IconCheck size={15} className="mt-0.5 shrink-0 text-[#00b37e]" /> {b}
                            </li>
                          ))}
                        </ul>
                      )}
                      </div>
                      {(s.images ?? []).length > 0 && (
                        <div className={`mt-4 grid gap-3 md:mt-0 ${(s.images ?? []).length > 1 ? "grid-cols-2" : ""}`}>
                          {(s.images ?? []).map((img) => (
                            <div key={img.src} className="grid place-items-center overflow-hidden rounded-2xl bg-[var(--color-sand-100)] p-2">
                              <Image src={img.src} alt={img.alt ?? `${c.client} work`} width={800} height={800} sizes="(min-width: 960px) 30vw, 90vw" className={`h-auto w-auto rounded-xl object-contain ${(s.images ?? []).length > 1 ? "max-h-[240px]" : "max-h-[420px]"}`} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </>
      )}

      {/* --------------------------------------------------------- GALLERY */}
      {gallery.length > 0 && (
        <>
          <Thread n={step()} label="The work" href="#gallery" />
          <section id="gallery" aria-labelledby="gallery-title" data-theme="paper">
            <div data-panel className={F}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Kicker n={String(n).padStart(2, "0")} icon={<IconEye size={14} />}>
                    Gallery
                  </Kicker>
                  <h2 id="gallery-title" className={`${H2} mt-3`}>
                    The work itself.
                  </h2>
                </div>
                <p className="flex items-center gap-1.5 rounded-full bg-[var(--color-sand-100)] px-3 py-1.5 text-[0.8125rem] font-bold">
                  <IconEye size={15} className="text-[#7b2cff]" /> {gallery.length} samples
                </p>
              </div>
              <div className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
                {gallery.map((g) => (
                  <div key={g.src} data-reveal="rise" className="mb-4 break-inside-avoid overflow-hidden rounded-[18px] bg-white shadow-[0_18px_40px_-24px_rgb(29_11_54/0.5)] ring-1 ring-[var(--line)]">
                    <Image src={g.src} alt={g.alt ?? `${c.client} work sample`} width={900} height={900} sizes="(min-width: 1280px) 30vw, (min-width: 600px) 45vw, 100vw" className="h-auto w-full" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ------------------------------------------------------------ NEXT */}
      <Thread n={step()} label="Next project" href="#next" />
      <section id="next" aria-label="Next project" data-theme="paper">
        <div data-panel className={F}>
          <Link href={`/work/${next.slug}`} className="group grid items-center gap-5 sm:grid-cols-[1fr_auto]">
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl ring-2 ring-white sm:h-24 sm:w-36">
                {next.coverImage ? (
                  <Image src={next.coverImage.src} alt="" fill sizes="150px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                ) : (
                  <ArtImage palette={pal[(idx + 1) % pal.length] as Palette} seed={(idx + 1) * 1.7 + 3} className="absolute inset-0" w={300} h={200} />
                )}
              </div>
              <div>
                <p className="text-[0.75rem] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase">Next case study</p>
                <p className="font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.4rem)] leading-tight font-extrabold group-hover:text-[#7b2cff]">{next.client}</p>
              </div>
            </div>
            <span className="flex items-center gap-3">
              <Person pose="walk" className="hidden w-16 md:block" />
              <span className="grid h-14 w-14 place-items-center rounded-full bg-[#7b2cff] text-white shadow-[0_14px_30px_-12px_#7b2cff] transition-transform group-hover:translate-x-1.5">
                <ArrowRight size={22} />
              </span>
            </span>
          </Link>
        </div>
      </section>

      <Thread n={step()} label="Your turn" href="#start" />
      <ArtCta d={d} n={String(n).padStart(2, "0")} />
    </div>
  );
}
