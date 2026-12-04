/**
 * Renderers for imported arobuz.com content — sections (pages) and blocks (blog).
 * All imagery here is the company's own published material, served from arobuz.com.
 */
import Image from "@/components/ui/RemoteImage";
import Link from "next/link";
import type { Block, Img, Section } from "@/content/arobuz/types";

const isInternal = (href: string) => href.startsWith("/") || href.includes("arobuz.com");
const toLocal = (href: string) => href.replace(/^https?:\/\/(www\.)?arobuz\.com/, "") || "/";

export function SmartLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  if (isInternal(href)) return <Link href={toLocal(href)} className={className}>{children}</Link>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export function SiteImage({ img, className = "", sizes = "(min-width: 960px) 50vw, 100vw", priority = false }: { img: Img; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-[var(--color-sand-200)] ${className}`}>
      <Image src={img.src} alt={img.alt ?? ""} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

/** Generic imported page section, laid out editorially. */
export function SectionBlock({ section, index }: { section: Section; index: number }) {
  const imgs = (section.images ?? []).filter((i) => i?.src);
  const flip = index % 2 === 1;
  const hasMedia = imgs.length > 0;
  const hasText = Boolean(section.heading || section.subheading || (section.body ?? []).length || (section.bullets ?? []).length);

  // Image-only block: full width, images shown whole (no cropping of designed artwork).
  if (!hasText && hasMedia) {
    return (
      <section className="border-t border-[var(--line)] py-12 md:py-16" data-reveal="rise">
        <div className={`grid items-start gap-5 ${imgs.length === 1 ? "" : imgs.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {imgs.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-card)] shadow-[var(--shadow-soft)]">
              <Image src={img.src} alt={img.alt ?? ""} width={1200} height={900} sizes={imgs.length === 1 ? "100vw" : "(min-width: 960px) 45vw, 100vw"} className="h-auto w-full" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="grid gap-10 border-t border-[var(--line)] py-14 md:grid-cols-12 md:gap-12 md:py-20" data-reveal="rise">
      <div className={hasMedia ? `md:col-span-6 ${flip ? "md:order-2" : ""}` : "md:col-span-10"}>
        {section.subheading && <p className="hand text-[1.5rem] text-[var(--signal)]">{section.subheading}</p>}
        {section.heading && <h2 className="t-display-m mt-2">{section.heading}</h2>}
        <div className="mt-5 space-y-4">
          {(section.body ?? []).map((p, i) => (
            <p key={i} className={i === 0 && !section.heading ? "t-body-l" : "muted"}>
              {p}
            </p>
          ))}
        </div>
        {(section.bullets ?? []).length > 0 && (
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {section.bullets!.map((b, i) => (
              <li key={i} className="flex gap-3 rounded-[var(--radius-md)] bg-[var(--color-card)] p-3.5 text-[0.9375rem] shadow-[var(--shadow-soft)]">
                <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--color-clay-400)]" />
                {b}
              </li>
            ))}
          </ul>
        )}
        {(section.ctas ?? []).length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {section.ctas!.map((c, i) => (
              <SmartLink key={i} href={c.href} className={`btn ${i === 0 ? "btn-primary" : "btn-secondary"}`}>
                {c.label}
              </SmartLink>
            ))}
          </div>
        )}
      </div>
      {hasMedia && (
        <div className={`md:col-span-6 ${flip ? "md:order-1" : ""}`}>
          <div className={`grid gap-4 ${imgs.length > 1 ? "grid-cols-2" : ""}`}>
            {imgs.slice(0, 4).map((img, i) => (
              <SiteImage key={i} img={img} className={`rounded-[var(--radius-lg)] shadow-[var(--shadow-soft)] ${imgs.length === 1 ? "aspect-[4/3]" : "aspect-square"}`} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/** Blog / long-form blocks. */
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 text-[1.0625rem] leading-[1.75]">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i} className="t-heading-l pt-6">{b.text}</h2>;
          case "h3":
            return <h3 key={i} className="t-heading-m pt-4">{b.text}</h3>;
          case "h4":
            return <h4 key={i} className="pt-2 font-semibold">{b.text}</h4>;
          case "ul":
          case "ol": {
            const List = b.type;
            return (
              <List key={i} className={`space-y-2 pl-6 ${b.type === "ul" ? "list-disc" : "list-decimal"} marker:text-[var(--signal)]`}>
                {(b.items ?? []).map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
              </List>
            );
          }
          case "quote":
            return (
              <blockquote key={i} className="border-l-4 border-[var(--color-clay-400)] pl-5 font-display text-[1.35rem] italic">
                {b.text}
              </blockquote>
            );
          case "img":
            return b.src ? <SiteImage key={i} img={{ src: b.src, alt: b.alt ?? "" }} className="aspect-[16/9] rounded-[var(--radius-md)]" sizes="(min-width: 960px) 720px, 100vw" /> : null;
          default:
            return b.text ? <p key={i}>{b.text}</p> : null;
        }
      })}
    </div>
  );
}

/** Standard inner-page hero. */
export function PageHero({ kicker, title, intro, children }: { kicker: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section data-theme="paper" className="pt-32 pb-12 md:pt-44 md:pb-16">
      <div className="container-wide">
        <p className="hand text-[1.6rem] text-[var(--signal)]">{kicker}</p>
        <h1 className="t-display-l mt-3 max-w-[18ch]">{title}</h1>
        {intro && <div className="t-body-l muted mt-6 max-w-[56ch]">{intro}</div>}
        {children}
      </div>
    </section>
  );
}
