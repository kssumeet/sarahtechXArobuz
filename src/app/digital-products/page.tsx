import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { arobuzDigitalProducts } from "@/content/arobuz/core";
import { PageHero, SectionBlock } from "@/components/content/Prose";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = pageMeta({
  title: "Digital products",
  description: "Free guidebooks and checklists to improve your website, ad creatives and brand.",
  path: "/digital-products",
});

export default function DigitalProductsPage() {
  const sections = arobuzDigitalProducts.sections.filter((s) => !s.pageBanner);
  const [lead, ...rest] = sections;
  return (
    <>
      <PageHero kicker="guidebooks" title={lead?.heading ?? "Digital products"} intro={lead?.body?.[0]}>
        <div className="mt-8">
          <Button href="/contact?enquiry=general">Request the guidebooks</Button>
        </div>
      </PageHero>
      <section data-theme="paper" className="pb-[var(--space-section)]">
        <div className="container-wide">
          {lead && (lead.images ?? []).length > 0 && <SectionBlock section={{ ...lead, heading: null, body: (lead.body ?? []).slice(1) }} index={0} />}
          {rest.map((s, i) => (
            <SectionBlock key={i} section={s} index={i + 1} />
          ))}
        </div>
      </section>
    </>
  );
}
